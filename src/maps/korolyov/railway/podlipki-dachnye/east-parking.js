import {
    buildCladdingSheets,
    buildShopShell,
} from '../../../../city/architecture/shopfronts/fittings.js';

import {canopy, canopyPosts} from './east-parking-plan.js';

const graphite = 0x38_3a_3a;
const steel = 0x55_59_5c;
const zinc = 0xab_b0_b1;
const tin = 0x7d_84_88;
const umber = 0x7a_49_36;
const seam = 0x54_36_2d;
const stain = 0x93_8a_7b;
const blue = 0x45_6c_97;

export const buildPlatformShed = (builder, building) => {
    const {box, metal} = builder;
    const top = building.height;

    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            const h = top - y;
            box(builder.concrete, stain, 0, y - 0.057, 0.058, w + 0.142, 0.699, 0.153);

            buildCladdingSheets(
                builder,
                i === 3 ? seam : umber,
                0,
                0.103,
                w,
                y + 0.28,
                h - 0.318,
                0.128,
                4,
                seam,
            );

            box(metal, seam, 0, top, 0.081, w + 0.374, 0.116, 0.291);

            for (const sign of [-1, 1]) {
                box(metal, seam, sign * w * 0.5, (top + y) * 0.5, 0.091, 0.077, h + 0.131, 0.074);
            }

            if (i !== 1) {
                return;
            }

            // double steel doors along the parking lane
            for (const x of [-2.235, -0.763, 0.762, 2.236]) {
                const end = Math.abs(x) > 1.52;
                const edge = Math.sign(x) * (end ? 1 : -1);

                buildCladdingSheets(
                    builder,
                    end ? 0x81_4d_39 : umber,
                    x,
                    0.156,
                    1.457,
                    y + 0.305,
                    h - 0.458,
                    0.118,
                    4,
                    seam,
                );

                box(metal, seam, x + edge * 0.718, (top + y) * 0.5, 0.176, 0.041, h - 0.199, 0.058);
                builder.level(131);

                for (const v of [0.578, 1.614, 2.621]) {
                    box(metal, tin, x + edge * 0.681, y + v, 0.209, 0.132, 0.129, 0.047);
                }

                box(metal, steel, x - edge * 0.604, y + 1.437, 0.213, 0.055, 0.215, 0.034);
                builder.level();
            }

            box(metal, zinc, 3.073, y + 0.366, 0.19, 1.067, 0.937, 0.081);
            box(metal, 0xe7_dd_c6, 1.327, y + 1.834, 0.193, 0.176, 0.241, 0.019);
        },
        seam,
        steel,
    );

    builder.pose(0, top, 0, building.a, () => {
        box(metal, tin, 0, 0.108, 0, building.w + 0.479, 0.106, building.l + 0.475);
        builder.level(155);

        for (let i = -10; i <= 10; i++) {
            box(metal, zinc, i * 0.499, 0.172, 0, 0.038, 0.042, building.l + 0.511);
        }

        builder.level();
        box(metal, steel, 1.947, 0.34, 1.817, 0.463, 0.406, 0.434);
        box(metal, zinc, 1.947, 0.576, 1.817, 0.575, 0.109, 0.54);
    });
};

const roofTruss = (builder, x, half, top, slope) => {
    const {rod, metal} = builder;
    const point = (z, h) => [x, top - z * slope - h, z];

    for (const h of [0.14, 0.851]) {
        rod(metal, graphite, point(-half, h), point(half, h), 0.113, 0.094);
    }

    builder.level(231);
    const web = i => point(half * (i / 9 - 1), i % 2 ? 0.152 : 0.843);

    for (let i = 0; i < 18; i++) {
        rod(metal, steel, web(i), web(i + 1), 0.066, 0.064);
    }

    builder.level();
};

const storedPanels = (builder, y) => {
    const {box, metal} = builder;

    for (let i = 0; i < 13; i++) {
        box(
            metal,
            i % 3 === 0 ? tin : zinc,
            -5.075,
            y + 0.045 + 0.076 * i,
            -4.149,
            3.67,
            0.071,
            1.048,
        );
    }

    for (const [x, z, w, h, color] of [
        [-5.102, -4.52, 3.737, 1.614, tin],
        [-5.891, -4.598, 2.067, 1.452, blue],
        [-4.723, -4.663, 1.714, 1.039, zinc],
        [-6.673, -4.719, 0.471, 1.173, steel],
    ]) {
        box(metal, color, x, y + h * 0.5, z, w, h, 0.071, 0, 0.257);
    }
};

export const buildParkingCanopy = builder => {
    const {box, metal, rod} = builder;
    const {x, z, w, l, top, step} = canopy;
    const base = builder.ground(x, z);
    const slope = 0.038;
    const half = l * 0.5;

    builder.pose(x, base, z, 0, () => {
        box(builder.concrete, stain, 0, step - 0.348, 0, w + 0.176, 0.696, l + 0.176);
        box(builder.concrete, 0xb7_af_9f, 0, step - 0.034, 0, w + 0.227, 0.068, l + 0.227);

        for (const [u, v] of canopyPosts()) {
            const cap = top - v * slope;
            box(metal, graphite, u, (step + cap) * 0.5, v, 0.143, cap - step, 0.143);
            box(metal, steel, u, step + 0.081, v, 0.245, 0.163, 0.247);
        }

        for (let i = 0; i <= 4; i++) {
            roofTruss(builder, w * (i / 4 - 0.5), half, top, slope);
        }

        for (const s of [-1, 1]) {
            const v = half * s;
            const y = top - v * slope;
            box(metal, graphite, 0, y - 0.856, v, w + 0.148, 0.118, 0.132);
            box(metal, steel, 0, y - 0.134, v, w + 0.239, 0.119, 0.163);

            for (const h of [1.907, 3.47]) {
                box(metal, steel, w * 0.5 * s, h, 0, 0.064, 0.073, l);
            }

            builder.level(215);

            for (let j = 0; j < 20; j++) {
                const u = w * (j / 20 - 0.5);

                rod(
                    metal,
                    steel,
                    [u, y - (j % 2 ? 0.816 : 0.117), v],
                    [u + w / 20, y - (j % 2 ? 0.117 : 0.816), v],
                    0.056,
                );
            }

            builder.level();
        }

        const tilt = Math.atan(slope);

        builder.pose(
            0,
            top,
            0,
            0,
            () => {
                box(metal, zinc, 0, 0, 0, w + 0.833, 0.085, l + 0.718);

                for (let i = -5; i <= 5; i++) {
                    box(metal, steel, 0, -0.076, i * 0.843, w + 0.776, 0.086, 0.079);
                }

                for (const s of [-1, 1]) {
                    box(metal, tin, s * (w * 0.5 + 0.402), -0.016, 0, 0.053, 0.145, l + 0.767);
                    box(metal, steel, 0, -0.015, s * (half + 0.354), w + 0.863, 0.141, 0.048);
                }

                builder.level(170);

                for (let i = -33; i <= 33; i++) {
                    box(metal, 0x94_99_9b, i * 0.231, 0.043, 0, 0.038, 0.05, l + 0.716);
                }

                builder.level();
            },
            1,
            tilt,
        );

        storedPanels(builder, step);
        builder.level(185);
        box(metal, blue, w * 0.5 - 1.516, 1.414, -half + 0.117, 2.776, 2.192, 0.062);
        box(metal, tin, -w * 0.5, 1.831, -half + 0.104, 0.372, 2.973, 0.067);
        builder.level();
    });
};
