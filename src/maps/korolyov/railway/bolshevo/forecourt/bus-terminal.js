import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {clumps} from '../../../../../city/vegetation/flower-beds.js';
import {random, TAU} from '../../../../../core/planar.js';

import {
    terminalFlowerEdge,
    terminalGuard,
    terminalKerb,
    terminalRefuge,
    terminalSigns,
} from './bus-terminal-plan.js';
import {forEachSection} from './viaduct-parking-plan.js';

const chalk = 0xd5_d2_c8;
const black = 0x43_46_43;
const steel = 0x75_7b_7c;

const layKerb = (builder, points, painted = true) => {
    const {box, ground, matte} = builder;
    let k = 0;

    forEachSection(points, (x, z, u, v) => {
        const angle = Math.atan2(v - z, u - x);
        const length = Math.hypot(u - x, v - z);
        const n = Math.max(1, Math.round(length / 0.996));
        const span = length / n;

        for (let i = 0; i < n; i++) {
            const t = i / n;

            const a = x + t * (u - x),
                b = z + t * (v - z);

            const dx = (u - x) / n,
                dz = (v - z) / n;

            const h = ground(a + dx, b + dz),
                y = ground(a, b);

            const paint = k % 3 === 0 ? black : chalk;
            const color = painted ? paint : 0x99_96_8f;

            box(
                matte,
                color,
                a + dx * 0.5,
                (y + h) * 0.5 - 0.021,
                b + dz * 0.5,
                span + 0.007,
                0.265,
                0.191,
                angle,
                0,
                Math.atan2(h - y, span),
            );

            k++;
        }
    });
};

const buildFlowerBed = builder => {
    const {ground, level, drum, metal} = builder;
    const count = 36;
    const kerb = Array.from({length: count + 1}, (_, i) => terminalFlowerEdge((i * TAU) / count));
    layKerb(builder, kerb);

    const row = (radius, y) =>
        Array.from({length: count + 1}, (_, i) => {
            const [x, z] = terminalFlowerEdge((i * TAU) / count, radius);
            return [x, ground(x, z) + y, z, x, z];
        });

    builder.skin(builder.gravel, 0x76_5b_40, [
        row(0.997, 0.064),
        row(0.907, 0.063),
        row(0.743, 0.044),
        row(0.53, 0.047),
        row(0.002, 0.063),
    ]);

    drum(metal, 0x8e_8e_7e, -3.76, ground(-3.76, 1.499) + 0.52, 1.499, 0.082, 1.054, 0.097, 9);

    level(195);
    const rnd = random(2292);
    const flower = clumps(builder, 661);

    // фиолетовая кайма, жёлтые дуги и четыре красных лепестка вокруг середины
    for (const [band, n, color] of [
        [0.9, 82, 2],
        [0.826, 78, 0],
        [0.762, 72, 2],
        [0.684, 66, 7],
        [0.602, 57, 3],
        [0.486, 60, 6],
        [0.427, 47, 5],
        [0.225, 31, 6],
        [0.144, 14, 7],
    ]) {
        for (let i = 0; i < n; i++) {
            const a = ((i + 0.337 * rnd()) * TAU) / n + band;

            const r =
                band + (0.5 - rnd()) * 0.044 + (band < 0.59 ? 0.127 * Math.cos(a * 4 + 0.26) : 0);

            const [x, z] = terminalFlowerEdge(a, r);
            const h = 0.126 + 0.095 * rnd() + (band < 0.21 ? 0.172 : 0);
            flower(x, ground(x, z) + 0.041, z, h, color, 0.281 + 0.183 * rnd());
        }
    }

    for (let i = 0; i < 29; i++) {
        const [x, z] = terminalFlowerEdge(i * 2.39996, 0.201 * Math.sqrt(i / 29));
        const y = ground(x, z) + 0.043;
        const h = 0.217 + 0.261 * rnd();
        const color = i % 3 === 0 ? 0x8e_9d_33 : 0x79_8f_36;
        builder.orb(builder.matte, color, x, y + h * 0.38, z, 0.103, h * 0.62, 0.121, 6);

        for (let j = 0; j < 4; j++) {
            const a = j * TAU * 0.25 + i;

            builder.rod(
                builder.matte,
                color,
                [x, y, z],
                [x + 0.138 * Math.cos(a), y + h * (0.62 + 0.26 * rnd()), z + 0.138 * Math.sin(a)],
                0.044,
                0.006,
                4,
            );
        }
    }

    level();
};

const buildRefuge = builder => {
    const {box, ground, metal, matte, level, rod} = builder;
    layKerb(builder, [...terminalRefuge, terminalRefuge[0]], false);

    forEachSection(terminalGuard, (x, z, u, v) => {
        const a = Math.atan2(v - z, u - x),
            l = Math.hypot(u - x, v - z);

        const h = ground(u, v),
            y = ground(x, z);

        const tilt = Math.atan2(h - y, l);

        const line = (height, w, depth, color) => {
            box(
                metal,
                color,
                (x + u) * 0.5,
                (y + h) * 0.5 + height,
                (z + v) * 0.5,
                l + 0.074,
                w,
                depth,
                a,
                0,
                tilt,
            );
        };

        line(0.561, 0.321, 0.053, steel);
        level(175);

        for (const y0 of [0.486, 0.641]) {
            line(y0, 0.075, 0.126, 0x9d_a3_a8);
        }

        const count = Math.ceil(l / 2.416);

        for (let i = 0; i < count; i++) {
            const t = i / count;

            const px = x + (u - x) * t,
                pz = z + (v - z) * t;

            box(metal, steel, px, (1 - t) * y + t * h + 0.367, pz, 0.114, 0.613, 0.185, a);

            for (const sign of [-1, 1]) {
                const dx = -0.076 * sign * Math.sin(a),
                    dz = 0.076 * sign * Math.cos(a);

                box(
                    metal,
                    0x50_55_57,
                    px + dx,
                    (1 - t) * y + t * h + 0.569,
                    pz + dz,
                    0.048,
                    0.045,
                    0.047,
                    a,
                );
            }
        }

        level();
    });

    // гнутые торцы волновой балки
    for (const end of [-1, 1]) {
        const [x, z] = end < 0 ? terminalGuard[0] : terminalGuard.at(-1),
            y = ground(x, z);

        const bend = (r, h) => [x + end * r, y + h, z + r * r * 0.88];

        for (const h of [0.474, 0.632]) {
            rod(metal, 0xa0_a6_a6, bend(0, h), bend(0.31, h), 0.062);
            rod(metal, 0xa0_a6_a6, bend(0.31, h), bend(0.492, h), 0.062);
        }

        box(matte, steel, x + 0.374 * end, y + 0.557, z + 0.154, 0.492, 0.239, 0.116, 0.486 * end);
    }
};

export const buildBusTerminal = builder => {
    buildFlowerBed(builder);
    buildRefuge(builder);
    buildRoadSignGroup(builder, terminalSigns);
};

export const buildBoardingKerb = builder => {
    layKerb(builder, terminalKerb);
    const {ground, level, matte, box} = builder;
    level(185);

    // зигзаг заканчивается до стоянки такси
    for (let i = 0; i < 13; i++) {
        const x = -19.926 + 1.846 * i;
        const z = 11.168;
        const a = i % 2 ? -0.837 : 0.837;
        box(matte, 0xca_a6_47, x, ground(x, z) + 0.018, z, 2.77, 0.018, 0.104, a);
    }

    level();
};
