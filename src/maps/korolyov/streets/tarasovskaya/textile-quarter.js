import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerCurtainWall,
    buildRoofLedge,
    buildFireBalconies,
} from '../../../../city/architecture/tower-cladding.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math;
const half = PI * 0.5;
const iron = 0x32_38_3e;
const steel = 0x93_9d_a2;
const white = 0xf1_f1_ed;
const tin = 0xd6_d9_db;
const blue = 0x37_7c_a2;
const navy = 0x2d_64_88;
const cyan = 0x54_94_b4;
const offWhite = 0xe6_e9_e7;
const red = 0xc8_21_23;

const home = (builder, building, s, end) => {
    const w = end ? building.l : building.w;
    const lo = 5.614;
    const h = 2.945;
    const n = 24;
    const high = n * h + lo;

    const grid = end ? 3 : 12,
        step = w / grid;

    const {box, metal} = builder;

    for (let i = 0; i < grid; i++) {
        const x = (i + 0.5 - grid * 0.5) * step;
        const seed = building.seed + i * 0.143 + s * 0.331;

        if (!end && s < 0 && (i === 1 || i === 10)) {
            buildFireBalconies(builder, x, 0, step, 1.459, lo, h, n, 0xa6_9b_85, 0xd7_b9_8f, seed);
            continue;
        }

        const fully = end ? i === 0 : i === 2 || i === 9 || i === 4 || i === 7;
        const light = i === 5 || i === 6 || i === 10 || i === 1;
        let colour;

        if (light) {
            colour = offWhite;
        } else {
            colour = i % 2 ? cyan : blue;
        }

        let part;

        if (fully) {
            part = 0.961;
        } else {
            part = i % 2 ? 0.498 : 0;
        }

        const width = step * part;
        const offset = i < grid * 0.5 ? 1 : -1;
        const tint = i === 4 || i === 7 ? white : cyan;
        const x1 = x + (step - width) * 0.5 * offset;

        buildElevation(builder, {
            w: step,
            x,
            base: lo,
            h,
            rows: n,
            n: 2,
            width: 1.858,
            height: 1.562,
            tile: wallFinish.painted,
            kind: wallStyle.flat,
            color: colour,
            seed,
        });

        if (part > 0) {
            buildTowerCurtainWall(builder, x1, 1.033, width, 1.048, lo, h, n, {
                n: fully ? 7 : 4,
                cut: fully ? 0.394 : 0.244,
                rail: tin,
                unit: 3,
                seed,
                tones: [
                    [4, tint],
                    [9, white],
                    [17, tint],
                    [22, white],
                    [24, blue],
                ],
            });
        }

        if (!fully) {
            for (let j = 0; j < 20; j += 5) {
                const y = lo + h * (j + 0.548 + (i % 3) * 0.527);
                buildAirConditioner(builder, x - 1.719 * offset, y, 0.09);
            }
        }

        if (i === 2 || i === 9 || (end && i === 0)) {
            box(metal, white, x, high - 0.337, 1.041, step + 0.231, 0.703, 1.403);
            box(metal, navy, x, high - 0.379, 1.817, step + 0.221, 0.214, 0.139);
        }
    }
};

const tarasovaFront = (builder, w, sign) => {
    const {box, metal} = builder;

    const cells = [
        [-41.599, -32.761, 5, 1, 1],
        [-32.741, -17.825, 10, 3, 16],
        [-17.77, -4.191, 9, -1, 16],
        [-4.143, 16.948, 14, -1, 25],
        [16.975, 26.243, 7, 3, 24],
        [26.314, 32.175, 4, 0, 7],
        [32.206, 41.589, 6, 1, 13],
    ];

    buildCladding(builder, 0, 0.035, w, 0.042, 5.56, tin, 1.638, 1.146);

    for (const [l, r, n, door, id] of cells) {
        const x = (l + r) * 0.5,
            y = builder.ground(x, 0.109) + 0.092;

        box(metal, navy, x, y - 0.247, 0.113, r - l, 0.874, 0.134);

        buildShopBay(builder, x, 0.19, r - l, y, 3.988 - y, {
            n,
            door,
            id,
            frame: white,
            sill: 0.384,
            leaves: id === 16 || id === 24 ? 2 : 1,
            transom: 2.182,
        });

        if (door !== -1) {
            const u = l + ((door + (id === 16 || id === 24 ? 1 : 0.5)) * (r - l)) / n;

            buildStoop(
                builder,
                u,
                0.272,
                id === 7 || id === 13 ? 2.151 : 3.376,
                y,
                1,
                0.138,
                0.716,
            );

            buildEntryLights(builder, u, 3.874, 0.479, 1.974, 2);
        }
    }

    box(metal, white, 0, 4.421, 0.36, w, 1.044, 0.735);
    box(metal, steel, 0, 4.902, 0.507, w, 0.116, 0.577);
    box(metal, navy, 0, 5.332, 0.189, w, 0.314, 0.298);
    buildChainLetters(builder, 'ozon', -37.332, 4.35, 0.796, 4.536, 1.169, '#f8e4f2');

    for (const [x, tarasovaFrontWidth] of [
        [-27.678, 9.816],
        [-12.239, 8.767],
    ]) {
        box(metal, red, x, 4.355, 0.763, tarasovaFrontWidth, 0.158, 0.062);
    }

    buildChannelLetters(
        builder,
        'МАГНИТ',
        -19.771,
        4.391,
        0.746,
        5.417,
        0.541,
        red,
        0x85_24_21,
        0.116,
    );

    sign(0, -24.735, 2.426, 0.292, 0.946, 0.836);

    for (const x of [-14.45, -13.21, -11.94]) {
        buildAirConditioner(builder, x, 4.367, 0.823);
    }

    buildChainLetters(builder, 'berries', 21.537, 4.319, 0.793, 6.943, 1.139, '#9b2861');

    buildChannelLetters(
        builder,
        'ГЕМОТЕСТ',
        29.096,
        4.392,
        0.768,
        5.19,
        0.565,
        0x17_85_4d,
        0x1d_48_32,
        0.1,
    );

    sign(1, 36.69, 4.362, 0.81, 9.056, 1.008);

    for (const x of [36.972, 38.513, 40.122]) {
        buildShowcase(builder, 15, x, 1.791, 0.342, 1.183, 1.73);
    }

    for (const x of [-11.9, 19.982]) {
        buildShopRails(
            builder,
            x - 2.612,
            x + 2.737,
            builder.ground(x, 1.036),
            builder.ground(x, 1.036),
            1.136,
            white,
            6,
        );
    }
};

const tarasovaBack = (builder, w) => {
    const {box, metal} = builder;
    const foot = -0.136;
    box(metal, navy, 0, -0.076, 0.042, w, 1.031, 0.163);

    buildShopBay(builder, 0, 0.114, w - 0.132, foot, 5.158, {
        n: 54,
        frame: white,
        id: 25,
        door: 21,
        leaves: 2,
        transom: 2.203,
        sill: 0.377,
        tint: 0xb3_c6_c6,
    });

    box(metal, 0xd2_d5_d6, 0, 5.546, 0.773, w + 0.333, 1.211, 1.769);
    box(metal, blue, 0, 6.13, 0.934, w + 0.333, 0.173, 1.863);
    const x = (-w * 5) / 54;
    buildChainLetters(builder, 'fix', x, 5.59, 1.749, 6.958, 1.371);
    box(metal, 0x29_9e_3e, x - 1.92, 0.938, 0.387, 0.735, 1.814, 0.364);
    buildEntryLights(builder, x, 4.912, 1.48, 5.628, 3);
    const dy = foot - builder.ground(x, 1);
    buildStoop(builder, x, 0.191, 4.952, foot, Math.max(1, Math.ceil(dy / 0.165)), 0.141, 1.026);

    for (const u of [-25.52, 25.423]) {
        const y = builder.ground(u, 0.5) + 0.277;

        buildShopBay(builder, u, 0.224, 3.593, y, 3.824, {
            n: 3,
            door: 1,
            frame: tin,
            id: 6,
            sill: 0.146,
        });

        buildStoop(builder, u, 0.338, 3.708, y, 2);
        box(metal, blue, u, 3.211, 0.937, 4.012, 0.29, 1.789);
        buildEntryLights(builder, u, 3.028, 1.456, 3.36, 2);
    }

    builder.level(267);

    for (let j = 0; j <= 60; j++) {
        box(metal, iron, (j / 60 - 0.5) * w, 6.583, 1.563, 0.037, 0.951, 0.047);
    }

    box(metal, iron, 0, 7.035, 1.563, w, 0.053, 0.064);
    builder.level();
};

export const buildTarasovskaya25 = (builder, building) => {
    const {box} = builder,
        {w, l} = building,
        sign = buildStoreStrips(builder, 'textile-tower', [
            ['М', 'c21828', 'ffffff', 'у дома'],
            ['Городская База Цветов  24', 'cc251a', 'fff4d9'],
        ]);

    buildArcadeShell(builder, rectangle(w, l), 5.583, tin, (i, span, y) => {
        if (i === 0) {
            tarasovaFront(builder, span, sign);
        } else if (i === 2) {
            tarasovaBack(builder, span);
        } else {
            buildShopBay(builder, 0, 0.073, span - 0.172, y + 0.323, 4.153, {
                n: 15,
                frame: white,
                id: 25,
            });

            box(builder.metal, white, 0, 4.857, 0.353, span, 0.782, 0.78);
            box(builder.metal, navy, 0, y + 0.031, 0.098, span, 1.103, 0.174);
        }

        home(builder, building, i < 2 ? 1 : -1, i % 2);
    });

    buildRoofLedge(builder, -w * 0.5, w * 0.5, -l * 0.5, l * 0.5, 76.291, 0.667, white);

    for (const x of [-26, 0, 26]) {
        buildRoofLedge(builder, x - 6.519, x + 6.519, -6.979, 7.372, 77.095, 2.488, blue);
    }
};

// the porch projects from the two-storey clinic towards Molodyozhnaya
export const buildTarasovskayaClinic = (builder, building) => {
    const {w} = building,
        d = building.l,
        top = 10.045;

    const {box, metal} = builder;
    buildRoofLedge(builder, -w * 0.5, w * 0.5, -d * 0.5, d * 0.5, top, 0.171, 0x64_6e_8f, false);

    for (const s of [-1, 1]) {
        for (const end of [false, true]) {
            const len = end ? d : w;

            let rotation;

            if (end) {
                rotation = -s * half;
            } else {
                rotation = s > 0 ? 0 : PI;
            }

            builder.pose(end ? s * w * 0.5 : 0, 0, end ? 0 : s * d * 0.5, rotation, () => {
                box(builder.matte, iron, 0, -0.183, 0, len, 2.658, 0.175);

                buildCladding(builder, 0, 0.027, len, 1.088, top, 0xe2_e4_e6, 1.153, 1.071, steel);

                const n = end ? 3 : 8;

                for (let j = 0; j < n; j++) {
                    const x = ((j - (n - 1) * 0.5) * len) / n;

                    if (!end && s < 0 && Math.abs(x) < 4.03) {
                        continue;
                    }

                    box(builder.matte, 0x9a_92_87, x, 5.057, 0.126, 2.101, 7.752, 0.082);

                    for (const y of [1.731, 5.95]) {
                        box(metal, white, x, y + 1.079, 0.176, 2.071, 2.292, 0.063);

                        buildShopBay(builder, x, 0.231, 1.913, y, 2.082, {
                            frame: white,
                            sill: 0.075,
                            n: 3,
                            id: 6,
                            tint: 0xbd_cb_d4,
                        });
                    }
                }

                box(metal, white, 0, 1.059, 0.063, len + 0.19, 0.128, 0.249);
            });
        }
    }

    builder.pose(0, 0, -d * 0.5, PI, () => {
        box(builder.matte, tin, 0, 5.615, 0.73, 8.084, 11.297, 1.924);

        buildShopBay(builder, 0, 1.749, 6.712, 1.114, 7.928, {
            n: 5,
            door: 1,
            leaves: 2,
            frame: steel,
            id: 7,
            sill: 0.148,
            transom: 2.437,
        });

        for (const x of [-3.587, 3.588]) {
            box(builder.matte, white, x, 5.951, 2.143, 1.024, 10.493, 1.086);
        }

        box(metal, white, 0, 10.195, 2.178, 8.159, 2.153, 1.146);
        box(metal, 0x78_77_77, 0, 11.358, 1.387, 8.299, 0.187, 3.113);

        for (const x of [-3.793, 3.793]) {
            box(builder.matte, 0xb7_b5_b5, x, 2.572, 5.942, 0.941, 4.848, 0.998);
        }

        buildStoop(builder, 0, 1.648, 8.188, 1.086, 7, 0.16, 4.788);
        box(builder.matte, 0xd7_d8_d8, 0, 5.502, 4.121, 8.874, 1.806, 5.086);
        buildCladding(builder, 0, 6.719, 9.034, 4.507, 6.463, white, 1.048, 1.05);

        for (const y of [4.57, 6.476]) {
            box(metal, tin, 0, y, 4.117, 9.117, 0.118, 5.41);
        }

        buildChannelLetters(
            builder,
            'НАША',
            -0.918,
            5.892,
            6.823,
            2.125,
            0.462,
            0x1e_4b_98,
            steel,
            0.109,
        );

        buildChannelLetters(
            builder,
            'ПОЛИКЛИНИКА',
            0.896,
            5.296,
            6.823,
            5.732,
            0.484,
            0x20_43_94,
            steel,
            0.109,
        );

        for (const s of [-1, 1]) {
            builder.orb(
                builder.lamp,
                builder.light(red),
                -2.806 + 0.183 * s,
                5.636 + 0.176 * s,
                6.867,
                0.286,
                0.41,
                0.154,
                11,
            );
        }

        buildEntryLights(builder, 0, 4.392, 4.642, 7.025, 4);
    });

    // open steel stair on the end wall
    builder.pose(-15.783, 0, 0, half, () => {
        const innerTin = 0xd6_d2_c8;

        for (const x of [-2.386, 2.386]) {
            for (const z of [0.138, 2.01]) {
                box(metal, innerTin, x, 4.501, z, 0.127, 10.421, 0.149);
            }

            for (const y of [1.185, 3.427, 5.709, 8.033, 9.694]) {
                box(metal, innerTin, x, y, 1.065, 0.124, 0.116, 2.061);
            }
        }

        for (const y of [1.159, 3.433, 5.688, 7.958, 9.661]) {
            box(metal, innerTin, 0, y, 2.01, 4.867, 0.106, 0.129);
        }

        for (let i = 0; i < 4; i++) {
            const v = 0.563 + (i % 2) * 0.913;
            const dir = i % 2 ? 1 : -1;
            const y = -0.473 + i * 2.557;

            for (let j = 0; j < 14; j++) {
                box(metal, iron, (j - 6.5) * dir * 0.237, y + 0.182 * j, v, 0.243, 0.047, 0.887);
            }

            box(metal, innerTin, 1.982 * dir, y + 2.464, 1.079, 0.892, 0.093, 1.947);

            builder.rod(
                metal,
                innerTin,
                [-1.661 * dir, y + 0.884, v + 0.454],
                [1.631 * dir, y + 3.263, v + 0.454],
                0.041,
            );
        }
    });
};

export const buildTarasovskayaCottage = (builder, building) => {
    const {w, l} = building,
        large = building.id === 4452;

    const {box, metal} = builder;

    const ridge = large ? 7.065 : 5.587,
        y = 2.752;

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => {
            const mid = y + (ridge - y) * 0.681;

            const row = [
                [-w * 0.5, 0],
                [-w * 0.293, mid - y],
                [0, ridge - y],
                [w * 0.293, mid - y],
                [w * 0.5, 0],
            ];

            builder.box(builder.matte, 0x7d_76_65, 0, 0.724, 0, w, 4.237, 0.21);

            for (let j = 0; j < 20; j++) {
                const x = ((j - 9.5) * w) / 20;
                const peak = Math.max(y, ridge - (Math.abs(x) * 2 * (ridge - y)) / w);
                box(metal, 0x6a_64_5b, x, peak * 0.5, 0.123, 0.032, peak, 0.041);
            }

            for (let i = 0; i < 4; i++) {
                const [u, h] = row[i],
                    [v, t] = row[i + 1];

                const tilt = Math.atan2(t - h, v - u);
                const len = Math.hypot(v - u, t - h) + 0.115;

                builder.skin(builder.matte, 0x75_6d_62, [
                    [
                        [u, y - 0.11, 0],
                        [v, y - 0.11, 0],
                    ],
                    [
                        [u, y + h, 0],
                        [v, y + t, 0],
                    ],
                ]);

                if (s < 0) {
                    continue;
                }

                box(
                    metal,
                    large ? 0xb5_4d_57 : 0x73_53_4d,
                    (u + v) * 0.5,
                    y + (h + t) * 0.5,
                    -l * 0.5,
                    len,
                    0.133,
                    l + 1.06,
                    0,
                    0,
                    tilt,
                );
            }

            for (const x of large ? [-4.986, 0.93, 6.314] : [0.061]) {
                buildShopBay(builder, x, 0.158, 2.041, 3.072, 1.432, {
                    n: 3,
                    id: 6,
                    sill: 0.084,
                    frame: 0x72_66_58,
                });

                box(metal, 0x85_80_73, x, 3.082, 0.223, 2.168, 0.113, 0.276);
            }
        });

        box(builder.matte, 0x70_62_48, s * w * 0.5, 0.837, 0, 0.174, 4.019, l);
    }

    buildConstructionFence(
        builder,
        [
            [-w * 0.5 - 1.339, l * 0.5 + 0.769],
            [-w * 0.5 - 1.149, l * 0.5 + 4.229],
            [w * 0.5 + 1.064, l * 0.5 + 4.266],
            [w * 0.5 + 1.012, l * 0.5 + 0.77],
        ],
        {tint: large ? 0x2d_59_40 : 0x84_4b_3a, high: 2.15},
    );
};
