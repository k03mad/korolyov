import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x14_99_ae;
const red = 0xc7_1b_22;
const poppy = 0xe6_30_26;
const white = 0xe9_e1_d7;
const ink = 0x25_29_28;
const grey = 0x80_7d_72;
const green = 0x34_76_43;

const pump = builder => {
    const {box, metal, lamp} = builder;
    box(builder.concrete, 0xa5_55_47, 0, 0.066, 0.155, 4.693, 0.261, 1.377);

    for (const s of sides) {
        builder.drum(metal, blue, s * 1.686, 1.279, 0, 0.218, 2.589, 0.204, 12);
        builder.drum(metal, blue, s * 1.686, 2.422, 0, 0.256, 0.14, 0.245, 10);
    }

    box(metal, red, 0, 2.685, 0, 4.558, 0.447, 1.412);
    box(metal, white, 0, 2.438, 0, 4.566, 0.076, 1.441);
    box(lamp, builder.light(0xff_ec_c4, 0.988), 0, 2.382, 0, 1.716, 0.044, 0.355);
    box(metal, red, 0, 0.738, 0.084, 0.646, 1.179, 0.409);
    builder.orb(metal, red, 0, 1.308, 0.086, 0.319, 0.192, 0.204, 12);
    box(metal, ink, 0, 1.101, 0.287, 0.583, 0.484, 0.033);
    box(metal, white, 0, 1.14, 0.316, 0.291, 0.266, 0.046);
    builder.panel(builder.letters('00.00'), 0x37_34_32, 0, 1.124, 0.345, 0.258, 0.081);
    builder.panel(builder.letters('АИ-95'), 0xfe_e8_c9, 0, 0.701, 0.318, 0.476, 0.152);

    builder.line(
        metal,
        ink,
        [
            [0.307, 1.173, 0.157],
            [0.587, 1.076, 0.164],
            [0.728, 0.538, 0.197],
            [0.577, 0.373, 0.192],
            [0.414, 0.531, 0.199],
            [0.353, 0.849, 0.182],
        ],
        0.036,
        0.037,
        5,
    );

    box(metal, ink, 0.384, 0.791, 0.197, 0.082, 0.241, 0.077, 0, 0, 0.277);

    buildChannelLetters(
        builder,
        'ЗАПРАВКА',
        0,
        2.692,
        0.737,
        2.977,
        0.294,
        white,
        red,
        0.042,
        1.17,
    );
};

const miniature = (builder, tone) => {
    const {box, metal, matte} = builder;
    box(matte, ink, 0, 0.178, 0, 1.302, 0.122, 0.587);
    box(metal, tone, 0.048, 0.314, 0, 1.182, 0.211, 0.617);
    box(metal, tone, 0.424, 0.464, 0, 0.451, 0.151, 0.616);
    box(matte, ink, -0.124, 0.523, 0, 0.427, 0.106, 0.428);
    box(matte, ink, -0.319, 0.626, 0, 0.128, 0.401, 0.426, 0, 0, 0.263);
    box(metal, 0x44_48_4a, 0.252, 0.562, 0, 0.052, 0.224, 0.059, 0, 0, 0.224);
    builder.drum(matte, ink, 0.236, 0.708, 0, 0.112, 0.034, 0.114, 8);

    for (const s of sides) {
        box(metal, white, 0.657, 0.42, 0.217 * s, 0.045, 0.086, 0.132);

        for (const k of sides) {
            const x = k * 0.439;
            builder.rod(matte, ink, [x, 0.166, 0.251 * s], [x, 0.166, 0.371 * s], 0.329, 0.324, 10);

            builder.rod(
                metal,
                white,
                [x, 0.166, 0.369 * s],
                [x, 0.166, 0.396 * s],
                0.178,
                0.167,
                9,
            );

            builder.rod(metal, grey, [x, 0.166, 0.395 * s], [x, 0.166, 0.41 * s], 0.075, 0.075, 7);
        }
    }
};

export const buildCentralParkDrivingTrack = builder => {
    const {box, metal, matte} = builder;

    const r = 6.112,
        w = 17.945;

    const section = (x, z, u, v, i) => {
        const a = Math.atan2(v - z, u - x);

        const at = (x + u) * 0.5,
            depth = (z + v) * 0.5;

        const l = Math.hypot(u - x, v - z);
        const y = builder.ground(at, depth);
        const tone = i % 2 ? white : red;
        box(matte, tone, at, y + 0.069, depth, l + 0.011, 0.247, 0.331, a);
        box(matte, tone, at, y + 0.197, depth, l - 0.021, 0.043, 0.303, a);
        builder.level(91);
        builder.drum(metal, grey, x, y + 0.228, z, 0.083, 0.012, 0.08, 7);
        builder.level();
    };

    for (const s of sides) {
        for (let i = 0; i < 24; i++) {
            const x = -w + (i * w) / 12;

            if (i === 17 && s > 0) {
                continue;
            }

            section(x, r * s, x + w / 12, r * s, i);
        }

        const bend = i => [s * (w + r * Math.sin((PI * i) / 14)), s * r * Math.cos((PI * i) / 14)];

        for (let i = 0; i < 14; i++) {
            section(...bend(i), ...bend(i + 1), i);
        }
    }

    builder.pose(-13.024, builder.ground(-13.024, -6.926), -6.926, 0, () => pump(builder));

    for (let i = 0; i < 4; i++) {
        const x = -6.66 + i * 4.44,
            y = builder.ground(x, 0);

        const row = (dx, dh = 0) =>
            Array.from({length: 15}, (_, j) => {
                const a = (j * PI) / 14;
                return [x + dx, y + 0.016 + Math.sin(a) * (1.667 + dh), Math.cos(a) * (1.945 + dh)];
            });

        const innerInk = i % 2 ? green : poppy;
        builder.skin(matte, innerInk, [row(-1.765), row(1.765)]);

        for (const s of sides) {
            builder.line(metal, innerInk, row(1.776 * s), 0.126, 0.132, 6);
            builder.line(metal, innerInk, row(1.776 * s, 0.207), 0.109, 0.115, 6);
        }

        {
            const u = x - 0.136;

            builder.pose(u, y + 0.015, 0, 0.066 * i, () =>
                miniature(builder, [red, 0x37_68_a1, 0x3e_87_53, 0xe6_a0_26][i]),
            );
        }
    }

    // checkerboards at the start
    const y = builder.ground(10.47, 4.152);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 12; j++) {
            box(
                matte,
                (j + i) % 2 ? ink : white,
                10.129 + i * 0.278,
                y + 0.029,
                2.351 + j * 0.298,
                0.276,
                0.016,
                0.298,
            );
        }
    }

    box(metal, grey, 10.467, y + 1.106, 6.468, 0.081, 2.284, 0.081);
    box(metal, green, 10.467, y + 2.056, 6.439, 1.618, 0.462, 0.17, -PI * 0.5);

    builder.panel(
        builder.letters('СТАРТ'),
        0xff_eb_ce,
        10.566,
        y + 2.071,
        6.414,
        1.334,
        0.319,
        -PI * 0.5,
    );
};
