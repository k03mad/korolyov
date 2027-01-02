import {forEachSection} from '../forecourt/viaduct-parking-plan.js';

import {entranceRamp, stepRails, terraceEdge, terraceRise} from './terrace-plan.js';

const white = 0xe6_e1_d4;
const black = 0x34_37_39;
const paving = 0x97_85_6d;
const zinc = 0xa7_aa_a8;

export const buildMarketTerrace = builder => {
    const {box, metal, rod, concrete, level, ground} = builder;

    const run = (x, z, u, v, a) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        const length = Math.hypot(u - x, v - z);
        const n = Math.ceil(length / 1.316);
        const w = length / n;

        for (let i = 0; i < n; i++) {
            const along = (i + 0.5) * w;
            const y0 = ground(x + c * i * w - s * 0.56, z + s * i * w + c * 0.56);
            const y1 = ground(x + c * (i + 1) * w - s * 0.56, z + s * (i + 1) * w + c * 0.56);
            const y = (y0 + y1) * 0.5;
            const roll = Math.atan2(y1 - y0, w);

            const course = (d, top, h, l, color) => {
                box(
                    concrete,
                    color,
                    x + c * along + s * d,
                    y + top - h * 0.5,
                    z + s * along - c * d,
                    w + 0.005,
                    h,
                    l,
                    a,
                    0,
                    roll,
                );
            };

            const col = i % 2 ? white : black;
            course(0.013, 0.113, 0.243, 0.169, col);

            for (let step = 0; step < 3; step++) {
                const tone = (i + step) % 5 ? paving : 0x9e_8d_75;

                course(
                    0.331 + step * 0.442,
                    (terraceRise * (step + 1)) / 3 + 0.038,
                    0.251,
                    0.46,
                    tone,
                );
            }

            course(1.46, terraceRise + 0.095, 0.206, 0.182, col);
        }
    };

    level(293);

    forEachSection(terraceEdge, (x, z, u, v) => {
        const a = Math.atan2(v - z, u - x);

        if (x < entranceRamp[0] && u > entranceRamp[1]) {
            const [west, east] = entranceRamp;
            const start = z + (west - x) * Math.tan(a);
            const end = z + (east - x) * Math.tan(a);
            run(x, z, west, start, a);
            run(east, end, u, v, a);

            // кирпичная дорожка к двойным дверям пересекает все три ступени
            const mid = (west + east) * 0.5;
            const depth = 2.709;
            const edge = (start + end) * 0.5 + 0.81;
            const y = ground(mid, edge);
            const rise = ground(mid, edge - depth) - y;
            const tilt = Math.atan2(rise, depth);
            const width = (east - west) / 8;

            for (let k = 0; k < 8; k++) {
                box(
                    concrete,
                    k % 3 ? 0xa0_6c_57 : 0x98_62_51,
                    west + width * (k + 0.5),
                    y + rise * 0.5 - 0.028,
                    edge - depth * 0.5,
                    width - 0.004,
                    0.195,
                    Math.hypot(depth, rise),
                    0,
                    tilt,
                );
            }

            for (const q of [west, east]) {
                box(
                    concrete,
                    paving,
                    q,
                    y + rise * 0.5 - 0.036,
                    edge - depth * 0.5,
                    0.087,
                    0.265,
                    2.788,
                    0,
                    tilt,
                );
            }
        } else {
            run(x, z, u, v, a);
        }
    });

    level(187);

    for (const [x, z, a] of stepRails) {
        const c = Math.cos(a),
            s = Math.sin(a);

        const y = ground(x - 0.391 * c, z - 0.391 * s);
        const at = (d, h) => [x + c * d, y + h + d * 0.248, z + s * d];

        for (const d of [0, 0.709, 1.422]) {
            rod(metal, zinc, at(d, -0.05), at(d, 0.973), 0.048, 0.048, 7);

            builder.drum(
                metal,
                zinc,
                x + d * c,
                y + 0.117 + 0.244 * d,
                z + d * s,
                0.062,
                0.047,
                0.061,
                7,
            );
        }

        for (const h of [0.391, 0.64, 0.98]) {
            const w = h > 0.9 ? 0.061 : 0.027;
            rod(metal, zinc, at(-0.108, h), at(1.688, h), w, w, 7);
        }
    }

    level();
};
