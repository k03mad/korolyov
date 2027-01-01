import {buildShopRails} from '../../../../../city/architecture/shopfronts/fittings.js';

const grey = 0x7e_81_80;
const tin = 0xb3_b6_b3;
const green = 0x18_57_45;
const {PI} = Math;

export const buildPharmacyCross = (builder, x, z, y, k) => {
    for (const [w, h] of [
        [0.301, 0.952],
        [0.931, 0.307],
    ]) {
        builder.box(builder.metal, green, x, y, z, w + 0.096, h + 0.086, 0.134);
        builder.box(builder.lamp, builder.light(0x56_ef_29, k), x, y, z + 0.061, w, h, 0.066);
    }
};

export const buildShopSteps = (builder, x, z, w, high, base, tone, rail = false) => {
    const {box, metal} = builder;
    const n = Math.max(1, Math.round(high / 0.157));

    for (let i = 0; i < n; i++) {
        const length = 0.179 + (n - i) * 0.337;
        const h = ((i + 1) * high) / n;

        box(
            builder.concrete,
            tone,
            x,
            base + h * 0.5 - 0.089,
            z + length * 0.5,
            w,
            h + 0.178,
            length,
        );

        box(metal, grey, x, base + h - 0.012, z + length, w, 0.031, 0.048);
    }

    if (rail) {
        for (const d of [-1, 1]) {
            builder.pose(x + d * (w * 0.5 - 0.159), base, z, PI * 0.5, () =>
                buildShopRails(builder, 0.112, 1.063, high, 0.018, 0, tin, 2),
            );
        }
    }
};

export const buildFlowerCart = (builder, x, z, y, seed) => {
    const {box, matte, level} = builder;
    box(builder.metal, grey, x, y + 0.106, z, 1.759, 0.176, 0.882);
    level(109);

    for (let i = -2; i <= 2; i++) {
        for (let j = 0; j < 2; j++) {
            const u = x + i * 0.336,
                v = z + j * 0.397 - 0.215;

            const k = 12 + i * 2 + j + seed;
            const h = 0.606 + 0.188 * Math.sin(k * 1.221);
            builder.drum(matte, 0x56_36_2a, u, y + 0.317, v, 0.119, 0.299, 0.157, 7);
            builder.orb(matte, 0x48_76_3c, u, y + h - 0.067, v, 0.179, 0.221, 0.196, 7);

            const col = [0xf7_71_8e, 0xff_fc_f6, 0xc0_25_2a, 0xff_b9_37, 0xb2_55_b7, 0xf1_4c_50][
                k % 6
            ];

            for (let loopOffset = 0; loopOffset < 4; loopOffset++) {
                builder.orb(
                    matte,
                    col,
                    u + 0.103 * Math.cos(loopOffset * 1.58),
                    y + h + 0.073 + 0.08 * Math.sin(2.26 * loopOffset),
                    v + 0.096 * Math.sin(loopOffset * 1.58),
                    0.089,
                    0.081,
                    0.099,
                    6,
                );
            }
        }
    }

    level();
};
