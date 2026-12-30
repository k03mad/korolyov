import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildFasciaStrip} from '../../../../city/architecture/shopfronts/fascia.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {
    NESTERENKO_MAIN_GATE,
    NESTERENKO_OFFICE_DEPTH,
    NESTERENKO_OFFICE_WIDTH,
} from './office-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const tan = 0xd6_b1_8a;
const russet = 0x6a_48_3d;
const coffee = 0x55_38_32;
const ochre = 0xc9_97_6b;
const stone = 0xb6_9b_87;
const white = 0xe6_e1_d3;
const silver = 0xaa_aa_a6;
const cement = 0x99_8e_81;
const steel = 0x65_59_4f;
const gray = 0x72_74_6f;

const signs = [
    ['МЕДИЦИНСКИЙ ЦЕНТР', '#33804a'],
    ['МЕДАЛЬЯНС', '#297042'],
    ['АВТОШКОЛА', '#ffbf3d', '#ab2420'],
    ['ФЕРМЕРСКИЕ РЯДЫ', '#fff7db', '#bb2f1e'],
    ['ТЕЛЕМАСТЕРСКАЯ  →', '#eed93c', '#151718'],
    ['АДВОКАТ', '#4f362d'],
    ['БАГЕТНАЯ МАСТЕРСКАЯ', '#675346'],
    ['КАРАВАН', '#a13023', '#ffd982'],
    ['АВТОКЛУБ', '#b54728'],
    ['СТРАХОВАНИЕ', '#277397'],
];

const grille = (builder, x, y, z, width, height, light = false) => {
    const tone = light ? 0xbc_ba_b0 : 0x56_4f_49;
    const n = Math.ceil(width / 0.172);
    builder.level(91);

    for (let i = 0; i <= n; i++) {
        builder.box(builder.metal, tone, x + width * (i / n - 0.5), y, z, 0.025, height, 0.023);
    }

    for (const s of [-1, 0, 1]) {
        builder.box(builder.metal, tone, x, y + s * height * 0.43, z, width + 0.096, 0.024, 0.027);
    }

    for (let i = 0; i < n; i += 3) {
        const u = x + width * ((i + 1.5) / n - 0.5);

        for (const s of sides) {
            builder.rod(
                builder.metal,
                tone,
                [u - 0.212, y + s * 0.373, z],
                [u + 0.212, y - s * 0.373, z],
                0.017,
            );
        }
    }

    builder.level();
};

const brickEntrance = (builder, sign) => {
    const {box, metal, matte} = builder;
    const u = NESTERENKO_MAIN_GATE;
    box(matte, coffee, u, 2.245, 0.114, 3.396, 3.462, 0.239);

    buildShopBay(builder, u, 0.256, 2.515, 0.701, 2.653, {
        n: 3,
        door: 0,
        leaves: 2,
        frame: white,
        transom: 2.141,
        id: 2,
        sill: 0.114,
    });

    box(metal, 0x97_2b_20, u, 3.903, 0.744, 3.941, 0.733, 1.653);
    sign(7, u, 3.901, 1.599, 2.624, 0.677);
    sign(2, u, 4.633, 0.107, 3.912, 0.74);
    sign(8, u + 0.131, 3.077, 0.521, 1.911, 0.36);

    for (const s of sides) {
        box(metal, 0x5a_43_38, u + 1.447 * s, 2.134, 1.381, 0.087, 2.811, 0.097);
    }

    for (let i = 0; i < 3; i++) {
        const d = 2.051 - i * 0.307;
        box(builder.concrete, cement, u, 0.184 + i * 0.184, d * 0.5, 3.517, 0.329, d);
        box(metal, gray, u, 0.348 + i * 0.184, d, 3.556, 0.025, 0.048);
    }

    box(metal, 0x2a_54_51, u + 1.676, 2.585, 0.307, 0.747, 1.109, 0.061);

    for (let i = 0; i < 8; i++) {
        box(metal, white, u + 1.675, 2.846 - 0.062 * i, 0.347, 0.565, 0.017, 0.024);
    }

    sign(4, u + 3.379, 1.636, 4.823, 3.648, 0.687);
};

const avenueWall = (builder, sign) => {
    const {box, metal, matte} = builder;
    const w = NESTERENKO_OFFICE_WIDTH;
    const step = w / 10;

    for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * step;
        const brick = i >= 5;
        const width = i === 4 || i === 8 ? 1.982 : 2.321;

        const styleHere = brick
            ? {kind: wallStyle.flat, tile: wallFinish.whiteBrick, color: ochre}
            : {kind: wallStyle.porcelain, tile: wallFinish.squares, color: tan};

        buildElevation(builder, {
            ...styleHere,
            w: step,
            x,
            z: 0,
            base: 0.788,
            h: 3.328,
            n: 1,
            rows: 3,
            width,
            height: 1.817,
            seed: 0.374 + i * 1.633,
        });

        if (i !== 7) {
            grille(builder, x, 2.352, 0.097, width, 1.865, i === 2);
        }

        if (i === 1 || i === 2 || i === 3) {
            box(metal, russet, x, 3.629, 0.061, step + 0.003, 0.623, 0.08);
            box(metal, russet, x, 6.809, 0.061, step + 0.003, 0.412, 0.08);
        }

        if (i === 2 || i === 7 || i === 8) {
            buildCondenser(builder, x + step * 0.382, 7.082, 0.04, 1, 0.778);
        }

        if (brick) {
            for (const y of [4.132, 7.391]) {
                box(matte, 0xa6_76_54, x, y, 0.048, step + 0.027, 0.21, 0.128);
            }

            for (let j = 0; j < 20; j++) {
                box(
                    matte,
                    0xb0_7d_5a,
                    x + ((j - 9.5) * step) / 20,
                    4.091,
                    0.139,
                    0.121,
                    0.238,
                    0.062,
                );
            }
        }
    }

    for (const x of [-18.477, -0.139, 18.257]) {
        box(metal, steel, x, 5.537, 0.089, 0.129, 11.233, 0.131);

        for (let i = 0; i < 6; i++) {
            box(metal, gray, x, 1.539 + 1.61 * i, 0.114, 0.205, 0.048, 0.161);
        }
    }

    box(metal, coffee, -11.914, 3.704, 0.141, 3.102, 0.642, 0.112);
    sign(5, -11.914, 3.704, 0.215, 2.952, 0.538);
    sign(6, -16.725, 3.869, 0.121, 3.578, 0.578);
    sign(9, 14.972, 3.756, 0.115, 3.935, 0.619);
    addAddressPlate(builder, 'НЕСТЕРЕНКО', '25', -11.877, 4.285, 0.12);
    brickEntrance(builder, sign);
};

const clinicEnd = (builder, sign) => {
    const {box, metal, matte, level, rod} = builder;
    const m = 13;
    const n = 29;
    const dh = 0.818;
    const dx = NESTERENKO_OFFICE_DEPTH / n;

    // two dark diagonal ribbons continue behind the projecting canopy
    for (let j = 0; j < m; j++) {
        for (let i = 0; i < n; i++) {
            const x = dx * (i - (n - 1) * 0.5),
                y = 0.788 + (j + 0.5) * dh;

            const a = i + Math.floor(j * 1.155);
            const alt = (a > 1 && a < 11) || (a > 18 && a < 27);

            if (Math.abs(x) < 1.827 && (j === 5 || j === 6 || j === 9 || j === 10)) {
                continue;
            }

            box(matte, alt ? russet : tan, x, y, -0.066, dx - 0.012, dh - 0.011, 0.131);
        }
    }

    for (const j of [5, 9]) {
        const y = 0.788 + j * dh;

        buildShopBay(builder, 0, 0.041, 3.26, y, 1.646, {
            n: 4,
            frame: silver,
            id: 2,
            depth: 3.553,
            sill: 0.006,
            transom: 1.645,
        });

        grille(builder, 0, y + 0.817, 0.19, 3.32, 1.696, true);
    }

    const up = 0.881;

    buildShopBay(builder, -0.933, 0.13, 2.217, up, 2.437, {
        n: 2,
        id: 2,
        door: 0,
        leaves: 2,
        frame: white,
        transom: 2.079,
    });

    box(builder.concrete, stone, -1.368, 0.319, 0.902, 6.469, 1.063, 1.822);
    box(metal, russet, -1.368, 3.759, 0.948, 10.497, 0.811, 1.948);
    box(matte, coffee, -1.368, 3.283, 0.931, 10.427, 0.158, 1.892);

    for (const x of [-6.284, -1.351, 3.501]) {
        box(metal, silver, x, 1.711, 1.584, 0.161, 3.33, 0.139);
    }

    for (const s of sides) {
        for (let i = 0; i < 5; i++) {
            const u = -1.372 + s * (3.412 + i * 0.347),
                y = 0.749 - i * 0.165;

            box(builder.concrete, cement, u, y - 0.217, 0.912, 0.349, 0.441, 1.755);
        }

        const a = -1.372 + s * 3.212,
            b = a + s * 1.648;

        for (const y of [1.341, 1.849]) {
            rod(metal, silver, [-1.372, y, 1.747], [a, y, 1.747], 0.05);
            rod(metal, silver, [a, y, 1.747], [b, y - 0.784, 1.747], 0.055);
        }

        for (const x of [a, b]) {
            box(metal, gray, x, x === a ? 1.337 : 0.648, 1.744, 0.057, 1.184, 0.061);
        }
    }

    buildChannelLetters(
        builder,
        'ФЕРМЕРСКИЕ РЯДЫ',
        -1.397,
        3.853,
        1.932,
        9.457,
        0.626,
        0xab_28_22,
        0x65_2c_25,
        0.117,
        1.429,
        false,
    );

    level(172);
    sign(3, -1.44, 1.613, 1.76, 4.775, 0.689);
    sign(0, -5.779, 9.965, 0.051, 5.489, 0.654);
    sign(1, -5.779, 9.336, 0.051, 5.489, 0.603);
    sign(2, 5.819, 10.232, 0.057, 6.185, 1.062);

    for (const x of [-2.204, 6.379]) {
        buildCondenser(builder, x, 11.146, 0.053, 1, 0.806);
    }

    level();
};

export const buildNesterenko25 = builder => {
    const {box, metal, matte, pose} = builder;
    const w = NESTERENKO_OFFICE_WIDTH;
    const d = NESTERENKO_OFFICE_DEPTH;
    const h = 11.486;
    const sign = buildFasciaStrip(builder, 'nesterenko-banners', signs);
    box(matte, russet, 0, 0.159, 0, w + 0.124, 1.275, d + 0.124);
    box(matte, coffee, 0, 5.543, 0, w - 0.239, 11.479, d - 0.316);
    box(metal, russet, 0, 11.163, 0, w + 0.082, 0.759, d + 0.073);
    box(metal, gray, 0, h, 0, w + 0.257, 0.117, d + 0.284);

    for (const s of sides) {
        box(metal, gray, s * 6.264, 11.814, -2.61, 1.773, 0.732, 1.336);
        box(metal, silver, s * 6.264, 12.181, -2.61, 1.856, 0.108, 1.511);
    }

    pose(0, 0, d * 0.5, 0, () => avenueWall(builder, sign));
    pose(w * 0.5, 0, 0, -PI * 0.5, () => clinicEnd(builder, sign));

    for (const [x, z, a, l] of [
        [0, -d * 0.5, PI, w],
        [-w * 0.5, 0, PI * 0.5, d],
    ]) {
        pose(x, 0, z, a, () => {
            buildElevation(builder, {
                w: l,
                base: 0.787,
                h: 3.333,
                rows: 3,
                width: 2.247,
                n: Math.round(l / 3.744),
                height: 1.731,
                tile: wallFinish.whiteBrick,
                color: 0xd9_ae_85,
                seed: 0.449,
            });

            for (const i of [-1, 0, 1]) {
                buildCondenser(builder, i * l * 0.323, 7.192, 0.03);
            }
        });
    }
};
