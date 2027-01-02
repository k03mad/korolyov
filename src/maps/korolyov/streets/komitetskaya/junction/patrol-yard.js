import {buildVanChassis} from '../../../../../traffic/vehicles/delivery-van.js';

import {patrolLine} from './precinct-plan.js';

const sides = [-1, 1];
const iron = 0x38_3c_40;
const rubber = 0x22_23_2a;
const silver = 0xb3_bb_bf;
const white = 0xeb_ec_e7;
const blue = 0x1d_4b_8d;
const dark = 0x2d_3e_51;

const buildLightBar = (builder, y, z) => {
    const {box, metal, matte} = builder;
    box(matte, iron, 0, y + 0.031, z, 1.139, 0.067, 0.228);
    box(metal, 0x34_6a_b0, 0, y + 0.111, z, 1.341, 0.106, 0.246);
    box(metal, silver, 0, y + 0.169, z, 1.302, 0.023, 0.24);
    box(matte, white, 0, y + 0.106, z, 0.269, 0.079, 0.253);
};

const buildStripe = (builder, x, y, z, len, labelAt) => {
    const {box, metal, panel, letters, level} = builder;

    for (const dir of sides) {
        box(metal, blue, x * dir, y, z, 0.021, 0.14, len);
        level(103);

        panel(
            letters('ПОЛИЦИЯ'),
            white,
            (x + 0.017) * dir,
            y,
            labelAt,
            0.671,
            0.084,
            -dir * Math.PI * 0.5,
        );

        level();
    }
};

const buildMinibus = builder => {
    const {box, metal, matte, glass} = builder;
    buildVanChassis(builder, silver);

    for (const dir of sides) {
        for (const [x, z] of [
            [0.846, 1.786],
            [0.889, -1.462],
        ]) {
            builder.pose(
                dir * x,
                0.366,
                z,
                0,
                () => {
                    builder.drum(matte, rubber, 0, dir * 0.081, 0, 0.353, 0.028, 0.353, 18);
                    builder.drum(metal, silver, 0, dir * 0.114, 0, 0.214, 0.026, 0.214, 18);
                    builder.drum(metal, iron, 0, dir * 0.148, 0, 0.086, 0.022, 0.086, 14);
                },
                1,
                0,
                Math.PI * 0.5,
            );
        }
    }

    box(metal, silver, 0, 1.341, -0.958, 1.982, 1.493, 3.911);
    box(metal, silver, 0, 2.185, -0.426, 1.914, 0.728, 4.981);
    box(metal, silver, 0, 2.393, 2.124, 1.891, 0.241, 0.414, 0, 0.736);
    box(matte, iron, 0, 0.548, -2.889, 2.028, 0.187, 0.134);

    for (const dir of sides) {
        for (let i = 0; i < 3; i++) {
            box(glass, dark, 0.986 * dir, 1.743, -2.194 + i * 1.257, 0.043, 0.663, 1.214);
        }

        box(matte, rubber, 0.483 * dir, 1.183, -2.916, 0.914, 0.934, 0.023);
        box(metal, silver, 0.483 * dir, 1.193, -2.934, 0.889, 0.887, 0.031);
        box(glass, dark, 0.477 * dir, 1.764, -2.936, 0.898, 0.677, 0.037);
        box(metal, 0xb0_32_29, 0.927 * dir, 1.179, -2.946, 0.111, 0.677, 0.064);
    }

    buildStripe(builder, 0.949, 1.334, 1.679, 1.386, 1.631);
    buildStripe(builder, 1, 1.334, -0.954, 3.899, -1.301);
    box(metal, blue, 0, 0.592, 2.988, 0.516, 0.127, 0.016);
    buildLightBar(builder, 2.545, 1.529);
};

const buildTyre = (builder, s, z, r) => {
    const {metal, matte, drum, level} = builder;

    const disc = (material, color, x, len, d) =>
        drum(material, color, 0, (x + len * 0.5) * s, 0, d * 0.5, len, d * 0.5, 19);

    builder.pose(
        0,
        r,
        z,
        0,
        () => {
            disc(matte, rubber, 0.729, 0.232, r * 2);
            disc(matte, iron, 0.961, 0.023, r * 1.538);
            disc(metal, silver, 0.984, 0.019, r * 1.124);
            disc(metal, iron, 1.003, 0.022, r * 0.348);
            level(81);

            for (let i = 0; i < 8; i++) {
                const t = i * Math.PI * 0.25;

                drum(
                    matte,
                    iron,
                    0.119 * Math.sin(t),
                    s * 1.003,
                    0.119 * Math.cos(t),
                    0.024,
                    0.012,
                    0.024,
                    7,
                );
            }

            level();
        },
        1,
        0,
        Math.PI * 0.5,
    );
};

const ring = (y, w, a, b) => [
    [-w + 0.177, y, a],
    [0, y, a - 0.048],
    [w - 0.177, y, a],
    [w - 0.047, y, a + 0.057],
    [w, y, a + 0.264],
    [w, y, b - 0.123],
    [w - 0.111, y, b],
    [-w + 0.111, y, b],
    [-w, y, b - 0.123],
    [-w, y, a + 0.264],
    [-w + 0.047, y, a + 0.057],
    [-w + 0.177, y, a],
];

// у двух машин на стоянке видны решётки, у третьей — запасное колесо на двери
const buildPatrolCar = (builder, isUtility) => {
    const {box, metal, matte, skin, glass, rod, level} = builder;
    const r = isUtility ? 0.372 : 0.323;
    const paint = isUtility ? 0xd4_d8_da : 0xe6_e9_eb;
    const sill = isUtility ? 1.154 : 0.963;
    const roof = isUtility ? 1.857 : 1.482;
    const tail = isUtility ? 2.099 : 2.273;
    const front = -2.233;
    const u = isUtility ? -0.716 : -0.491;
    const v = isUtility ? 1.953 : 0.919;
    const rear = isUtility ? 2.089 : 1.624;

    builder.panel(builder.shadow, 0x14_15_18, 0, 0.042, 0, 3.618, 7.035, 0, -Math.PI * 0.5);
    const deck = ring(sill, 0.864, -1.314, rear);
    const upper = ring(roof - 0.119, 0.754, u, v);
    const cap = ring(roof, 0.718, u + 0.131, v - 0.086);

    skin(
        metal,
        paint,
        [
            ring(r - 0.123, 0.824, front + 0.139, tail - 0.122),
            ring(r + 0.087, 0.912, front, tail),
            ring(sill - 0.278, 0.939, front, tail),
            ring(sill - 0.096, 0.924, front + 0.117, tail - 0.024),
            deck,
        ],
        true,
    );

    skin(glass, dark, [deck, upper], true);
    skin(metal, paint, [upper, cap, cap.map(() => [0, roof + 0.033, 0.386])], true);
    box(matte, iron, 0, r - 0.119, 0, 1.638, 0.125, 3.974);
    box(matte, rubber, 0, sill - 0.341, front - 0.065, 1.012, 0.282, 0.08);
    box(metal, silver, 0, sill - 0.214, front - 0.118, 1.152, 0.046, 0.073);

    for (const dir of sides) {
        for (const z of [-1.368, 1.318]) {
            buildTyre(builder, dir, z, r);
        }

        box(metal, iron, dir * 0.681, sill - 0.321, front - 0.071, 0.349, 0.179, 0.119);
        box(metal, silver, dir * 0.681, sill - 0.321, front - 0.134, 0.319, 0.157, 0.021);
        box(matte, white, dir * 0.669, sill - 0.317, front - 0.149, 0.244, 0.092, 0.012);
        box(matte, 0xca_7f_2a, dir * 0.812, sill - 0.321, front - 0.151, 0.032, 0.107, 0.016);
        box(metal, iron, dir * 0.671, r + 0.191, front - 0.041, 0.247, 0.086, 0.093);
        box(metal, paint, dir * 0.619, r + 0.089, front - 0.079, 0.42, 0.077, 0.156);
        box(metal, 0xb5_30_28, dir * 0.782, sill - 0.269, tail, 0.249, 0.257, 0.107);
        box(matte, iron, dir * 0.994, sill + 0.105, -1.059, 0.208, 0.148, 0.114);

        rod(
            metal,
            paint,
            [dir * 0.842, sill, -1.131],
            [dir * 0.746, roof - 0.097, u + 0.081],
            0.092,
            0.075,
            6,
        );

        rod(
            metal,
            paint,
            [dir * 0.854, sill, rear - 0.101],
            [dir * 0.741, roof - 0.098, v - 0.087],
            0.103,
            0.122,
            6,
        );

        for (const z of isUtility ? [0.049, 1.1] : [0.052]) {
            rod(
                matte,
                iron,
                [dir * 0.894, sill - 0.027, z],
                [dir * 0.768, roof - 0.083, z],
                0.081,
                0.086,
                6,
            );
        }

        level(142);

        for (let i = 0; i < 2; i++) {
            box(metal, iron, 0.941 * dir, sill - 0.273, -0.115 + i * 0.982, 0.034, 0.033, 0.186);
        }

        for (let i = 0; i < 4; i++) {
            box(
                metal,
                silver,
                dir * (i + 0.5) * 0.117,
                sill - 0.351,
                front - 0.111,
                0.014,
                0.206,
                0.023,
            );
        }

        level();
    }

    for (const z of [front - 0.061, tail + 0.051]) {
        box(metal, iron, 0, r + 0.047, z, 1.773, 0.121, 0.121);
        box(metal, blue, 0, r + 0.174, z + Math.sign(z) * 0.067, 0.538, 0.137, 0.036);
    }

    if (isUtility) {
        builder.pose(
            0.229,
            0.959,
            tail + 0.112,
            0,
            () => {
                builder.drum(matte, rubber, 0, 0, 0, 0.359, 0.257, 0.359, 23);
                builder.drum(metal, silver, 0, 0.146, 0, 0.318, 0.074, 0.29, 23);
                builder.drum(metal, paint, 0, 0.185, 0, 0.227, 0.028, 0.227, 23);
            },
            1,
            Math.PI * 0.5,
        );

        box(metal, iron, 0.229, 0.974, tail + 0.323, 0.452, 0.056, 0.031);
    }

    buildStripe(builder, 0.932, sill - 0.169, (rear - 1.947) * 0.5, rear + 1.782, -0.519);
    buildLightBar(builder, roof + 0.022, u + 0.523);
};

export const buildPatrolLine = builder => {
    for (const [x, z, a, type] of patrolLine) {
        const y = builder.ground(x, z) - 0.024;

        builder.pose(x, y, z, a, () => {
            if (type === 'van') {
                builder.pose(0, 0, 0, Math.PI, () => buildMinibus(builder));
            } else {
                buildPatrolCar(builder, type === 'utility');
            }
        });
    }
};
