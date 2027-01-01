import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildArcadeShell,
    buildShopBay,
    fanlight,
} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x5d_40_31;
const white = 0xe8_e8_e4;
const black = 0x35_36_39;
const gun = 0x49_51_58;

const grey = 0x8c_91_95,
    metalGray = 0xbc_be_bd,
    scarlet = 0xe5_1e_25;

const steelRail = (builder, x, z, u, v, y, h = 0.936) => {
    const n = Math.max(1, Math.ceil(Math.hypot(u - x, v - z) / 1.624));
    builder.level(212);

    for (const a of [0.543, h]) {
        builder.rod(builder.metal, metalGray, [x, y + a, z], [u, y + a, v], 0.056, 0.058, 7);
    }

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            metalGray,
            x + ((u - x) * i) / n,
            y + h * 0.482,
            z + ((v - z) * i) / n,
            0.058,
            h,
            0.063,
        );
    }

    builder.level();
};

const smile = (builder, w) => {
    const {box, metal} = builder;
    const leaf = 0x72_bc_22;

    for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 5.552;

        buildShopBay(builder, x, 0.162, 5.396, 0.199, 2.597, {
            n: 5,
            door: i === 2 ? 2 : -1,
            leaves: 2,
            id: 23,
            frame: leaf,
            sill: 0.169,
        });

        if (i === 2) {
            continue;
        }

        for (let j = 0; j < 2; j++) {
            box(metal, leaf, x, 0.426 + j * 2.236, 0.315, 5.573, 0.356, 0.138);
        }
    }

    buildCladding(builder, 0, 0.389, w + 0.186, 2.757, 3.98, leaf, 2.327, 1.317, 0x68_a3_1f);

    buildChannelLetters(
        builder,
        'УЛЫБКА РАДУГИ',
        0,
        3.438,
        0.427,
        9.273,
        0.692,
        0xd9_13_45,
        0x83_35_3b,
        0.109,
    );

    buildChannelLetters(builder, 'КОСМЕТИКА', -9.691, 3.416, 0.434, 5.639, 0.539, white);
    buildChannelLetters(builder, 'БЫТОВАЯ ХИМИЯ', 9.751, 3.431, 0.434, 7.728, 0.527, white);
    buildStoop(builder, 0.563, 0.268, 4.528, 0.214, 2, 0.122, 1.176);

    for (const s of [-1, 1]) {
        steelRail(builder, s * 2.176 + 0.555, 0.165, s * 2.176 + 0.555, 1.341, 0.208);
    }

    buildEntryLights(builder, 0.42, 2.713, 0.398, 4.648);
    box(metal, grey, 1.821, 1.116, 0.239, 0.417, 0.609, 0.239);
};

const parkingGate = (builder, x, z) => {
    const {box, metal} = builder;
    box(builder.granite, grey, x, 0.068, z, 1.537, 0.423, 2.782);
    box(metal, 0xf5_c7_28, x, 1.045, z, 0.901, 1.89, 0.536);
    box(metal, black, x, 1.183, z + 0.245, 0.814, 1.438, 0.107);
    box(builder.lamp, builder.light(0xda_c2_74), x, 1.491, z + 0.313, 0.612, 0.388, 0.059);
    box(metal, metalGray, x, 1.103, z + 0.319, 0.471, 0.173, 0.088);
    box(metal, 0x17_21_25, x, 0.826, z + 0.319, 0.548, 0.055, 0.091);

    buildChannelLetters(
        builder,
        'ОПЛАТА',
        x,
        1.489,
        z + 0.362,
        0.573,
        0.118,
        black,
        black,
        0.012,
        1.356,
        false,
    );

    builder.pose(x + 0.328, 0.263, z - 0.784, 0, () => {
        box(metal, gun, 0, 0.559, 0, 0.476, 1.176, 0.561);
        box(metal, scarlet, 0, 1.146, 0, 0.481, 0.471, 0.562);

        for (let j = 0; j < 10; j++) {
            box(
                metal,
                j % 2 ? scarlet : white,
                0.226 + 0.048 * j,
                1.245 + j * 0.4,
                0.335,
                0.106,
                0.404,
                0.113,
                0,
                0,
                -0.12,
            );
        }

        box(builder.lamp, builder.light(0x74_fb_83, 1.081), 0, 1.423, 0, 0.326, 0.065, 0.431);
    });
};

const passingShops = (builder, w, i, type, sign) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.12, w, -0.18, 3.741, 0x92_6f_51, 3.106, 0.215, 0x42_2f_28);
    box(metal, black, 0, 3.788, 0.126, w + 0.113, 0.112, 0.297);

    if (type === 2 && i === 1) {
        buildShopBay(builder, 0, 0.173, w - 0.296, 0.232, 2.813, {
            n: 5,
            door: 2,
            frame: brown,
            sill: 0.128,
            id: 4,
        });

        sign(2, 0, 3.18, 0.228, 5.712, 0.796);
        buildStoop(builder, 0, 0.166, w, 0.211, 2, 0.137, 1.077);
        steelRail(builder, 2.817, 1.172, 0.832, 1.172, 0.249);
        return;
    }

    if (i === 1 || i === 3 || (type === 2 && i === 2)) {
        return;
    }

    const n = type === 1 ? 4 : 3;
    const dx = (w - 0.177) / n;

    for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) / n - 0.5) * (w - 0.177);
        const door = j === 0 ? 2 : 3;

        let selectedId;

        if (type === 1) {
            selectedId = i === 0 ? 8 : 11;
        } else {
            selectedId = 6;
        }

        buildShopBay(builder, x, 0.145, dx - 0.288, 0.203, 2.824, {
            n: 6,
            door,
            id: selectedId,
            frame: 0x52_39_32,
            sill: 0.231,
        });

        box(metal, brown, x, 0.316, 0.291, dx - 0.081, 0.187, 0.117);

        if (type === 1 && i === 2) {
            if (j === 0) {
                sign(0, x, 3.254, 0.266, 6.879, 0.707);
            } else if (j === 1) {
                buildChannelLetters(builder, 'ОПТИКА', x, 3.22, 0.296, 4.656, 0.577, scarlet);
            } else {
                sign(j === 2 ? 6 : 5, x, 3.234, 0.252, 5.876, 0.726);
            }
        } else if (type === 1 && i === 0) {
            sign([5, 4, 6, 0][j], x, 3.188, 0.286, 6.471, 0.796);
        } else if (j === 0) {
            buildChainLetters(builder, 'berries', x, 3.222, 0.285, 5.811, 0.793, '#f8e6f4');
        } else if (j === 1) {
            for (const s of [-2, -1, 1, 2]) {
                box(builder.matte, 0xd9_b1_3f, x + s * 1.214, 1.468, 0.319, 1.004, 2.217, 0.026);
            }
        } else {
            buildChannelLetters(builder, 'СУХОФРУКТЫ', x, 3.219, 0.298, 5.97, 0.533, white);
        }

        buildEntryLights(builder, x, 2.782, 0.453, dx - 0.421, 2);

        if (j % 2 === 0) {
            steelRail(builder, x - dx * 0.479, 1.267, x - 0.792, 1.267, 0.229);
        }
    }

    buildStoop(builder, 0, 0.066, w, 0.206, 2, 0.121, 1.316);
};

export const buildStrekalovaRetailRows = (builder, building) => {
    let type;

    if (building.id === 2519) {
        type = 0;
    } else {
        type = building.id === 14_998 ? 1 : 2;
    }

    const sign = buildStoreStrips(builder, 'frunze-rows', [
        ['ЛОМБАРД ◇ СКУПКА', '63402e', 'fff9e4'],
        ['ОПТИКА', '462f29', 'ff4659'],
        [
            'Алёнка',
            '704422',
            'ffcc6d',
            'ФИРМЕННЫЙ КОНДИТЕРСКИЙ МАГАЗИН',
            'italic 900 106px Georgia',
        ],
        ['ВОДА', '154f97', 'ffffff'],
        ['ЗООТОВАРЫ', '906247', 'fff8d5'],
        ['УПАКОВКА', '75513b', 'fff1d2'],
        ['ОЧКИ', '785438', 'f3e5b7'],
    ]);

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0x77_79_77,
        (i, w, y) => {
            if (type) {
                passingShops(builder, w, i, type, sign);
            } else if (i === 0) {
                smile(builder, w);
            } else {
                buildCladding(
                    builder,
                    0,
                    0.132,
                    w,
                    y - 0.363,
                    building.height,
                    0x99_9c_99,
                    1.766,
                    0.65,
                    0x66_69_69,
                );

                if (i === 2) {
                    for (const x of [-10.751, -6.58, 2.814, 8.011]) {
                        buildAirConditioner(builder, x, 2.941, 0.193);
                        builder.box(builder.metal, gun, x, 1.541, 0.2, 0.043, 2.913, 0.049);
                    }
                }
            }
        },
    );

    if (type === 1) {
        parkingGate(builder, 15.269, -0.109);
    }

    if (type === 0) {
        for (const z of [-2.646, 1.338, 2.346]) {
            builder.box(builder.metal, 0x34_56_3b, -14.493, 0.831, z, 0.132, 1.766, 0.126);
        }
    }
};

const passage = [
    [-19.18, -11.99],
    [-3.28, -11.94],
    [-3.29, -6.78],
    [19.19, -6.73],
    [19.17, 11.99],
    [-19.19, 11.99],
];

const gallery = builder => {
    const {box, metal} = builder;
    const y = 0.786;
    box(builder.concrete, 0xa7_a5_94, 0, 0.038, 1.113, 38.336, 1.498, 2.148);

    for (const [x, w, id] of [
        [-16.416, 4.417, 17],
        [-12.364, 3.229, 3],
        [-5.561, 9.661, 3],
        [1.961, 5.097, 9],
        [7.648, 5.436, 15],
        [12.324, 3.441, 19],
        [16.681, 4.187, 4],
    ]) {
        const n = Math.max(3, Math.floor(w / 1.004));

        buildShopBay(builder, x, 0.181, w, y, 3.013, {
            n,
            id,
            frame: metalGray,
            sill: 0.078,
            door: Math.floor(n / 2),
        });

        const l = w * 0.481;

        for (const end of [-l, l]) {
            box(metal, 0xb6_b8_b2, x + end, 2.318, 0.245, 0.178, 3.497, 0.217);
        }

        buildEntryLights(builder, x, 3.762, 0.732, w, 2);
    }

    buildCladding(builder, 0, 0.632, 38.558, 3.841, 5.489, gun, 2.556, 0.843);
    box(metal, black, 0, 3.814, 0.427, 38.613, 0.073, 0.907);
    buildChannelLetters(builder, 'ВИНЛАБ', -16.547, 4.834, 0.723, 3.611, 0.489, white);

    buildChannelLetters(
        builder,
        'СУПЕРМАРКЕТ НАПИТКОВ',
        -16.552,
        4.352,
        0.727,
        4.332,
        0.217,
        0x64_d0_3a,
        black,
        0.069,
    );

    buildChannelLetters(builder, 'ЦВЕТЫ', -12.324, 4.721, 0.746, 2.811, 0.517, 0xf2_da_ac);
    buildChainLetters(builder, 'vkus', -5.757, 4.726, 0.715, 8.938, 1.419, '#34c552');

    for (const [x, w, line, sub] of [
        [1.913, 4.227, 'СЕКОНД', 'ХЕНД'],
        [7.685, 4.888, 'АКБ', 'АККУМУЛЯТОРЫ'],
        [12.291, 3.315, 'ВСЁ ДЛЯ', 'РЕМОНТА'],
        [16.639, 4.035, 'ВЫПЕЧКА', 'КАФЕ'],
    ]) {
        buildChannelLetters(builder, line, x, 4.919, 0.773, w * 0.791, 0.413, white);
        buildChannelLetters(builder, sub, x, 4.386, 0.773, w, 0.418, white);
    }

    for (const [x, u] of [
        [-18.993, -17.393],
        [-15.392, -1.546],
        [1.545, 7.221],
        [10.302, 17.146],
    ]) {
        steelRail(builder, x, 2.096, u, 2.096, y);
    }

    for (const x of [-16.41, 0, 8.791, 18.212]) {
        let entranceType;

        if (x < -6) {
            entranceType = 4;
        } else {
            entranceType = x < 5 ? 6 : 7;
        }

        buildStoop(
            builder,
            x,
            1.889,
            x === 18.212 ? 1.935 : 2.481,
            y,
            entranceType,
            0.158,
            0.421,
            true,
        );
    }
};

export const buildStrekalovaMarket = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'strekalova', [
        ['ТОВАРЫ ДЛЯ ДОМА', '57453b', 'ffd648'],
        ['ПОСУДА', '57453b', 'ffdc55'],
        [
            'АПТЕКА  Столички',
            'eeede9',
            'a33246',
            'СЕТЬ СОЦИАЛЬНЫХ АПТЕК',
            'italic 900 92px Georgia',
        ],
        ['Товары для дома', '272429', 'fff9e2'],
    ]);

    buildArcadeShell(builder, passage, 5.457, 0x9b_97_92, (i, w) => {
        buildCladding(
            builder,
            0,
            0.118,
            w,
            -0.456,
            5.428,
            i === 3 ? 0xbc_b5_aa : 0x96_94_8e,
            1.522,
            0.916,
            0x77_75_73,
        );

        box(metal, 0x43_3e_3c, 0, 5.403, 0.132, w + 0.124, 0.122, 0.393);

        if (i === 4) {
            gallery(builder);
        }

        if (i === 3) {
            box(metal, 0x54_47_48, 0, 4.037, 0.169, w, 2.726, 0.341);

            buildShopBay(builder, -3.984, 0.226, 9.633, 0.168, 2.415, {
                n: 8,
                door: 5,
                id: 13,
                frame: white,
            });

            sign(0, -5.451, 2.779, 0.381, 6.107, 0.546);
            sign(1, -0.068, 2.78, 0.382, 3.071, 0.547);
            buildStoop(builder, -2.083, 0.268, 3.626, 0.171, 3, 0.158, 0.898);
            buildCladding(builder, 5.095, 0.736, 8.49, -0.375, 3.488, 0x40_3f_44, 1.437, 0.826);
            box(metal, 0x52_4e_49, 5.095, 3.478, 0.504, 8.541, 0.075, 1.034);

            for (const x of [2.414, 5.125, 7.802]) {
                const mid = x === 5.125;

                buildShopBay(builder, x, 0.811, 1.67, 0.184, 2.376, {
                    n: mid ? 2 : 1,
                    door: mid ? 0 : -1,
                    id: 23,
                    frame: white,
                    leaves: 2,
                    sill: mid ? 0.048 : 0.628,
                });
            }

            sign(2, 4.628, 3.043, 0.862, 6.736, 0.819);

            for (const a of [0, half]) {
                box(metal, 0x16_93_48, 8.591, 3.078, 0.971, 0.881, 0.297, 0.219, 0, 0, a);
            }

            buildStoop(builder, 5.091, 0.684, 6.583, 0.188, 3, 0.157, 0.557);
        } else if (i === 2) {
            for (const x of [-8.751, -4.144, 0.618, 4.868, 9.582]) {
                builder.box(builder.metal, 0x71_46_3d, x, 1.371, 0.197, 1.334, 2.82, 0.149);
                buildAirConditioner(builder, x, 3.871, 0.163);
            }
        } else if (i === 0) {
            buildCargoDoor(builder, 0, 0.143, 3.571, 0.324, 3.064);
            sign(3, 3.144, 4.148, 0.237, 5.644, 0.771);
        }
    });
};

export const buildFrunzeCarWash = (builder, building) => {
    const {box, metal} = builder;
    const co = 0x25_7d_a9;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0xbe_c5_ce,
        (i, w) => {
            buildCladding(builder, 0, 0.112, w, -0.329, 5.109, 0xca_cc_cd, 1.933, 0.696);
            box(metal, co, 0, 4.713, 0.218, w + 0.013, 0.738, 0.236);

            for (const s of [-1, 1]) {
                box(metal, co, s * (w * 0.5 - 0.155), 2.403, 0.208, 0.312, 5.264, 0.271);
            }

            if (i === 2) {
                for (const x of [-9.744, -4.73, 0.201, 5.117]) {
                    buildCargoDoor(builder, x, 0.157, 4.182, 0.016, 3.897, gun, false);

                    buildShopBay(builder, x, 0.29, 3.85, 1.67, 0.688, {
                        n: 4,
                        frame: gun,
                        transom: 0,
                        id: 10,
                        depth: 5,
                        sill: 0,
                    });
                }

                buildChannelLetters(
                    builder,
                    'АВТОМОЙКА',
                    -2.331,
                    4.709,
                    0.361,
                    10.775,
                    0.591,
                    white,
                );

                buildShopBay(builder, 10.197, 0.141, 3.145, 0.096, 2.802, {
                    n: 3,
                    door: 1,
                    frame: co,
                    sill: 0.067,
                    id: 9,
                });

                buildEntryLights(builder, 10.379, 2.971, 0.392, 3.756);
            } else if (i === 3 || i === 1) {
                for (const x of [-4.117, 0, 4.117]) {
                    buildShopBay(builder, x, 0.221, 3.164, 0.591, 2.174, {
                        n: 3,
                        frame: co,
                        id: 14,
                        transom: 0,
                        sill: 0.519,
                    });
                }

                buildChannelLetters(builder, 'МОЙКА', 0, 4.704, 0.361, 4.237, 0.562, white);
            } else {
                for (const x of [-5.633, 3.482, 10.146]) {
                    buildAirConditioner(builder, x, 3.949, 0.247);
                }
            }
        },
    );
};

export const buildFrunzeStorehouse = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0xe2_db_cf,
        (i, w) => {
            buildCladding(
                builder,
                0,
                0.135,
                w,
                -0.551,
                building.height,
                0xd7_d5_ce,
                3.764,
                0.748,
                0xa1_9c_93,
            );

            box(metal, 0x71_60_54, 0, building.height - 0.233, 0.178, w + 0.191, 0.436, 0.445);

            if (i === 2 || i === 0) {
                for (let j = 0; j < 6; j++) {
                    const x = (j - 2.5) * 7.181;

                    if (i === 2 && (j === 0 || j === 5)) {
                        buildCargoDoor(builder, x, 0.137, 3.181, 0.312, 3.193);
                    } else {
                        buildShopBay(builder, x, 0.171, 4.419, 0.614, 3.597, {
                            id: 5,
                            n: 4,
                            sill: 2.219,
                            transom: 0,
                            frame: 0x7d_75_72,
                        });
                    }

                    buildAirConditioner(builder, x + 2.807, 3.963, 0.192);
                }
            } else {
                buildCargoDoor(builder, 2.673, 0.164, 3.541, 0.181, 3.714);

                buildShopBay(builder, -3.418, 0.161, 3.124, 0.216, 2.964, {
                    id: 14,
                    n: 3,
                    door: 1,
                    sill: 0.053,
                });

                buildStoop(builder, -3.43, 0.166, 2.514, 0.236, 2, 0.147, 0.697);
            }
        },
    );
};

const buildPickupAttic = (builder, w, d) => {
    const {box, metal, matte, skin, rod} = builder;

    const roof = 0x58_70_60,
        siding = 0xd7_d4_bf,
        wood = 0x5b_40_36;

    const eave = d / 2 + 0.24;

    const section = [
        [eave, 3.575],
        [1.381, 5.876],
        [0, 6.349],
    ];

    for (const s of [-1, 1]) {
        for (let i = 1; i < section.length; i++) {
            const [a, y] = section[i - 1],
                [b, h] = section[i];

            const length = Math.hypot(a - b, h - y);
            const pitch = s * Math.atan2(h - y, a - b);

            box(
                metal,
                roof,
                0,
                (y + h) / 2,
                (s * (a + b)) / 2,
                w + 0.473,
                0.119,
                length + 0.045,
                0,
                pitch,
            );

            box(
                metal,
                siding,
                s * (w / 2 + 0.129),
                (y + h) / 2,
                (a + b) / 2,
                0.086,
                0.165,
                length + 0.058,
                0,
                Math.abs(pitch),
            );

            box(
                metal,
                siding,
                s * (w / 2 + 0.129),
                (y + h) / 2,
                -(a + b) / 2,
                0.086,
                0.165,
                length + 0.058,
                0,
                -Math.abs(pitch),
            );

            builder.level(138);

            for (let j = 1; j < length / 0.33; j++) {
                const t = (j * 0.33) / length;

                box(
                    metal,
                    0x4a_63_56,
                    0,
                    y + (h - y) * t + 0.038,
                    s * (a + (b - a) * t + 0.043),
                    w + 0.385,
                    0.05,
                    0.058,
                    0,
                    pitch,
                );
            }

            builder.level();
        }

        box(metal, siding, 0, 3.519, s * (eave - 0.096), w + 0.43, 0.191, 0.248);

        builder.pose((s * w) / 2, 0, 0, -s * half, () => {
            skin(
                matte,
                siding,
                section.map(([x, y]) => [
                    [-x - 0.002, y, 0],
                    [x + 0.002, y, 0],
                ]),
            );

            if (s === -1) {
                fanlight(builder, 0, 0.042, 2.067, 3.822, 1.825, {
                    n: 4,
                    base: 1.074,
                    edge: wood,
                    rail: 0.529,
                    tint: 0x9a_91_82,
                    id: 24,
                });
            }
        });
    }

    // слуховое окно над входом со стороны Фрунзе
    const front = eave - 0.117;
    box(matte, siding, 0, 4.987, front - 0.617, 2.096, 1.614, 1.233);

    skin(matte, siding, [
        [
            [-1.048, 5.787, front],
            [1.048, 5.787, front],
        ],
        [
            [-0.001, 6.258, front],
            [0.001, 6.258, front],
        ],
    ]);

    fanlight(builder, 0, front + 0.036, 1.367, 4.339, 1.417, {
        n: 3,
        base: 0.721,
        edge: wood,
        tint: 0x99_99_8a,
        id: 24,
    });

    for (const s of [-1, 1]) {
        const u = s * 1.173;
        const edge = [u, 5.803, front + 0.139];
        const peak = [0, 6.337, front + 0.139];
        rod(metal, siding, peak, edge, 0.108, 0.122);

        skin(metal, roof, [
            [edge, peak],
            [
                [u, 5.803, 0.127],
                [0, 6.337, 0.127],
            ],
        ]);

        box(matte, siding, s * 1.043, 5.429, front - 0.719, 0.078, 0.782, 1.469);
    }
};

export const buildFrunzePickupPoint = (builder, building) => {
    const {box, metal, panel, light, letters} = builder;
    const {w, l} = building;
    const graphite = 0x30_32_3b;

    buildArcadeShell(builder, rectangle(w, l), 3.548, graphite, (i, width) => {
        box(metal, graphite, 0, 1.578, 0.064, width + 0.127, 3.837, 0.137);
        box(metal, black, 0, 0.163, 0.127, width + 0.239, 0.411, 0.118);

        if (i === 0) {
            for (const x of [-1.52, 2.182]) {
                buildShopBay(builder, x, 0.17, 1.328, 0.084, 2.146, {
                    n: 2,
                    id: 24,
                    frame: white,
                    sill: 0.837,
                    transom: 0,
                });
            }

            buildShopBay(builder, 0.373, 0.196, 1.153, 0.117, 2.17, {
                n: 1,
                door: 0,
                id: 24,
                frame: white,
                sill: 0.048,
            });

            const title = builder.graphic(
                'frunze-pickup-letters',
                640,
                116,
                ctx => {
                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 102px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('wildberries', 320, 89, 618);
                },
                true,
            );

            panel(title, light(white), -0.274, 2.747, 0.192, 3.367, 0.62);
            buildStoop(builder, 0.373, 0.218, 1.51, 0.122, 1);

            builder.pose(
                -2.772,
                2.795,
                0.137,
                0,
                () => addAddressPlate(builder, 'ФРУНЗЕ', '1', 0, 0, 0.143),
                0.426,
            );
        } else if (i === 1) {
            const x = 1.307;

            builder.pose(
                x,
                2.707,
                0.178,
                0,
                () => {
                    builder.drum(metal, 0xd4_09_8b, 0, 0, 0, 0.359, 0.145, 0.359, 24);
                },
                1,
                half,
            );

            panel(letters('wb'), light(white), x, 2.714, 0.273, 0.838, 0.395);
        }

        box(metal, 0xd2_d0_c4, 0, 3.486, 0.162, width + 0.354, 0.156, 0.284);
    });

    buildPickupAttic(builder, w, l);
};
