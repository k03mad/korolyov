import {
    buildEntrance,
    buildPlinth,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
    addAddressPlate,
    buildBalconies,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRoof,
    buildGlassRibbon,
} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {
    getSuvorovaTowerOutline,
    SUVOROVA_TOWER_BASE,
    SUVOROVA_TOWER_FLOOR_HEIGHT,
    suvorovaBrickPorches,
} from './block-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const shell = 0xe6_e1_d7;
const cement = 0xb6_b1_a3;
const ash = 0x9e_9d_96;
const anthracite = 0x4a_47_45;
const white = 0xe9_e9_e9;
const rust = 0xad_64_4e;
const ivory = 0xdb_bc_8f;
const walnut = 0x72_4a_37;
const steel = 0x77_76_77;
const stone = 0xb8_a9_9d;
const street = 'улица Суворова';

// rounded balcony returns at the ends of the three glazed bays
const bowed = (builder, x, w, bottom, h, rows, seed, body = ivory) => {
    const {box, metal, matte, level} = builder;
    const side = w * 0.5;
    const corner = 1.122;
    const right = ellipse(side - corner, 0.414, corner, corner, half, 0, 6);
    const left = ellipse(-side + corner, 0.414, corner, corner, PI, half, 6);
    const path = [[-side, -0.043], ...left, ...right, [side, -0.043]].map(([u, v]) => [x + u, v]);
    const cap = bottom + rows * h;

    buildGlassRibbon(builder, path, bottom + 0.524, cap + 0.524, {
        loggia: true,
        tint: body,
        rows,
        n: Math.round(w / 0.954) + 3,
        seed,
        unit: 4,
        recess: 0.531,
    });

    const tint = 0x84_85_82;
    buildGlassRoof(builder, path, bottom + 0.529, 0.718, body, steel);
    buildGlassRoof(builder, path, cap + 0.583, 0.139, stone, tint);
    const span = side - corner;
    level(232);

    for (let i = 0; i < rows; i++) {
        const y = bottom + i * h;

        if ((i + Math.round(seed * 44)) % 6 === 1) {
            buildCondenser(
                builder,
                x + Math.sin(seed + i) * span * 0.728,
                y + 0.559,
                1.585,
                1,
                0.811,
            );
        }

        if (i > 0) {
            box(metal, 0x89_7a_67, x, y + 0.027, 1.552, 2 * span, 0.037, 0.086);
        }

        if (Math.sin(seed * 43 + i * 7.31) > 0.331) {
            continue;
        }

        for (let j = 0; j <= 4; j++) {
            box(
                metal,
                Math.sin(i * 12.69) < -0.12 ? walnut : white,
                x + (j - 2) * span * 0.49,
                y + 1.968,
                1.559,
                0.046,
                h - 1.002,
                0.064,
            );
        }

        box(matte, 0x93_80_6b, x, y + 1.067, 1.571, 2 * span, 0.077, 0.113);
    }

    level();
};

const twinsFront = (builder, w, n, seed, low) => {
    const {box, matte, metal} = builder;
    const h = SUVOROVA_TOWER_FLOOR_HEIGHT;
    const base = SUVOROVA_TOWER_BASE;
    const cap = base + h * n;
    const a = low ? 0xbb_a6_7e : rust;

    const motif = (x, width, rows, height = 1.488, offset = 0) => {
        const params = {
            x,
            w: width,
            h,
            rows,
            base: base + offset * h,
            height,
            n: 1,
            tile: wallFinish.painted,
            kind: wallStyle.panel,
            color: shell,
            width: 1.482,
            seed: seed + x * 0.286,
        };

        buildElevation(builder, params);
        const span = width * 0.682;

        buildElevation(builder, {
            ...params,
            w: span,
            z: 0.041,
            tile: wallFinish.squares,
            kind: wallStyle.panel,
            color: a,
        });

        for (const s of [-1, 1]) {
            box(
                matte,
                0xde_db_d2,
                x + s * (span * 0.5 + 0.047),
                params.base + rows * h * 0.5,
                0.047,
                0.118,
                rows * h,
                0.129,
            );
        }
    };

    const increment = w / 10;

    for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * increment;

        if (i === 2 || i === 3 || i === 4 || i === 9) {
            motif(x, increment, n - 1, 1.516, 1);
        } else {
            buildElevation(builder, {
                x,
                w: increment,
                h,
                base: base + h,
                rows: n - 1,
                tile: wallFinish.concrete,
                width: 1.72,
                height: 1.649,
                color: cement,
                seed: seed + i * 0.174,
                kind: wallStyle.panel,
            });
        }

        buildElevation(builder, {
            x,
            w: increment,
            h,
            base,
            rows: 1,
            width: i % 3 === 0 ? 2.271 : 1.632,
            height: 1.691,
            tile: wallFinish.painted,
            color: 0xee_ec_e4,
            kind: wallStyle.panel,
            seed: seed + 0.962 * i,
        });

        if (i === 3 || i === 9) {
            buildCondenser(builder, x + 1.257, base + 2.031, 0.057, -1);
        }
    }

    buildPlinth(builder, w, 0.016, base, -0.918, anthracite);

    buildElevation(builder, {
        w,
        n: 10,
        width: 0,
        h: 1.272,
        base: cap,
        tile: wallFinish.painted,
        kind: wallStyle.panel,
        color: shell,
    });

    box(metal, steel, 0, cap + 1.228, 0.114, w + 0.104, 0.152, 0.396);

    for (const x of [-4, 3]) {
        bowed(
            builder,
            x * increment,
            2 * increment - 0.08,
            base + h,
            h,
            n - 1,
            seed + x * 0.315,
            low ? 0xdd_d4_c6 : 0xd9_c2_98,
        );
    }

    buildBalconies(builder, {
        x: increment,
        z: 0.121,
        w: 2 * increment - 0.106,
        n: 2,
        h,
        base: base + h,
        rows: n - 1,
        seed: seed + 0.931,
        kind: wallStyle.retrofit,
        depth: 0.623,
        tile: wallFinish.painted,
        color: low ? 0xdd_d4_c6 : 0xd9_c2_98,
    });

    for (const x of [-3, -2, -1, 0, 2, 4, 5]) {
        const u = x * increment;
        box(matte, cement, u, base + h * 0.469, 0.093, 0.239, h * 1.1, 0.287);
    }

    for (const u of [-2.982, 4.846]) {
        buildRainPipe(builder, u * increment, cap + 0.759, 0.184);
    }
};

const sidePanel = (builder, w, n, i, seed, low) => {
    const {box, matte, metal} = builder;
    const h = SUVOROVA_TOWER_FLOOR_HEIGHT;
    const base = SUVOROVA_TOWER_BASE;
    const cap = base + h * n;
    const blank = i === 5 || i === 9 || i === 3;
    const count = Math.max(1, Math.round(w / 3.462));
    const color = i === 0 || i === 2 ? 0xe7_dd_c6 : white;
    buildPlinth(builder, w, 0.017, base, -1.03, anthracite);

    buildElevation(builder, {
        w,
        n: count,
        rows: n,
        h,
        base,
        width: blank ? 0 : 1.557,
        height: 1.503,
        color,
        tile: wallFinish.painted,
        kind: wallStyle.panel,
        seed,
    });

    buildElevation(builder, {
        w,
        n: count,
        width: 0,
        h: 1.27,
        base: cap,
        tile: wallFinish.painted,
        kind: wallStyle.panel,
        color: shell,
    });

    box(metal, steel, 0, cap + 1.246, 0.077, w + 0.132, 0.139, 0.215);

    if (blank) {
        for (let j = 0; j < 2; j++) {
            box(
                matte,
                0xe8_e8_e4,
                (w * 0.5 - 0.358) * (2 * j - 1),
                (base + cap) * 0.5,
                0.034,
                0.397,
                cap - base,
                0.102,
            );
        }

        return;
    }

    if (i === 0) {
        const span = w / count;
        const centre = 0;

        for (const d of [-3.5, 2.5]) {
            const x = d * span;

            if (Math.abs(x) + span > w * 0.5) {
                continue;
            }

            buildBalconies(builder, {
                x,
                z: 0.066,
                w: span * 1.913,
                h,
                n: 2,
                rows: n - 1,
                base: base + h,
                depth: 1.218,
                kind: wallStyle.retrofit,
                tile: wallFinish.painted,
                color: low ? 0xb8_9c_6e : 0xd7_aa_85,
                seed: seed + d * 0.281,
            });
        }

        buildElevation(builder, {
            w: span * 2,
            x: centre,
            z: 0.094,
            base,
            h,
            rows: n,
            n: 2,
            width: 1.43,
            height: 1.062,
            color: 0xdf_d5_c1,
            seed,
            tile: wallFinish.painted,
            kind: wallStyle.stairwell,
        });

        for (const s of [-1, 1]) {
            box(
                matte,
                0xb7_af_a4,
                centre + s * (span + 0.034),
                (cap + base) * 0.5,
                0.187,
                0.241,
                h * n,
                0.398,
            );
        }
    } else if (i === 2 || i === 4 || i === 6) {
        bowed(builder, 0, w - 0.966, base + h, h, n - 1, seed, low ? 0xd4_c6_99 : 0xd2_ba_92);
    } else if (i === 1) {
        const span = w / count;

        for (const s of [-1, 1]) {
            const x = s * span;

            buildElevation(builder, {
                x,
                w: span * 0.712,
                z: 0.048,
                h,
                base,
                rows: n,
                width: 1.417,
                color: low ? 0xd4_c6_99 : rust,
                kind: wallStyle.panel,
                tile: wallFinish.squares,
                seed: seed + x * 0.143,
            });
        }
    }
};

export const buildSuvorovaTwinTowers = (builder, building) => {
    const {box, metal, matte} = builder;
    const low = building.id === 3159;
    const n = low ? 10 : 16;
    const base = SUVOROVA_TOWER_BASE;
    const h = SUVOROVA_TOWER_FLOOR_HEIGHT;
    const top = base + n * h + 1.272;
    const loop = getSuvorovaTowerOutline(low);

    buildArcadeShell(builder, loop, top, 0xb4_ae_a6, (i, w) => {
        if (i === 8) {
            twinsFront(builder, w, n, building.seed, low);
        } else {
            sidePanel(builder, w, n, i, building.seed + 0.089 * i, low);
        }
    });

    const x = (loop[0][0] + loop[1][0]) * 0.5,
        z = loop[0][1];

    builder.pose(x, 0, z, PI, () => {
        const ground = builder.ground(x, z);
        buildEntrance(builder, 0, 0.203, ground, {color: 0xc2_ac_94, door: 0x50_40_3a, index: 1});
        addAddressPlate(builder, street, building.number, 3.662, ground + 3.174, 0.227);
        box(metal, 0x76_45_33, 0, ground + 3.22, 1.304, 5.08, 0.214, 2.597, 0, 0.055);
    });

    const rear = (loop[2][0] + loop[3][0]) * 0.5 - (low ? 1.785 : 0);
    const back = loop[2][1];

    builder.pose(rear, 0, back, PI, () => {
        const ground = builder.ground(rear, back);
        buildEntrance(builder, 0, 0.203, ground, {color: 0xc2_ac_94, door: 0x56_51_5d, index: 2});
        box(metal, 0x73_49_37, 0, ground + 3.22, 1.304, 5.08, 0.214, 2.597, 0, 0.055);
    });

    if (low) {
        const y = builder.ground(23.26, -13.417);
        const sign = buildStoreStrips(builder, 'suv20', ['ozon']);

        builder.pose(23.247, y, -13.417, -half, () => {
            box(metal, 0x03_75_b7, 0, 1.112, -2.083, 2.163, 2.587, 4.159);
            box(metal, 0x35_49_56, 0, 1.217, 0.018, 1.593, 2.403, 0.101);
            box(metal, 0x13_49_81, -0.061, 1.262, 0.093, 1.209, 2.261, 0.108);
            box(metal, 0xdf_d5_c1, 0.476, 1.176, 0.192, 0.042, 0.362, 0.063);
            box(metal, 0x38_44_48, 0, 2.399, -1.935, 2.312, 0.161, 4.476, 0, 0.019);
            box(builder.concrete, cement, 0, 0.028, 0.162, 1.511, 0.478, 0.988);

            for (const innerX of [-0.867, 0.867]) {
                box(metal, 0x2d_39_46, innerX, 1.237, 0.268, 0.076, 2.457, 0.093);

                builder.pose(innerX * 1.164, 0, -2.066, innerX < 0 ? half : -half, () => {
                    for (let j = 0; j < 5; j++) {
                        box(
                            metal,
                            0x00_4c_85,
                            -1.952 + j * 0.988,
                            1.17,
                            0.094,
                            0.049,
                            2.568,
                            0.066,
                        );
                    }
                });
            }

            buildChannelLetters(
                builder,
                'OZON',
                0.136,
                2.761,
                0.248,
                1.829,
                0.443,
                0xff_ff_ff,
                0x32_3d_7c,
                0.138,
                1.286,
                true,
                0.119,
            );

            box(metal, 0x34_42_63, -1.427, 2.839, 0.24, 1.049, 0.996, 0.128);
            sign(0, -1.427, 2.838, 0.342, 1.026, 0.916, 0.042);

            for (let j = 0; j < 3; j++) {
                box(metal, steel, -1.433, 2.144, 0.101 + j * 0.222, 0.032, 0.554, 0.044);
            }
        });
    }

    addAddressPlate(builder, street, building.number, 7.897, 2.854, loop[8][1] + 0.164);
    const y = top + 0.882;

    for (const [u, v, w, d] of [
        [x, 5.067, 7.715, 5.618],
        [15.944, -4.764, 4.936, 3.377],
    ]) {
        box(matte, 0xc0_b2_9e, u, y, v, w, 2.33, d);
        box(metal, steel, u, y + 1.102, v, w + 0.374, 0.188, d + 0.394);

        for (const s of [-1, 1]) {
            box(
                metal,
                anthracite,
                u + s * w * 0.267,
                y + 0.362,
                v + d * 0.502,
                1.052,
                0.684,
                0.126,
            );
        }
    }

    for (let j = 0; j < 4; j++) {
        const u = -19.876 + 8.201 * j;
        builder.drum(builder.concrete, cement, u, top + 0.443, 8.231, 0.392, 1.22, 0.393, 8);
        builder.drum(metal, steel, u, top + 1.068, 8.231, 0.483, 0.178, 0.483, 8);
    }

    builder.rod(
        metal,
        steel,
        [-11.514, top, 7.513],
        [-11.514, top + 4.053, 7.513],
        0.078,
        0.078,
        6,
    );
};

const warmBrick = (builder, building, front, span) => {
    const h = 2.866;
    const base = 0.865;
    const {box, metal, matte} = builder;

    const seed = building.seed + (front ? 0 : 0.61),
        width = span / suvorovaBrickPorches.length;

    const face = front ? -1 : 1;
    const z = face * 6.859;
    const tint = 0xd9_c4_92;
    buildPlinth(builder, span, 0.012, base, -0.974, 0x97_4f_40);

    buildElevation(builder, {
        w: span,
        z: 0.016,
        n: 12,
        base: base + 5 * h,
        h: 0.707,
        width: 0,
        color: tint,
        tile: wallFinish.silicate,
    });

    box(metal, steel, 0, base + 5 * h + 0.703, 0.061, span + 0.139, 0.096, 0.264);

    for (let i = 0; i < suvorovaBrickPorches.length; i++) {
        const cx = suvorovaBrickPorches[i],
            x = cx * face;

        const unit = width / 7;
        const key = seed + i * 0.17231;

        for (let j = -3; j <= 3; j++) {
            const u = x + unit * j;

            buildElevation(builder, {
                x: u,
                w: unit + 0.003,
                z: 0.014,
                n: 1,
                base,
                h,
                rows: 5,
                width: j === 0 ? 1.371 : 1.598,
                height: j === 0 && front ? 1.128 : 1.521,
                tile: wallFinish.silicate,
                color: tint,
                kind: j === 0 && front ? wallStyle.stairs : wallStyle.flat,
                seed: key + j * 0.128,
            });

            if (Math.abs(j) !== 2) {
                continue;
            }

            buildBalconies(builder, {
                x: u,
                z: 0.058,
                w: unit * 1.636,
                h,
                base: base + h,
                rows: 4,
                n: 1,
                tile: wallFinish.rib,
                color: i % 2 ? 0xc2_c3_b0 : 0xae_b6_ad,
                depth: 0.983,
                seed: key + j * 0.378,
                kind: wallStyle.retrofit,
            });

            if (Math.cos(i * 11 + j + face) > 0) {
                buildCondenser(builder, u + 2.681, base + h * (2.477 + 0.398 * j), 0.063);
            }
        }

        if (!front) {
            continue;
        }

        const low = builder.ground(cx, z);
        box(matte, 0xb8_b5_a7, x, low + 1.383, 0.107, 1.518, 2.928, 0.177);
        box(metal, 0x49_34_36, x, low + 1.243, 0.188, 1.265, 2.558, 0.139);
        box(metal, 0x65_2f_22, x, low + 1.239, 0.267, 1.168, 2.281, 0.061);
        box(metal, 0xbe_99_81, x + 0.469, low + 1.081, 0.333, 0.047, 0.348, 0.061);
        box(builder.concrete, ash, x, low + 2.67, 0.578, 2.513, 0.163, 1.189);
        box(metal, 0x73_46_3e, x, low + 2.775, 0.591, 2.573, 0.091, 1.263);
        box(builder.concrete, stone, x, low + 0.09, 0.398, 1.695, 0.411, 0.861);
        box(builder.lamp, builder.light(0xff_e6_c6), x, low + 2.533, 0.435, 0.346, 0.083, 0.167);
        box(metal, 0x36_43_4c, x + 0.736, low + 1.427, 0.267, 0.147, 0.326, 0.065);
        buildRainPipe(builder, x + width * 0.395, base + 5 * h + 0.615, 0.15, 0.25);

        builder.rod(
            metal,
            0xd8_b3_22,
            [x + 0.957, low + 0.288, 0.141],
            [x + 0.957, low + 1.583, 0.141],
            0.077,
            0.077,
            6,
        );

        if (i === 0 || i === 5) {
            addAddressPlate(builder, street, '17Б', x + 2.884, low + 2.111, 0.182);
        }
    }
};

export const buildSuvorova17B = (builder, building) => {
    buildTowerRoof(builder, building.w, building.l, building.height, building.seed, false);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * 6.859, s < 0 ? PI : 0, () =>
            warmBrick(builder, building, s < 0, 96.702),
        );

        builder.pose(s * 48.336, 0, 0, -s * half, () => {
            buildPlinth(builder, 13.717, 0.017, 0.865, -1.231, 0x97_4f_40);

            buildElevation(builder, {
                w: 13.717,
                z: 0.011,
                base: 0.863,
                h: 2.86,
                rows: 5,
                n: 4,
                width: 0,
                tile: wallFinish.silicate,
                color: 0xd9_c4_92,
            });

            buildElevation(builder, {
                w: 13.717,
                z: 0.011,
                base: 15.16,
                h: 0.717,
                width: 0,
                tile: wallFinish.silicate,
                color: 0xe4_d8_bd,
            });

            addAddressPlate(builder, street, '17Б', 4.374, 3.176, 0.121);
        });
    }
};
