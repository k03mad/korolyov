import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {kostinoPondMarkerPosition} from './pond-west-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const grey = 0xc6_c6_bf;
const cap = 0x9a_9b_97;
const zinc = 0x55_59_5d;
const ink = 0x2d_3f_51;
const silver = 0xdc_e1_df;

const faces = [
    [-55.284, -4.65],
    [-34.855, -4.689],
    [-34.873, -9.217],
    [-20.285, -9.287],
    [-20.29, -4.958],
    [1.145, -5.013],
    [1.123, -13.063],
    [55.279, -13.063],
    [55.284, 4.451],
    [28.913, 4.471],
    [28.832, 9.01],
    [2.969, 9.071],
    [2.95, 12.395],
    [-16.078, 12.373],
    [-16.131, 10.165],
    [-18.649, 10.153],
    [-18.687, 8.95],
    [-44.053, 8.954],
    [-44.034, 10.864],
    [-46.961, 10.799],
    [-46.908, 13.007],
    [-55.256, 13.063],
];

const pondStatue = builder => {
    const {box, metal, granite, rod, orb, drum, level, panel, letters} = builder;
    const patina = 0x48_47_42;
    const bright = 0x6a_65_5b;
    const dark = 0x30_2d_28;
    const stone = 0x88_73_66;

    for (let i = 0; i < 3; i++) {
        box(granite, stone, 0, 0.035 + i * 0.16, 0, 3.442 - 0.478 * i, 0.254, 3.644 - 0.477 * i);
    }

    box(granite, 0x85_68_5a, 0, 1.221, 0, 1.747, 1.658, 1.993);
    box(granite, stone, 0, 2.184, 0, 1.846, 0.277, 2.114);
    box(metal, patina, 0, 2.397, 0, 1.364, 0.164, 1.429);
    panel(letters('В. И. ЛЕНИН'), 0xeb_e0_c1, 0, 1.361, 1.016, 1.392, 0.214);

    for (const s of sides) {
        const v = s * 0.156;
        rod(metal, patina, [0.208 * s, 2.566, v], [0.184 * s, 3.868, 0.033], 0.321, 0.376, 9);
        box(metal, dark, 0.228 * s, 2.551, v + 0.091, 0.336, 0.192, 0.611, -s * 0.139);
    }

    drum(metal, patina, 0, 4.023, 0, 0.569, 1.389, 0.407, 12, 0, 0.669);
    orb(metal, patina, 0, 4.556, 0, 0.545, 0.33, 0.323);
    orb(metal, bright, 0.047, 5.193, 0.061, 0.215, 0.283, 0.243, 10);
    drum(metal, patina, 0.032, 4.904, 0.065, 0.143, 0.356, 0.169, 9);
    orb(metal, patina, 0.06, 5.069, 0.108, 0.188, 0.183, 0.199, 10);
    rod(metal, patina, [-0.46, 4.618, 0.013], [-0.621, 4.106, 0.108], 0.244, 0.238, 8);
    rod(metal, patina, [-0.621, 4.111, 0.108], [-0.549, 3.633, 0.203], 0.226, 0.229, 8);
    orb(metal, bright, -0.535, 3.514, 0.212, 0.11, 0.176, 0.104, 8);
    rod(metal, patina, [0.434, 4.646, 0.065], [0.637, 4.141, 0.186], 0.246, 0.239, 8);
    rod(metal, patina, [0.637, 4.141, 0.186], [0.265, 4.493, 0.411], 0.238, 0.247, 8);
    orb(metal, bright, 0.215, 4.556, 0.392, 0.11, 0.15, 0.109, 8);
    level(176);

    for (const s of sides) {
        rod(metal, bright, [0.254 * s, 4.759, 0.253], [0, 4.077, 0.328], 0.073, 0.092);
        orb(metal, patina, 0.049 + 0.218 * s, 5.131, 0.033, 0.031, 0.086, 0.049, 7);
    }

    orb(metal, patina, 0.093, 5.146, 0.315, 0.056, 0.091, 0.061, 7);
    orb(metal, dark, 0.079, 4.974, 0.249, 0.096, 0.117, 0.091, 8);
    level();
};

// the shopfront, covered entrances and globe face the end of the lime walk
const strela = builder => {
    const {box, pose, metal, matte, level, line, glass} = builder;

    buildArcadeShell(builder, faces, 14.564, grey, (i, w) => {
        box(matte, cap, 0, 1.938, -0.012, w + 0.018, 4.074, 0.136);
        box(metal, 0xb6_b8_b8, 0, 3.776, 0.064, w + 0.113, 0.285, 0.283);
        const n = Math.max(1, Math.round(w / 3.943));

        if (w > 3.183) {
            buildElevation(builder, {
                z: 0.048,
                w,
                n,
                h: 3.898,
                base: 3.914,
                rows: 2,
                color: 0xcd_cc_c6,
                width: 1.886,
                height: 1.828,
                kind: wallStyle.classical,
                tile: wallFinish.render,
                seed: i * 0.171,
            });
        }

        if (w > 4.052) {
            buildElevation(builder, {
                w,
                n,
                base: 11.788,
                h: 2.552,
                height: 1.064,
                width: 1.141,
                z: 0.173,
                color: 0xb4_b5_b5,
                seed: 0.982 - i * 0.117,
            });

            if (i !== 12 && i !== 16) {
                buildElevation(builder, {
                    w,
                    n,
                    base: 0.617,
                    h: 3.103,
                    z: 0.128,
                    color: 0x9d_9e_9a,
                    width: 1.392,
                    height: 1.427,
                    seed: i * 0.118 + 0.037,
                });
            }
        }

        box(metal, cap, 0, 11.67, 0.054, w + 0.372, 0.362, 0.572);
        box(metal, 0x93_96_98, 0, 14.343, 0.061, w + 0.425, 0.301, 0.451);

        if (i === 12 || i === 16) {
            const hall = i === 16;
            const length = hall ? 16.121 : w - 0.519;

            buildShopBay(builder, 0, 0.217, length, 0.111, 3.012, {
                id: 5,
                n: hall ? 12 : 14,
                leaves: 4,
                door: 5,
                frame: ink,
                doorFrame: silver,
                tint: 0xb5_c4_d2,
                transom: 2.28,
            });

            box(metal, 0x45_4d_55, 0, 3.56, 1.928, length + 0.83, 0.684, 4.144);
            box(metal, 0x68_71_7d, 0, 3.53, 4.009, length + 0.903, 0.683, 0.137);

            for (const s of sides) {
                box(metal, zinc, s * (length * 0.5 - 0.399), 1.645, 3.631, 0.208, 3.591, 0.22);
            }

            if (hall) {
                box(matte, 0x86_82_79, 0, 0.008, 1.94, length + 0.18, 0.187, 3.58);
                box(metal, zinc, 0, 0.069, 3.749, length + 0.18, 0.062, 0.104);

                for (const x of [-5.37, 0, 5.37]) {
                    box(builder.lamp, builder.light(0xff_eb_ca), x, 3.196, 2.64, 1.29, 0.065, 0.32);
                }

                level(192);

                for (const side of sides) {
                    box(metal, ink, side * 8.67, 1.822, 0.203, 0.97, 0.77, 0.117);

                    builder.panel(
                        builder.letters('КТРВ'),
                        silver,
                        side * 8.67,
                        1.87,
                        0.281,
                        0.73,
                        0.21,
                    );

                    box(metal, silver, side * 8.67, 1.66, 0.272, 0.66, 0.022, 0.016);
                }

                level();

                for (const s of sides) {
                    for (const d of [4.502, 8.764]) {
                        box(matte, 0xa9_ab_a8, d * s, 7.708, 0.219, 0.463, 7.485, 0.451);
                        box(matte, grey, d * s, 7.708, 0.412, 0.267, 7.47, 0.168);
                    }
                }

                buildChannelLetters(
                    builder,
                    'КОРПОРАЦИЯ  «ТАКТИЧЕСКОЕ РАКЕТНОЕ ВООРУЖЕНИЕ»',
                    0,
                    3.561,
                    4.124,
                    15.72,
                    0.301,
                    silver,
                    ink,
                    0.067,
                    1.151,
                    false,
                );
            } else {
                addAddressPlate(builder, 'ул. Ильича', '7', -w * 0.436, 3.146, 0.241);
            }
        }

        level(326);

        if (w > 7.7) {
            for (const s of sides) {
                buildRainPipe(builder, s * (w * 0.5 - 0.312), 14.189, 0.294);
            }
        }

        for (let j = 0; j < w / 2.547; j++) {
            box(metal, zinc, j * 2.547 - w * 0.5, 14.958, -0.085, 0.054, 0.998, 0.052);
        }

        box(metal, zinc, 0, 15.351, -0.084, w, 0.064, 0.073);
        level();
    });

    for (let i = 0; i < 3; i++) {
        const a = PI * 0.333 * i + 0.185;

        line(
            metal,
            0x64_64_72,
            Array.from({length: 25}, (_, j) => {
                const v = (j * PI) / 12,
                    x = 2.196 * Math.cos(v),
                    y = 1.712 * Math.sin(v);

                return [-29.877 + Math.cos(a) * x + 0.302 * y, 16.199 + y, 8.191 + Math.sin(a) * x];
            }),
            0.118,
            0.11,
            5,
        );
    }

    level(409);

    for (const [x, z, r] of [
        [-16.771, 11.818, 0.454],
        [27.717, 8.81, 0.247],
        [-32.15, 8.749, 0.281],
    ]) {
        box(glass, 0x35_48_58, x, 7.763, z, r, 7.431, 0.412);
    }

    level();
    const [x, z, a] = kostinoPondMarkerPosition;
    pose(x, builder.ground(x, z), z, a, () => pondStatue(builder));
};

// workshops set back behind the public facade

// a service door and shutter for the couriers on the two sides of the yard
export const buildKostinoDeliveryEntrance = (builder, x, z, side) => {
    const {box, metal, matte, level, letters, panel, lamp, light} = builder;
    const pine = 0x18_78_42;
    const post = 0x50_57_51;
    const innerGrey = 0x88_8d_89;

    builder.pose(x, 0, z, 0, () => {
        const s = side;
        box(matte, 0x93_92_87, 1.217 * s, 0.153, 0.594, 6.305, 0.487, 1.237);
        box(matte, innerGrey, 0.072, 0.089, 1.389, 2.611, 0.292, 0.406);
        box(metal, post, s * 2.731, 1.896, 0, 3.349, 3.366, 0.192);
        box(metal, innerGrey, s * 2.722, 1.858, 0.104, 3.119, 3.238, 0.087);
        box(metal, 0x33_36_32, 0, 1.591, 0.068, 1.656, 2.595, 0.178);
        box(metal, 0x73_7a_73, 0, 1.551, 0.182, 1.519, 2.393, 0.079);
        box(builder.glass, 0x3a_4b_4d, -s * 0.286, 2.048, 0.241, 0.668, 0.699, 0.043);
        box(metal, 0xd4_d5_ce, s * 0.546, 1.526, 0.279, 0.041, 0.366, 0.069);
        box(metal, pine, 0, 3.288, 0.237, 2.527, 0.697, 0.258);
        panel(letters('ВКУСВИЛЛ'), 0xf2_f9_e9, 0, 3.389, 0.372, 1.959, 0.234);
        panel(letters('ДЛЯ КУРЬЕРОВ'), 0xe7_f4_df, 0, 3.116, 0.373, 1.754, 0.185);
        box(metal, post, s * 1.214, 3.731, 0.897, 6.574, 0.172, 1.987);
        box(lamp, light(0xff_ed_c4), 0, 3.602, 1.142, 1.11, 0.042, 0.133);
        level(154);

        for (let i = 0; i < 24; i++) {
            box(metal, 0x73_79_74, s * 2.71, 0.576 + i * 0.118, 0.144, 3.127, 0.029, 0.028);
        }

        for (let j = 0; j < 3; j++) {
            const u = -s * (2.659 + j * 0.653);
            box(matte, 0x57_64_56, u, 0.143, 0.866, 0.651, 0.463, 0.96);

            for (const dx of [-0.238, 0.238]) {
                box(metal, post, u + dx, 0.733, 0.354, 0.058, 1.246, 0.061);
                box(metal, post, u + dx, 0.733, 1.377, 0.054, 1.246, 0.056);
            }

            for (let k = 0; k < 4; k++) {
                box(
                    matte,
                    k % 2 ? pine : 0x54_93_45,
                    u,
                    0.474 + k * 0.191,
                    0.858,
                    0.51,
                    0.168,
                    0.881,
                );

                box(metal, 0x43_7e_3d, u, 0.563 + k * 0.191, 0.858, 0.552, 0.039, 0.924);
            }
        }

        level();
    });
};

const flankingWing = (builder, building) => {
    const {box, metal, matte} = builder;
    const north = building.id === 2880;

    const foot = north
        ? [
              [-24.54, 1.621],
              [-24.47, 2.217],
              [-31.294, 2.414],
              [-31.914, -17.449],
              [-25.102, -17.746],
              [-24.731, -4.297],
              [-21.331, -4.495],
              [-21.267, -4.805],
              [31.896, -4.805],
              [31.914, 17.646],
              [-21.237, 17.746],
              [-21.338, 1.446],
          ]
        : [
              [-28.408, -14.569],
              [28.347, -14.569],
              [28.408, 2.474],
              [24.198, 2.485],
              [24.188, 14.519],
              [11.357, 14.569],
              [11.351, 2.335],
              [-28.355, 2.374],
          ];

    buildArcadeShell(builder, foot, 10.427, 0xdd_db_d0, (i, w) => {
        if (north && i === 9) {
            buildKostinoDeliveryEntrance(builder, -21.327, 0.203, 1);
        }

        if (w > 5.99) {
            buildElevation(builder, {
                w,
                n: Math.round(w / 3.904),
                base: 1.211,
                h: 4.304,
                rows: 2,
                z: 0.064,
                color: north ? 0xe0_de_d2 : 0xbd_b9_b2,
                width: 2.396,
                height: 2.301,
                seed: 0.718 - i * 0.374,
            });
        }

        box(metal, 0x78_85_89, 0, 10.407, 0.116, w + 0.065, 0.216, 0.396);
        box(matte, 0x96_9d_a0, 0, 0.565, 0.074, w + 0.041, 0.929, 0.201);
    });
};

export const registerKostinoPondWestBuildings = block => {
    block(43, strela, 0, 1026);
    block(44, flankingWing, 0, 879);
    block(2880, flankingWing, 0, 852);
};
