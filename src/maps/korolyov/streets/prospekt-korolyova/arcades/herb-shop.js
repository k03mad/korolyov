import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

import {herbShopCorner, herbShopWalls} from './herb-shop-plan.js';

const blue = 0x18_70_a3;
const orange = 0xd6_92_60;
const sand = 0xc6_b4_9b;
const zinc = 0x94_84_74;

const buildShutter = (builder, w, base, top) => {
    const {box, metal} = builder;
    box(metal, sand, 0, (base + top) * 0.5, 0.108, w, top - base, 0.119);
    box(metal, zinc, 0, top + 0.079, 0.174, w + 0.154, 0.194, 0.245);

    for (const s of [-1, 1]) {
        box(metal, zinc, s * w * 0.5, (base + top) * 0.5, 0.152, 0.064, top - base, 0.11);
    }

    builder.level(158);
    const n = Math.ceil((top - base) / 0.083);

    for (let i = 1; i < n; i++) {
        box(metal, 0xb2_a5_8d, 0, base + ((top - base) * i) / n, 0.168, w, 0.016, 0.02);
    }

    builder.level();
};

const buildFront = (builder, w, isDoor = false) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        w,
        base: -0.591,
        h: 3.844,
        n: 4,
        z: 0.015,
        color: orange,
        tile: wallFinish.tile,
        width: 0,
    });

    box(metal, blue, 0, 0.108, 0.073, w, 0.427, 0.088);
    box(metal, 0x94_87_7c, 0, 3.292, 0.087, w + 0.06, 0.117, 0.274);
    box(builder.plaster, 0xe2_cc_aa, 0, 1.115, 0.067, w, 0.148, 0.086);

    if (isDoor) {
        buildShutter(builder, 1.058, 0.216, 2.38);
        box(metal, blue, 0, 2.913, 0.149, w + 0.052, 0.179, 0.214);

        for (const s of [-1, 1]) {
            box(metal, blue, s * (w * 0.5 - 0.132), 1.551, 0.108, 0.157, 2.837, 0.137);
        }
    }
};

export const buildHerbShop = (builder, sign) => {
    const {box, matte, metal, pose} = builder;

    for (const [x, z, u, v, h] of herbShopWalls) {
        box(matte, orange, (x + u) * 0.5, (h - 0.51) * 0.5, (z + v) * 0.5, u - x, h + 0.51, v - z);
    }

    const {x, z, a, w, d, h} = herbShopCorner;

    pose(x, 0, z, a, () => {
        box(matte, orange, 0, (h - 0.51) * 0.5, -d * 0.5, w, h + 0.51, d);
        buildFront(builder, w, true);
    });

    pose(-41.343, 0, -14.989, Math.PI, () => {
        buildFront(builder, 4.551);
        buildShutter(builder, 2.918, 0.314, 2.621);
        sign(1, 0, 3.014, 0.142, 3.115, 0.342);

        for (const s of [-1, 1]) {
            builder.orb(
                metal,
                s < 0 ? 0x2d_76_47 : 0xf2_ee_e3,
                -2.059,
                3.024,
                0.213 + 0.051 * s,
                0.249,
                0.253,
                0.083,
                12,
            );
        }

        box(matte, 0x34_75_4c, -2.059, 3.007, 0.349, 0.036, 0.161, 0.026);

        for (const s of [-1, 1]) {
            box(
                matte,
                0x34_75_4c,
                -2.059 + s * 0.049,
                3.047,
                0.339,
                0.115,
                0.063,
                0.029,
                0,
                0,
                s * 0.369,
            );
        }
    });

    pose(-45.118, 0, -9.149, Math.PI * 0.5, () => {
        buildFront(builder, 8.68);
        pose(-2.307, 0, 0, 0, () => buildShutter(builder, 2.752, 0.314, 2.602));
        sign(1, -2.307, 3.014, 0.142, 2.914, 0.332);
    });

    box(matte, 0x9e_43_32, -43.636, 4.783, -9.74, 9.096, 1.412, 9.96);
    box(metal, 0x79_59_4b, -43.636, 5.487, -9.74, 9.194, 0.151, 10.134);
    box(builder.plaster, 0xe9_de_d2, -43.636, 4.081, -9.74, 9.136, 0.16, 9.956);
    box(matte, 0x5d_55_50, -42.633, 3.714, -8.332, 5.521, 0.868, 7.035);

    for (const v of [-6.19, -9.491, -12.809]) {
        box(builder.lamp, builder.light(0xff_e6_c6), -46.601, 3.989, v, 0.811, 0.054, 0.224);
    }
};
