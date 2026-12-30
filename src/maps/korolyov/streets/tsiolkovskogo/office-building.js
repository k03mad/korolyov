import {
    buildCondenser,
    buildPlinth,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {fanlight, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildTsiolkovskogoWindowGrilles} from './brick-house-29.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xf5_f2_e7;
const edge = 0xc4_bd_a9;
const white = 0xe7_e2_d5;
const shade = 0xd4_cd_bf;
const graphite = 0x53_55_53;
const stone = 0x9d_9a_8b;
const steel = 0x62_65_62;

const base = 0.811,
    step = 3.384;

const order = (builder, x, y, w = 1.853) => {
    const {box, metal} = builder;

    for (const s of sides) {
        const u = x + s * w * 0.5;

        for (const [h, dy, z, dx, d, tint] of [
            [2.187, 0, 0.097, 0.241, 0.179, pale],
            [2.109, 0, 0.178, 0.117, 0.11, shade],
            [0.21, 0.976, 0.167, 0.384, 0.208, white],
            [0.136, 1.151, 0.199, 0.515, 0.272, pale],
        ]) {
            box(builder.plaster, tint, u, y + dy, z, dx, h, d);
        }

        for (let i = 0; i < 4; i++) {
            const v = y - 0.7 + i * 0.414;
            box(builder.plaster, shade, u + s * 0.123, v, 0.201, 0.117, 0.281, 0.104);
            box(builder.plaster, white, u + s * 0.164, v, 0.218, 0.153, 0.104, 0.081);
        }
    }

    for (const [h, dy, z, dx, d, tint] of [
        [0.314, 1.172, 0.152, w + 0.392, 0.184, white],
        [0.116, 1.319, 0.193, w + 0.612, 0.236, shade],
        [0.171, 1.478, 0.253, w + 0.756, 0.271, pale],
        [0.043, 1.583, 0.266, w + 0.861, 0.325, steel],
    ]) {
        box(metal, tint, x, y + dy, z, dx, h, d);
    }

    box(builder.plaster, shade, x, y - 1.11, 0.146, w + 0.393, 0.148, 0.258);
    box(builder.plaster, pale, x, y - 1.037, 0.169, w + 0.48, 0.114, 0.34);
    box(builder.plaster, edge, x, y - 1.428, 0.046, w + 0.258, 0.501, 0.157);
    builder.level(234);

    for (let i = 0; i < 9; i++) {
        const u = x + w * (i * 0.122 - 0.488);
        builder.drum(builder.plaster, pale, u, y - 1.417, 0.199, 0.056, 0.589, 0.053, 7);
        builder.drum(builder.plaster, white, u, y - 1.516, 0.203, 0.074, 0.204, 0.088, 7);
        builder.drum(builder.plaster, white, u, y - 1.371, 0.197, 0.082, 0.103, 0.059, 7);
    }

    builder.level();
};

const portico = (builder, x, bank = false) => {
    const {box, metal, matte} = builder;
    const w = 5.668;
    const g = bank ? 0.073 : 0.237;
    const y = 0.896;

    builder.pose(x, 0, 0, 0, () => {
        box(builder.plaster, pale, 0, 1.961, 0.104, 3.951, 4.104, 0.263);

        buildShopBay(builder, 0, 0.271, 1.997, y, 2.559, {
            id: bank ? 6 : 1,
            door: 0,
            n: 2,
            leaves: 2,
            frame: white,
            sill: 0.032,
            transom: 2.194,
        });

        box(metal, 0x44_48_4b, 0, 3.51, 0.231, 2.382, 0.246, 0.352);
        box(builder.lamp, builder.light(0xff_ed_c4, 0.867), 0, 3.372, 0.411, 1.011, 0.052, 0.086);
        box(builder.concrete, stone, 0, 0.394, 1.019, w - 0.194, 1.004, 2.19);

        for (let i = 0; i < 5; i++) {
            box(
                builder.concrete,
                shade,
                0,
                y - ((y - g) * (i + 0.5)) / 5,
                2.171 + i * 0.308,
                w - 0.287,
                0.193,
                0.346,
            );
        }

        for (const s of sides) {
            const u = s * 2.081;
            builder.drum(metal, steel, u, 2.207, 1.968, 0.077, 3.112, 0.084, 9);
            builder.drum(metal, graphite, u, 3.659, 1.969, 0.162, 0.202, 0.162, 8);

            builder.line(
                metal,
                graphite,
                [
                    [u, 1.759, 1.969],
                    [u, 1.72, 2.193],
                    [u, 0.922 + g, 3.549],
                    [u, g, 3.549],
                ],
                0.041,
                0.051,
                6,
            );

            const color = bank ? 0xd1_58_24 : 0x27_48_76;
            box(metal, color, s * 1.508, 2.187, 0.262, 0.636, 0.419, 0.068);

            for (let j = 0; j < 4; j++) {
                box(metal, 0xe4_dd_ca, s * 1.508, 2.311 - 0.078 * j, 0.306, 0.426, 0.026, 0.017);
            }
        }

        box(matte, shade, 0, 4, 0.912, w - 0.701, 0.728, 2.334);

        const ring = [
            [-2.578, -0.05],
            [-2.588, 1.892],
            [-1.794, 2.336],
            [1.792, 2.336],
            [2.562, 1.894],
            [2.56, -0.075],
        ];

        for (const [i, [u, v]] of ring.slice(0, -1).entries()) {
            const [a, b] = ring[i + 1],
                angle = Math.atan2(b - v, a - u),
                span = Math.hypot(u - a, v - b);

            box(
                metal,
                white,
                (u + a) * 0.5,
                4.031,
                (v + b) * 0.5,
                span + 0.031,
                0.911,
                0.148,
                angle,
            );

            for (let j = 0; j < 8; j++) {
                box(
                    metal,
                    j === 7 ? graphite : edge,
                    (u + a) * 0.5,
                    3.601 + 0.121 * j,
                    (v + b) * 0.5,
                    span + 0.048,
                    0.021,
                    0.171,
                    angle,
                );
            }
        }

        box(metal, steel, 0, 4.454, 1.099, 5.121, 0.064, 2.298);
        // the ramp runs beside the facade without obstructing the stair
        const s = bank ? 1 : -1;

        builder.pose(s * 2.778, 0, 1.171, s > 0 ? 0 : PI, () => {
            const len = 7.118;

            const mid = (y + g) * 0.5,
                tilt = Math.atan2(g - y, len);

            box(
                builder.concrete,
                stone,
                len * 0.5,
                mid - 0.073,
                0,
                len + 0.125,
                0.175,
                1.414,
                0,
                0,
                tilt,
            );

            for (const d of sides) {
                const z = d * 0.618;

                for (let i = 0; i <= 6; i++) {
                    const h = y + ((g - y) * i) / 6;

                    box(
                        metal,
                        steel,
                        (len * i) / 6,
                        (h + g + 0.816) * 0.5,
                        z,
                        0.047,
                        h - g + 0.953,
                        0.047,
                    );
                }

                for (const h of [0.542, 0.91]) {
                    builder.rod(metal, graphite, [0, y + h, z], [len, g + h, z], 0.05, 0.05, 6);
                }
            }
        });
    });
};

const pilasters = (builder, x, w = 13.374) => {
    const {box, metal} = builder;

    for (const s of sides) {
        const u = x + s * (w * 0.5 - 0.129);
        box(builder.plaster, white, u, 10.506, 0.112, 0.354, 6.508, 0.197);
        box(builder.plaster, pale, u, 10.615, 0.193, 0.202, 6.341, 0.152);

        for (const v of [7.481, 13.831]) {
            box(builder.plaster, white, u, v, 0.213, 0.482, 0.321, 0.307);
        }
    }

    for (let i = -1; i <= 1; i++) {
        const u = x + i * w * 0.332;
        box(builder.plaster, edge, u, 10.768, 0.097, 2.163, 0.742, 0.182);
        box(builder.plaster, white, u, 10.71, 0.145, 1.793, 0.593, 0.206);
        box(metal, 0xad_a9_9d, u, 10.272, 0.281, 2.177, 0.103, 0.274);
    }
};

const wing = (builder, w, n, salt, settings = {}) => {
    const {box, metal} = builder;
    const {front = false, bank = false, court = false, bays = [], central = false} = settings;
    const color = front || bank ? 0xf9_f6_f2 : 0xe2_df_d5;
    const at = i => w * ((i + 0.5) / n - 0.5);
    buildPlinth(builder, w, 0.083, base + 0.009, -0.628, court ? 0x9e_8d_65 : 0x83_89_81);

    buildElevation(builder, {
        w,
        n,
        base,
        h: step,
        z: 0.061,
        height: 1.817,
        width: 1.419,
        tile: wallFinish.render,
        rows: 4,
        kind: wallStyle.classical,
        color,
        seed: salt,
    });

    const yaw = front || bank;

    for (const [y, h, d, t] of [
        [7.31, 0.282, 0.247, shade],
        [7.514, 0.173, 0.341, pale],
        [14.373, 0.378, 0.186, white],
        [14.566, 0.096, 0.217, shade],
        [14.678, 0.141, 0.434, white],
        [14.873, 0.204, 0.747, pale],
    ]) {
        box(builder.plaster, t, 0, y, d * 0.448 - 0.043, w + 0.112, h, d);
    }

    box(metal, steel, 0, 15.026, 0.321, w + 0.759, 0.113, 0.823);
    builder.level(224);
    const teeth = Math.ceil(w / 0.444);

    for (let i = 0; i < teeth; i++) {
        box(
            builder.plaster,
            pale,
            w * ((i + 0.5) / teeth - 0.5),
            14.442,
            0.301,
            0.214,
            0.22,
            0.346,
        );
    }

    builder.level();

    for (let i = 0; i < n; i++) {
        const x = at(i);
        const entry = (front && (i === 3 || i === 8)) || (bank && i === 2);

        if (!entry) {
            buildTsiolkovskogoWindowGrilles(builder, x, 2.372, 1.496, 1.874, 0.199);
        }

        if (court && i % 3 === 0) {
            buildCondenser(builder, x + 0.742, 7.991, 0.105);
        }

        if ((i + salt * 13) % 6 < 1.416 && !entry) {
            buildCondenser(builder, x - 1.043, 3.548, 0.127);
        }

        if ((i + 2) % 5 === 0) {
            buildRainPipe(builder, x + (w / n) * 0.5, 14.971, 0.273);
        }

        if (yaw && !entry && i % 2 === 1) {
            order(builder, x, 9.182);
        }
    }

    if (central || front) {
        pilasters(builder, 0, front ? 12.184 : 9.785);
    }

    for (const i of bays) {
        for (let f = 1; f < 4; f++) {
            buildClassicBay(
                builder,
                at(i),
                base + step * f,
                step,
                2.149,
                0,
                (salt + f * 0.328) % 1,
                edge,
                true,
            );
        }
    }

    if (bank) {
        portico(builder, at(2), true);
        order(builder, at(2), 9.184);
    }

    if (front) {
        portico(builder, at(3));
        portico(builder, at(8));
        box(builder.plaster, pale, 0, 5.626, 0.065, 4.023, 3.351, 0.18);

        fanlight(builder, 0, 0.174, 3.318, 4.457, 2.247, {
            n: 4,
            base: 0.705,
            rail: 0.357,
            id: 1,
            edge: white,
            tint: 0x9a_ad_ac,
        });

        for (let i = 1; i < 6; i++) {
            builder.rod(
                metal,
                white,
                [0, 4.891, 0.259],
                [1.661 * Math.cos((i * PI) / 6), 5.083 + Math.sin((i * PI) / 6) * 1.561, 0.257],
                0.067,
                0.057,
            );
        }

        buildChannelLetters(
            builder,
            'ИНГОССТРАХ',
            at(2),
            3.918,
            0.167,
            4.468,
            0.389,
            0x24_55_8d,
            0x15_3b_65,
            0.069,
            1.264,
            false,
        );

        for (const [y, t] of [
            [4.175, 'БЮРО'],
            [3.837, 'ПЕРЕВОДОВ'],
        ]) {
            buildChannelLetters(
                builder,
                t,
                at(1),
                y,
                0.184,
                t.length * 0.277,
                0.254,
                0xac_2f_26,
                0x52_24_1a,
                0.069,
                1.165,
                false,
            );
        }

        buildChannelLetters(
            builder,
            'ИНВИТРО',
            -9.014,
            4.065,
            0.149,
            5.676,
            0.544,
            0x07_92_a5,
            0x41_53_58,
            0.106,
            1.667,
            false,
        );

        builder.panel(builder.letters('АНАЛИЗЫ'), 0x11_81_8a, -4.818, 4.099, 0.238, 2.374, 0.346);

        buildChannelLetters(
            builder,
            'АБСОЛЮТ БАНК',
            25.101,
            4.13,
            0.185,
            7.899,
            0.482,
            0xf5_6b_26,
            0x7d_46_1e,
            0.097,
        );

        addAddressPlate(builder, 'Циолковского', '27', 28.19, 2.762, 0.199);
    }
};

export const buildTsiolkovskogo27 = builder => {
    for (const [x, z, w, d] of [
        [-23.183, -0.049, 13.476, 29.88],
        [22.582, 5.067, 14.689, 18.897],
        [-0.378, 9.23, 31.922, 11.024],
    ]) {
        builder.box(builder.plaster, shade, x, 7.049, z, w, 15.945, d);
    }

    const row = (x, z, a, w, n, seed, o = {}) =>
        builder.pose(x, 0, z, a, () => wing(builder, w, n, seed, o));

    row(0.238, 15.043, 0, 60.227, 17, 0.631, {front: true});
    row(-30.118, 0.019, PI * 0.5 - 0.0163, 30.064, 9, 0.315, {central: true});
    row(30.302, 5.236, -PI * 0.5 - 0.004, 19.711, 6, 0.193, {bank: true});
    row(22.593, -4.592, PI, 15.35, 4, 0.281, {court: true});
    row(14.98, -0.662, PI * 0.5, 7.974, 2, 0.285, {court: true});
    row(-0.545, 3.463, PI - 0.006, 31.168, 9, 0.113, {court: true});
    row(-16.111, -5.735, -PI * 0.5, 18.693, 5, 0.575, {court: true, bays: [1]});
    row(-23.251, -15.025, PI, 14.216, 5, 0.317, {court: true, bays: [1, 3]});

    builder.pose(0.184, 0, 9.227, 0, () =>
        buildHippedRoof(builder, 60.36, 11.909, 15.047, {
            hip: 4.036,
            lift: 1.378,
            tint: 0x77_73_72,
            flues: 5,
        }),
    );

    for (const [x, z, w, d] of [
        [-23.171, 0.054, 30.227, 14.368],
        [22.689, 5.243, 19.732, 15.287],
    ]) {
        builder.pose(x, 0, z, PI * 0.5, () =>
            buildHippedRoof(builder, w, d, 15.061, {
                hip: 4.258,
                lift: 1.39,
                tint: 0x77_73_72,
                flues: 2,
            }),
        );
    }
};
