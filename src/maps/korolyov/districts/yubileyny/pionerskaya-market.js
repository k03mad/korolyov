import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {
    buildShopBay,
    fanlight,
    buildArcadeShell,
} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShutter,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

import {buildRaisedShopSteps, buildShopGable} from './shops.js';

const {PI} = Math,
    sides = [-1, 1];

const gold = 0xe6_a1_3e;
const ochre = 0xc3_77_2b;
const red = 0x9c_51_45;
const milk = 0xee_e7_d7;
const dark = 0x3c_39_37;
const alloy = 0xbc_be_bb;
const teal = 0x42_99_8c;
const stone = 0xb0_a9_9b;
const brass = 0xb5_7d_4f;
const plum = 0x85_29_38;

const row = (points, dx) => points.map(([v, r]) => [dx, r, v]);

// two joined barrel vaults with different radii cover the bend in the stall row
const barrel = (builder, x, z, w, d, y, h) => {
    const {box, metal, matte, line, level} = builder;
    const rim = [];
    const base = [];
    const profile = [];
    const roof = teal;

    for (let i = 0; i < 17; i++) {
        const a = PI * (i / 16 - 0.5),
            v = z + Math.sin(a) * d * 0.5;

        rim.push([v, y + Math.cos(a) * h]);
        base.push([v, y - 0.186]);
        profile.push([v, y + Math.cos(a) * h - 0.104]);
    }

    for (const s of sides) {
        const u = x + s * (w * 0.5 - 0.155);

        const lower = row(base, u),
            upper = row(profile, u);

        builder.skin(matte, gold, s > 0 ? [upper, lower] : [lower, upper]);
        line(metal, 0x33_7d_77, row(rim, x + s * w * 0.5), 0.152, 0.152);
    }

    for (let i = 0; i < 16; i++) {
        const [v, u] = rim[i],
            [a, b] = rim[i + 1];

        box(
            metal,
            roof,
            x,
            (u + b) * 0.5,
            (v + a) * 0.5,
            w,
            0.148,
            Math.hypot(a - v, b - u) + 0.043,
            0,
            Math.atan2(u - b, a - v),
        );
    }

    level(116);

    for (let i = 0; i <= Math.floor(w / 0.627); i++) {
        const u = x + w * (i / Math.floor(w / 0.627) - 0.5);

        line(
            metal,
            roof,
            rim.map(([v, t]) => [u, t + 0.086, v]),
            0.018,
            0.027,
        );
    }

    level();
};

export const buildPionerskayaFruitStalls = builder => {
    const {box, metal, level, light, lamp} = builder;

    const sign = buildStoreStrips(builder, 'пионерская-у-рынка', [
        ['ФармаТ', '15823f', 'fcffdf', 'аптека'],
        ['ОВОЩИ  ФРУКТЫ', '4d7731', 'fff1cf'],
        ['ПРОДУКТЫ', 'd78a28', 'fffbe3'],
        ['АВТОЗАПЧАСТИ', 'eace6f', '703c2b'],
    ]);

    const loop = [
        [-13.91, -5.058],
        [-3.711, -5.059],
        [-3.711, -1.647],
        [13.93, -1.647],
        [13.93, 5.059],
        [-13.916, 5.057],
    ];

    buildArcadeShell(
        builder,
        loop,
        3.535,
        gold,
        (i, w) => {
            box(metal, 0x78_4c_35, 0, 0.063, 0.045, w, 0.429, 0.106);
            box(metal, ochre, 0, 3.372, 0.114, w + 0.038, 0.139, 0.174);
            level(157);

            for (let j = 0; j < 21; j++) {
                box(metal, 0xd1_8c_33, 0, 0.231 + j * 0.16, 0.024, w, 0.021, 0.023);
            }

            level();

            if (i === 2 && w > 13) {
                buildWallMountedAcUnit(builder, 5.416, 2.638, 0.135);
                buildShutter(builder, 0, 0.111, 1.311, 0.088, 2.267, dark);
            }

            if (i !== 4) {
                return;
            }

            for (const x of [
                -12.342, -9.775, -7.21, -4.619, -2.051, 0.514, 3.078, 5.649, 8.225, 10.781, 12.926,
            ]) {
                if (x === 0.514 || x === -9.775 || x === -2.051 || x === 10.781) {
                    buildRecessedEntry(builder, x, 0.178, 0.117, 1.319, 2.314, milk);
                    box(builder.granite, alloy, x, 0.062, 0.243, 1.364, 0.217, 0.437);
                } else {
                    const r = x > 12 ? 1.269 : 1.824;

                    fanlight(builder, x, 0.103, r, 0.517, 2.446, {
                        n: 3,
                        id: x > 0 ? 0 : 4,
                        base: 1.538,
                        tint: 0xd9_d3_bb,
                        edge: milk,
                        rail: 0.61,
                    });

                    if (x > 1) {
                        level(107);

                        let displayType;

                        if (x > 8) {
                            displayType = 13;
                        } else {
                            displayType = x > 5 ? 9 : 8;
                        }

                        buildShowcase(builder, displayType, x, 1.271, 0.124, r - 0.11, 1.337);

                        level();
                    }
                }
            }

            sign(3, -5.897, 2.671, 0.253, 1.103, 0.54);
            sign(0, -0.661, 3.014, 0.263, 3.967, 0.579);
            sign(2, 7.53, 3.009, 0.263, 3.726, 0.541);
            sign(1, 11.876, 3.01, 0.263, 3.466, 0.577);

            for (const s of sides) {
                const color = light(0x41_fb_75, 1.018);

                box(
                    lamp,
                    color,
                    1.641,
                    3.088,
                    0.566,
                    s > 0 ? 0.293 : 0.882,
                    s > 0 ? 0.876 : 0.284,
                    0.123,
                );
            }

            for (const x of [-9.798, 0.489, 10.776]) {
                box(lamp, light(0xff_e6_ad, 0.82), x, 3.496, 0.408, 1.381, 0.051, 0.217);
            }
        },
        ochre,
    );

    barrel(builder, -8.849, 0.158, 10.589, 11.021, 3.505, 1.421);
    barrel(builder, 5.124, 1.981, 18.015, 7.874, 3.496, 1.221);

    const u = 12.398,
        v = 5.684;

    box(metal, brass, u, 1.196, v, 0.052, 2.508, 0.052);
    box(builder.matte, 0x84_55_2f, u, 0.463, v, 2.217, 0.921, 0.746);
    level(116);

    for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 6; i++) {
            builder.orb(
                builder.matte,
                [0xca_43_1f, 0x78_90_37, 0xe2_9d_3b][(j + i) % 3],
                u + 0.312 * (i - 2.5),
                0.959 + 0.038 * Math.cos(i),
                v + (j - 1) * 0.178,
                0.137,
                0.137,
                0.123,
                7,
            );
        }
    }

    for (const a of sides) {
        box(metal, 0xff_d4_69, u, 2.319, v + 0.394 * a, 2.727, 0.083, 0.941, 0, 0.459 * a);
        box(metal, 0xe2_a4_38, u, 2.047, v + 0.798 * a, 2.732, 0.191, 0.047);
    }

    level();
};

const halfCanopy = (builder, u, v, width, y) => {
    const {box, metal} = builder;
    const rib = [];

    for (let i = 0; i <= 9; i++) {
        const a = (PI * 0.5 * i) / 9;
        rib.push([v + Math.sin(a) * 0.867, y + Math.cos(a) * 0.748]);
    }

    for (let i = 0; i < 9; i++) {
        const [a, b] = rib[i],
            [c, d] = rib[i + 1];

        box(
            metal,
            plum,
            u,
            (b + d) * 0.5,
            (a + c) * 0.5,
            width,
            0.065,
            Math.hypot(a - c, b - d) + 0.017,
            0,
            Math.atan2(b - d, c - a),
        );
    }

    box(metal, plum, u, y - 0.074, v + 0.877, width + 0.02, 0.17, 0.061);

    for (const s of sides) {
        builder.line(
            metal,
            brass,
            rib.map(([z, r]) => [u + s * 0.5 * width, r, z]),
            0.048,
        );
    }
};

export const buildLozhkaBakery = builder => {
    const {box, metal, pose, matte} = builder;
    const tile = 0x60_48_47;
    const w = 15.373;
    const d = 14.615;

    const sign = buildStoreStrips(builder, 'Ложка-Ложка', [
        ['ЛОЖКА  ◉  ЛОЖКА', 'ef7319', 'fff8ef', 'еда и выпечка'],
        ['ШАУРМА', '5f3031', 'fff4d3'],
        ['ПЕРИОДИЧЕСКАЯ  ПЕЧАТЬ', '463632', 'efe8c2'],
    ]);

    box(matte, red, 0, 2.971, 0, w, 7.769, d);
    buildGabledRoof(builder, w + 0.511, d + 0.619, 6.795, 8.518, tile, stone, true);

    for (const s of sides) {
        for (const end of [false, true]) {
            const len = end ? d : w;

            let selectedRotation;

            if (end) {
                selectedRotation = -s * PI * 0.5;
            } else {
                selectedRotation = s > 0 ? 0 : PI;
            }

            pose(end ? s * w * 0.5 : 0, 0, end ? 0 : s * d * 0.5, selectedRotation, () => {
                buildElevation(builder, {
                    w: len,
                    x: 0,
                    z: 0.021,
                    base: 0.048,
                    h: 3.329,
                    rows: 2,
                    n: 5,
                    kind: wallStyle.flat,
                    width: 0,
                    color: 0xce_80_70,
                    tile: wallFinish.clinker,
                });

                box(metal, milk, 0, 6.694, 0.088, len + 0.172, 0.233, 0.231);
                box(metal, stone, 0, 3.571, 0.099, len + 0.198, 0.187, 0.219);
                box(builder.granite, brass, 0, 0.189, 0.085, len + 0.136, 0.628, 0.157);

                if (!end && s > 0) {
                    return;
                }

                buildElevation(builder, {
                    x: 0,
                    z: 0.064,
                    w: len,
                    base: 3.696,
                    h: 2.887,
                    rows: 1,
                    n: 5,
                    width: 1.563,
                    height: 1.798,
                    kind: wallStyle.flat,
                    color: 0xcd_78_66,
                    tile: wallFinish.clinker,
                });

                for (const x of [-4.47, 0.038, 4.517]) {
                    buildShutter(builder, x, 0.153, 2.149, 0.827, 1.997, 0x60_42_37, true);
                }
            });
        }
    }

    const u = -1.783,
        v = 7.343;

    box(builder.brick, red, u, 3.324, v, 7.214, 7.518, 0.547);
    buildShopGable(builder, u, v + 0.324, 7.207, 6.799, 8.73, red, tile, 7.882);

    fanlight(builder, u, v + 0.39, 2.019, 4.327, 2.948, {
        n: 2,
        id: 4,
        base: 1.966,
        edge: milk,
        rail: 0.663,
    });

    for (const r of [1.32, 1.529]) {
        builder.line(
            builder.matte,
            0x89_44_35,
            Array.from({length: 19}, (_, i) => [
                u - r * Math.cos((i * PI) / 18),
                6.204 + r * Math.sin((i * PI) / 18),
                v + 0.397,
            ]),
            0.134,
            0.199,
        );
    }

    for (const s of sides) {
        fanlight(builder, u + s * 2.731, v + 0.407, 0.924, 4.281, 1.752, {
            n: 2,
            id: 3,
            base: 1.233,
            edge: milk,
            rail: 0.721,
        });
    }

    buildShopBay(builder, 4.617, v + 0.089, 4.593, 4.184, 1.986, {
        n: 5,
        id: 4,
        frame: milk,
        sill: 0.023,
    });

    for (const x of [-6.592, 2.348, 5.796]) {
        const lozhkaBakeryWidth = x < 0 ? 1.957 : 3.026;
        buildShutter(builder, x, v + 0.496, lozhkaBakeryWidth, 1.116, 1.673, 0x63_3f_36, true);
        box(matte, stone, x, 1.044, v + 0.537, lozhkaBakeryWidth + 0.226, 0.133, 0.387);
        halfCanopy(builder, x, v + 0.328, lozhkaBakeryWidth + 0.202, 2.718);
    }

    box(matte, red, u, 2.012, v + 0.85, 6.828, 4.211, 1.497);
    const y = buildRaisedShopSteps(builder, u, v + 1.625, 3.277, 6);
    buildRecessedEntry(builder, u, y, v + 1.748, 2.69, 2.413, dark);

    for (const s of sides) {
        const x = u + 2.736 * s;
        box(matte, red, x, 1.568, v + 1.583, 1.841, 3.684, 0.91);
        buildShutter(builder, x, v + 2.076, 1.561, 1.211, 1.782, 0x56_37_2e, true);
        sign(s > 0 ? 2 : 1, x, 3.248, v + 2.246, 2.163, 0.459);
    }

    box(metal, 0x4a_2d_25, u, 3.4, v + 2.016, 4.046, 0.267, 1.826);
    box(metal, plum, u, 4.021, v + 2.786, 3.882, 1.137, 0.148);
    sign(0, u, 4.046, v + 2.881, 3.898, 1.128);
    box(builder.lamp, builder.light(0xff_de_a6, 0.754), u, 3.252, v + 2.101, 1.75, 0.043, 0.177);
};

export const buildTikhonravovaOffices = (builder, building) => {
    const {box, pose, metal, matte} = builder;
    const gray = building.id === 3809;
    const {w} = building;
    const d = building.l;
    const centre = building.id === 3871;
    let tone;

    if (gray) {
        tone = 0xc0_c0_ba;
    } else {
        tone = centre ? 0xd6_ac_78 : 0xe9_c0_76;
    }

    const tile = gray ? wallFinish.whitewash : wallFinish.clinker;

    const wing = (u, v, width, depth, n) => {
        const h = building.height - 0.247;
        box(matte, gray ? stone : 0xc1_96_63, u, h * 0.5 - 0.551, v, width, h + 1.087, depth);
        box(metal, 0x62_63_64, u, h, v, width + 0.312, 0.179, depth + 0.26);

        for (const s of sides) {
            for (const cross of [false, true]) {
                const len = cross ? depth : width;

                let rotation;

                if (cross) {
                    rotation = -s * PI * 0.5;
                } else {
                    rotation = s === 1 ? 0 : PI;
                }

                pose(
                    u + (cross ? width * 0.5 * s : 0),
                    0,
                    v + (cross ? 0 : depth * 0.5 * s),
                    rotation,
                    () => {
                        buildElevation(builder, {
                            x: 0,
                            z: 0.063,
                            w: len,
                            base: 0.463,
                            h: (h - 0.643) / building.levels,
                            n: cross ? Math.ceil(depth / 3.61) : n,
                            rows: building.levels,
                            seed: building.seed + 0.195 * s,
                            color: tone,
                            tile,
                            kind: wallStyle.flat,
                            width: gray && cross ? 0 : 1.704,
                            height: 1.734,
                        });

                        box(metal, alloy, 0, h - 0.207, 0.059, len + 0.139, 0.172, 0.39);

                        for (let i = 0; i < Math.floor(len / 17); i++) {
                            const x = ((i + 0.44) * len) / Math.floor(len / 17) - len * 0.5;
                            box(metal, alloy, x, h * 0.5, 0.184, 0.128, h, 0.137);

                            if (!cross && i % 2 === 0) {
                                buildWallMountedAcUnit(builder, x + 0.972, h - 1.228, 0.137);
                            }
                        }

                        box(builder.concrete, stone, 0, -0.247, 0.067, len + 0.086, 1.491, 0.159);
                    },
                );
            }
        }
    };

    wing(0, centre ? -1.394 : 0, w, centre ? 16.896 : d, Math.round(w / 3.232));

    if (centre) {
        wing(-0.227, 8.331, 18.627, 3.063, 7);
    }
};

export const buildYubileynyPressKiosk = builder => {
    const {box, metal, pose} = builder;

    const sign = buildStoreStrips(builder, 'кофе-перекрёсток', [
        ['РЕР  GRILL', '433425', 'f8eed5'],
        ['ШАУРМА', '534032', 'ecc680'],
    ]);

    box(builder.matte, 0x72_54_41, 0, 1.213, 0, 4.696, 3.26, 4.56);
    box(metal, dark, 0, 3.11, 0, 4.957, 0.239, 4.859);

    for (const s of sides) {
        pose(0, 0, 2.286 * s, s > 0 ? 0 : PI, () => {
            buildCladdingSheets(
                builder,
                0x78_54_40,
                0,
                0.091,
                4.741,
                0.117,
                2.497,
                0.749,
                0.135,
                0x5d_49_39,
            );

            buildShutter(builder, 0, 0.133, 1.706, 0.891, 1.399, 0x73_6d_69, true);

            for (const x of [-1.654, 1.654]) {
                buildShowcase(builder, x > 0 ? 11 : 8, x, 1.38, 0.127, 1.147, 1.994);
                box(metal, alloy, x, 1.31, 0.153, 1.262, 0.043, 0.081);
            }

            box(metal, dark, 0, 2.843, 0.162, 4.698, 0.643, 0.278);
            sign(0, 0, 2.837, 0.323, 4.592, 0.61);
        });

        pose(s * 2.39, 0, 0, -s * PI * 0.5, () => {
            buildRecessedEntry(builder, 0, 0.147, 0.079, 1.163, 2.268, dark);
            sign(1, 0, 2.798, 0.112, 4.336, 0.517);
        });
    }
};
