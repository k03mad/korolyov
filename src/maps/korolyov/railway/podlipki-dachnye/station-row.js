import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {podlipkiStationRow} from './station-square-plan.js';

const plum = 0x68_29_27;
const iron = 0x2d_2d_33;
const aluminium = 0xc3_c2_ba;
const pearl = 0xf6_f2_e1;
const brass = 0xd9_b2_58;

const crown = (builder, x, y, z) => {
    const {box, lamp, light, rod, orb} = builder;
    const gold = light(0xff_c2_19, 1.181);
    box(lamp, gold, x, y - 0.051, z, 0.529, 0.135, 0.051);
    box(lamp, gold, x, y - 0.17, z, 0.531, 0.042, 0.043);

    for (let i = -2; i <= 2; i++) {
        const top = y + (i % 2 ? 0.066 : 0.168);
        const u = x + 0.153 * i;
        rod(lamp, gold, [x + 0.109 * i, y - 0.062, z], [u, top, z], 0.069);
        orb(lamp, gold, u, top, z, 0.041, 0.041, 0.042, 6);
    }
};

const burger = (builder, x, y, w) => {
    const {box, metal, level} = builder;
    level(142);

    for (let i = 0; i < 9; i++) {
        box(metal, iron, x, y + 3.048 + i * 0.117, 0.355, w, 0.071, 0.077);
    }

    for (let i = 0; i < 26; i++) {
        box(metal, plum, x + (i - 8.5) * 0.126, y + 0.583, 0.277, 0.072, 1.027, 0.052);
    }

    level();
    box(metal, plum, x + w * 0.117, y + 0.568, 0.232, w * 0.751, 1.013, 0.065);
    box(metal, iron, x + w * 0.242, y + 1.108, 0.332, w * 0.489, 0.083, 0.381);
    buildChannelLetters(builder, 'KING', x - 1.094, y + 3.511, 0.414, 1.355, 0.469, pearl);
    buildChannelLetters(builder, 'FOOD', x + 1.164, y + 3.511, 0.414, 1.474, 0.469, pearl);
    crown(builder, x, y + 3.598, 0.523);
};

const snackBar = (builder, x, y, w) => {
    const {box, metal, orb, level} = builder;
    buildChannelLetters(builder, 'ОБЖОРКА', x, y + 3.612, 0.384, 2.682, 0.394, pearl);

    for (const u of [x - 1.163, x - 0.025]) {
        orb(metal, brass, u, y + 3.612, 0.529, 0.131, 0.132, 0.021, 12);
        orb(metal, 0x72_43_26, u, y + 3.612, 0.555, 0.048, 0.048, 0.015, 8);
    }

    level(208);

    for (let i = 0; i < 7; i++) {
        const a = i * 0.169;

        builder.pose(
            x,
            y + 2.583 + 0.626 * Math.cos(a),
            0.352 + 0.666 * Math.sin(a),
            0,
            () => {
                box(metal, 0xa6_7a_5b, 0, 0, 0, w + 0.142, 0.063, 0.137);
            },
            1,
            a,
        );
    }

    box(metal, 0x8c_5e_41, x, y + 2.873, 0.977, w + 0.137, 0.167, 0.057);
    level();
};

const deli = (builder, x, y, w) => {
    const {box, metal, orb} = builder;
    const green = 0x08_7a_39;

    for (let i = 1; i < 4; i++) {
        box(
            metal,
            green,
            x + ((i - 1.5) * (w - 0.191)) / 4,
            y + 0.599,
            0.168,
            (w - 0.191) / 4 - 0.078,
            0.849,
            0.036,
        );
    }

    box(metal, green, x + 0.228, y + 3.401, 0.398, 1.871, 0.122, 0.088);
    orb(metal, brass, x - 1.062, y + 3.579, 0.425, 0.277, 0.271, 0.061, 12);
    orb(metal, green, x - 1.023, y + 3.577, 0.471, 0.169, 0.166, 0.045, 10);
    orb(metal, 0xb5_33_25, x - 1.235, y + 3.679, 0.495, 0.069, 0.122, 0.047, 8);

    buildChannelLetters(
        builder,
        'ВЕЛИКАТЕС',
        x + 0.228,
        y + 3.637,
        0.388,
        1.907,
        0.217,
        0xf3_dc_a6,
    );
};

const signboards = [
    burger,
    snackBar,
    deli,
    (builder, x, y) => {
        for (const dx of [-1.813, -1.571]) {
            const point = a => [
                x + dx + 0.181 * Math.cos(a),
                y + 3.564 + 0.206 * Math.sin(a),
                0.464,
            ];

            for (let k = 1; k < 13; k++) {
                builder.rod(builder.metal, brass, point(k * 0.449), point((k + 1) * 0.449), 0.041);
            }
        }

        buildChannelLetters(
            builder,
            'ЛОМБАРД · ДИСКОНТ',
            x + 0.338,
            y + 3.566,
            0.387,
            3.168,
            0.284,
            pearl,
        );
    },
    (builder, x, y) => {
        builder.panel(
            builder.letters('МосТАБАК'),
            builder.light(0xff_ed_c9),
            x,
            y + 3.671,
            0.449,
            2.273,
            0.527,
        );

        builder.panel(builder.letters('СЕТЬ МАГАЗИНОВ'), brass, x, y + 3.412, 0.452, 2.117, 0.201);
    },
    (builder, x, y) => {
        buildChannelLetters(builder, 'МАГАЗИН', x, y + 3.815, 0.388, 1.011, 0.177, pearl);

        buildChannelLetters(
            builder,
            'ЖЕНСКИЙ МИР',
            x,
            y + 3.477,
            0.388,
            2.767,
            0.318,
            0xed_87_74,
            0x79_35_33,
        );
    },
];

// the last shop wraps around the bevel next to the pharmacy
export const buildStationRow = builder => {
    const {box, metal} = builder;
    const top = builder.ground(122, 36.911) + 4.066;

    buildArcadeShell(builder, podlipkiStationRow, top, 0xba_af_97, (side, w, y) => {
        if (side < 2) {
            return;
        }

        if (side !== 3) {
            const west = side === 4;
            const frame = west ? plum : aluminium;

            buildShopBay(builder, 0, 0.094, w - 0.21, y + 0.066, 2.814, {
                id: west ? 11 : 15,
                n: west ? 6 : 3,
                frame,
                sill: 0.087,
                door: west ? 2 : -1,
                doorFrame: aluminium,
            });

            box(metal, west ? iron : 0xd9_ce_ae, 0, top - 0.544, 0.107, w + 0.174, 1.052, 0.361);

            if (west) {
                buildChannelLetters(
                    builder,
                    'ШАУРМА',
                    -1.355,
                    top - 0.568,
                    0.323,
                    2.426,
                    0.467,
                    pearl,
                    plum,
                );

                buildChannelLetters(
                    builder,
                    'БУРГЕР',
                    1.467,
                    top - 0.568,
                    0.323,
                    2.187,
                    0.467,
                    pearl,
                    plum,
                );
            }

            return;
        }

        const edges = [0, 4.573, 8.94, 13.591, 18.022, 22.096, w];
        const frames = [plum, 0x39_2f_2a, aluminium, 0xb6_ad_91, iron, aluminium];
        const finishes = [0x1b_1b_22, 0x49_36_32, 0x77_44_33, 0x33_35_3c, 0x24_25_27, iron];
        box(metal, 0x6e_21_1e, 0, top - 1.119, 0.187, w, 0.164, 0.409);

        for (const [i, draw] of signboards.entries()) {
            const width = edges[i + 1] - edges[i];
            const x = edges[i] + (width - w) * 0.5;

            buildShopBay(builder, x, 0.114, width - 0.191, y + 0.069, top - y - 1.246, {
                id: [11, 4, 18, 12, 10, 15][i],
                n: 4,
                door: 0,
                frame: frames[i],
                sill: 0.095,
            });

            box(metal, finishes[i], x, top - 0.516, 0.157, width - 0.04, 0.982, 0.375);
            draw(builder, x, top - 4.066, width);
        }
    });
};
