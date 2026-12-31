import {clamp, mix} from '../../../core/planar.js';

const ramp = (x, low, high) => {
    const t = clamp((x - low) / (high - low), 0, 1);
    return t * t * (3 - 2 * t);
};

// a cross-section gives chainage, left toe and shoulder, right shoulder and toe, and elevation change
export const roadBank = (road, sections) => {
    const start = sections[0][0];
    const end = sections.at(-1)[0];

    const extend = d => {
        const p = road.at(d);
        return {x: p.x + (d - p.d) * p.s, z: p.z - (d - p.d) * p.c, d};
    };

    const points = [extend(start), ...road.rows.filter(q => q.d > start && q.d < end), extend(end)];
    const padding = Math.ceil(Math.max(...sections.map(row => Math.max(-row[1], row[4])))) + 2;
    const xs = points.map(p => p.x);
    const zs = points.map(p => p.z);

    const bounds = [
        Math.floor(Math.min(...xs)) - padding,
        Math.floor(Math.min(...zs)) - padding,
        Math.ceil(Math.max(...xs)) + padding,
        Math.ceil(Math.max(...zs)) + padding,
    ];

    const axis = [];

    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const len = Math.hypot(b.x - a.x, b.z - a.z);

        if (len > 0.001) {
            axis.push({a, len, s: (b.x - a.x) / len, c: (a.z - b.z) / len});
        }
    }

    const sample = (x, z) => {
        let min = padding * padding;
        let dist = start;
        let side = 0;

        for (const {a, len, s, c} of axis) {
            const u = x - a.x;
            const v = z - a.z;
            const along = clamp(u * s - v * c, 0, len);
            const gap = (u - along * s) ** 2 + (v + along * c) ** 2;

            if (gap < min) {
                min = gap;
                side = u * c + v * s;
                dist = a.d + along;
            }
        }

        if (dist <= start || dist >= end) {
            return 0;
        }

        const across = Math.sign(side) * Math.sqrt(min);
        let i = 1;

        while (sections[i][0] < dist) {
            i++;
        }

        const a = sections[i - 1];
        const b = sections[i];
        const t = (dist - a[0]) / (b[0] - a[0]);
        const at = k => mix(a[k], b[k], t);
        return ramp(across, at(1), at(2)) * ramp(across, at(4), at(3)) * at(5);
    };

    // average over a one-metre cell where the nearest segment changes on the inside of a bend
    const offset = (x, z) =>
        (sample(x - 0.32, z - 0.32) +
            sample(x + 0.32, z - 0.32) +
            sample(x - 0.32, z + 0.32) +
            sample(x + 0.32, z + 0.32)) *
        0.25;

    return {bounds, offset};
};
