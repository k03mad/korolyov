import {clamp} from '../core/planar.js';

const tau = Math.PI * 2;
const sweep = (u, shape) => 0.5 - (0.5 * Math.tanh(shape * Math.cos(tau * u))) / Math.tanh(shape);

// two projectors on the light bar, a weak delayed return from the opposite pavement
export const createSiren = mixer => {
    const c = mixer.ctx;

    const filter = c.createBiquadFilter(),
        level = c.createGain(),
        pan = c.createStereoPanner();

    filter.type = 'lowpass';
    filter.frequency.value = 3480;
    filter.Q.value = -0.73;
    level.gain.value = 0;
    filter.connect(level).connect(pan).connect(mixer.environment);
    const delay = c.createDelay(0.21);
    const wall = c.createStereoPanner();
    const tail = c.createGain();
    const bounce = c.createBiquadFilter();
    bounce.frequency.value = 1370;
    delay.delayTime.value = 0.082;
    tail.gain.value = 0.187;
    level.connect(bounce).connect(delay).connect(tail).connect(wall).connect(mixer.environment);

    const shape = c.createPeriodicWave(
        new Float32Array(10),
        Float32Array.from([0, 1, 0.41, 0.327, 0.137, 0.106, 0.066, 0.013, 0.049, 0.015]),
    );

    const driver = stagger => {
        const source = c.createOscillator();
        const amp = c.createGain();
        source.setPeriodicWave(shape);
        source.connect(amp).connect(filter);
        source.start();
        amp.gain.value = 0;

        return (gain, hz, t) => {
            source.frequency.setTargetAtTime(hz, t, stagger);
            amp.gain.setTargetAtTime(gain, t, 0.024);
        };
    };

    const main = driver(0.018);
    const horn = driver(0.022);

    let current,
        start = 0;

    const stop = () => {
        if (!current) {
            return;
        }

        level.gain.setTargetAtTime(0, c.currentTime, 0.041);
        current = null;
    };

    const drive = (car, p, inside) => {
        if (!p || p.motion) {
            return stop();
        }

        const t = c.currentTime;
        const x = p.x - car.x;
        const z = p.z - car.z;
        const range = Math.max(1, Math.hypot(x, z));
        const speed = (x * (car.vx - p.s * p.speed) + z * (car.vz + p.c * p.speed)) / range;
        const doppler = clamp(345 / (345 - speed), 0.802, 1.244);

        const side = clamp(
            (x * Math.cos(car.yaw) + z * Math.sin(car.yaw)) / Math.max(3, range),
            -0.942,
            0.942,
        );

        if (current !== p) {
            current = p;
            start = t;
        }

        const age = t - start;
        const u = age * 0.933 + (p.id % 7);

        const fire = p.kind === 10,
            medical = p.kind === 9,
            patrol = p.kind === 12;

        const moving = clamp(p.speed / 6, 0, 1);
        const fast = u % 9 > 6.7 || moving < 0.33;

        let pitch;

        if (medical) {
            pitch = 541 + 567 * sweep(u * (fast ? 2.36 : 0.494), fast ? 2.45 : 0.873);
        } else if (fire) {
            pitch = 428 + 385 * sweep(u * (fast ? 1.54 : 0.417), 1.16);
        } else {
            pitch = patrol
                ? 581 + 498 * sweep(u * (fast ? 3.11 : 1.04), 2.72)
                : 482 + 513 * sweep(u * (fast ? 1.964 : 0.58), 1.37);
        }

        const approach = clamp((p.c * z - p.s * x) / range, -1, 1);
        const proximity = (1 - clamp((range - 6) / 168, 0, 1)) ** 1.79;
        const cabin = inside ? 0.609 : 1;

        const output =
            cabin *
            proximity *
            (0.827 + approach * 0.172) *
            (0.563 + 0.437 * moving) *
            (0.086 + 0.006 * Math.sin(age * 16.49));

        const air = fire && u % 6.94 < 0.584 && moving > 0.38;
        main(fire ? 0.961 : 1, pitch * doppler, t);

        let hornFrequency;

        if (air) {
            hornFrequency = 281.6;
        } else {
            hornFrequency = fire ? pitch * 0.686 : pitch * 1.011;
        }

        let hornGain;

        if (air) {
            hornGain = 0.82;
        } else {
            hornGain = fire ? 0.254 : 0.083;
        }

        horn(hornGain, hornFrequency * doppler, t);

        pan.pan.setTargetAtTime(side, t, 0.041);
        wall.pan.setTargetAtTime(-side * 0.65, t, 0.091);

        filter.frequency.setTargetAtTime(
            (inside ? 1261 : 2361) + (inside ? 934 : 2691) * proximity,
            t,
            0.081,
        );

        level.gain.setTargetAtTime(output, t, 0.044);
    };

    return {drive, stop};
};
