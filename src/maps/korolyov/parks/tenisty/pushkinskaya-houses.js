import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRibbon,
    buildGlassRoof,
} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildAirConditioner,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {TENISTY_UNDERPASS_X} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xe6_e1_d7;
const cement = 0xc6_c5_c0;
const lead = 0x5d_61_62;
const maroon = 0x88_44_3c;
const cream = 0xe5_d4_bd;
const rose = 0xd6_ac_a6;
const pink = 0xe9_c9_b9;
const slate = 0x62_59_5b;
const ochre = 0xc4_9b_67;
const ivory = 0xe0_d4_c6;

const fascia = (builder, loop, k, u) => {
    const [x, z] = loop[k],
        [a, b] = loop[(k + 1) % loop.length];

    const d = 0.5 - u / Math.hypot(a - x, b - z);
    return builder.ground(x + d * (a - x), z + d * (b - z));
};

const entranceBay = (builder, draw, k, x, w, y, room, shade = chalk, canopy = false) => {
    const {box, metal} = builder;
    const n = Math.max(3, Math.floor(w / 1.173));
    const width = w * 0.927;
    box(builder.matte, shade, x, y + 1.559, 0.112, w, 3.271, 0.191);

    buildShopBay(builder, x, 0.248, width, y, 2.447, {
        n,
        door: 1,
        leaves: 1,
        id: room,
        frame: shade,
    });

    const step = 0xb1_aa_a5;

    if (canopy) {
        box(metal, step, x, y + 2.826, 0.792, w, 0.175, 1.496);

        for (const s of sides) {
            box(metal, slate, x + (w * 0.5 - 0.122) * s, y + 1.387, 1.338, 0.093, 2.902, 0.108);
        }
    }

    draw(k, x, y + 2.902, canopy ? 1.588 : 0.457, w - 0.141, 0.734);
    buildStoop(builder, x, 0.212, width, y, 2, 0.132, 0.833, false);
};

const hotelBand = (builder, x, z, a, base, top) => {
    builder.pose(x, 0, z, a, () => {
        const arc = ellipse(0, 0, 3.494, 2.603, PI, 0, 10);

        buildGlassRibbon(builder, arc, base, top, {
            tint: 0xe9_d2_b1,
            n: 7,
            rows: 20,
            home: true,
            loggia: true,
            recess: 1.034,
            split: false,
            seed: x * 0.703,
        });

        const rim = ellipse(0, 0, 3.514, 2.619, PI, 0, 10);

        builder.skin(
            builder.matte,
            ochre,
            [base - 0.229, base + 0.051].map(y => rim.map(([u, v]) => [u, y, v])),
        );

        builder.skin(
            builder.matte,
            cream,
            [top - 0.068, top + 0.25].map(y => rim.map(([u, v]) => [u, y, v])),
        );

        buildGlassRoof(builder, rim.toReversed(), top + 0.261, 0.198, 0xdd_cd_b3, lead);
    });
};

export const buildPushkinskaya21 = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);
    const base = 15.71;
    const top = base + 2.974 * 20;

    const sign = buildStoreStrips(builder, 'push-21', [
        'berries',
        ['ДОРОГА ДОБРА', '293b63', 'eeeecc', 'ДЕТСКИЙ ЦЕНТР'],
        ['MANKA', '46322d', 'efdbcc', 'САЛОН КРАСОТЫ'],
        ['ЛАБОРАТОРИЯ', '075571', 'f3f5f2', 'LAB4U'],
    ]);

    buildArcadeShell(builder, loop, top, ivory, (k, w, ground) => {
        const y = ground + 0.244;
        buildCladding(builder, 0, 0.039, w, ground - 0.64, 4.087, slate, 1.513, 0.597);

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * w * 0.19;

            if (i === 2) {
                buildShopBay(builder, x, 0.167, 4.376, y, 3.174, {
                    door: 1,
                    leaves: 2,
                    n: 4,
                    frame: lead,
                    id: k === 1 ? 24 : 8,
                });

                buildStoop(builder, x, 0.098, 4.738, y, 2, 0.141, 1.27);
            } else {
                buildShopBay(builder, x, 0.156, 2.469, y + 0.271, 2.657, {
                    n: 2,
                    frame: lead,
                    id: 11 + i,
                });
            }
        }

        box(builder.concrete, ivory, 0, 3.783, 0.826, w + 0.419, 0.697, 1.957);
        box(metal, lead, 0, 4.172, 0.797, w + 0.433, 0.135, 2.104);

        for (const s of sides) {
            box(builder.concrete, cement, s * w * 0.321, 1.709, 1.17, 0.546, 4.271, 0.571);
        }

        if (k === 1) {
            sign(0, -6.798, 3.855, 1.938, 7.948, 0.93);

            buildChannelLetters(
                builder,
                'ДЕТСКИЙ ЦЕНТР',
                5.716,
                3.823,
                1.934,
                6.192,
                0.601,
                chalk,
                lead,
                0.082,
            );
        } else if (k === 0) {
            sign(1, -5.401, 3.753, 1.911, 6.674, 0.861);
        } else if (k === 3) {
            sign(2, 7.311, 3.782, 1.912, 4.691, 0.739);
        } else {
            sign(3, 0.277, 3.781, 1.944, 5.386, 0.743);
        }

        buildElevation(builder, {
            w,
            z: 0.042,
            base: 4.091,
            h: (base - 4.091) / 3,
            rows: 3,
            n: 8,
            width: 1.619,
            height: 1.837,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.flat,
            color: slate,
            seed: building.seed + k,
        });

        for (let j = 0; j <= 3; j++) {
            box(metal, cement, 0, 4.091 + (j * (base - 4.091)) / 3, 0.085, w + 0.059, 0.167, 0.279);
        }

        buildElevation(builder, {
            w,
            z: 0.042,
            base,
            h: 2.974,
            n: 10,
            rows: 20,
            width: 1.461,
            height: 1.498,
            color: ivory,
            kind: wallStyle.grout,
            tile: wallFinish.whiteBrick,
            seed: 3.044 * k,
        });

        for (const s of sides) {
            hotelBand(builder, s * 6.563, -0.249, 0, base, top);
            box(builder.matte, ochre, s * 10.016, base + 29.719, 0.05, 0.226, 59.532, 0.179);
        }

        if (k === 0 || k === 1) {
            addAddressPlate(builder, 'Пушкинская', '21', w * 0.388, 4.813, 0.204);
            builder.panel(builder.letters('21'), chalk, w * 0.412, 13.366, 0.197, 2.122, 1.618);
        }
    });

    for (const s of sides) {
        for (const d of sides) {
            hotelBand(builder, 13.585 * s, 13.563 * d, Math.atan2(-s, d), base, top + 0.268);
        }
    }

    buildTowerRoof(builder, 30.784, 29.872, top + 0.089, building.seed);
};

const firstShops = [
    'pharmaBlue',
    ['БЕЛЫЙ И ПУШИСТЫЙ', '26484b', 'f2efcf', 'ЗООМАГАЗИН'],
    ['ПОЛИГЛОТ-К', '274873', 'ffe95d'],
    ['ИМПУЛЬС', '8c7746', '26251d', 'ЭКСПЕРТНЫЙ ЦЕНТР'],
    ['БУДУАР', '604454', 'efe4cf', 'СТУДИЯ'],
    ['ИНВИТРО', '0e959a', 'ffffff', 'МЕДИЦИНСКИЙ ОФИС'],
    ['CRISTALEX', '1c2335', 'eeeedd', 'СТУДИЯ КРАСОТЫ'],
    ['БУХАНКА', '6d3123', 'ffe5aa', 'ПЕКАРНЯ'],
    ['MERRY M', '6d344d', 'f7e5df'],
    ['SENGEN', '393735', 'edeadf'],
    ['ПАРИКМАХЕРСКАЯ', '672d3e', 'fce5cc'],
    'ozon',
    'berries',
    'april',
    ['АПТЕКА', '8d2539', 'ffffff', 'ЭКОНОМ'],
    ['ВЕТ-М', '20668c', 'faeedf', 'ВЕТЕРИНАРНАЯ КЛИНИКА'],
    ['НАДЕЖДА', 'f3ede4', '3a515a', 'МЕДИЦИНСКИЙ ЦЕНТР'],
    ['KIDS VILLE', '096990', 'eee67c', 'ДЕТСКИЙ ЦЕНТР'],
];

const tenants = [
    [0, 76, 6.824, 2],
    [1, 66.1, 7.826, 19],
    [2, 57.588, 5.73, 11],
    [3, 47.661, 6.458, 8],
    [4, 27.773, 6.227, 5],
    [5, 7.213, 7.152, 2],
    [6, -4.297, 5.243, 6],
    [7, -10.511, 5.327, 4],
    [8, -18.761, 5.091, 9],
    [9, -27.483, 6.236, 9],
    [10, -43.174, 7.22, 5],
    [11, -52.016, 6.116, 24],
    [12, -60.166, 5.563, 24],
    [13, -68.341, 6.491, 2],
    [14, -79.758, 5.921, 2],
];

const pinkGallery = (builder, w, h, top, k, seed) => {
    const {box, metal} = builder;

    const n = Math.max(1, Math.round(w / 14.823)),
        span = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - 0.5 * n) * span;

        const l = top - 19 * h,
            tile = wallFinish.whiteBrick;

        buildElevation(builder, {
            x,
            z: 0.049,
            w: span,
            base: l,
            h,
            n: Math.round(span / 3.38),
            rows: 19,
            width: 1.676,
            height: 1.451,
            color: i % 3 === 0 ? pink : 0xe3_db_ce,
            tile,
            seed: seed + 0.017 * i,
        });

        if (i % 3 === 0) {
            const size = Math.min(span - 0.868, 7.238);

            buildBalconies(builder, {
                x,
                w: size,
                n: 5,
                base: l,
                h,
                rows: 19,
                z: 0.087,
                depth: 0.879,
                kind: wallStyle.loggia,
                tile,
                color: cream,
                seed: seed + i * 0.077,
            });
        } else if (i % 3 === 2 && k !== 3) {
            const r = Math.min(span * 0.344, 5.726);
            const curve = ellipse(x, 0, r, 1.317, PI, 0, 8);

            buildGlassRibbon(builder, curve, l, top, {
                n: 7,
                rows: 19,
                tint: 0xd9_c8_b3,
                recess: 1.122,
                split: false,
                home: true,
                loggia: true,
                seed: seed + i * 0.024,
            });

            buildGlassRoof(builder, curve.toReversed(), top + 0.061, 0.225, lead, cement);
        }

        if (i % 3 === 1) {
            builder.level(226);

            for (let j = 1; j < 18; j += 6) {
                buildAirConditioner(
                    builder,
                    x + span * 0.179,
                    l + h * (j + (i % 3) * 0.51) + 0.664,
                    0.161,
                );
            }

            builder.level();
        }

        for (const u of [-0.5, 0.5]) {
            box(
                builder.matte,
                0xe5_d2_c3,
                x + u * span,
                top * 0.5 + 2.016,
                0.031,
                0.086,
                top - 4.026,
                0.167,
            );
        }
    }

    for (const pinkGalleryHeight of [6.244, top - 2.067, top - 0.041]) {
        box(metal, rose, 0, pinkGalleryHeight, 0.067, w, 0.334, 0.249);
    }
};

export const buildPushkinskaya15 = (builder, building) => {
    const {box, metal} = builder;

    const loop = corners(building, builder.f),
        top = 61.329;

    const draw = buildStoreStrips(builder, 'push-15', firstShops);

    buildArcadeShell(builder, loop, top, cream, (k, w, base) => {
        pinkGallery(builder, w, 3.003, top, k, building.seed + k);
        const n = Math.max(1, Math.floor(w / 3.974));

        buildElevation(builder, {
            z: 0.073,
            w,
            base: base - 0.228,
            h: 4.631 - base,
            n,
            rows: 1,
            width: 1.63,
            height: 1.539,
            tile: wallFinish.whiteBrick,
            color: k === 7 ? 0xc0_b5_ad : pink,
            kind: wallStyle.flat,
            seed: k + 1.365,
        });

        box(builder.concrete, 0x73_78_7b, 0, base + 0.16, 0.092, w + 0.041, 0.864, 0.194);

        for (const h of [1.046, 2.817, 4.164]) {
            box(metal, h > 4 ? 0xb1_a3_99 : 0xe6_d4_c2, 0, h, 0.097, w + 0.067, 0.164, 0.192);
        }

        if (k === 7) {
            for (const [id, x, width, room] of tenants) {
                const y = fascia(builder, loop, k, x);

                entranceBay(
                    builder,
                    draw,
                    id,
                    x,
                    width,
                    y + 0.282,
                    room,
                    id % 4 === 0 ? 0xc2_bd_b2 : 0xdf_db_d9,
                    id === 0 || id === 12 || id === 14,
                );
            }

            for (const x of [-35.913, 15.913, 37.884]) {
                let selectedIndex;

                if (x > 33) {
                    selectedIndex = 5;
                } else {
                    selectedIndex = x < 0 ? 2 : 4;
                }

                buildEntrance(builder, x, 0.12, fascia(builder, loop, k, x), {
                    door: 0x68_56_56,
                    index: selectedIndex,
                    color: 0xd8_c8_b7,
                });
            }

            addAddressPlate(builder, 'Пушкинская', '15', -83.667, 3.928, 0.236);
        } else if (k === 3 || k === 2 || k === 4) {
            let arcadeShellCount;

            if (k === 3) {
                arcadeShellCount = 5;
            } else {
                arcadeShellCount = k === 2 ? 2 : 1;
            }

            for (let i = 0; i < arcadeShellCount; i++) {
                const x = ((i + 0.5 - arcadeShellCount * 0.5) * w) / arcadeShellCount,
                    y = fascia(builder, loop, k, x);

                buildEntrance(builder, x, 0.11, y, {
                    door: 0x9b_62_4c,
                    index: i + 1,
                    color: 0xb5_a8_9e,
                });

                box(metal, maroon, x, y + 3.031, 1.236, 5.241, 0.351, 2.574, 0, 0.067);
                box(metal, 0xb7_af_ac, x, y + 1.354, 0.221, 8.973, 0.145, 0.287);
            }
        } else if (k === 0 || k === 6) {
            const x = k === 6 ? -6.511 : 14.641;

            entranceBay(
                builder,
                draw,
                k === 6 ? 15 : 16,
                x,
                6.388,
                fascia(builder, loop, k, x) + 0.24,
                2,
                chalk,
                true,
            );

            if (!k) {
                entranceBay(
                    builder,
                    draw,
                    17,
                    -6.18,
                    7.138,
                    fascia(builder, loop, k, -6.18) + 0.255,
                    8,
                );
            }
        }
    });

    for (const [x, z, a] of [
        [-77.19, 3.872, PI * 0.5],
        [76.443, 5.822, PI * 0.5],
        [-44.211, 24.817, 0],
        [0.159, 24.817, 0],
        [44.311, 24.817, 0],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildTowerRoof(builder, 27.654, 12.472, top + 0.086, building.seed),
        );
    }
};

const bayWindows = (builder, lo, width, base, seed, k) => {
    if (width < 0.24) {
        return;
    }

    const n = Math.max(1, Math.round(width / 3.574));
    const x = lo + width * 0.5;

    buildElevation(builder, {
        x,
        z: 0.061,
        w: width,
        base: base - 0.717,
        h: 4.952 - base,
        n,
        width: 1.693,
        height: 1.539,
        rows: 1,
        tile: wallFinish.whiteBrick,
        color: rose,
        kind: wallStyle.flat,
        seed: seed + k,
    });

    builder.box(builder.concrete, 0x8c_85_82, x, base - 0.193, 0.083, width, 0.97, 0.178);
    builder.box(builder.metal, 0xe1_b7_43, x, 3.616, 0.117, width, 0.061, 0.071);
    builder.box(builder.matte, 0xe5_db_c9, x, 3.962, 0.085, width, 0.289, 0.141);
};

const blade = (builder, draw, x, y, z, w, index, room) => {
    const {box, metal} = builder;
    buildShopBay(builder, x, z + 0.312, w, y, 2.876, {id: room, door: 2, n: 6, frame: cream});
    box(metal, 0xca_c7_be, x, y + 3.253, z + 1.616, w + 0.671, 0.977, 3.347);

    for (const s of sides) {
        box(
            builder.matte,
            0xaf_77_6b,
            x + s * (w * 0.5 - 0.458),
            y + 1.327,
            z + 2.772,
            0.413,
            2.967,
            0.513,
        );
    }

    draw(index, x, y + 3.262, z + 3.423, w - 0.601, 0.765);
};

const shops13 = [
    'bristol',
    'berries',
    ['ПЕНТАБОКС', 'e0ebee', '2b588d'],
    ['МАКСИФИТ', '5cbe35', '1b2d26', 'СПОРТИВНЫЙ КЛУБ'],
    ['ШАРЫ', 'e16c73', 'ffffff'],
    ['САНТЕХНИКА', '234b91', 'fdf7f0', 'ЭЛЕКТРОТОВАРЫ'],
    ['Подружка', 'e03583', 'fff6f1', '', 'italic bold 109px Georgia'],
    'farmLand',
    'ozon',
    ['ЦВЕТЫ', '673646', 'f3efe2'],
];

export const buildPushkinskaya13 = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);
    const top = 31.535;
    const lower = 4.31;
    const half = 2.87;
    const sign = buildStoreStrips(builder, 'push-13', shops13);
    buildGlassRoof(builder, loop, top, 0.218, lead, 0x60_5f_5d);

    for (const [k, [x, z]] of loop.entries()) {
        const [u, v] = loop[(k + 1) % loop.length];
        const cx = (x + u) * 0.5;
        const cz = (z + v) * 0.5;
        const a = Math.atan2(z - v, x - u);
        const w = Math.hypot(x - u, z - v);
        const base = fascia(builder, loop, k, 0);

        builder.pose(cx, 0, cz, a, () => {
            const runs = [];

            if (k === 0 || k === 5) {
                const dx = (TENISTY_UNDERPASS_X - cx) / Math.cos(a);
                runs.push([-w * 0.5, dx - half], [dx + half, w * 0.5]);

                box(
                    builder.concrete,
                    0x9c_90_84,
                    dx,
                    lower + 0.247,
                    0.068,
                    2 * half + 0.486,
                    0.581,
                    0.348,
                );

                for (const s of sides) {
                    const q = dx + s * (half + 0.092);
                    box(metal, 0xe5_bc_47, q, 2.063, 0.133, 0.079, 4.087, 0.078);
                    box(metal, lead, q, 0.51, 0.144, 0.103, 1.193, 0.104);
                    box(metal, 0xe5_bb_41, q - s * 0.371, 4.062, 0.137, 0.816, 0.075, 0.075);
                }
            } else {
                runs.push([-w * 0.5, w * 0.5]);
            }

            for (const [lo, end] of runs) {
                const width = end - lo;

                bayWindows(
                    builder,
                    lo,
                    width,
                    fascia(builder, loop, k, (lo + end) * 0.5),
                    building.seed,
                    k,
                );

                box(
                    builder.matte,
                    rose,
                    lo + width * 0.5,
                    (lower + base) * 0.5 - 0.427,
                    -0.116,
                    width,
                    lower - base + 0.884,
                    0.212,
                );
            }

            box(builder.matte, cream, 0, (lower + top) * 0.5, -0.116, w, top - lower, 0.231);

            const n = Math.max(1, Math.round(w / 11.351)),
                span = w / n;

            for (let i = 0; i < n; i++) {
                const innerX = (i + 0.5 - n * 0.5) * span;

                const options = {
                    z: 0.046,
                    w: span,
                    x: innerX,
                    h: 3.019,
                    base: lower,
                    n: Math.max(1, Math.round(span / 3.619)),
                    width: 1.861,
                    height: 1.54,
                    tile: wallFinish.whiteBrick,
                    color: cream,
                    kind: wallStyle.flat,
                    seed: building.seed + i * 0.183 + k,
                };

                buildElevation(builder, {...options, rows: 9});

                if (k === 4 || k === 6 || i % 4 === 3) {
                    buildBalconies(builder, {
                        x: innerX,
                        w: span * 0.631,
                        z: 0.057,
                        n: 4,
                        h: 3.019,
                        rows: 9,
                        depth: 0.643,
                        base: lower,
                        color: rose,
                        kind: wallStyle.loggia,
                        tile: wallFinish.whiteBrick,
                        seed: building.seed + i * 0.083 + k,
                    });
                } else if (i % 3 === 1) {
                    buildElevation(builder, {...options, rows: 2, z: 0.064, color: rose});
                    buildAirConditioner(builder, innerX + 0.663, 5.121, 0.146);
                }

                if (k === 0 || k === 5) {
                    const rel = (TENISTY_UNDERPASS_X - cx) / Math.cos(a);

                    if (i % 2 !== 0 && Math.abs(innerX - rel) > 5.814 && Math.abs(innerX) < 34.81) {
                        buildEntrance(builder, innerX, 0.11, fascia(builder, loop, k, innerX), {
                            index: i + 1,
                            door: 0x72_67_60,
                            color: 0xd5_9f_92,
                            posts: false,
                        });
                    }
                }
            }

            if (k === 5) {
                const draw = (j, drawX, drawWidth, id, gallery = false) => {
                    const dx = drawX - cx,
                        y = fascia(builder, loop, k, dx) + 0.277;

                    if (gallery) {
                        blade(builder, sign, dx, y, 0.055, drawWidth, j, id);
                    } else {
                        entranceBay(builder, sign, j, dx, drawWidth, y, id);
                    }
                };

                draw(0, 75.892, 8.763, 17, true);
                draw(1, 67.311, 5.623, 24);
                draw(2, 55.976, 6.616, 15);
                draw(3, 47.592, 5.381, 8);
                draw(4, -38.677, 4.682, 10);
                draw(8, -51.183, 5.66, 24);
                draw(5, -60.757, 6.316, 13);
                draw(6, -68.174, 5.426, 6, true);
                addAddressPlate(builder, 'Пушкинская', '13', 36.352, 3.163, 0.223);
            } else if (k === 6) {
                blade(builder, sign, -0.575, base + 0.288, 0.212, 9.409, 6, 6);
            } else if (k === 7) {
                entranceBay(
                    builder,
                    sign,
                    7,
                    5.774,
                    7.991,
                    fascia(builder, loop, k, 5.774) + 0.216,
                    2,
                );

                entranceBay(
                    builder,
                    sign,
                    9,
                    24.111,
                    7.119,
                    fascia(builder, loop, k, 24.111) + 0.216,
                    3,
                );
            }
        });
    }

    for (let i = 0; i < 6; i++) {
        builder.pose((i - 2.5) * 22.445, 0, 30.17, 0, () =>
            buildTowerRoof(builder, 18.469, 10.288, top + 0.066, building.seed),
        );
    }

    builder.pose(-72.756, 0, -8.368, PI * 0.5, () =>
        buildTowerRoof(builder, 35.085, 12.322, top + 0.039, building.seed),
    );
};
