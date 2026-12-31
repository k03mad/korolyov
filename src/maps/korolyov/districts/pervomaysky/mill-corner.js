import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {garages, wallOrigin} from './mill-houses-plan.js';

const milk = 0xe5_e5_e3;
const iron = 0x75_79_7c;
const slate = 0x45_49_47;

const garagePair = builder => {
    const {box, metal} = builder;
    box(metal, slate, 0, 1.226, 0, 6.124, 3.271, 5.733);

    for (const x of [-1.503, 1.503]) {
        builder.pose(x, 0, -2.889, Math.PI, () => {
            box(metal, milk, 0, 1.274, 0, 2.833, 2.574, 0.147);
            builder.level(213);

            for (let i = -9; i <= 9; i++) {
                box(metal, 0xb6_b8_af, i * 0.139, 1.285, 0.082, 0.037, 2.476, 0.047);
            }

            box(metal, iron, -0.872, 1.055, 0.137, 0.137, 0.083, 0.103);
            builder.level();
        });

        box(metal, iron, x, 2.844, 0, 3.243, 0.133, 6.016, 0, 0.033);
    }
};

const colonnade = builder => {
    const {box, concrete, metal, matte} = builder;
    const stone = 0xde_da_cc;
    const plaster = 0xb3_ad_a1;

    for (let i = 0; i < 7; i++) {
        const z = 2.611 - i * 0.867;
        box(concrete, i % 3 === 1 ? 0x9c_ae_ad : stone, 0, 1.699, z, 1.364, 4.522, 0.147);
        box(matte, plaster, -0.703, 1.668, z + 0.006, 0.076, 4.54, 0.169);
    }

    box(concrete, plaster, 0, 3.194, 0, 1.571, 0.843, 5.672);
    box(matte, 0xe3_db_c9, -0.797, 3.189, 0, 0.069, 0.749, 5.588);

    for (let i = 0; i < 3; i++) {
        box(metal, 0x92_87_79, -0.847, 2.913 + 0.267 * i, 0, 0.069, 0.039, 5.641);
    }

    box(concrete, 0xb5_b3_ad, 1.011, 1.161, 2.718, 1.556, 3.916, 1.087);
    box(metal, iron, 1.011, 3.158, 2.718, 1.654, 0.094, 1.195);
    box(concrete, stone, 11.331, 0.91, 2.526, 20.36, 2.91, 0.339);

    for (const y of [0.538, 2.344]) {
        box(concrete, plaster, 11.347, y, 2.526, 20.383, 0.203, 0.499);
    }

    for (const x of [10.33, 20.974]) {
        box(concrete, stone, x, 1.097, 2.526, 0.591, 3.033, 0.66);
        box(metal, iron, x, 2.611, 2.526, 0.763, 0.087, 0.771);
    }

    builder.level(161);

    const marks = builder.graphic(
        'sovetskaya-wall-strokes',
        1024,
        176,
        c => {
            c.strokeStyle = '#4b4d4a';
            c.lineWidth = 4;
            c.lineJoin = 'round';

            for (const [x, y, a] of [
                [53, 81, 0.149],
                [203, 42, -0.182],
                [255, 97, 0.024],
                [398, 67, -0.378],
                [467, 88, 0.08],
                [591, 75, -0.151],
                [859, 38, 0.149],
            ]) {
                c.save();
                c.translate(x, y);
                c.rotate(a);
                c.beginPath();
                c.moveTo(-20, 37);
                c.lineTo(18, -12);
                c.lineTo(8, 47);
                c.bezierCurveTo(53, -5, 114, 42, 37, 48);
                c.lineTo(64, 78);
                c.lineTo(112, 6);
                c.lineTo(88, 62);
                c.stroke();
                c.restore();
            }
        },
        true,
    );

    builder.panel(marks, 0xdd_d7_cc, 6.078, 1.376, 2.716, 7.782, 1.398);
    builder.level();
};

const newPremises = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, milk, (i, w) => {
        buildCladding(builder, 0, 0.038, w, 0.12, b.height, milk, 3.513, 1.394, 0xd3_d3_cc);

        if (i !== 2) {
            return;
        }

        buildGlassRibbon(
            builder,
            [
                [2.412, 0.136],
                [14.597, 0.136],
            ],
            0.125,
            4.181,
            {n: 10, rows: 3, silver: true, split: false, tint: milk},
        );

        buildShopBay(builder, 12.063, 0.236, 2.322, 0.113, 2.751, {
            n: 2,
            id: 6,
            door: 0,
            leaves: 2,
            sill: 0.056,
            frame: milk,
        });

        for (const x of [2.361, 14.608]) {
            box(metal, milk, x, 2.092, 0.19, 0.128, 4.286, 0.121);
        }

        box(matte, 0xa6_81_52, 5.497, 0.079, 1.91, 1.713, 0.164, 1.213);

        for (let j = 0; j < 4; j++) {
            box(matte, 0xcb_c4_b8, 4.889 + 0.394 * j, 0.326, 1.891, 0.379, 0.346, 1.127);
        }

        for (const x of [-10.917, 2.227]) {
            const z = 3.693;
            box(metal, iron, x, 1.708, z, 0.082, 3.459, 0.091);

            for (const [r, h, color] of [
                [0.426, 0, 0xe3_e1_da],
                [0.408, 0.041, 0xe0_29_34],
                [0.338, 0.086, 0x2d_60_a1],
            ]) {
                builder.pose(
                    x,
                    3.091,
                    z + h,
                    0,
                    () => builder.drum(metal, color, 0, 0, 0, r, 0.066, r, 24),
                    1,
                    Math.PI * 0.5,
                );
            }

            for (const s of [-1, 1]) {
                box(metal, 0xe8_2f_38, x, 3.091, z + 0.154, 0.759, 0.055, 0.058, 0, 0, s * 0.783);
            }

            box(metal, milk, x, 2.357, z + 0.026, 0.723, 0.486, 0.096);

            builder.panel(
                builder.letters(x < 0 ? '↕' : '↔'),
                slate,
                x,
                2.359,
                z + 0.082,
                0.43,
                0.326,
            );
        }
    });

    const [u, v] = builder.f.local(41.259, -3493.856);
    box(metal, milk, u, 0.872, v, 3.814, 2.194, 0.117, -b.a);
    const [x, z] = builder.f.local(43.142, -3505.334);
    box(metal, milk, x, 0.877, z, 0.118, 2.192, 23.172, -b.a);
};

export const registerMillCorner = (block, site) => {
    block(9672, newPremises);
    site(createSiteFrame(...wallOrigin), colonnade, 271, 4.338);
    site(createSiteFrame(...garages), garagePair, 291, 3.173);
};
