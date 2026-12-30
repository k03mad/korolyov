import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildShopRails,
    buildBladeSign,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    kanyonWallOutline,
    kanyonColumnPositions,
    grabinaPolePositions,
} from '../../railway/podlipki-dachnye/station-square-plan.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../kaliningradskaya/courtyard-lighting.js';

const {PI} = Math;
const bronze = 0x5c_42_35;
const iron = 0x42_3e_3d;
const steel = 0x74_6e_64;
const dark = 0x31_2b_2c;
const ice = 0xe6_e1_d6;
const white = 0xfc_f9_f2;
const lime = 0x76_ad_2a;
const green = 0x18_86_43;
const sky = 0x22_79_a7;
const amber = 0xf3_bd_34;

const moon = ctx => {
    ctx.fillStyle = '#ffcb34';
    ctx.beginPath();
    ctx.arc(87, 66, 54, 0.733, 5.864);
    ctx.lineTo(72, 59);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c3863b';

    for (const [x, y, r] of [
        [61, 44, 7],
        [66, 83, 10],
        [91, 101, 5],
        [89, 27, 6],
    ]) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * PI);
        ctx.fill();
    }
};

const fix = ctx => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(93, 68, 54, 0, 2 * PI);
    ctx.fill();
    ctx.strokeStyle = '#224f83';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.font = '900 91px Arial';
    ctx.fillStyle = '#326498';
    ctx.fillText('F', 93, 72);
};

const places = [
    ['СЫР ДА МАСЛО', '1876b6', 'ffc432', 'ЭКОЛОГИЧЕСКИ ЧИСТЫЕ ПРОДУКТЫ', '900 93px Arial', moon],
    ['FIX price', '82b32d', 'ffffff', 'ТОВАРЫ ДЛЯ ДОМА', '900 96px Arial', fix],
    ['СТОМАТОЛОГИЯ', '383234', 'e7e6dd', 'АЛЬФА-ДЕНТ'],
    ['КОФЕ С СОБОЙ', '504032', 'fff8db', 'КАПУЧИНО     ЛАТТЕ     АМЕРИКАНО'],
    ['ЗАЛ ТРЕНИРОВОК', 'a73432', 'fffaf1', 'КАПОЭЙРА'],
    'berries',
    ['БОЛЬШИЕ РАЗМЕРЫ', '8d1635', 'fbf8e6'],
    ['ПУНКТ ВЫДАЧИ', '67246a', 'f1f0eb'],
    ['РЕМОНТ', '333e49', 'f0da54', 'ТЕЛЕВИЗОРОВ И ЭЛЕКТРОНИКИ'],
    ['F', 'e9fcdf', '194a72'],
    ['С', '148562', 'e7fcf6'],
];

const sber = (builder, x, y, z, width) => {
    const logo = builder.graphic('kanyon-bank', 1536, 168, (ctx, w, h) => {
        const gradient = ctx.createLinearGradient(0, 0, w, 0);

        for (const [t, col] of [
            [0, '#2ba798'],
            [0.076, '#bde6c5'],
            [0.16, '#f3f5f1'],
            [0.657, '#f2f4ee'],
            [0.83, '#dacc27'],
            [0.91, '#2eb062'],
            [1, '#0e80a6'],
        ]) {
            gradient.addColorStop(t, col);
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.translate(483, 84);
        ctx.scale(0.822, 0.822);
        ctx.lineWidth = 16;
        ctx.strokeStyle = '#268945';
        ctx.beginPath();
        ctx.arc(0, 0, 61, -0.159, 5.429);
        ctx.stroke();
        ctx.strokeStyle = '#87b63d';
        ctx.beginPath();
        ctx.arc(0, 0, 61, 1.784, 3.151);
        ctx.stroke();
        ctx.strokeStyle = '#4b96c2';
        ctx.beginPath();
        ctx.arc(0, 0, 61, 0.528, 1.961);
        ctx.stroke();
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#2aa251';
        ctx.beginPath();
        ctx.moveTo(-26, -6);
        ctx.lineTo(-4, 12);
        ctx.lineTo(63, -41);
        ctx.stroke();
        ctx.restore();
        ctx.textAlign = 'left';
        ctx.fillStyle = '#238642';
        ctx.textBaseline = 'middle';
        ctx.font = '900 109px Arial';
        ctx.fillText('СБЕР', 565, 93);
    });

    builder.panel(logo, 0xff_ff_ff, x, y, z, width, 1.165);
};

const underpass = (builder, l, r, z, sign, bank = false) => {
    const {box, metal, lamp, concrete, matte} = builder;

    const w = r - l,
        x = (r + l) * 0.5;

    const color = bank ? 0xb7_b8_ad : 0xc6_89_4a;
    const h = bank ? 0.734 : 0.697;
    const n = bank ? 5 : 4;

    buildShopBay(builder, x, z + 0.133, w - 0.596, h, 2.833, {
        n: bank ? 8 : 6,
        id: bank ? 6 : 9,
        door: bank ? 3 : 2,
        leaves: 2,
        transom: 2.178,
        frame: bank ? iron : white,
    });

    box(matte, color, x, h * 0.5, z + 0.748, w - 0.531, h, 1.533);
    const span = bank ? 6.201 : 7.391;

    for (let i = 0; i < n; i++) {
        const v = z + 1.663 + 0.312 * i;
        const k = h - (i * h) / n;
        box(concrete, color, x, k * 0.5 - 0.151, v, span, k + 0.273, 0.343);
        box(metal, bank ? steel : amber, x, k - 0.079, v + 0.182, span, 0.06, 0.025);
    }

    for (const s of [-1, 1]) {
        builder.pose(x + s * (span * 0.5 - 0.102), h, z + 0.711, -PI * 0.5, () => {
            buildShopRails(builder, -0.372, 0.863, 0.018, 0.018, 0, steel, 1);
            buildShopRails(builder, 0.863, 0.884 + 0.313 * n, 0.018, -h, 0, steel, 2);
        });
    }

    box(metal, iron, x, 3.974, z * 0.5, w + 0.322, 0.416, -z + 0.59);
    box(metal, 0xb6_ae_a1, x, 3.717, z * 0.5, w + 0.241, 0.194, -z + 0.428);

    for (const k of [-1, 0, 1]) {
        for (const v of [-1.141, -3.429]) {
            box(metal, steel, x + k * w * 0.327, 3.588, v, 0.659, 0.071, 0.667);

            for (let i = 0; i < 4; i++) {
                box(
                    lamp,
                    builder.light(0xff_ef_d7, 0.953),
                    x + k * w * 0.327,
                    3.541,
                    v + 0.137 * (i - 1.5),
                    0.547,
                    0.05,
                    0.077,
                );
            }
        }
    }

    if (bank) {
        box(metal, ice, x, 4.274, 0.105, w + 0.572, 1.231, 0.445);
        sber(builder, x, 4.277, 0.341, w + 0.518);

        buildBladeSign(
            builder,
            r - 0.593,
            4.282,
            0.358,
            0.738,
            0.738,
            green,
            (buildBladeSignWidth, buildBladeSignHeight) =>
                sign(10, 0, 0, 0.046, buildBladeSignWidth, buildBladeSignHeight, 0),
        );

        for (const [u, k] of [
            [r - 0.958, 0],
            [l + 1.187, 1],
        ]) {
            box(metal, k ? 0x16_77_64 : 0x9c_a4_9a, u, 1.791, z + 0.639, 0.893, 1.997, 0.779);
            box(builder.glass, 0x26_3e_42, u, 2.138, z + 1.039, 0.669, 0.489, 0.048);
            box(lamp, builder.light(0x55_aa_81, 0.95), u, 2.664, z + 1.038, 0.785, 0.139, 0.093);
            box(metal, iron, u, 1.817, z + 1.023, 0.559, 0.093, 0.379);
        }
    } else {
        box(metal, lime, x, 4.264, 0.063, w + 0.52, 1.247, 0.511);
        sign(1, x, 4.257, 0.346, 5.644, 1.091);

        buildBladeSign(
            builder,
            r - 0.327,
            4.246,
            0.31,
            0.752,
            0.736,
            lime,
            (buildBladeSignWidth, buildBladeSignHeight) =>
                sign(9, 0, 0, 0.025, buildBladeSignWidth * 0.861, buildBladeSignHeight * 0.88, 0),
        );

        builder.pose(r + 0.015, 0, -2.36, -PI * 0.5, () => sign(2, 0, 4.251, 0.071, 4.711, 1.177));
    }
};

const cafe = (builder, w, sign) => {
    const {box, metal, matte} = builder;
    const left = -w * 0.5;

    buildElevation(builder, {
        w,
        z: 0.031,
        h: 4.162,
        base: -0.212,
        rows: 1,
        n: 1,
        width: 0,
        tile: wallFinish.stack,
        color: 0x7d_61_55,
    });

    for (const [x, width, id] of [
        [left + 3.726, 3.038, 18],
        [left + 9.125, 3.447, 11],
    ]) {
        buildShopBay(builder, x, 0.101, width, 0.552, 2.65, {
            n: 3,
            id,
            frame: ice,
            transom: 2.289,
            sill: 0.268,
        });

        box(metal, steel, x, 0.803, 0.169, width + 0.094, 0.118, 0.354);
    }

    buildShopBay(builder, left + 0.981, 0.091, 1.793, 0.386, 2.978, {
        n: 2,
        id: 18,
        door: 0,
        frame: bronze,
    });

    box(metal, sky, left + 2.939, 4.183, 0.13, 5.968, 1.252, 0.391);
    sign(0, left + 2.939, 4.201, 0.378, 5.856, 1.157, 0.081);
    box(matte, 0x63_50_46, left + 9.331, 4.161, 0.105, 6.753, 1.204, 0.302);

    buildChannelLetters(
        builder,
        'КОФЕЙНЯ',
        left + 9.33,
        4.163,
        0.262,
        5.415,
        0.549,
        white,
        steel,
        0.091,
        4.664,
    );

    box(matte, 0xd7_d1_b3, left + 6.117, 1.917, 0.159, 1.556, 1.431, 0.142);
    sign(3, left + 6.122, 1.991, 0.259, 1.462, 0.548, 0);
    builder.level(186);

    for (const x of [left + 0.491, left + 1.607]) {
        buildCondenser(builder, x, 3.384, 0.119);
    }

    builder.level();
};

export const buildKanyonShoppingCentre = builder => {
    const {box, metal, matte, skin, pose} = builder;
    const sign = buildStoreStrips(builder, 'grabina-kanyon', places);

    buildArcadeShell(
        builder,
        kanyonWallOutline,
        4.083,
        bronze,
        (i, w) => {
            if (i === 4) {
                cafe(builder, w, sign);
                return;
            }

            if (i === 6 || i === 2) {
                return;
            }

            if (i === 0 || i === 1 || i === 8 || i === 9) {
                buildElevation(builder, {
                    w,
                    z: 0.018,
                    base: 0.116,
                    h: 3.962,
                    n: Math.round(w / 3.688) || 1,
                    rows: 1,
                    width: 1.886,
                    height: 1.87,
                    tile: wallFinish.stack,
                    kind: wallStyle.flat,
                    color: 0x8c_6c_54,
                });

                if (i === 1) {
                    buildShopBay(builder, w * 0.5 - 2.481, 0.101, 4.621, 0.328, 3.188, {
                        n: 4,
                        door: 1,
                        id: 25,
                        frame: ice,
                    });

                    sign(2, w * 0.5 - 3.022, 3.517, 0.264, 5.337, 0.739);
                } else if (i === 0) {
                    buildShutter(builder, 12.681, 0.206, 2.466, 0.154, 2.623, steel, true);
                } else if (i === 9) {
                    buildShutter(builder, 6.421, 0.163, 1.911, 0.168, 2.339, bronze);
                }
            }
        },
        steel,
    );

    underpass(builder, -13.064, -3.158, -4.817, sign, true);
    underpass(builder, 9.592, 17.654, -5.015, sign);

    for (const [x, z] of kanyonColumnPositions) {
        box(builder.concrete, 0x76_5d_4e, x, 1.831, z, 0.526, 3.991, 0.558);
        box(builder.granite, dark, x, 0.262, z, 0.546, 0.921, 0.572);
    }

    box(matte, bronze, 0.231, 5.821, -13.872, 34.853, 3.872, 23.05);

    for (const [x, width, z] of [
        [-8.694, 17.293, -1.238],
        [9.309, 16.527, -2.113],
    ]) {
        box(builder.matte, 0x74_50_3f, x, 6.065, z - 0.432, width, 3.548, 0.831);

        buildElevation(builder, {
            w: width,
            x,
            z,
            h: 3.573,
            base: 4.284,
            rows: 1,
            n: 1,
            width: 0,
            tile: wallFinish.stack,
            color: 0x81_5e_47,
        });

        for (const s of [-1, 1]) {
            buildShopBay(builder, x + s * width * 0.237, z + 0.023, width * 0.318, 5.05, 2.313, {
                n: 4,
                id: 6,
                frame: iron,
                transom: 1.673,
                tint: 0xa7_ac_bc,
            });
        }

        box(metal, dark, x, 7.838, z + 0.187, width + 0.282, 0.253, 0.826);
    }

    for (const s of [-1, 1]) {
        pose(s > 0 ? 17.694 : -17.237, 0, -13.764, -s * PI * 0.5, () => {
            buildCladdingSheets(
                builder,
                0xb4_8c_65,
                0,
                0.117,
                23.652,
                4.129,
                3.653,
                1.226,
                0.872,
                bronze,
            );

            for (let j = 0; j < 3; j++) {
                buildShopBay(builder, (j - 1) * 7.117, 0.181, 5.626, 4.87, 2.29, {
                    n: 4,
                    id: 25,
                    frame: iron,
                    transom: 1.629,
                });
            }

            skin(
                matte,
                0xb9_95_75,
                [
                    [
                        [-12.462, 7.736, 0.11],
                        [12.462, 7.736, 0.11],
                    ],
                    [
                        [0.044, 10.367, 0.11],
                        [0.045, 10.367, 0.11],
                    ],
                ],
                true,
            );

            buildRainPipe(builder, 11.447, 7.715, 0.241);
        });

        const v = -13.764 + s * 12.759;
        const roof = 0x62_57_51;

        skin(
            metal,
            roof,
            [
                [
                    [-17.492, 7.857, v],
                    [17.987, 7.857, v],
                ],
                [
                    [-17.492, 10.544, -13.764],
                    [17.987, 10.544, -13.764],
                ],
            ],
            true,
        );

        box(metal, iron, 0.247, 7.781, v, 35.65, 0.211, 0.174);

        for (const x of [-17.461, 17.943]) {
            builder.rod(metal, iron, [x, 7.831, v], [x, 10.531, -13.764], 0.208);
        }
    }
};

export const buildKanyonOfficeAnnex = (builder, building) => {
    const sign = buildStoreStrips(builder, 'grabina-kanyon', places);

    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                z: 0.009,
                base: 0.072,
                h: 3.691,
                rows: 2,
                n: Math.ceil(w / 4.212),
                tile: wallFinish.silicate,
                color: 0xd9_bb_95,
                width: i === 2 ? 1.544 : 2.088,
                height: 1.842,
            });

            if (i === 0 || i === 1) {
                const x = i === 0 ? 0 : -w * 0.5 + 3.287;

                buildShopBay(builder, x, 0.086, 6.262, 0.224, 2.981, {
                    id: 24,
                    n: 5,
                    door: 1,
                    frame: 0x58_41_52,
                });

                sign(i === 0 ? 5 : 7, x, 3.324, 0.247, 6.56, 0.773);

                if (i === 1) {
                    sign(6, x + 6.788, 3.38, 0.231, 5.542, 0.639);
                }
            }

            if (i === 2) {
                buildShutter(builder, 1.244, 0.104, 1.383, y + 0.136);
            }

            if (i === 1) {
                buildCondenser(builder, -4.927, 3.492, 0.153);
            }

            if (i === 1) {
                sign(4, 4.962, 7.096, 0.245, 6.741, 0.786);
            }

            builder.box(builder.metal, 0x59_70_57, 0, 7.433, 0.062, w + 0.166, 0.358, 0.413);
        },
        0xbb_9c_77,
    );
};

export const buildGrabinaOverheadWire = builder => {
    for (const [i, q] of grabinaPolePositions.entries()) {
        buildCourtyardLightMast(builder, 14 + i, q);

        if (!i) {
            continue;
        }

        for (const u of [-0.483, 0.483]) {
            const at = ([x, z]) => [x + u, 8.398 + builder.ground(x, z), z];

            buildOverheadLightWire(
                builder,
                at(grabinaPolePositions[i - 1]),
                at(q),
                1,
                0.889 + 0.176 * Math.cos(i),
            );
        }

        const at = ([x, z]) => [x, 6.174 + builder.ground(x, z), z];
        buildOverheadLightWire(builder, at(grabinaPolePositions[i - 1]), at(q), 1, 0.587);
    }
};
