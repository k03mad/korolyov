import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';

import {tsvetaevoyOfficeFence} from './service-plan.js';

const {PI} = Math;
const clay = 0xed_c4_86;
const edge = 0xc8_99_68;
const iron = 0x5f_4b_39;
const base = 0x90_5e_41;
const wall = {kind: wallStyle.porcelain, tile: wallFinish.painted, color: clay};

const rows = [
    [-12.518, 4.873, 0.918],
    [-6.373, 5.651, 0.769],
    [0.336, 4.413, 0.614],
    [5.829, 4.337, 0.443],
    [12.443, 5.087, 0.922],
];

const oriel = (builder, x, w, z, depth, index) => {
    const {box, metal, matte, pose} = builder;
    const side = w * 0.5;
    const bot = 3.354;
    const top = 7.658;

    buildElevation(builder, {
        ...wall,
        x,
        z: z + depth,
        w,
        base: bot,
        h: top - bot,
        n: 2,
        width: index === 1 ? 2.387 : 1.524,
        height: 1.741,
        seed: 0.764 + index * 0.128,
    });

    for (const s of [-1, 1]) {
        pose(x + s * side, bot, z + depth * 0.5, -s * PI * 0.5, () => {
            buildElevation(builder, {
                ...wall,
                color: edge,
                w: depth,
                base: 0,
                h: top - bot,
                width: 0,
            });
        });
    }

    box(matte, 0x96_6d_47, x, bot + 0.023, z + depth * 0.45, w, 0.081, depth * 1.216);
    box(metal, 0xb2_97_77, x, top + 0.033, z + depth * 0.432, w + 0.072, 0.133, depth * 1.268);
    box(metal, 0xd2_c7_af, x, bot + 1.191, z + depth + 0.067, w - 0.413, 0.046, 0.128);
};

export const buildTsvetaevoyOffices = (builder, building) => {
    const {box, metal, pose, matte, concrete, letters, panel, lamp, light} = builder;

    const {w} = building,
        d = building.l,
        front = d * 0.5;

    const top = 7.619;
    box(concrete, base, 0, -0.116, 0, w, 0.897, d);
    box(matte, iron, 0, top - 0.187, 0, w, 0.358, d);

    for (const s of [-1, 1]) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                ...wall,
                w: d,
                base: 0.197,
                h: 3.353,
                rows: 2,
                n: 6,
                width: 1.436,
                height: 1.639,
                seed: 0.437 + s * 0.185,
            });

            buildElevation(builder, {...wall, w: d, base: 6.873, h: 0.745, width: 0});
            box(metal, edge, 0, top, 0.046, d + 0.144, 0.122, 0.147);
            buildCondenser(builder, 1.602, 3.737, 0.124, 1);
            buildCondenser(builder, -6.715, 3.224, 0.111, -1);
        });
    }

    pose(0, 0, -front, PI, () => {
        buildElevation(builder, {
            ...wall,
            color: 0xdf_be_95,
            w,
            base: 0.193,
            h: 3.398,
            n: 11,
            rows: 2,
            width: 1.789,
            height: 1.693,
        });

        buildElevation(builder, {...wall, w, base: 6.934, h: 0.692, width: 0});
        box(metal, edge, 0, top, 0.019, w + 0.128, 0.132, 0.155);
        box(metal, 0x74_60_56, -6.742, 1.612, 0.041, 3.043, 3.325, 0.104);
    });

    buildElevation(builder, {...wall, w, z: front, base: 0.167, h: top - 0.166, width: 0});

    for (const [i, [x, v, depth]] of rows.entries()) {
        oriel(builder, x, v, front, depth, i);
    }

    box(metal, edge, 0, top, front + 0.036, w + 0.185, 0.137, 0.161);

    for (const [x, width, n, high = 0] of [
        [-13.673, 2.973, 2, 1],
        [-10.475, 3.378, 2],
        [-3.344, 3.866, 3],
        [1.941, 5.418, 3],
        [7.232, 3.972, 2],
        [10.824, 2.866, 2],
        [13.88, 2.787, 2, 1],
    ]) {
        buildElevation(builder, {
            ...wall,
            x,
            w: width,
            z: front + 0.034,
            h: high ? 2.246 : 3.325,
            base: high ? 1.204 : 0.146,
            n,
            width: high ? 1.315 : 1.278,
            height: high ? 0.917 : 1.686,
            seed: 0.171 + x * 0.332,
        });
    }

    box(metal, iron, -7.092, 1.521, front + 0.173, 2.256, 2.796, 0.179);
    box(metal, 0x4e_3d_31, -7.643, 1.518, front + 0.254, 1.013, 2.782, 0.111);
    box(builder.glass, 0x74_60_52, -6.516, 1.667, front + 0.284, 0.924, 1.846, 0.097);
    box(lamp, light(0xff_ed_b5), -7.368, 3.204, front + 0.486, 0.953, 0.079, 0.263);
    panel(letters('ОФИС'), light(0xf7_ec_c9), -7.607, 1.853, front + 0.337, 0.603, 0.192);
    box(concrete, edge, -7.089, 0.041, front + 0.491, 2.814, 0.364, 1.427);
    addAddressPlate(builder, 'МАРИНЫ ЦВЕТАЕВОЙ', '1', -13.674, 3.146, front + 0.083);
    buildConstructionFence(builder, tsvetaevoyOfficeFence, {tint: 0x79_41_39, high: 1.938});

    for (const x of [-7.236, -5.752]) {
        box(metal, iron, x, 1.032, 12.314, 0.118, 2.224, 0.151);
    }

    box(metal, 0x77_3f_39, -6.493, 0.921, 12.299, 1.388, 1.915, 0.104);
    box(metal, 0x34_29_29, -6.171, 0.938, 12.379, 0.37, 0.09, 0.078);
    box(metal, iron, -6.483, 2.114, 12.308, 1.744, 0.078, 0.147);
};
