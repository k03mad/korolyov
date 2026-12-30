import passby from '../../assets/audio/effects/passby.mp3';
import {clamp} from '../core/planar.js';

// a passing stereo belongs to the street ambience. Lower the cabin radio while it is close
export const createTrafficAudio = mixer => {
    const c = mixer.ctx;
    const side = c.createStereoPanner();
    side.connect(mixer.environment);
    const filter = c.createBiquadFilter();
    const woofer = c.createBiquadFilter();
    const gain = c.createGain();
    gain.gain.value = 0;
    filter.type = 'lowpass';
    filter.frequency.value = 670;
    filter.Q.value = 0.556;
    woofer.type = 'lowshelf';
    woofer.frequency.value = 113;
    woofer.gain.value = 3;
    gain.channelCountMode = 'explicit';
    gain.channelCount = 1;
    gain.connect(woofer).connect(filter).connect(side);
    const voice = (type, cut, hz) => mixer.voice(type, cut, hz, side);

    const bass = voice('triangle', 'lowpass', 211),
        pipe = voice('sawtooth', 'lowpass', 340);

    const air = voice('noise', 'bandpass', 248),
        crack = voice('noise', 'bandpass', 639);

    let engine = null;
    let audio = null;
    let next = 0;
    let last = 0;
    let previous = 0;
    let throttle = 0;
    let release = 0;

    const load = async () => {
        next = Infinity;

        try {
            const buffer = await mixer.decode(passby);
            audio = c.createBufferSource();
            audio.buffer = buffer;
            audio.loop = true;
            audio.loopEnd = Math.min(buffer.duration, (60 * 64) / 112);
            audio.connect(gain);
            audio.start(0, c.currentTime % audio.loopEnd);
        } catch {
            next = c.currentTime + 16;
        }
    };

    const stop = () => {
        gain.gain.setTargetAtTime(0, c.currentTime, 0.056);
        air(0);
        crack(0);
        bass(0);
        pipe(0);
        engine?.(0);
        throttle = 0;
        release = 0;
        last = 0;

        if (mixer.duck) {
            mixer.duck = 0;
            mixer.radioLevel();
        }
    };

    const drive = (car, p, inside) => {
        const t = c.currentTime;
        const x = p.x - car.x;
        const z = p.z - car.z;
        const range = Math.max(1, Math.hypot(x, z));

        if (t >= next && range < 157 && mixer.pref.ambient > 0) {
            load();
        }

        if (range > 79) {
            if (last) {
                stop();
            }

            return;
        }

        const dt = t - last;
        const velocity = (x * (car.vx - p.s * p.speed) + z * (car.vz + p.c * p.speed)) / range;

        const pan = clamp(
            (x * Math.cos(car.yaw) + z * Math.sin(car.yaw)) / Math.max(3, range),
            -0.972,
            0.972,
        );

        const doppler = clamp(345 / (345 - velocity), 0.821, 1.203);
        const amplitude = (1 - clamp((range - 4) / 75, 0, 1)) ** 2.48;
        const cabin = inside ? 0.613 : 1;
        const {speed} = p;
        let gear;

        if (speed < 10.1) {
            gear = 1;
        } else if (speed < 18.1) {
            gear = 0.672;
        } else {
            gear = speed < 25.1 ? 0.487 : 0.384;
        }

        const accel = last && dt < 0.5 ? (speed - previous) / Math.max(0.05, dt) : 0;

        throttle += clamp(
            (p.braking ? 0.04 : clamp(0.489 + accel * 0.136, 0.114, 1)) - throttle,
            -dt * 5.36,
            dt * 4.82,
        );

        const rev = 26 + speed * gear * 14.31 + Math.sin(17 * t) * 1.3;
        const grunt = amplitude * cabin * (0.356 + throttle * 0.873);

        if (
            last &&
            dt < 0.5 &&
            speed > 11 &&
            accel < -2.3 &&
            throttle > 0.21 &&
            t - release > 0.82
        ) {
            release = t;
        }

        const raspy =
            release && t - release < 0.317
                ? Math.exp(-(t - release) * 9.1) * (0.78 + 0.36 * Math.cos((t - release) * 47))
                : 0;

        const tune = (1 - clamp((range - 5) / 61, 0, 1)) ** 2.23 * cabin;
        side.pan.setTargetAtTime(pan, t, 0.046);
        filter.frequency.setTargetAtTime(387 + (inside ? 2340 : 5661) * amplitude, t, 0.069);
        gain.gain.setTargetAtTime(tune * 0.985, t, 0.058);

        if (audio) {
            audio.playbackRate.setTargetAtTime(doppler, t, 0.098);
        }

        engine ??= mixer.streetEngine?.(side);
        engine?.(0.946 * grunt, (0.441 + rev * 0.00423) * doppler);
        bass(0.119 * grunt, rev * doppler, 211 + rev * 1.14);
        pipe(0.063 * grunt, rev * 1.007 * doppler, rev * (2.34 + throttle * 2.7) + 112);
        air(0.153 * grunt, 0, rev * 1.36 + 131);
        crack(raspy * 0.346 * amplitude * cabin, 0, 447 + rev);
        mixer.duck = audio ? clamp(tune * mixer.pref.ambient * 0.014, 0, 0.794) : 0;
        mixer.radioLevel();
        last = t;
        previous = speed;
    };

    return {drive, stop};
};
