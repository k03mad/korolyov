import {buildEntryLights} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';

import {
    gymnasiumEntrance,
    gymnasiumFront,
    gymnasiumGate,
    gymnasiumPosts,
    gymnasiumStairs,
    gymnasiumRun,
    gymnasiumFlags,
} from './gymnasium-plan.js';

const iron = 0x39_2d_29;
const grey = 0x82_7d_79;
const tile = 0xb0_6b_55;
const wine = 0x78_3c_31;
const sides = [-1, 1];

const buildStairs = (builder, ground) => {
    const {box, metal, matte} = builder;
    const {upper, lower, rise, landing, landingStep, tread} = gymnasiumStairs;
    const deck = ground + (upper + lower) * rise;
    const mid = ground + lower * rise;
    const run = landing + (upper - 1) * tread;

    box(
        builder.corrugated,
        0x6a_48_3d,
        0,
        (deck + ground) * 0.5 - 0.131,
        landing * 0.5,
        13.63,
        deck - ground + 0.219,
        landing,
    );

    box(matte, 0xca_c9_bb, 0, deck - 0.186, landing * 0.5, 13.77, 0.319, landing + 0.098);
    box(builder.granite, grey, 0, deck - 0.023, landing * 0.5, 13.829, 0.063, landing + 0.156);

    const step = (z, y, l, w) => {
        box(
            builder.granite,
            grey,
            0,
            (y + ground) * 0.5 - 0.117,
            z,
            w,
            y - ground + 0.234,
            l + 0.009,
        );

        box(builder.granite, tile, 0, y - 0.031, z, 4.217, 0.09, l + 0.023);
        box(builder.granite, 0x96_53_3e, 0, y - 0.08, z + l * 0.5 + 0.011, 4.217, 0.146, 0.039);
        box(metal, 0xb6_87_73, 0, y + 0.004, z + l * 0.5 - 0.021, 4.236, 0.026, 0.067);
    };

    for (let i = 1; i < upper; i++) {
        step(landing + (i - 0.5) * tread, deck - i * rise, tread, 8.191);
    }

    step(run + landingStep * 0.5, mid, landingStep, 8.209);

    for (let i = 1; i < lower; i++) {
        step(run + landingStep + (i - 0.5) * tread, mid - i * rise, tread, 8.204);
    }

    builder.level(203);

    for (const s of sides) {
        const x = s * 3.937;

        for (const y of [0.437, 0.886]) {
            builder.rod(metal, iron, [x, deck + y, landing], [x, mid + y, run], 0.044);
            builder.rod(metal, iron, [x, deck + y, landing], [6.682 * s, deck + y, landing], 0.044);

            builder.rod(
                metal,
                iron,
                [6.682 * s, deck + y, landing],
                [6.682 * s, deck + y, 0.129],
                0.044,
            );
        }

        for (const [u, z, y] of [
            [6.682, landing, deck],
            [6.682, 2.073, deck],
            [3.937, landing, deck],
            [3.937, run, mid],
        ]) {
            box(metal, iron, u * s, y + 0.402, z, 0.052, 1.016, 0.047);
        }

        for (const [z, y] of [
            [run + 0.511, mid],
            [landing - 0.291, deck],
        ]) {
            builder.drum(matte, 0xbd_b7_a7, s * 3.716, y + 0.317, z, 0.174, 0.652, 0.344, 10);
            builder.drum(matte, 0x62_41_33, s * 3.716, y + 0.641, z, 0.311, 0.031, 0.311, 10);
        }
    }

    builder.level();
    return deck;
};

export const buildGymnasiumEntrance = builder => {
    const {metal, box, matte} = builder;

    const x = gymnasiumEntrance,
        z = gymnasiumFront;

    const ground = builder.ground(x, z + gymnasiumRun);

    builder.pose(x, 0, z, 0, () => {
        const deck = buildStairs(builder, ground);
        const canopy = deck + 3.156;
        box(matte, 0x85_43_33, 0, deck + 1.501, 0.592, 5.221, 3.012, 1.212);

        for (const s of sides) {
            const u = 1.187 * s;
            box(matte, 0x36_2a_26, u, deck + 1.083, 1.217, 1.518, 2.246, 0.118);
            box(metal, 0x5d_48_40, u, deck + 1.064, 1.293, 1.421, 2.157, 0.092);
            box(metal, iron, u + 0.142 * s, deck + 1.069, 1.345, 0.036, 2.151, 0.043);
            box(metal, 0xba_a4_85, u - 0.441 * s, deck + 1.02, 1.386, 0.053, 0.537, 0.082);

            for (const v of [3.123, 6.259]) {
                box(metal, iron, v * s, (deck + canopy) * 0.5, 4.041, 0.149, canopy - deck, 0.152);
            }
        }

        box(matte, 0xc0_b2_9f, 0, canopy - 0.148, 2.265, 13.709, 0.222, 4.525);
        box(builder.corrugated, 0x69_42_34, 0, canopy, 4.528, 13.776, 0.601, 0.173);
        box(metal, 0x8c_85_80, 0, canopy + 0.292, 2.298, 13.817, 0.085, 4.642);

        for (const s of sides) {
            box(metal, wine, s * 6.844, canopy, 2.266, 0.091, 0.594, 4.559);
        }

        buildEntryLights(builder, 0, canopy - 0.285, 2.561, 6.233, 2);
        builder.level(135);

        const plaque = builder.graphic('gymnasium-11-sign', 288, 224, (c, w, h) => {
            c.fillStyle = '#be9133';
            c.fillRect(0, 0, w, h);
            c.fillStyle = '#703627';
            c.textAlign = 'center';
            c.font = 'bold 34px Arial';
            c.fillText('ГИМНАЗИЯ', w * 0.5, 83);
            c.font = 'bold 58px Arial';
            c.fillText('№ 11', w * 0.5, 149);
            c.font = '22px Arial';
            c.fillText('г. Королёв', w * 0.5, 191);
        });

        builder.panel(plaque, 0xff_ff_ff, 0, deck + 1.57, 1.247, 0.618, 0.473);
        builder.level();
    });

    for (const [i, v] of gymnasiumFlags.entries()) {
        const hue = i === 1 ? 0x91_24_21 : 0xb5_3f_31;

        buildCampusFlag(
            builder,
            x + 4.924,
            v,
            builder.ground(x + 4.924, v),
            11.316,
            i === 0 ? undefined : [hue, hue, hue],
        );
    }
};

export const buildGymnasiumGate = builder => {
    const {metal, box} = builder;

    const x = gymnasiumEntrance,
        z = gymnasiumGate;

    const y = builder.ground(x, z);
    builder.level(327);

    builder.pose(x, y, z, 0, () => {
        for (const u of gymnasiumPosts) {
            box(metal, iron, u, 0.899, 0, 0.183, 2.309, 0.193);
            box(metal, 0x66_4a_3a, u, 2.067, 0, 0.221, 0.053, 0.208);
        }

        for (const s of sides) {
            const u = s * 1.142;

            for (const h of [0.142, 1.869]) {
                box(metal, iron, u, h, 0, 2.277, 0.081, 0.088);
            }

            for (let i = -6; i <= 6; i++) {
                box(metal, iron, u + i * 0.173, 0.998, 0, 0.032, 1.721, 0.039);
            }

            for (const h of [0.697, 1.192]) {
                for (const k of sides) {
                    builder.rod(
                        metal,
                        iron,
                        [u + k * 1.085, h, 0.043],
                        [u, h + 0.585, 0.043],
                        0.033,
                    );
                }
            }

            box(metal, iron, s * 0.039, 0.987, 0, 0.057, 1.789, 0.058);
        }

        const sign = builder.graphic('gymnasium-no-parking', 112, 137, (c, w, h) => {
            c.fillStyle = '#eeeae2';
            c.fillRect(0, 0, w, h);
            c.fillStyle = '#38363c';
            c.font = 'bold 58px Arial';
            c.textAlign = 'center';
            c.fillText('P', w * 0.5, 87);
            c.lineWidth = 7;
            c.strokeStyle = '#b63928';
            c.beginPath();
            c.arc(56, 65, 41, 0, 2 * Math.PI);
            c.moveTo(28, 36);
            c.lineTo(85, 94);
            c.stroke();
        });

        for (const u of [-0.21, 2.31]) {
            builder.panel(sign, 0xff_ff_ff, u, 1.489, 0.117, 0.22, 0.274);
        }
    });

    builder.level();
};
