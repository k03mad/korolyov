import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildWorkZoneSigns} from '../../../../city/roads/restriction-signs.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildTrainShed} from '../platforms/train-shed.js';

import {podlipkiSouthShed, podlipkiNorthShed} from './concourse-plan.js';
import {forecourtWorks} from './south-forecourt-plan.js';

const lead = 0x31_34_3a;
const blue = 0x34_43_54;
const cream = 0xd9_d4_c6;
const white = 0xf5_f2_e7;

const stalls = builder => {
    const {box, metal, lamp, light, level} = builder;
    const bakers = 0x62_3d_27;

    const row = [
        [66.104, 70.971, 29, 0x1e_20_25, 't2', white],
        [70.971, 73.873, 10, 0x23_79_35, 'ТАБАК', 0xe9_47_47],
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

            const entry = [1, 1, 0, 0][i];
            const door = step * (entry + 0.5 - 0.5 * n);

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

            if (i === 2) {
                buildRecessedEntry(builder, step * 2, 0.151, 0.148, step - 0.104, 2.241, cream, 1);
                builder.panel(builder.letters('Пекарня'), white, 0, 2.053, 0.231, 1.941, 0.431);

                for (let k = 0; k < 34; k++) {
                    const x = ((k - 16.5) * width) / 34;
                    const color = k % 2 ? 0xc3_87_48 : 0xdd_ca_97;
                    box(metal, color, x, 2.873, 0.311, width / 34 + 0.006, 0.295, 0.318);
                    builder.orb(metal, color, x, 2.729, 0.442, width / 68, 0.084, 0.027, 6);
                }
            }

            box(metal, shade, 0, 3.535, 0.078, width, 1.288, 0.356);
            box(metal, lead, 0, 4.23, 0.035, width + 0.036, 0.134, 0.451);

            if (i) {
                if (i === 1) {
                    for (let k = -1; k <= 1; k++) {
                        box(
                            builder.matte,
                            white,
                            0,
                            3.535 + k * 0.355,
                            0.266,
                            width - 0.049,
                            0.153,
                            0.043,
                        );
                    }

                    buildChannelLetters(
                        builder,
                        title,
                        0,
                        3.531,
                        0.309,
                        width - 0.866,
                        0.523,
                        col,
                        0x78_2b_22,
                        0.099,
                    );
                } else {
                    builder.panel(
                        builder.letters(title),
                        light(col),
                        0,
                        3.599,
                        0.273,
                        width - 0.636,
                        i === 2 ? 0.585 : 0.433,
                    );
                }
            } else {
                const logo = builder.graphic('Т2', 186, 151, ctx => {
                    ctx.fillStyle = '#212226';
                    ctx.fillRect(0, 0, 186, 151);
                    ctx.fillStyle = '#fffef9';
                    ctx.font = '900 148px Arial';
                    ctx.fillText('t2', 24, 117, 153);
                    ctx.fillStyle = '#da007e';
                    ctx.fillRect(9, 53, 18, 19);
                });

                builder.panel(logo, 0xff_ff_ff, 0, 3.531, 0.268, 1.382, 1.084);

                builder.panel(
                    logo,
                    0xff_ff_ff,
                    -width * 0.5 - 0.021,
                    3.531,
                    -1.748,
                    1.382,
                    1.084,
                    Math.PI * 0.5,
                );
            }

            level(233);

            for (let j = 0; j < n; j++) {
                const u = (j + 0.5 - 0.5 * n) * step;
                box(lamp, light(0xff_ed_cb, 0.454), u, 2.873, 0.186, step - 0.37, 0.033, 0.075);

                if (j === entry || (i === 2 && j === 4)) {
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

export const buildPodlipkiStationSquare = builder => {
    buildTrainShed(builder, podlipkiSouthShed);
    buildTrainShed(builder, podlipkiNorthShed);
    stalls(builder);
    buildWorkZoneSigns(builder, forecourtWorks);
    const {box, matte} = builder;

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
