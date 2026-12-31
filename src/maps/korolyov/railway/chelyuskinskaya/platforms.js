import {buildPlatformStair} from '../platforms/side-stairs.js';

import {buildStairPavilion, buildTicketHall} from './pavilions.js';

const red = 0xb9_28_25;
const steel = 0x8a_90_8d;
const dark = 0x4c_52_52;
const white = 0xe1_e1_d8;

// three separate barrel vaults with the columns on the forest side
const canopy = (builder, pt, strip, span, first, last) => {
    const {skin, rod, metal, matte, level, lamp, light} = builder;
    const ends = [-span / 2 - 0.041, span / 2 + 0.041];

    const point = (u, i, r = 0) => {
        const t = (i * Math.PI) / 21;
        return pt(u, 1.128 + (2.475 + r) * Math.sin(t), -0.86 + (2.865 + r) * Math.cos(t));
    };

    const arch = r => Array.from({length: 14}, (_, i) => ends.map(u => point(u, i, r)));
    skin(matte, 0x71_75_74, arch(0), false);
    skin(matte, 0x99_9c_9b, arch(-0.098), true);
    strip(matte, steel, 0, 0.572, 1.981, span + 0.052, 1.174, 0.078);
    strip(metal, red, 0, 1.082, 1.936, span + 0.056, 0.088, 0.09);
    level(313);

    for (const i of [1, 4, 7, 10, 13]) {
        rod(metal, dark, point(ends[0], i, -0.124), point(ends[1], i, -0.124), 0.061);
    }

    for (const u of [ends[0], 0, ...(last ? [ends[1]] : [])]) {
        const edge = (last && u > 0) || (first && u < 0);
        rod(metal, steel, pt(u, 0, 1.876), point(u, 0, -0.116), 0.12);

        for (let i = 0; i < 13; i++) {
            rod(metal, white, point(u, i, -0.102), point(u, i + 1, -0.102), edge ? 0.133 : 0.092);

            if (edge) {
                rod(metal, steel, point(u, i, 0.029), point(u, i + 1, 0.029), 0.104);
            }
        }
    }

    strip(lamp, light(0xe4_f1_ff), 0, 3.319, 0.182, 2.658, 0.06, 0.151);
    level();
};

const stationSign = (builder, pt, strip, v, a, side) => {
    const {panel, letters, metal, matte, light} = builder;

    for (const x of [-1.483, 1.483]) {
        strip(metal, steel, x, 1.637, v, 0.076, 3.279, 0.087);
    }

    strip(matte, 0x36_3b_3d, 0, 2.793, v, 3.815, 0.949, 0.132);
    strip(matte, red, 0, 2.365, v, 3.829, 0.163, 0.161);

    for (const s of [-1, 1]) {
        const face = a + (s * side < 0 ? Math.PI : 0);

        const label = (title, h, w, y) =>
            panel(letters(title), light(white, 0.892), ...pt(0, y, v + s * 0.079), w, h, face);

        label('Челюскинская', 0.342, 3.348, 2.998);
        label('Chelyuskinskaya', 0.194, 2.52, 2.629);
    }
};

const platformLight = (builder, pt, strip, v, paired) => {
    const {metal, rod, light, lamp} = builder;
    strip(metal, steel, 0, 2.61, v, 0.093, 5.251, 0.096);

    for (const sign of paired ? [1, -1] : [-1]) {
        rod(metal, steel, pt(0, 5.15, v), pt(0, 5.541, v + sign * 0.995), 0.069);
        strip(metal, dark, 0, 5.568, v + sign * 1.042, 0.239, 0.133, 0.536);
        strip(lamp, light(0xff_f0_d3), 0, 5.497, v + sign * 1.042, 0.187, 0.041, 0.441);
    }
};

const platformBench = (builder, strip, v) => {
    const {metal, matte} = builder;

    for (const x of [-0.876, 0.876]) {
        strip(metal, red, x, 0.263, v, 0.109, 0.539, 0.45);
    }

    for (let i = -2; i <= 2; i++) {
        strip(matte, white, 0, 0.507, v + i * 0.133, 2.633, 0.072, 0.118);
    }
};

export const buildChelyuskinskayaSection = (builder, station, pt, strip, j, span, a) => {
    const {side, island, width, sideStairs} = station;
    const {matte, metal, level, rod} = builder;
    const depth = width * 0.5;
    const east = side < 0 && !island;
    const stair = sideStairs?.has(j);
    const isHall = side > 0 && j >= 23 && j <= 25;
    const isPassage = island && [28, 29, 32, 33].includes(j);
    const floor = east ? 0xaa_94_7d : 0x91_83_76;

    // keep the stair wells open between the two island edges
    const slab = (v, w) => {
        strip(matte, floor, 0, -0.151, v, span + 0.067, 0.297, w);
        strip(matte, 0x69_60_55, -span * 0.5, 0.002, v, 0.014, 0.014, w - 0.073);
    };

    if (isPassage) {
        for (const s of [-1, 1]) {
            slab((s * (depth + 1.106)) / 2, depth - 1.106);
        }

        if (j === 28 || j === 33) {
            const dir = j === 28 ? 1 : -1;

            builder.pose(...pt(dir * span * 0.5, 0, 0), a + (dir < 0 ? Math.PI : 0), () =>
                buildStairPavilion(builder, span * 2, true),
            );
        }
    } else {
        slab(0, width);
    }

    for (const s of [-1, 1]) {
        strip(matte, white, 0, -0.168, s * (depth - 0.066), span + 0.079, 0.348, 0.144);

        if (island || s < 0) {
            strip(
                matte,
                east ? 0xf1_cf_6c : white,
                0,
                0.009,
                s * (depth - 0.294),
                span + 0.051,
                0.018,
                east ? 0.238 : 0.114,
            );
        }
    }

    level(368);

    for (const u of [-1.62, 1.62]) {
        for (const s of [-1, 1]) {
            strip(matte, 0xa9_a6_9d, u, -0.897, s * (depth - 0.56), 0.369, 1.402, 0.341);
            strip(matte, 0x73_76_76, u, -0.34, s * (depth - 0.56), 0.464, 0.161, 0.802);
        }
    }

    if (stair) {
        buildPlatformStair(builder, pt, strip, span, depth);
    } else if (!island && !isHall) {
        const v = depth - 0.11;

        for (const h of [0.215, 1.141]) {
            strip(metal, h > 1 ? red : steel, 0, h, v, span + 0.029, 0.063, 0.071);
        }

        const count = east ? 4 : 20;

        for (let i = 0; i < count; i++) {
            const l = (i / count - 0.5) * span;
            strip(metal, white, l, 0.584, v, 0.039, 1.153, 0.041);

            if (east) {
                for (const s of [-1, 1]) {
                    rod(
                        metal,
                        white,
                        pt(l, 0.672 + s * 0.419, v),
                        pt(l + span / count, 0.672 - s * 0.419, v),
                        0.042,
                    );
                }
            }
        }
    }

    level();

    if (isHall) {
        if (j === 24) {
            builder.pose(...pt(0, 0, depth + 1.319), a + Math.PI, () => buildTicketHall(builder));
        }

        return;
    }

    if (isPassage || stair) {
        return;
    }

    const cover =
        east &&
        [
            [0, 6],
            [18, 25],
            [35, 41],
        ].find(([start, end]) => j >= start && j <= end);

    if (cover) {
        canopy(builder, pt, strip, span, cover[0] === j, cover[1] === j);
    } else if (j % 3 === 1) {
        platformLight(builder, pt, strip, island ? 0 : depth - 0.324, east);
    }

    level(276);

    if ([2, 10, 17, 26, 34, 40].includes(j) && !cover) {
        stationSign(builder, pt, strip, island ? 0 : depth - 0.327, a, side);
    } else if (j % 3 === 2) {
        platformBench(builder, strip, island ? 0 : depth - 0.642);
    }

    level();
};
