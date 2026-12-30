import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerWindows,
    buildTowerPier,
    buildTowerCurtainWall,
    buildRoofLedge,
    buildFireBalconies,
    buildZigzagFacade,
    ASH,
    WHITE,
    STEEL,
    buildStreetPoles,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    BLUE_TOWER_HALF_WIDTH,
    BLUE_TOWER_FRONT,
    BLUE_TOWER_SIDE,
    BLUE_TOWER_ROOF_HEIGHT,
    blueTowerBollards,
    lermontovaYardBollards,
} from './red-and-blue-towers-plan.js';

const {PI} = Math;
const h = 3.003;
const landing = 0.819;
const ground = 3.928;
const N = 18;
const top = ground + N * h;
const colour = 0x42_90_af;
const sea = 0x34_79_93;
const sand = 0xdf_b6_6f;
const wheat = 0xe6_cc_9f;
const brick = 0xb1_7e_5b;

const brown = 0xa9_8d_81,
    shell = 0xd6_c6_b6,
    steelwork = 0x53_50_52;

const inner = 1.986;
const outer = 9.531;
const strip = 15.623;
const pane = 1.248;

const south = builder => {
    const {box, metal} = builder;
    const gap = outer - inner;

    const header = [
        [16, shell],
        [17, sea],
        [18, colour],
    ];

    for (const s of [-1, 1]) {
        const x = (BLUE_TOWER_HALF_WIDTH + strip) * 0.5 * s;
        const u = s * (inner + outer) * 0.5;

        const tones = [
            [1, brick],
            [4, colour],
            [7, wheat],
            [11, sea],
            [15, sand],
            [18, sea],
        ];

        buildTowerCurtainWall(builder, x, pane, BLUE_TOWER_HALF_WIDTH - strip, pane, ground, h, N, {
            n: 4,
            cut: 0.642,
            tones,
            seed: 0.273 + s * 0.106,
        });

        buildTowerCurtainWall(builder, u, pane - 0.04, gap, pane - 0.04, ground, h, N, {
            n: 8,
            cut: 0.661,
            tones: [
                [2, wheat],
                [7, sand],
                [11, wheat],
                [14, sand],
                [16, wheat],
                [17, WHITE],
                [18, WHITE],
            ],
            seed: 0.727 + s * 0.413,
        });

        buildTowerPier(
            builder,
            s * (outer + strip) * 0.5,
            0,
            strip - outer,
            ground,
            h,
            N,
            header,
            1.688,
            2,
            0.781 + s * 0.551,
        );

        buildTowerWindows(
            builder,
            s * (outer + strip) * 0.5,
            0,
            strip - outer,
            landing,
            ground - landing,
            1,
            brown,
            1.733,
            1.811,
            2,
            0.319,
        );

        buildTowerWindows(
            builder,
            x,
            0,
            BLUE_TOWER_HALF_WIDTH - strip,
            landing,
            ground - landing,
            1,
            brown,
            1.982,
            1.788,
            1,
            s * 0.87,
        );

        buildTowerWindows(
            builder,
            u,
            0,
            gap,
            landing,
            ground - landing,
            1,
            brown,
            1.728,
            1.788,
            2,
            0.793 + s * 0.57,
        );

        for (const [a, width, color, rise] of [
            [x, BLUE_TOWER_HALF_WIDTH - strip, colour, 0],
            [u, gap, ASH, 0.493],
        ]) {
            buildRoofLedge(
                builder,
                a - width * 0.5,
                a + width * 0.5,
                -0.116,
                pane,
                top + 0.032,
                BLUE_TOWER_ROOF_HEIGHT - top + rise,
                color,
                false,
            );
        }

        builder.level(254);

        for (let i = 1; i < 16; i += 4) {
            buildCondenser(builder, s * 9.826, ground + i * h + 0.368, 0.182, s, 0.739);
        }

        for (let i = 0; i < 3; i++) {
            const a = s * (inner + 1.191 + i * 1.999);
            box(metal, 0x71_67_60, a, 1.689, 0.171, 0.051, 1.716, 0.095);
        }

        builder.level();
    }

    buildTowerWindows(builder, 0, 0, 2 * inner, landing, ground - landing, 1, brown);
    buildTowerPier(builder, 0, 0, 2 * inner, ground, h, N, header, 1.345, 2, 0.736);

    for (const i of [1, 6, 9, 13, 16, 17]) {
        const y = ground + h * i;

        for (const s of [-1, 1]) {
            buildTowerWindows(
                builder,
                s * 0.965,
                0.022,
                1.933,
                y,
                h,
                1,
                i % 3 === 0 ? colour : sea,
                1.345,
                1.608,
                1,
                i * 0.279,
            );
        }
    }

    box(
        metal,
        colour,
        0,
        top + (BLUE_TOWER_ROOF_HEIGHT - top) * 0.5,
        0.036,
        2 * BLUE_TOWER_HALF_WIDTH,
        BLUE_TOWER_ROOF_HEIGHT - top,
        0.108,
    );
};

const cooking = builder => {
    const {metal, matte, lamp, box, light} = builder;
    const z = BLUE_TOWER_FRONT;
    const gold = 0xd3_af_61;
    const slab = 0x95_8e_89;
    const step = matte;
    box(matte, 0x84_79_70, -19.576, 0.306, 10.05, 7.939, 0.977, 3.682);
    box(matte, 0x72_67_60, -10.511, 0.337, 9.331, 9.723, 0.941, 2.117);
    box(matte, 0x79_6c_66, -21.311, 0.313, 5.947, 4.039, 0.952, 4.466);
    box(metal, slab, -21.919, 0.509, 8.903, 3.341, 0.224, 5.608, 0, 0.033);
    const stairs = -19.546;
    const left = -23.532;
    const right = -15.612;
    const grass = builder.gravel;
    const green = 0x96_c2_5b;
    const turf = (x, y, turfZ) => [x, y + builder.ground(x, turfZ), turfZ, x * 0.21, turfZ * 0.21];

    const bank = [
        [-15.581, 0.835],
        [-5.731, 0.853],
        [2.931, 0.826],
        [8.733, 0.889],
        [16.271, 0.854],
        [19.083, 0.836],
    ];

    const back = bank.map(([x, pointHeight]) => turf(x, pointHeight, 10.631));
    const slope = bank.map(([x, pointHeight]) => turf(x, pointHeight * 0.667, 11.976));
    const toe = bank.map(([x]) => turf(x, -0.084, 14.052));
    builder.skin(grass, green, [back, slope, toe], true);

    builder.skin(
        grass,
        green,
        [bank.slice(1).map(([x, pointHeight]) => turf(x, pointHeight, 8.245)), back.slice(1)],
        true,
    );

    builder.skin(grass, green, [
        [turf(19.083, 0.836, 8.245), back.at(-1), slope.at(-1), toe.at(-1)],
        [
            turf(20.221, -0.067, 8.245),
            turf(20.249, -0.081, 10.631),
            turf(20.11, -0.065, 11.976),
            turf(19.118, -0.075, 14.052),
        ],
    ]);

    box(matte, 0x80_74_67, -5.641, 0.398, 9.557, 0.067, 0.799, 2.19);

    for (let i = 0; i < 5; i++) {
        const u = 11.729 + 0.418 * i,
            y = 0.758 - i * 0.158;

        box(
            matte,
            i % 2 ? 0xa7_8b_7a : 0xb1_95_82,
            stairs,
            y * 0.5,
            u + 0.204,
            7.928,
            y + 0.012,
            0.428,
        );

        box(step, 0xbc_ab_94, stairs, y + 0.017, u + 0.205, 7.934, 0.043, 0.402);
        box(matte, 0x71_6f_6e, stairs, y - 0.018, u + 0.407, 7.933, 0.085, 0.043);
        builder.level(94);

        for (let j = 1; j < 34; j++) {
            box(metal, 0x8d_75_65, left + 0.23 * j, y + 0.046, u + 0.203, 0.011, 0.014, 0.379);
        }

        builder.level();
    }

    for (const x of [left, right]) {
        box(matte, slab, x, 0.433, 12.743, 0.183, 0.327, 2.31, 0, 0.345);
    }

    for (const [u, v] of [
        [-19.632, 11.337],
        [-19.632, 14.049],
    ]) {
        box(
            matte,
            0xb5_95_55,
            u,
            builder.ground(u, v) + (v < 12 ? 0.841 : 0.053),
            v,
            7.903,
            0.031,
            0.306,
        );

        builder.level(75);

        for (let j = 0; j < 93; j++) {
            box(
                matte,
                0xe2_c5_77,
                u - 3.928 + j * 0.085,
                builder.ground(u, v) + (v < 12 ? 0.871 : 0.076),
                v,
                0.025,
                0.012,
                0.287,
            );
        }

        builder.level();
    }

    for (const [x, w, id] of [
        [-17.413, 1.484, 14],
        [-9.992, 1.651, 6],
    ]) {
        builder.pose(x, landing, z, 0, () => {
            const lotus = x < -12;

            box(
                matte,
                lotus ? 0x66_8c_ac : 0x95_86_76,
                0,
                1.375,
                0.046,
                lotus ? 2.957 : 1.877,
                2.824,
                0.092,
            );

            buildShopInterior(
                builder,
                id,
                0,
                1.274,
                0.231,
                w,
                2.555,
                0,
                0,
                2.107,
                lotus ? 0x8c_7c_75 : 0xcc_bf_9b,
            );

            buildRecessedEntry(builder, 0, 0, 0.302, w, 2.62, lotus ? 0xbd_2e_25 : 0x9a_8b_7c);

            if (lotus) {
                box(matte, 0x28_27_2a, 0, 2.834, 0.192, 2.596, 0.423, 0.177);
                buildChannelLetters(builder, 'ЛОТОС', 0.163, 2.836, 0.303, 1.499, 0.243, gold);
                box(lamp, light(0xfa_f0_c6), -0.813, 2.839, 0.371, 0.305, 0.114, 0.069);
            } else {
                box(matte, brown, 0, 3.1, 0.053, 2.699, 0.989, 0.111);

                buildChannelLetters(
                    builder,
                    'ВКУСНО',
                    0,
                    3.348,
                    0.178,
                    2.032,
                    0.379,
                    0xf2_ee_e6,
                    0x63_57_49,
                    0.091,
                );

                buildChannelLetters(
                    builder,
                    'КУЛИНАРИЯ',
                    0,
                    2.934,
                    0.177,
                    1.582,
                    0.201,
                    0xf2_ed_e0,
                    0x59_4e_45,
                    0.072,
                );
            }

            box(lamp, light(0xff_ed_c3), 0, 2.548, 0.232, 1.249, 0.055, 0.036);
        });
    }

    builder.level(151);
    buildCondenser(builder, -15.155, 1.257, BLUE_TOWER_FRONT + 0.052, 1, 1.036);

    for (const x of [-23.641, -15.412]) {
        box(metal, 0x81_77_66, x, 0.461, 10.004, 0.122, 0.842, 3.471);
    }

    for (const x of [-8.512, -7.101]) {
        builder.drum(metal, 0x61_58_55, x, 1.285, 10.453, 0.029, 0.864, 0.026, 8);
    }

    for (const y of [1.681, 1.451, 1.263]) {
        box(metal, 0x61_58_55, -7.816, y, 10.453, 1.454, 0.044, 0.033);
    }

    builder.level();
    addAddressPlate(builder, 'улица Лермонтова', '10к2', -14.792, 4.317, BLUE_TOWER_FRONT + 0.126);
};

const north = builder => {
    const {box, metal, matte} = builder;
    const slateBlue = 0x45_67_89;
    buildTowerWindows(builder, 0, 0, 7.152, landing, h, N + 1, sea);

    buildFireBalconies(
        builder,
        0,
        1.397,
        6.431,
        1.973,
        ground + h,
        h,
        N - 1,
        0x3e_70_8f,
        shell,
        0.338,
    );

    box(matte, slateBlue, 0, top * 0.5, 0.663, 6.82, top, 1.394);
    box(matte, brown, 0, 1.958, 1.234, 9.746, 4.214, 2.478);

    for (const s of [-1, 1]) {
        box(builder.glass, 0x47_81_97, s * 2.561, 1.676, 2.498, 1.669, 2.657, 0.081);
        buildRecessedEntry(builder, s * 2.561, 0.331, 2.579, 1.684, 2.728, 0x6a_62_75);
        box(metal, steelwork, s * 4.721, 1.906, 3.123, 0.186, 3.881, 0.19);

        const tones = [
            [3, brick],
            [6, sand],
            [11, ASH],
            [14, wheat],
            [18, sea],
        ];

        buildTowerCurtainWall(builder, s * 6.782, 1.24, 2.976, 1.24, ground, h, N, {
            n: 3,
            cut: 0.681,
            tones,
            seed: 0.735 + s * 0.321,
        });

        buildTowerCurtainWall(builder, s * 18.451, 1.119, 2.021, 1.119, ground, h, N, {
            n: 2,
            cut: 0.642,
            tones,
            seed: 0.123 + s * 0.639,
        });

        buildTowerWindows(
            builder,
            s * 4.416,
            0,
            1.817,
            landing,
            h,
            N + 1,
            sea,
            0.49,
            0.436,
            1,
            0.732 + s,
        );

        buildTowerPier(
            builder,
            s * 10.207,
            0,
            3.875,
            landing,
            h,
            N + 1,
            [
                [3, brown],
                [4, WHITE],
                [5, colour],
                [15, shell],
                [19, sea],
            ],
            1.764,
            1,
            0.465 + s,
        );

        buildTowerWindows(
            builder,
            s * 14.789,
            0,
            5.435,
            landing,
            h,
            3,
            brown,
            1.764,
            1.643,
            1,
            0.33 + s,
        );

        buildTowerWindows(builder, s * 14.789, 0, 5.435, landing + 3 * h, h, 14, shell);
        buildTowerWindows(builder, s * 14.789, 0, 5.435, landing + 17 * h, h, 2, colour);
        buildTowerWindows(builder, s * 6.762, 0, 2.974, landing, ground - landing, 1, brown);
        buildTowerWindows(builder, s * 18.451, 0, 2.027, landing, ground - landing, 1, brown);
        buildRainPipe(builder, s * 8.351, top, 0.164);
    }

    box(metal, 0x48_67_7f, 0, 4.207, 1.712, 10.26, 1.072, 3.512);
    box(matte, 0xbd_b9_b6, 0, 4.682, 1.746, 10.441, 0.183, 3.593);
    box(matte, 0xac_a1_9b, 0, 0.059, 2.133, 10.142, 0.497, 3.226);
};

export const buildLermontova10K2 = builder => {
    const d = BLUE_TOWER_FRONT - BLUE_TOWER_SIDE,
        z = (BLUE_TOWER_SIDE + BLUE_TOWER_FRONT) * 0.5;

    builder.box(
        builder.matte,
        0xa0_93_84,
        0,
        top * 0.5,
        z,
        BLUE_TOWER_HALF_WIDTH * 2 - 0.147,
        top - 0.084,
        d - 0.136,
    );

    builder.box(
        builder.granite,
        0x69_56_5c,
        0,
        0.095,
        z,
        BLUE_TOWER_HALF_WIDTH * 2 - 0.024,
        1.446,
        d - 0.029,
    );

    buildRoofLedge(
        builder,
        -BLUE_TOWER_HALF_WIDTH,
        BLUE_TOWER_HALF_WIDTH,
        BLUE_TOWER_SIDE,
        BLUE_TOWER_FRONT,
        top - 0.087,
        BLUE_TOWER_ROOF_HEIGHT - top + 0.092,
        colour,
    );

    buildRoofLedge(
        builder,
        -5.921,
        5.969,
        BLUE_TOWER_SIDE + 2.318,
        BLUE_TOWER_FRONT - 3.088,
        BLUE_TOWER_ROOF_HEIGHT,
        2.12,
        STEEL,
        false,
    );

    for (const s of [-1, 1]) {
        builder.pose(s * BLUE_TOWER_HALF_WIDTH, 0, z, -s * PI * 0.5, () =>
            buildZigzagFacade(builder, 0, d, 0.012, landing, h, N + 1, brown, sea, colour, 0.652),
        );
    }

    builder.pose(0, 0, BLUE_TOWER_FRONT, 0, () => south(builder));
    builder.pose(0, 0, BLUE_TOWER_SIDE, PI, () => north(builder));
    buildStreetPoles(builder, blueTowerBollards, 0.776, true);
    buildStreetPoles(builder, lermontovaYardBollards, 0.881, true);

    for (let i = 0; i < 2; i++) {
        const x = -1.291 + i * 3.634;

        for (let j = 0; j < 4; j++) {
            for (let k = 0; k < 8; k++) {
                const u = x + j * 0.274;
                const innerZ = -16.277 + k * 0.144;

                builder.box(
                    builder.matte,
                    0xca_9e_47,
                    u,
                    builder.ground(u, innerZ) + 0.073,
                    innerZ,
                    0.267,
                    0.048,
                    0.138,
                );
            }
        }
    }

    cooking(builder);
};
