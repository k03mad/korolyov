import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildAirConditioner} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildPorticoFlags} from '../../buildings/facades/civic-facades.js';
import {buildClinicRamp} from '../../buildings/facades/hospital.js';

import {buildRaisedShopSteps} from './shops.js';

const ivory = 0xef_e8_d7;
const lemon = 0xf5_df_9e;
const rust = 0x9b_65_5c;
const cream = 0xff_fa_eb;
const pine = 0x32_60_5a;
const grey = 0x81_7e_79;
const top = 20.796;
const eaves = 18.451;

const commerce = [
    ['ВИЗИТНАЯ КАРТОЧКА', 'f4ecde', 'b53932'],
    ['ПРЕССА', 'b04433', 'f3ecd9'],
    ['ВСЯ НЕДВИЖИМОСТЬ', 'eeede2', '25272a'],
    ['ГИД', 'f4edbd', '295c97'],
    ['ОГНЕТУШИТЕЛИ', 'af483d', 'f7e9d4'],
    ['МЕД', '1d784b', 'f2f2ef'],
    ['КОМПЬЮТЕРЫ', 'eeebda', 'a33724'],
    ['РЕМОНТ', '343c79', 'f0efdc', 'ТЕЛЕФОНОВ И НОУТБУКОВ'],
    ['АДВОКАТ', 'd7e1e3', '306a94'],
    ['ПРОДУКТЫ ИЗ ГРЕЦИИ', 'efe7de', 'ae3830'],
    ['БАНИ  САУНЫ', '216448', 'fff3db'],
    ['ГАРАНТИЯ', '285a44', 'f3efe0'],
    'ozon',
    ['КАРТРИДЖИ', 'e9e9dc', '1f1b1a'],
    ['Детский центр', 'efe9df', 'a03f35', 'РАЗВИТИЕ И ТВОРЧЕСТВО'],
    ['АДМИНИСТРАТИВНО-ДЕЛОВОЙ ЦЕНТР', '743238', 'eac888', 'микрорайона Юбилейный г. Королёва'],
    ['мои   документы', 'f2efea', '44352d'],
    ['СБЕРБАНК', '1e754b', 'f9f8ec'],
    'cityDrug',
    ['ЦВЕТЫ', '8f3945', 'fff3eb'],
    ['ФОТО', 'dc9323', '352827'],
    ['СЕРВИС', '2d4c73', 'ffffff'],
];

const glazing = (builder, w, z, y, h, bevel = 0.897) => {
    const n = Math.max(Math.round(w / 1.39), 2);
    const half = w * 0.5;
    const divide = (y + h) * 0.5;
    const head = [h - bevel, h, h - bevel];

    buildGlassRibbon(
        builder,
        [
            [-half, z],
            [0, z],
            [half, z],
        ],
        y,
        head,
        {
            rows: Math.round((h - y) / 1.448),
            n,
            split: false,
            tint: 0xd9_e2_e8,
            silver: true,
            seed: 0.312,
        },
    );

    for (const s of [-1, 1]) {
        builder.rod(
            builder.porcelain,
            ivory,
            [0, h + 0.103, z + 0.07],
            [s * half, h - bevel + 0.103, z + 0.07],
            0.228,
            0.191,
        );

        builder.box(
            builder.porcelain,
            ivory,
            s * (half + 0.098),
            divide - bevel * 0.49,
            z + 0.023,
            0.219,
            h - y - bevel + 0.165,
            0.164,
        );
    }

    builder.level(211);
    builder.box(builder.metal, 0xd3_d5_d2, 0, divide, z + 0.045, 0.089, h - y, 0.096);
    builder.level();
};

const stairs = (builder, x) => {
    const {box, matte, metal} = builder;
    box(matte, ivory, x, 12.137, 0.573, 5.712, 16.33, 1.127);
    box(metal, grey, x, 4.14, 0.736, 5.932, 0.137, 1.074);
    builder.pose(x, 0, 0, 0, () => glazing(builder, 4.629, 1.167, 4.24, 19.732, 1.03));

    for (const s of [-1, 1]) {
        builder.rod(matte, ivory, [x, 20.291, 1.253], [x + s * 2.868, 19.084, 1.253], 0.936, 0.253);
        builder.rod(metal, pine, [x, 20.836, 1.347], [x + s * 3.099, 19.599, 1.347], 0.19, 0.248);
    }
};

const upper = (builder, w, i) => {
    const {box, metal, matte} = builder;
    const n = 6;
    const space = w - 7.303;
    const gap = 5.614;
    const pitch = space / n;
    const noGlass = i === 2;

    for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n * 0.5) * pitch + (j < 3 ? -0.5 : 0.5) * gap;
        const width = pitch - 0.72;
        box(matte, ivory, x - pitch * 0.5 + 0.166, 11.331, 0.148, 0.247, 12.954, 0.247);
        box(matte, ivory, x + pitch * 0.5 - 0.166, 11.331, 0.148, 0.247, 12.954, 0.247);

        for (const s of [-1, 1]) {
            const u = x + s * (width * 0.226);
            const seg = width * 0.43;

            buildElevation(builder, {
                w: seg,
                x: u,
                z: 0.108,
                h: 3.093,
                rows: 4,
                base: 5.21,
                kind: wallStyle.flat,
                tile: wallFinish.stucco,
                width: Math.min(1.913, seg - 0.216),
                height: 1.679,
                color: lemon,
                seed: 0.208 * j + i * 0.148 + s * 0.026,
            });

            builder.rod(
                matte,
                ivory,
                [x, 18.384, 0.184],
                [x + s * (pitch * 0.5 - 0.125), 17.691, 0.184],
                0.234,
                0.29,
            );
        }

        box(matte, ivory, x, 5.037, 0.176, width + 0.53, 0.18, 0.38);
        builder.level(257);

        for (let k = 0; k < 4; k++) {
            const y = 5.219 + 3.093 * (k + 0.5);
            const ix = i * 7 + j * 3 + k;

            if (ix % 7 === 4 || ix % 15 === 3) {
                const h = ix % 7 === 4 ? 0.585 : 1.368;

                box(
                    metal,
                    0xe6_e1_d6,
                    x + width * 0.226 * (ix % 3 ? 1 : -1),
                    y + 0.861 - h * 0.5,
                    0.155,
                    1.932,
                    h,
                    0.089,
                );
            }
        }

        builder.level();

        if ((i * 3 + j) % 7 === 3 || (i === 3 && j === 2)) {
            buildAirConditioner(builder, x, 8.314 + (j % 3) * 3.093, 0.138, 0xb7_b9_b3);
        }
    }

    box(matte, ivory, 0, 4.811, 0.196, w + 0.356, 0.228, 0.413);
    box(metal, grey, 0, 4.914, 0.286, w + 0.416, 0.058, 0.318);
    box(matte, ivory, 0, eaves, 0.139, w + 0.173, 0.264, 0.316);

    buildElevation(builder, {
        w,
        z: 0.131,
        n: 12,
        base: 18.663,
        h: 1.113,
        rows: 1,
        width: 3.709,
        height: 0.772,
        kind: wallStyle.anthracite,
        tile: wallFinish.stucco,
        color: lemon,
        seed: 0.124 + i * 0.152,
    });

    box(metal, pine, 0, 20.392, 0.339, w + 1.348, 1.223, 0.235, 0, -0.469);
    box(metal, 0x22_42_3f, 0, 19.827, 0.658, w + 1.434, 0.157, 0.127);
    builder.level(168);

    for (let j = 0; j < 6; j++) {
        box(metal, 0x35_56_53, 0, 19.961 + j * 0.176, 0.697 - j * 0.091, w + 1.361, 0.02, 0.055);
    }

    builder.level();

    if (noGlass) {
        box(matte, ivory, 0, 11.516, 0.253, 5.722, 13.512, 0.335);
    } else {
        stairs(builder, i === 1 ? -1.139 : 0);
    }
};

// остекление угловой башни выходит и на Пионерскую, и на площадь
const cornerTower = (builder, x, z, turn, full = true) => {
    builder.pose(x, 0, z, turn, () => {
        const {box, matte, metal} = builder;
        box(matte, ivory, 0, 12.174, 0, 6.757, 21.911, 6.797);
        box(metal, grey, 0, 23.211, 0, 7.521, 0.216, 7.521);
        box(metal, pine, 0, 23.346, 0, 7.277, 0.081, 7.277);

        for (let k = 0; k < 2; k++) {
            builder.pose(0, 0, 0, -k * Math.PI * 0.5, () => {
                if (full) {
                    glazing(builder, 5.384, 3.456, 1.316, 21.99, 2.211);
                } else {
                    glazing(builder, 1.418, 3.456, 1.316, 20.125, 0.526);
                }

                for (let i = 0; i < 3; i++) {
                    box(metal, grey, (i - 1) * 0.564, 22.159, 3.431, 0.365, 0.37, 0.056);
                }

                box(matte, rust, 0, 0.473, 3.171, 6.826, 1.731, 0.627);
            });
        }
    });
};

const publicDoor = (builder, sign, x, y) => {
    builder.pose(x, y, 0.147, 0, () => {
        const {box, metal, matte} = builder;
        const base = buildRaisedShopSteps(builder, 0, 0, 5.537, 7);

        builder.pose(-2.741, 0, 1.079, Math.PI * 0.5, () =>
            buildClinicRamp(builder, 0, 0, 1.462, -0.064, base + 0.064, 9.729),
        );

        for (const s of [-1, 1]) {
            box(matte, 0x89_68_65, s * 3.302, 1.951, 0.653, 0.517, 3.937, 1.119);
            box(metal, 0x99_99_97, s * 2.99, base + 0.354, 0.309, 0.116, 2.236, 0.159);
        }

        buildShowcaseBay(builder, 0, 0.17, 5.959, base, 6, 6, 2, 0xb7_b9_b1, 2.851, 2);
        box(matte, 0xe9_e5_df, 0, 4.369, 1.156, 7.355, 1.173, 2.276);
        box(metal, 0x76_34_3a, 0, 4.965, 1.15, 7.377, 0.669, 2.317);
        sign(15, 0, 5.049, 2.384, 7.739, 0.919);
        sign(16, 2.261, 4.233, 2.374, 2.548, 0.547);

        for (const u of [-2.594, -1.301, 0, 1.301, 2.594]) {
            box(builder.lamp, builder.light(0xff_e6_c6), u, 3.763, 1.236, 0.272, 0.023, 0.274);
        }

        buildPorticoFlags(builder, 0.119, 5.26, 0.644);
        builder.level(228);
        box(matte, 0x39_33_36, -4.931, 0.936, 2.331, 1.674, 1.081, 0.286);
        box(matte, 0x75_69_69, -4.93, 0.137, 2.34, 2.028, 0.304, 0.532);
        builder.panel(builder.letters('ЮБИЛЕЙНЫЙ'), 0xe6_cc_94, -4.938, 1.019, 2.485, 1.47, 0.263);
        builder.level();
    });
};

const office = (builder, x, z, y, w, h) => {
    builder.box(builder.metal, ivory, x, y + h * 0.5, z, w + 0.128, h + 0.173, 0.148);

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z + 0.091],
            [x + w * 0.5, z + 0.091],
        ],
        y,
        y + h,
        {
            n: 2,
            rows: 1,
            split: false,
            seed: 0.749 + x * 0.0173,
            unit: 2,
            silver: true,
            tint: 0xbf_c6_ce,
        },
    );

    builder.level(225);
    builder.box(builder.metal, ivory, x, y + h * 0.5, z + 0.121, 0.081, h, 0.157);
    builder.box(builder.metal, grey, x, y - 0.048, z + 0.127, w + 0.289, 0.048, 0.224);
    builder.level();
};

const lower = (builder, i, w, sign) => {
    const {box, metal, matte} = builder;
    const side = i === 0 || i === 2;
    const n = side ? 8 : 9;
    const width = (w - 2.7) / n;

    buildElevation(builder, {
        w,
        base: -1.417,
        h: 6.14,
        z: 0.087,
        tile: wallFinish.granite,
        color: 0xbb_7e_7b,
        width: 0,
    });

    for (let j = 0; j < n; j++) {
        const x = (j - (n - 1) * 0.5) * width;

        if ((i === 2 && j === 0) || (i === 0 && (j === 6 || j === 7))) {
            continue;
        }

        for (const s of [-1, 1]) {
            const u = x + s * width * 0.207;
            builder.box(matte, ivory, u, 3.074, 0.159, 1.829, 1.889, 0.157);
            office(builder, u, 0.257, 2.237, 1.596, 1.622);
            office(builder, u, 0.215, 0.384, 1.566, 0.764);
        }
    }

    if (i === 0) {
        publicDoor(builder, sign, 14.817, builder.ground(29.007, -14.817));

        for (const [j, x, lowerWidth] of [
            [10, -19.336, 4.098],
            [11, -14.779, 4.761],
            [20, -5.226, 3.161],
            [12, 0.314, 3.789],
            [13, 4.401, 4.063],
            [14, 8.611, 4.361],
        ]) {
            sign(j, x, 4.368, j === 12 ? 1.376 : 0.527, lowerWidth, 0.656);
        }
    }

    if (i === 2) {
        for (const [idx, x, y0] of [
            [17, 9.337, builder.ground(-29, 9.337)],
            [18, -13.263, builder.ground(-29, -13.263)],
        ]) {
            const t = idx === 17;

            builder.pose(x, y0, 0.224, 0, () => {
                const base = buildRaisedShopSteps(builder, 0, 0, t ? 4.581 : 3.296, 5, 0.164);

                box(
                    matte,
                    t ? 0x65_90_78 : 0xd9_d8_d1,
                    0,
                    2.354,
                    0.266,
                    t ? 6.316 : 5.21,
                    3.636,
                    0.383,
                );

                buildShowcaseBay(
                    builder,
                    0,
                    0.562,
                    t ? 4.628 : 3.927,
                    base,
                    t ? 1 : 3,
                    4,
                    1,
                    0xd5_d9_d3,
                    2.879,
                    2,
                );

                box(
                    metal,
                    t ? 0x2d_76_49 : 0xe9_ee_e7,
                    0,
                    3.691,
                    0.928,
                    t ? 6.583 : 5.747,
                    0.56,
                    1.887,
                );

                sign(idx, 0, 3.727, 1.925, t ? 6.691 : 5.711, 0.879);
            });
        }

        box(matte, 0x28_28_2a, -22.333, 1.209, 0.173, 5.673, 3.546, 0.187);

        for (let j = 0; j < 13; j++) {
            box(metal, 0x50_4b_4b, -22.337, 0.287 + j * 0.187, 0.281, 5.445, 0.164, 0.083);
        }

        box(metal, 0x96_51_38, -19.58, 0.673, 1.034, 0.3, 1.462, 0.398);
        box(metal, cream, -22.245, 1.279, 1.06, 5.09, 0.113, 0.082);

        for (let j = 0; j < 7; j++) {
            box(metal, 0xb8_3a_32, -24.505 + 0.72 * j, 1.281, 1.064, 0.287, 0.123, 0.093);
        }

        sign(19, -22.412, 3.487, 0.496, 3.874, 0.621);
    }

    if (i === 3) {
        for (const [idx, x, d] of [
            [2, -19.381, 6.127],
            [3, -14.853, 2.917],
            [4, -11.457, 3.783],
            [5, -6.29, 4.177],
            [6, 0.033, 4.829],
            [7, 4.675, 4.321],
            [8, 8.477, 3.141],
            [9, 17.091, 6.652],
        ]) {
            sign(idx, x, 4.391, idx === 6 || idx === 7 ? 1.348 : 0.509, d, 0.67);
        }

        for (const x of [13.314, 18.308]) {
            box(metal, 0x43_33_2a, x, 1.209, 0.278, 1.274, 1.918, 0.147);
        }

        addAddressPlate(builder, 'Пионерская', '1/4', 23.117, 4.39, 0.446);
    }
};

export const buildYubileynyDocumentsCentre = (builder, building) => {
    const sign = buildStoreStrips(builder, 'admin-square', commerce);

    const loop = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(0.1 * x, 0.1 * building.loops[0][i * 2 + 1]));

    buildArcadeShell(builder, loop, top, lemon, (i, w) => {
        upper(builder, w, i);
        lower(builder, i, w, sign);
    });

    cornerTower(builder, 26.171, -24.055, -Math.PI * 0.5);
    cornerTower(builder, 26.171, 23.955, 0, false);
    cornerTower(builder, -26.136, 23.926, Math.PI * 0.5, false);
    buildRooftopEquipment(builder, 49.122, 45.55, top, 6);
};
