import {
    buildBalconies,
    buildCondenser,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const honey = 0xdb_b3_78;
const cream = 0xe6_cc_94;
const clay = 0xac_63_48;
const hazel = 0x6a_48_3d;
const brick = 0x92_4e_39;
const zinc = 0xab_b0_b3;
const brown = 0x64_43_38;
const white = 0xe9_e7_dc;
const graphite = 0x36_33_30;
const steel = 0x6e_74_77;
const podium = 8.348;
const floor = 3.203;

const retail = [
    [-37.61, 5.44],
    [0.39, 5.36],
    [4.37, 6.46],
    [6.21, 4.31],
    [7.83, 0.47],
    [9.35, -22.82],
    [10.68, -28.94],
    [23.84, -28.52],
    [26.25, -21.57],
    [24.96, -2.75],
    [27.02, -0.8],
    [30.07, 0.92],
    [35.69, 3.83],
    [37.66, 10.53],
    [36.46, 16.83],
    [32.61, 22.88],
    [26.36, 27.62],
    [19.27, 28.94],
    [12.04, 26.85],
    [5.82, 22.41],
    [4.94, 19.5],
    [0.55, 22.18],
    [-37.66, 22.18],
];

const wing = [
    [-51.18, -6.88],
    [-45.35, -8.96],
    [0.26, -8.02],
    [4.6, -9.85],
    [43.8, -9.69],
    [51.74, -7.66],
    [51.6, 6.22],
    [3.57, 6.22],
    [-0.88, 7.97],
    [-46.55, 7.43],
    [-51.74, 9.85],
];

const brickFace = (builder, w, lo, hi, color, z = 0.057) => {
    buildElevation(builder, {w, z, base: lo, h: hi - lo, tile: wallFinish.brick, color, width: 0});
};

const openLoggia = (builder, x, w, base, n) => {
    const {box, metal, matte} = builder;

    for (let i = 0; i < n; i++) {
        const y = base + i * floor;
        box(matte, 0xb5_ab_9a, x, y, 0.714, w, 0.181, 1.446);
        box(matte, 0x77_55_44, x, y + 0.51, 1.353, w, 0.951, 0.117);
        box(metal, 0xb4_a6_9e, x, y + 1.003, 1.355, w + 0.14, 0.077, 0.151);
        builder.level(151);

        for (const s of [-1, 1]) {
            const u = x + s * (w * 0.5 - 0.023);
            box(metal, graphite, u, y + 1.097, 0.683, 0.043, 0.063, 1.439);

            for (let k = 0; k < 8; k++) {
                box(metal, graphite, u, y + 0.522, 0.181 + k * 0.161, 0.023, 1.093, 0.027);
            }
        }

        builder.level();
    }

    box(matte, 0xc1_ba_ad, x, base + n * floor, 0.713, w + 0.154, 0.193, 1.477);
};

const split = (builder, w, base, rows, seed, accent = 0) => {
    const {box, metal} = builder;
    const n = Math.max(1, Math.round(w / 3.398));
    const dx = w / n;
    const top = base + rows * floor;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * dx;
        const ix = (i + accent + 12) % 7;
        let color;

        if (ix === 4 || ix === 5) {
            color = clay;
        } else {
            color = ix === 1 ? cream : honey;
        }

        const stair = ix === 5 && n > 6;

        let selectedWidth;

        if (ix === 6) {
            selectedWidth = 1.217;
        } else {
            selectedWidth = stair ? 1.789 : 1.946;
        }

        buildElevation(builder, {
            x,
            z: 0.093,
            w: dx + 0.009,
            base,
            h: floor,
            n: 1,
            rows,
            seed: seed + 0.0725 * i,
            kind: stair ? wallStyle.landing : wallStyle.flat,
            tile: color === clay ? wallFinish.brick : wallFinish.whiteBrick,
            width: selectedWidth,
            height: 1.684,
            color,
        });

        if (ix === 0 && n > 2) {
            buildBalconies(builder, {
                x,
                z: 0.18,
                w: dx - 0.159,
                n: 2,
                rows,
                base,
                h: floor,
                depth: 0.928,
                seed: seed + i * 0.127,
                color: honey,
                tile: wallFinish.whiteBrick,
                band: 0xc2_b2_97,
                kind: wallStyle.balcony,
            });
        } else if (ix === 3 && n > 3) {
            openLoggia(builder, x, dx + 0.424, base, rows);
        } else if (ix === 2 || ix === 4) {
            builder.level(166);

            for (let j = 0; j < rows; j++) {
                if ((j + 2 * i + accent) % 4 === 0) {
                    buildCondenser(builder, x + 1.106, base + floor * j + 0.471, 0.094, 1, 0.682);
                }
            }

            builder.level();
        }
    }

    box(metal, zinc, 0, top + 0.077, 0.059, w + 0.197, 0.162, 0.237);

    if (w > 12.183) {
        buildRainPipe(builder, w * 0.5 - 0.213, top, 0.131);
    }
};

const surgeries = (builder, x, y, w, sign, num) => {
    buildShopBay(builder, x, 0.247, w, y, 2.573, {
        n: Math.round(w / 1.398),
        frame: white,
        id: 23,
        transom: 2.149,
        sill: 0.707,
        door: Math.floor(w / 2.813),
        leaves: w > 5.704 ? 2 : 1,
    });

    sign(num, x, y + 2.896, 0.319, w + 0.178, 0.687);
    buildStoop(builder, x + 0.182, 0.338, 2.983, y, 4, 0.146, 0.776);
    buildEntryLights(builder, x, y + 2.513, 0.539, 2.815, 2);
};

const streetRing = (builder, i, w, y, sign) => {
    const {box, metal} = builder;
    const glass = i >= 11 && i <= 17;
    brickFace(builder, w, -0.687, podium, hazel);
    box(metal, zinc, 0, podium - 0.047, 0.116, w + 0.046, 0.159, 0.235);

    if (glass) {
        const isDoor = i === 14;

        buildShopBay(builder, 0, 0.117, w - 0.042, 0.784, 2.615, {
            n: 6,
            door: isDoor ? 2 : -1,
            leaves: 2,
            frame: zinc,
            id: i + 1,
            sill: isDoor ? 0.037 : 0.677,
            transom: 2.202,
        });

        buildShopBay(builder, 0, 0.152, w - 0.047, 4.498, 2.798, {
            n: 6,
            frame: 0x9c_a5_a7,
            id: 13,
            transom: 0,
            sill: 0.048,
            tint: 0xb9_c7_cd,
        });

        box(metal, 0x54_39_31, 0, 3.884, 0.171, w + 0.133, 1.242, 0.324);
        brickFace(builder, w + 0.122, 3.277, 4.472, brown, 0.371);

        for (const dy of [3.272, 4.535, 7.268]) {
            box(metal, 0x62_3f_35, 0, dy, 0.136, w + 0.248, 0.082, 0.496);
        }

        if (i === 14) {
            sign(3, 0.144, 3.885, 0.453, w * 0.945, 0.863);
            buildStoop(builder, 0, 0.291, w - 0.119, 0.811, 4, 0.162, 0.886);
            buildEntryLights(builder, 0, 3.211, 0.443, w);
        } else if (i === 15) {
            buildChannelLetters(
                builder,
                'КОСМЕТОЛОГИЯ',
                0,
                3.959,
                0.455,
                w * 0.928,
                0.439,
                0xed_67_2b,
                brown,
                0.095,
            );

            buildChannelLetters(
                builder,
                'ЦЕНТР АППАРАТНОЙ',
                0,
                3.539,
                0.443,
                w * 0.74,
                0.22,
                0xff_88_44,
                brown,
                0.065,
            );
        } else if (i === 16) {
            sign(4, 0, 3.881, 0.447, w - 0.116, 0.912);
        } else if (i === 13) {
            sign(5, 0, 3.872, 0.413, w * 0.874, 0.832);
        } else if (i === 12) {
            sign(6, 0, 3.841, 0.419, w * 0.802, 0.768);
        }

        if (i !== 14) {
            box(builder.concrete, 0xa6_9b_8a, 0, 0.557, 0.091, w + 0.105, 1.354, 0.163);
        }

        return;
    }

    if (i === 18 || i === 19 || i === 20) {
        const n = w > 4 ? 3 : 1;

        for (const h of [1.681, 3.769, 6.248]) {
            for (let j = 0; j < n; j++) {
                buildShopBay(builder, w * ((j + 0.5) / n - 0.5), 0.143, 1.187, h, 0.674, {
                    n: 1,
                    frame: graphite,
                    transom: 0,
                    sill: 0.038,
                    id: 11,
                });
            }
        }
    } else if (i === 21) {
        surgeries(builder, 15.151, 0.576, 4.967, sign, 1);

        for (const x of [-16.327, -11.943, -8.634, -3.96, -0.074, 5.269, 9.512]) {
            buildShopBay(builder, x, 0.146, 2.484, 0.224, 2.831, {
                n: 2,
                id: 11,
                sill: 0.811,
                frame: white,
            });

            if (x < 0) {
                buildAirConditioner(builder, x + 1.559, 3.015, 0.203);
            }
        }
    } else if (i === 8) {
        surgeries(builder, -5.631, 0.836, 3.649, sign, 0);
        buildAirConditioner(builder, -2.576, 3.092, 0.237);

        for (const x of [1.433, 5.663]) {
            buildShopBay(builder, x, 0.145, 2.322, 0.844, 2.531, {
                n: 2,
                frame: cream,
                id: 8,
                sill: 0.657,
            });
        }

        addAddressPlate(builder, 'ФРУНЗЕ', '1Д к2', -2.229, 2.327, 0.267);
    } else if (i === 4 || i === 0) {
        if (i === 4) {
            for (const x of [-7.664, -3.754, 6.926]) {
                buildShopBay(builder, x, 0.142, 2.411, 0.428, 2.742, {
                    n: 2,
                    id: 11,
                    sill: 0.71,
                    frame: white,
                });
            }
        }

        for (const x of w > 34 ? [-8.964, 8.982] : [1.794]) {
            let selectedIndex;

            if (x < 0) {
                selectedIndex = 2;
            } else {
                selectedIndex = i === 4 ? 3 : 1;
            }

            buildEntrance(builder, x, 0.116, y, {
                color: hazel,
                door: steel,
                index: selectedIndex,
                posts: false,
            });
        }
    } else if (i === 6) {
        surgeries(builder, -2.072, 0.917, 5.964, sign, 2);

        buildShopBay(builder, 4.039, 0.176, 3.027, 0.827, 2.672, {
            n: 3,
            id: 24,
            frame: cream,
            sill: 0.637,
        });
    }
};

const apartments = (builder, x, z, w, d, a, n, seed) => {
    const base = 4.254,
        top = base + floor * n;

    builder.pose(x, 0, z, a, () => {
        builder.box(builder.matte, clay, 0, (base + top) * 0.5, 0, w, top - base, d);

        for (const s of [-1, 1]) {
            builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () =>
                split(builder, w, base, n, seed + s * 0.279, s > 0 ? 1 : 3),
            );

            builder.pose(s * w * 0.5, 0, 0, -s * half, () =>
                split(builder, d, base, n, seed + s * 0.165, s > 0 ? 4 : 6),
            );
        }

        builder.box(builder.matte, 0x79_79_77, 0, top + 0.074, 0, w + 0.123, 0.159, d + 0.125);

        for (const innerX of [-w * 0.336, w * 0.266]) {
            builder.box(builder.matte, cream, innerX, top + 0.973, 0.066, 4.711, 2.026, 4.616);
            builder.box(builder.metal, steel, innerX, top + 2.052, 0.065, 4.791, 0.151, 4.802);
        }
    });
};

const crown = builder => {
    const {box, metal} = builder;
    const n = 28;
    const da = (2 * PI) / n;
    const base = podium - 0.167;
    const rows = 14;
    const top = base + rows * floor;
    const ring = (r, k) => [16.372 + r * Math.cos(da * k), 10.476 + r * Math.sin(da * k)];
    const outer = Array.from({length: n}, (_, i) => ring(13.71, i));
    buildGlassRoof(builder, outer, top, 0.376, steel, 0x7d_77_74);

    for (const [i, [x, z]] of outer.entries()) {
        const [u, v] = outer[(i + 1) % n],
            w = Math.hypot(u - x, v - z);

        const a = Math.atan2(z - v, x - u);

        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, a, () => {
            const band = i === 27 || i < 4 || i === 6 || i === 7;
            const glass = i >= 27 || i < 4;

            let selectedColor;

            if (band) {
                selectedColor = honey;
            } else {
                selectedColor = i === 4 || i === 26 || i === 5 || i === 25 ? brick : honey;
            }

            const face = {
                w: w + 0.023,
                h: floor,
                z: 0.073,
                tile: band || i < 24 ? wallFinish.whiteBrick : wallFinish.brick,
                seed: 3.47 + i * 0.233,
                color: selectedColor,
            };

            buildElevation(builder, {
                ...face,
                base,
                rows: rows - 2,
                n: 1,
                width: glass ? w - 0.072 : 1.621,
                kind: wallStyle.flat,
                height: glass ? 2.104 : 1.78,
            });

            if (i === 4 || i === 26) {
                box(
                    builder.matte,
                    brick,
                    0,
                    (base + top) * 0.5,
                    0.685,
                    w + 0.019,
                    top - base,
                    1.312,
                );

                buildElevation(builder, {
                    ...face,
                    base,
                    rows,
                    n: 1,
                    width: 0.936,
                    height: 1.219,
                    z: 1.373,
                    color: brick,
                    tile: wallFinish.brick,
                });
            }

            const depth = i >= 25 || i < 6 ? 1.822 : 0.23;
            const ww = w + 0.028 + 2 * depth * Math.tan(da * 0.5);
            const ledge = top - 2 * floor;
            box(builder.matte, brick, 0, top - floor, depth * 0.5, ww - 0.261, 2 * floor, depth);

            buildElevation(builder, {
                ...face,
                base: ledge,
                rows: 2,
                z: depth + 0.073,
                n: 1,
                w: ww,
                width: ww - 0.127,
                height: 1.913,
                color: clay,
                tile: wallFinish.brick,
                kind: wallStyle.flat,
            });

            for (const h of [ledge, top]) {
                box(metal, zinc, 0, h, depth * 0.49, ww, 0.209, depth + 0.488);
            }

            if (i === 6 || i === 23) {
                buildRainPipe(builder, 0, ledge, 0.168);
            }

            if (!glass) {
                return;
            }

            builder.level(441);

            for (let j = 1; j < rows - 2; j++) {
                box(metal, 0xc5_ac_87, 0, base + j * floor, 0.1, w + 0.051, 0.119, 0.161);
            }

            builder.level();
        });
    }

    builder.drum(builder.matte, brick, 16.371, top + 1.137, 10.473, 8.878, 2.272, 8.878, 20);
    builder.drum(metal, zinc, 16.371, top + 2.281, 10.473, 9.042, 0.193, 9.042, 20);
    builder.drum(metal, steel, 16.131, top + 4.68, 10.513, 0.07, 5.381, 0.064, 6);

    box(
        builder.lamp,
        builder.light(0xe7_1c_17, 1.883),
        16.134,
        top + 7.299,
        10.511,
        0.221,
        0.214,
        0.23,
    );
};

export const buildFrunze1DK2 = builder => {
    const sign = buildStoreStrips(builder, 'colosseum', [
        ['СТОМАТОЛОГИЯ', '402c25', 'fff6e8', 'ПАВЛИН'],
        ['ХЕЛИКС', '22644d', 'ddff99', 'МЕДИЦИНСКИЕ АНАЛИЗЫ'],
        'ozon',
        'ymarket',
        ['ПРОСПЕКТ', '513732', 'fff8db', 'АГЕНТСТВО НЕДВИЖИМОСТИ'],
        ['БАГЕТНАЯ МАСТЕРСКАЯ', '56362b', 'f7c773'],
        ['Синичкины радости', '523234', 'f8e696'],
    ]);

    buildArcadeShell(builder, retail, podium, brown, (i, w, y) =>
        streetRing(builder, i, w, y, sign),
    );

    // two perpendicular residential wings rise behind the low circular shopping gallery
    apartments(builder, -16.287, 13.663, 42.725, 16.478, -0.001, 15, 2.247);
    apartments(builder, 17.625, -11.694, 31.793, 16.137, -1.499, 15, 5.321);
    crown(builder);
};

export const buildFrunze1DK1 = builder => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'colosseum-wing', [
        ['ДАРЬЯЛ', '087f78', 'f7f6eb', 'СТОМАТОЛОГИЯ'],
        ['МЕДИЦИНСКИЙ ЦЕНТР', 'cc4c16', 'ffffff'],
        ['ЭСТЕТИКА МЕД', '542e43', 'fff1ef'],
        ['КЛИНИКА', '214532', 'e5ffd7'],
        ['ИНЛАБ ГЕНЕТИКС', '1f5594', 'fbffea'],
        ['ИНТЕЛЛЕКТ', '265e85', 'ffffff'],
        ['ОФИСЫ', '14558d', 'fbfcff'],
    ]);

    const base = 4.095,
        top = base + 11 * floor;

    buildArcadeShell(builder, wing, top, cream, (i, w, y) => {
        brickFace(builder, w, -0.567, base + 0.181, hazel);
        split(builder, w, base, 11, i * 2.345, i % 5);
        box(metal, zinc, 0, base, 0.179, w + 0.159, 0.094, 0.283);

        const row = (xx, k) => {
            surgeries(builder, xx, y + 0.701, 6.852, sign, k);
            buildAirConditioner(builder, xx + 4.46, y + 2.481, 0.188);
        };

        if (i === 1) {
            row(16.279, 0);
            sign(1, 7.736, y + 3.517, 0.217, 9.224, 0.715);

            buildShopBay(builder, 7.596, 0.149, 8.693, y + 0.697, 2.465, {
                n: 6,
                frame: white,
                sill: 0.641,
                id: 23,
            });

            row(-6.516, 2);
            row(-17.928, 4);
            addAddressPlate(builder, 'ФРУНЗЕ', '1Д к1', 4.058, y + 1.851, 0.337);
        } else if (i === 3) {
            row(13.581, 5);
            row(-4.52, 6);

            buildShopBay(builder, -12.432, 0.158, 5.417, y + 0.748, 2.576, {
                n: 4,
                frame: white,
                id: 11,
                sill: 0.764,
            });
        } else if (i === 6 || i === 8) {
            for (const x of [-11.311, 11.337]) {
                buildEntrance(builder, x, 0.128, y, {
                    index: (i === 8 ? 1 : 3) + (x > 0 ? 1 : 0),
                    color: hazel,
                    door: 0x53_60_64,
                    posts: false,
                });

                for (const s of [-1, 1]) {
                    buildShopBay(builder, x + s * 4.841, 0.164, 2.841, y + 0.642, 2.465, {
                        n: 3,
                        sill: 0.623,
                        frame: white,
                        id: 11,
                        transom: 0,
                    });
                }
            }
        }
    });

    for (const x of [-36.646, -12.961, 13.585, 39.282]) {
        box(builder.matte, 0xc9_ae_8e, x, top + 1.121, 0.189, 5.819, 2.546, 4.611);
        box(metal, 0x63_58_52, x, top + 2.431, 0.161, 6.04, 0.186, 4.898);

        for (const dx of [-1.829, -0.365, 0.954]) {
            box(metal, steel, x + dx, top + 1.531, 2.564, 0.943, 0.702, 0.248);
        }
    }
};
