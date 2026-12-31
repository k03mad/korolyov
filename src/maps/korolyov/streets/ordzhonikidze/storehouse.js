import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';

const tin = 0x9b_a2_a1;
const iron = 0x53_59_60;
const cream = 0xdf_de_d1;

export const buildStorehouse = (builder, {w, l, height}) => {
    const {box, metal, matte} = builder;
    const rise = 2.446;
    const eave = height - rise;
    const run = w * 0.5;
    const width = l * 0.5;

    const section = Array.from({length: 25}, (_, i) => {
        const t = (i - 12) / 12;
        return [eave + rise * (1 - t * t), t * (width + 0.192)];
    });

    box(matte, cream, 0, (eave - 0.779) * 0.5, 0, w, eave + 0.779, l);
    box(builder.concrete, iron, 0, 0.055, 0, w + 0.084, 1.22, l + 0.11);

    builder.skin(
        metal,
        tin,
        section.map(([y, z]) => [
            [-run - 0.135, y, z],
            [run + 0.135, y, z],
        ]),
    );

    for (const s of [-1, 1]) {
        const edge = s * run;
        const ring = section.map(([y, z]) => [edge + 0.073 * s, y, z]);
        builder.skin(metal, cream, [ring.map(([x, , z]) => [x, eave - 0.064, z]), ring]);
        builder.line(metal, iron, ring, 0.133);

        builder.pose(edge, 0, 0, (-s * Math.PI) / 2, () => {
            buildCladding(builder, 0, 0.047, l, 0.51, eave, cream, 1.184, 2.067, tin);
            buildShutter(builder, 0, 0.192, 3.546, 0.042, 3.733, iron, true);
            box(metal, tin, 0, 3.902, 0.454, 4.217, 0.118, 1.086, 0, 0.096);
        });

        box(metal, iron, 0, eave, s * (width + 0.184), w + 0.383, 0.192, 0.152);
    }

    builder.level(207);

    for (let i = 1; i < 21; i++) {
        const x = run * (i / 10.5 - 1);

        builder.line(
            metal,
            0x83_8a_8c,
            section.map(([y, z]) => [x, y + 0.013, z]),
            0.04,
        );
    }

    builder.level();
};

export const buildTyreWorkshop = builder => {
    const {box, metal, matte} = builder;
    box(matte, tin, 0, 3.012, -2.682, 8.35, 6.787, 5.396);
    buildCladding(builder, 0, 0.036, 8.378, -0.249, 6.462, 0x89_8d_90, 2.095, 0.185, 0x70_76_77);
    box(metal, 0xca_c9_c6, 0, 6.51, -2.691, 8.577, 0.163, 5.623);
    box(metal, 0x39_39_38, 1.485, 1.521, 0.128, 3.657, 3.117, 0.212);
    buildShutter(builder, 1.485, 0.243, 3.438, 0.019, 2.984, 0x54_48_41, true);
    buildShopBay(builder, -2.379, 0.189, 1.035, 0.126, 2.213, {id: 5, door: 0, n: 1, frame: cream});

    for (const [x, w, y] of [
        [-3.52, 1.036, 1.137],
        [-0.926, 0.889, 1.341],
        [3.77, 0.676, 1.341],
    ]) {
        buildShopBay(builder, x, 0.174, w, y, 3.219 - y, {id: 5, n: 2, frame: cream});
    }

    box(metal, 0xae_30_21, -1.554, 1.688, 0.209, 0.38, 0.579, 0.146);
    box(metal, iron, -0.583, 3.996, 0.294, 0.359, 0.363, 0.38);

    box(
        builder.lamp,
        builder.light(0xff_f1_ca),
        -0.583,
        3.916,
        0.486,
        0.274,
        0.199,
        0.041,
        0,
        -0.454,
    );

    for (const s of [-1, 1]) {
        box(metal, iron, s * 4.116, 3.116, 0.196, 0.109, 6.737, 0.141);
    }

    builder.level(171);

    for (let i = 0; i < 4; i++) {
        const y = 0.121 + i * 0.244;
        builder.drum(matte, 0x29_2a_2d, 3.833, y, 0.989, 0.386, 0.236, 0.373, 14);
        builder.drum(matte, 0x17_17_18, 3.833, y + 0.097, 0.989, 0.222, 0.062, 0.221, 14);
    }

    builder.level();
};
