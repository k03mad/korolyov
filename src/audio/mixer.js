import blacksea from '../../assets/audio/effects/blacksea.mp3';
import citybed from '../../assets/audio/effects/citybed.mp3';
import idleSound from '../../assets/audio/effects/idle.mp3';
import ignition from '../../assets/audio/effects/ignition.mp3';
import pines from '../../assets/audio/effects/pines.mp3';
import rubber from '../../assets/audio/effects/rubber.mp3';
import selector from '../../assets/audio/effects/selector.mp3';
import squeegee from '../../assets/audio/effects/squeegee.mp3';
import stones from '../../assets/audio/effects/stones.mp3';
import turbo from '../../assets/audio/effects/turbo.mp3';
import afterglow from '../../assets/audio/radio/afterglow.mp3';
import chicane from '../../assets/audio/radio/chicane.mp3';
import comet from '../../assets/audio/radio/comet.mp3';
import track from '../../assets/audio/radio/dusk.mp3';
import far from '../../assets/audio/radio/far.mp3';
import polar from '../../assets/audio/radio/polar.mp3';
import {clamp} from '../core/planar.js';

import {createSiren} from './siren.js';
import {createTrafficAudio} from './traffic.js';

const radioTracks = [
    ['Ночная волна', track, 0.63],
    ['Северный свет', polar, 0.72],
    ['Между сопок', far, 0.64],
    ['Метеорный дождь', comet, 0.595],
    ['Шпилька', chicane, 0.619],
    ['Вечерний бриз', afterglow, 0.663],
];

const tryAudio = async start => {
    try {
        await start();
    } catch {
        // a missing sample or blocked playback must not interrupt driving
    }
};

export class AudioMixer {
    constructor(preferences) {
        this.pref = preferences;
        this.engines = [];
        this.location = [];
        this.samples = {};
        this.active = new Set();

        this.trackId = 0;
        this.song = new Audio(radioTracks[this.trackId][1]);
        this.song.addEventListener('ended', () => this.next());
        this.song.preload = 'none';
        this.paused = false;
    }
    get title() {
        return radioTracks[this.trackId][0];
    }
    get enabled() {
        return !this.pref.muted && Boolean(this.pref.music);
    }
    toggle() {
        this.pref.muted = Boolean(this.ctx) && this.enabled;

        if (!this.pref.music) {
            this.pref.music = 36;
        }

        this.unlock();
        this.onTrack();
    }
    next() {
        this.trackId = (this.trackId + 1) % radioTracks.length;
        this.song.src = radioTracks[this.trackId][1];
        this.pref.muted = false;

        if (!this.pref.music) {
            this.pref.music = 36;
        }

        this.unlock();
        this.onTrack();
    }
    unlock() {
        if (!this.ctx) {
            const ctx = new AudioContext();
            this.ctx = ctx;
            this.master = ctx.createGain();
            const limit = ctx.createDynamicsCompressor();
            limit.knee.value = 9;
            limit.threshold.value = -8;
            limit.ratio.value = 5;
            limit.attack.value = 0.004;
            limit.release.value = 0.24;
            this.master.connect(limit).connect(ctx.destination);
            this.cabin = ctx.createBiquadFilter();
            this.cabin.frequency.value = 18_000;
            this.cabin.Q.value = 0.15;
            this.effects = ctx.createGain();
            this.effects.connect(this.master);
            this.cabin.connect(this.effects);
            this.environment = ctx.createGain();
            this.window = ctx.createBiquadFilter();
            this.window.Q.value = 0.21;
            this.window.frequency.value = 16_500;
            this.environment.connect(this.window).connect(this.master);
            // early reflections on each side of the road, audible only under a roof
            this.echo = ctx.createGain();
            this.echo.gain.value = 0;
            this.cabin.connect(this.echo);

            for (const side of [-1, 1]) {
                const delay = ctx.createDelay(0.3);
                const filter = ctx.createBiquadFilter();
                const feedback = ctx.createGain();
                const pan = ctx.createStereoPanner();
                delay.delayTime.value = side < 0 ? 0.064 : 0.106;
                pan.pan.value = side * 0.695;
                filter.frequency.value = 2810;
                feedback.gain.value = 0.493;
                this.echo.connect(delay).connect(filter).connect(pan).connect(this.effects);
                filter.connect(feedback).connect(delay);
            }

            const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
            this.noise = noise;
            const data = noise.getChannelData(0);

            for (let i = 0; i < data.length; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            this.motor = [1, 2, 3, 4, 6].map((n, i) =>
                this.voice(i % 2 ? 'sine' : 'triangle', 'lowpass', 620),
            );

            this.exhaust = this.voice('noise', 'lowpass', 150);
            this.wheels = this.voice('noise', 'bandpass', 1420);
            this.wind = this.voice('noise', 'lowpass', 330);
            this.whine = this.voice('sine', 'lowpass', 2000);
            this.gravel = this.voice('noise', 'bandpass', 380);
            this.scuff = this.voice('noise', 'bandpass', 1100);
            this.boost = this.voice('noise', 'bandpass', 1470);
            this.sync();

            for (const [id, url] of [idleSound, turbo, rubber, stones].entries()) {
                tryAudio(() => this.loop(id, url));
            }

            // open each ambience loop on its first audible approach
            for (const [id, url] of [citybed, blacksea, pines].entries()) {
                let retry = 0;

                const load = async () => {
                    retry = Infinity;

                    try {
                        await this.loop(id, url, true);
                    } catch {
                        retry = ctx.currentTime + 15;
                    }
                };

                this.location[id] = volume => {
                    if (volume > 0.0001 && ctx.currentTime >= retry) {
                        load();
                    }
                };
            }

            for (const [key, url] of Object.entries({squeegee, selector, ignition})) {
                tryAudio(async () => {
                    this.samples[key] = await this.decode(url);
                });
            }
        }

        if (this.ctx.state === 'suspended') {
            tryAudio(() => this.ctx.resume());
        }
    }
    decode(url) {
        const data = url.slice(url.indexOf(',') + 1);

        if (Uint8Array.fromBase64) {
            return this.ctx.decodeAudioData(Uint8Array.fromBase64(data).buffer);
        }

        const binary = atob(data),
            bytes = new Uint8Array(binary.length);

        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.codePointAt(i);
        }

        return this.ctx.decodeAudioData(bytes.buffer);
    }
    playSample(name, gain, rate = 1, pan = 0) {
        const c = this.ctx;

        if (!c || !this.samples[name]) {
            return;
        }

        const source = c.createBufferSource(),
            speaker = c.createStereoPanner(),
            volume = c.createGain();

        source.buffer = this.samples[name];
        source.playbackRate.value = rate;
        volume.gain.value = gain;
        speaker.pan.value = pan;

        source
            .connect(volume)
            .connect(speaker)
            .connect(name === 'hammer' ? this.environment : this.effects);

        this.active.add(source);

        source.addEventListener('ended', () => {
            source.disconnect();
            speaker.disconnect();
            volume.disconnect();
            this.active.delete(source);
        });

        source.start();
    }
    wiper(inside) {
        this.playSample('squeegee', 0.216 * (inside ? 1 : 0.186), 1.01);
    }
    relay(on, inside) {
        if (!this.ctx) {
            return;
        }

        const c = this.ctx,
            now = c.currentTime;

        const click = c.createBufferSource();
        const shell = c.createBiquadFilter();
        const gain = c.createGain();
        click.buffer = this.noise;
        shell.type = 'bandpass';
        shell.Q.value = on ? 3.3 : 2.1;
        shell.frequency.value = on ? 1521 : 1043;
        click.connect(shell).connect(gain).connect(this.effects);
        const volume = inside ? 0.241 : 0.126;
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.017);
        gain.gain.setValueAtTime(volume * 0.65, now + 0.019);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.047);
        click.start(now, 0.4 * Math.random(), 0.052);
    }
    honk(pressed, h) {
        const c = this.ctx;

        if (Boolean(this.horns) === Boolean(pressed)) {
            return;
        }

        const t = c.currentTime;

        if (pressed) {
            // a pair of electric diaphragm horns with slightly different attack and decay
            const imag = new Float32Array([
                0, 0.66, 0.823, 0.351, 0.677, 0.386, 0.216, 0.323, 0.127, 0.067, 0.09, 0.031,
            ]);

            const wave = c.createPeriodicWave(new Float32Array(imag.length), imag);

            this.horns = (h ? [392, 488] : [412, 516]).map((f, i) => {
                const tube = c.createOscillator();
                const gain = c.createGain();
                tube.setPeriodicWave(wave);
                const delay = t + 0.006 * i;
                tube.connect(gain).connect(this.cabin);
                tube.frequency.setValueAtTime(f * 0.923, delay);
                tube.frequency.exponentialRampToValueAtTime(f * 1.019, delay + 0.023);
                tube.frequency.setTargetAtTime(f, delay + 0.027, 0.087);
                gain.gain.setValueAtTime(0.001, delay);
                gain.gain.exponentialRampToValueAtTime(0.215, delay + 0.014);
                gain.gain.setTargetAtTime(0.149, delay + 0.015, 0.039);
                tube.start(delay);

                return () => {
                    const end = Math.max(c.currentTime, delay + 0.037);
                    gain.gain.setTargetAtTime(0.00001, end, 0.026);
                    tube.frequency.setTargetAtTime(f * 0.949, end, 0.024);
                    tube.stop(end + 0.16);
                };
            });
        } else {
            for (const end of this.horns) {
                end();
            }

            this.horns = null;
        }
    }
    async loop(id, url, place = false) {
        const sample = await this.decode(url);
        // overlap both ends and start the repeated section after the crossfade
        let lengthScale;

        if (place) {
            lengthScale = 1.433;
        } else {
            lengthScale = id >= 2 ? 0.615 : 0.21;
        }

        const length = Math.round(lengthScale * sample.sampleRate);

        for (let channel = 0; channel < sample.numberOfChannels; channel++) {
            const data = sample.getChannelData(channel);

            for (let i = 0; i < length; i++) {
                const index = data.length - length + i;
                const blend = ((i / length) * Math.PI) / 2;
                data[index] = data[index] * Math.cos(blend) + data[i] * Math.sin(blend);
            }
        }

        if (!place && id === 1) {
            this.streetEngine = output => this.revolve(sample, length, output, false);
        }

        const voices = place ? this.location : this.engines;
        voices[id] = this.revolve(sample, length, place ? this.environment : this.cabin, place);
    }
    revolve(sample, length, output, place) {
        const c = this.ctx;
        const source = c.createBufferSource();
        const gain = c.createGain();
        gain.gain.value = 0;
        source.buffer = sample;
        source.loopStart = length / sample.sampleRate;
        source.loopEnd = sample.duration;
        source.loop = true;
        source.connect(gain).connect(output);
        source.start(0, source.loopStart);

        let level = 0,
            rate = 1;

        return (vol, pitch) => {
            if (place && level === vol && rate === pitch) {
                return;
            }

            level = vol;
            rate = pitch;
            gain.gain.setTargetAtTime(vol, c.currentTime, place ? 0.282 : 0.052);

            if (pitch) {
                source.playbackRate.setTargetAtTime(pitch, c.currentTime, 0.036);
            }
        };
    }
    voice(type, filterType, freq, output = this.cabin) {
        const c = this.ctx;
        const osc = type === 'noise' ? c.createBufferSource() : c.createOscillator();

        if (type === 'noise') {
            osc.buffer = this.noise;
            osc.loop = true;
        } else {
            osc.type = type;
        }

        const filter = c.createBiquadFilter(),
            gain = c.createGain();

        gain.gain.value = 0;
        filter.type = filterType;
        filter.frequency.value = freq;
        osc.connect(filter).connect(gain).connect(output);
        osc.start();

        return (vol, pitch, hz) => {
            const now = c.currentTime;
            gain.gain.setTargetAtTime(vol, now, 0.047);

            if (pitch) {
                osc.frequency.setTargetAtTime(pitch, now, 0.035);
            }

            if (hz) {
                filter.frequency.setTargetAtTime(hz, now, 0.04);
            }
        };
    }
    radioLevel() {
        const preferences = this.pref;

        this.song.volume = this.paused
            ? 0
            : (preferences.music / 100) * radioTracks[this.trackId][2] * (1 - (this.duck || 0));
    }
    sync() {
        const preferences = this.pref;
        this.radioLevel();

        if (!this.ctx) {
            return;
        }

        this.master.gain.setTargetAtTime(this.paused ? 0 : 1, this.ctx.currentTime, 0.173);

        if (preferences.muted || !preferences.music || this.paused) {
            this.song.pause();
        } else {
            tryAudio(() => this.song.play());
        }

        const t = this.ctx.currentTime;
        this.effects.gain.setTargetAtTime(preferences.fx / 100, t, 0.054);
        this.environment.gain.setTargetAtTime(preferences.ambient / 100, t, 0.067);
    }
    platform(doors, inside) {
        if (!this.platformNoise) {
            if (!doors) {
                return;
            }

            const pan = this.ctx.createStereoPanner();
            pan.connect(this.environment);

            this.platformNoise = {
                pan,
                air: this.voice('noise', 'bandpass', 1530, pan),
                alert: this.voice('sine', 'lowpass', 1596, pan),
            };
        }

        const {pan, air, alert} = this.platformNoise;

        if (!doors) {
            if (this.platformNoise.playing) {
                air(0);
                alert(0);
                this.platformNoise.playing = false;
            }

            return;
        }

        this.platformNoise.playing = true;
        const level = doors.gain * (inside ? 0.567 : 1);
        pan.pan.setTargetAtTime(doors.pan, this.ctx.currentTime, 0.088);
        air(0.373 * level * doors.hiss, 0, 1297 + 718 * doors.hiss);
        alert(0.037 * level * doors.warning, 994);
    }
    train(rail, yaw, inside = false) {
        if (!this.trackNoise) {
            if (!rail?.volume) {
                return;
            }

            const pan = this.ctx.createStereoPanner();
            pan.connect(this.environment);

            this.trackNoise = {
                pan,
                rumble: this.voice('noise', 'lowpass', 122, pan),
                steel: this.voice('noise', 'bandpass', 618, pan),
                field: this.voice('triangle', 'lowpass', 1047, pan),
                drive: this.voice('sine', 'lowpass', 1874, pan),
                fan: this.voice('noise', 'bandpass', 325, pan),
            };
        }

        const {pan, rumble, steel, field, drive, fan} = this.trackNoise;
        const strength = (rail?.volume || 0) * (inside ? 0.608 : 1);

        if (!strength) {
            if (!this.trackNoise.playing) {
                return;
            }

            this.trackNoise.playing = false;
            rumble(0);
            steel(0);
            field(0);
            drive(0);
            fan(0);
            return;
        }

        // four axle impacts per carriage, with a wider gap between the bogies
        this.trackNoise.playing = true;
        const j = rail.joint;

        const gap = rail.series
            ? j
            : Math.min(
                  Math.abs(j - 4.36),
                  Math.abs(j - 7.24),
                  Math.abs(j - 10.85),
                  Math.abs(j - 13.73),
              );

        const joint = Math.exp(-((gap / 0.492) ** 2));

        pan.pan.setTargetAtTime(
            rail.relative ? rail.pan : rail.pan * Math.cos(yaw),
            this.ctx.currentTime,
            0.088,
        );

        rumble(strength * (1.12 + 0.79 * joint), 0, 166 + 27 * joint);
        const modern = rail.series === 'ivolga';
        const velocity = rail.frequency || 17;
        const load = strength * (1.417 - velocity * 0.022);
        const hz = modern ? 78 + velocity * 13.73 : 59 + velocity * 6.082;
        field(load * (modern ? 0.067 : 0.093), hz, 718 + velocity * 24);
        drive(load * (modern ? 0.041 : 0.013), hz * (modern ? 1.992 : 3.231));
        fan(strength * (modern ? 0.113 : 0.21), 0, 213 + velocity * 8.6);
        steel(strength * ((modern ? 0.107 : 0.149) + 0.471 * joint), 0, 467 + 612 * joint);
    }
    trainHorn(call, inside) {
        if (!this.whistle) {
            if (!call) {
                return;
            }

            const pan = this.ctx.createStereoPanner();
            pan.connect(this.environment);

            this.whistle = {
                pan,
                bass: this.voice('sawtooth', 'lowpass', 847, pan),
                bell: this.voice('triangle', 'lowpass', 1530, pan),
                air: this.voice('noise', 'bandpass', 1182, pan),
            };
        }

        const {pan, bass, bell, air} = this.whistle;
        const {gain, rate} = call || {};

        if (!gain) {
            if (!this.whistle.playing) {
                return;
            }

            this.whistle.playing = false;
            bass(0);
            bell(0);
            air(0);
            return;
        }

        this.whistle.playing = true;
        const pressure = gain * (inside ? 0.613 : 1);
        pan.pan.setTargetAtTime(call.pan, this.ctx.currentTime, 0.054);
        bass(0.146 * pressure, 353.7 * rate, 728 + 337 * gain);
        bell(0.114 * pressure, 479.3 * rate, 1110 + 492 * gain);
        air(0.041 * pressure, 0, 1317 * rate);
    }
    crossing(world, car, inside) {
        const pole = world.levelCrossing;

        if (!pole) {
            return;
        }

        const x = pole.x - car.x,
            z = pole.z - car.z;

        const distance = Math.hypot(x, z);

        if (distance > 142) {
            return;
        }

        const tick = Math.floor(world.uniforms.windT.value * 2.236);

        if (this.lastBell === tick) {
            return;
        }

        this.lastBell = tick;

        const c = this.ctx,
            t = c.currentTime;

        const pan = c.createStereoPanner();

        pan.pan.value = clamp(
            (x * Math.cos(car.yaw) + z * Math.sin(car.yaw)) / Math.max(5, distance),
            -0.94,
            0.94,
        );

        pan.connect(this.environment);
        const gain = (1 - distance / 142) ** 2 * (inside ? 0.54 : 1);

        const tones = [
            [782, 0.052, 0.364],
            [1481, 0.025, 0.298],
            [2973, 0.012, 0.14],
        ];

        let remaining = tones.length;

        const releaseTone = () => {
            if (!--remaining) {
                pan.disconnect();
            }
        };

        for (const [hz, level, length] of tones) {
            const bell = c.createOscillator(),
                envelope = c.createGain();

            bell.frequency.value = hz;
            envelope.gain.setValueAtTime(0.00001, t);
            envelope.gain.exponentialRampToValueAtTime(0.00001 + level * gain, t + 0.004);
            envelope.gain.exponentialRampToValueAtTime(0.00001, t + length);
            bell.connect(envelope).connect(pan);
            bell.start(t);
            bell.stop(t + length + 0.01);
            this.active.add(bell);

            bell.addEventListener('ended', () => {
                bell.disconnect();
                envelope.disconnect();
                this.active.delete(bell);
                releaseTone();
            });
        }
    }
    ambience(w, car, inside) {
        const t = this.ctx.currentTime;

        if (t - (this.lastAmbience ?? -1) < 0.083) {
            return;
        }

        this.lastAmbience = t;

        const base =
            clamp(1.13 - car.speed * 0.031, 0.21, 1) *
            (inside ? 0.43 : 1) *
            (1 - clamp(w.shelter || 0, 0, 0.96));

        const {x, z} = car;
        const water = w.waterDistance(x, z);
        const waves = clamp(1.32 - water / 162, 0, 1);
        const forest = w.woodland(x, z);
        const city = forest ? 0.193 : 0.934;
        this.location[0]?.(base * city * 0.263, 1.027);
        this.location[1]?.(base * waves * 0.314, 0.98);
        this.location[2]?.(base * (forest ? 0.311 : 0), 1.026);
        this.traffic(w, car, inside);
        this.trainHorn(w.railCall, inside);

        if (w.levelCrossing) {
            this.crossing(w, car, inside);
        }
    }
    breaker(work, car, inside) {
        if (work.beat === null || work.beat === undefined || work.beat === this.lastBlow) {
            return;
        }

        this.lastBlow = work.beat;

        const dx = work.x - car.x,
            dz = work.z - car.z,
            range = Math.hypot(dx, dz);

        if (range > 83) {
            return;
        }

        if (!this.samples.hammer) {
            const {ctx} = this;
            const buffer = ctx.createBuffer(1, Math.floor(0.216 * ctx.sampleRate), ctx.sampleRate);
            const pcm = buffer.getChannelData(0);
            const grain = this.noise.getChannelData(0);
            let low = 0;

            for (let i = 0; i < pcm.length; i++) {
                const t = i / ctx.sampleRate;
                const hit = grain[i];
                low += (hit - low) * 0.052;

                const plate =
                    Math.sin(931 * t + 3.1 * Math.sin(t * 53)) + 0.83 * Math.sin(1625 * t);

                const attack = Math.min(1, t * 1186);

                const rubble =
                    hit *
                    (0.37 * Math.exp(-134 * t) + 0.112 * Math.exp(-133 * Math.abs(t - 0.056)));

                pcm[i] =
                    attack *
                    (rubble + 1.031 * low * Math.exp(-24 * t) + 0.226 * plate * Math.exp(-43 * t));
            }

            this.samples.hammer = buffer;
        }

        const pan = (dx * Math.cos(car.yaw) + dz * Math.sin(car.yaw)) / Math.max(4, range);

        const intensity =
            (inside ? 0.181 : 0.418) *
            (1 - range / 83) ** 2 *
            (0.933 + 0.115 * Math.sin(work.beat * 4.367));

        this.playSample(
            'hammer',
            intensity,
            0.991 + 0.074 * Math.sin(work.beat * 1.633),
            pan * 0.876,
        );
    }
    traffic(w, car, inside) {
        const c = this.ctx;

        if (!this.passing) {
            const pan = c.createStereoPanner();
            pan.connect(this.environment);
            const stop = c.createStereoPanner();
            stop.connect(this.environment);
            const lane = c.createStereoPanner();
            lane.connect(this.environment);

            this.passing = {
                lane,
                twin: this.voice('sawtooth', 'lowpass', 604, lane),
                pipe: this.voice('triangle', 'lowpass', 273, lane),
                pan,
                jet: this.voice('noise', 'bandpass', 980, pan),
                motor: this.voice('triangle', 'lowpass', 427, pan),
                stop,
                air: this.voice('noise', 'bandpass', 2450, stop),
                idle: this.voice('triangle', 'lowpass', 182, stop),
            };
        }

        let weight = 0;
        let side = 0;
        let freq = 0;
        let vel = 0;
        let near = 0;
        let diesel = 0;
        let door = 0;
        let at = 0;
        let rpm = 0;
        let moto = 0;
        let motorSide = 0;
        let radio = null;
        let call = null;
        const s = Math.sin(car.yaw);
        const co = Math.cos(car.yaw);

        for (const p of w.blocks) {
            if (!p.moving || p.unloading) {
                continue;
            }

            const x = p.x - car.x;
            const z = p.z - car.z;
            const r = x * x + z * z;

            if (p.kind === 7 && r < 157 ** 2) {
                radio = p;
            }

            if (p.urgent && r < 177 ** 2) {
                call = p;
            }

            if (r > 2816) {
                continue;
            }

            const distance = Math.sqrt(r);

            const relative =
                (x * (car.vx - p.s * p.speed) + z * (car.vz + p.c * p.speed)) /
                Math.max(1, distance);

            if (p.kind === 6 && !p.down) {
                const power = clamp(p.speed / 16, 0, 1);

                const proximity =
                    Math.max(0, 1 - distance / 51) ** 2 *
                    (0.487 + 0.76 * power) *
                    (p.braking ? 0.793 : 1);

                if (proximity > moto) {
                    moto = proximity;
                    motorSide = clamp((x * co + z * s) / Math.max(3.21, distance), -0.94, 0.94);

                    let ratio;

                    if (p.speed < 10.7) {
                        ratio = 1;
                    } else if (p.speed < 16.2) {
                        ratio = 0.744;
                    } else {
                        ratio = p.speed < 22 ? 0.582 : 0.471;
                    }

                    // crank pulse with a higher harmonic and a pass-by pitch shift
                    rpm =
                        (29 +
                            0.94 * Math.sin(24 * c.currentTime + p.id) +
                            p.speed * ratio * (p.bike === 1 ? 8.21 : 6.19)) *
                        (1 + clamp(relative / 307, -0.27, 0.27));
                }
            }

            const service =
                p.kind === 5 || p.kind === 3 || p.kind === 10 || p.kind === 9 || p.spec?.mass > 3;

            if (service) {
                const hiss = p.doors ? Math.sin(p.doors * Math.PI) : 0;
                const reach = Math.max(0, 1 - distance / 34) ** 2;

                const idle =
                    reach *
                    (0.793 + 0.298 * Math.cos(c.currentTime * 16 + p.id)) *
                    (1 - 0.663 * clamp(p.speed / 11, 0, 1));

                if (idle + reach * hiss * 2 > near) {
                    near = idle + reach * hiss * 2;
                    door = reach * hiss;
                    diesel = idle;
                    at = clamp((x * co + z * s) / Math.max(3.21, distance), -0.922, 0.922);
                }
            }

            const gain =
                Math.max(0, 1 - distance / 51) ** 3 *
                clamp((car.speed + p.speed) * 0.035, 0.13, 1.3) *
                (service ? 1.248 : 1);

            if (gain <= weight) {
                continue;
            }

            side = clamp((x * co + z * s) / Math.max(3.21, distance), -0.94, 0.94);
            weight = gain;
            vel = relative;

            let engineFrequency;

            if (p.spec?.tandem) {
                engineFrequency = 67;
            } else if (p.kind === 3 || p.kind === 10) {
                engineFrequency = 81;
            } else {
                engineFrequency = service ? 91 : 111;
            }

            freq = engineFrequency + 4.81 * p.speed;
        }

        if (call) {
            this.siren ??= createSiren(this);
        }

        this.siren?.drive(car, call, inside);

        if (radio) {
            this.stereo ??= createTrafficAudio(this);
            this.stereo.drive(car, radio, inside);
            this.stereoActive = true;
        } else if (this.stereoActive) {
            this.stereo.stop();
            this.stereoActive = false;
        }

        const {pan, jet, motor, stop, idle: passingIdle, air, lane, pipe, twin} = this.passing;
        lane.pan.setTargetAtTime(motorSide, c.currentTime, 0.041);
        pipe(moto * (inside ? 0.03 : 0.076), rpm, 129 + rpm * 1.62);
        twin(moto * (inside ? 0.024 : 0.06), rpm * 2.013, 315 + rpm * 4.77);
        stop.pan.setTargetAtTime(at, c.currentTime, 0.052);
        passingIdle(diesel * (inside ? 0.023 : 0.049), 63.4 + diesel * 5.2, 202);
        air(door * (inside ? 0.071 : 0.184), 0, 2019 + door * 624);
        pan.pan.setTargetAtTime(side, c.currentTime, 0.067);
        jet(weight * (inside ? 0.192 : 0.439), 0, 904 + vel * 4.8);

        motor(
            weight * (inside ? 0.032 : 0.059),
            Math.max(60, freq * (1 + clamp(vel / 188, -0.32, 0.32))),
            429,
        );
    }
    observe(w, eye) {
        if (!this.ctx) {
            return;
        }

        if (this.inside) {
            this.inside = false;
            this.window.frequency.setTargetAtTime(16_500, this.ctx.currentTime, 0.145);
            this.cabin.frequency.setTargetAtTime(16_400, this.ctx.currentTime, 0.145);
        }

        this.train(w.metroSound, eye.yaw);
        this.platform(w.railDoors, false);
        this.ambience(w, eye, false);
        const high = clamp((eye.y - eye.ground) / 143, 0, 1);
        const air = 1 / (1 + Math.max(0, eye.y - eye.ground - 10) * 0.016);

        this.environment.gain.setTargetAtTime(
            this.pref.ambient * 0.01 * air,
            this.ctx.currentTime,
            0.145,
        );

        this.wind(0.035 + 0.134 * high, 0, 231 + high * 461);
    }
    engine(car, input, W, inside) {
        if (!this.ctx) {
            return;
        }

        const f = (car.rpm / 30) * (W.car ? 0.86 : 1);
        const v = car.speed;
        const gas = Math.max(input.gas, input.reverse);
        const power = clamp((car.rpm - 900) / 5750, 0, 1);
        const load = (0.27 + gas * 0.58 + power * 0.22) * (car.shift > 0.042 ? 0.64 : 1);

        if (this.inside !== inside) {
            this.inside = inside;

            this.cabin.frequency.setTargetAtTime(
                inside ? 1790 : 16_400,
                this.ctx.currentTime,
                0.15,
            );

            this.window.frequency.setTargetAtTime(
                inside ? 1460 : 16_500,
                this.ctx.currentTime,
                0.145,
            );
        }

        const tuning = W.car ? 0.941 : 1.04;
        this.honk(input.horn, W.car);
        this.train(W.metroSound, car.yaw, inside);
        this.platform(W.railDoors, inside);
        this.ambience(W, car, inside);

        if (W.breaker) {
            this.breaker(W.breaker, car, inside);
        }

        const enclosure = W.shelter || 0;

        this.echo.gain.setTargetAtTime(
            enclosure * (inside ? 0.159 : 0.251),
            this.ctx.currentTime,
            0.102,
        );

        this.engines[0]?.(0.69 * (1 - power * 0.87), (0.98 + power * 1.548) * tuning);

        this.engines[1]?.(
            (0.42 + load * 0.91) * clamp(power * 2.7 + 0.075, 0, 1),
            (0.48 + power * 1.16) * tuning,
        );

        this.motor.forEach((voice, i) =>
            voice(
                load * [0.101, 0.027, 0.039, 0.018, 0.012][i],
                f * [1, 1.51, 2, 3, 4][i],
                f * 3.1,
            ),
        );

        this.exhaust(0.32 * load, 0, 85 + f * 1.03);

        this.wind(
            Math.min(0.27, v * 0.005) +
                (car.boosting ? 0.22 : 0) +
                0.051 +
                0.413 * (W.flow?.near || 0),
            0,
            192 + v * 22,
        );

        this.boost((car.boosting ? 0.13 : 0) + gas * power * 0.039, 0, 990 + power * 850);

        const slip = car.air
            ? 0
            : Math.max(car.frontSlip, car.rearSlip, clamp((Math.abs(car.slip) - 0.145) * 2, 0, 1));

        const contact = car.air ? 0 : Math.min(1, v / 24);
        const roll = car.air ? 0 : clamp(v * 0.123, 0, 1) * (0.36 + 0.51 * contact);
        const verge = car.shoulder || 0;
        const squeal = clamp((slip - 0.16) * 1.13, 0, 1) * (1 - 0.83 * verge);
        this.engines[2]?.(squeal * 0.238, 0.505 + 0.264 * squeal + v * 0.0031);
        this.engines[3]?.(roll * verge * 0.327, 0.822 + contact * 0.681);
        const grit = 0.5 + 0.3 * Math.sin(car.travel * 3.1) + 0.2 * Math.sin(car.travel * 7.7);
        this.gravel(contact * grit * (0.061 + 0.283 * verge), 0, 650 + verge * 379);
        this.wheels(slip * 0.17 + contact * 0.033, 0, 1700);
        const scrape = car.scrape > 0.4 ? clamp(car.scrape / 17, 0, 1) : 0;

        this.scuff(
            scrape * (0.3 + 0.21 * grit),
            0,
            (car.hitKind === 'wood' || car.hitKind === 'sapling' ? 576 : 1640) *
                (1.08 + grit * 0.38),
        );

        this.whine(squeal * 0.0072, 720 + slip * 205 + Math.sin(this.ctx.currentTime * 36) * 42);
    }
    silence() {
        if (!this.ctx) {
            return;
        }

        this.environment.gain.setTargetAtTime(this.pref.ambient * 0.01, this.ctx.currentTime, 0.12);
        this.honk(false);
        this.stereo?.stop();
        this.siren?.stop();
        this.train(null, 0);
        this.platform(null, false);
        this.trainHorn(null, false);

        for (const source of this.active) {
            source.stop();
        }

        this.echo.gain.setTargetAtTime(0, this.ctx.currentTime, 0.038);

        for (const voice of [
            ...this.motor,
            ...this.engines,
            ...this.location,
            this.passing?.jet,
            this.passing?.motor,
            this.passing?.idle,
            this.passing?.air,
            this.passing?.twin,
            this.passing?.pipe,
            this.exhaust,
            this.wheels,
            this.wind,
            this.whine,
            this.gravel,
            this.scuff,
            this.boost,
        ]) {
            voice?.(0);
        }
    }
    percussion(pan, force) {
        const c = this.ctx;
        let pending = 0;

        return (delay, frequency, end, level, duration, q) => {
            const source = c.createBufferSource();
            const filter = c.createBiquadFilter();
            const vol = c.createGain();
            source.buffer = this.noise;
            filter.type = 'bandpass';
            filter.Q.value = q;
            source.connect(filter).connect(vol).connect(pan);
            const t = c.currentTime + delay;
            filter.frequency.setValueAtTime(frequency, t);
            filter.frequency.exponentialRampToValueAtTime(end, t + duration);
            vol.gain.setValueAtTime(0.0001, t);
            vol.gain.exponentialRampToValueAtTime(level * force, t + 0.003);
            vol.gain.exponentialRampToValueAtTime(0.0001, t + duration);
            source.start(t, Math.random());
            source.stop(t + duration + 0.01);
            this.active.add(source);
            pending++;

            source.addEventListener('ended', () => {
                source.disconnect();
                filter.disconnect();
                vol.disconnect();
                this.active.delete(source);

                if (!--pending) {
                    pan.disconnect();
                }
            });
        };
    }
    wheelKnock(p, inside) {
        const c = this.ctx;

        if (!c || !this.noise || !p.thud || this.active.size > 56) {
            return;
        }

        const pan = c.createStereoPanner();
        pan.pan.value = p.knockSide;
        pan.connect(this.cabin);

        const back = p.rearBeat,
            k = p.rubber;

        const intensity = (inside ? 1.13 : 0.729) * (p.thud * 0.65 + 0.049);
        const hit = this.percussion(pan, intensity);
        hit(0, back ? 135 : 162, back ? 46 : 63, 2.638, k ? 0.173 : 0.253, 1.121);
        hit(0.008, back ? 274 : 301, 117, 1.046, 0.128, 3.512);

        if (k) {
            hit(0, inside ? 713 : 1285, 241, 0.507, 0.064, 0.713);
        }

        if (p.thud > 0.41) {
            hit(k ? 0.031 : 0.047, 458, 83, 0.672, 0.198, 0.731);
        }
    }
    clatter({x, z, kind, first, speed}, p, inside) {
        const c = this.ctx;

        if (!c || !this.noise || this.active.size > 53) {
            return;
        }

        const dx = x - p.x,
            dz = z - p.z;

        const distance = Math.hypot(dx, dz);

        if (distance > 46) {
            return;
        }

        const pan = c.createStereoPanner();
        const side = dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw);
        pan.pan.value = clamp(side / (0.47 + distance), -0.87, 0.87);
        pan.connect(this.cabin);
        const wood = kind === 'sapling' || kind === 'bench';

        const level =
            clamp(0.107 + speed * 0.027, 0.109, 0.811) *
            (first ? 0.866 : 0.641) *
            (inside ? 0.736 : 1);

        const pitch = 0.972 + Math.sin(x + z * 0.914) * 0.066;
        const hit = this.percussion(pan, level / (1 + 0.0128 * distance * distance));
        hit(0, first ? 286 : 157, 79, wood ? 1.531 : 1.04, 0.233, 0.76);

        if (kind === 'lamp') {
            hit(0.001, 168 * pitch, 54, 1.543, 0.427, 1.634);
            hit(0.009, 367 * pitch, 317, 0.94, 0.748, 19.1);
            hit(0.04, 1227 * pitch, 1112, 0.474, 0.423, 18.3);

            if (!first) {
                hit(0.061, 3160 * pitch, 1381, 0.728, 0.259, 1.119);
            }
        } else if (wood) {
            hit(0.004, 1391 * pitch, 446, 0.67, 0.142, 0.536);
            hit(0.026, 647 * pitch, 184, 0.714, 0.179, 1.32);

            if (kind === 'sapling') {
                hit(0.071, 4355 * pitch, 938, 0.211, 0.551, 0.488);
            }
        } else {
            hit(0.002, 3290 * pitch, 1114, 0.345, 0.119, 0.714);
            let ringFrequency;

            if (kind === 'bin') {
                ringFrequency = 579;
            } else {
                ringFrequency = kind === 'bollard' ? 1346 : 912;
            }

            const ring = ringFrequency * pitch;
            hit(0.004, ring, ring * 0.931, 1.311, 0.392, 15.2);

            if (first) {
                hit(0.046, ring * 2.39, ring * 2.24, 1.152, 0.254, 22.941);
            } else {
                hit(0.072, 2163 * pitch, 657, 0.211, 0.193, 0.862);
            }
        }
    }
    // a low panel thump and the sharper crunch at the point of contact
    crash(p) {
        const c = this.ctx;

        if (!c) {
            return;
        }

        const force = Math.min(1, 0.085 + p.impact * 0.043);
        const pan = c.createStereoPanner();
        const side = (p.hitX - p.x) * Math.cos(p.yaw) + (p.hitZ - p.z) * Math.sin(p.yaw);
        pan.pan.value = clamp(side * 0.633, -0.72, 0.72);
        pan.connect(this.cabin);
        const metal = p.hitKind === 'rail' || p.hitKind === 'car';
        const knock = this.percussion(pan, force);
        knock(0, 179, 50, 2.38, 0.34 + 0.21 * force, 0.8);
        let impactFrequency;

        if (p.hitKind === 'wood') {
            impactFrequency = 828;
        } else {
            impactFrequency = metal ? 3260 : 1641;
        }

        knock(0.001, impactFrequency, 331, 0.86, 0.137, 0.52);

        if (force > 0.28) {
            knock(0.027, metal ? 1198 : 654, 172, 0.83, 0.21, 1.81);
            knock(0.094, 288, 141, 0.628, 0.284, 0.86);
        }

        if (metal && force > 0.45) {
            for (let i = 0; i < 5; i++) {
                const hz = 3400 + Math.random() * 1900;

                knock(
                    0.064 + 0.197 * Math.random(),
                    hz,
                    hz * 0.57,
                    0.17,
                    0.047 + Math.random() * 0.082,
                    1.67,
                );
            }
        }
    }
    effect(kind, intensity = 1) {
        if (!this.ctx) {
            return;
        }

        const c = this.ctx,
            now = c.currentTime;

        const impact = kind === 'hit' || kind === 'shift';
        const g = c.createGain();
        const source = impact ? c.createBufferSource() : c.createOscillator();
        const filter = c.createBiquadFilter();

        if (impact) {
            source.buffer = this.noise;
            filter.frequency.value = kind === 'shift' ? 190 : 350;
        } else {
            source.type = 'sine';
            source.frequency.value = 340;
            source.frequency.exponentialRampToValueAtTime(440, now + 0.071);
        }

        source.connect(filter).connect(g).connect(this.effects);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime((impact ? 0.94 : 0.087) * intensity, now + 0.005);

        let offset;

        if (kind === 'shift') {
            offset = 0.094;
        } else {
            offset = impact ? 0.41 : 0.165;
        }

        g.gain.exponentialRampToValueAtTime(0.0001, now + offset);

        source.start();
        source.stop(now + 0.47);
    }
}
