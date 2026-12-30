import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const butter = 0xe6_d6_ad;
const pipe = 0x66_53_42;
const cornice = 0x9e_78_51;
const milk = 0xf5_eb_d6;
const cocoa = 0x63_41_37;
const red = 0xb1_34_28;
const scarlet = 0xe0_4a_2d;
const khaki = 0xb7_b0_9b;
const wood = 0x76_4b_39;
const pane = 0x9e_a5_a4;
const iron = 0x41_3c_34;
const {PI} = Math;
const sides = [-1, 1];

const plaster = (builder, x, z, w, h, base = -0.355, color = butter) => {
    buildElevation(builder, {
        w,
        n: 1,
        x,
        z,
        base,
        h: h - base,
        rows: 1,
        width: 0,
        tile: wallFinish.render,
        color,
    });
};

const frame = (builder, x, z, y, w, h, n = 4, grille = false) => {
    const {box, metal, matte} = builder;
    box(matte, 0x51_48_39, x, y, z, w + 0.096, h + 0.068, 0.073);
    box(builder.glass, pane, x, y, z + 0.064, w - 0.107, h - 0.154, 0.062);

    for (const s of sides) {
        box(metal, khaki, x, y + s * h * 0.49, z + 0.098, w, 0.069, 0.083);
    }

    for (let i = 0; i <= n; i++) {
        box(metal, i % 2 ? milk : khaki, x + (i / n - 0.5) * w, y, z + 0.121, 0.057, h, 0.059);
    }

    if (n > 3) {
        box(metal, khaki, x, y + h * 0.258, z + 0.107, w, 0.053, 0.077);
    }

    if (!grille) {
        return;
    }

    builder.level(91);

    const count = Math.floor(w / 0.249),
        step = w / count;

    for (let i = -1; i <= count; i++) {
        const u = x + i * step - w * 0.5;

        for (const s of sides) {
            const pts = [];

            for (let j = 0; j < 6; j++) {
                const a = u + step * (0.5 + s * ((j % 2) - 0.5));

                if (a >= x - w * 0.5 - 0.02 && a <= x + w * 0.5 + 0.02) {
                    pts.push([a, y + h * (j / 5 - 0.5), z + 0.168]);
                }
            }

            if (pts.length > 1) {
                builder.line(metal, 0x67_60_56, pts, 0.014);
            }
        }
    }

    builder.level();
};

const flatDoor = (builder, x, z, base, w, h, ink) => {
    const {box, matte, metal} = builder;
    box(matte, 0x4d_30_25, x, base + h * 0.5, z, w + 0.174, h + 0.094, 0.139);
    box(metal, ink, x, base + h * 0.5, z + 0.091, w, h, 0.121);
    box(metal, 0xb9_98_64, x + w * 0.366, base + 1.077, z + 0.24, 0.051, 0.435, 0.047);

    for (const s of sides) {
        box(
            metal,
            0x91_74_55,
            x + w * 0.366,
            base + 1.077 + s * 0.191,
            z + 0.186,
            0.031,
            0.035,
            0.149,
        );
    }
};

const sideWindows = (builder, x, z, y, w, rows, n, dy) => {
    buildElevation(builder, {
        x,
        z,
        w,
        rows,
        n,
        base: y,
        h: dy,
        width: Math.min(1.746, (w / n) * 0.62),
        height: 1.858,
        tile: wallFinish.render,
        kind: wallStyle.flat,
        color: butter,
    });
};

const roundDoor = (builder, x, z) => {
    const {matte, box} = builder;

    arch(builder, x, 1.287, z + 0.361, 1.362, 0.194, {
        rise: 1.296,
        fill: 0x6d_43_2a,
        rim: scarlet,
        width: 0.359,
        top: 0x9f_29_1e,
        flashing: 0.084,
    });

    flatDoor(builder, x, z + 0.182, 0.288, 1.371, 1.948, 0x74_45_2e);

    for (const s of sides) {
        box(matte, scarlet, x + s * 1.536, 0.736, z + 0.239, 0.382, 1.158, 0.292);
    }

    for (let i = 0; i < 8; i++) {
        const a = (PI * i) / 7;

        builder.rod(
            builder.metal,
            0x47_2d_28,
            [x + 0.999 * Math.cos(a), 1.308 + Math.sin(a), z + 0.291],
            [x + 1.321 * Math.cos(a), 1.307 + 1.27 * Math.sin(a), z + 0.268],
            0.036,
        );
    }
};

const canteen = (builder, sign) => {
    const {box, metal, matte} = builder;

    const ad = builder.graphic('kitchen-linen', 512, 352, (ctx, w, h) => {
        ctx.fillStyle = '#efe6c0';
        ctx.fillRect(0, 0, w, h);

        for (const s of sides) {
            ctx.save();
            ctx.translate(s < 0 ? 61 : 450, 1);
            ctx.fillStyle = '#bb5844';
            ctx.fillRect(-51, 0, 102, h);

            for (let i = 0; i < 10; i++) {
                ctx.save();
                ctx.translate(0, i * 38);
                ctx.fillStyle = '#dfb06e';
                ctx.rotate(i % 2 ? 0.24 : -0.24);

                for (let j = 0; j < 8; j++) {
                    ctx.beginPath();
                    ctx.ellipse(0, 17, j % 2 ? 5 : 3, j % 2 ? 13 : 18, 0.12, 0, PI * 2);
                    ctx.fill();
                    ctx.rotate(PI / 4);
                }

                ctx.restore();
            }

            ctx.restore();
        }

        for (const [x, y, r, k] of [
            [256, 175, 124, '#ae934d'],
            [256, 175, 116, '#fffae8'],
            [256, 184, 96, '#e3ce98'],
        ]) {
            ctx.fillStyle = k;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, PI * 2);
            ctx.fill();
        }

        for (let i = 0; i < 68; i++) {
            const a = i * 2.39,
                r = 10 + Math.sqrt(i) * 8.08;

            ctx.fillStyle = ['#a03d25', '#e18c23', '#6d7828', '#ddb55a', '#b83915'][i % 5];
            ctx.beginPath();
            ctx.ellipse(256 + r * Math.sin(a), 180 + r * Math.cos(a), 12, 19, a, 0, PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#8c4f23';
        ctx.font = 'bold 17px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('ДОМАШНЯЯ КУХНЯ', 256, 331);
    });

    for (const x of [-4.316, 7.025, 10.996]) {
        frame(builder, x, 0.097, 2.411, 3.407, 2.138);
        builder.panel(ad, 0xff_ff_ff, x, 2.411, 0.247, 3.233, 2.017);
    }

    frame(builder, -8.493, 0.126, 2.134, 2.382, 2.49, 3);

    for (const s of sides) {
        const x = 1.327 + s * 1.837;
        box(matte, red, x, 2.395, 0.142, 3.111, 2.749, 0.171);

        if (s < 0) {
            flatDoor(builder, x, 0.233, 1.342, 2.391, 2.229, 0x99_39_2a);
        } else {
            box(matte, 0x37_27_21, x, 2.341, 0.239, 1.973, 2.213, 0.271);
            box(matte, 0xdf_d5_c6, x + 0.646, 2.341, 0.424, 0.605, 2.186, 0.127);
            box(matte, 0x9b_2f_24, x + 1.172, 2.36, 0.397, 0.324, 2.238, 0.204);
            box(metal, 0xbc_a9_87, x - 0.809, 2.43, 0.471, 0.046, 0.452, 0.076);
        }

        box(metal, 0x97_3b_27, x, 3.536, 0.313, 3.289, 0.411, 0.182);
    }

    sign(0, 1.333, 4.478, 0.41, 4.285, 0.718, 0.044);

    builder.pose(
        1.333,
        4.483,
        0.241,
        0,
        () => {
            builder.drum(matte, milk, 0, 0, 0, 0.948, 0.169, 0.947, 32);
            builder.drum(matte, 0x39_87_4d, 0, 0.096, 0, 0.743, 0.048, 0.743, 32);
        },
        1,
        PI * 0.5,
    );

    sign(1, 1.379, 2.896, 0.353, 0.726, 0.477, 0.051);
    buildStoop(builder, 1.358, 0.18, 10.196, 1.271, 7, 0.137, 1.312, true);

    for (const x of [-5.347, 5.996, 13.166]) {
        buildCondenser(builder, x, 3.826, 0.092);
    }

    for (let i = 0; i < 4; i++) {
        const x = -1.978 + i * 2.175;
        builder.rod(metal, iron, [x, 3.751, 0.07], [x, 3.889, 0.512], 0.034);
        box(metal, iron, x, 3.867, 0.512, 0.14, 0.121, 0.189);
        box(builder.lamp, builder.light(0xff_dd_9d, 0.49), x, 3.806, 0.512, 0.128, 0.043, 0.168);
    }
};

const salon = (builder, sign) => {
    const {box, metal, matte} = builder;
    box(matte, 0xb2_92_81, 0, 0.733, 0.072, 16.365, 2.042, 0.126);

    for (const x of [-4.103, 1.697]) {
        frame(builder, x, 0.115, 3.987, 4.879, 1.887, 4, true);
        frame(builder, x, 0.108, 8.118, 4.937, 2.182, 4, true);
    }

    for (const x of [-5.267, -2.671, -0.067, 2.546]) {
        frame(builder, x, 0.149, 0.813, 1.038, 0.763, 4, true);
    }

    frame(builder, 5.804, 0.161, 6.111, 1.486, 6.161, 2);
    box(metal, khaki, 5.804, 6.027, 0.272, 1.521, 0.096, 0.073);

    buildChannelLetters(
        builder,
        'Эластика  САЛОН КРАСОТЫ',
        -1.383,
        5.453,
        0.213,
        8.491,
        0.349,
        0xf6_f2_df,
        0x5b_48_3c,
        0.069,
        0.931,
    );

    buildChannelLetters(
        builder,
        'ШКОЛА ЧЕМПИОНОВ',
        4.114,
        9.717,
        0.161,
        4.883,
        0.239,
        0xff_fc_f1,
        iron,
        0.068,
    );

    buildChannelLetters(
        builder,
        'ДЛЯ ДЕТЕЙ',
        4.107,
        9.376,
        0.168,
        2.864,
        0.214,
        0xff_fc_f1,
        iron,
        0.082,
    );

    box(matte, 0xa1_77_59, 6.34, 1.315, 0.438, 3.64, 3.012, 0.864);
    flatDoor(builder, 6.071, 0.826, 0.236, 1.793, 2.333, 0x72_50_46);
    box(metal, 0x77_6a_57, 6.674, 2.985, 1.267, 3.149, 0.311, 2.761);
    sign(2, 6.711, 3.072, 2.693, 3.018, 0.597);
    buildStoop(builder, 6.671, 0.794, 2.826, 0.302, 2, 0.156, 0.79);

    for (let i = 0; i < 3; i++) {
        box(metal, iron, 4.744 + i * 1.478, 0.211, 1.933, 0.086, 0.74, 0.075);
    }

    builder.line(
        metal,
        0x72_72_74,
        [
            [4.744, 0.501, 1.926],
            [5.488, 0.379, 1.917],
            [6.222, 0.504, 1.935],
        ],
        0.026,
    );
};

const restaurantFacade = (builder, sign) => {
    const {box, metal, matte} = builder;
    plaster(builder, 17.146, 0.035, 57.865, 10.449);

    for (const [a, end, n] of [
        [-11.486, 14.601, 6],
        [19.344, 40.173, 4],
    ]) {
        const d = (end - a) / n;

        for (let j = 0; j < n; j++) {
            const x = a + d * (j + 0.5);
            const width = d * 0.79;

            for (const y of [5.994, 9.129]) {
                frame(builder, x, 0.086, y, width, y > 7 ? 1.727 : 1.988, 4, j <= 1 && y < 7);
            }
        }
    }

    for (const x of [22.058, 26.889, 31.737, 36.697]) {
        frame(builder, x, 0.091, 2.842, 3.977, 1.879);
    }

    frame(builder, 16.961, 0.129, 6.711, 2.767, 6.802, 3);

    for (const y of [4.951, 7.331]) {
        box(metal, milk, 16.961, y, 0.284, 2.786, 0.076, 0.094);
    }

    roundDoor(builder, 16.924, 0.134);
    canteen(builder, sign);

    buildChannelLetters(
        builder,
        'Эластика  САЛОН КРАСОТЫ',
        39.689,
        4.207,
        0.21,
        10.951,
        0.372,
        0xff_ef_d7,
        cocoa,
        0.077,
        1.131,
    );

    box(matte, 0xcb_bb_86, 35.801, 1.287, 0.846, 7.719, 2.617, 1.621);
    box(metal, 0x78_6a_54, 35.805, 2.655, 0.935, 8.016, 0.138, 1.937);

    for (let i = 0; i < 25; i++) {
        box(metal, 0xc3_b2_7e, 32.13 + i * 0.306, 1.268, 1.672, 0.043, 2.649, 0.061);
    }

    flatDoor(builder, 40.632, 0.216, 0.279, 1.531, 2.199, 0x73_37_27);
    flatDoor(builder, 43.859, 0.21, 0.33, 1.258, 2.22, 0x96_54_39);
    box(metal, 0x79_63_51, 42.709, 2.874, 0.856, 6.662, 0.279, 1.786);
    sign(3, 41.026, 3.019, 1.802, 3.279, 0.559);
    sign(4, 44.346, 3.019, 1.802, 3.284, 0.559);
    buildStoop(builder, 42.627, 0.264, 5.224, 0.323, 2, 0.129, 0.892);

    for (const x of [-11.118, 14.213, 40.014]) {
        buildRainPipe(builder, x, 10.483, 0.143);
    }

    for (const x of [26.538, 31.141]) {
        buildCondenser(builder, x, 4.126, 0.148);
    }
};

const annexe = (builder, sign) => {
    const {box, metal, matte} = builder;
    box(matte, 0xc6_b1_80, -28.77, 1.954, -8.93, 34.438, 4.911, 17.783);
    plaster(builder, -23.447, 0.122, 23.866, 4.419);
    box(metal, 0x96_74_46, -23.521, 4.452, 0.164, 24.127, 0.185, 0.516);
    box(metal, 0x79_6d_5c, -28.84, 4.442, -9.004, 34.338, 0.171, 18.001);

    for (const [x, w] of [
        [-16.172, 2.456],
        [-23.764, 2.668],
    ]) {
        flatDoor(builder, x, 0.171, 1.122, 1.332, 2.353, 0x62_40_2c);
        buildStoop(builder, x, 0.225, w, 1.122, 5, 0.149, 1.07, true);

        for (const s of sides) {
            box(metal, wood, x + s * 1.569, 2.541, 2.04, 0.066, 2.611, 0.081);
        }

        arch(builder, x, 3.689, 2.154, 1.571, 2.019, {
            fill: 0,
            rise: 0.472,
            width: 0.061,
            rim: wood,
            top: 0x78_48_32,
        });
    }

    const dark = 0x3c_45_34;

    buildChannelLetters(
        builder,
        'Смоктунов',
        -29.293,
        3.766,
        0.164,
        5.619,
        0.48,
        milk,
        cocoa,
        0.103,
    );

    for (const [u, y, w, h] of [
        [-32.481, 2.127, 1.688, 0.753],
        [-30.711, 2.167, 0.972, 0.729],
        [-28.284, 2.828, 0.759, 0.416],
        [-27.163, 2.842, 1.138, 0.491],
    ]) {
        box(metal, 0x86_72_4f, u, y, 0.181, w, h, 0.067);

        for (let i = 0; i < 4; i++) {
            box(matte, 0xb9_a5_7c, u, y + (i - 1.5) * 0.084, 0.225, w * 0.662, 0.019, 0.016);
        }
    }

    box(matte, 0xc6_57_26, -29.283, 3.422, 0.237, 5.451, 0.119, 0.182);
    buildChannelLetters(builder, 'аптека', -19.85, 3.739, 0.182, 3.728, 0.439, milk, cocoa, 0.088);

    buildChannelLetters(
        builder,
        'тут',
        -17.115,
        3.739,
        0.178,
        1.432,
        0.437,
        0x50_a4_3a,
        dark,
        0.084,
    );

    for (const r of [0, PI * 0.5]) {
        box(
            builder.lamp,
            builder.light(0x43_9d_4d, 1.134),
            -16.181,
            3.699,
            2.319,
            0.153,
            0.483,
            0.11,
            0,
            0,
            r,
        );
    }

    frame(builder, -12.941, 0.161, 2.381, 1.163, 1.683, 2, true);
    buildCondenser(builder, -14.232, 3.291, 0.145);
    box(metal, 0x22_7c_ae, -20.127, 1.462, 1.286, 1.521, 2.479, 1.066);
    box(metal, 0x3d_57_68, -20.129, 1.616, 1.833, 1.262, 1.877, 0.086);
    sign(5, -20.143, 2.252, 1.938, 1.26, 0.267);

    for (let j = 0; j < 2; j++) {
        box(
            metal,
            j ? 0x4a_9b_e3 : 0x26_36_45,
            -20.589 + j * 0.863,
            1.409,
            1.955,
            0.321,
            1.082,
            0.071,
        );
    }

    const x = -40.356;

    buildElevation(builder, {
        w: 11.294,
        n: 1,
        x,
        z: 0.148,
        base: 0.171,
        h: 4.232,
        width: 0,
        color: 0xf2_e5_ce,
        tile: wallFinish.render,
    });

    builder.level(91);

    for (let i = 0; i < 30; i++) {
        box(metal, 0xd5_c8_ab, x, 0.491 + i * 0.131, 0.172, 11.229, 0.011, 0.021);
    }

    builder.level();
    box(matte, cocoa, x, 0.099, 0.149, 11.347, 0.722, 0.21);
    box(metal, 0x73_3d_39, x, 4.524, 0.093, 11.411, 0.202, 0.568);

    buildChannelLetters(
        builder,
        'СТОМАТОЛОГИЯ',
        x,
        3.869,
        0.236,
        4.523,
        0.341,
        milk,
        iron,
        0.12,
        0.934,
    );

    flatDoor(builder, x, 0.201, 0.643, 1.423, 2.19, wood);
    buildStoop(builder, x, 0.173, 2.257, 0.672, 3, 0.134, 1.207);

    arch(builder, x, 2.886, 1.606, 1.18, 1.503, {
        fill: 0,
        rise: 0.731,
        width: 0.059,
        rim: cocoa,
        top: 0x62_37_25,
    });

    for (const s of sides) {
        box(metal, cocoa, x + s * 1.123, 1.812, 1.508, 0.046, 2.329, 0.046);

        builder.line(
            metal,
            iron,
            [
                [x + s * 1.123, 2.174, 1.504],
                [x + s * 1.123, 2.913, 0.352],
                [x + s * 1.123, 2.955, 1.486],
            ],
            0.037,
        );
    }

    sign(6, x - 1.168, 2.087, 0.314, 0.661, 0.445);
};

const schoolPorch = builder => {
    const {box, metal, matte} = builder;

    builder.pose(21.891, 0, -8.948, 0, () => {
        box(matte, butter, 0, 5.1, 0.625, 6.51, 10.624, 1.306);
        box(metal, 0x66_51_45, 0, 10.443, 0.613, 6.665, 0.078, 1.552);

        for (const x of [-1.388, 1.351]) {
            frame(builder, x, 1.287, 7.004, 1.491, 5.401, 2);
        }

        flatDoor(builder, 0, 1.34, 2.104, 1.839, 2.375, 0x56_35_2b);
        box(metal, 0x38_3c_3b, 0, 4.723, 2.432, 3.226, 0.665, 2.384);

        builder.panel(
            builder.letters('ШКОЛА ЧЕМПИОНОВ'),
            0xee_e1_bc,
            0,
            4.772,
            3.633,
            2.867,
            0.301,
        );

        buildStoop(builder, 0, 1.382, 2.861, 2.026, 14, 0.137, 2.173, true);
    });

    for (const x of [-16.229, -7.491, 13.815]) {
        buildShopBay(builder, x, -8.87, 2.826, 0.253, 2.677, {
            n: 3,
            frame: khaki,
            door: 1,
            sill: 0,
            transom: 2.178,
            id: 4,
        });

        buildStoop(builder, x, -8.74, 2.422, 0.235, 2, 0.119, 0.811);
        box(metal, pipe, x, 3.041, -8.004, 3.531, 0.168, 1.761, 0, 0.148);
    }
};

const opposite = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xe2_cb_ae, 0, 1.784, 0, 20.052, 4.262, 9.712);
    box(metal, 0x67_56_4a, 0, 3.937, 0.006, 20.389, 0.241, 10.161);

    for (const s of sides) {
        builder.pose(10.039 * s, 0, 0, -s * PI * 0.5, () => {
            plaster(builder, 0, 0.054, 9.754, 3.872);
            box(builder.brick, 0x8c_58_41, 0, 0.129, 0.054, 9.806, 0.914, 0.155);
            box(metal, pipe, 0, 3.429, 0.088, 9.997, 0.785, 0.219);
        });
    }

    for (const x of [-8.014, -4.699, 1.813, 5.039, 8.214]) {
        let selectedId;

        if (x < -3) {
            selectedId = 0;
        } else {
            selectedId = x < 4 ? 17 : 16;
        }

        buildShopBay(builder, x, 4.953, 2.643, 0.081, 2.735, {
            n: 2,
            sill: 0.549,
            frame: wood,
            id: selectedId,
            transom: 2.326,
        });

        box(matte, 0xc2_a0_8c, x, 0.127, 4.956, 3.171, 0.924, 0.18);
    }

    for (const x of [-9.843, -6.348, -3.083, 0.129, 3.454, 6.661, 9.831]) {
        box(matte, 0xa0_70_54, x, 1.571, 5.022, 0.398, 3.546, 0.197);
    }

    flatDoor(builder, -1.426, 5.013, 0.301, 1.968, 2.581, wood);
    frame(builder, -1.818, 5.214, 1.819, 0.714, 1.647, 1);
    buildStoop(builder, -1.423, 4.953, 2.357, 0.297, 2, 0.138, 0.513);
    box(matte, 0x76_51_3a, 0, 3.413, 4.984, 20.233, 0.934, 0.389);

    buildChannelLetters(
        builder,
        'ШАУРМА',
        -8.117,
        3.502,
        5.232,
        3.22,
        0.369,
        0xff_cf_46,
        iron,
        0.092,
        1.137,
    );

    buildChannelLetters(builder, '24', -6.134, 3.44, 5.25, 0.533, 0.327, milk, iron, 0.072);

    buildChannelLetters(
        builder,
        'ПЛОВНАЯ',
        -4.141,
        3.501,
        5.233,
        3.242,
        0.366,
        0x61_b4_7b,
        iron,
        0.09,
        1.211,
    );

    buildChannelLetters(
        builder,
        'ПРОДУКТЫ',
        1.927,
        3.428,
        5.265,
        8.041,
        0.572,
        0xcf_49_35,
        0xe3_b1_9c,
        0.139,
        1.159,
    );

    box(metal, 0x2a_60_82, -9.434, 2.924, 5.221, 0.699, 0.191, 0.047);
    builder.panel(builder.letters('ЛЕНИНА 19'), 0xff_ff_ff, -9.434, 2.924, 5.253, 0.649, 0.127);

    for (const x of [6.481, 8.133]) {
        buildCondenser(builder, x, 3.335, 5.164);
    }
};

const court = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xc6_b6_8e, -1.558, 4.815, -18.814, 56.733, 10.903, 19.363);

    for (const s of sides) {
        builder.pose(0, 0, s > 0 ? -9.062 : -28.671, s === 1 ? 0 : PI, () => {
            sideWindows(builder, -1.596 * s, 0.129, -0.061, 56.579, 3, 17, 3.401);

            for (const x of [-25.815, -1.039, 21.417]) {
                buildRainPipe(builder, x, 10.214, 0.144);
            }
        });
    }

    box(matte, butter, 2.318, 4.917, 1.243, 20.584, 10.958, 21.517);

    for (const s of sides) {
        builder.pose(s === 1 ? 26.812 : -29.919, 0, -18.798, -s * PI * 0.5, () =>
            sideWindows(builder, 0, 0.103, -0.042, 19.307, 3, 5, 3.437),
        );

        builder.pose(s === 1 ? 12.66 : -8.066, 0, 1.276, -s * PI * 0.5, () =>
            sideWindows(builder, 0, 0.109, -0.043, 20.341, 3, 6, 3.441),
        );
    }

    builder.pose(-1.551, 0, -18.819, 0, () =>
        buildGabledRoof(builder, 57.206, 19.98, 10.219, 12.148, 0x85_58_47, cornice, true),
    );

    box(metal, 0x88_75_68, 2.337, 10.447, 1.255, 20.731, 0.177, 21.928);

    for (let i = 0; i < 8; i++) {
        const x = -25.138 + i * 6.831;
        box(builder.brick, 0xb4_87_6b, x, 11.522, -17.554, 1.374, 2.497, 0.824);
        box(metal, iron, x, 12.744, -17.554, 1.546, 0.122, 1.161);
    }
};

export const buildLeninaFactoryKitchen = builder => {
    const {box, metal, matte, pose} = builder;

    const sign = buildStoreStrips(builder, 'factory-kitchen', [
        ['ДОМАШНЯЯ КУХНЯ', 'd44b36', 'ffffff'],
        ['ОБЕДЫ', 'f0a03b', '8e2115'],
        ['АТЕЛЬЕ    ПАРИКМАХЕРСКАЯ', '6e383c', 'fff1cd', 'ТОВАРЫ ДЛЯ ПРАЗДНИКА'],
        ['КАНЦТОВАРЫ', '903433', 'fff6e3', 'КСЕРОКОПИЯ   •   ПЕРЕПЛЁТ'],
        ['ЦВЕТЫ   •   СУМКИ', '903433', 'fff6e3', 'ПЕЧАТЬ   •   ПОДАРКИ'],
        ['ПИТЬЕВАЯ ВОДА', '1685b3', 'ffffff'],
        ['ПРИЁМ', '6f4a95', 'faf4ed'],
    ]);

    court(builder);
    schoolPorch(builder);
    pose(-57.589, builder.ground(-57.589, 57.816), 57.816, PI, () => opposite(builder));
    box(matte, butter, 17.17, 5.066, 20.474, 57.756, 10.796, 16.244);
    box(matte, butter, -9.924, 5.024, 11.335, 3.479, 10.732, 1.901);

    pose(17.187, 0, 20.411, 0, () =>
        buildGabledRoof(builder, 58.218, 16.836, 10.443, 12.711, 0x82_56_40, cornice, true),
    );

    pose(17.113, 0, 12.227, PI, () => sideWindows(builder, 0, 0.014, -0.28, 57.766, 3, 15, 3.563));

    pose(-11.74, 0, 20.409, PI * 0.5, () =>
        sideWindows(builder, 0, 0.173, -0.19, 16.272, 3, 4, 3.54),
    );

    pose(0, 0, 28.613, 0, () => {
        annexe(builder, sign);
        restaurantFacade(builder, sign);
        box(metal, cornice, 17.169, 10.439, 0.096, 58.038, 0.151, 0.273);
    });

    pose(46.119, 0, 20.436, -PI * 0.5, () => {
        plaster(builder, 0, 0.039, 16.413, 10.482);
        salon(builder, sign);
    });

    for (const [i, x] of [-7.311, 2.735, 4.127, 15.731, 28.342, 40.207].entries()) {
        const z = i % 3 ? 21.494 : 19.681;
        builder.drum(metal, pipe, x, 12.624, z, 0.173, 2.664, 0.217, 9);
        builder.drum(metal, 0x63_41_31, x, 13.927, z, 0.308, 0.181, 0.306, 10);
    }

    builder.line(
        metal,
        0xc0_8b_27,
        [
            [-50.924, 4.697, 18.982],
            [-50.924, 5.571, 18.982],
            [-40.192, 5.571, 18.982],
            [-40.192, 4.311, 18.982],
        ],
        0.128,
        0.134,
        8,
    );
};
