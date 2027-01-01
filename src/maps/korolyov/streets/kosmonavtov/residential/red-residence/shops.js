import {buildCondenser} from '../../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../../../city/architecture/panel-house-details.js';
import {buildRecessedEntry} from '../../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../../../city/shops/interior-glass.js';
import {CLAY, fanlight} from '../../../../buildings/facades/mansard-roofs.js';
import {edgePose, sheetWall} from '../../../../buildings/facades/precast.js';
import {buildShopEntranceSteps} from '../../../../buildings/shops/storefronts.js';

import {
    redResidenceFrontage,
    RED_RESIDENCE_SHOP_TOP,
    getRedResidenceWallAxis,
    getRedResidenceLandings,
} from './block-plan.js';

const iron = 0x5d_43_40;
const white = 0xe6_e1_d7;
const trim = 0x61_41_35;
const zinc = 0x98_98_9b;
const blue = 0x10_3d_7c;
const basalt = 0x9e_59_59;

const plinth = (builder, w, z = 0.01) => {
    sheetWall(builder, 0, w, -1.176, 0.93, wallFinish.terracotta, basalt, 0.264, z);
    sheetWall(builder, 0, w, 0.93, RED_RESIDENCE_SHOP_TOP, wallFinish.silicate, CLAY, 0.173, z);
    builder.box(builder.metal, 0x67_2c_2e, 0, 0.91, z + 0.053, w + 0.025, 0.081, 0.166);

    builder.box(
        builder.metal,
        trim,
        0,
        RED_RESIDENCE_SHOP_TOP - 0.131,
        z + 0.048,
        w + 0.068,
        0.108,
        0.223,
    );
};

const display = (
    builder,
    x,
    w,
    id,
    {bars = false, blind = false, bankWindow = false, tone = white, y = 1.332, h = 2.237} = {},
) => {
    const {box, metal} = builder;
    const high = y + h * 0.5;
    const z = 0.206;
    box(builder.matte, 0x47_2e_29, x, high, 0.047, w + 0.157, h + 0.201, 0.099);
    box(metal, tone, x, high, 0.126, w + 0.047, h + 0.053, 0.081);

    buildShopInterior(
        builder,
        id,
        x,
        high,
        0.175,
        w - 0.04,
        h - 0.053,
        0,
        0,
        1.836,
        blind ? 0xaa_a1_9b : 0xec_f1_f3,
    );

    for (const s of [-1, 1]) {
        box(metal, tone, x + s * w * 0.5, high, z, 0.078, h + 0.093, 0.098);
    }

    const n = bankWindow ? 2 : Math.max(2, Math.round(w / 0.857));

    for (let i = 1; i < n; i++) {
        box(metal, tone, x + w * (i / n - 0.5), high, z, 0.059, h, 0.083);
    }

    if (!bankWindow) {
        box(metal, tone, x, y + h - 0.527, z, w, 0.071, 0.064);
    }

    box(metal, tone, x, y + h, z, w + 0.063, 0.073, 0.131);
    box(metal, 0xb7_b5_af, x, y - 0.024, z, w + 0.123, 0.096, 0.327, 0, 0.081);

    if (bars) {
        builder.pose(x, y, z + 0.087, 0, () =>
            buildWindowGuard(builder, 0, 0.014, w, h - 0.017, 2),
        );
    }
};

const doors = (builder, x, w, y, id, z = 0.161, h = 2.173, paint = white) => {
    const t = y + h * 0.5;
    builder.box(builder.matte, 0x43_2a_2a, x, t, z - 0.085, w + 0.181, h + 0.174, 0.113);
    buildShopInterior(builder, id, x, t, z, w, h);
    buildRecessedEntry(builder, x, y, z + 0.048, w, h, paint);

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            paint,
            x + s * w * 0.25,
            y + 0.733,
            z + 0.086,
            w * 0.481,
            0.074,
            0.068,
        );
    }
};

const gate = (builder, x, ground, w) => {
    const {box, metal} = builder;
    const top = 3.765;
    const h = top - ground + 0.063;
    box(builder.matte, 0x44_2f_2b, x, top - h * 0.5, 0.087, w, h, 0.125);
    box(metal, 0x6a_37_28, x, 1.39, 0.154, w - 0.218, 2.669, 0.053);

    for (const y of [0.482, 1.732, 2.785, top]) {
        box(metal, iron, x, y, 0.223, w, 0.071, 0.085);
    }

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * w * 0.255, h * 0.5 + ground, 0.221, w * 0.488, h - 0.047, 0.068);

        box(
            metal,
            0x59_30_24,
            x + s * w * 0.255,
            h * 0.5 + ground,
            0.267,
            w * 0.446,
            h - 0.174,
            0.037,
        );

        box(metal, 0x34_26_26, x + s * w * 0.255, 3.257, 0.278, w * 0.444, 0.831, 0.027);
    }

    const n = Math.floor(w / 0.147);
    builder.level(136);

    for (let i = 0; i <= n; i++) {
        box(metal, 0x83_63_5a, x + w * (i / n - 0.5), top - h * 0.5, 0.305, 0.029, h, 0.051);
    }

    box(metal, zinc, x + 0.187, 1.174, 0.357, 0.092, 0.146, 0.069);
    builder.level();
};

const portals = (builder, w, s, ground) => {
    const {box, metal} = builder;
    const left = s < 0;
    const y = 0.865;
    const r = 1.142;
    doors(builder, 0, 2.283, y, 25, 0.154, 3.096 - y);
    fanlight(builder, 0, 3.096, 0.197, r, r, 5, true);
    buildShopEntranceSteps(builder, 0, y, 3.257, y - ground, 7, {porch: 0.631});

    for (const k of [-1, 1]) {
        const x = k * (w * 0.5 - 0.413);

        box(
            builder.matte,
            0x94_4f_3d,
            x,
            RED_RESIDENCE_SHOP_TOP * 0.428,
            0.217,
            0.826,
            RED_RESIDENCE_SHOP_TOP * 1.127,
            0.442,
        );

        sheetWall(
            builder,
            x,
            0.827,
            0.942,
            RED_RESIDENCE_SHOP_TOP,
            wallFinish.silicate,
            CLAY,
            0.631,
            0.446,
        );

        sheetWall(builder, x, 0.827, -1.184, 0.942, wallFinish.terracotta, basalt, 0.107, 0.45);

        builder.rod(
            metal,
            0x52_2e_28,
            [k * 1.688, 0.391, 0.334],
            [k * 1.688, 0.391, 0.834],
            0.208,
            0.921,
        );

        box(builder.matte, basalt, k * 1.687, 0.066, 0.665, 0.203, 1.782, 1.134);
        box(metal, trim, k * 1.687, 0.982, 0.665, 0.247, 0.074, 1.193);
    }

    box(metal, trim, 0, RED_RESIDENCE_SHOP_TOP - 0.078, 0.413, w + 0.145, 0.091, 0.914);

    for (const k of [-1, 1]) {
        box(builder.lamp, builder.light(0xff_ec_c8), k * 1.493, 4.812, 0.547, 0.308, 0.085, 0.149);
    }

    if (left) {
        box(metal, 0x5c_37_32, 0, 4.53, 0.397, 4.515, 0.661, 0.134);

        builder.panel(
            builder.letters('ЦЕНТР ЕСТЕСТВЕННОГО ОМОЛОЖЕНИЯ'),
            white,
            0,
            4.259,
            0.515,
            4.106,
            0.151,
        );

        buildChannelLetters(
            builder,
            'VITAPLASTICA',
            0.189,
            4.621,
            0.48,
            3.693,
            0.353,
            white,
            iron,
            0.072,
        );

        builder.rod(metal, white, [-2.061, 4.703, 0.547], [-1.85, 4.366, 0.547], 0.08, 0.088);
        builder.rod(metal, white, [-1.85, 4.366, 0.547], [-1.629, 4.709, 0.547], 0.08, 0.088);
    } else {
        buildChannelLetters(
            builder,
            'СТОМАТОЛОГ И Я',
            0,
            4.584,
            0.246,
            4.623,
            0.331,
            0x59_9d_dd,
            blue,
            0.094,
            2.076,
        );

        box(metal, 0x27_54_83, -1.971, 2.323, 0.111, 0.68, 0.899, 0.149);

        for (let k = 0; k < 4; k++) {
            box(metal, 0xc0_cb_dc, -1.971, 2.259 - k * 0.057, 0.193, 0.431, 0.023, 0.011);
        }
    }
};

// the split landing along the diagonal corner has a raised walkway on both returns
const doubleEntry = (builder, w, s, ground) => {
    const {box, metal} = builder;
    const pharmacy = s > 0;
    const y = 0.833;

    for (const {side, span, x, z, a} of getRedResidenceLandings(s, w)) {
        builder.pose(x, 0, z, a, () => {
            sheetWall(builder, 0, span, -1.118, y, wallFinish.terracotta, basalt, 0.621, 2.229);

            for (const k of [-1, 1]) {
                box(
                    builder.concrete,
                    basalt,
                    span * 0.5 * k,
                    (y - 1.159) * 0.5,
                    1.132,
                    0.128,
                    y + 1.159,
                    2.193,
                );
            }

            box(builder.concrete, 0xbc_aa_a2, 0, y - 0.071, 1.146, span + 0.11, 0.141, 2.302);
            box(metal, trim, 0, y - 0.094, 2.281, span + 0.09, 0.073, 0.089);
            const u = 0.494 * span * side;

            builder.line(
                metal,
                iron,
                [
                    [u, y, 0.173],
                    [u, y + 0.694, 0.173],
                    [u, y + 0.694, 2.214],
                    [u, y, 2.214],
                ],
                0.051,
                0.051,
                5,
            );

            if (!pharmacy) {
                for (let i = 0; i < 5; i++) {
                    const k = u - side * (0.134 + 0.265 * i);
                    box(metal, zinc, k, y + 0.356, 2.212, 0.032, 0.712, 0.032);
                }

                box(metal, zinc, u - side * 0.649, y + 0.726, 2.212, 1.308, 0.061, 0.061);
            }
        });
    }

    const porch = 4.293 - 0.125 - 6 * 0.312;
    buildShopEntranceSteps(builder, 0, y, 5.67, y - ground, 6, {porch, rails: true});

    for (const k of [-1, 1]) {
        let id;

        if (pharmacy) {
            id = k < 0 ? 2 : 25;
        } else {
            id = k < 0 ? 29 : 24;
        }

        doors(builder, k * 1.188, 1.268, y, id, 0.161, 2.363);
        box(builder.matte, 0x53_46_3b, k * 1.188, 3.303, 0.145, 1.431, 0.194, 0.113);
        box(builder.metal, 0x6e_51_43, k * w * 0.465, 2.284, 0.235, 0.159, 3.054, 0.218);
        box(builder.metal, zinc, k * 2.761, y + 0.469, porch, 0.053, 0.941, 0.053);

        builder.line(
            metal,
            zinc,
            [
                [k * 2.761, y, 0.285],
                [k * 2.761, y + 0.91, 0.285],
                [k * 2.761, y + 0.91, porch],
                [k * 2.761, ground + 0.91, 4.291],
                [k * 2.761, ground, 4.291],
            ],
            0.051,
            0.051,
        );
    }

    box(metal, trim, 0, 3.671, 0.377, w + 0.121, 0.118, 0.849);
    box(builder.lamp, builder.light(0xff_e6_be), 0, 3.57, 0.412, w - 0.416, 0.061, 0.082);
    const front = i => [w * (i * 0.25 - 0.5), 0.746 * (1 - (i * 0.5 - 1) ** 2)];

    for (let i = 0; i < 4; i++) {
        edgePose(builder, front(i), front(i + 1), d => {
            sheetWall(
                builder,
                0,
                d,
                3.688,
                RED_RESIDENCE_SHOP_TOP + 0.011,
                wallFinish.silicate,
                CLAY,
                0.714,
                0.083,
            );

            for (const high of [3.716, 4.886]) {
                box(metal, trim, 0, high, 0.124, d + 0.082, 0.079, 0.186);
            }
        });
    }

    if (pharmacy) {
        builder.pose(-1.862, 0, 0.623, 0.191, () => {
            buildChannelLetters(
                builder,
                'ФАРМАТ',
                0,
                4.207,
                0.267,
                3.031,
                0.422,
                0x7a_d3_4b,
                0x1d_58_2e,
                0.106,
            );
        });

        builder.pose(2.139, 0, 0.53, -0.214, () => {
            builder.orb(builder.metal, 0xff_cb_36, -1.483, 4.251, 0.163, 0.187, 0.219, 0.051, 12);

            buildChannelLetters(
                builder,
                'ДВЕ',
                -0.787,
                4.246,
                0.141,
                0.854,
                0.312,
                white,
                iron,
                0.073,
            );

            buildChannelLetters(
                builder,
                'СТОПЫ',
                0.53,
                4.246,
                0.149,
                1.319,
                0.308,
                white,
                iron,
                0.073,
            );
        });
    }
};

const cross = (builder, x, z) => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        box(metal, 0x14_67_40, x, 4.223, z, s < 0 ? 0.94 : 0.394, s > 0 ? 0.94 : 0.394, 0.157);

        box(
            builder.lamp,
            builder.light(0x35_f0_9f),
            x,
            4.223,
            z + 0.095,
            s < 0 ? 0.798 : 0.273,
            s > 0 ? 0.798 : 0.273,
            0.053,
        );
    }
};

const brand = (builder, x, scale, isEntrance = false) => {
    builder.pose(
        x,
        4.141,
        0.089,
        0,
        () => {
            if (!isEntrance) {
                buildChannelLetters(
                    builder,
                    'БАНК',
                    1.567,
                    0.106,
                    0.092,
                    1.005,
                    0.287,
                    white,
                    blue,
                    0.057,
                );

                builder.line(
                    builder.metal,
                    0x24_9c_ea,
                    [
                        [1.123, -0.19, 0.151],
                        [2.104, -0.19, 0.151],
                        [2.289, 0.303, 0.151],
                    ],
                    0.099,
                    0.088,
                );
            }

            buildChannelLetters(builder, 'ВТБ', 0.297, 0, 0.092, 1.173, 0.467, white, blue, 0.068);

            for (let j = 0; j < 3; j++) {
                builder.box(
                    builder.lamp,
                    builder.light(0x34_ac_f6),
                    -0.641 - j * 0.04,
                    0.168 - j * 0.127,
                    0.156,
                    0.444,
                    0.087,
                    0.063,
                );
            }
        },
        scale,
    );
};

const buildBankWindow = (builder, x, frosted) => {
    const {box, metal, lamp} = builder;
    display(builder, x, 2.061, 6, {tone: zinc, bankWindow: true});
    const glow = builder.light(0x69_7f_ff);

    for (const s of [-1, 1]) {
        box(lamp, glow, x + s * 0.977, 2.454, 0.271, 0.032, 2.196, 0.027);
        box(lamp, glow, x, 2.454 + s * 1.082, 0.271, 1.966, 0.034, 0.027);

        if (frosted) {
            box(metal, 0xaa_bd_c6, x + s * 0.497, 2.454, 0.218, 0.932, 2.133, 0.029);
            continue;
        }

        builder.level(158);
        const u = x + s * 0.504;
        box(metal, 0x23_62_af, u, 2.386, 0.221, 0.838, 1.153, 0.024);
        box(metal, 0x1b_46_88, u, 2.184, 0.242, 0.831, 0.422, 0.024);

        builder.orb(
            metal,
            s > 0 ? 0xc3_8d_5a : 0x39_8b_d1,
            u - 0.046,
            2.532,
            0.248,
            0.18,
            0.184,
            0.023,
            9,
        );

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                0xb3_c8_dc,
                u - 0.048,
                2.186 - i * 0.073,
                0.261,
                0.567 - i * 0.073,
                0.023,
                0.013,
            );
        }

        builder.level();
    }
};

const bank = (builder, w, x, ground) => {
    const y = 0.882;
    gate(builder, -w * 0.5 + 2.331, ground, 3.696);
    doors(builder, x, 1.54, y, 6, 0.243, 2.294, zinc);
    fanlight(builder, x, y + 2.294, 0.317, 0.764, 0.675, 1);

    buildShopEntranceSteps(builder, x, y, 3.381, y - ground, 4, {
        porch: 1.238,
        guard: true,
        ramp: 10.741,
    });

    builder.box(builder.lamp, builder.light(0xff_ed_b5), x, 4.285, 0.086, 0.283, 0.118, 0.196);

    for (const d of [3.776, 9.361, 12.516, 16.387, 19.472]) {
        buildBankWindow(builder, x + d, d === 16.387);
    }

    brand(builder, x + 2.003, 0.866, true);
    brand(builder, x + 10.363, 1.037);
    brand(builder, x + 17.568, 0.947);

    for (const u of [x + 5.057, x + 10.553, x + 18.364]) {
        buildCondenser(builder, u, 4.691, 0.052, 1, 0.754);
    }
};

const labCanopy = (builder, x, ground) => {
    const {metal, box} = builder;
    const y = 0.607;
    doors(builder, x, 1.591, y, 25, 0.18, 2.297);
    fanlight(builder, x, y + 2.297, 0.213, 0.8, 0.737, 3);
    buildShopEntranceSteps(builder, x, y, 2.678, y - ground, 5, {porch: 0.387, rails: true});

    const arch = (v, high, r) =>
        Array.from({length: 17}, (_, j) => {
            const a = (j * Math.PI) / 16;
            return [x - r * Math.cos(a), high + 0.594 * Math.sin(a), v];
        });

    const steel = 0x38_2a_29;

    for (const u of [-1.416, 1.416]) {
        box(metal, steel, x + u, (ground + 3.253) * 0.5, 2.182, 0.083, 3.253 - ground, 0.081);
        box(metal, steel, x + u, (ground + 3.253) * 0.5, 0.341, 0.074, 3.253 - ground, 0.073);
    }

    const front = arch(2.344, 3.253, 1.416);
    const back = arch(0.167, 3.253, 1.416);
    builder.skin(metal, 0x6d_38_2b, [front, back]);

    for (const v of [0.169, 1.269, 2.344]) {
        builder.line(metal, steel, arch(v, 3.26, 1.41), 0.065, 0.076, 5);
    }

    for (let i = 1; i < 16; i++) {
        const [u, h, v] = front[i];
        builder.rod(metal, steel, [u, 3.211, v], [u, h, v], 0.026, 0.028);
    }

    box(metal, steel, x, 3.224, 2.344, 2.915, 0.08, 0.121);
    box(metal, 0xbf_35_27, x, 4.465, 0.216, 4.129, 0.97, 0.314);
    box(metal, 0xbf_35_27, x + 5.312, 4.444, 0.219, 6.531, 0.808, 0.321);

    const logo = builder.graphic('laboratory-29', 576, 162, (c, w, h) => {
        c.fillStyle = '#be332d';
        c.fillRect(0, 0, w, h);
        c.beginPath();
        c.roundRect(15, 9, w - 30, h - 18, 72);
        c.fillStyle = '#f6ede6';
        c.fill();
        c.fillStyle = '#491f36';
        c.fillRect(47, 39, 29, 81);
        c.fillStyle = '#9e2129';
        c.beginPath();
        c.moveTo(81, 112);
        c.quadraticCurveTo(132, 111, 146, 69);
        c.quadraticCurveTo(154, 49, 185, 48);
        c.lineTo(498, 48);
        c.arc(496, 81, 33, -Math.PI * 0.5, Math.PI * 0.5);
        c.closePath();
        c.fill();
        c.fillStyle = '#fff4ef';
        c.font = '900 44px Arial';
        c.textAlign = 'center';
        c.fillText('АНАЛИЗЫ.РФ', 336, 96, 301);
    });

    builder.panel(logo, 0xff_ff_ff, x, 4.466, 0.404, 3.719, 0.978);
    builder.level(168);

    const schedule = builder.graphic(
        'laboratory-29-hours',
        126,
        181,
        c => {
            c.fillStyle = '#aa1424';
            c.beginPath();
            c.moveTo(63, 1);
            c.bezierCurveTo(49, 42, 4, 91, 4, 121);
            c.arc(63, 121, 59, Math.PI, 0, true);
            c.bezierCurveTo(122, 91, 77, 42, 63, 1);
            c.fill();
            c.fillStyle = '#fff4f1';
            c.textAlign = 'center';
            c.font = 'bold 23px Arial';

            for (const [i, label] of ['с', '8:00', 'до', '20:00'].entries()) {
                c.fillText(label, 63, 77 + i * 26);
            }
        },
        true,
    );

    builder.panel(schedule, white, x + 2.519, 3.93, 0.437, 0.724, 1.062);

    for (const s of [-1, 1]) {
        box(metal, zinc, x - 0.628 + s * 0.232, 0.298, 1.376, 0.098, 0.047, 1.507, 0, 0.457);
    }

    builder.level();
};

const lab = (builder, w, x, ground) => {
    labCanopy(builder, x, ground);

    for (const k of [0.267, 0.419, 0.547, 0.674]) {
        display(builder, w * (k - 0.5), 1.946, 25, {bars: true, blind: true});
    }

    gate(builder, w * 0.317, ground, 2.926);
    display(builder, w * 0.445, 1.585, 2, {bars: true});
    buildCondenser(builder, w * 0.274, 4.291, 0.063, 1);
};

export const buildRedResidenceShops = builder => {
    for (const q of redResidenceFrontage) {
        const {role, s, line} = q;
        const {x, z} = getRedResidenceWallAxis(line);
        const ground = builder.ground(x, z);

        edgePose(builder, ...line, w => {
            plinth(builder, w);

            switch (role) {
                case 'centre': {
                    for (const k of [-1, 1]) {
                        display(builder, k * 1.91, 1.903, k < 0 ? 2 : 25, {bars: true});
                    }

                    break;
                }

                case 'gallery': {
                    portals(builder, w, s, ground);
                    break;
                }

                case 'blind': {
                    display(builder, 0, 1.986, 25, {bars: true, blind: true});
                    buildCondenser(builder, -s * 0.913, 4.593, 0.067, s, 0.723);
                    break;
                }

                case 'stair': {
                    display(builder, 0, 1.926, 25, {bars: true});

                    builder.box(
                        builder.metal,
                        iron,
                        0,
                        RED_RESIDENCE_SHOP_TOP * 0.494,
                        0.162,
                        0.126,
                        RED_RESIDENCE_SHOP_TOP,
                        0.174,
                    );

                    break;
                }

                case 'pair': {
                    display(builder, 0, 2.656, s > 0 ? 2 : 29, {bars: s < 0});

                    if (s > 0) {
                        cross(builder, -1.801, 0.237);

                        buildChannelLetters(
                            builder,
                            'АПТЕКА',
                            0.827,
                            4.201,
                            0.196,
                            3.359,
                            0.376,
                            white,
                            iron,
                            0.139,
                        );
                    } else {
                        buildChannelLetters(
                            builder,
                            'ЯЗЫКОВОЙ ЦЕНТР',
                            -1.383,
                            4.177,
                            0.131,
                            2.822,
                            0.237,
                            white,
                            iron,
                            0.076,
                        );

                        buildChannelLetters(
                            builder,
                            'НОУ ХАУ',
                            1.422,
                            4.193,
                            0.131,
                            2.414,
                            0.387,
                            0xdb_44_31,
                            iron,
                            0.087,
                        );
                    }

                    break;
                }

                case 'bow': {
                    doubleEntry(builder, w, s, ground);
                    break;
                }

                case 'angle': {
                    display(builder, 0.012, 2.65, s > 0 ? 25 : 29, {bars: s < 0});

                    if (s > 0) {
                        buildChannelLetters(
                            builder,
                            'ЦЕНТР ПОДОЛОГИИ',
                            0,
                            4.255,
                            0.148,
                            w - 0.49,
                            0.413,
                            white,
                            iron,
                            0.127,
                        );
                    } else {
                        buildCondenser(builder, -1.976, 3.111, 0.178, -1);
                    }

                    break;
                }

                case 'peak': {
                    display(builder, 0, 1.741, 25, {bars: s < 0});
                    break;
                }

                case 'end': {
                    display(builder, 0, 1.81, s > 0 ? 6 : 25, {bars: s < 0});
                    break;
                }

                case 'wing': {
                    const door = -w * 0.5 + (s > 0 ? 6.48 : 2.331);

                    if (s > 0) {
                        bank(builder, w, door, ground);
                    } else {
                        lab(builder, w, door, ground);
                    }

                    break;
                }

                default: {
                    break;
                }
            }
        });
    }
};
