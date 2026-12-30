import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildChainLetters,
    buildPharmacySign,
    birdGlass,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildPyaterochkaPoster} from '../suvorova/pyaterochka.js';

import {paradPlanetSections} from './parad-planet-outline.js';
import {
    PARAD_PLANET_ARCADE_HEIGHT,
    PARAD_PLANET_FLOOR_HEIGHT,
    getParadPlanetFloorLevel,
    getParadPlanetExposedWalls,
    paradPlanetPortals,
    paradPlanetArcadeBays,
    findNearestParadPlanetEntrance,
    getParadPlanetEdges,
    getWidestParadPlanetEdge,
} from './parad-planet-plan.js';

const white = 0xe6_e8_ed;
const slate = 0x50_56_64;
const trim = 0x33_3a_45;
const steel = 0xa8_af_bd;
const {PI} = Math;

const flats = (builder, side) => {
    const {w, x, z, a, low, high, party, c} = side;

    if (high <= low || w < 0.003) {
        return;
    }

    const n = Math.max(1, Math.round(w / 3.447));
    const dx = w / n;
    const width = dx < 1.43 ? 0 : Math.min(3.43, dx - 0.725);
    const seed = Math.abs(Math.sin(x * 5.037 - z * 1.299));

    let inner;

    if (x < -78) {
        inner = z < 1 && c > 0.62;
    } else if (x > 81) {
        inner = x < 116 && Math.abs(z) < 32.69;
    } else {
        inner = z < -24 ? c > 0.5 : c < -0.52;
    }

    let tone;

    if (x > 85) {
        tone = z < 0 ? 0xc8_63_3f : 0x9e_4f_37;
    } else {
        tone = x < -41 ? 0xcd_7b_4c : 0xdb_63_2c;
    }

    const stair = inner && Math.cos(x * 0.256 + z * 0.03) > 0.77;
    const start = z < 0 ? 73 - x : 58 + x;

    builder.pose(x, 0, z, a, () => {
        if (party) {
            const k = w > 13 ? 1 : 0;

            const basic = {
                base: getParadPlanetFloorLevel(low),
                h: PARAD_PLANET_FLOOR_HEIGHT,
                rows: high - low,
                color: white,
                tile: wallFinish.render,
                kind: wallStyle.porcelain,
                seed,
            };

            buildElevation(builder, {...basic, w, width: 0});

            if (k) {
                buildElevation(builder, {
                    ...basic,
                    x: w * 0.329,
                    z: 0.047,
                    w: 1.829,
                    width: 1.07,
                    height: 1.574,
                    color: steel,
                });
            }
        } else {
            const data = {
                w,
                width,
                h: PARAD_PLANET_FLOOR_HEIGHT,
                n,
                height: 2.012,
                tile: wallFinish.render,
                seed,
            };

            if (low === 1) {
                buildElevation(builder, {
                    ...data,
                    base: PARAD_PLANET_ARCADE_HEIGHT,
                    kind: wallStyle.porcelain,
                    color: inner ? tone : slate,
                    width: width * 0.955,
                });
            }

            const b = Math.max(2, low);

            if (high > b) {
                buildElevation(builder, {
                    ...data,
                    base: getParadPlanetFloorLevel(b),
                    rows: high - b,
                    color: inner ? tone : white,
                    kind: inner ? wallStyle.planetCourt : wallStyle.planet,
                    course: inner ? b - 2 : start - w * 0.5 + 4.31 * (b - 2),
                });
            }

            if (stair && w > 6.873) {
                const mid = (n > 2 ? 1.5 : 1) * dx - w * 0.5;

                buildElevation(builder, {
                    x: mid,
                    z: 0.013,
                    w: dx + 0.047,
                    width: dx * 0.72,
                    height: 1.862,
                    base: getParadPlanetFloorLevel(low),
                    h: PARAD_PLANET_FLOOR_HEIGHT,
                    rows: high - low,
                    kind: wallStyle.porcelain,
                    tile: wallFinish.render,
                    color: 0xe9_e9_e9,
                    seed: seed + 0.71,
                });
            }

            if (width > 1.317) {
                builder.level(333);

                for (let i = 0; i < n; i++) {
                    for (let row = low; row < high; row++) {
                        if ((i + row + Math.floor(seed * 11)) % 3 !== (inner ? 1 : 0)) {
                            continue;
                        }

                        const u = (i + 0.5) * dx - 0.5 * w + (row % 2 ? 1 : -1) * 0.434;
                        const y = getParadPlanetFloorLevel(row) + 0.219;

                        let tint;

                        if (inner) {
                            tint = row > 6 ? white : 0xb7_6f_50;
                        } else {
                            tint = row % 5 === 3 ? 0x53_6e_99 : white;
                        }

                        builder.box(builder.metal, tint, u, y, 0.254, 0.934, 0.577, 0.504);

                        builder.box(
                            builder.matte,
                            0x70_77_81,
                            u,
                            y - 0.296,
                            0.231,
                            0.953,
                            0.064,
                            0.513,
                        );
                    }
                }

                builder.level();
            }
        }

        const top = getParadPlanetFloorLevel(high);
        builder.box(builder.matte, white, 0, top + 0.292, -0.059, w + 0.026, 0.598, 0.134);
        builder.box(builder.metal, steel, 0, top + 0.601, -0.051, w + 0.115, 0.065, 0.201);
    });
};

const roof = (builder, part) => {
    const [id, k, loop] = part;
    const top = getParadPlanetFloorLevel(k);
    buildGlassRoof(builder, loop, top + 0.067, 0.139, white, 0x80_86_89);

    for (const e of getParadPlanetExposedWalls(part)) {
        flats(builder, e);
    }

    if (id === 58) {
        const e = getParadPlanetEdges(loop)[0];

        builder.box(
            builder.matte,
            slate,
            e.x + e.s * 1.159,
            getParadPlanetFloorLevel(4) + 0.034,
            e.z - e.c * 1.159,
            e.w + 0.013,
            0.129,
            2.411,
            e.a,
        );
    }

    if (k < 7) {
        return;
    }

    const e = getWidestParadPlanetEdge(loop);

    const x = e.x + e.s * 7.616,
        z = e.z - e.c * 7.616;

    const w = Math.min(7.167, e.w * 0.385);

    builder.pose(x, 0, z, e.a, () => {
        builder.box(builder.matte, 0xc3_c6_c6, 0, top + 0.897, 0, w, 1.763, 4.522);
        builder.box(builder.metal, 0x64_69_72, 0, top + 1.822, 0, w + 0.358, 0.14, 4.787);

        for (const d of [-1, 1]) {
            builder.box(
                builder.metal,
                trim,
                d * w * 0.216,
                top + 1.103,
                2.273,
                0.697,
                0.614,
                0.084,
            );

            builder.box(
                builder.metal,
                steel,
                d * 0.31 * w,
                top + 1.422,
                -4.171,
                1.136,
                2.771,
                1.07,
            );

            builder.box(
                builder.metal,
                slate,
                d * 0.31 * w,
                top + 2.826,
                -4.171,
                1.421,
                0.163,
                1.362,
            );
        }
    });
};

const arch = (builder, g, i) => {
    const {x, z, a, r, k, half} = g;
    const {box, metal, lamp, light, matte} = builder;
    const cap = getParadPlanetFloorLevel(k) - 0.113;
    const y = builder.ground(x, z);
    const h = PARAD_PLANET_ARCADE_HEIGHT - y;
    const span = half * 2;

    builder.pose(x, 0, z, a, () => {
        box(
            matte,
            k === 1 ? 0x76_78_81 : 0xb0_b6_c1,
            0,
            cap + 0.063,
            0,
            r * 2 + 0.173,
            0.138,
            span + 0.022,
        );

        for (const s of [-1, 1]) {
            const l = span - 2.753;
            const t = r * s + s * 0.085;
            box(matte, slate, t, y + h * 0.5 - 0.271, 0, 0.187, h + 0.496, l + 0.113);

            builder.pose(s * r, y, 0, s * PI * 0.5, () => {
                buildShopInterior(
                    builder,
                    i % 2 ? 6 : 25,
                    0,
                    h * 0.48,
                    0.029,
                    l - 0.081,
                    h - 0.582,
                    0,
                    0,
                    1.5,
                    0xa9_ac_b4,
                );

                for (const innerY of [0.244, 2.727, h - 0.213]) {
                    box(metal, steel, 0, innerY, 0.057, l, 0.088, 0.127);
                }

                const n = Math.ceil(l / 1.591);

                for (let j = 0; j <= n; j++) {
                    box(metal, steel, l * (j / n - 0.5), h * 0.5, 0.062, 0.071, h, 0.091);
                }
            });

            if (k > 1) {
                builder.pose(s * r, PARAD_PLANET_ARCADE_HEIGHT, 0, s * PI * 0.5, () => {
                    buildElevation(builder, {
                        z: 0.009,
                        w: span,
                        h: PARAD_PLANET_FLOOR_HEIGHT,
                        rows: k - 1,
                        n: 3,
                        width: 1.611,
                        height: 1.848,
                        kind: wallStyle.porcelain,
                        tile: wallFinish.render,
                        color: slate,
                    });
                });

                for (const d of [-1, 1]) {
                    box(
                        matte,
                        trim,
                        t,
                        y + h * 0.5 - 0.342,
                        d * (half - 0.667),
                        0.218,
                        h + 0.666,
                        1.609,
                    );
                }
            }
        }

        if (k === 1) {
            for (const d of [-1, 0, 1]) {
                box(metal, trim, 0, cap - 0.083, d * half * 0.683, 0.933, 0.159, 0.413);
                box(lamp, light(0xff_f3_cf), 0, cap - 0.175, d * half * 0.683, 0.848, 0.032, 0.347);
            }
        }
    });

    const markers = [];

    for (const s of [-1, 1]) {
        for (const v of [-1, 1]) {
            const u = s * (r - 0.417);
            const d = v * (half - 1.248);
            markers.push([x + u * g.c - d * g.s, z + u * g.s + d * g.c]);
        }
    }

    buildStreetPoles(builder, markers, 0.829, true);
};

// signed fronts are assigned to the nearest opening on the street, separate from the flats' letterboxes
const shops = [
    [-101, -49, 'chizh', 17],
    [-112, -48, 'fix', 25],
    [38, -49, 'cityDrug', 2],
    [32, -49, 'berries', 24],
    [115, 38, 'five', 16],
    [108, 42, 'ozon', 24],
    [131, 13, 'wine', 17],
    [133, 0, 'breakfast', 23],
    [132, -9, 'florist', 15],
    [-69, 14, 'fox', 25],
    [-24, 25, 'emperor', 25],
    [-18, 26, 'air', 6],
    [13, -49, 'picnic', 17],
    [6, -49, 'home', 25],
    [-48, -49, 'happy', 17],
    [104, -44, 'wonder', 6],
];

const tenants = new Map(
    shops.map(([x, z, key, id]) => [findNearestParadPlanetEntrance(x, z), {key, id}]),
);

const signs = [
    ['АРОМАТНЫЙ МИР', '562026', 'ffffed', 'ВИННЫЙ СУПЕРМАРКЕТ'],
    ['ЗАВТРАК В ПОСТЕЛЬ', '313139', 'f2ebdd', 'КОФЕ  ·  ЗАВТРАКИ'],
    ['ЦВЕТЫ   АМОР', '31333e', 'f4eee8'],
    ['MISTER FOX', 'fcedd8', 'c75323'],
    ['МАЛЕНЬКИЙ ИМПЕРАТОР', '50418c', 'fff1cd', 'ДЕТСКИЙ КЛУБ'],
    ['ВОЗДУХ', 'd9eae9', '2e4462', 'СТУДИЯ'],
    ['ПИКНИК', '8f1b1b', 'f6edda'],
    ['ВСЁ ДЛЯ ДОМА', 'f6f5ea', '216a30'],
    ['HAPPY', '8c3657', 'fffaf1'],
    ['WONDERLAND', '66989a', 'f7eeea'],
];

const extras = [
    'wine',
    'breakfast',
    'florist',
    'fox',
    'emperor',
    'air',
    'picnic',
    'home',
    'happy',
    'wonder',
];

const columnNos = new Map(
    [
        [-84, -49, 1],
        [-29, -49, 2],
        [13, -49, 3],
        [38, -49, 4],
        [91, -48, 5],
        [130, -17, 6],
        [127, 24, 7],
        [120, 33, 8],
        [30, 37, 9],
        [-18, 26, 10],
        [-49, 19, 11],
    ].map(([x, z, i]) => [findNearestParadPlanetEntrance(x, z), i]),
);

const numbers = (builder, no, x, y, z, width) => {
    const n = String(no);

    const m = builder.graphic(
        'planets-numbers',
        704,
        240,
        ctx => {
            ctx.fillStyle = '#fffbec';
            ctx.textAlign = 'center';
            ctx.font = 'bold 174px Arial';

            for (let i = 1; i <= 11; i++) {
                ctx.fillText(String(i), 64 * i - 32, 210, 61);
            }
        },
        true,
    );

    const w = n.length > 1 ? width * 1.516 : width;
    const u = (no - 1) / 11;
    const v = no / 11;
    const l = x - 0.5 * w;
    const r = x + 0.5 * w;

    builder.skin(m, builder.light(0xff_ff_ff, 0.853), [
        [
            [l, y - 0.584, z, u, 0],
            [r, y - 0.584, z, v, 0],
        ],
        [
            [l, y + 0.583, z, u, 1],
            [r, y + 0.583, z, v, 1],
        ],
    ]);

    builder.box(builder.metal, 0x0d_57_96, x, y + 0.715, z - 0.007, width * 1.33, 0.217, 0.037);
};

const colonnade = (builder, bay, sign) => {
    const {x, z, a, w, inset, no} = bay;
    const {metal, box, matte, light, lamp} = builder;
    const y = builder.ground(x, z);
    const h = PARAD_PLANET_ARCADE_HEIGHT - y;
    const cv = columnNos.get(bay);
    const store = tenants.get(bay);
    const key = store?.key;
    const bird = key === 'chizh' || (x < -113 && z < -29 && x > -131);
    const five = key === 'five';
    const entrance = no || store;
    const n = Math.max(2, Math.round((w - 0.149) / 1.238));

    const door =
        entrance || (w > 4.53 && Math.sin(x * 0.72) > 0.193) ? Math.floor((n - 1) * 0.5) : -1;

    const getFallbackShopId = () => {
        if (no) {
            return 6;
        }

        return Math.cos(x * 17 + z) > 0.411 ? 6 : 25;
    };

    const id = store?.id ?? getFallbackShopId();

    builder.pose(x, y, z, a, () => {
        const v = -inset;
        box(matte, 0x84_89_91, 0, h + 0.016, -inset * 0.65, w + 0.092, 0.089, inset * 1.3 + 0.012);
        box(matte, slate, 0, h * 0.5 - 0.154, v - 0.201, w + 0.118, h + 0.281, 0.364);

        if (w < 1.38) {
            return;
        }

        if (bird) {
            birdGlass(builder, 0, v + 0.037, w - 0.082, 0.027, h - 0.217, {
                n,
                door: key ? door : -1,
            });
        } else {
            buildShopBay(builder, 0, v + 0.037, w - 0.089, 0.026, h - 0.215, {
                n,
                id,
                door,
                frame: five ? 0x16_8b_52 : 0xd9_dc_e0,
                leaves: five ? 2 : 1,
                transom: 2.495,
                sill: no ? 0.094 : 0.192,
                tint: entrance ? 0xc2_cb_cd : 0x85_8e_91,
            });
        }

        const t = -w * 0.5 + 0.304;

        if (w > 2.43) {
            const size = cv ? 0.837 : 0.597;
            box(matte, slate, t, h * 0.5 - 0.167, -0.411, size, h + 0.334, 0.786);
            box(metal, trim, t, h - 0.183, -0.411, size + 0.142, 0.261, 0.939);
            box(builder.granite, trim, t, 0.123, -0.411, size + 0.05, 0.654, 0.826);

            if (cv) {
                numbers(builder, cv, t, h * 0.494, 0.022, 0.457);
            }
        }

        for (const s of [-1, 1]) {
            box(metal, steel, s * (w * 0.5 - 0.037), h * 0.5, v + 0.061, 0.097, h, 0.249);
        }

        if (no) {
            const u = w * ((door + 0.5) / n - 0.5);
            box(matte, trim, u, h * 0.5, v + 0.102, w / n + 0.293, h - 0.084, 0.154);

            buildShopBay(builder, u, v + 0.192, w / n + 0.051, 0.013, h - 0.096, {
                n: 1,
                id: 6,
                door: 0,
                sill: 0.075,
                frame: white,
            });

            numbers(builder, no, t, h * 0.5, 0.029, 0.357);
            box(metal, 0x24_28_33, u + (w / n) * 0.647, 1.31, v + 0.156, 0.195, 0.349, 0.16);
        }

        if (entrance) {
            box(metal, trim, 0, h - 0.245, -0.46, 0.969, 0.16, 0.347);
            box(lamp, light(0xff_ed_c4), 0, h - 0.34, -0.46, 0.937, 0.054, 0.308);
        }

        if (!key) {
            return;
        }

        const width = Math.min(w - 1.239, 5.384);
        const front = v + 0.303;

        if (five) {
            buildChainLetters(builder, 'five', 0, h + 0.297, 0.066, width, 0.799);

            for (let j = 0; j < 2; j++) {
                buildPyaterochkaPoster(
                    builder,
                    j,
                    -w * 0.5 + ((0.57 + j) * w) / n,
                    1.453,
                    front,
                    0.843,
                    1.185,
                );
            }

            box(metal, 0x00_75_3d, 0, 2.482, v + 0.285, (2 * w) / n + 0.167, 0.211, 0.672);
        } else if (key === 'fix') {
            buildChainLetters(builder, key, 0.053, h - 0.813, front, width, 0.8, 'ffffff');
        } else if (key === 'chizh') {
            buildChizhikSign(builder, 0, h - 0.824, front, width, 0.818, false);
        } else if (key === 'cityDrug') {
            buildPharmacySign(builder, 0.116, h - 0.916, front, width, 0.862);
        } else if (key === 'berries' || key === 'ozon') {
            buildChainLetters(builder, key, 0.11, h - 0.788, front, width, 0.769);
        } else {
            sign(
                extras.indexOf(key),
                0,
                key === 'florist' ? h + 0.242 : h - 0.896,
                key === 'florist' ? 0.152 : front,
                width,
                0.728,
            );
        }
    });
};

const shelters = builder => {
    const timber = 0xb1_87_5e;
    const seat = 0x9b_6b_46;
    const {box, metal, matte} = builder;

    for (const x of [65.21, 74.29]) {
        const z = -11.284;
        const y = builder.ground(x, z);

        builder.pose(x, y, z, -0.483, () => {
            for (let i = 0; i < 15; i++) {
                const d = (i - 7) * 0.17;

                for (const s of [-1, 1]) {
                    box(matte, timber, s * 1.014, 1.179, d, 0.144, 2.684, 0.145);
                }

                box(matte, timber, 0, 2.47, d, 2.216, 0.143, 0.15);
            }

            for (const s of [-1, 1]) {
                box(metal, slate, s * 0.807, 0.162, 0.443, 0.077, 0.614, 0.682);
            }

            for (let i = 0; i < 5; i++) {
                box(matte, seat, 0, 0.49, 0.143 + i * 0.161, 1.969, 0.095, 0.147);
            }

            box(matte, timber, 0, 0.942, 0.778, 1.967, 0.365, 0.095);
        });
    }
};

// the courtyard play surface has concentric coloured rings on the rubber
const playOrbit = builder => {
    const {skin, matte, ground} = builder;
    const bands = [0x35_47_73, 0xd3_98_34, 0x31_58_8b, 0x98_45_33];

    const x = 90.276,
        z = -5.929;

    for (let j = 0; j < 4; j++) {
        const rows = [];

        for (const r of [
            [0.012, 4.478],
            [4.478, 6.879],
            [6.879, 9.174],
            [9.174, 11.539],
        ][j]) {
            const row = [];

            for (let n = 0; n <= 48; n++) {
                const a = (n * PI) / 24,
                    x1 = x + Math.sin(a) * r,
                    z1 = z + Math.cos(a) * r;

                row.push([x1, ground(x1, z1) - 0.012, z1]);
            }

            rows.push(row);
        }

        skin(matte, bands[j], rows, true);
    }
};

export const buildParadPlanetApartments = builder => {
    for (const part of paradPlanetSections) {
        roof(builder, part);
    }

    for (const [i, g] of paradPlanetPortals.entries()) {
        arch(builder, g, i);
    }

    const sign = buildStoreStrips(builder, 'legostaeva-8', signs);

    for (const bay of paradPlanetArcadeBays) {
        colonnade(builder, bay, sign);
    }

    playOrbit(builder);
    shelters(builder);
};

const paradPlanetGarageHigh = x => 3.346 - 0.25 * x;

export const buildParadPlanetGarage = builder => {
    const ring = [
        [-7.83, 6.58],
        [-7.9, -0.54],
        [-5.94, -3.71],
        [-3.31, -5.82],
        [-0.16, -6.58],
        [2.8, -6.01],
        [5.13, -4.49],
        [6.82, -2.22],
        [7.8, 0.11],
        [7.9, 2.51],
        [7.06, 4.58],
        [5.92, 6.58],
    ];

    const {skin, rod, box, metal, matte} = builder;

    for (const [i, [x, z]] of ring.entries()) {
        const [u, v] = ring[(i + 1) % ring.length],
            w = Math.hypot(u - x, v - z);

        const tint = i % 2 ? 0x87_8a_92 : 0x85_87_8d;

        skin(matte, tint, [
            [
                [u, -0.327, v],
                [x, -0.327, z],
            ],
            [
                [u, paradPlanetGarageHigh(u), v],
                [x, paradPlanetGarageHigh(x), z],
            ],
        ]);

        skin(metal, 0x67_69_6e, [
            [
                [0, paradPlanetGarageHigh(0), 0],
                [0, paradPlanetGarageHigh(0), 0],
            ],
            [
                [u, paradPlanetGarageHigh(u), v],
                [x, paradPlanetGarageHigh(x), z],
            ],
        ]);

        rod(
            metal,
            steel,
            [x, paradPlanetGarageHigh(x), z],
            [u, paradPlanetGarageHigh(u), v],
            0.143,
            0.161,
        );

        const n = Math.max(1, Math.round(w / 2.468));

        for (let j = 0; j < n; j++) {
            const ux = x + ((u - x) * j) / n,
                vz = z + ((v - z) * j) / n;

            rod(metal, slate, [ux, -0.182, vz], [ux, paradPlanetGarageHigh(ux), vz], 0.029, 0.026);
        }

        for (let h = 0.708; h < 5.4; h += 0.94) {
            const a = paradPlanetGarageHigh(x) - h,
                b = paradPlanetGarageHigh(u) - h;

            if (a <= 0 && b <= 0) {
                continue;
            }

            const t = a / (a - b);
            const point = k => [x + (u - x) * k, h, z + (v - z) * k];
            rod(metal, slate, point(a > 0 ? 0 : t), point(b > 0 ? 1 : t), 0.027, 0.023);
        }
    }

    const x = -3.205,
        z = 6.602;

    buildShutter(builder, x, z, 3.713, -0.041, 2.854, 0xcc_cf_d6);

    for (const side of [-1, 1]) {
        box(metal, white, x + side * 1.899, 1.387, z + 0.171, 0.121, 2.991, 0.258);
        box(matte, 0x5b_5e_62, x + side * 0.596, 1.397, z + 0.107, 0.023, 2.709, 0.031);
    }

    for (let i = 1; i <= 5; i++) {
        box(metal, steel, x, i * 0.459, z + 0.099, 3.684, 0.018, 0.033);
    }

    box(matte, 0x45_46_4b, x - 0.459, 0.943, z + 0.118, 0.196, 0.041, 0.087);
    box(metal, white, x, 2.848, z + 0.152, 3.925, 0.137, 0.292);

    const label = buildStoreStrips(builder, 'legostaeva-garage', [
        ['МАШИНЫ НЕ ПАРКОВАТЬ!', 'f1eddf', 'b11914'],
    ]);

    label(0, x, 2.486, z + 0.307, 2.871, 0.417, 0.128);
};

export const buildParadPlanetSubstation = (builder, building) => {
    const {matte, metal, box} = builder;
    const {w} = building;
    const {l} = building;
    const h = building.height - 0.177;
    const a = l * 0.5;
    box(matte, 0xca_c9_c6, 0, h * 0.5 - 0.211, 0, w, h + 0.423, l);
    box(builder.granite, 0x49_49_50, 0, 0.151, 0, w + 0.089, 0.714, l + 0.086);
    box(metal, 0x45_3e_3c, 0, h + 0.067, 0, w + 0.316, 0.153, l + 0.322);

    const label = buildStoreStrips(builder, 'legostaeva-power', [
        ['⚡  ОПАСНО', 'f9c51a', '251d17'],
    ]);

    for (const s of [-1, 1]) {
        buildShutter(builder, 1.347 * s, a + 0.052, 1.833, 0.166, h - 0.57, 0x60_58_5a);
        label(0, 1.347 * s, 1.717, a + 0.226, 0.722, 0.218, 0.019);
        box(matte, trim, s * w * 0.5, 1.933, -0.404, 0.095, 1.135, 1.478);

        for (let i = 0; i < 8; i++) {
            box(
                metal,
                0x71_69_68,
                s * (w * 0.5 + 0.044),
                1.469 + i * 0.136,
                -0.404,
                0.104,
                0.057,
                1.486,
            );
        }
    }
};
