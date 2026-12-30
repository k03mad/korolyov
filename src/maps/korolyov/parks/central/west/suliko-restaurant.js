import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildGardenTable, buildFlowerPot} from '../../../../../city/shops/summer-terrace.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xef_e9_e2;
const red = 0x8c_28_26;
const wood = 0x9a_58_3a;
const iron = 0x39_2d_2b;

const outline = [
    [-11.25, 2.76],
    [-11.33, -9.54],
    [11.28, -9.54],
    [11.33, 5.06],
    [2.33, 5.14],
    [2.37, 9.54],
    [-6.14, 9.51],
    [-6.15, 2.8],
];

const diningRoom = (builder, u, j) => {
    const {box, metal} = builder;

    buildShopBay(builder, u, 0.069, 2.412, 1.008, 1.986, {
        n: 2,
        id: 11,
        frame: pale,
        transom: 2.956,
        sill: 0.032,
    });

    box(metal, 0xff_f0_e2, u, 1.352, 0.135, 2.349, 0.523, 0.056);
    box(metal, 0xbb_ad_a4, u, 0.993, 0.144, 2.698, 0.091, 0.309);
    box(metal, 0x42_39_37, u, 3.349, 0.177, 0.958, 0.071, 0.202);
    box(builder.lamp, builder.light(0xff_e6_c6), u, 3.308, 0.213, 0.822, 0.035, 0.161);
    builder.level(164);

    for (const s of sides) {
        box(metal, pale, u + s * 1.229, 2.012, 0.084, 0.096, 2.194, 0.127);

        for (let i = 0; i < 7; i++) {
            const x = u + s * (0.14 + i * 0.154);
            box(metal, 0xd3_c2_b9, x, 1.36, 0.181, 0.036, 0.512, 0.038);
        }
    }

    if (j % 2 === 1) {
        const x = u - 1.621;
        builder.rod(metal, iron, [x, 0.032, 0.136], [x, 2.443, 0.136], 0.039);
        builder.rod(metal, iron, [x, 2.193, 0.134], [x, 2.479, 0.495], 0.039);
        builder.drum(builder.matte, wood, x, 2.411, 0.523, 0.17, 0.285, 0.312, 10);

        for (let i = 0; i < 27; i++) {
            const a = i * 1.797,
                r = 0.197 + 0.143 * Math.cos(i * 3.189);

            let orbColor;

            if (i % 4 === 0) {
                orbColor = red;
            } else {
                orbColor = i % 2 ? 0xa7_3c_37 : 0x42_56_31;
            }

            builder.orb(
                builder.matte,
                orbColor,
                x + r * Math.cos(a),
                2.492 + 0.194 * Math.sin(i * 3.769),
                0.532 + r * Math.sin(a),
                0.139,
                0.138,
                0.136,
                5,
            );
        }
    }

    builder.level();
};

const door = builder => {
    const {box, metal, matte} = builder;
    box(builder.porcelain, 0xb6_88_66, 0, 0.041, 1.104, 3.138, 0.704, 2.276);

    for (let i = 0; i < 3; i++) {
        box(
            builder.granite,
            0xb5_97_81,
            0,
            0.233 - 0.143 * i,
            2.31 + i * 0.358,
            3.141,
            0.288,
            0.365,
        );
    }

    box(builder.brick, 0xb6_78_50, 0, 1.836, 0.045, 2.846, 3.111, 0.069);

    buildShopBay(builder, 0, 0.146, 1.876, 0.386, 2.537, {
        n: 3,
        id: 4,
        door: 0,
        leaves: 2,
        frame: iron,
        doorFrame: iron,
    });

    for (const x of [-0.657, -0.341, -0.024, 0.29, 0.615]) {
        box(metal, iron, x, 1.686, 0.269, 0.032, 2.133, 0.033);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, iron, 0, 1.186 + i * 0.404, 0.247, 1.742, 0.028, 0.034);
    }

    box(matte, pale, -1.481, 1.611, 1.054, 0.211, 3.731, 2.286);
    box(metal, 0xa3_71_37, -1.356, 2.075, 1.323, 0.059, 0.401, 0.717);
    builder.panel(builder.letters('СУЛИКО'), pale, -1.322, 2.089, 1.342, 0.588, 0.173, -PI * 0.5);
    box(matte, pale, 0, 3.312, 1.194, 3.347, 0.226, 2.48);
    box(metal, iron, 0, 3.458, 1.217, 3.55, 0.09, 2.603);
    box(metal, iron, 0, 3.162, 1.278, 0.49, 0.114, 0.49);
    box(builder.lamp, builder.light(0xff_af_65, 1.563), 0, 3.087, 1.31, 0.362, 0.086, 0.371);
    box(builder.granite, wood, 1.436, 0.662, 1.149, 0.175, 0.589, 2.241);
    box(metal, iron, 1.422, 2.028, 2.121, 0.064, 2.378, 0.058);
    builder.level(113);

    for (const [z, y, r] of [
        [2.011, 2.914, 0.286],
        [1.488, 2.937, 0.244],
        [2.064, 1.231, 0.194],
        [2.041, 2.155, 0.113],
    ]) {
        const line = Array.from({length: 18}, (_, j) => {
            const a = j * 0.466,
                d = r * (1 - j / 19);

            return [1.431, y + Math.sin(a) * d, z + Math.cos(a) * d];
        });

        builder.line(metal, iron, line, 0.037, 0.036, 5);
    }

    builder.level();
};

const coveredPorch = builder => {
    const {box, metal, pose, matte} = builder;

    pose(6.854, 0, 8.981, 0.008, () => {
        box(matte, wood, 0, 0.112, 0, 8.247, 0.594, 7.514);

        for (const s of sides) {
            for (const x of [-3.904, -1.145, 1.367, 3.935]) {
                box(metal, wood, x, 1.669, s * 3.47, 0.257, 3.856, 0.276);
            }

            for (let j = 0; j < 7; j++) {
                const h = 0.552 + 0.211 * j;

                builder.rod(
                    matte,
                    j % 2 ? wood : 0xb7_6f_41,
                    [-4.094, h, 3.474],
                    [4.042, h, 3.474],
                    0.226,
                    0.227,
                    7,
                );

                if (s < 0 || j > 2) {
                    builder.rod(
                        matte,
                        wood,
                        [3.967 * s, h, -3.586],
                        [3.967 * s, h, 3.642],
                        0.23,
                        0.233,
                        7,
                    );
                }
            }

            box(metal, 0x45_35_31, s * 2.166, 4.027, 0, 4.597, 0.205, 7.971, 0, 0, -s * 0.289);

            for (const z of [-3.897, 3.897]) {
                builder.rod(metal, wood, [s * 4.391, 3.337, z], [0, 4.714, z], 0.212);
            }

            box(metal, iron, s * 4.241, 3.354, 0, 0.187, 0.21, 7.895);

            for (const x of [-2.428, 2.521]) {
                buildGardenTable(builder, x, 1.971 * s, 0.422, {
                    seat: 0xb9_9d_76,
                    tone: wood,
                    oval: true,
                });

                builder.drum(
                    builder.lamp,
                    builder.light(0xff_c6_86),
                    x,
                    3.413,
                    s * 2.118,
                    0.239,
                    0.226,
                    0.173,
                    9,
                );
            }
        }

        for (let j = 0; j < 4; j++) {
            box(matte, wood, 4.225 + 0.281 * j, 0.291 - j * 0.097, 0, 0.317, 0.207, 2.791);
        }
    });
};

export const buildSulikoRestaurant = builder => {
    const {box, metal, pose} = builder;

    buildArcadeShell(
        builder,
        outline,
        3.996,
        pale,
        (i, w) => {
            box(metal, 0x86_59_4a, 0, 0.23, 0.031, w, 0.412, 0.097);
            box(metal, pale, 0, 3.734, 0.052, w + 0.142, 0.426, 0.207);

            if (i === 2) {
                pose(-5.389, 0, 0, 0, () => door(builder));

                for (const [j, x] of [-2.12, 1.181, 4.677].entries()) {
                    diningRoom(builder, x, j + 1);
                }

                for (const s of sides) {
                    box(metal, iron, s * 3.62, 4.384, -0.204, 0.078, 0.933, 0.073);
                }

                buildChannelLetters(
                    builder,
                    'СУЛИКО',
                    0.668,
                    4.678,
                    0.114,
                    8.863,
                    1.181,
                    red,
                    iron,
                    0.142,
                    1.628,
                    false,
                );

                builder.panel(
                    builder.letters('ГРУЗИНСКАЯ КУХНЯ'),
                    red,
                    0.931,
                    3.801,
                    0.181,
                    5.037,
                    0.191,
                );
            } else if (i === 4 || i === 6) {
                if (i === 4) {
                    buildShopBay(builder, 0, 0.081, 2.761, 0.097, 2.806, {
                        id: 5,
                        n: 3,
                        door: 1,
                        frame: iron,
                    });
                }
            } else if (i === 1 || i === 5 || i === 0) {
                const count = Math.floor(w / 3.692);

                for (let j = 0; j < count; j++) {
                    diningRoom(builder, w * ((j + 0.5) / count - 0.5), j);
                }
            }

            builder.level(164);

            for (let j = 0; j < w - 0.723; j += 1.638) {
                box(metal, 0xaf_a3_93, -w * 0.5 + j + 0.455, 3.681, 0.136, 0.165, 0.298, 0.117);
            }

            builder.level();
        },
        iron,
    );

    for (let i = 0; i < 4; i++) {
        box(metal, 0xa7_9d_91, -7.026 + i * 4.428, 4.358, -5.968, 0.763, 1.079, 0.774);
        box(metal, iron, -7.026 + i * 4.428, 4.926, -5.968, 1.074, 0.159, 1.013);
    }

    coveredPorch(builder);

    for (const z of [-7.576, -4.093, -0.758]) {
        buildGardenTable(builder, 13.256, z, 0.04, {
            seat: 0xac_a4_97,
            tone: iron,
            oval: true,
            at: PI * 0.5,
        });

        buildFlowerPot(builder, 15.596, z, 0.068, PI * 0.5, 2.922, 0xac_a2_93);
        builder.obstacle(13.266, z, 1.516, 2.103, 0.861);
        builder.obstacle(15.601, z, 0.446, 2.904, 0.648);
    }
};

export const buildSulikoRearHouse = builder => {
    const {box, metal} = builder;
    box(builder.plaster, 0xcb_bb_97, 0, 1.36, 0, 12.738, 3.487, 13.733);
    box(builder.concrete, 0x79_6f_63, 0, 0.049, 0, 12.867, 0.969, 13.817);

    buildHippedRoof(builder, 12.797, 13.796, 3.01, {
        lift: 0.861,
        hip: 5.182,
        flues: 1,
        tint: 0x75_76_75,
        guards: false,
    });

    for (const s of sides) {
        builder.pose(s * 6.442, 0, 0, -s * PI * 0.5, () => {
            for (let i = 0; i < 6; i++) {
                const x = i * 2.21 - 5.522;
                box(metal, 0x55_4d_42, x, 2.464, 0.013, 1.367, 0.562, 0.131);

                for (let j = 0; j < 3; j++) {
                    box(metal, 0x90_89_7b, x, 2.284 + 0.162 * j, 0.084, 1.285, 0.083, 0.061);
                }
            }
        });
    }

    for (const x of [-3.24, 2.841]) {
        box(metal, 0x53_4c_45, x, 1.084, -6.894, 1.804, 2.451, 0.127);

        for (let j = 0; j < 10; j++) {
            box(metal, 0x67_5c_51, x - 0.843 + 0.182 * j, 1.162, -6.965, 0.116, 2.235, 0.077);
        }

        box(metal, 0x53_58_56, x, 2.559, -7.286, 2.171, 0.143, 1.158, 0, -0.168);
    }
};
