import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {plainTop, skirting, OCHRE, PLINTH, CLAY} from '../../buildings/facades/precast.js';

import {getHouse17FloorLevel, HOUSE17_EAVES, HOUSE17_BASE_HEIGHT} from './house-17-2-plan.js';

export const TERRACOTTA_RED = 0xc2_78_5a;
export const TERRACOTTA_ROSE = 0xcd_87_83;
export const TERRACOTTA_BRICK = 0xad_54_43;
const cream = 0xf5_eb_dd;
const deck = (outline, y, d = 0) => outline.map(([x, z]) => [x, y, z + d]);

const ridge = (builder, x, w, z = 1.316, height = HOUSE17_EAVES, extra = 0.093) => {
    const u = w * 0.5 + 0.171;
    const h = height + extra;
    const y = h + Math.min(w * 0.297 + 1.013, 2.371);
    const l = [x - u, h, z];
    const r = [x + u, h, z];
    const c = [x, y, -0.021];
    const s = [x - u, h, -0.126];
    const t = [x + u, h, -0.121];
    const {matte, metal} = builder;

    builder.skin(metal, 0x82_32_2d, [
        [s, l, r, t],
        [c, c, c, c],
    ]);

    builder.box(matte, 0x84_5d_49, x, h - 0.086, z * 0.5, w + 0.253, 0.154, z + 0.232);
    builder.line(matte, 0x58_1d_1b, [s, l, r, t], 0.132, 0.164);
    builder.rod(metal, 0xad_59_4c, l, c, 0.068);
    builder.rod(metal, 0xad_59_4c, r, c, 0.068);
    builder.level(251);

    for (let i = 1; i < Math.round(w / 0.437); i++) {
        const ridgeU = i / Math.round(w / 0.437);
        const v = ridgeU < 0.5 ? ridgeU * 2 : 2 - 2 * ridgeU;
        const a = l[0] + (w + 0.342) * ridgeU;
        builder.rod(metal, 0x60_27_25, [a, h, z], [a, h + (y - h) * v, z * (1 - v)], 0.034, 0.036);
    }

    builder.level();
};

// sloping metal facing on the outer side of a slab. The glass wraps the curve above it
const apron = (builder, outline, i, color, round) => {
    const {matte, metal} = builder;
    const y = getHouse17FloorLevel(i);
    builder.skin(matte, color, [deck(outline, y - 0.169, 0.021), deck(outline, y + 0.919, 0.021)]);

    builder.skin(metal, 0x72_3e_31, [
        deck(outline, y + 0.915, 0.047),
        deck(outline, y + 0.997, 0.059),
    ]);

    builder.level(258);
    builder.skin(metal, CLAY, [deck(outline, y - 0.168, 0.065), deck(outline, y - 0.109, 0.089)]);

    if (round) {
        builder.skin(matte, color, [
            deck(outline, y + 0.697, 0.068),
            deck(outline, y + 0.903, 0.1),
        ]);
    } else {
        const [x, z] = outline[1],
            [u] = outline.at(-2),
            w = u - x;

        const a = x + w * 0.145,
            b = u - w * 0.145;

        builder.skin(matte, 0x66_34_25, [
            [
                [a, y + 0.289, z + 0.129],
                [b, y + 0.289, z + 0.129],
            ],
            [
                [a, y + 0.419, z + 0.114],
                [b, y + 0.419, z + 0.114],
            ],
        ]);

        builder.skin(matte, color, [
            [
                [a, y + 0.322, z + 0.209],
                [b, y + 0.322, z + 0.209],
            ],
            [
                [x, y + 0.831, z + 0.21],
                [u, y + 0.831, z + 0.21],
            ],
        ]);

        for (const s of [-1, 1]) {
            const x0 = s < 0 ? x : u;
            const v = s < 0 ? a : b;

            builder.skin(matte, color, [
                [
                    [x0, y + 0.794, z + 0.216],
                    [x0, y + 0.857, z + 0.021],
                ],
                [
                    [v, y + 0.318, z + 0.223],
                    [v, y + 0.29, z + 0.021],
                ],
            ]);
        }
    }

    builder.level();
};

export const buildGlazedBalconyStack = (builder, x, w, seed, options = {}) => {
    const {
        round = true,
        reach = 1.157,
        arc = Math.min(0.296, w * 0.141),
        tint = TERRACOTTA_RED,
        separator = true,
        from = 0,
        to = 17,
        open = [],
        crest = true,
        baseTone = PLINTH,
        wall = OCHRE,
        shadow = false,
        wrap = 0,
    } = options;

    const {box, metal, matte} = builder;

    const u = w * 0.5 - 0.043,
        v = round ? reach - arc : reach;

    let count;

    if (round) {
        count = w < 3.6 ? 4 : 6;
    } else {
        count = 1;
    }

    const outline = [[x - u, -0.12]];

    for (let i = 0; i <= count; i++) {
        const t = (i / count) * 2 - 1;

        if (wrap) {
            const theta = (1 + wrap * t) * Math.PI * 0.25;
            outline.push([x + wrap * u * (2 * Math.sin(theta) - 1), reach * Math.cos(theta)]);
        } else {
            outline.push([x + t * u, v + (1 - t * t) * (reach - v)]);
        }
    }

    outline.push([x + u, -0.118]);

    if (from) {
        if (!wrap) {
            box(
                matte,
                0xe1_d8_ce,
                x,
                getHouse17FloorLevel(from) - 0.15,
                v * 0.5,
                w - 0.074,
                0.116,
                v + 0.082,
            );
        }

        const center = [x, getHouse17FloorLevel(from) - 0.189, -0.071];

        builder.skin(matte, 0xa5_98_84, [
            deck(outline, getHouse17FloorLevel(from) - 0.18),
            outline.map(() => center),
        ]);
    } else {
        skirting(builder, x, w, 0, baseTone);
        box(matte, baseTone, x, 0.273, v * 0.5, w - 0.02, 1.173, v);

        for (let i = 1; i < outline.length - 2; i++) {
            const left = outline[i],
                right = outline[i + 1];

            builder.skin(matte, baseTone, [
                [
                    [left[0], -0.611, left[1]],
                    [right[0], -0.611, right[1]],
                ],
                [
                    [left[0], HOUSE17_BASE_HEIGHT, left[1]],
                    [right[0], HOUSE17_BASE_HEIGHT, right[1]],
                ],
            ]);
        }
    }

    const n = Math.max(4, Math.round((w + v * 2) / 0.794));
    let bottom = from;

    for (let i = from; i <= to; i++) {
        const clear = open.includes(i);

        if (i === to || clear) {
            if (i > bottom) {
                buildGlassRibbon(
                    builder,
                    outline,
                    getHouse17FloorLevel(bottom) + 0.403,
                    getHouse17FloorLevel(i) + 0.403,
                    {
                        n,
                        unit: n,
                        recess: 0.53,
                        rows: i - bottom,
                        tint: cream,
                        home: true,
                        seed: seed + bottom * 0.139,
                    },
                );
            }

            bottom = i + 1;

            if (i === to) {
                break;
            }

            buildElevation(builder, {
                w,
                x,
                z: -0.05,
                base: getHouse17FloorLevel(i),
                h: getHouse17FloorLevel(i + 1) - getHouse17FloorLevel(i),
                height: 1.955,
                width: w * 0.436,
                color: wall,
                seed: seed - i * 0.141,
                kind: wallStyle.return,
                tile: wallFinish.render,
            });

            const center = [x, getHouse17FloorLevel(i + 1) - 0.191, -0.067];

            builder.skin(matte, cream, [
                deck(outline, getHouse17FloorLevel(i + 1) - 0.184),
                outline.map(() => center),
            ]);

            for (const s of [-1, 1]) {
                if (s !== wrap) {
                    box(
                        matte,
                        cream,
                        x + (u - 0.035) * s,
                        getHouse17FloorLevel(i) + 1.426,
                        v * 0.5,
                        0.131,
                        2.879,
                        v,
                    );
                }
            }
        }

        const patched = (i * 17 + Math.floor(seed * 173)) % 13 === 1;
        apron(builder, outline, i, patched ? TERRACOTTA_BRICK : tint, round);

        if (i > from && !wrap && Math.cos(seed * 51 + i * 179.53) < -0.934) {
            buildCondenser(
                builder,
                x + (round ? 0 : 0.143),
                getHouse17FloorLevel(i) + 0.397,
                reach + 0.158,
                seed > 0.45 ? -1 : 1,
                0.757,
            );
        }

        if (!clear && shadow && i % 5 === 1) {
            builder.level(176);

            box(
                metal,
                0x4c_3a_32,
                x,
                getHouse17FloorLevel(i) + 2.665,
                v + 0.095,
                w + 0.071,
                0.08,
                0.314,
                0,
                0.139,
            );

            builder.level();
        }
    }

    for (const s of [-1, 1]) {
        if (wrap === s) {
            continue;
        }

        let z;

        if (wrap) {
            z = reach;
        } else {
            z = separator ? v + 0.088 : v - 0.097;
        }

        const h = getHouse17FloorLevel(to) - getHouse17FloorLevel(from);
        const x0 = x + s * (u + 0.045);

        box(
            matte,
            separator ? cream : wall,
            x0,
            getHouse17FloorLevel(from) + h * 0.5,
            z * 0.5,
            separator ? 0.142 : 0.11,
            h + 0.09,
            z + 0.161,
        );

        if (separator) {
            box(
                matte,
                0xe2_da_cb,
                x0,
                getHouse17FloorLevel(from) + h * 0.5,
                z + 0.091,
                0.18,
                h + 0.042,
                0.069,
            );
        }
    }

    if (to === 17) {
        if (crest && !wrap) {
            ridge(builder, x, w, reach + 0.197, HOUSE17_EAVES, 0.319);
        } else {
            box(
                matte,
                0xcc_a2_7e,
                x,
                HOUSE17_EAVES + 0.173,
                reach * 0.5,
                w + 0.041,
                0.389,
                reach + 0.179,
            );
        }

        plainTop(builder, x, w, -0.012, HOUSE17_EAVES + 3.377, wall);
    }
};

// paired stacks with one pitched hood, as on the two wings seen from the courtyard
export const buildPairedGlazedBalconies = (builder, x, w, seed, options = {}) => {
    const {round = false, reach = 1.367, from = 0} = options;

    for (const s of [-1, 1]) {
        buildGlazedBalconyStack(builder, x + s * w * 0.25, w * 0.5, seed + s * 0.231, {
            round,
            reach,
            ...options,
            crest: false,
        });
    }

    const h = getHouse17FloorLevel(17) - getHouse17FloorLevel(from);

    builder.box(
        builder.matte,
        0xff_fc_f4,
        x,
        getHouse17FloorLevel(from) + h * 0.5,
        reach + 0.029,
        0.276,
        h + 0.359,
        0.257,
    );

    if (options.crest !== false) {
        ridge(builder, x, w, reach + 0.276, HOUSE17_EAVES, 0.371);
    }
};
