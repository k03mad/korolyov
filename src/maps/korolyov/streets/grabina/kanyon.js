import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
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

import {buildKanyonAccess, buildKanyonDoor} from './kanyon-entrances.js';
import {buildKanyonGable, buildKanyonServiceWall} from './kanyon-service.js';

const {PI} = Math;
const bronze = 0x5c_42_35;
const iron = 0x42_3e_3d;
const steel = 0x74_6e_64;
const dark = 0x31_2b_2c;
const ice = 0xe6_e1_d6;
const white = 0xfc_f9_f2;
const lime = 0x76_ad_2a;
const sky = 0x22_79_a7;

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
    ctx.fillStyle = '#ffffff';
};

const places = [
    ['СЫР ДА МАСЛО', '1876b6', 'ffc432', 'ЭКОЛОГИЧЕСКИ ЧИСТЫЕ ПРОДУКТЫ', '900 93px Arial', moon],
    ['FIX price', '76ad2a', 'ffffff', '', '900 96px Arial', fix],
    ['СТОМАТОЛОГИЯ', '2f3035', 'f1f0e9', '', '900 85px Arial'],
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

const trainingPoster = (builder, x) => {
    const poster = builder.graphic('kanyon-training', 714, 441, (ctx, w, h) => {
        ctx.fillStyle = '#eeeae5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#394354';
        ctx.fillRect(0, 0, w, 92);
        ctx.textAlign = 'center';
        ctx.font = '900 41px Arial';
        ctx.fillStyle = '#f9875d';
        ctx.fillText('ТРЕНИРОВОЧНЫЙ ЦЕНТР', w * 0.535, 43, 614);
        ctx.fillRect(0, 364, w, 43);
        ctx.fillStyle = '#f6f7f4';
        ctx.font = 'bold 27px Arial';
        ctx.fillText('ПРИГЛАШАЕТ ДЕТЕЙ И ВЗРОСЛЫХ', w * 0.535, 77);
        ctx.fillStyle = '#45414b';
        ctx.textAlign = 'left';
        ctx.font = 'bold 22px Arial';

        for (const [i, t] of [
            'КАПОЭЙРА',
            'ХУДОЖЕСТВЕННАЯ ГИМНАСТИКА',
            'АКРОБАТИКА',
            'СПОРТИВНАЯ АЭРОБИКА',
            'ЦИРКОВАЯ АКРОБАТИКА',
        ].entries()) {
            ctx.fillText(`• ${t}`, 289, 162 + 40 * i, 391);
        }

        ctx.fillStyle = '#cb5e3f';
        ctx.fillRect(0, 132, 165, 36);
        ctx.beginPath();
        ctx.moveTo(132, 132);
        ctx.lineTo(284, 257);
        ctx.lineTo(158, 386);
        ctx.lineTo(0, 386);
        ctx.lineTo(0, 168);
        ctx.closePath();
        ctx.fill();
        ctx.font = '900 50px Arial';
        ctx.fillStyle = '#fff1bc';
        ctx.fillText('JUNGLE', 24, 282, 181);
    });

    builder.box(builder.metal, steel, x, 1.916, 0.132, 3.257, 2.079, 0.146);
    builder.panel(poster, white, x, 1.916, 0.218, 3.211, 2.047);
};

const fixBlade = builder => {
    const x = 17.481;

    for (const dy of [-0.167, 0.167]) {
        builder.box(builder.metal, iron, x, 4.291 + dy, 0.482, 0.065, 0.044, 0.538);
    }

    const icon = builder.graphic(
        'kanyon-fix-icon',
        172,
        172,
        ctx => {
            ctx.fillStyle = '#294977';
            ctx.beginPath();
            ctx.arc(86, 86, 85, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#a5d942';
            ctx.beginPath();
            ctx.arc(86, 86, 79, 0, 2 * PI);
            ctx.fill();
            ctx.translate(-7, 18);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            fix(ctx);
        },
        true,
    );

    builder.rod(
        builder.metal,
        0x24_4a_67,
        [x - 0.086, 4.291, 0.917],
        [x + 0.086, 4.291, 0.917],
        0.719,
        0.719,
        22,
    );

    for (const s of [-1, 1]) {
        builder.panel(icon, white, x + 0.102 * s, 4.291, 0.917, 0.732, 0.732, (-s * PI) / 2);
    }

    const curtains = builder.graphic('kanyon-curtains', 146, 474, (ctx, w, h) => {
        ctx.fillStyle = '#902848';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff4ec';
        ctx.textAlign = 'center';
        ctx.font = '900 58px Arial';

        for (const [i, t] of ['МЕБЕЛЬ', 'ШТОРЫ'].entries()) {
            [...t].forEach((letter, j) =>
                ctx.fillText(letter, i ? 104 : 42, 58 + (301 * j) / (t.length - 1)),
            );
        }

        ctx.font = 'bold 30px Arial';
        ctx.fillText('НА ЗАКАЗ', 73, 409, 133);
        ctx.fillText('3 ЭТАЖ', 73, 453, 133);
    });

    builder.panel(curtains, white, 17.565, 2.317, -0.34, 0.527, 1.912, -PI / 2);
};

const portico = (builder, l, r, z, sign, bank = false) => {
    const {box, metal, lamp} = builder;

    const w = r - l,
        x = (r + l) * 0.5;

    const depth = bank ? -z + 0.463 : 11.745;
    box(metal, iron, x, 3.978, 0.284 - depth / 2, w + 0.322, 0.416, depth);
    box(metal, 0xb6_ae_a1, x, 3.717, 0.208 - depth / 2, w + 0.241, 0.194, depth);

    for (const k of [-1, 0, 1]) {
        for (const v of [-1.141, -3.429]) {
            const u = x + k * w * 0.327;
            box(metal, steel, u, 3.588, v, 0.659, 0.071, 0.667);

            for (let i = 0; i < 4; i++) {
                box(
                    lamp,
                    builder.light(0xff_ef_d7, 0.953),
                    u,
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
        box(metal, 0xb7_b4_ac, -15.149, 4.052, 0.137, 4.224, 0.816, 0.346);
        box(metal, 0xc3_bf_b8, -15.124, 3.772, -2.548, 4.285, 0.284, 5.464);

        for (let i = 0; i < 39; i++) {
            box(metal, steel, -17.143 + i * 0.101, 4.053, 0.319, 0.018, 0.812, 0.027);
        }

        return;
    }

    box(metal, lime, x, 4.264, 0.063, w + 0.52, 1.247, 0.511);
    sign(1, x, 4.257, 0.346, 4.667, 1.052, 0);
    fixBlade(builder);

    builder.pose(r + 0.149, 0, -2.36, -PI * 0.5, () => {
        sign(2, 0, 4.251, 0.236, 5.277, 1.177, 0.273);
        builder.panel(builder.letters('альфа  дента'), 0x69_a4_cd, 0, 4.664, 0.269, 2.109, 0.214);
    });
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
        color: 0x6a_50_45,
    });

    for (const [x, width, id] of [
        [left + 2.814, 2.931, 18],
        [left + 9.965, 3.102, 11],
    ]) {
        buildShopBay(builder, x, 0.101, width, 0.552, 2.449, {
            n: 3,
            id,
            frame: ice,
            transom: 0,
            sill: 0.268,
        });

        box(metal, steel, x, 0.803, 0.169, width + 0.094, 0.118, 0.354);
    }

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

    trainingPoster(builder, left + 6.309);
    buildCondenser(builder, left + 0.49, 3.239, 0.134);

    const seal = builder.graphic(
        'kanyon-coffee',
        224,
        224,
        ctx => {
            ctx.fillStyle = '#efece5';
            ctx.beginPath();
            ctx.arc(112, 112, 109, 0, 2 * PI);
            ctx.fill();
            ctx.font = '129px Georgia';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#a5a099';
            ctx.fillText('A', 112, 165);
        },
        true,
    );

    builder.panel(seal, white, left + 9.965, 1.943, 0.251, 0.776, 0.776);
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
            if (i === 6) {
                cafe(builder, w, sign);
            } else if (i === 0 || i === 1 || i === 11) {
                buildKanyonServiceWall(builder, i, w);
            } else {
                buildKanyonDoor(builder, i, w, sign);
            }
        },
        steel,
    );

    buildKanyonAccess(builder);
    portico(builder, -13.064, -3.158, -4.817, sign, true);
    portico(builder, 9.592, 17.654, -5.015, sign);

    for (const [x, z] of kanyonColumnPositions) {
        box(builder.concrete, 0x76_5d_4e, x, 1.831, z, 0.526, 3.991, 0.558);
        box(builder.granite, dark, x, 0.262, z, 0.546, 0.921, 0.572);
    }

    box(matte, bronze, 0.231, 5.821, -13.872, 34.853, 3.872, 23.05);

    box(matte, bronze, 0.231, 5.868, -1.361, 34.853, 3.612, 2.053);

    buildElevation(builder, {
        x: 13.621,
        w: 8.097,
        h: 3.595,
        z: -0.313,
        base: 4.118,
        n: 1,
        width: 0,
        tile: wallFinish.stack,
        color: 0x6a_50_45,
    });

    buildCladdingSheets(builder, 0xc0_94_70, -10.193, -0.299, 14.078, 4.602, 3.153);
    box(matte, bronze, 3.216, 6.052, -0.268, 12.761, 3.786, 0.575);

    buildElevation(builder, {
        x: 3.216,
        w: 12.771,
        h: 3.699,
        z: 0.041,
        base: 4.118,
        n: 1,
        width: 0,
        tile: wallFinish.stack,
        color: 0x68_4e_44,
    });

    for (const x of [-0.364, 6.813]) {
        buildShopBay(builder, x, 0.094, 3.428, 5.134, 1.928, {
            n: 3,
            id: 6,
            frame: ice,
            sill: 0.042,
            tint: 0xa7_b1_c6,
        });
    }

    box(metal, dark, 3.216, 7.823, 0.018, 13.119, 0.235, 0.811);

    for (const s of [-1, 1]) {
        pose(s > 0 ? 17.694 : -17.237, 0, -13.764, -s * PI * 0.5, () => {
            buildKanyonGable(builder, s > 0);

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

            if (s > 0) {
                buildRainPipe(builder, 11.447, 7.715, 0.241);
            }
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
