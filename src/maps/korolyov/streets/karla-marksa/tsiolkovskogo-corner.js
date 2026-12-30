import {
    buildCondenser,
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildLowRiseBalcony,
    buildHippedRoof,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {
    buildGuletskayaBrickFacade,
    buildGuletskayaEaves,
} from '../../buildings/facades/guletskaya-facades.js';
import {buildTsiolkovskogoWindowGrilles} from '../tsiolkovskogo/brick-house-29.js';

const plan2424 = [
    [-12.277, 7.571],
    [-14.554, 8.54],
    [-14.511, -7.161],
    [-12.198, -8.54],
    [14.534, -8.524],
    [14.554, 7.571],
];

const plan2425 = [
    [-13.972, 1.611],
    [-14.038, 5.572],
    [16.754, 5.536],
    [16.64, -18.253],
    [29.595, -18.331],
    [29.672, 18.331],
    [-29.594, 18.331],
    [-29.672, 1.627],
];

const plan2426 = [
    [-33.453, -8.352],
    [-19.988, -8.344],
    [-20.016, -5.303],
    [22.203, -5.265],
    [22.278, -8.01],
    [33.408, -8.04],
    [33.457, 8.352],
    [-33.457, 8.352],
];

const ferric = 0x9c_43_37;
const cream = 0xef_e9_dc;
const linen = 0xe6_d8_b8;
const maroon = 0x84_24_1c;
const pale = 0xe6_dd_ce;
const charcoal = 0x43_3e_38;
const alloy = 0x8a_88_82;
const zinc = 0x70_69_67;
const {PI} = Math;
const sides = [-1, 1];

const awning = (builder, x, office = false) => {
    builder.pose(x, 0, 0, 0, () => {
        const {box, metal} = builder;
        const radius = office ? 1.572 : 1.415;

        arch(builder, 0, 2.973, 1.996, radius, 1.884, {
            rise: 0.842,
            width: 0.061,
            fill: 0,
            rim: 0x68_2f_29,
            top: 0x9c_24_1d,
            flashing: 0.045,
        });

        box(metal, charcoal, 0, 2.955, 1.923, radius * 2, 0.073, 0.079);

        for (const s of sides) {
            const innerX = s * radius;

            builder.line(
                metal,
                charcoal,
                [
                    [innerX, 2.939, 0.228],
                    [innerX, 2.94, 1.964],
                    [innerX, 0.062, 1.964],
                ],
                0.049,
                0.057,
                6,
            );

            builder.rod(
                metal,
                charcoal,
                [innerX, 1.866, 1.964],
                [innerX, 2.94, 0.874],
                0.043,
                0.044,
            );

            builder.rod(metal, charcoal, [0, 2.964, 1.966], [s * 0.793, 3.682, 1.966], 0.04);
        }

        if (office) {
            builder.pose(
                0,
                3.398,
                1.982,
                0,
                () => {
                    builder.drum(metal, 0xf5_ca_64, 0, 0, 0, 0.385, 0.079, 0.385, 16);
                    builder.drum(metal, charcoal, 0, 0.052, 0, 0.289, 0.039, 0.289, 16);
                },
                1,
                PI * 0.5,
            );

            for (const s of sides) {
                box(metal, maroon, s * 0.426, 1.641, 0.551, 0.834, 2.381, 0.099);
                box(builder.glass, 0x35_49_56, s * 0.426, 1.916, 0.603, 0.637, 1.455, 0.069);
            }
        }
    });
};

export const buildKarlaMarksa18 = (builder, building) => {
    const tone = 0xd4_b6_8f;
    const rear = [1, 5, 9];
    const h = 13.778;

    buildArcadeShell(builder, plan2426, h + 0.324, tone, (i, w) => {
        const main = i === 6;
        const side = i === 5 || i === 7;
        const back = i === 2;
        let n;

        if (main) {
            n = 17;
        } else if (side) {
            n = 4;
        } else {
            n = back ? 11 : Math.round(w / 3.35);
        }

        if (w < 3.12) {
            builder.box(builder.matte, tone, 0, 6.99, 0, w, 13.791, 0.142);
            buildPlinth(builder, w, 0.083, 0.891, -1.84, ferric);
            return;
        }

        let entrances;

        if (back) {
            entrances = rear;
        } else {
            entrances = main ? [1, 15] : [];
        }

        let balconies;

        if (main) {
            balconies = [1, 4, 7, 9, 12, 15];
        } else if (back) {
            balconies = [2, 3, 7, 8];
        } else if (side) {
            balconies = [1];
        } else {
            balconies = n > 2 ? [1] : [];
        }

        buildGuletskayaBrickFacade(builder, w, n, 4, {
            washed: false,
            tone,
            seed: building.seed + i * 0.158,
            balconies,
            entries: entrances,
            arcade: main,
        });

        if (back) {
            for (const j of rear) {
                awning(builder, w * ((j + 0.5) / n - 0.5), j === 1);
            }

            for (const x of [-16.871, -9.538, 4.836, 17.716]) {
                buildCondenser(builder, x, 3.485, 0.267, 1, 0.806);
            }
        }

        if (main) {
            addAddressPlate(builder, 'Карла Маркса', '18', 30.763, 4.681, 0.223);
            const x = 24.13;
            builder.box(builder.matte, 0x55_48_42, x, 2.527, 0.129, 0.842, 1.188, 0.141);
            builder.box(builder.metal, 0xb4_92_60, x, 2.584, 0.211, 0.712, 0.821, 0.037);

            builder.panel(
                builder.letters('В. Д. ВАЧНАДЗЕ'),
                charcoal,
                x,
                2.537,
                0.233,
                0.689,
                0.107,
            );
        }

        if (side) {
            for (const u of [-1, 1]) {
                buildCondenser(builder, u * 0.916, 3.593, 0.133);
            }
        }
    });

    builder.pose(0.03, 0, 1.473, 0, () =>
        buildHippedRoof(builder, building.w, 13.638, h + 0.519, {
            hip: 4.232,
            lift: 1.318,
            flues: 5,
            tint: 0x71_69_66,
        }),
    );

    for (const [x, w] of [
        [-26.709, 13.516],
        [27.853, 11.186],
    ]) {
        builder.pose(x, 0, -6.733, 0, () =>
            buildHippedRoof(builder, w, 3.294, h + 0.447, {
                hip: 2.022,
                lift: 0.617,
                flues: 0,
                guards: false,
                tint: 0x71_69_66,
            }),
        );
    }
};

export const buildTsiolkovskogo14 = (builder, building) => {
    const base = 0.658,
        h = 3.085,
        top = base + h * 5;

    const sign = buildStoreStrips(builder, 'tsio-corner', ['ozon']);

    buildArcadeShell(builder, plan2425, top + 0.443, 0xd4_b6_93, (i, w) => {
        const front = i === 5;
        const end = i === 4;
        const back = i === 1;
        let n;

        if (front) {
            n = 17;
        } else {
            n = end ? 10 : Math.max(1, Math.round(w / 3.376));
        }

        const color = i === 7 || i === 2 ? 0xd5_be_9e : 0xd9_bd_9c;

        const panels = {
            w,
            n,
            h,
            width: w > 2.65 ? 1.412 : 0,
            height: 1.743,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.classical,
            seed: building.seed + i * 0.187,
            z: 0.079,
        };

        buildPlinth(builder, w, 0.098, base + 0.061, -1.69, ferric);
        buildGuletskayaEaves(builder, w, top, linen);

        let selectedColor;

        if (end) {
            selectedColor = 0x9d_d8_ba;
        } else {
            selectedColor = i === 6 ? 0xe6_c8_7c : color;
        }

        buildElevation(builder, {
            ...panels,
            base,
            rows: 1,
            color: selectedColor,
        });

        buildElevation(builder, {...panels, base: base + h, rows: 4, color});

        let slots;

        if (front) {
            slots = [1, 2, 6, 9, 12, 15];
        } else if (back) {
            slots = [1, 5, 7];
        } else if (end) {
            slots = [1, 4, 7];
        } else {
            slots = w > 12 ? [1, n - 2] : [];
        }

        for (const k of slots) {
            const x = w * ((k + 0.5) / n - 0.5);

            for (let j = 2; j < 5; j++) {
                const variant = (17 * k + 8 * j + i) % 15;

                builder.pose(x, base + h * j, 0.155, 0, () => {
                    let balconyType;

                    if (variant < 6) {
                        balconyType = 0;
                    } else {
                        balconyType = variant < 9 ? 2 : 1;
                    }

                    return buildLowRiseBalcony(
                        builder,
                        2.712,
                        h,
                        balconyType,
                        variant * 0.065,
                        true,
                    );
                });
            }
        }

        if (front) {
            const x = 25.969;
            builder.box(builder.matte, 0x78_bb_a9, x, 2.142, 0.129, 6.754, 3.299, 0.173);

            buildShopBay(builder, x, 0.263, 4.779, 0.379, 2.502, {
                n: 4,
                door: 2,
                transom: 2.034,
                sill: 0,
                frame: cream,
            });

            sign(0, x, 3.416, 0.344, 5.377, 0.744);
            builder.box(builder.metal, 0x58_58_56, x, 2.988, 0.917, 3.227, 0.091, 1.327);

            for (let k = 0; k < 3; k++) {
                builder.box(
                    builder.concrete,
                    alloy,
                    x,
                    0.312 - 0.157 * k,
                    0.946 + 0.153 * k,
                    3.127,
                    0.151,
                    1.473 + 0.327 * k,
                );
            }

            addAddressPlate(builder, 'Карла Маркса', '16/14', 22.048, 4.156, 0.267);
        }

        if (end) {
            addAddressPlate(builder, 'Циолковского', '14', -15.241, 4.25, 0.211);
        }

        if (back || i === 2) {
            for (const x of back ? [-9.385, 8.314] : [1.32]) {
                builder.box(builder.matte, cream, x, 1.651, 0.144, 2.282, 3.232, 0.177);
                builder.box(builder.metal, 0x68_4d_41, x, 1.378, 0.293, 1.596, 2.448, 0.187);
                builder.box(builder.metal, zinc, x, 2.984, 0.93, 2.884, 0.147, 1.824);
                builder.box(builder.concrete, 0xa2_95_8c, x, 0.018, 0.676, 2.163, 0.321, 1.303);
            }
        }

        if (w > 12) {
            for (const s of sides) {
                buildRainPipe(builder, s * (w * 0.5 - 0.295), top + 0.421, 0.195);
            }
        }
    });

    for (const [x, z, a, w, d] of [
        [0, 11.898, 0, 59.345, 12.795],
        [23.177, -6.347, PI * 0.5, 23.789, 12.951],
        [-21.812, 3.55, 0, 15.662, 3.914],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildHippedRoof(builder, w, d, top + 0.568, {
                hip: 3.734,
                lift: d > 6 ? 1.13 : 0.554,
                flues: w > 28 ? 5 : 1,
                tint: 0x75_69_60,
            }),
        );
    }
};

export const buildTsiolkovskogo14A = (builder, building) => {
    const h = 2.885;
    const y = 0.827;
    const top = y + 10 * h;
    const {matte, metal, box} = builder;

    buildArcadeShell(builder, plan2424, top + 0.621, 0xd7_bf_99, (i, w) => {
        const broad = i === 3 || i === 5,
            front = i === 3;

        buildPlinth(builder, w, 0.127, y, -1.652, 0x8c_81_73);
        const n = broad ? 5 : 3;
        const edge = front ? [0, 1, 2, 3] : [1, 2, 3];

        if (w < 3.31) {
            box(matte, 0xb8_9c_76, 0, top * 0.509, 0.047, w, top - 0.164, 0.148);
        } else if (broad) {
            const unit = w / n;

            for (let j = 0; j < n; j++) {
                const x = unit * (j - 2);
                const tint = j === 2 ? 0xe7_d2_ab : 0xe5_cc_9e;

                buildElevation(builder, {
                    w: unit + 0.019,
                    n: 2,
                    z: 0.074,
                    x,
                    h,
                    base: y,
                    rows: 10,
                    width: 1.84,
                    height: 1.586,
                    tile: wallFinish.whiteBrick,
                    color: tint,
                    seed: building.seed + j * 0.287,
                    course: x - unit * 0.5,
                });

                if (!edge.includes(j)) {
                    continue;
                }

                const d = j === 0 || j === 3 ? 0.276 : 0.487;
                const c = unit * 0.5 - 0.146;

                buildGlassRibbon(
                    builder,
                    [
                        [x - c, 0.114],
                        [x - c + 0.087, d],
                        [x + c - 0.086, d],
                        [x + c, 0.115],
                    ],
                    y + 0.664,
                    top - 0.506,
                    {
                        n: 5,
                        rows: 10,
                        h,
                        unit: 4,
                        home: true,
                        tint: pale,
                        recess: 0.682,
                        seed: 0.736 + j * 0.078,
                    },
                );

                for (let l = 0; l <= 10; l++) {
                    const base = y + l * h;
                    box(matte, tint, x, base + 0.117, d - 0.106, unit, 0.989, d + 0.127);

                    box(
                        metal,
                        l ? 0xb7_ae_9b : alloy,
                        x,
                        base + 0.608,
                        d + 0.008,
                        unit,
                        0.049,
                        0.156,
                    );

                    if (l > 0 && l < 10 && ((j + 3 * l) % 5 === 0 || (j === 0 && l === 3))) {
                        const x1 = x - c * 0.389;
                        box(matte, 0xf3_ec_d1, x1, base + 1.528, d + 0.071, c, 0.996, 0.092);
                        buildCondenser(builder, x1, base + 0.881, d + 0.147, 1, 0.822);
                    }
                }

                for (const s of sides) {
                    box(matte, tint, x + s * c, y + 5 * h, 0.186, 0.235, 10 * h + 0.114, d + 0.152);

                    if (front) {
                        buildTsiolkovskogoWindowGrilles(
                            builder,
                            x + s * 1.126,
                            y + 1.594,
                            2.089,
                            1.81,
                            d + 0.093,
                        );
                    }
                }
            }

            if (front) {
                addAddressPlate(builder, 'Циолковского', '14А', 8.186, 3.286, 0.555);
                const x = 10.724;
                box(matte, 0xc0_ad_8e, x, 2.042, 0.372, 3.731, 3.648, 0.646);
                box(metal, 0x4c_49_46, x, 1.631, 0.722, 1.619, 2.487, 0.195);
                box(metal, 0x6a_64_5d, x, 3.18, 1.202, 3.455, 0.112, 2.566);
                box(builder.concrete, alloy, x, 0.12, 1.263, 3.036, 0.582, 1.823);
            }
        } else {
            buildElevation(builder, {
                w,
                n,
                z: 0.133,
                h,
                base: y,
                rows: 10,
                width: 1.688,
                height: 1.527,
                tile: wallFinish.whiteBrick,
                color: 0xdf_c9_a0,
                seed: 0.313 + i * 0.139,
            });

            for (let k = 0; k < 5; k++) {
                buildCondenser(builder, -1.516, y + (1 + k * 2) * h, 0.223);
            }
        }

        box(matte, linen, 0, top + 0.357, 0.031, w + 0.244, 0.617, 0.436);
        box(metal, zinc, 0, top + 0.675, 0.091, w + 0.557, 0.091, 0.618);
    });

    box(matte, 0xd4_be_9e, -1.871, top + 1.537, -0.491, 7.672, 2.274, 5.093);
    box(metal, 0x74_70_6c, -1.871, top + 2.722, -0.491, 7.959, 0.163, 5.431);

    for (const s of sides) {
        box(matte, 0xb5_9c_77, s * 8.784, top + 0.93, 0.181, 2.449, 0.743, 1.669);
        box(metal, zinc, s * 8.784, top + 1.325, 0.181, 2.565, 0.12, 1.847);
    }
};
