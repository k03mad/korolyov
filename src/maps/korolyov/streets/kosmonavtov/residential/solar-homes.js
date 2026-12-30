import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
    buildBalconies,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildMallWall} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {
    solarHomeOutlines,
    visitSolarHomeSides,
    getSolarHomeLobbies,
    getSolarHomeHuts,
    solarHomeShopUnits,
} from './solar-homes-plan.js';

const iron = 0x45_46_48;
const cream = 0xec_e7_dd;
const clay = 0xde_a9_76;
const plum = 0xa6_64_52;
const pale = 0xe2_dd_d0;
const orange = 0xf7_80_40;
const stone = 0xb3_a9_9b;
const brass = 0xbd_a5_77;
const {PI} = Math;
const floor = 2.951;
const base = 0.726;
const cap = base + floor * 14;

const top = (builder, building) => {
    buildGlassRoof(
        builder,
        solarHomeOutlines[building.id],
        building.height,
        0.265,
        stone,
        0x73_6b_65,
    );

    visitSolarHomeSides(building.id, (i, x, z, a, w) => {
        if (w < 30 || ![0, 1, 5, 7].includes(i)) {
            return;
        }

        builder.pose(x, building.height, z, a, () => {
            const count = Math.round(w / 27.34);

            for (let j = 0; j < count; j++) {
                const u = ((j + 0.5 - count * 0.5) * w) / count;
                builder.box(builder.matte, stone, u, 0.842, -6.011, 4.871, 1.731, 3.271);
                builder.box(builder.metal, iron, u, 1.792, -6.011, 4.971, 0.139, 3.447);

                for (const s of [-1, 1]) {
                    builder.box(
                        builder.matte,
                        clay,
                        u + 6.311 * s,
                        0.519,
                        -3.684,
                        1.918,
                        1.056,
                        0.942,
                    );

                    builder.box(
                        builder.metal,
                        iron,
                        u + 6.311 * s,
                        1.091,
                        -3.684,
                        2.025,
                        0.11,
                        1.025,
                    );
                }
            }
        });
    });
};

// the dark vestibules sit against the paired rows of little stairwell windows
const lobby = (builder, x, no) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, 0, 0, () => {
        box(matte, 0x68_4d_41, 0, 1.706, 1.453, 5.673, 4.201, 2.973);
        box(builder.granite, 0x99_82_7b, 0, 0.033, 1.488, 5.716, 1.034, 3.041);

        for (const s of [-1, 1]) {
            box(builder.granite, 0x8e_63_54, s * 2.813, 1.784, 1.623, 0.321, 4.193, 3.297);
            box(metal, 0x55_48_43, s * 0.949, 2.092, 2.977, 0.058, 3.218, 0.09);
        }

        buildShopBay(builder, 0, 2.978, 5.294, 0.554, 3.121, {
            id: 6,
            n: 6,
            door: 0,
            frame: 0x55_47_43,
            doorFrame: 0x30_2a_25,
            sill: 1.757,
            transom: 2.075,
        });

        box(metal, 0x79_56_4b, 0.862, 1.364, 3.018, 3.617, 1.654, 0.108);
        box(metal, iron, 0, 3.672, 1.617, 6.067, 0.181, 3.341);
        box(metal, 0xa6_a7_a4, 0, 3.984, 1.62, 6.051, 0.514, 3.355);
        box(metal, 0x60_5a_57, 0, 4.239, 1.639, 6.137, 0.061, 3.421);
        builder.panel(builder.letters(String(no)), cream, 2.807, 3.206, 3.283, 0.29, 0.444);
        buildStoop(builder, -1.788, 3.031, 2.156, 0.538, 4, 0.159, 0.725);
        buildEntryLights(builder, -1.801, 3.487, 3.107, 1.2, 1);
        builder.level(164);

        for (let i = 0; i < 42; i++) {
            box(metal, 0x76_77_78, (i - 20.5) * 0.144, 3.977, 3.309, 0.047, 0.491, 0.038);
        }

        box(metal, iron, -1.696, 1.989, 3.047, 0.212, 0.351, 0.069);
        box(metal, brass, -2.264, 0.552, 3.027, 0.761, 0.075, 0.069);
        builder.level();
    });
};

const back = (builder, i, w) => {
    const {box, matte, metal} = builder;

    for (const [u, d, n] of getSolarHomeLobbies(i, w)) {
        const module = (x, size, color, count, width, height = 1.539) => {
            buildElevation(builder, {
                w: size * d,
                x: u + x * d,
                n: count,
                width,
                height,
                h: floor,
                rows: 14,
                base,
                color,
                kind: wallStyle.flat,
                tile: wallFinish.tile,
                seed: 0.127 * n + x,
            });
        };

        module(0, 0.274, clay, 2, 0.81, 0.915);

        for (const s of [-1, 1]) {
            module(s * 0.218, 0.162, clay, 1, 2.237);
            module(s * 0.3995, 0.201, plum, 2, 1.47);
            box(matte, cream, u + s * 0.297 * d, cap * 0.5, 0.062, 0.157, cap, 0.119);
            box(matte, cream, u + s * 0.477 * d, cap * 0.5, 0.061, 0.137, cap, 0.111);

            for (const row of [3 + (n % 3), 6 + (n % 4), 11 + (n % 3)]) {
                buildCondenser(
                    builder,
                    u + s * 0.241 * d,
                    base + row * floor + 0.535,
                    0.128,
                    s,
                    0.752,
                );
            }
        }

        for (let row = 1; row <= 13; row++) {
            const y = base + floor * row;

            if (row % 3 === 0) {
                box(metal, 0xc0_ad_9b, u, y, 0.051, d, 0.058, 0.081);
            }
        }

        if (n % 2) {
            const x = u + d * 0.408;
            const span = d * 0.164;

            for (const row of [1, 4, 7, 10, 13]) {
                const y = base + row * floor;
                box(matte, 0x8a_6e_5f, x, y, 0.609, span, 0.17, 1.242);
                box(matte, cream, x, y + 0.55, 1.166, span, 1.07, 0.145);
                box(metal, iron, x, y + 1.116, 1.164, span + 0.11, 0.068, 0.181);

                for (const s of [-1, 1]) {
                    box(matte, cream, x + s * span * 0.49, y + 0.579, 0.542, 0.15, 1.124, 1.172);
                }
            }
        }

        lobby(builder, u, n);
        buildRainPipe(builder, u - 0.481 * d, cap, 0.119);
    }
};

const facing = (builder, i, w) => {
    const count = i === 4 ? 8 : 4;

    const gap = 0.32,
        span = (w - 0.65) / count;

    buildElevation(builder, {
        w,
        n: count * 4,
        width: 1.49,
        height: 1.561,
        h: floor,
        rows: 14,
        base,
        color: clay,
        kind: wallStyle.flat,
        tile: wallFinish.tile,
        seed: 0.125 * i,
    });

    for (let j = 0; j < count; j++) {
        const u = (j + 0.5 - 0.5 * count) * span;

        buildBalconies(builder, {
            x: u,
            w: span - gap,
            n: 5,
            rows: 13,
            h: floor,
            base: base + floor,
            depth: 1.343,
            kind: wallStyle.loggia,
            tile: wallFinish.tile,
            color: j % 2 ? 0xd4_a2_7c : 0xc7_95_68,
            seed: 0.265 + i * 0.726 + j * 0.536,
        });

        if (j % 2 && j < count - 1) {
            builder.box(
                builder.matte,
                0xcc_97_6e,
                u + span * 0.5,
                (cap + 4) * 0.5,
                1.273,
                0.323,
                cap - 3.601,
                0.246,
            );
        }

        builder.level(569);

        for (let k = 1; k < 14; k++) {
            const y = base + k * floor;
            builder.box(builder.matte, clay, u, y + 0.562, 1.382, span - 0.149, 0.763, 0.103);
            builder.box(builder.metal, 0x8c_6b_54, u, y + 0.972, 1.409, span - 0.111, 0.082, 0.103);

            if ((j + 2 * k) % 5 === 0) {
                buildCondenser(builder, u + 0.274 * span, y + 0.51, 1.333);
            }
        }

        builder.level();
    }
};

export const buildSolarCourtApartments = (builder, building) => {
    top(builder, building);

    visitSolarHomeSides(building.id, (i, x, z, a, width) =>
        builder.pose(x, 0, z, a, () => {
            const w = width + 0.024;

            buildElevation(builder, {
                w,
                h: base + 0.734,
                base: -0.734,
                width: 0,
                tile: wallFinish.slab,
                color: 0x80_7e_79,
            });

            buildElevation(builder, {
                w,
                h: building.height - cap,
                base: cap,
                width: 0,
                tile: wallFinish.tile,
                color: clay,
            });

            if (i === 2 || i === 6) {
                buildElevation(builder, {
                    w,
                    h: floor,
                    base,
                    rows: 14,
                    width: 0,
                    color: clay,
                    tile: wallFinish.tile,
                });

                for (let j = 1; j <= 6; j++) {
                    builder.box(
                        builder.matte,
                        0xb5_84_5d,
                        0,
                        base + floor * 2 * j,
                        0.028,
                        w,
                        0.046,
                        0.048,
                    );
                }
            } else if (i > 2 && i < 6) {
                facing(builder, i, w);
            } else {
                back(builder, i, w);
            }

            if (i === 7) {
                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    w * 0.5 - 2,
                    4.389,
                    0.138,
                );
            }
        }),
    );
};

// the floor slabs follow the chamfered and rectangular parts of each bay
const plinth = 6.826;
const story = 2.956;
const sky = plinth + 15 * story;

const bay = (builder, left, right, seed, white) => {
    const mid = (left + right) * 0.5;

    const path = [
        [left, -0.084],
        [left, 0.979],
        [left + 0.755, 1.479],
        [mid - 0.409, 1.479],
        [mid + 0.184, 1.055],
        [right, 1.055],
        [right, -0.084],
    ];

    for (let i = 1; i < path.length; i++) {
        const [x, z] = path[i];

        buildMallWall(builder, path[i - 1], path[i], w => {
            const n = w > 3.676 ? 2 : 1,
                span = w / n;

            buildElevation(builder, {
                w,
                n,
                base: plinth,
                h: story,
                rows: 15,
                width: span - 0.124,
                height: 1.757,
                seed: seed + 0.31 * i,
                kind: wallStyle.veranda,
                tile: white ? wallFinish.whitewash : wallFinish.tile,
                color: white ? cream : orange,
            });

            if (w > 2.2) {
                builder.level(231);

                for (let j = 1; j < 16; j++) {
                    builder.box(
                        builder.matte,
                        pale,
                        0,
                        plinth + story * j - 0.006,
                        0.077,
                        w + 0.037,
                        0.131,
                        0.121,
                    );
                }

                builder.level();

                if (!white) {
                    for (const j of [2, 7, 9]) {
                        buildCondenser(
                            builder,
                            -w * 0.269,
                            plinth + 0.53 + story * (j + (Math.floor(seed * 11) % 4)),
                            0.192,
                        );
                    }
                }
            }
        });

        builder.box(builder.metal, pale, x, (sky + plinth) * 0.5, z, 0.063, sky - plinth, 0.071);
    }

    buildGlassRoof(builder, path, sky + 0.087, 0.218, pale, stone);
    buildGlassRoof(builder, path, plinth + 0.059, 0.199, stone, iron);
    builder.box(builder.matte, iron, mid, plinth - 0.061, 0.519, right - left, 0.219, 1.178);
};

const flats = (builder, building, w, i) => {
    const {box, metal} = builder;

    const front = i === 0 || i === 5,
        seed = 0.1227 * i + building.seed;

    const wide = w > 25;
    const white = building.id === 5386 && front;
    let edge;

    if (building.id === 5386 && i === 5) {
        edge = 1;
    } else {
        edge = i === 0 ? -1 : 0;
    }

    const screens = [1, 3, 7].includes(i) && (building.id === 5386 ? i !== 3 : i !== 1);

    buildElevation(builder, {
        w,
        base: plinth,
        h: story,
        rows: 15,
        n: Math.round(w / 3.119),
        width: 0,
        height: 1.543,
        tile: wallFinish.silicate,
        color: orange,
        seed,
    });

    if (wide) {
        const count = Math.round(w / 14.533),
            d = w / count;

        for (let j = 0; j < count; j++) {
            const u = (j + 0.5 - 0.5 * count) * d;
            const side = j % 2 === 0 ? -1 : 1;
            const length = Math.min(d * 0.574, 7.913);
            const center = u + side * (d - length - 0.59) * 0.5;
            bay(builder, center - length * 0.5, center + length * 0.5, seed + 0.077 * j, white);
            const shaft = (j + 1) % 2 === 0 || (!j && edge < 0);
            const clear = d - length - 0.589 - (shaft ? 2.16 : 0);

            const n = clear > 4.3 ? 2 : 1,
                span = clear / n;

            const windowX = u - side * (d * 0.5 - (shaft ? 2.16 : 0) - clear * 0.5);

            buildElevation(builder, {
                w: clear,
                x: windowX,
                z: 0.038,
                n,
                base: plinth,
                h: story,
                rows: 15,
                width: Math.min(1.989, span - 0.375),
                height: 1.591,
                tile: wallFinish.silicate,
                color: orange,
                seed: seed + 0.542 * j,
            });

            if (shaft) {
                const x = u - side * (d * 0.5 - 1.047);

                buildElevation(builder, {
                    x,
                    z: 0.155,
                    w: 2.027,
                    n: 1,
                    base: plinth,
                    rows: 15,
                    h: story,
                    width: 1.327,
                    height: 1.49,
                    tile: wallFinish.whitewash,
                    color: cream,
                    kind: wallStyle.flat,
                    seed: seed + j * 0.443,
                });

                box(builder.matte, pale, x, plinth + 0.041, 0.09, 2.073, 0.143, 0.297);
            }

            for (const row of [2 + j, 6 + j, 11 + (j % 2)]) {
                buildCondenser(
                    builder,
                    windowX - side * 0.237 * span,
                    plinth + row * story + 0.572,
                    0.146,
                );
            }
        }
    } else if (screens) {
        const d = w * 0.338;

        buildElevation(builder, {
            z: 0.084,
            w: d,
            base: plinth,
            h: story,
            rows: 15,
            width: 1.83,
            height: 2.228,
            kind: wallStyle.landing,
            tile: wallFinish.whitewash,
            seed,
            color: pale,
        });

        for (const s of [-1, 1]) {
            box(
                builder.matte,
                pale,
                s * d * 0.527,
                (sky + plinth) * 0.5,
                0.087,
                0.189,
                sky - plinth,
                0.224,
            );
        }
    }

    for (const s of [-1, 1]) {
        box(
            metal,
            0xb7_a8_a0,
            s * w * 0.5,
            (sky + plinth) * 0.5,
            0.025,
            0.085,
            sky - plinth,
            0.063,
        );
    }

    buildElevation(builder, {
        w,
        h: building.height - sky,
        base: sky,
        width: 0,
        color: pale,
        tile: wallFinish.whitewash,
    });

    box(metal, stone, 0, sky, 0.073, w + 0.093, 0.104, 0.177);
};

const salon = (builder, x, w, k) => {
    const {box, metal} = builder;

    const [title, salonBack, text] = [
        ['СТОМАТОЛОГИЯ  ПРОФИДЕНТ-КОР', 0x1d_8f_9b, cream],
        ['СТРИЖ   салон красоты', 0xaa_29_20, cream],
        ['Г Е Р А   студия красоты', 0x27_20_2b, cream],
        ['ТРИКОТАЖ', stone, 0x96_1e_16],
        ['РЕСО   ГАРАНТИЯ', stone, 0x18_75_46],
        ['VAPE', 0x30_2a_2b, cream],
    ][k];

    const n = Math.max(3, Math.floor(w * 0.5));
    const door = Math.floor(n * 0.5);

    buildShopBay(builder, x, 0.228, w - 0.148, 0.467, 2.573, {
        n: n % 2 ? n : n + 1,
        id: [25, 5, 5, 15, 6, 27][k],
        door,
        sill: 0.693,
        frame: cream,
        leaves: 1,
        doorFrame: k === 2 ? iron : cream,
    });

    box(metal, salonBack, x, 3.073, 0.341, w - 0.064, 0.647, 0.284);

    if (k === 1) {
        const s = x - w * 0.366;
        box(metal, 0xaf_25_20, s, 4.914, 0.435, 0.683, 3.291, 0.351);

        for (const [j, l] of [...'СТРИЖ'].entries()) {
            builder.panel(builder.letters(l), cream, s, 6.168 - j * 0.621, 0.639, 0.462, 0.454);
        }
    }

    if (k === 4) {
        box(metal, 0x27_75_49, x - 1.613, 3.119, 0.508, 1.342, 0.629, 0.04);
    }

    buildChannelLetters(builder, title, x, 3.083, 0.521, w * 0.886, 0.419, text, iron, 0.076);
    buildStoop(builder, x, 0.17, 2.773, 0.453, 3, 0.161, 0.974, true);
    buildEntryLights(builder, x, 2.819, 0.556, 1.811, 2);

    if (k === 2) {
        box(metal, 0x68_50_43, x, 2.876, 0.812, 2.712, 0.179, 1.523, 0, 0.148);

        for (const s of [-1, 1]) {
            box(metal, iron, x + s * 1.317, 1.463, 1.531, 0.069, 2.699, 0.069);
        }
    }
};

const offices = (builder, building, i, w) => {
    const {box, metal, matte} = builder;

    buildElevation(builder, {
        w,
        h: 1.191,
        base: -0.637,
        width: 0,
        tile: wallFinish.granite,
        color: 0x81_79_6f,
    });

    const count = Math.max(1, Math.round(w / 3.455));

    buildElevation(builder, {
        w,
        h: (plinth - 0.55) / 2,
        base: 0.55,
        n: count,
        rows: 2,
        width: w > 6.48 ? 1.699 : 0,
        height: 1.73,
        tile: wallFinish.travertine,
        color: 0xc7_bc_a9,
        kind: wallStyle.surround,
        seed: building.seed + i * 0.334,
    });

    for (const h of [0.592, 3.62, plinth]) {
        box(metal, 0x80_7d_72, 0, h, 0.031, w + 0.053, 0.116, 0.14);
    }

    builder.level(170);

    for (const s of [-1, 1]) {
        for (let row = 1; row <= 10; row++) {
            const wid = row % 2 ? 0.814 : 0.489;

            box(
                matte,
                0x9a_90_84,
                s * (w * 0.5 - wid * 0.5),
                0.267 + row * 0.588,
                0.036,
                wid,
                0.571,
                0.093,
            );
        }
    }

    builder.level();

    if (w < 25) {
        return;
    }

    const main = i === 5 || i === 0;

    for (const [x, width, k] of solarHomeShopUnits[building.id][i] || []) {
        salon(builder, x, width, k);
    }

    if (main) {
        addAddressPlate(
            builder,
            building.street,
            building.number,
            i === 5 ? 1.288 : -w * 0.5 + 2.617,
            4.237,
            0.171,
        );
    } else {
        const door = w * 0.234;

        buildEntrance(builder, door, 0.131, 0.539, {
            door: 0x52_43_3c,
            index: i === 3 || i === 8 ? 1 : 2,
            color: 0x9b_88_72,
        });

        box(metal, iron, door, 3.141, 1.126, 3.824, 0.14, 2.441);
        buildEntryLights(builder, door, 3.013, 1.669, 1.478, 1);
    }

    for (let j = 0; j < 4; j++) {
        buildCondenser(builder, (j * 0.213 - 0.316) * w, 4.075, 0.127, j % 2 ? -1 : 1, 0.771);
    }

    buildRainPipe(builder, -w * 0.5 + 1.196, sky, 0.145);
};

const watch = (builder, x, z, a) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, a, () => {
        box(matte, stone, 0, 1.487, 0, 4.174, 3.516, 3.413);
        box(builder.granite, 0x86_7c_75, 0, 0.146, 0, 4.243, 0.736, 3.51);

        for (const s of [-1, 1]) {
            box(metal, iron, s * 2.016, 1.787, 1.719, 0.081, 2.754, 0.081);

            builder.pose(s * 2.098, 0, 0, -s * PI * 0.5, () =>
                buildShopBay(builder, 0, 0.029, 1.771, 0.436, 2.277, {
                    id: 5,
                    n: 2,
                    frame: iron,
                    sill: 0.939,
                }),
            );
        }

        buildShopBay(builder, 0.176, 1.731, 3.459, 0.407, 2.457, {
            n: 3,
            id: 6,
            door: 2,
            frame: iron,
            doorFrame: 0x67_45_38,
            sill: 0.716,
        });

        buildStoop(builder, 1.247, 1.717, 1.445, 0.446, 3, 0.159, 0.771);

        for (let j = 0; j < 6; j++) {
            box(
                matte,
                0x7f_47_33,
                0,
                3.071 + j * 0.157,
                0,
                4.841 - j * 0.115,
                0.185,
                4.127 - j * 0.143,
            );

            box(
                metal,
                0x61_33_26,
                0,
                3.017 + j * 0.157,
                0,
                4.876 - j * 0.115,
                0.04,
                4.165 - j * 0.143,
            );
        }

        box(metal, 0x55_35_32, 0, 4.004, 0, 4.387, 0.121, 3.415);
        builder.level(159);

        for (const u of [-1.12, -0.128]) {
            box(metal, 0x74_43_38, u, 1.085, 1.869, 0.527, 0.211, 0.326);

            for (let j = -1; j <= 1; j++) {
                builder.orb(matte, 0x54_81_39, u + 0.151 * j, 1.227, 1.961, 0.286, 0.247, 0.303, 5);

                builder.orb(
                    matte,
                    j ? 0xf9_be_aa : 0xce_46_33,
                    u + 0.112 * j,
                    1.283,
                    2.012,
                    0.141,
                    0.227,
                    0.162,
                    5,
                );
            }
        }

        builder.level();
    });
};

export const buildKosmonavtov27Apartments = (builder, building) => {
    top(builder, building);

    visitSolarHomeSides(building.id, (i, x, z, a, w) =>
        builder.pose(x, 0, z, a, () => {
            offices(builder, building, i, w + 0.014);
            flats(builder, building, w + 0.013, i);
        }),
    );

    for (const [x, z, a] of getSolarHomeHuts(building.id)) {
        watch(builder, x, z, a);
    }
};
