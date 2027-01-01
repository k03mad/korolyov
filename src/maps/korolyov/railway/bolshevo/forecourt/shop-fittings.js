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

export const buildSquareLetters = (builder, label, tint, x, y, z, w, h) => {
    const material = builder.letters(label);
    builder.panel(material, 0x31_32_33, x + 0.009, y - 0.027, z, w, h);
    builder.panel(material, builder.light(tint, 0.894), x, y, z + 0.038, w, h);
};

export const buildSquareNumber = (builder, x, y, z, n) => {
    const blue = 0x29_4b_82;
    const white = 0xe7_ec_e9;
    const {box, metal, panel, letters} = builder;
    box(metal, white, x, y, z, 0.986, 0.245, 0.031);
    box(metal, blue, x, y, z + 0.016, 0.961, 0.223, 0.027);
    panel(letters('ПЛОЩАДЬ'), white, x, y + 0.057, z + 0.035, 0.341, 0.074);
    panel(letters('СТАНЦИОННАЯ'), white, x, y - 0.029, z + 0.035, 0.816, 0.137);

    builder.skin(metal, white, [
        [
            [x - 0.162, y - 0.209, z + 0.027],
            [x + 0.162, y - 0.209, z + 0.027],
        ],
        [
            [x - 0.473, y - 0.113, z + 0.027],
            [x + 0.473, y - 0.113, z + 0.027],
        ],
    ]);

    box(metal, white, x, y - 0.154, z + 0.035, 0.341, 0.118, 0.026);
    panel(letters(n), blue, x, y - 0.152, z + 0.055, 0.181, 0.122);
};
