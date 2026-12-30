import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildTrainShed} from '../platforms/train-shed.js';

import {podlipkiSouthShed, podlipkiNorthShed} from './concourse-plan.js';

const {PI} = Math;
const steel = 0x5c_60_61;
const zinc = 0x96_94_93;
const lead = 0x31_34_3a;
const blue = 0x34_43_54;
const cream = 0xd9_d4_c6;
const white = 0xf5_f2_e7;
const taupe = 0xb6_ae_a7;

const stalls = builder => {
    const {box, metal, lamp, light, level} = builder;
    const bakers = 0x62_3d_27;

    const row = [
        [66.104, 70.971, 6, 0x1e_20_25, 't2', white],
        [70.971, 73.873, 17, 0x45_63_23, 'ТАБАК', 0xe9_47_47],
        [73.873, 80.144, 4, bakers, 'Пекарня  Хлебница', 0xff_ee_d9],
        [80.144, 85.252, 11, 0x24_20_25, 'кофейня  MAKE coffee', 0xff_ee_d9],
    ];

    for (const [i, [start, end, id, shade, title, col]] of row.entries()) {
        const n = [4, 2, 5, 4][i],
            s = (start + end) * 0.5;

        const width = end - start;
        const step = width / n;
        const h = 4.293;

        builder.pose(s, builder.ground(s, 36.64), 36.654, 0, () => {
            box(builder.matte, shade, 0, h * 0.5 - 0.212, -2.682, width, h + 0.36, 5.291);
            box(metal, lead, 0, 0.032, 0, width, 0.443, 0.169);

            buildShopInterior(
                builder,
                id,
                0,
                1.583,
                0.048,
                width - 0.046,
                2.77,
                0,
                0,
                2.311,
                0xb7_bd_be,
            );

            for (let j = 0; j <= n; j++) {
                box(metal, lead, (j - n * 0.5) * step, 1.576, 0.103, 0.096, 2.822, 0.151);
            }

            for (const y of [0.231, 2.406, 2.876]) {
                box(metal, lead, 0, y, 0.144, width, 0.099, 0.098);
            }

            const door = step * ((i === 2 ? 0 : 1) + 0.5 - 0.5 * n);

            buildRecessedEntry(
                builder,
                door,
                0.151,
                0.148,
                step - 0.104,
                2.241,
                i === 2 ? cream : blue,
                1,
            );

            box(metal, shade, 0, 3.535, 0.078, width, 1.288, 0.356);
            box(metal, lead, 0, 4.23, 0.035, width + 0.036, 0.134, 0.451);

            if (i) {
                if (i === 1) {
                    box(builder.matte, 0xc0_b6_73, 0, 3.525, 0.265, width - 0.086, 0.65, 0.054);

                    for (const d of [-1, 1]) {
                        box(
                            lamp,
                            light(0x9a_cf_3a, 0.413),
                            0,
                            3.527 + d * 0.433,
                            0.257,
                            width - 0.117,
                            0.083,
                            0.045,
                        );
                    }
                }

                buildChannelLetters(
                    builder,
                    title,
                    0,
                    3.531,
                    i === 1 ? 0.289 : 0.256,
                    width - (i === 1 ? 0.641 : 0.448),
                    i === 1 ? 0.41 : 0.358,
                    col,
                    shade,
                    0.074,
                );
            } else {
                const logo = builder.graphic('Т2', 186, 151, ctx => {
                    ctx.fillStyle = '#212226';
                    ctx.fillRect(0, 0, 186, 151);
                    ctx.fillStyle = '#fffef9';
                    ctx.font = '900 148px Arial';
                    ctx.fillText('t2', 12, 109, 168);
                });

                builder.panel(logo, 0xff_ff_ff, -0.29, 3.531, 0.268, 1.278, 1.013);

                builder.pose(-width * 0.5, 0, -1.748, PI * 0.5, () =>
                    buildChannelLetters(
                        builder,
                        title,
                        0,
                        3.531,
                        0.078,
                        1.031,
                        0.869,
                        col,
                        shade,
                        0.086,
                    ),
                );
            }

            level(233);

            for (let j = 0; j < n; j++) {
                const u = (j + 0.5 - 0.5 * n) * step;
                box(lamp, light(0xff_ed_cb, 0.454), u, 2.873, 0.186, step - 0.37, 0.033, 0.075);

                if (u === door || j === 3) {
                    continue;
                }

                box(metal, shade, u, 0.486, 0.119, step - 0.109, 0.336, 0.041);

                if (i === 2) {
                    box(metal, cream, u, 0.683, 0.123, step - 0.109, 0.043, 0.041);
                }
            }

            level();
        });
    }
};

// the parapet and screened stair well at the eastern end of the arcade
const subway = builder => {
    const {box, metal, matte, level, light} = builder;
    const a = 85.364;
    const b = 95.273;
    const u = (a + b) * 0.5;
    const l = b - a;

    builder.pose(u, builder.ground(u, 36), 36.641, 0, () => {
        box(matte, 0x28_27_2a, 0, 1.467, -2.637, l, 3.216, 5.157);
        box(metal, taupe, 0, 2.894, -2.368, l + 0.113, 0.694, 5.971);
        box(metal, steel, 0, 3.232, -2.368, l + 0.199, 0.117, 6.061);

        for (let i = 0; i < 8; i++) {
            box(metal, 0x99_96_93, 0, 2.599 + 0.081 * i, 0.639, l + 0.123, 0.023, 0.049);
        }

        for (let j = 0; j < 8; j++) {
            const x = ((j - 3.5) * l) / 8;
            builder.box(metal, lead, x, 1.294, 0.014, 0.078, 2.578, 0.073);
            builder.box(builder.glass, 0x45_53_5b, x, 1.32, -0.041, l / 8 - 0.059, 2.569, 0.059);
        }

        box(matte, 0x3f_3c_3b, 0, 0.068, 0.343, l, 0.136, 0.913);
        box(metal, zinc, 0, 1.174, 0.191, l, 0.081, 0.098);

        for (const s of [-1, 1]) {
            const x = s * (l * 0.5 - 1.11);
            box(builder.concrete, 0xa9_a5_a4, x, 0.211, 0.242, 2.227, 0.737, 0.638);
            box(metal, steel, x, 0.607, 0.263, 2.243, 0.086, 0.687);
            box(builder.lamp, light(0xff_ff_d6, 0.514), s * 2.39, 2.524, 0.41, 3.626, 0.049, 0.112);
        }

        level(208);

        for (const s of [-1, 1]) {
            const x = s * 2.588;

            for (let k = 0; k < 4; k++) {
                box(metal, steel, x, 1.134 - k * 0.189, 0.824 - k * 0.287, 0.096, 0.691, 0.118);
            }

            builder.rod(metal, zinc, [x, 1.487, 0.856], [x, 0.891, -0.064], 0.064, 0.064, 6);
        }

        level();
    });
};

const backs = (builder, from, to, back, front, height) => {
    const {box, metal, matte, level, ground} = builder;
    const step = Math.ceil((to - from) / 2.462);
    const base = ground((from + to) * 0.5, back);
    const d = front - back;

    box(
        matte,
        0x81_7e_79,
        (from + to) * 0.5,
        base + height - 0.057,
        back + d * 0.5,
        to - from,
        0.173,
        d,
    );

    box(
        matte,
        0x70_69_63,
        (from + to) * 0.5,
        base + height * 0.5 - 0.14,
        back + d * 0.5,
        to - from,
        height + 0.071,
        d - 0.301,
    );

    for (let i = 0; i < step; i++) {
        const u = from + ((to - from) * (i + 0.5)) / step,
            w = (to - from) / step;

        box(metal, i % 5 ? taupe : steel, u, base + 1.421, back, w - 0.014, 3.43, 0.197);
        box(metal, zinc, u, base + 3.067, back - 0.053, w, 0.392, 0.263);
        level(168);

        for (let j = 0; j < 6; j++) {
            box(
                metal,
                taupe,
                u + ((j - 2.5) * w) / 6,
                base + 1.64,
                back - 0.097,
                0.059,
                3.252,
                0.037,
            );
        }

        level();
    }
};

export const buildPodlipkiStationSquare = builder => {
    buildTrainShed(builder, podlipkiSouthShed);
    buildTrainShed(builder, podlipkiNorthShed);
    backs(builder, 47.453, 66.104, 31.264, 36.651, 3.243);
    stalls(builder);
    subway(builder);
    const {box, metal, matte} = builder;
    const y = builder.ground(56, 36.59);
    box(matte, 0x57_4e_45, 56.768, y + 1.544, 36.464, 18.761, 3.248, 0.354);
    box(metal, steel, 56.763, y + 3.104, 36.764, 18.833, 0.324, 1.174);
    box(metal, taupe, 56.763, y + 3.413, 36.704, 18.852, 0.274, 1.288);
    box(metal, zinc, 56.763, y + 3.577, 36.706, 18.927, 0.096, 1.354);
    box(metal, blue, 56.761, y + 3.362, 37.402, 9.278, 0.49, 0.108);

    builder.panel(
        builder.letters('ПОДЛИПКИ-ДАЧНЫЕ'),
        builder.light(white),
        56.761,
        y + 3.358,
        37.461,
        6.621,
        0.37,
    );

    // black and white painted kerb on the boarding apron
    for (let i = 0; i < 49; i++) {
        const x = 45.595 + i * 1.104;
        const v = 41.071 - (x - 66) * 0.0042;

        box(
            matte,
            i % 2 ? 0x52_52_55 : cream,
            x,
            builder.ground(x, v) + 0.035,
            v,
            1.103,
            0.137,
            0.229,
            -0.0042,
        );
    }
};
