import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {isaevaPassageShops} from './station-square-plan.js';

const {PI} = Math;
const lead = 0x34_33_38;
const cream = 0xe6_e1_d7;
const iron = 0x80_86_89;
const tin = 0xb3_b6_b3;
const plum = 0x51_3a_3c;
const clay = 0x87_56_4b;
const mahogany = 0x59_33_2c;
const amber = 0xd7_88_49;
const peach = 0xa5_70_64;

const kiosks = [
    ['Домашний пекарь', '963f22', 'ffe5aa', '', 'bold italic 86px Georgia'],
    ['МЯСНИЦКИЙ РЯД', 'aa1323', 'fff5e3'],
    ['СЫРОВАРНЯ', 'f2c154', '543529', 'ОЛЕГА СИРОТЫ'],
    ['РЫБАКИ КАМЧАТКИ', '1c518a', 'f2ebdf'],
    ['Домашние соленья', '354b19', 'ffa643', '', 'bold italic 81px Georgia'],
    ['Овощи и фрукты', 'fff1c1', '3d5821', '', 'bold 86px Arial'],
    ['КОФЕ', '463533', 'ffffff', 'С СОБОЙ'],
    ['Eat Sweetly', 'f59ca7', '702f2f', '', 'bold italic 86px Georgia'],
    ['Шаурма и точка', 'ba3d2e', 'ffe29a'],
    ['Одежда', '7a3d46', 'fff5e1', 'ДЛЯ ВСЕЙ СЕМЬИ'],
    ['КАНЦТОВАРЫ', '3b594d', 'fbdc1c'],
    ['КЛЮЧИ', '402f37', 'ffc33a'],
    ['Ивановский трикотаж', 'd6ceba', '402e3c'],
    ['билайн', 'fdc717', '20221c', '', 'bold 96px Arial'],
    ['●  МТС', 'ce1721', 'ffffff'],
    ['ТОЧКА', '193e6f', 'ffc264', 'ЖАРЕНОЙ РЫБЫ'],
    ['ONE & DOUBLE', '382c25', 'fff2e4', 'КОФЕЙНЯ'],
    ['ТАБАК', '3d3a39', 'efdfc3'],
    ['ХОЗТОВАРЫ', '2c2829', 'f0ca6c'],
    ['Кондитерская', 'fcdccb', '853529', '', 'bold italic 82px Georgia'],
    ['ЦВЕТЫ', '403946', 'f6b8bf'],
    ['НОСКИ', '762a2a', 'f1e5d7'],
    ['СУМКИ • РЕМНИ', 'e1cfc7', '282723'],
    ['ЧАЙ • КОФЕ', '393b25', 'f1d2b2'],
    ['ОРЕХИ', '5e3f2a', 'f7e9be', 'И СУХОФРУКТЫ'],
    ['КОЖГАЛАНТЕРЕЯ', '3c3338', 'ffabab'],
    ['РЕМОНТ ОБУВИ', '363f5c', 'ffffff'],
    ['Сезон открыт', 'b23031', 'fcebe4', 'НА КОСМОСЕ  •  ЛЕТНИЕ ПЛОЩАДКИ'],
    ['Открой свой город', '126c7a', 'effddd', 'ДАЛЬНИЙ СВЕТ     •     КОРОЛЁВ'],
    ['ЛЕТО В ПАРКЕ', '0f536b', 'dafff5', 'БАТУТЫ В ЦЕНТРАЛЬНОМ ПАРКЕ'],
];

const frontages = [
    [11, 2, 19, 1, 0, 3, 17],
    [8, 5, 12, 14, 7, 17, 13, 15],
    [6],
    [20],
    [18],
    [11],
    [26],
    [11, 18, 4, 24, 17, 16, 5, 9, 22, 12, 9, 3, 21, 19, 10, 5, 23, 26, 25, 9, 13],
];

// the service wall is continuous, even where individual shops step with the grade
const service = (builder, x, y, z, w, h, i) => {
    const {box, metal, matte, level} = builder;

    builder.pose(x, y, z, PI * 0.5, () => {
        box(metal, plum, 0, h * 0.5 - 0.18, 0, w, h + 0.391, 0.223);
        box(metal, 0x76_51_3d, 0, h - 0.107, 0.123, w + 0.126, 0.159, 0.124);
        box(metal, 0x35_36_39, 0, 0.117, 0.127, w + 0.086, 0.271, 0.095);
        const n = Math.max(Math.round(w / 2.084), 1);
        level(179);

        for (let k = 0; k <= n; k++) {
            const u = w * (k / n - 0.5);
            box(metal, 0x47_32_36, u, h * 0.5, 0.121, 0.023, h, 0.039);
            box(metal, iron, u, h + 0.045, 0.181, 0.074, 0.061, 0.16);

            if (k === n || k % 3 === 0) {
                continue;
            }

            const innerX = u + (w / n) * 0.427;

            box(
                matte,
                k % 2 ? 0x65_40_43 : 0x5d_36_3c,
                innerX,
                k % 5 === 1 ? 1.516 : 1.168,
                0.131,
                0.961,
                0.446,
                0.013,
            );

            if ((k + i) % 7 === 3) {
                box(matte, 0xcc_c6_bd, innerX, 2.073, 0.139, 0.52, 0.264, 0.017);

                for (let l = 0; l < 3; l++) {
                    box(
                        metal,
                        0x43_3e_38,
                        innerX,
                        2.117 - l * 0.049,
                        0.155,
                        0.396 - l * 0.023,
                        0.019,
                        0.013,
                    );
                }

                box(matte, 0xb3_ad_ab, innerX + 0.302, 2.211, 0.154, 0.135, 0.119, 0.019, 0.1);
            }
        }

        level();

        let positions;

        if (i === 0) {
            positions = [-0.389, -0.207, 0.229, 0.421];
        } else {
            positions = i === 1 ? [-0.379, -0.075, 0.061, 0.386] : [0.121];
        }

        for (const t of positions) {
            const u = t * w;
            buildCondenser(builder, u, h - 0.918, 0.171, 1, 0.883);
            box(metal, tin, u + 0.202, h - 0.369, 0.177, 0.167, 0.677, 0.13);

            builder.line(
                metal,
                0x48_43_3f,
                [
                    [u + 0.437, h - 0.784, 0.263],
                    [u + 0.563, h - 0.794, 0.215],
                    [u + 0.586, h - 0.658, 0.208],
                    [u + 0.501, h - 0.104, 0.214],
                ],
                0.019,
            );
        }

        if (w > 12) {
            for (const j of [-0.326, 0.095, 0.361]) {
                const u = j * w;
                box(metal, lead, u, h - 0.962, 0.149, 0.158, 0.15, 0.142);
                box(matte, cream, u, h - 0.921, 0.217, 0.168, 0.126, 0.091, 0, 0.357);
            }

            buildRainPipe(builder, w * 0.089, h, 0.194);
            box(metal, iron, w * 0.187, h + 0.417, -1.272, 0.761, 0.968, 1.533);
            box(metal, tin, w * 0.187, h + 0.765, -2.163, 0.727, 0.571, 1.747);
            box(metal, tin, w * 0.187, h + 1.236, -2.787, 0.489, 0.607, 0.524);
            builder.drum(metal, iron, w * 0.187, h + 1.611, -2.787, 0.541, 0.166, 0.224, 8);
        }
    });
};

const booth = (builder, tag, num, w, id) => {
    const {metal, box, matte, lamp, light} = builder;
    const paint = [0x30_2a_2b, 0x54_3e_3b, 0x7d_40_35, 0x7b_55_44, 0x51_58_54][num % 5];
    box(matte, paint, 0, 1.713, -0.069, w, 4.018, 0.123);
    const l = w - 0.425;

    if (num % 11 === 8) {
        buildShutter(builder, 0, 0.088, l, 0.169, 2.581, iron, true);
    } else {
        let frame;

        if (id === 14) {
            frame = 0xcb_20_2a;
        } else if (id === 13) {
            frame = lead;
        } else {
            frame = num % 4 ? cream : tin;
        }

        const n = Math.max(2, Math.round(l / 1.125));

        buildShopBay(builder, 0, 0.036, l, 0.142, 2.638, {
            frame,
            door: num % 2 ? 0 : n - 1,
            n,
            id: [0, 2, 4, 5][id % 4],
            transom: 2.141,
        });
    }

    box(metal, lead, 0, 3.126, 0.028, w - 0.075, 0.754, 0.115);
    tag(id, 0, 3.103, 0.144, w - 0.298, 0.568, 0.063);
    box(metal, num % 2 ? mahogany : clay, 0, 3.518, 0.378, w + 0.067, 0.102, 0.976, 0, 0.141);
    box(metal, lead, 0, 3.464, 0.876, w + 0.118, 0.124, 0.058);
    box(lamp, light(0xff_ef_d9, 0.779), 0, 3.394, 0.551, w * 0.467, 0.051, 0.056);
    box(builder.concrete, iron, 0, 0.024, 0.319, w, 0.228, 0.678);

    if (num % 4 === 0) {
        box(metal, amber, w * 0.396, 0.297, 0.492, 0.317, 0.232, 0.287);
        box(matte, peach, w * 0.396, 0.552, 0.417, 0.352, 0.262, 0.376);
    }
};

const hoarding = (builder, tag) => {
    const {box, metal, rod} = builder;

    builder.pose(10.861, builder.ground(10.861, -35.724), -35.724, PI * 0.134, () => {
        builder.drum(metal, lead, 0, 3.626, 0, 0.194, 7.364, 0.177, 9);
        box(metal, plum, 0, 6.019, 0.031, 6.171, 3.121, 0.26);

        for (const sign of [-1, 1]) {
            builder.pose(0, 6.013, 0.191 * sign, sign < 0 ? PI : 0, () => {
                tag(sign < 0 ? 28 : 27, 0, 0.114, 0.046, 5.971, 1.485, 0.029);

                for (const s of [-1, 1]) {
                    box(metal, 0x17_76_89, 0, s * 1.12, 0.017, 5.97, s > 0 ? 0.596 : 0.896, 0.08);
                }

                box(metal, cream, 0, -0.897, 0.084, 5.89, 0.064, 0.033);
                box(metal, 0x7f_9b_76, 0, -1.186, 0.097, 3.112, 0.103, 0.08);

                for (const x of [-2.27, -0.071, 2.212]) {
                    rod(metal, lead, [x, -1.535, -0.268], [x, -1.756, 0.51], 0.069);
                    box(metal, lead, x, -1.717, 0.517, 0.379, 0.167, 0.26);

                    box(
                        builder.lamp,
                        builder.light(cream, 1.067),
                        x,
                        -1.627,
                        0.506,
                        0.319,
                        0.025,
                        0.173,
                        0,
                        -0.31,
                    );
                }
            });
        }
    });

    builder.pose(10.097, builder.ground(10.097, -35.878), -35.878, PI * 0.5, () => {
        buildShutter(builder, 0, 0, 6.441, 0, 3.389, plum);
        box(metal, clay, 0, 3.618, 0.121, 6.57, 0.356, 0.169);

        for (const x of [-3.187, 0, 3.187]) {
            box(metal, mahogany, x, 1.784, 0.098, 0.125, 3.884, 0.176);
        }

        for (let i = 1; i < 65; i++) {
            box(metal, mahogany, -3.242 + i * 0.1, 1.692, 0.094, 0.035, 3.326, 0.029);
        }

        box(metal, iron, 3.545, 2.408, 0.079, 1.203, 1.677, 0.441);
        box(metal, 0xa5_a0_98, 3.534, 2.415, 0.321, 0.942, 1.477, 0.051);
    });
};

export const buildIsaevaShoppingPassage = builder => {
    const {box, metal, ground} = builder;
    const tag = buildStoreStrips(builder, 'station-passage', kiosks);

    for (const [i, [id, x, z, u, v, h]] of isaevaPassageShops.entries()) {
        const n = frontages[i].length,
            side = i < 6 ? 1 : -1;

        const cx = (x + u) * 0.5;
        const cz = (z + v) * 0.5;
        const w = v - z;
        const d = u - x;
        const step = w / n;
        const y = ground(cx, cz);
        // the roof projects over the wall. It stays clear of the alley between stalls
        box(metal, 0x57_52_50, cx, y + h, cz, d + 0.591, 0.132, w + 0.127);

        for (const s of [-1, 1]) {
            box(
                metal,
                plum,
                cx,
                y + h * 0.5 - 0.163,
                cz + s * (w * 0.5 - 0.082),
                d,
                h + 0.413,
                0.179,
            );

            box(metal, iron, x + d * 0.5, y + h - 0.064, cz + s * w * 0.5, d + 0.42, 0.127, 0.069);
        }

        if (side > 0) {
            service(builder, x, y, cz, w, h, i);
        } else {
            box(metal, plum, u, y + h * 0.5 - 0.132, cz, 0.189, h + 0.461, w);

            for (let j = 0; j < n; j++) {
                const a = z + step * (j + 0.5);

                builder.pose(u, y, a, -PI * 0.5, () => {
                    if (j % 3 === 1) {
                        buildCondenser(builder, 0, 2.77, 0.172);
                    }

                    if (j % 5 === 0) {
                        buildShutter(builder, 0, 0.163, 1.218, 0, 2.132, lead);
                    }

                    if (j % 4 === 2) {
                        buildRainPipe(builder, 1.368, h, 0.239);
                    }
                });
            }
        }

        const edge = side > 0 ? u : x;

        for (const [j, key] of frontages[i].entries()) {
            const where = side > 0 ? v - (j + 0.5) * step : z + (j + 0.5) * step;

            builder.pose(edge, ground(edge, where), where, -side * PI * 0.5, () =>
                booth(builder, tag, i * 3 + j, step, key),
            );
        }

        if (id === 5790 || id === 5791) {
            tag(id === 5790 ? 10 : 20, cx, y + 3.056, v + 0.145, d - 0.611, 0.621);
        }
    }

    hoarding(builder, tag);
};
