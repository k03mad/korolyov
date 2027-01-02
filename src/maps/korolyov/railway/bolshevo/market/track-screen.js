import {forEachSection} from '../forecourt/viaduct-parking-plan.js';

import {trackScreen, deliveryPosts, paymentStand, crossingPallets} from './delivery-plan.js';
import {yardScreen} from './parking-plan.js';

const black = 0x31_33_39;
const milk = 0xe6_e3_d8;
const grey = 0x73_77_79;
const steel = 0x9b_a2_a7;
const platformWall = [yardScreen[1], [-657, -1377.8], [-565.2, -1385]];

const westernWall = [
    [-655.54, -1417.126],
    [-662.1, -1411.4],
    [-677.7, -1399.5],
    [-686.42, -1395.731],
    [-703.907, -1388.198],
    yardScreen[0],
];

const buildRelocationNotice = (builder, x, z, a, height) => {
    const {pose, ground, matte, box} = builder;

    pose(x, ground(x, z) + height, z, a, () => {
        box(matte, 0xd7_be_22, 0, 0, 0, 1.714, 1.062, 0.026);

        for (const [label, h, size] of [
            ['ЛЕТНИЙ РЫНОК', 0.365, 0.143],
            ['ПЕРЕЕХАЛ', 0.124, 0.244],
            ['В СОСЕДНЕЕ ЗДАНИЕ', -0.106, 0.12],
        ]) {
            builder.panel(builder.letters(label), black, 0, h, 0.024, 1.591, size);
        }

        box(matte, black, 0, -0.319, 0.024, 1.041, 0.066, 0.013);

        for (const s of [-1, 1]) {
            box(
                matte,
                black,
                0.433,
                -0.319 + s * 0.055,
                0.024,
                0.197,
                0.056,
                0.014,
                0,
                0,
                -s * 0.54,
            );
        }
    });
};

const buildFenceLight = ({box, metal, lamp, light, rod}, x, side) => {
    box(metal, grey, x, 3.187, side * 0.084, 0.066, 1.103, 0.066);

    for (const sign of [-1, 1]) {
        rod(
            metal,
            0x71_62_51,
            [x, 3.698, side * 0.084],
            [x + sign * 0.434, 4.228, side * 0.202],
            0.058,
        );

        box(
            metal,
            steel,
            x + sign * 0.523,
            4.334,
            side * 0.261,
            0.159,
            0.124,
            0.547,
            0,
            side * 0.386,
            -sign * 0.397,
        );

        box(
            lamp,
            light(0xff_f0_ce),
            x + sign * 0.557,
            4.263,
            side * 0.287,
            0.118,
            0.074,
            0.422,
            0,
            side * 0.386,
            -sign * 0.397,
        );
    }
};

export const buildPlatformScreen = builder => {
    const {box, level, ground, metal, pose, matte, rod} = builder;
    level(296);
    let span = 0;

    const panel = (x, z, u, v, platform = false, track = false) => {
        const len = Math.hypot(u - x, v - z);
        const n = Math.max(1, Math.round(len / (platform ? 2.566 : 2.917)));

        const w = len / n;
        const a = Math.atan2(v - z, u - x);

        const side = track ? 1 : -1;
        const top = platform ? 2.151 : 2.977;

        for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n;

            const k = z + (v - z) * t,
                m = x + (u - x) * t;

            const y = ground(m, k);

            const dh =
                (ground(x + ((u - x) * (i + 1)) / n, z + ((v - z) * (i + 1)) / n) -
                    ground(x + ((u - x) * i) / n, z + ((v - z) * i) / n)) /
                2;

            const isWired = track && k < -1480;
            const hasLight = track ? span % 6 === 1 && k > -1569 : !platform && span % 5 === 1;
            const tarnished = track && k < -1519;

            pose(m, y, k, a, () => {
                box(
                    metal,
                    tarnished ? 0xab_a3_92 : 0xab_af_ac,
                    0,
                    (top - 0.11) * 0.5,
                    side * 0.086,
                    w + 0.044,
                    top + 0.161,
                    0.079,
                );

                box(metal, grey, w * 0.5, top * 0.485, side * 0.146, 0.096, top + 0.181, 0.112);
                box(metal, 0xc0_c4_c0, 0, top, side * 0.087, w + 0.036, 0.074, 0.144);

                if (platform && m < -587) {
                    for (const s of [-1, 1]) {
                        box(
                            matte,
                            s < 0 ? milk : black,
                            w * 0.25 * s,
                            0.026,
                            -0.452,
                            w * 0.5,
                            0.221,
                            0.162,
                        );
                    }
                }

                if (track && k > -1537) {
                    box(builder.concrete, 0x87_85_78, 0, 0.001, 0.602, w + 0.028, 0.123, 0.149);
                }

                if (hasLight) {
                    buildFenceLight(builder, w * 0.5, side);
                }

                if (isWired) {
                    const h = top + 0.188;
                    box(metal, grey, w * 0.5, top + 0.112, side * 0.146, 0.072, 0.337, 0.095);

                    for (const dy of [0, 0.064]) {
                        const left = [-w * 0.5, h + dy - dh, 0.188],
                            mid = [0, h + dy - 0.238, 0.228],
                            right = [w * 0.5, h + dy + dh, 0.188];

                        rod(matte, black, left, mid, 0.044);
                        rod(matte, black, mid, right, 0.044);
                    }
                }

                level(153);
                const count = platform ? 12 : 19;

                for (let j = 0; j < count; j++) {
                    const faded = (i + j * 3) % 17 === 0;
                    const tint = faded || (tarnished && j % 3 === 0) ? 0x99_89_71 : 0xa9_ad_aa;

                    box(
                        metal,
                        tint,
                        0,
                        0.078 + (j * top) / count,
                        side * 0.14,
                        w - 0.073,
                        0.058,
                        0.068,
                        0,
                        -side * 0.238,
                    );
                }

                level(296);
            });

            span++;
        }
    };

    forEachSection(platformWall, (...points) => panel(...points, true));
    forEachSection(westernWall, panel);
    forEachSection(trackScreen, (...points) => panel(...points, false, true));

    level(205);
    buildRelocationNotice(builder, -607.535, -1381.997, 3.063, 1.426);
    buildRelocationNotice(builder, -666.711, -1407.552, -0.652, 1.977);
    buildRelocationNotice(builder, -585.042, -1539.728, -1.316, 1.961);
    level();
};

export const buildParkingPayment = builder => {
    const {box, level, metal, ground, pose, matte, drum, panel, letters} = builder;
    const blue = 0x24_58_a9;
    level(185);

    for (const [x, z] of deliveryPosts) {
        const y = ground(x, z);
        drum(metal, milk, x, y + 0.413, z, 0.046, 0.967, 0.044, 8);

        for (const h of [0.501, 0.723]) {
            drum(metal, black, x, y + h, z, 0.047, 0.099, 0.048, 8);
        }
    }

    const [u, v, turn] = crossingPallets;

    pose(u, ground(u, v) - 0.036, v, turn, () => {
        for (let i = 0; i < 3; i++) {
            pose(0, i * 0.157, 0, (i - 1) * 0.063, () => {
                for (let j = 0; j < 6; j++) {
                    box(matte, 0x94_7c_58, 0, 0.138, (j - 2.5) * 0.136, 1.164, 0.036, 0.103);
                }

                for (let j = 0; j < 3; j++) {
                    box(matte, 0x70_5a_44, (j - 1) * 0.471, 0.077, 0, 0.123, 0.114, 0.816);
                    box(matte, 0x88_72_54, (j - 1) * 0.454, 0.013, 0, 0.165, 0.029, 0.838);
                }
            });
        }
    });

    const [x, z, a] = paymentStand;

    pose(x, ground(x, z), z, a, () => {
        box(metal, grey, 0, 0.037, 0, 0.624, 0.086, 0.311);
        box(metal, steel, 0, 0.882, 0, 0.592, 1.72, 0.094);
        box(matte, milk, 0, 0.897, 0.05, 0.569, 1.663, 0.014);
        box(matte, blue, 0, 0.802, 0.061, 0.551, 1.437, 0.012);
        panel(letters('ОПЛАТА'), milk, 0, 1.421, 0.071, 0.382, 0.067);
        panel(letters('ПАРКОВКИ'), milk, 0, 1.341, 0.071, 0.424, 0.062);
        box(matte, milk, 0, 1.075, 0.074, 0.406, 0.406, 0.01);

        // схематичная печать, без ссылки на оплату
        for (let i = 0; i < 11; i++) {
            for (let j = 0; j < 11; j++) {
                if (Math.cos(i * 3.1457 + j * 7.713 + i * j) > 0.062) {
                    box(
                        matte,
                        black,
                        (i - 5) * 0.032,
                        1.075 + (j - 5) * 0.032,
                        0.084,
                        0.031,
                        0.032,
                        0.011,
                    );
                }
            }
        }

        for (let i = 0; i < 4; i++) {
            const h = 0.724 - 0.143 * i;
            box(matte, milk, -0.187, h, 0.074, 0.054, 0.056, 0.012);
            box(matte, milk, 0.052, h, 0.074, 0.307, 0.014, 0.011);
            box(matte, milk, 0.012, h - 0.027, 0.074, 0.227, 0.009, 0.011);
        }
    });

    level();
};
