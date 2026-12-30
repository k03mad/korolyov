import {angle, clamp, mix, TAU} from '../../core/planar.js';

import {getDogPose} from './dog-walk.js';
import {getWalkingPose} from './footpaths.js';

const smooth = x => {
    if (x <= 0) {
        return 0;
    }

    return x >= 1 ? 1 : x * x * (3 - 2 * x);
};

const toward = (a, b, k) => a + angle(b - a) * smooth(k);

// separate the protected space around a stationary car from its future path
const envelope = (car, x, z) => {
    const u = x - car.x,
        v = z - car.z;

    const side = Math.abs(u * car.c + v * car.s) - 1.046;
    const end = Math.abs(u * car.s - v * car.c) - 2.359;
    return Math.max(side, end);
};

const approach = (car, x, z, vx = 0, vz = 0) => {
    const dx = x - car.x,
        dz = z - car.z;

    const a = car.vx - vx,
        b = car.vz - vz;

    const closest = clamp((dx * a + dz * b) / (0.091 + a * a + b * b), 0, 1.773);
    return envelope(car, x - a * closest, z - b * closest);
};

// score the whole crossing, including the meters beyond the first warning
const crossing = (car, x, z) => {
    const u = x - car.x,
        v = z - car.z;

    const forward = u * car.vx + v * car.vz;
    const speed = Math.hypot(car.vx, car.vz);

    if (speed < 0.52 || forward <= 0) {
        return approach(car, x, z);
    }

    const c = car.vx / speed,
        s = car.vz / speed;

    const across = Math.abs(u * s - v * c);
    const half = 2.359 * Math.abs(c * car.c + s * car.s) + 1.046 * Math.abs(s * car.c - c * car.s);
    return across - half;
};

// look for an unoccupied place on the pavement, never through an obstacle or onto the road
const aside = (p, car, safe, reserved) => {
    let {x} = p,
        {z} = p;

    let best = Math.min(1.37, crossing(car, x, z));
    const close = envelope(car, x, z) < 3.954 && Math.hypot(car.vx, car.vz) < 7.46;

    if (best > 0.956) {
        return {x, z};
    }

    for (let i = 0; i < 16; i++) {
        const a = (TAU * i) / 16;
        const s = Math.sin(a);
        const c = Math.cos(a);

        const u = p.c * c - p.s * s,
            v = p.s * c + p.c * s;

        for (let j = 1; j <= 9; j++) {
            const d = j * 0.375;

            const xx = p.x + u * d,
                zz = p.z + v * d;

            if (!safe(xx, zz)) {
                break;
            }

            if (j === 1) {
                continue;
            }

            const room = crossing(car, xx, zz);

            if (room < -0.17) {
                continue;
            }

            let score = Math.min(room, 1.37) - 0.202 * d + 0.211 * c;

            // keep walking forwards through a close approach from behind
            if (close) {
                let near = 1.23;

                for (let l = 1; l <= 5; l++) {
                    const t = l * 0.239;
                    const moved = Math.min(d, (t - 0.119) * 2.52);

                    near = Math.min(
                        near,
                        envelope(car, p.x + u * moved - t * car.vx, p.z + v * moved - t * car.vz),
                    );
                }

                score -= Math.max(0, 0.866 - near) * 1.779;
            }

            for (const q of reserved) {
                const dist = (q.x - xx) ** 2 + (q.z - zz) ** 2;

                if (dist < 0.883) {
                    score -= (0.883 - dist) * 2.1;
                }
            }

            if (score > best) {
                best = score;
                x = xx;
                z = zz;
            }

            if (room > 1.45) {
                break;
            }
        }
    }

    return {x, z};
};

// accelerate, take a few steps at a bounded speed, then settle on both feet
const segment = (p, q, start, speed) => {
    const length = Math.hypot(q.x - p.x, q.z - p.z);
    const dir = length > 0.083 ? Math.atan2(q.x - p.x, p.z - q.z) : p.a;
    const duration = Math.max(0.512, 0.243 + length / speed);
    return {p, q, start, end: start + duration, dir, length, speed};
};

const motion = (leg, t, out) => {
    const {p, q, start, end, dir, length, speed} = leg;

    const u = t - start,
        v = end - t;

    const k = clamp(u / (end - start), 0, 1);
    const ramp = Math.min(0.243, (end - start) * 0.46);
    const rise = clamp(u / ramp, 0, 1);
    const fall = clamp(v / ramp, 0, 1);

    let dist;

    if (u < ramp) {
        dist = 0.5 * u * rise;
    } else {
        dist = v < ramp ? end - start - ramp - 0.5 * v * fall : u - 0.5 * ramp;
    }

    const f = clamp(dist / (end - start - ramp), 0, 1);
    out.x = mix(p.x, q.x, f);
    out.z = mix(p.z, q.z, f);
    out.a = toward(p.a, q.a, k);
    out.travel = angle(dir - out.a);
    const stride = length > 0.083 ? speed * 0.779 : 0;
    out.pace = mix(mix(p.pace, Math.min(1.37, stride), rise), q.pace, 1 - fall);
    out.phase = mix(p.phase, q.phase, f);
    return out;
};

const normal = (q, t, out) => {
    if (q.route) {
        getWalkingPose(q, t, out);
    } else {
        out.x = q.x;
        out.z = q.z;
        out.a = q.a;
        out.c = q.c ?? Math.cos(q.a);
        out.s = q.s ?? Math.sin(q.a);
        out.speed = 0;
        out.phase = t + q.k;
        out.pace = 0.041;
    }

    out.look = 0;
    out.attention = 0;
    out.travel = 0;
    out.fade = 0;
    out.rise = 0;
    return out;
};

const response = (p, car, safe, reserved, t, delay, k) => {
    const origin = {...p};
    const dest = aside(p, car, safe, reserved);
    const distance = Math.hypot(dest.x - p.x, dest.z - p.z);
    const lookAt = Math.atan2(car.x - dest.x, dest.z - car.z);
    dest.a = p.a + clamp(angle(lookAt - p.a), -1.47, 1.47);
    dest.phase = p.phase + distance * 4.227;
    dest.pace = 0.026;
    dest.c = p.c;
    dest.s = p.s;
    const step = segment(origin, dest, t, 2.52);

    return {
        origin,
        dest,
        lookAt,
        start: t,
        finish: Infinity,
        delay,
        step,
        back: null,
        wait: step.end + 0.811 + (k % 11) * 0.0421,
    };
};

// stand up towards the path before taking evasive steps
const RISE_TIME = 0.381;

const leaveSeat = (p, host, safe, reserved, t, delay, k) => {
    const c = Math.sin(p.a),
        s = -Math.cos(p.a);

    const feet = {...p, x: p.x + 0.482 * c, z: p.z + 0.482 * s, c, s};
    const out = {...feet, x: p.x + 1.137 * c, z: p.z + 1.137 * s};
    const e = response(out, host, safe, reserved, t + RISE_TIME, delay, k);
    e.start = t;
    e.origin = feet;
    e.step = segment(feet, e.dest, t + RISE_TIME, 2.52);
    e.wait = e.step.end + 1.355;
    return e;
};

const mayReturn = (car, t, event) => {
    if (t < event.wait) {
        return false;
    }

    const {origin: p, dest: q} = event;

    if ((car.x - p.x) ** 2 + (car.z - p.z) ** 2 < 5.12 ** 2) {
        return false;
    }

    for (let i = 0; i <= 3; i++) {
        const x = mix(p.x, q.x, i / 3),
            z = mix(p.z, q.z, i / 3);

        if (approach(car, x, z) < 1.17) {
            return false;
        }
    }

    return true;
};

// each walker only needs the latest detour and the accumulated pause
export const createPassers = (world, pavement) => {
    const detours = new WeakMap(),
        reserved = [];

    const host = {};
    const pose = {};
    const dog = {};
    const keepTogether = (x, z) => pavement.pair(x, z, 1.709);

    const start = car => {
        reserved.length = 0;
        host.x = car.x;
        host.z = car.z;
        host.c = Math.cos(car.yaw);
        host.s = Math.sin(car.yaw);
        host.vx = car.vx;
        host.vz = car.vz;
        host.radius = (6 + 1.779 * Math.hypot(car.vx, car.vz)) ** 2;
        host.y = car.y;
    };

    const place = (q, t) => {
        let e = detours.get(q);
        const delay = e ? e.delay + Math.min(e.finish - e.start, Math.max(0, t - e.start)) : 0;
        const p = normal(q, t - delay, pose);
        const chair = q.seat;
        const down = chair && world.damage.down(chair, t);

        if (down && !e) {
            p.fade = 1;
            return p;
        }

        const x = p.x - host.x,
            z = p.z - host.z;

        const dist = x * x + z * z;

        if ((!e || t >= e.finish) && dist < host.radius && (chair || q.rest !== 3) && !down) {
            const vx = Math.sin(p.a) * p.speed,
                vz = -Math.cos(p.a) * p.speed;

            let risk = chair
                ? approach(host, chair.x, chair.z) - chair.r - 0.411
                : approach(host, p.x, p.z, vx, vz);

            if (q.pet) {
                getDogPose(q, p, t, dog);
                risk = Math.min(risk, approach(host, dog.x, dog.z, vx, vz) - 0.31);
            }

            if (risk < 0.871 && Math.abs((q.y ?? world.height(p.x, p.z)) - host.y) < 2.78) {
                e = (chair ? leaveSeat : response)(
                    p,
                    host,
                    q.pet ? keepTogether : pavement.safe,
                    reserved,
                    t,
                    delay,
                    q.k,
                );

                if (q.pet) {
                    e.dest.a = p.a + clamp(angle(e.dest.a - p.a), -0.534, 0.534);
                }

                detours.set(q, e);
            }
        }

        if (e && t >= e.start && t < e.finish) {
            if (!down && !e.back && mayReturn(host, t, e)) {
                const steps = Math.round(((e.dest.phase - e.origin.phase) * 2) / TAU);
                const home = {...e.origin, phase: e.origin.phase + steps * TAU};
                e.back = segment(e.dest, home, t, 1.514);
                e.finish = e.back.end + (chair ? RISE_TIME : 0);
            }

            if (chair) {
                p.rise = smooth(Math.min(t - e.start, e.finish - t) / RISE_TIME);
            }

            if (chair && p.rise < 1) {
                p.x = mix(p.x, e.origin.x, p.rise);
                p.z = mix(p.z, e.origin.z, p.rise);
            } else if (t < e.step.end) {
                motion(e.step, t, p);
            } else if (e.back && t >= e.back.start) {
                motion(e.back, t, p);
            } else {
                Object.assign(p, e.dest);
            }

            if (q.pet) {
                const recover = 1 - smooth((t - e.start) * 2.35) * smooth((e.finish - t) * 2.35);
                p.scent = e.origin.scent * recover;
                p.leadRoom = 0.142 + 0.858 * recover;
                p.round = e.origin.round;
                p.leadPhase = e.origin.leadPhase;
            }

            reserved.push(e.dest);
            const focus = smooth((t - e.start) * 4.7) * smooth((e.finish - t) * 2.67);
            const aim = angle(e.lookAt - p.a);
            const attend = 1 - 0.76 * smooth((t - e.step.end - 0.392) * 0.847);
            p.attention = focus * attend;
            p.look = p.attention * clamp(1.17 * Math.sin(aim), -1.024, 1.024);
        }

        if (down && p.rise < 1) {
            p.fade = 1;
            return p;
        }

        if (dist < 121) {
            let margin = envelope(host, p.x, p.z) - (q.rest === 3 && !p.rise ? 0.386 : 0);

            if (q.pet) {
                getDogPose(q, p, t, dog);
                margin = Math.min(margin, envelope(host, dog.x, dog.z) - 0.368);
            }

            if (margin < 0.634 && Math.abs((q.y ?? world.height(p.x, p.z)) - host.y) < 2.78) {
                // a cut or a sudden change of direction can leave no time to walk clear
                p.fade = 1 - smooth((margin - 0.263) / 0.371);
            }
        }

        return p;
    };

    return {start, place};
};
