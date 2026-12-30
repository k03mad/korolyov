import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay, buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

import {atriumShopStalls} from './pioner-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const blue = 0x1c_43_84;
const sky = 0x2d_67_af;
const indigo = 0x1f_37_65;
const teal = 0x27_99_60;
const steel = 0x8c_97_9e;
const white = 0xf2_f1_e9;
const ivory = 0xdc_e1_df;
const carbon = 0x33_39_43;
const navy = 0x1f_2c_43;

const outline = [
    [3.69, 12.9],
    [-1.98, 18.65],
    [-8.17, 12.51],
    [-13.57, 17.94],
    [-26.39, 5.18],
    [-11.39, -9.81],
    [-14.76, -13.16],
    [-3.03, -24.9],
    [1.2, -20.81],
    [5.95, -25.59],
    [17.25, -14.32],
    [16.95, 0.04],
    [22.38, 5.54],
    [9.35, 18.58],
];

// the projecting sides of the shopping centre have a different slope to the glass at the corner
const atriumSide = (builder, w, sign, n) => {
    const {box, metal, matte} = builder;
    const side = n === 3 || n === 12;
    const inset = side ? 0.204 : 0.085;
    const h = 10.142;
    const color = n === 12 || n === 3 ? ivory : 0xd9_d8_d1;
    box(matte, color, 0, 4.707, -0.092, w + 0.043, 10.696, 0.272);
    box(metal, teal, 0, h - 0.902, 0.076, w + 0.224, 1.739, 0.339);

    for (let i = 0; i < 5; i++) {
        const y = 1.414 + i * 1.643;
        box(metal, blue, 0, y, 0.094, w + 0.251, 0.143, 0.198);

        if (side) {
            const ext = 1.68 - i * 0.368;
            const span = w * 0.23 + ext;
            const s = n === 3 ? 1 : -1;
            box(metal, blue, 0.5 * s * (w - span), y, 0.223, span, 0.145, 0.153);

            if (i < 4) {
                box(
                    matte,
                    0xe0_e0_df,
                    s * (w * 0.5 - span * 0.5),
                    y + 0.821,
                    0.111,
                    span,
                    1.516,
                    0.183,
                );
            }

            if (!i) {
                box(metal, steel, -s * (w * 0.5 - 1.837), 0.47, 0.063, 3.519, 1.576, 0.17);
            }
        }
    }

    box(metal, indigo, 0, 10.102, 0.089, w + 0.212, 0.129, 0.312);

    if (side) {
        const s = n === 3 ? 1 : -1;
        sign(0, s * 1.361, 9.288, 0.314, 8.861, 1.586, 0.042);

        builder.rod(
            metal,
            indigo,
            [s * (w * 0.5 - 6.377), 0.096, 0.338],
            [s * (w * 0.5 - 0.514), 9.971, 0.338],
            0.289,
            0.184,
        );

        for (let i = 0; i < 4; i++) {
            const x = -s * (w * 0.5 - 0.828 - 1.214 * i);
            box(metal, white, x, 4.379, inset, 0.035, 8.332, 0.042);
        }
    } else if (n === 4 || n === 9 || n === 10) {
        const x = n === 10 ? 1.524 : -1.737;
        box(matte, carbon, x, 2.117, 0.213, 4.066, 4.286, 0.233);

        for (let j = 0; j < 20; j++) {
            box(metal, steel, x, 0.512 + 0.183 * j, 0.347, 3.893, 0.169, 0.069);
        }

        box(metal, navy, x, 4.27, 0.863, 5.06, 0.233, 1.813);

        if (n === 10) {
            sign(1, -2.899, 3.624, 0.414, 3.389, 0.61);
        }

        if (n === 4) {
            sign(6, 3.162, 3.794, 0.396, 4.99, 0.692);
        }
    } else if (n === 6 || n === 11 || n === 5) {
        buildShopBay(builder, 0, 0.235, w - 0.393, 0.297, 3.676, {
            n: Math.round(w / 1.211),
            id: n === 6 ? 2 : 24,
            door: 1,
            leaves: 2,
            frame: steel,
        });

        sign(n === 6 ? 2 : 7, 0, 4.51, 0.381, Math.min(w - 0.253, 5.639), 1.019);
        box(metal, navy, 0, 3.876, 0.689, w + 0.143, 0.164, 1.492);
    }
};

const facade = (builder, sign) => {
    const {box, pose, matte, metal, level} = builder;

    pose(-2.086, 0, 18.657, 0, () => {
        const roof = 0x84_85_82;
        box(matte, ivory, -0.821, 6.879, -3.028, 20.433, 6.956, 5.997);
        box(metal, roof, -0.821, 10.374, -3.063, 20.787, 0.172, 6.332);

        for (const s of [-1, 1]) {
            const x = s * 8.095;
            box(matte, white, x, 6.485, -0.171, 5.133, 7.826, 1.268);

            buildShopBay(builder, x, 0.497, 3.882, 0.706, 3.326, {
                door: 1,
                n: 4,
                id: 4,
                frame: blue,
                leaves: 2,
            });

            buildGlassRibbon(
                builder,
                [
                    [x - 1.794, 0.523],
                    [x + 1.794, 0.523],
                ],
                4.361,
                10.323,
                {n: 3, rows: 4, blue: true, seed: 0.282, recess: 0.068, tint: sky},
            );

            for (let j = 0; j < 4; j++) {
                box(metal, blue, x, 5.028 + 1.576 * j, 0.529, 5.477, 0.237, 0.229);
            }

            for (const wing of [-1, 1]) {
                box(matte, ivory, x + 2.139 * wing, 7.359, 0.537, 0.387, 5.886, 0.216);
            }

            box(metal, blue, x, 10.509, 0.031, 5.477, 0.178, 1.531);
            box(metal, indigo, x, 4.204, 0.589, 5.477, 0.841, 0.396);
        }

        buildShopBay(builder, 0, 0.102, 11.413, 0.712, 3.185, {
            n: 11,
            id: 5,
            door: 4,
            leaves: 2,
            frame: blue,
            transom: 2.398,
        });

        box(metal, navy, 0, 7.224, -0.047, 11.769, 6.911, 0.374);

        for (let j = 0; j < 5; j++) {
            const x = (j - 2) * 2.437,
                z = [0.382, 0.709, 1.455, 0.713, 0.388][j];

            box(matte, j === 2 ? blue : white, x, 7.327, z * 0.493, 2.391, 6.816, z);

            for (const back of [-1, 1]) {
                box(metal, sky, x + 1.209 * back, 7.354, z * 0.493, 0.103, 6.831, z + 0.074);
            }

            for (let i = 0; i <= 4; i++) {
                box(
                    metal,
                    j === 2 ? ivory : blue,
                    x,
                    4.218 + i * 1.577,
                    z + 0.08,
                    2.499,
                    0.162,
                    0.179,
                );
            }

            if (j === 2) {
                for (const s of [-1, 1]) {
                    builder.pose(s * 1.089, 0, 1.728, s * 0.418, () => {
                        box(metal, 0x23_50_98, 0, 7.254, 0, 2.364, 6.647, 0.182);

                        for (let i = 0; i <= 4; i++) {
                            box(
                                metal,
                                i === 4 ? white : 0x55_7e_c8,
                                0,
                                4.218 + i * 1.577,
                                0.123,
                                2.366,
                                0.122,
                                0.161,
                            );
                        }
                    });
                }
            }
        }

        sign(3, -4.311, 8.162, 0.867, 4.323, 0.817);
        sign(4, 4.172, 8.137, 0.914, 4.084, 0.789);
        sign(5, -4.273, 6.474, 0.921, 4.642, 0.82);
        box(metal, white, 0, 4.098, 1.736, 19.858, 0.933, 4.111);
        box(metal, blue, 0, 4.579, 1.736, 20.076, 0.187, 4.166);
        box(metal, white, 0, 3.637, 1.714, 20.032, 0.129, 4.136);
        sign(0, -0.214, 4.108, 3.861, 5.067, 0.826, 0.065);
        sign(1, 5.427, 4.124, 3.851, 5.969, 0.812, 0.062);
        sign(2, -5.011, 4.114, 3.84, 3.84, 0.76, 0.046);
        sign(7, -8.367, 4.123, 3.86, 2.691, 0.72, 0.061);

        for (const x of [-9.441, -6.991, 4.742, 7.222]) {
            box(matte, white, x, 1.749, 3.133, 1.223, 4.569, 1.138);
            box(builder.granite, 0x76_7a_80, x, 0.013, 3.129, 1.353, 0.699, 1.263);
            box(metal, 0x89_92_a1, x, 3.588, 3.112, 1.379, 0.149, 1.301);
        }

        for (const x of [-8.212, -5.586, -3.516, -1.416, 0.635, 2.681, 5.994]) {
            box(
                builder.lamp,
                builder.light(0xff_f0_cc, 1.327),
                x,
                3.558,
                2.188,
                1.371,
                0.053,
                0.678,
            );
        }

        box(builder.granite, 0x97_8e_84, -0.836, 0.068, 1.781, 20.151, 1.276, 4.459);

        for (let j = 0; j < 6; j++) {
            box(
                builder.granite,
                0xa5_9c_8d,
                -0.897,
                0.541 - 0.159 * j,
                4.155 + j * 0.335,
                18.795,
                0.313,
                0.376,
            );

            box(
                metal,
                0x65_65_67,
                -0.897,
                0.695 - 0.159 * j,
                4.272 + j * 0.335,
                18.795,
                0.018,
                0.062,
            );
        }

        for (const x of [-9.827, -6.331, 4.061, 8.231]) {
            for (const delta of [0, 0.374]) {
                builder.line(
                    metal,
                    steel,
                    [
                        [x, 0.597 - delta, 5.988],
                        [x, 1.568 - delta, 4.127],
                        [x, 1.568 - delta, 3.073],
                    ],
                    0.053,
                    0.053,
                    7,
                );
            }

            for (const z of [4.067, 5.864]) {
                box(metal, steel, x, 1.051 - (z - 4.067) * 0.53, z, 0.061, 1.005, 0.061);
            }
        }

        buildChannelLetters(
            builder,
            'АТРИУМ',
            0,
            11.435,
            0.796,
            9.438,
            1.321,
            white,
            blue,
            0.262,
            1.14,
        );

        box(metal, indigo, 0, 10.913, 0.473, 9.867, 0.121, 0.113);
        level(301);

        for (let i = -2; i <= 2; i++) {
            box(metal, indigo, i * 2.016, 10.82, 0.448, 0.081, 1.567, 0.114);

            builder.rod(
                metal,
                steel,
                [i * 2.016, 11.521, 0.482],
                [i * 2.016, 10.417, -1.428],
                0.061,
                0.066,
            );
        }

        for (let i = -2; i <= 2; i++) {
            const x = i * 1.069;
            box(metal, steel, x, 1.748, 0.281, 0.036, 0.761, 0.101);
            box(builder.lamp, builder.light(0xf8_ce_33), x, 2.393, 0.312, 0.127, 0.123, 0.021);
        }

        level();
    });
};

const mall = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'atrium', [
        'five',
        ['ЧИТАЙ-ГОРОД', '20437a', 'fffeef'],
        ['АПТЕКА', 'f7ede2', 'b92923'],
        ['ОПТИКА', 'e6ca0c', '234d87'],
        ['ПОДМОСКОВНЫЙ', 'e1e4eb', '324d76'],
        ['АТЕЛЬЕ', 'f1e7d8', 'b73a71'],
        'ozon',
        'ymarket',
    ]);

    buildArcadeShell(
        builder,
        outline,
        10.255,
        white,
        (i, w) => atriumSide(builder, w, sign, i),
        indigo,
    );

    facade(builder, sign);

    for (const [x, z, r] of [
        [-2.772, -5.754, 5.417],
        [4.398, 7.816, 3.721],
        [-12.681, 3.78, 3.421],
    ]) {
        box(metal, steel, x, 10.461, z, r * 1.36, 0.584, r * 1.053, 0.794);

        for (const s of [-1, 1]) {
            builder.skin(builder.glass, 0x87_a9_b5, [
                [
                    [x - r, 10.682, z + r * s],
                    [x + r, 10.682, z + r * s],
                ],
                [
                    [x, 10.67 + r * 0.617, z],
                    [x + 0.017, 10.67 + r * 0.617, z],
                ],
            ]);

            builder.skin(builder.glass, 0x85_a4_ba, [
                [
                    [x + r * s, 10.682, z - r],
                    [x + r * s, 10.682, z + r],
                ],
                [
                    [x, 10.67 + r * 0.617, z],
                    [x + 0.017, 10.67 + r * 0.617, z],
                ],
            ]);

            for (const t of [-1, 1]) {
                builder.rod(
                    metal,
                    blue,
                    [x + r * s, 10.67, z + r * t],
                    [x, 10.67 + r * 0.617, z],
                    0.085,
                    0.077,
                );
            }
        }
    }
};

const kioskRoof = (builder, w, h) => {
    const {box, metal} = builder;
    box(metal, indigo, 0, h - 0.732, 0.096, w + 0.337, 1.376, 0.521);

    for (let i = 0; i < 3; i++) {
        box(
            metal,
            i === 0 ? 0xc1_c7_ce : white,
            0,
            h - 0.331 - 0.476 * i,
            0.181,
            w + 0.478,
            0.134,
            0.512,
        );
    }
};

const coffeeFence = builder => {
    const {box, matte, metal} = builder;

    for (let i = -1; i < 2; i++) {
        const x = 2.859 * i;
        box(matte, white, x, 0.372, 0, 2.791, 0.853, 0.083);
        box(metal, navy, x, 1.615, -0.026, 2.824, 0.064, 0.138);
        box(metal, navy, x - 1.398, 0.808, -0.042, 0.118, 1.718, 0.108);
        box(matte, 0x7a_52_2c, x, 0.745, -0.687, 0.831, 0.067, 0.78);
        box(metal, navy, x, 0.372, -0.687, 0.096, 0.716, 0.097);

        for (const s of [-1, 1]) {
            box(matte, 0x75_51_37, x + 0.683 * s, 0.429, -0.712, 0.467, 0.04, 0.418);
            box(metal, navy, x + 0.683 * s, 0.194, -0.712, 0.067, 0.427, 0.069);
        }
    }

    box(metal, navy, 4.229, 0.794, -0.026, 0.108, 1.754, 0.123);
};

// four free-standing arcades surround the two doors into the yard
const windowShops = (builder, w, h, sign, front) => {
    const {box, metal, lamp} = builder;

    if (front.length === 0) {
        return;
    }

    const n = front.length,
        step = w / n;

    for (let j = 0; j < n; j++) {
        const [k, room, photo] = front[j],
            x = ((j + 0.5) / n - 0.5) * w;

        const base = 0.055;
        const panes = Math.max(3, Math.floor(step / 1.218));
        box(metal, blue, x - step * 0.5, 1.352, 0.252, 0.334, 3.124, 0.303);

        if (k === 0) {
            box(metal, blue, x, 2.968, 0.491, step, 0.251, 1.231);

            buildShopBay(builder, x, 0.041, step - 0.344, base, 2.871, {
                n: panes,
                id: room,
                frame: carbon,
            });

            builder.pose(x, 0, 0.939, 0, () => coffeeFence(builder));
        } else {
            buildShopBay(builder, x, 0.08, step - 0.317, base, h - 1.383, {
                n: panes,
                id: room,
                door: 1,
                frame: carbon,
                sill: 0.129,
                transom: 2.279,
            });

            if (photo !== null && photo !== undefined) {
                buildShowcase(builder, photo, x + step * 0.5 - 0.79, 1.287, 0.218, 1.094, 1.842);
            }
        }

        const size = Math.min(step - 0.264, 7.253);

        if (k === 14 || k === 1 || k === 5) {
            let shopName;

            if (k === 5) {
                shopName = 'ХЛЕБ';
            } else {
                shopName = k === 1 ? 'КОФЕЙНЯ' : 'КОФЕ С СОБОЙ';
            }

            buildChannelLetters(
                builder,
                shopName,
                x,
                h - 0.846,
                0.562,
                size * 0.843,
                0.581,
                k === 5 ? 0xff_ba_70 : white,
                navy,
                0.123,
                1.219,
            );
        } else {
            sign(k, x, h - 0.802, 0.571, size, 0.779, 0.104);
        }

        box(lamp, builder.light(0xff_f4_dc), x, 2.843, 0.292, 0.938, 0.047, 0.162);
    }
};

const booths = builder => {
    const {box, metal, matte, level} = builder;

    const sign = buildStoreStrips(builder, 'atrium-street', [
        ['КОФЕ С СОБОЙ', '233558', 'ffeec8'],
        ['КОФЕЙНЯ', '22314c', 'f1f3eb'],
        ['DERBY', '152232', 'ffffff'],
        ['ГЛАВДОНЕР', 'd03421', 'eeeeeb'],
        ['ДОСТАВКА', '233b60', 'fffdf0'],
        ['ХЛЕБ', '483224', 'f6b868'],
        ['МТС', 'df2420', 'ffffff'],
        ['ЭМИЛИЯ', '523568', 'f9e4e6', 'СТУДИЯ КРАСОТЫ'],
        ['РАКИ FRESH', '23406d', 'ffffff'],
        ['РЫБА МЯСО', '244777', 'fef4ef'],
        ['КАРАВАЙ', '71432b', 'f9e7bc', 'ПЕКАРНЯ'],
        ['ПРОДУКТЫ ИЗ АРМЕНИИ', '345781', 'fff6e3'],
        ['ТАБАК', '293749', 'f1dbb2'],
        ['ПАРИКМАХЕРСКАЯ', '765983', 'ffffff'],
        ['КОФЕ С СОБОЙ', '233558', 'ffeec8'],
    ]);

    const fronts = [
        [
            [1, 4, 12],
            [2, 4, 8],
            [3, 4, 11],
            [0, 4],
        ],
        [
            [7, 6],
            [13, 6],
            [6, 24],
            [10, 20, 12],
            [5, 20, 12],
        ],
        [
            [9, 18],
            [8, 18],
            [9, 18],
            [11, 3, 13],
            [12, 17],
        ],
        [
            [11, 3, 13],
            [12, 17],
            [11, 3],
        ],
    ];

    for (const [j, [x, z, u, v, top]] of atriumShopStalls.entries()) {
        const width = j > 1 ? v - z : u - x;
        const depth = j > 1 ? u - x : v - z;

        const cx = (x + u) * 0.5,
            cz = (z + v) * 0.5,
            y = builder.ground(cx, cz);

        builder.pose(cx, y, cz, j > 1 ? half : 0, () => {
            const w = width * 0.5;
            const d = depth * 0.5;

            const loop = [
                [w, d],
                [-w, d],
                [-w, -d],
                [w, -d],
            ];

            // each stall uses the ground level at its centre
            const local = {...builder, ground: () => -0.054};

            buildArcadeShell(
                local,
                loop,
                top,
                0xbe_c5_ca,
                (i, span) => {
                    kioskRoof(builder, span, top);

                    if (i === 0) {
                        if (j === 0) {
                            builder.pose(-4.29, 0, 0, 0, () =>
                                windowShops(builder, span - 8.58, top, sign, fronts[0].slice(0, 3)),
                            );

                            builder.pose(span * 0.5 - 4.29, 0, 0, 0, () =>
                                windowShops(builder, 8.58, top, sign, fronts[0].slice(-1)),
                            );
                        } else {
                            windowShops(builder, span, top, sign, fronts[j]);
                        }
                    } else if (
                        (i === 3 && j === 0) ||
                        (i === 3 && j === 2) ||
                        (i === 3 && j === 1)
                    ) {
                        let shopId;

                        if (j === 0) {
                            shopId = 14;
                        } else {
                            shopId = j === 1 ? 10 : 9;
                        }

                        windowShops(builder, span, top, sign, [[shopId, j === 2 ? 18 : 4]]);
                    } else {
                        box(matte, 0xe0_e2_e0, 0, 1.17, 0.094, span, 3.388, 0.09);
                        const n = Math.max(1, Math.floor(span / 8.693));
                        level(218);

                        for (let k = 0; k < n; k++) {
                            const t = ((k + 0.5) / n - 0.5) * span;
                            box(metal, steel, t + 1.462, 1.184, 0.148, 1.117, 2.513, 0.128);
                            box(matte, ivory, t - 0.172, 2.352, 0.308, 0.947, 0.642, 0.397);

                            builder.pose(
                                t - 0.257,
                                2.334,
                                0.531,
                                0,
                                () => builder.drum(metal, carbon, 0, 0, 0, 0.223, 0.047, 0.218, 12),
                                1,
                                half,
                            );

                            box(metal, steel, t - 2.116, 1.479, 0.174, 0.039, 3.287, 0.045);
                        }

                        level();
                    }
                },
                indigo,
            );

            if (j === 1) {
                box(metal, blue, -10.475, 1.684, -0.069, 0.832, 3.716, 7.985);

                const advert = buildStoreStrips(builder, 'atrium-lease', [
                    ['АРЕНДА', 'd43725', 'ffffff', 'ТОРГОВЫЕ ПОМЕЩЕНИЯ'],
                ]);

                advert(0, -9.327, 1.933, 4.213, 2.316, 0.765);
            }
        });
    }
};

const junipers = builder => {
    const {box, matte} = builder;

    for (const s of [-1, 1]) {
        const x = -5.515 + s * 3.114;

        box(
            builder.granite,
            0xb2_b1_ad,
            x,
            builder.ground(x, 38.364) + 0.023,
            38.264,
            1.126,
            0.367,
            8.554,
        );

        box(matte, 0x62_70_39, x, builder.ground(x, 38.364) + 0.116, 38.264, 1.069, 0.249, 8.461);

        for (let i = 0; i < 5; i++) {
            const z = 34.881 + 1.601 * i;
            const y = builder.ground(x, z) + 0.23;
            const h = 2.531 + 0.347 * Math.sin(i * 1.89 + s);
            builder.drum(matte, 0x42_36_29, x, y + 0.409, z, 0.069, 0.931, 0.042, 6);
            const foot = y + 0.239;

            builder.drum(
                matte,
                i % 3 ? 0x30_5e_3e : 0x29_53_39,
                x,
                foot + h * 0.408,
                z,
                0.485,
                h * 0.797,
                0.178,
                9,
            );

            builder.orb(matte, 0x39_70_4b, x, foot + h * 0.765, z, 0.236, h * 0.182, 0.242, 8, 5);
            builder.level(208);

            for (let j = 0; j < 20; j++) {
                const f = j / 20,
                    r = 0.451 - 0.289 * f;

                const u = x + r * Math.sin(2.4 * j),
                    v = z + r * Math.cos(2.4 * j);

                builder.orb(
                    matte,
                    [0x32_60_44, 0x3e_62_40, 0x48_73_43, 0x3a_6e_4b][(j + i) % 4],
                    u,
                    foot + h * (0.065 + 0.802 * f),
                    v,
                    r * 0.484,
                    h * 0.119,
                    r * 0.47,
                    5,
                    4,
                );
            }

            builder.level();
        }
    }
};

export const buildGorkogo3AAtrium = builder => {
    mall(builder);
    booths(builder);
    junipers(builder);
};

export const buildGorkogoServiceShed = (builder, building) => {
    const {box, metal, matte} = builder;
    const h = building.height;
    const {w} = building;
    const d = building.l;
    box(matte, 0x93_9f_a5, 0, h * 0.5 - 0.243, 0, w, h + 0.288, d);
    box(metal, steel, 0, h - 0.097, 0, w + 0.187, 0.256, d + 0.163);
    box(metal, ivory, 0, h * 0.197, 0.026, w + 0.078, h * 0.512, d + 0.071);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const count = Math.floor(w / 0.33);
            builder.level(135);

            for (let j = 0; j < count; j++) {
                box(
                    metal,
                    0xb4_bd_c1,
                    ((j + 0.5) / count - 0.5) * w,
                    h * 0.489,
                    0.062,
                    0.141,
                    h,
                    0.041,
                );
            }

            builder.level();

            if (s === 1) {
                box(metal, navy, -0.716, 1.187, 0.129, 3.317, 2.833, 0.098);

                for (let i = 0; i < 12; i++) {
                    box(metal, steel, -0.716, 0.242 + 0.191 * i, 0.182, 3.295, 0.032, 0.031);
                }

                box(metal, navy, -0.726, 2.753, 0.487, 3.599, 0.134, 1.116);
            }
        });
    }
};

// the flower stand on the opposite corner carries a short timber cornice above the glass
export const buildRomashkaShop = builder => {
    const {box, metal, matte, lamp, light} = builder;
    const w = 7.579;
    const d = 11.008;
    const oak = 0xae_63_2f;
    const espresso = 0x5b_39_30;
    box(matte, 0xdc_dc_da, 0, 1.239, 0, w, 3.828, d);

    for (const s of [-1, 1]) {
        for (const [x, z, turn, span] of [
            [0, s * d * 0.5, s === 1 ? 0 : PI, w],
            [s * w * 0.5, 0, -s * half, d],
        ]) {
            builder.pose(x, 0, z, turn, () => {
                box(metal, espresso, 0, 2.901, 0.097, span + 0.269, 0.129, 0.367);

                for (let j = 0; j < 5; j++) {
                    box(
                        matte,
                        j % 2 ? oak : 0x9d_54_29,
                        0,
                        2.997 + 0.108 * j,
                        0.173,
                        span + 0.357,
                        0.098,
                        0.276,
                    );
                }

                box(metal, espresso, 0, 0.152, 0.04, span, 0.498, 0.144);

                for (let i = 0; i < 4; i++) {
                    box(
                        metal,
                        0xa9_a4_98,
                        ((i + 0.5) / 4 - 0.5) * span,
                        1.471,
                        0.036,
                        0.027,
                        2.799,
                        0.052,
                    );
                }

                if ((s < 0 && x === 0) || (s > 0 && z === 0)) {
                    return;
                }

                const pane = x === 0 ? span - 0.257 : 6.715,
                    u = x === 0 ? 0 : 1.829;

                buildShopBay(builder, u, 0.114, pane, 0.077, 2.656, {
                    n: 6,
                    door: x === 0 ? 2 : -1,
                    frame: espresso,
                    transom: 2.152,
                    id: 3,
                    sill: 0.263,
                });

                if (x) {
                    buildChannelLetters(
                        builder,
                        'ЦВЕТЫ',
                        1.866,
                        3.251,
                        0.359,
                        4.17,
                        0.562,
                        white,
                        carbon,
                        0.143,
                    );
                } else {
                    buildChannelLetters(
                        builder,
                        'ПОДАРКИ',
                        0,
                        3.263,
                        0.368,
                        5.374,
                        0.536,
                        white,
                        carbon,
                        0.147,
                        1.384,
                    );
                }

                for (let i = 0; i < 6; i++) {
                    const a = u + ((i + 0.5) / 6 - 0.5) * pane;

                    if (i !== 2 && i % 3 !== 0) {
                        buildShowcase(builder, 15, a, 1.401, 0.261, pane / 6 - 0.119, 1.742);
                    }

                    if (i % 2 !== 0) {
                        box(metal, carbon, a, 2.778, 0.328, 0.318, 0.138, 0.392);
                        box(lamp, light(0xe6_fb_f1), a, 2.707, 0.417, 0.312, 0.046, 0.202);
                    }

                    if (!i || i === 2) {
                        continue;
                    }

                    builder.drum(metal, 0x48_58_62, a, 0.362, 0.447, 0.253, 0.611, 0.311, 7);

                    for (let j = 0; j < 7; j++) {
                        const v = Math.sin(j * 2.35);

                        builder.orb(
                            matte,
                            [0xd3_cc_e4, 0xb3_2c_37, 0xf5_c2_40, 0xec_99_b3][(j + i) % 4],
                            a + 0.207 * v,
                            0.776 + 0.115 * Math.sin(j),
                            0.433 + 0.158 * Math.cos(j * 2.35),
                            0.107,
                            0.11,
                            0.099,
                            6,
                            4,
                        );
                    }
                }
            });
        }
    }
};
