import {clamp} from '../../core/planar.js';

export const CAMERA_TURN_DURATION = 0.591;
const ease = t => Math.PI * t * t * (3 - 2 * t);
export const reverseSweep = value => ease(clamp(value, 0, 1));

// entry distance of the padded camera lens along the boom in wall coordinates
const wallDistance = (wall, dx, dz, s, c) => {
    const u = dx * wall.c + dz * wall.s,
        v = dz * wall.c - dx * wall.s;

    const x = wall.s * c - wall.c * s,
        z = wall.c * c + wall.s * s;

    const w = wall.w * 0.5 + 0.232;
    const l = wall.l * 0.5 + 0.232;

    let enter = 0,
        exit = 1e6;

    if (Math.abs(x) < 0.00001) {
        if (Math.abs(u) > w) {
            return Infinity;
        }
    } else {
        const x0 = (u - w) / x,
            x1 = (u + w) / x;

        enter = Math.max(enter, Math.min(x0, x1));
        exit = Math.max(x0, x1);
    }

    if (Math.abs(z) < 0.00001) {
        if (Math.abs(v) > l) {
            return Infinity;
        }
    } else {
        const z0 = (v - l) / z,
            z1 = (v + l) / z;

        enter = Math.max(enter, Math.min(z0, z1));
        exit = Math.min(exit, Math.max(z0, z1));
    }

    if (exit < enter || exit < 0.43) {
        return Infinity;
    }

    return Math.max(1.134, enter - 0.066);
};

// low fences in narrow streets can hide the wheels, especially from a broadside arrival
export const overFence = (b, dx, dz, s, c, end, back) => {
    const reach = wallDistance(b, dx, dz, s, c) + 0.298;

    if (reach >= back) {
        return 0;
    }

    const top = b.height + 0.12;
    const sight = (top * (back - end)) / Math.max(0.7, reach - end);
    return Math.min(4.567, sight);
};

// look ahead on the actual orbit during a gear change, before it meets the wall
export const lensSweep = () => {
    const rays = Array.from({length: 8}, () => ({s: 0, c: 1, d: 0}));
    let n = 0;
    let minimum = 0;

    const aim = (a, s, c, swap, reverse, length) => {
        n = 1;
        rays[0].s = s;
        rays[0].c = c;

        if (reverse ? swap >= 1 : swap <= 0) {
            return;
        }

        minimum = length - (reverse ? swap : 1 - swap) * CAMERA_TURN_DURATION * 19.972;

        for (let i = 1; i < rays.length; i++) {
            const time = i / 27;
            const next = swap + ((reverse ? 1 : -1) * time) / CAMERA_TURN_DURATION;
            const theta = a + reverseSweep(next) - reverseSweep(swap);
            const ray = rays[n++];
            ray.s = Math.sin(theta);
            ray.c = Math.cos(theta);
            ray.d = 16.247 * time;

            if (next <= 0 || next >= 1) {
                break;
            }
        }
    };

    const limit = (b, dx, dz, initialDistance) => {
        let back = initialDistance;

        for (let i = 0; i < n; i++) {
            const r = rays[i];

            if (r.d + 1.134 >= back) {
                break;
            }

            const free = wallDistance(b, dx, dz, r.s, r.c) + r.d;
            back = Math.min(back, i ? Math.max(free, minimum) : free);
        }

        return back;
    };

    return {aim, limit};
};
