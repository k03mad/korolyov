import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {sillBase, storey} from './apartment-plots.js';

export const roofEdge = 0x6a_3f_42;
export const basement = 0x8e_4d_43;
export const cream = 0xf0_d8_9d;
export const chalk = 0xf1_ef_e3;
const metalwork = 0x59_57_4c;
const sides = [-1, 1];

// верхние ряды панелей и нижняя подшивка выступающих лоджий
export const buildBay = (
    builder,
    w,
    levels,
    seed,
    {narrow = false, grille = false, depth = 1.6, plaster = cream, cap = chalk, start = 0} = {},
) => {
    const {box, pose, matte, level, metal} = builder;
    const top = sillBase + storey * levels;
    const white = Math.min(3, levels - 1);
    const opening = narrow ? 1.435 : w - 0.204;
    const tile = narrow ? wallFinish.whiteBrick : wallFinish.painted;

    box(matte, basement, 0, 0.103, -depth * 0.51, w, 1.687, depth * 0.958);

    if (!narrow) {
        box(matte, 0x52_3e_36, 0, 0.335, -0.493, w - 0.216, 1.179, 0.093);

        for (const s of sides) {
            box(matte, basement, s * (w * 0.5 - 0.059), 0.294, -0.361, 0.138, 1.379, 0.718);
        }
    }

    for (const [first, rows, color] of [
        [start, levels - white - start, plaster],
        [levels - white, white, cap],
    ]) {
        const base = sillBase + first * storey;

        box(
            matte,
            color,
            0,
            base + rows * storey * 0.5,
            -depth * 0.5,
            w - 0.019,
            rows * storey,
            depth,
        );

        buildElevation(builder, {
            w: w - 0.014,
            z: 0.013,
            base,
            h: storey,
            rows,
            width: opening,
            height: narrow ? 1.557 : 1.617,
            tile,
            color,
            kind: narrow ? wallStyle.flat : wallStyle.inset,
            seed: seed + first * 0.0162,
        });
    }

    box(metal, roofEdge, 0, top + 0.248, -0.131, w + 0.015, 0.558, 0.438, 0, -0.196);
    box(metal, roofEdge, 0, top + 0.554, -depth * 0.5, w, 0.108, depth + 0.187);
    level(273);

    for (let i = start; i < levels; i++) {
        const y = sillBase + storey * i;
        const tint = i < levels - white ? plaster : cap;

        if (narrow) {
            box(matte, 0x88_73_63, 0, y + 0.335, 0.024, 1.778, 0.452, 0.036);
            box(matte, 0x87_72_63, 0, y + 2.503, 0.032, 1.788, 0.197, 0.082);
            box(matte, 0x98_82_70, 0, y + 2.643, 0.039, 0.614, 0.127, 0.089);

            for (const s of sides) {
                box(matte, tint, s * 0.762, y + 0.337, 0.049, 0.043, 0.481, 0.042);
            }

            continue;
        }

        box(metal, 0xb6_b4_aa, 0, y + 0.936, 0.042, w - 0.09, 0.05, 0.156);
        box(matte, tint, 0, y + 0.244, 0.032, w - 0.426, 0.061, 0.071);

        for (const s of sides) {
            box(matte, tint, s * (w * 0.5 - 0.073), y + storey * 0.5, 0.029, 0.085, storey, 0.064);
            box(matte, tint, s * (w * 0.5 - 0.228), y + 0.424, 0.032, 0.054, 0.431, 0.071);
        }
    }

    if (grille && !start) {
        level(144);
        const r = opening * 0.5;
        const low = sillBase + (narrow ? 0.773 : 0.953);
        const high = low + 1.605;
        const count = Math.ceil(opening / 0.276);

        for (let i = 0; i < count; i++) {
            const l = -r + (i * opening) / count;
            const u = l + opening / count;

            for (const s of sides) {
                const [x, t] = s < 0 ? [l, u] : [u, l];

                builder.line(
                    metal,
                    metalwork,
                    [
                        [x, low, 0.146],
                        [t, low + 0.39, 0.146],
                        [x, low + 0.802, 0.146],
                        [t, high - 0.397, 0.146],
                        [x, high, 0.146],
                    ],
                    0.019,
                );
            }
        }

        for (const y of [low, high]) {
            box(metal, metalwork, 0, y, 0.131, w - 0.126, 0.039, 0.127);
        }
    }

    level();

    if (seed % 1 < 0.47) {
        const row = 1 + Math.floor(((seed * 19.74) % 1) * (levels - 2));

        pose(0, 0, 0.073, 0, () =>
            buildCondenser(builder, w * 0.25, sillBase + row * storey + 0.456),
        );
    }
};

export const buildStreetWall = (
    builder,
    w,
    levels,
    seed,
    {door, white, tinted, hatch, pickup, patterned, ivory, insetEnd = 0, redTop} = {},
) => {
    const {pose, box, matte, metal} = builder;
    const middle = (w - 14.2) * 0.5;
    const trim = tinted ? 0xc3_77_61 : 0xd9_b8_99;
    const surround = ivory ? 0xd4_8a_72 : trim;
    const cap = color => (redTop ? 0xc1_5f_4c : color);

    for (const s of sides) {
        for (const [x, span] of [
            [w * 0.5 - 2, 4],
            [middle * 0.5, middle],
        ]) {
            const value = seed + 0.348 * s + 0.18 * x;

            const center = span === middle;
            const vent = center && hatch && s < 0;
            const shutter = center && pickup;

            pose(s * x, 0, 0, 0, () => {
                buildBay(builder, span, levels, value, {
                    narrow: !center && s === insetEnd,
                    grille: ivory || patterned || value % 1 < 0.571,
                    plaster: white || ivory ? chalk : cream,
                    cap: cap(tinted ? 0xc2_8c_7d : chalk),
                    start: vent || shutter ? 1 : 0,
                });

                if (patterned && center) {
                    builder.level(128);

                    for (let i = vent ? 1 : 0; i < levels; i++) {
                        const y = sillBase + storey * i + 0.554;

                        pose(
                            0,
                            y,
                            0.048,
                            0,
                            () => {
                                const tint = i < levels - 3 ? cream : 0xc2_8c_7d;
                                builder.drum(matte, tint, 0, 0, 0, 0.298, 0.092, 0.271, 16);
                                builder.drum(matte, tint, 0, 0.047, 0, 0.201, 0.054, 0.213, 16);
                            },
                            1,
                            Math.PI * 0.5,
                        );
                    }

                    builder.level();
                }

                if (vent || shutter) {
                    box(matte, cream, 0, 2.185, -0.822, span, 3.396, 1.559);
                    const width = vent ? 1.203 : span - 0.18;
                    const h = vent ? 2.135 : 1.605;
                    const y = vent ? 1.061 : 2.627;
                    box(metal, 0xa1_a8_a4, 0, y, 0.015, width, h, 0.129);
                    builder.level(146);

                    for (let i = 1; i < 20; i++) {
                        box(
                            metal,
                            0xce_ce_c5,
                            0,
                            y + h * (i / 20 - 0.5),
                            0.081,
                            width - 0.074,
                            0.038,
                            0.031,
                        );
                    }

                    if (vent) {
                        box(metal, metalwork, 0, 2.559, 0.119, 0.227, 0.168, 0.203);
                        box(metal, metalwork, 0.524, 2.743, 0.069, 1.125, 0.037, 0.052);
                    }

                    builder.level();
                }
            });
        }

        pose(s * (w * 0.5 - 5.55), 0, -1.6, 0, () => {
            buildBay(builder, 3.1, levels, seed + 0.142 * s, {
                narrow: true,
                grille: patterned || ivory,
                depth: 0.213,
                plaster: white ? cream : surround,
                cap: cap(tinted ? 0xc3_77_61 : chalk),
                start: pickup && s > 0 ? 1 : 0,
            });

            if (s < 0 && door) {
                box(matte, cream, 0, 1.916, 0.132, 3.071, 4.637, 0.128);
                box(matte, basement, 0, 0.296, 0.203, 3.082, 1.225, 0.083);
                box(metal, 0x53_31_2f, 0.321, 1.132, 0.288, 1.107, 2.243, 0.111);
                box(metal, 0x96_91_80, 0.702, 1.119, 0.371, 0.038, 0.251, 0.061);
                box(metal, metalwork, -0.854, 1.79, 0.215, 0.64, 0.453, 0.067);

                for (let i = 0; i < 4; i++) {
                    box(metal, chalk, -1.094 + 0.164 * i, 1.79, 0.27, 0.026, 0.441, 0.037);
                }
            }
        });
    }
};
