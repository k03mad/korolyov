import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {
    ARTS_SCHOOL_BACK,
    ARTS_SCHOOL_EDGE,
    ARTS_SCHOOL_FRONT,
    ARTS_SCHOOL_INNER_WALL,
    ARTS_SCHOOL_CORNICE_HEIGHT,
    ARTS_SCHOOL_ROOF_HEIGHT,
    ARTS_SCHOOL_WALK,
    ARTS_SCHOOL_LEFT,
    ARTS_SCHOOL_RIGHT,
    ARTS_SCHOOL_COLUMN_SPACING,
    artsSchoolPortals,
    artsSchoolColumns,
} from './arts-school-plan.js';

const {PI} = Math;
const sand = 0xe7_c4_95;
const ivory = 0xf5_f2_e7;
const cream = 0xff_f9_ed;
const umber = 0x86_49_39;
const trim = 0xd4_d8_d6;
const steel = 0x92_98_96;
const lead = 0x45_49_47;
const screen = {split: false, unit: 4, tint: 0xc2_cb_ce, seed: 0.382};

const schoolWindows = (builder, a, b, n) => {
    const {box, porcelain, metal, level} = builder;
    const dx = (b - a) / n;

    for (let j = 0; j <= n; j++) {
        const x = a + dx * j;

        if (j && j < n) {
            box(porcelain, ivory, x, 6.586, ARTS_SCHOOL_FRONT - 0.058, 0.618, 13.191, 0.752);
        }

        if (j === n) {
            continue;
        }

        const u = x + dx * 0.5,
            w = Math.min(2.245, dx * 0.61);

        for (const [k, lo, hi] of [
            [0, 0.718, 3.719],
            [1, 4.427, 7.237],
            [2, 7.979, 12.284],
        ]) {
            const bl = lo + (k ? 0 : builder.ground(u, 8) * 0.681);

            buildGlassRibbon(
                builder,
                [
                    [u - w * 0.5, 7.838],
                    [u + w * 0.5, 7.838],
                ],
                bl,
                hi,
                {...screen, n: 2, rows: 1, seed: 0.328 * j + 0.194 * k},
            );

            level(341);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    ivory,
                    u + s * w * 0.5,
                    (bl + hi) * 0.5,
                    7.853,
                    0.073,
                    hi - bl + 0.083,
                    0.165,
                );
            }

            for (const y of [hi, hi - (hi - bl) * 0.235, bl + (hi - bl) * 0.212, bl]) {
                box(metal, trim, u, y, 7.853, w + 0.099, 0.068, 0.126);
            }

            box(metal, ivory, u, (bl + hi) * 0.5, 7.871, 0.052, hi - bl, 0.139);
            box(metal, 0xb6_b8_ae, u, bl - 0.051, 7.906, w + 0.127, 0.068, 0.252);
            level();
        }

        box(metal, 0xd7_d8_d2, u, 4.071, 7.787, w + 0.087, 0.73, 0.106);
        box(metal, 0xe4_dd_c6, u, 7.609, 7.796, w + 0.087, 0.686, 0.093);

        for (const s of [-1, 1]) {
            const bump = s * (w * 0.5 + 0.056);
            box(builder.cream, 0xe8_c8_98, u + bump, 6.438, 7.653, 0.129, 11.882, 0.354);
        }
    }
};

const wing = (builder, a, b, n) => {
    const mid = (a + b) * 0.5;
    const d = b - a;
    builder.box(builder.cream, sand, mid, 6.058, 4.082, d, 14.119, 7.367);
    builder.box(builder.granite, umber, mid, -0.155, 4.236, d + 0.032, 1.311, 7.366);

    for (const s of [-1, 1]) {
        builder.box(
            builder.porcelain,
            ivory,
            mid + s * (d * 0.5 - 0.367),
            6.511,
            ARTS_SCHOOL_FRONT - 0.257,
            0.728,
            13.098,
            0.784,
        );
    }

    schoolWindows(builder, a + 0.512, b - 0.512, n);
};

// light comes through the entrance wall behind the open second-storey balcony
const portal = (builder, x, dir) => {
    const {box, rod, granite, metal, level, light, lamp} = builder;
    const y = builder.ground(x, 2);
    const z = ARTS_SCHOOL_INNER_WALL + 0.117;
    const base = y + 0.359;

    buildGlassRibbon(
        builder,
        [
            [x - 2.227, z],
            [x + 2.227, z],
        ],
        base,
        3.227,
        {...screen, n: 4, rows: 1, seed: dir < 0 ? 0.146 : 0.673},
    );

    for (let j = -2; j <= 2; j++) {
        box(
            metal,
            ivory,
            x + j * 1.097,
            (base + 3.163) * 0.5,
            z + 0.069,
            0.109,
            3.213 - base,
            0.134,
        );
    }

    for (const h of [base + 0.218, base + 2.245]) {
        box(metal, ivory, x, h, z + 0.061, 4.484, 0.117, 0.127);
    }

    box(metal, lead, x + 2.844 * dir, base + 1.556, z + 0.078, 0.781, 0.512, 0.118);

    builder.panel(
        builder.letters('ДШИ'),
        0xf8_e4_ae,
        x + 2.844 * dir,
        base + 1.599,
        z + 0.149,
        0.524,
        0.227,
    );

    box(granite, 0xbc_b9_b1, x, y + 0.071, z + 0.749, 4.864, 0.582, 1.563);

    for (let j = 0; j < 2; j++) {
        box(
            granite,
            0xd0_cd_c6,
            x,
            base - 0.228 - j * 0.113,
            z + 1.71 + j * 0.329,
            4.894,
            0.203,
            0.342,
        );
    }

    level(191);

    for (const s of [-1, 1]) {
        const u = x + s * 2.355;

        for (const dz of [1.435, 0.22]) {
            box(metal, steel, u, base + 0.436, z + dz, 0.051, 0.909, 0.051);
        }

        for (const h of [base + 0.477, base + 0.873]) {
            box(metal, steel, u, h, z + 0.821, 0.049, 0.049, 1.287);
        }

        box(metal, trim, x + s * 0.238, base + 1.028, z + 0.257, 0.034, 0.632, 0.039);

        for (const portalY of [0.727, 1.325]) {
            box(metal, steel, x + s * 0.238, base + portalY, z + 0.183, 0.034, 0.046, 0.16);
        }
    }

    box(lamp, light(0xff_e6_bd), x, ARTS_SCHOOL_WALK - 0.317, 3.671, 1.281, 0.058, 0.241);
    level();

    const u = x + dir * 2.371,
        v = x + dir * 7.121,
        z1 = z + 0.711;

    const start = base - 0.036;
    const end = builder.ground(v, z1) - 0.059;

    // both edges of the inclined landing share its pitch
    builder.box(
        granite,
        0xa9_a7_a4,
        (u + v) * 0.5,
        (start + end) * 0.5 - 0.089,
        z1,
        4.819,
        0.191,
        1.345,
        0,
        0,
        Math.atan((end - start) / (v - u)),
    );

    level(211);

    for (const s of [-1, 1]) {
        const vz = z1 + 0.632 * s;

        for (const h of [0.462, 0.883]) {
            rod(metal, steel, [u, start + h, vz], [v, end + h, vz], 0.052);
        }

        for (let i = 0; i < 5; i++) {
            box(
                metal,
                steel,
                u + ((v - u) * i) / 4,
                start + 0.438 + ((end - start) * i) / 4,
                vz,
                0.046,
                0.906,
                0.046,
            );
        }
    }

    level();
};

const gallery = builder => {
    const {box, drum, level, metal, cream: wall, porcelain} = builder;
    const mid = (ARTS_SCHOOL_LEFT + ARTS_SCHOOL_RIGHT) * 0.5;
    const d = ARTS_SCHOOL_RIGHT - ARTS_SCHOOL_LEFT;
    box(wall, 0xb6_a1_7f, mid, 6.463, 0.54, d + 0.051, 13.224, 0.627);
    box(builder.granite, umber, mid, -0.299, 0.668, d + 0.055, 1.418, 0.442);

    buildGlassRibbon(
        builder,
        [
            [ARTS_SCHOOL_LEFT + 0.038, ARTS_SCHOOL_INNER_WALL],
            [ARTS_SCHOOL_RIGHT - 0.038, ARTS_SCHOOL_INNER_WALL],
        ],
        ARTS_SCHOOL_WALK + 0.253,
        11.546,
        {...screen, n: 42, rows: 4, tint: 0x9e_a8_b2},
    );

    box(wall, ivory, mid, ARTS_SCHOOL_WALK, 4.201, d + 0.09, 0.596, 6.862);
    box(porcelain, cream, mid, ARTS_SCHOOL_WALK, 7.597, d + 0.083, 0.591, 0.128);
    box(wall, 0xc6_be_a9, mid, 12.937, 4.068, d + 0.961, 0.216, 8.088);
    portal(builder, artsSchoolPortals[0], -1);
    portal(builder, artsSchoolPortals[1], 1);

    for (const [i, x] of artsSchoolColumns.entries()) {
        const bottom = builder.ground(x, ARTS_SCHOOL_FRONT) - 0.231;

        drum(
            porcelain,
            ivory,
            x,
            0.5 * (ARTS_SCHOOL_CORNICE_HEIGHT + bottom),
            ARTS_SCHOOL_FRONT,
            0.383,
            ARTS_SCHOOL_CORNICE_HEIGHT - bottom,
            0.357,
            20,
        );

        drum(
            porcelain,
            0xe1_df_d7,
            x,
            ARTS_SCHOOL_CORNICE_HEIGHT - 0.098,
            ARTS_SCHOOL_FRONT,
            0.396,
            0.193,
            0.426,
            20,
        );

        if (i === 7) {
            continue;
        }

        const centre = x + ARTS_SCHOOL_COLUMN_SPACING * 0.5;
        level(254);

        for (let j = 0; j < 3; j++) {
            const u = x + (ARTS_SCHOOL_COLUMN_SPACING * (j + 0.5)) / 3;
            box(metal, 0x83_6b_50, u, 12.153, 0.867, 1.632, 0.157, 0.111);
            box(metal, 0xab_9d_80, u, 12.024, 0.933, 1.733, 0.053, 0.163);
        }

        for (const h of [3.881, 4.693, 4.856]) {
            box(metal, steel, centre, h, 7.489, ARTS_SCHOOL_COLUMN_SPACING, 0.045, 0.043);
        }

        for (let j = 0; j < 41; j++) {
            box(
                metal,
                j % 10 ? steel : lead,
                x + ((j + 0.5) * ARTS_SCHOOL_COLUMN_SPACING) / 41,
                4.302,
                7.489,
                0.021,
                1.093,
                0.025,
            );
        }

        for (let j = 0; j < 6; j++) {
            const u = x + (j * ARTS_SCHOOL_COLUMN_SPACING) / 6;
            box(metal, trim, u, 7.656, 0.976, 0.047, 7.789, 0.087);
        }

        for (const y of [4.689, 7.586, 10.553, 11.512]) {
            box(metal, trim, centre, y, 0.971, ARTS_SCHOOL_COLUMN_SPACING, 0.091, 0.143);
        }

        level();
    }

    level(324);

    for (const [i, name, width] of [
        [2, 'ДЕТСКАЯ', 3.688],
        [3, 'ШКОЛА', 3.043],
        [4, 'ИСКУССТВ', 3.849],
    ]) {
        buildChannelLetters(
            builder,
            name,
            ARTS_SCHOOL_LEFT + (i + 0.5) * ARTS_SCHOOL_COLUMN_SPACING,
            ARTS_SCHOOL_WALK,
            7.671,
            width,
            0.424,
            0xff_fc_f8,
            0x42_3e_42,
            0.127,
        );
    }

    level();
};

export const buildOktyabrskaya6ArtsSchool = builder => {
    const {box, metal, level, cream: wall, granite} = builder;
    const width = ARTS_SCHOOL_EDGE * 2;
    box(wall, sand, 0, 6.023, -3.657, width, 14.147, 8.796);
    box(granite, umber, 0, -0.214, -3.711, width + 0.066, 1.409, 8.872);

    builder.pose(0, 0, -ARTS_SCHOOL_BACK, PI, () => {
        buildElevation(builder, {
            w: width,
            n: 25,
            base: 0.542,
            h: 4.157,
            height: 2.783,
            rows: 3,
            width: 2.303,
            tile: wallFinish.render,
            kind: wallStyle.transom,
            color: sand,
        });

        for (let i = -3; i <= 3; i++) {
            buildRainPipe(builder, i * 15.246, ARTS_SCHOOL_CORNICE_HEIGHT + 0.391);
        }
    });

    for (const s of [-1, 1]) {
        builder.pose(ARTS_SCHOOL_EDGE * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: ARTS_SCHOOL_BACK * 2,
                base: 0.394,
                h: ARTS_SCHOOL_ROOF_HEIGHT - 0.402,
                n: 5,
                width: 0,
                tile: wallFinish.render,
                color: 0xec_ce_9f,
            });

            level(301);

            for (let j = 1; j < 12; j++) {
                box(
                    metal,
                    0xd3_b8_8f,
                    -ARTS_SCHOOL_BACK + (j * ARTS_SCHOOL_BACK) / 6,
                    7.864,
                    0.013,
                    0.012,
                    14.785,
                    0.021,
                );
            }

            for (let j = 1; j < 13; j++) {
                box(metal, 0xd3_b8_8f, 0, 0.485 + j * 1.188, 0.013, 16.222, 0.014, 0.021);
            }

            level();
        });
    }

    wing(builder, -ARTS_SCHOOL_EDGE, ARTS_SCHOOL_LEFT, 9);
    wing(builder, ARTS_SCHOOL_RIGHT, ARTS_SCHOOL_EDGE, 3);
    gallery(builder);

    box(
        wall,
        sand,
        0,
        (ARTS_SCHOOL_CORNICE_HEIGHT + ARTS_SCHOOL_ROOF_HEIGHT) * 0.5,
        0,
        width - 0.026,
        ARTS_SCHOOL_ROOF_HEIGHT - ARTS_SCHOOL_CORNICE_HEIGHT,
        ARTS_SCHOOL_BACK * 2 - 0.059,
    );

    for (const [h, r, x] of [
        [ARTS_SCHOOL_CORNICE_HEIGHT + 0.026, 0.169, 8.256],
        [ARTS_SCHOOL_CORNICE_HEIGHT + 0.245, 0.311, 8.424],
        [ARTS_SCHOOL_CORNICE_HEIGHT + 0.473, 0.152, 8.278],
        [13.701, 0.293, 8.366],
    ]) {
        box(builder.porcelain, ivory, 0, h, (x + 7.771) * 0.5, width + 0.237, r, x - 7.771);
    }

    box(
        metal,
        0x84_85_82,
        0,
        ARTS_SCHOOL_ROOF_HEIGHT - 0.073,
        0,
        width + 0.338,
        0.161,
        ARTS_SCHOOL_BACK * 2 + 0.389,
    );

    for (const x of builder.data.schoolLights) {
        const base = builder.ground(x, 17.441);
        builder.drum(metal, steel, x, base + 1.352, 17.441, 0.099, 2.788, 0.082, 9);
        builder.drum(builder.lamp, ivory, x, base + 3.683, 17.441, 0.094, 1.848, 0.091, 10);
        builder.drum(metal, steel, x, base + 4.622, 17.441, 0.105, 0.044, 0.095, 9);
    }
};
