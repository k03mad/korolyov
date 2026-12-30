import * as T from 'three';

import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const orange = 0xf0_5a_23;
const rust = 0xa2_38_14;
const white = 0xe7_e6_dd;
const shade = 0x3e_41_44;
const green = 0x31_5e_3e;
const zinc = 0xa7_ab_a7;

const H = 8.878,
    ledge = 1.195;

const R = 1.973,
    eye = 4.376;

const at = (u, y, z = 0.352) => [u, y, z];

// a solid folded panel with a round, recessed opening for the eight-spoke window
const shield = (builder, w, sign) => {
    const half = w * 0.5;
    const apex = 0.083;
    const rim = H - 1.487;
    const shape = new T.Shape();
    shape.moveTo(-half, rim);
    shape.lineTo(-half, H);
    shape.lineTo(half, H);
    shape.lineTo(half, rim);
    shape.lineTo(0.413, ledge);
    shape.lineTo(-0.413, ledge);
    shape.closePath();
    const hole = new T.Path();
    hole.absarc(apex, eye, R, 0, 2 * PI, false);
    shape.holes.push(hole);
    const {box, metal, line, level, rod} = builder;
    const geo = new T.ShapeGeometry(shape, 22);
    builder.geometry(builder.matte, 0xe2_e1_de, geo, 0, 0, 0.298);
    geo.dispose();
    const node = metal;
    const seam = orange;
    const x = half + 0.028;
    const tip = 0xe9_a9_79;

    const edge = [at(-x, rim), at(-0.413, ledge), at(0.413, ledge), at(x, rim)];
    line(metal, 0xb7_49_17, edge, 0.213, 0.148);

    line(
        node,
        seam,
        edge.map(([a, b]) => at(a, b, 0.433)),
        0.094,
        0.088,
    );

    box(metal, orange, 0, H, 0.323, w + 0.163, 0.287, 0.196);

    for (const s of [-1, 1]) {
        box(metal, orange, x * s, H - 0.739, 0.341, 0.223, 1.574, 0.189);
    }

    line(
        node,
        seam,
        [at(-x, rim, 0.433), at(-x, H, 0.433), at(x, H, 0.433), at(x, rim, 0.433)],
        0.093,
        0.079,
    );

    box(metal, orange, 0, 0.505, 0.281, 0.861, 1.464, 0.288);

    const ring = (r, k = 0, z = 0.408, n = 36) =>
        Array.from({length: n + 1}, (_, i) =>
            at(apex + r * Math.cos((i * 2 * PI) / n), eye + r * Math.sin((i * 2 * PI) / n), z + k),
        );

    builder.skin(metal, rust, [ring(R, 0, 0.036), ring(R)]);
    line(metal, 0xeb_79_41, ring(R), 0.113, 0.092);
    line(node, tip, ring(R + 0.021, 0, 0.471), 0.056, 0.058);

    builder.pose(
        apex,
        eye,
        0.179,
        0,
        () => {
            builder.drum(builder.glass, 0x42_3e_36, 0, 0, 0, R + 0.047, 0.058, R + 0.047, 36);
        },
        1,
        PI * 0.5,
    );

    for (let i = 0; i < 8; i++) {
        const a = PI * 0.25 * i;

        rod(
            metal,
            white,
            at(apex, eye, 0.267),
            at(apex + R * Math.cos(a), eye + R * Math.sin(a), 0.267),
            0.072,
            0.081,
        );
    }

    level(232);
    const joint = 0xba_ba_a8;
    const depth = H - ledge;

    for (let i = 1; i <= 5; i++) {
        const y = ledge + (depth * i) / 6;
        const l = Math.min(half, ((y - ledge) / (rim - ledge)) * (half - 0.413) + 0.41);
        const shieldHole = Math.sqrt(Math.max(0, R ** 2 - (y - eye) ** 2)) + 0.049;

        for (const s of [-1, 1]) {
            const u = apex + s * shieldHole;
            const d = Math.max(0.005, l - s * u);
            box(metal, joint, u + s * d * 0.5, y, 0.311, d, 0.024, 0.021);
        }
    }

    for (let i = -5; i <= 5; i++) {
        const shieldX = (i * w) / 11;

        const low =
            ledge + Math.max(0, (Math.abs(shieldX) - 0.413) / (half - 0.413)) * (rim - ledge);

        const z = Math.sqrt(Math.max(0, R ** 2 - (shieldX - apex) ** 2));

        if (z > 0) {
            const h = eye - z - low;
            box(metal, joint, shieldX, low + h * 0.5, 0.312, 0.019, h, 0.022);
        }

        const start = z ? eye + z : low;
        box(metal, joint, shieldX, (start + H) * 0.5, 0.312, 0.023, H - start, 0.021);
    }

    level();
    const h = H + 1.036;

    for (let i = -3; i <= 3; i++) {
        const shieldX = i * 1.611;
        box(metal, shade, shieldX, H + 0.414, -0.194, 0.07, 0.948, 0.121);
        rod(metal, shade, [shieldX, h, -0.237], [shieldX, H, -1.288], 0.063);
    }

    box(metal, shade, 0, H + 0.493, -0.123, 10.063, 0.078, 0.099);
    box(metal, shade, 0, H + 0.268, -0.13, 10.227, 0.079, 0.114);

    buildChannelLetters(
        builder,
        'АССОРТИДА',
        0,
        h,
        -0.051,
        9.911,
        1.016,
        orange,
        0x94_2c_1c,
        0.166,
    );

    const shop = (text, shopX, y, shopWidth, shopHeight, tint) =>
        buildChannelLetters(
            builder,
            text,
            shopX,
            y,
            0.389,
            shopWidth,
            shopHeight,
            tint,
            0x65_56_54,
            0.058,
        );

    if (sign === 1) {
        shop('ПЕКАРНЯ', 0, 7.435, 4.212, 0.559, 0xbc_23_17);
        shop('ЦЕХ', -5.181, 7.663, 2.079, 0.49, 0x89_92_8d);

        for (const i of [-1, 1]) {
            for (const dy of [-0.088, 0.083]) {
                box(metal, zinc, -5.181 + 1.87 * i, 7.68 + dy, 0.404, 1.513, 0.071, 0.139);
            }
        }

        shop('КУЛИНАРИЯ', 4.799, 7.243, 3.546, 0.383, 0xb5_2a_27);
    } else {
        shop('КАФЕ САМАРКАНД', 0, 7.367, 6.807, 0.519, 0xe1_b7_5c);
        shop('ПИЦЦА', 5.358, 7.569, 2.973, 0.47, 0xb5_36_27);
    }

    shop('ВИНЛАБ', -4.732 * sign, 6.235, 2.725, 0.41, 0xa1_3b_a2);
    shop('МАРКЕТ', -4.732 * sign, 5.803, 2.683, 0.257, 0x31_a4_60);
};

const face = (builder, w, sign) => {
    const {metal, box} = builder;
    const front = sign !== 0;
    const top = H - 0.153;
    const center = ledge + 0.5 * (top - ledge);
    box(builder.plaster, 0xdb_d6_c7, 0, 0.341, -0.064, w + 0.055, 1.733, 0.328);

    for (const i of [-1, 1]) {
        const x = w * 0.25 * i;

        let shopId;

        if (i === sign) {
            shopId = 25;
        } else {
            shopId = i === 1 ? 10 : 21;
        }

        buildShopInterior(
            builder,
            shopId,
            x,
            center,
            0.008,
            w * 0.5,
            top - ledge,
            0,
            0,
            3.936,
            0x7d_77_72,
        );
    }

    const n = 10;

    for (let i = 0; i <= n; i++) {
        box(metal, white, w * (i / n - 0.5), center, 0.073, 0.079, top - ledge, 0.156);
    }

    for (const y of [ledge, 2.274, 3.079, 4.576, 6.065, 7.562, top]) {
        box(metal, white, 0, y, 0.102, w + 0.017, 0.078, 0.155);
    }

    if (front) {
        shield(builder, w, sign);
    } else {
        box(builder.corrugated, 0xe8_e5_e1, 0, 6.619, 0.188, w + 0.021, 4.412, 0.228);
        box(metal, orange, 0, H, 0.146, w + 0.189, 0.272, 0.354);

        for (const s of [-1, 1]) {
            box(metal, zinc, s * w * 0.352, 3.861, 0.259, 0.108, 8.014, 0.101);
        }
    }
};

const doors = builder => {
    const {box, metal, lamp, line, level, light} = builder;
    const stairs = builder.concrete;
    const warmStone = 0xa7_a2_9a;
    const silver = 0x5d_61_64;
    // a recessed glass vestibule crosses the corner diagonally
    buildShopInterior(builder, 4, 0, 1.899, 0.218, 3.988, 2.788, 0, 0, 3.282, 0xa9_b8_ba);

    for (const s of [-1, 1]) {
        builder.pose(s * 2.013, 1.937, -0.891, -s * PI * 0.5, () => {
            buildShopInterior(builder, 25, 0, 0, 0, 2.639, 2.756, 0, 0, 1.883, 0x82_91_93);

            for (let j = 0; j < 3; j++) {
                box(metal, silver, 0.951 * (j - 1), 0, 0.074, 0.071, 2.764, 0.065);
            }
        });

        for (let i = 0; i < 3; i++) {
            box(metal, silver, (i + 0.012) * s, 1.912, 0.249, 0.071, 2.667, 0.131);
        }

        box(metal, silver, 0, 1.978 + s * 1.271, 0.254, 4.114, 0.122, 0.136);

        builder.pose(s * 1.428, 3.533, -0.169, -s * PI * 0.25, () => {
            box(metal, orange, 0, 0, 0, 4.114, 0.834, 0.11);
            box(metal, rust, 0, -0.394, 0.027, 4.129, 0.048, 0.118);
            box(metal, 0xb7_b9_b8, 0, 0.409, 0, 4.152, 0.046, 0.179);

            builder.panel(
                builder.letters('ГАСТРОНОМ'),
                light(0xff_f9_f0),
                0,
                0.05,
                0.074,
                2.733,
                0.298,
            );
        });

        line(
            metal,
            0xb7_b9_b8,
            [
                [s * 2.193, 0.54, 0.48],
                [s * 2.193, 1.413, 0.48],
                [s * 2.193, 1.418, 1.331],
                [s * 2.193, 0.957, 2.97],
                [s * 2.193, 0.019, 2.97],
            ],
            0.059,
            0.063,
            6,
        );

        box(metal, zinc, s * 2.192, 0.657, 1.811, 0.056, 1.042, 0.058);
    }

    for (const y of [3.125, 3.93]) {
        const tint = 0x62_62_64;

        builder.skin(metal, tint, [
            [
                [-2.877, y, -1.621],
                [2.877, y, -1.621],
            ],
            [
                [-0.022, y, 1.25],
                [0.022, y, 1.25],
            ],
        ]);
    }

    box(lamp, light(0xff_dd_94), 0, 3.099, 0.577, 1.113, 0.062, 0.143);
    box(stairs, warmStone, 0, 0.114, -0.692, 4.689, 0.861, 4.309);

    for (let i = 0; i < 4; i++) {
        box(
            stairs,
            warmStone,
            0,
            0.092 - 0.067 * i,
            1.546 + i * 0.386,
            4.661,
            0.734 - 0.107 * i,
            0.426,
        );

        box(metal, 0x69_66_62, 0, 0.443 - 0.12 * i, 1.751 + i * 0.386, 4.675, 0.027, 0.037);
    }

    level(158);
    box(metal, zinc, 0, 2.744, 0.286, 4.038, 0.052, 0.109);

    for (let i = -1; i <= 1; i++) {
        box(metal, 0x94_94_8b, 0, 1.052 + i * 0.228, 0.299, 3.943, 0.046, 0.039);
    }

    for (const s of [-1, 1]) {
        box(metal, 0xd3_c5_8f, s * 0.199, 1.654, 0.439, 0.052, 0.662, 0.043);
        box(metal, zinc, s * 0.199, 1.943, 0.332, 0.048, 0.057, 0.18);
        box(metal, zinc, s * 0.199, 1.342, 0.332, 0.048, 0.057, 0.18);

        // a bed of tall grass beside the door
        builder.pose(3.683 * s, 0.386, -2.613, s < 0 ? PI * 0.25 : -PI * 0.25, () => {
            box(builder.plaster, 0xe3_e1_dc, 0, 0.157, 0.712, 3.164, 1.229, 0.793);
            box(builder.matte, 0x4a_47_41, 0, 0.792, 0.712, 3.057, 0.042, 0.681);

            for (let k = 0; k < 88; k++) {
                const d = 1.124 + 0.298 * Math.cos(k * 117.24);

                const x = (k - 43.5) * 0.0337,
                    z = 0.716 + 0.167 * Math.sin(k * 3.018);

                const u = x + 0.19 * Math.cos(k * 74.51),
                    v = z + 0.107 * Math.sin(k);

                const c = k % 3 ? green : 0x70_94_45;

                builder.skin(builder.matte, c, [
                    [
                        [x - 0.061, 0.782, z - 0.036],
                        [x + 0.061, 0.782, z + 0.037],
                    ],
                    [
                        [(x + u) * 0.5 - 0.066, d - 0.125, v - 0.03],
                        [(x + u) * 0.5 + 0.066, d - 0.125, v + 0.042],
                    ],
                    [
                        [u - 0.013, d, v],
                        [u + 0.013, d, v],
                    ],
                ]);
            }
        });
    }

    level();
};

export const buildAssortidaBakery = builder => {
    const w = 20.012;
    const d = 18.806;
    builder.pose(0, 0, -d * 0.5, PI, () => face(builder, w, 1));
    builder.pose(-w * 0.5, 0, 0, PI * 0.5, () => face(builder, d, -1));
    builder.pose(0, 0, d * 0.5, 0, () => face(builder, w, 0));
    builder.pose(w * 0.5, 0, 0, -PI * 0.5, () => face(builder, d, 0));
    builder.box(builder.metal, 0x73_78_7b, 0, H - 0.117, 0, w, 0.276, d);
    builder.box(builder.metal, 0x5f_66_69, 1.484, H + 0.43, 0.724, 2.461, 1.129, 3.641);
    builder.box(builder.metal, 0xbf_c4_c1, 1.484, H + 1.031, 0.724, 2.558, 0.165, 3.795);
    builder.pose(-w * 0.5, 0, -d * 0.5, PI * 0.75, () => doors(builder));
};
