import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay, buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    birdGlass,
    buildChainLetters,
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildRoofLedge, buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildMenuStand, pointPatio, pointSign} from '../../../../city/shops/fast-food.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x32_38_37;
const stone = 0xaf_af_a7;
const ash = 0xc4_c2_b9;
const pale = 0xe6_e5_de;
const white = 0xf5_f2_ea;
const yellow = 0xff_d4_20;

const lights = [
    ['Брат Михей', '2f3233', 'efeadd', 'ШАУРМА  •  ВЫПЕЧКА'],
    ['НИЗКИЕ ЦЕНЫ', 'ffce00', '131a14'],
    ['24', '18392b', 'ffffff'],
    ['ОПЛАТА', '173d2d', 'efefef'],
    ['ВЫДАЧА', '173d2d', 'ffffff'],
    ['АВТО', '19392f', 'f5f1ee'],
    ['АРЕНДА', 'db592d', 'ffffff'],
    ['СКАЗКА', '2c759e', 'ffffff'],
];

// ten curtain-wall bays on the long side, four across the end facing the highway
export const buildSkazkaOffices = (builder, building) => {
    const {w} = building;
    const d = building.l;
    const base = 4.624;
    const rise = 3.38;
    const n = 9;
    const high = base + rise * n;
    const {pose, box, metal} = builder;
    buildRoofLedge(builder, -w * 0.5, w * 0.5, -d * 0.5, d * 0.5, high, 1.66, stone, false);
    box(builder.concrete, stone, 0, base * 0.5 - 0.3, 0, w - 0.06, base + 0.636, d - 0.06);

    for (const s of [-1, 1]) {
        for (const long of [false, true]) {
            const len = long ? w : d;
            const count = long ? 10 : 4;
            const span = len - 0.828;
            const step = span / count;
            let a;

            if (long) {
                a = s === 1 ? 0 : PI;
            } else {
                a = -half * s;
            }

            pose(long ? 0 : s * w * 0.5, 0, long ? d * 0.5 * s : 0, a, () => {
                buildElevation(builder, {
                    w: len,
                    base,
                    h: rise,
                    n: count,
                    rows: n,
                    width: step - 0.651,
                    height: 1.824,
                    color: 0xd9_d8_cd,
                    tile: wallFinish.concrete,
                    kind: wallStyle.precast,
                    seed: long ? 0.654 : 0.272,
                });

                for (let i = 0; i <= count; i++) {
                    const x = ((i - count * 0.5) * len) / count;
                    box(metal, 0x84_89_87, x, high * 0.5 + 2.252, 0, 0.393, high - 1.841, 0.327);

                    box(
                        builder.matte,
                        ash,
                        x - 0.034,
                        high * 0.5 + 2.272,
                        0.142,
                        0.331,
                        high - 1.817,
                        0.181,
                    );
                }

                for (const y of [high + 0.19, high + 1.46]) {
                    box(metal, 0x56_59_56, 0, y, 0.106, len, 0.148, 0.352);
                }

                builder.level(477);

                for (let i = 0; i <= count; i++) {
                    const x = ((i - count * 0.5) * len) / count;

                    for (let j = 0; j <= n; j++) {
                        box(metal, iron, x, base + j * rise, 0.234, 0.339, 0.038, 0.023);
                    }

                    if (i === count) {
                        continue;
                    }

                    const t = x + (len / count) * 0.5;

                    if (long) {
                        for (let j = 0; j < 9; j++) {
                            if ((i * 33 + j * 17 + 2 * s) % 7 !== 0) {
                                continue;
                            }

                            buildAirConditioner(builder, t + 0.23, base + rise * j + 0.256, 0.061);
                        }
                    }
                }

                builder.level();

                if (s === 1 && long) {
                    pointSign(builder, -7.739, high + 0.845, 0.29, 14.479);
                }

                if (s === -1 && !long) {
                    buildStoreStrips(builder, 'skazka-office', lights)(
                        6,
                        0,
                        base + rise + 0.267,
                        0.319,
                        4.712,
                        0.815,
                    );
                }
            });
        }
    }

    for (const s of [-1, 1]) {
        buildRoofLedge(
            builder,
            -6.02 + s * 4.652,
            1.133 + s * 4.652,
            -3.562,
            3.456,
            high + 1.708,
            1.146,
            0x8c_93_93,
            false,
        );

        for (const t of [-1, 1]) {
            const x = s * 15.996,
                z = t * 6.893;

            builder.drum(metal, stone, x, high + 2.449, z, 0.083, 2.77, 0.062, 7);

            for (const a of [-0.54, 1.584, 3.619]) {
                pose(x, high + 2.843, z, a, () => {
                    box(metal, iron, 0, 0, 0.232, 0.057, 0.953, 0.471);
                    box(builder.matte, pale, 0, 0, 0.473, 0.226, 1.352, 0.173);
                });
            }
        }
    }
};

const wood = (builder, w, top = 3.196) => {
    const {box, metal} = builder;
    box(builder.matte, 0x99_51_2f, 0, top * 0.5 - 0.121, 0.057, w + 0.021, top + 0.245, 0.109);
    builder.level(229);

    for (let i = 0; i < 18; i++) {
        box(metal, i % 5 ? 0x5b_35_24 : 0x79_44_30, 0, i * 0.177 + 0.103, 0.115, w, 0.017, 0.023);
    }

    builder.level();
};

const ribbon = (builder, w, lo = 3.097) => {
    buildCladding(builder, 0, 0.149, w + 0.353, lo, 4.749, 0x25_3c_36, 1.573, 2, 0x19_2a_26);
    builder.box(builder.metal, 0x33_37_35, 0, 4.798, 0.068, w + 0.391, 0.112, 0.581);
    builder.box(builder.metal, iron, 0, lo, 0.195, w + 0.396, 0.134, 0.558);
};

const skazkaFront = (builder, w, sign) => {
    const {box, metal} = builder;
    wood(builder, w);
    ribbon(builder, w);

    birdGlass(builder, -9.691, 0.133, 13.284, -0.159, 3.262, {
        n: 12,
        door: 8,
        count: 2,
        frame: iron,
    });

    buildChainLetters(builder, 'chizh', -12.945, 3.916, 0.363, 4.293, 1.143, '#ffce17');

    buildChannelLetters(
        builder,
        'ПРОДУКТЫ',
        -8.822,
        3.91,
        0.356,
        3.213,
        0.441,
        yellow,
        iron,
        0.114,
    );

    sign(1, -5.736, 3.934, 0.323, 2.104, 0.626);

    for (const x of [-14.951, -11.034, -7.294, -4.235]) {
        builder.panel(builder.letters('ЧИЖИК'), iron, x, 0.764, 0.235, 0.89, 0.217);
    }

    buildShopBay(builder, 0.214, 0.142, 6.115, -0.08, 3.096, {
        n: 5,
        door: 3,
        id: 13,
        frame: iron,
        sill: 0.162,
    });

    buildShopBay(builder, 5.08, 0.146, 3.462, -0.053, 3.092, {
        n: 3,
        door: 0,
        id: 8,
        frame: iron,
        sill: 0.099,
        leaves: 2,
    });

    sign(0, -1.167, 2.752, 0.266, 3.494, 0.471);
    buildShowcase(builder, 11, -0.941, 1.298, 0.263, 1.124, 1.513);

    for (const [text, x, width] of [
        ['Кафе', -1.708, 2.303],
        ['Табак', 1.398, 2.52],
        ['БЦ Сказка', 4.955, 3.637],
    ]) {
        buildChannelLetters(builder, text, x, 4.022, 0.318, width, 0.543, white, iron, 0.102);
    }

    box(metal, iron, 1.99, 3.208, 0.761, 10.156, 0.22, 1.61);
    buildEntryLights(builder, 1.987, 3.031, 1.207, 9.862, 5);

    for (const x of [-2.967, 3.326, 6.944]) {
        box(metal, iron, x, 1.426, 1.317, 0.122, 3.552, 0.134);
    }

    pointSign(builder, 11.741, 3.914, 0.357, 8.52);

    buildShopBay(builder, 11.737, 0.124, 9.247, -0.033, 3.172, {
        n: 8,
        door: 0,
        leaves: 2,
        id: 19,
        frame: iron,
        sill: 0.106,
    });

    for (const [i, x] of [
        [8, 10.185],
        [10, 12.482],
        [14, 15.955],
    ]) {
        buildShowcase(builder, i, x, 1.239, 0.261, 1.026, 1.542);
    }

    sign(2, 7.608, 2.784, 0.314, 0.56, 0.451);
    pointPatio(builder, 13.716, 3.015, 0.043, 2);
};

// the drive-through changes level only slightly between the two service hatches
const serviceWall = (builder, w, sign) => {
    const {box, metal} = builder;
    wood(builder, w, 3.407);
    ribbon(builder, w, 3.269);
    pointSign(builder, -4.97, 4.031, 0.368, 8.398);

    for (const [x, kind] of [
        [-8.042, 3],
        [0.857, 4],
    ]) {
        const y = builder.ground(x, 0);

        buildShopBay(builder, x, 0.145, 2.053, y + 1.013, 1.374, {
            n: 2,
            id: 19,
            sill: 0.114,
            frame: iron,
        });

        sign(kind, x, y + 2.764, 0.217, 1.764, 0.443);
        box(metal, 0x27_2d_2c, x, y + 1.116, 0.346, 2.264, 0.142, 0.573);
        box(metal, iron, x, y + 3.031, 0.483, 2.732, 0.16, 1.197);
        buildEntryLights(builder, x, y + 2.927, 0.882, 2.421, 2);
    }

    for (const x of [6.82, 10.451]) {
        buildCargoDoor(builder, x, 0.114, 1.109, 0.239, 2.411, iron, false);
    }
};

export const buildSkazkaStores = builder => {
    const {box, metal, matte} = builder;
    const sign = buildStoreStrips(builder, 'skazka-office', lights);

    const rim = [
        [27.77, 18.12],
        [19.98, 18.17],
        [19.98, 16.3],
        [17.85, 16.3],
        [17.82, 21.01],
        [-12.76, 20.49],
        [-12.76, 17.49],
        [-27.77, 17.26],
        [-27.73, -16.2],
        [-15.1, -16.13],
        [-15.02, -18.14],
        [-4.2, -18.17],
        [-4.17, -15.97],
        [27.61, -15.43],
    ];

    buildArcadeShell(builder, rim, 4.711, stone, (i, w, y) => {
        if (i === 7) {
            return skazkaFront(builder, w, sign);
        }

        if (i === 4) {
            return serviceWall(builder, w, sign);
        }

        if (i < 7 || i === 8) {
            if (i === 6) {
                wood(builder, w);

                buildShopBay(builder, -2.658, 0.129, 8.386, y + 0.113, 2.969, {
                    n: 7,
                    frame: iron,
                    id: 19,
                });

                sign(5, -0.59, 2.747, 0.244, 2.119, 0.454);
                pointSign(builder, -1.557, 3.97, 0.329, 8.773);
            } else if (i === 8) {
                birdGlass(builder, 2.381, 0.132, 7.127, y + 0.074, 3.094, {
                    n: 6,
                    door: -1,
                    frame: iron,
                });

                buildChainLetters(builder, 'chizh', 1.208, 3.94, 0.322, 5.831, 1.221, '#ffce17');
            } else {
                wood(builder, w);
            }

            ribbon(builder, w);
            return;
        }

        if (i === 13) {
            buildCladding(builder, 0, 0.061, w, y + 0.263, 4.677, 0x9c_a3_a4, 1.051, 1.25);

            for (const x of [-11.234, -5.189, 6.845]) {
                buildCargoDoor(builder, x, 0.135, 3.802, y + 0.124);
            }

            sign(7, -0.627, 3.587, 0.168, 4.027, 0.763);
        } else if (w > 6) {
            buildCladding(builder, 0, 0.029, w, y + 0.193, 4.626, ash, 1.057, 0.875);

            for (const x of [-w * 0.274, 0.234 * w]) {
                if (i === 10 || x > 0) {
                    buildCargoDoor(builder, x, 0.105, 2.147, y + 0.141, 2.555, 0x53_63_69, false);
                } else {
                    buildShopBay(builder, x, 0.093, 4.562, y + 1.254, 1.576, {n: 4, frame: pale});
                }
            }
        }
    });

    // insulated ducts above the loading side
    for (const [x, z, n] of [
        [3, 13.823, 5],
        [-19.557, 2.648, 3],
        [21.953, -7.111, 3],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + 2.157 * i;
            box(metal, 0x83_89_88, u, 5.192, z, 1.869, 0.906, 1.531);
            builder.drum(metal, iron, u, 5.703, z, 0.568, 0.16, 0.532, 11);
            builder.level(238);

            for (let j = 0; j < 7; j++) {
                box(metal, stone, u, 5.791, z + 0.136 * (j - 3), 1.031, 0.018, 0.041);
            }

            builder.level();
        }

        box(metal, 0x91_94_94, x + 1.066 * (n - 1), 5.008, z - 1.026, n * 2.045, 0.499, 0.553);
    }

    for (const [x, y, z] of [
        [-23.729, 4.703, 5.579],
        [13.318, 4.703, 11.35],
    ]) {
        box(matte, 0x71_77_77, x, y + 0.657, z, 3.486, 1.377, 2.814);
        box(metal, stone, x, y + 1.392, z, 3.683, 0.133, 2.984);
    }

    const screen = builder.ground(-15.114, 19.483);
    buildMenuStand(builder, -15.114, screen, 19.483, 1.033);

    const poles = [
        [-16.835, 19.837],
        [-14.41, 21.003],
        [-12.486, 21.046],
        [-24.031, 18.693],
        [-26.337, 18.61],
    ];

    for (let i = 0; i < 11; i++) {
        poles.push([-30.746, -16.443 + i * 2.383]);
    }

    buildStreetPoles(builder, poles, 0.82, true);
    builder.obstacle(-30.721, 14.261, 4.264, 8.617, 0.841);
};
