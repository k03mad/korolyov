import {
    buildPlinth,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x6a_48_46,
    cocoa = 0x68_4e_48,
    red = 0xc6_55_37,
    straw = 0xe7_c8_95;

const steel = 0x4f_42_40;
const aluminium = 0x91_85_7e;
const grey = 0xc6_bd_b0;
const beige = 0xe2_d3_c3;
const base = 0.811;
const store = 3.294;
const dy = 2.952;
const upper = base + store + dy;
const top = upper + dy * 10 + 0.457;

// chamfered corner glazing with a narrow band of projecting brick spandrels
const bay = (builder, x, w, start, rows, seed, out = 1.095) => {
    const k = 0.761;
    const {box, metal} = builder;

    const points = [
        [-w * 0.5, 0],
        [-w * 0.5 + k, out],
        [w * 0.5 - k, out],
        [w * 0.5, 0],
    ];

    for (let i = 1; i < points.length; i++) {
        const [u, v] = points[i - 1],
            [a, b] = points[i],
            span = Math.hypot(a - u, b - v);

        builder.pose(x + (u + a) * 0.5, 0, (v + b) * 0.5, Math.atan2(b - v, a - u), () => {
            const n = i === 2 ? 3 : 1;
            const color = start < upper ? brown : red;

            const stock = {
                w: span,
                n,
                base: start,
                h: dy,
                rows,
                tile: wallFinish.stack,
                kind: wallStyle.veranda,
                width: span / n - 0.021,
                height: 1.817,
                color,
                seed: seed + 0.153 * i,
            };

            buildElevation(builder, stock);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    beige,
                    s * span * 0.5,
                    start + dy * rows * 0.5,
                    0.014,
                    0.078,
                    dy * rows,
                    0.044,
                );
            }

            for (let j = 0; j <= rows; j++) {
                box(
                    metal,
                    j === 0 && rows > 1 ? straw : beige,
                    0,
                    start + j * dy,
                    0.038,
                    span + 0.074,
                    0.107,
                    0.099,
                );
            }
        });
    }

    for (const s of [0, 1]) {
        box(
            builder.concrete,
            grey,
            x,
            start + dy * rows * s,
            out * 0.457,
            w - k * 0.924,
            0.142,
            out * 0.917,
        );
    }
};

const serviceFloor = (builder, x, w, hue, y, door = false, n = 2) => {
    buildElevation(builder, {
        w,
        x,
        n,
        base,
        rows: 1,
        h: store,
        tile: wallFinish.clinker,
        color: hue,
        width: door ? 0 : 1.68,
        height: 1.63,
        seed: x * 0.217,
    });

    if (door) {
        buildShopBay(builder, x, 0.037, w - 0.314, y, 2.447, {
            id: 5,
            n: 2,
            door: 0,
            leaves: 2,
            sill: 0.032,
            transom: 2.156,
            tint: 0xa7_ac_b3,
            frame: steel,
            doorFrame: 0x62_45_40,
        });

        return;
    }

    const {box, metal} = builder;
    builder.level(111);

    for (let j = 0; j < n; j++) {
        const u = x + w * ((j + 0.5) / n - 0.5);

        for (const s of [-1, 1]) {
            box(metal, steel, u, base + store * 0.5 + s * 0.838, 0.057, 1.919, 0.039, 0.037);
        }

        for (let i = -5; i <= 5; i++) {
            box(metal, steel, u + 0.174 * i, base + store * 0.5, 0.075, 0.019, 1.692, 0.016);
        }
    }

    builder.level();
};

const residentialEntrance = (builder, x, ground, i) => {
    const {box, metal, matte, line, level} = builder;
    const width = 10.494;
    const dark = 0x3e_31_32;

    builder.pose(x, 0, 0, 0, () => {
        box(builder.brick, brown, 0, 1.644, 0.202, width, 4.857, 0.421);
        const landing = base + 0.036;

        buildElevation(builder, {
            w: width,
            n: 3,
            color: brown,
            width: 0,
            h: 4.238,
            base: -0.247,
            z: 0.434,
            tile: wallFinish.clinker,
        });

        buildElevation(builder, {
            w: 3.244,
            x: -3.559,
            base,
            rows: 1,
            h: 3.012,
            width: 1.753,
            color: brown,
            tile: wallFinish.clinker,
            z: 0.476,
        });

        box(matte, dark, 0.241, landing + 1.262, 0.528, 1.956, 2.526, 0.106);
        box(metal, 0x51_3b_36, 0.241, landing + 1.212, 0.612, 1.842, 2.381, 0.111);
        box(metal, steel, 0.749, landing + 1.188, 0.673, 0.068, 2.368, 0.051);
        box(metal, steel, 4.423, 1.171, 0.496, 1.387, 2.476, 0.191);
        box(metal, 0x3c_35_36, -0.814, landing + 1.378, 0.608, 0.191, 0.287, 0.151);
        box(metal, 0xcd_bb_97, -1.408, landing + 1.518, 0.545, 0.653, 0.421, 0.084);
        box(metal, dark, -2.083, 1.681, 2.509, 0.181, 3.892, 0.184);
        box(matte, cocoa, 0, 3.731, 1.324, width + 0.204, 0.566, 2.772);

        buildElevation(builder, {
            w: width + 0.205,
            z: 2.727,
            base: 3.412,
            h: 0.784,
            width: 0,
            color: brown,
            tile: wallFinish.clinker,
        });

        box(metal, dark, 0, 4.179, 1.359, width + 0.246, 0.139, 2.852);
        box(builder.lamp, builder.light(0xff_e6_c1), 0, 3.413, 1.821, 0.531, 0.067, 0.31);

        box(
            builder.concrete,
            grey,
            -0.826,
            (landing + ground) * 0.5 - 0.271,
            1.366,
            4.656,
            landing - ground + 0.542,
            2.857,
        );

        const h = (landing - ground + 0.086) / 5;

        for (let j = 0; j < 5; j++) {
            const high = landing - h * j,
                v = 2.957 + 0.318 * j;

            box(
                builder.concrete,
                0xa7_9e_94,
                0,
                high - h * 0.5 - 0.061,
                v,
                2.827,
                h + 0.123,
                0.341,
            );

            box(metal, 0x66_5c_55, 0, high - 0.018, v + 0.171, 2.818, 0.036, 0.031);
        }

        for (const s of [-1, 1]) {
            const u = s * 1.333;

            line(
                metal,
                steel,
                [
                    [u, ground + 0.066, 4.249],
                    [u, ground + 1.012, 4.249],
                    [u, landing + 0.964, 2.853],
                    [u, landing + 0.957, 0.643],
                    [u, landing, 0.643],
                ],
                0.051,
                0.053,
                6,
            );

            box(metal, steel, u, landing + 0.44, 2.825, 0.049, 1.017, 0.053);

            line(
                metal,
                steel,
                [
                    [u, ground + 0.485, 4.239],
                    [u, landing + 0.459, 2.848],
                    [u, landing + 0.466, 0.642],
                ],
                0.037,
            );
        }

        box(matte, 0xe2_db_ce, -2.293, 0.132, 3.518, 1.521, 0.321, 1.806);
        box(matte, 0xe9_e1_d5, 2.368, 0.126, 3.67, 1.426, 0.298, 1.718);
        level(151);
        box(metal, 0xcd_bb_97, -0.335, landing + 1.168, 0.695, 0.069, 0.306, 0.05);

        for (let j = -3; j <= 3; j++) {
            box(metal, dark, -3.559 + j * 0.238, base + 1.462, 0.513, 0.029, 1.711, 0.031);
        }

        for (const s of [-1, 1]) {
            box(metal, steel, -3.559, base + 1.459 + s * 0.838, 0.526, 1.899, 0.051, 0.041);
        }

        box(metal, 0xc9_c9_b9, 0.206, landing + 1.936, 0.669, 0.416, 0.173, 0.027);
        box(metal, 0x52_41_38, 0.206, landing + 1.936, 0.691, 0.323, 0.078, 0.018);
        level();

        if (i === 2) {
            addAddressPlate(builder, 'Октябрьский бульвар', '3', 3.238, 2.651, 0.544);
        }
    });
};

const shops = (builder, w) => {
    const {box, metal, line, level} = builder;

    const signs = buildStoreStrips(builder, 'europa', [
        ['СТИЛЬНЫЕ ОБОИ', '1c4897', 'ffffff', '', 'bold 104px Arial'],
        ['ИНТЕРЬЕР', 'f7eede', 'b03528', 'САЛОН'],
        ['ЭЛИКС', 'eaf2f8', '2b5883', 'СТОМАТОЛОГИЯ'],
        ['СЕДЬМОЕ ЧУВСТВО', '512636', 'f7d8b2', 'СТУДИЯ'],
        ['МАРИУС', '4e3732', 'edd8ae'],
    ]);

    const pitch = w / 24;
    const start = base + 0.018;
    const doors = [3, 10, 15, 19];

    for (let i = 0; i < 24; i++) {
        const x = (i - 11.5) * pitch;
        serviceFloor(builder, x, pitch, brown, start, doors.includes(i), 1);
    }

    const frontage = w - 3.353;
    box(builder.concrete, 0xe9_e6_db, 0, start - 0.892, 1.201, frontage, 1.784, 2.54);
    box(builder.matte, 0xaf_aa_a0, 0, start, 1.228, frontage + 0.073, 0.097, 2.591);
    box(builder.matte, grey, 0, 3.637, 1.063, w - 2.111, 0.174, 2.329);

    buildElevation(builder, {
        w: w - 2.106,
        z: 2.246,
        h: 1.241,
        base: 3.475,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: straw,
    });

    box(metal, aluminium, 0, 4.739, 1.134, w - 1.942, 0.106, 2.329);

    for (const [i, t, a, b, c] of [
        [0, 27.819, 4.085, 6.369, 0.805],
        [1, 23.452, 4.119, 2.296, 0.791],
        [2, -6.018, 4.073, 4.882, 0.842],
        [3, 12.67, 4.017, 4.748, 0.799],
        [4, -31.237, 4.083, 3.964, 0.759],
    ]) {
        signs(i, t, a, 2.384, b, c);
    }

    let edge = -frontage * 0.5;

    const fence = u => {
        const distance = u - edge;

        if (distance < 0.27) {
            return;
        }

        const n = Math.ceil(distance / 1.94);

        for (let i = 0; i <= n; i++) {
            box(metal, steel, edge + (distance * i) / n, start + 0.45, 2.395, 0.05, 0.996, 0.053);
        }

        for (const h of [0.481, 0.913]) {
            box(metal, steel, (u + edge) * 0.5, start + h, 2.395, distance + 0.062, 0.043, 0.059);
        }
    };

    for (const i of doors) {
        const x = (i - 11.5) * pitch;
        const floor = builder.ground(x, 12.43);
        fence(x - 1.48);
        edge = x + 1.48;
        const step = (start - floor + 0.094) / 6;

        for (let j = 0; j < 6; j++) {
            box(
                builder.concrete,
                grey,
                x,
                start - (0.5 + j) * step - 0.058,
                2.69 + j * 0.31,
                2.947,
                step + 0.116,
                0.314,
            );
        }

        for (const s of [-1, 1]) {
            const u = x + 1.434 * s;

            line(
                metal,
                steel,
                [
                    [u, floor + 0.015, 4.151],
                    [u, floor + 0.94, 4.151],
                    [u, start + 0.928, 2.391],
                    [u, start, 2.391],
                ],
                0.058,
                0.061,
                6,
            );

            box(metal, steel, x + 1.643 * s, 2.232, 2.111, 0.132, 2.861, 0.132);
        }

        box(builder.lamp, builder.light(0xff_e2_b9), x, 3.515, 1.265, 0.847, 0.068, 0.229);
        level(183);

        for (let j = 0; j < 3; j++) {
            box(metal, aluminium, x + 1.196, start + 1.62 - j * 0.146, 0.172, 0.309, 0.101, 0.078);
        }

        level();
    }

    fence(frontage * 0.5);

    for (const x of [-21.07, 8.36, 20.07]) {
        buildCondenser(builder, x, 2.931, 0.192);
    }
};

const dwelling = (builder, x, w, front, seed, side = false) => {
    const tone = front ? straw : red;
    const sill = base + store;
    const tile = wallFinish.stack;
    let g;

    if (side) {
        g = 0;
    } else {
        g = front ? 5.532 : 4.372;
    }

    const width = front ? 1.769 : 1.757;
    const band = straw;

    if (g) {
        bay(builder, x, g, upper, 10, seed, front ? 1.193 : 1.384);

        if (front) {
            buildElevation(builder, {
                w: g,
                x,
                base: sill,
                h: dy,
                n: 3,
                color: brown,
                tile,
                width: g / 3 - 0.173,
                kind: wallStyle.sash,
                seed,
            });
        } else {
            buildElevation(builder, {
                w: g,
                x,
                base: sill,
                h: dy,
                n: 2,
                color: brown,
                tile,
                width: 1.426,
                seed,
            });

            builder.box(builder.brick, band, x, sill + dy - 0.502, 0.362, g - 0.641, 1.016, 0.876);
        }
    }

    for (const s of [-1, 1]) {
        const span = (w - g) * 0.5;
        const u = x + s * (span + g) * 0.5;
        const n = side ? 3 : 2;
        const wall = {w: span, x: u, seed: seed + s * 0.214, tile, n};
        buildElevation(builder, {...wall, base: sill, h: dy, width: 1.648, color: brown});

        buildElevation(builder, {
            ...wall,
            base: upper,
            h: dy,
            rows: 10,
            width: n === 3 ? 1.482 : width,
            height: 1.627,
            color: tone,
        });

        if (front) {
            for (let j = 0; j <= 10; j++) {
                builder.box(
                    builder.matte,
                    0xcb_a7_78,
                    u,
                    upper + dy * j + 0.036,
                    0.018,
                    span + 0.017,
                    0.117,
                    0.068,
                );
            }
        }

        if (!front && !side) {
            buildElevation(builder, {
                w: span,
                x: u,
                base: upper - 0.937,
                h: 0.936,
                color: straw,
                tile,
                width: 0,
                z: 0.047,
            });
        }

        for (let i = 0; i < 10; i++) {
            if (Math.abs(Math.cos(i * 6.828 + u * 7.674)) > 0.966) {
                buildCondenser(builder, u, upper + 0.671 + dy * i, 0.045, s, 0.895);
            }
        }
    }

    buildElevation(builder, {
        w,
        x,
        h: top - upper - 10 * dy,
        base: upper + dy * 10,
        width: 0,
        color: tone,
        tile,
    });
};

export const buildOktyabrskiy3Europa = (builder, building) => {
    const {w, l, seed} = building;
    const {box, metal} = builder;

    const dx = w / 3,
        z = l * 0.5;

    buildTowerRoof(builder, w, l, top, seed, false);

    for (const s of [-1, 1]) {
        const front = s > 0;

        builder.pose(0, 0, z * s, front ? 0 : PI, () => {
            buildPlinth(builder, w, 0, base, -0.973, 0x76_50_4d);

            if (front) {
                shops(builder, w);
            }

            for (let i = -1; i <= 1; i++) {
                const mid = i * dx;

                for (const t of [-1, 1]) {
                    dwelling(
                        builder,
                        mid + dx * t * 0.25,
                        dx * 0.5,
                        front,
                        seed + t * 0.328 + i * 0.162,
                    );
                }

                if (front) {
                    continue;
                }

                residentialEntrance(builder, mid, builder.ground(-mid, -z - 4.329), 2 - i);

                for (const t of [-1, 1]) {
                    const u = mid + (dx + 10.494) * 0.25 * t;
                    serviceFloor(builder, u, (dx - 10.494) * 0.5, brown, base);
                    box(builder.brick, cocoa, u, 3.717, 0.391, 4.657, 0.781, 0.843);
                    box(metal, 0x58_46_41, u, 4.097, 0.443, 4.782, 0.144, 1.014);
                    buildCondenser(builder, mid + t * 6.256, 3.318, 0.063, t);

                    if (t < 0) {
                        buildRainPipe(builder, mid - 13.493, top, 0.131);
                    }
                }
            }

            for (const i of [-1, 1]) {
                box(
                    builder.matte,
                    front ? 0xca_ac_79 : 0xb3_4a_34,
                    i * dx * 0.5,
                    upper + 5 * dy,
                    0.055,
                    0.243,
                    10 * dy,
                    0.172,
                );
            }

            for (let j = 0; j < 10; j++) {
                box(metal, 0xee_db_c0, 0, upper + j * dy, 0.036, w, 0.073, 0.092);
            }
        });

        builder.pose(w * 0.5 * s, 0, 0, -s * half, () => {
            buildPlinth(builder, l, 0, base, -0.977, 0x76_50_4d);
            serviceFloor(builder, 0, l, brown, base, false, 3);
            dwelling(builder, 0, l, false, seed + s * 0.438, true);

            buildElevation(builder, {
                w: l,
                z: 0.046,
                base: upper - 0.958,
                h: 0.956,
                width: 0,
                tile: wallFinish.stack,
                color: straw,
            });

            for (let j = 0; j < 10; j++) {
                box(metal, beige, 0, upper + dy * j, 0.032, l, 0.066, 0.089);
            }

            for (const i of [-1, 1]) {
                buildRainPipe(builder, i * (z - 0.623), top, 0.077);
            }
        });
    }

    for (let i = -1; i <= 1; i++) {
        const u = dx * i;
        box(builder.brick, red, u, top + 0.921, -1.471, 6.263, 1.945, 4.164);
        box(metal, 0x76_67_61, u, top + 1.946, -1.471, 6.571, 0.134, 4.532);
        box(metal, 0x6a_5a_55, u + 1.44, top + 0.729, 0.608, 1.333, 1.49, 0.148);

        for (const s of [-1, 1]) {
            box(metal, aluminium, u + s * 2.613, top + 1.152, 0.631, 0.818, 0.842, 0.15);
        }
    }
};
