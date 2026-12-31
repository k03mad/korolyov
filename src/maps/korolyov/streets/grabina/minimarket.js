import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildAirConditioner} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {minimarketOrigin} from './minimarket-plan.js';

const {PI} = Math;
const plaster = 0xee_e9_db;
const zinc = 0xbe_c3_c0;
const white = 0xe7_e9_e6;
const rim = 0x70_78_73;
const dark = 0x43_4c_43;
const green = 0x27_77_49;
const red = 0xc4_29_24;
const height = 3.82;

// two sloping sheets meet above the recessed corner door, each with a separate arch
const entranceWing = (builder, dir, length, center, r) => {
    const {metal, rod} = builder;
    const apex = 5.938;
    const rise = 1.638;
    const span = 0.764;
    const roof = u => apex * (1 - u / length);

    const spring = u => {
        const t = (u - center) / r;
        return Math.abs(t) > 1 ? 0 : rise + span * Math.sqrt(1 - t * t);
    };

    const pts = [0, center - r];

    for (let j = 1; j <= 16; j++) {
        pts.push(center - r * Math.cos((PI * j) / 16));
    }

    pts.push(length * (1 - 1.192 / apex), length);

    for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const door = i >= 2 && i <= 17;
        const sill = u => (door ? spring(u) : -0.279);

        const panel = (low, top, color, depth) => {
            const profile = u => [
                [u * dir, Math.min(top(u), low(u)), depth],
                [u * dir, top(u), depth],
            ];

            builder.skin(metal, color, [profile(a), profile(b)], true);
        };

        if (!door) {
            panel(sill, u => Math.min(1.192, roof(u)), green, 0.033);
        }

        if (roof(a) > 1.192) {
            panel(u => Math.max(1.192, sill(u)), roof, i % 2 ? 0xc0_c3_ba : 0xbb_c0_b8, 0.032);
        }

        if (door) {
            rod(metal, rim, [dir * a, spring(a), 0.04], [dir * b, spring(b), 0.04], 0.06, 0.062);
        }
    }

    rod(metal, rim, [0, apex, 0.034], [length * dir, 0.017, 0.034], 0.056, 0.063);

    for (const x of [center - r, center + r]) {
        rod(metal, green, [dir * x, -0.128, 0], [dir * x, 1.193, 0], 0.133, 0.132);
        rod(metal, rim, [dir * x, 1.191, 0], [dir * x, rise + 0.016, 0], 0.065, 0.058);
    }

    builder.level(121);

    for (let u = 0.067; u < length; u += 0.136) {
        const top = roof(u);
        const y = Math.max(1.197, spring(u));

        if (top - y > 0.047) {
            rod(metal, 0xda_da_cf, [dir * u, y, 0.049], [dir * u, top, 0.049], 0.019, 0.026, 5);
        }
    }

    for (let i = 0; i < 8; i++) {
        const y = 0.094 + i * 0.145;

        for (const [x, v] of [
            [0, center - r],
            [center + r, length * (1 - y / apex)],
        ]) {
            const point = u => [dir * u, y, 0.039];
            rod(metal, 0x1e_60_3b, point(x), point(v), 0.017, 0.02);

            for (let j = x + (i % 2 ? 0.13 : 0.355); j < v - 0.025; j += 0.382) {
                rod(metal, 0x20_69_3e, [dir * j, y - 0.136, 0.039], point(j), 0.014, 0.018);
            }
        }
    }

    builder.level();
};

const buildPorch = builder => {
    const {box, metal, pose} = builder;

    const x = 5.998,
        z = 3.322;

    box(builder.matte, green, x, 0.48, z, 0.32, 1.43, 0.327);
    box(metal, zinc, x, 3.516, z, 0.197, 4.729, 0.201);
    pose(x, 0, z, 0, () => entranceWing(builder, -1, 3.634, 0.859, 0.674));

    pose(x, 0, z, -PI * 0.5, () => {
        entranceWing(builder, 1, 4.246, 1.099, 0.875);
        box(metal, dark, 1.105, 3.054, 0.182, 0.061, 0.16, 0.34);

        builder.orb(
            builder.lamp,
            builder.light(0xff_f2_cc),
            1.105,
            3.163,
            0.353,
            0.152,
            0.152,
            0.152,
            10,
        );
    });

    box(builder.matte, 0xca_c5_b5, 5.08, 2.669, 2.177, 1.692, 0.257, 2.203);
    box(builder.granite, 0x8e_8d_86, 5.196, -0.124, 2.209, 1.736, 0.268, 2.353);

    pose(4.29, 0, 2.212, -PI * 0.5, () => {
        buildShopBay(builder, 0, 0.063, 1.788, 0.076, 2.346, {
            n: 2,
            id: 16,
            door: 0,
            sill: 0.077,
            transom: 2.021,
            frame: green,
            doorFrame: white,
            depth: 2.168,
        });
    });
};

const buildCounter = builder => {
    const {box, metal} = builder;

    buildShopBay(builder, -1.244, 3.393, 8.36, 0.055, 2.727, {
        n: 4,
        id: 16,
        sill: 0.802,
        frame: white,
        transom: 2.255,
        tint: 0x9e_a9_9f,
        depth: 2.232,
    });

    builder.level(185);

    for (let i = 0; i < 47; i++) {
        box(metal, zinc, -5.335 + 0.178 * i, 1.829, 3.579, 0.032, 1.992, 0.038);
    }

    for (const y of [0.861, 1.881, 2.791]) {
        box(metal, white, -1.238, y, 3.581, 8.482, 0.059, 0.055);
    }

    builder.level();
    const x = 1.953;

    buildChannelLetters(
        builder,
        'МИНИМАРКЕТ',
        x,
        3.668,
        3.872,
        3.957,
        0.343,
        red,
        0x62_26_24,
        0.086,
    );

    box(metal, 0x28_46_33, x, 3.159, 3.833, 2.892, 0.492, 0.122);
    buildChannelLetters(builder, 'ТАБАК 24', x, 3.161, 3.919, 2.703, 0.371, red, 0x60_2d_23, 0.094);
};

const siding = (builder, x, z, w) => {
    const {box, metal} = builder;
    box(metal, white, x, 3.421, z, w, 1.118, 0.137);

    for (let i = 0; i <= 8; i++) {
        box(metal, i === 8 ? rim : 0xc2_c7_c5, x, 2.897 + 0.133 * i, z + 0.068, w, 0.024, 0.044);
    }

    for (let i = -1; i <= 1; i++) {
        box(metal, white, x + i * (w * 0.5 - 0.034), 3.431, z + 0.076, 0.055, 1.116, 0.061);
    }
};

const buildMarket = builder => {
    const {box, metal, pose} = builder;
    const cx = -0.937;
    box(builder.plaster, plaster, cx, 1.297, -0.035, 10.538, 3.383, 6.759);
    box(builder.matte, 0xc0_bb_ac, cx, 0.112, -0.053, 10.644, 0.36, 6.791);
    box(builder.matte, 0x88_89_84, cx, height - 0.028, -0.016, 11.132, 0.193, 7.416);
    box(metal, rim, cx, 2.914, -0.036, 11.183, 0.145, 7.48);
    box(metal, 0xd3_cf_be, 5.109, 1.188, -1.127, 1.556, 3.129, 4.581);
    box(metal, rim, 5.224, 2.753, -1.184, 2.079, 0.115, 4.807, 0, 0, 0.072);
    box(metal, zinc, -1.207, height + 0.228, -0.284, 1.059, 0.521, 0.764);

    for (const s of [-1, 1]) {
        pose(cx, 0, s > 0 ? 3.742 : -3.796, s > 0 ? 0 : PI, () => siding(builder, 0, 0, 11.172));
    }

    pose(-6.457, 0, -0.038, PI * 0.5, () => {
        siding(builder, 0, 0, 7.638);

        buildChannelLetters(
            builder,
            'ПРОДУКТЫ',
            -0.131,
            3.356,
            0.125,
            2.536,
            0.284,
            red,
            0x75_26_24,
            0.082,
        );

        buildShopBay(builder, -0.319, 0.046, 4.584, 0.032, 2.616, {
            n: 4,
            id: 16,
            sill: 0.71,
            frame: white,
            transom: 2.192,
            depth: 1.923,
        });
    });

    pose(4.521, 0, -0.017, -PI * 0.5, () => siding(builder, 0, 0, 7.523));

    pose(5.887, 0, -1.131, -PI * 0.5, () => {
        const x = 1.005;
        box(metal, rim, x, 1.017, 0.031, 1.142, 2.269, 0.082);
        box(metal, plaster, x, 1.045, 0.079, 1.065, 2.154, 0.076);
        box(metal, dark, x + 0.376, 1.002, 0.175, 0.174, 0.046, 0.078);

        for (let i = -16; i < 16; i++) {
            const u = i * 0.136;

            if (Math.abs(u - x) > 0.592) {
                box(metal, zinc, u, 1.29, 0.013, 0.025, 2.724, 0.033);
            }
        }
    });

    pose(0, 0, -3.45, PI, () => {
        box(metal, 0xcf_cc_be, 0, 1.44, 0.018, 12.137, 2.917, 0.081);
        buildAirConditioner(builder, 1.918, 2.26, 0.08);
    });

    buildCounter(builder);
    buildPorch(builder);
};

export const registerGrabinaMinimarket = site =>
    site(createSiteFrame(...minimarketOrigin), buildMarket, 537, 8);
