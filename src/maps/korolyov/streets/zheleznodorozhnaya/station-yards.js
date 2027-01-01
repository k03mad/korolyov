import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';

import {
    binShelter,
    gateHalfWidth,
    shopFences,
    timberFence,
    tyreStacks,
    warehouseFence,
} from './station-houses-plan.js';

const {PI} = Math;
const iron = 0x40_46_43;
const steel = 0x7d_83_83;
const green = 0x25_53_45;
const concrete = 0xc4_c1_b6;
const ash = 0x8c_8a_80;
const sides = [-1, 1];

// локальная ось x следует изгибу ограды
const fenceSections = (builder, points, span, render) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const len = Math.hypot(u - x, v - z);
        const count = Math.ceil(len / span);

        for (let j = 0; j < count; j++) {
            const t = (j + 0.5) / count;

            const a = x + t * (u - x),
                b = z + t * (v - z);

            builder.pose(a, builder.ground(a, b), b, Math.atan2(v - z, u - x), () =>
                render(builder, len / count, j),
            );
        }
    }
};

const slab = (builder, width, index) => {
    const {box, pose, concrete: cement, level} = builder;
    const finish = index % 2 ? 0xb7_b6_ac : concrete;
    box(cement, finish, 0, 1.022, 0, width + 0.042, 2.218, 0.146);
    box(cement, ash, 0, 0.172, 0.028, width, 0.249, 0.23);
    box(cement, 0x9f_9c_91, 0, 2.109, 0.011, width + 0.031, 0.111, 0.24);

    for (const s of sides) {
        box(cement, concrete, s * (width * 0.5 - 0.053), 1.044, 0, 0.117, 2.209, 0.226);
    }

    level(162);
    const count = Math.round(width / 0.497);
    const step = (width - 0.217) / count;

    // ряды рельефных ромбов отлиты на дорожной стороне плит
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < count; j++) {
            const mid = step * (j + 0.5 - count * 0.5);

            pose(
                mid,
                0.638 + i * 0.522,
                0.134,
                0,
                () =>
                    builder.drum(cement, finish, 0, 0, 0, step * 0.677, 0.139, 0.043, 4, PI * 0.25),
                1,
                PI * 0.5,
            );
        }
    }

    level();
};

export const buildStationYardGate = builder => {
    const {box, metal, pose, ground, level} = builder;

    for (const fence of shopFences) {
        buildConstructionFence(builder, fence, {tint: 0xd9_d9_cf, high: 1.877});
    }

    fenceSections(builder, warehouseFence, 4.059, slab);

    pose(0, ground(0, 0), 0, 0, () => {
        for (const s of sides) {
            const x = s * gateHalfWidth * 0.5;
            box(metal, green, s * gateHalfWidth, 0.827, 0, 0.129, 2.031, 0.126);
            box(metal, iron, s * gateHalfWidth, 1.862, 0, 0.162, 0.065, 0.141);

            for (const y of [0.169, 0.405, 1.482, 1.733]) {
                box(metal, green, x, y, 0, gateHalfWidth - 0.084, 0.063, 0.071);
            }

            for (const u of [0.047, gateHalfWidth - 0.105]) {
                box(metal, green, s * u, 0.952, 0, 0.059, 1.626, 0.059);
            }

            for (let i = 1; i <= 16; i++) {
                box(metal, green, s * (i * 0.172 + 0.058), 0.949, 0.001, 0.027, 1.53, 0.031);
            }

            level(133);

            for (const y of [0.323, 1.641]) {
                box(metal, iron, s * (gateHalfWidth - 0.068), y, 0.055, 0.162, 0.123, 0.052);
            }

            box(metal, iron, 0.112 * s, 0.891, 0.003, 0.198, 0.238, 0.095);
            box(metal, steel, 0.046 * s, 0.889, 0.078, 0.073, 0.163, 0.036);
            level();
        }
    });
};

const boards = (builder, width) => {
    const {box, matte} = builder;

    for (const y of [0.246, 1.166]) {
        box(matte, 0x55_46_39, 0, y, 0, width + 0.014, 0.102, 0.127);
    }

    const n = Math.ceil(width / 0.179);

    for (let i = 0; i < n; i++) {
        const x = width * ((i + 0.5) / n - 0.5);
        const h = 1.647 + 0.073 * Math.sin(x * 5.013);

        box(
            matte,
            [0x76_69_59, 0x64_55_47, 0x6a_5d_4d, 0x70_61_52][i % 4],
            x,
            h * 0.5 - 0.116,
            0.076,
            width / n - 0.007,
            h,
            0.069,
            0,
            0,
            0.018 * Math.sin(i),
        );
    }
};

const buildTyres = builder => {
    const {drum, matte} = builder;

    for (const [x, z, n] of tyreStacks) {
        const y = builder.ground(x, z);

        for (let i = 0; i < n; i++) {
            const a = x + Math.sin(i * x) * 0.027;
            const b = z + Math.cos(i * z) * 0.031;
            const h = y + i * 0.221;
            const rubber = i % 3 ? 0x32_32_30 : 0x3c_3c_3b;
            drum(matte, rubber, a, h + 0.112, b, 0.337, 0.206, 0.344, 14);
            builder.level(113);
            drum(matte, iron, a, h + 0.114, b, 0.346, 0.024, 0.346, 14);
            drum(matte, rubber, a, h + 0.211, b, 0.341, 0.025, 0.298, 14);
            builder.level();
        }

        drum(matte, 0x17_19_18, x, y + n * 0.221 + 0.005, z, 0.201, 0.015, 0.201, 14);
    }
};

const buildWasteBin = (builder, x, blue) => {
    const {box, metal, matte} = builder;
    const paint = blue ? 0x32_51_7c : 0x50_54_59;
    box(matte, paint, x, 0.641, -0.081, 1.011, 0.928, 1.06);
    box(matte, iron, x, 1.096, -0.081, 1.092, 0.071, 1.102);
    box(matte, 0x24_28_26, x, 1.135, -0.081, 0.964, 0.014, 0.986);

    if (blue) {
        box(metal, paint, x, 1.218, -0.111, 1.113, 0.073, 1.199, 0, -0.149);
    }

    builder.level(117);

    for (const s of sides) {
        for (const v of sides) {
            box(metal, steel, x + s * 0.409, 0.137, v * 0.416 - 0.072, 0.066, 0.132, 0.061);

            builder.orb(
                matte,
                iron,
                x + s * 0.409,
                0.068,
                v * 0.416 - 0.073,
                0.058,
                0.081,
                0.082,
                6,
            );
        }

        box(metal, paint, x + s * 0.316, 1.097, -0.638, 0.138, 0.059, 0.074);
        box(metal, paint, x + s * 0.439, 0.566, -0.629, 0.061, 0.812, 0.062);
    }

    builder.level();
};

const buildSkip = builder => {
    const {box, metal} = builder;
    const greenSteel = 0x35_68_53;
    const rust = 0x8e_4d_41;
    box(metal, greenSteel, 0, 0.104, 0.284, 2.127, 0.187, 2.158);
    box(metal, greenSteel, 0, 0.713, 1.336, 2.111, 1.176, 0.111);
    box(metal, rust, 0, 0.218, 0.221, 1.992, 0.067, 2.117);
    box(metal, rust, 0, 0.696, 1.257, 1.98, 1.167, 0.052);

    for (const s of sides) {
        const x = s * 1.034;

        const wall = (offset, paint) => {
            const u = x + offset * s;

            builder.skin(
                metal,
                paint,
                [
                    [
                        [u, 0.154, -0.842],
                        [u, 0.154, 1.36],
                    ],
                    [
                        [u, 0.787, -1.691],
                        [u, 0.787, 1.36],
                    ],
                    [
                        [u, 1.283, -0.966],
                        [u, 1.283, 1.36],
                    ],
                ],
                true,
            );
        };

        wall(0, greenSteel);
        wall(-0.041, rust);

        builder.line(
            metal,
            greenSteel,
            [
                [x, 0.126, -0.791],
                [x, 0.799, -1.701],
                [x, 1.297, -0.956],
                [x, 1.297, 1.337],
            ],
            0.069,
            0.074,
        );

        box(metal, greenSteel, x, 0.483, 0.232, 0.078, 0.764, 0.106);
    }

    box(metal, rust, 0, 0.468, -1.244, 2.099, 0.088, 1.107, 0, 0.66);
    box(metal, greenSteel, 0, 0.795, -1.665, 2.124, 0.083, 0.086);
    builder.level(104);

    for (const [x, z, c, a] of [
        [-0.347, 0.51, 0xb0_82_51, 0.11],
        [0.414, -0.024, 0x85_63_41, -0.09],
        [0.473, 0.804, 0xba_9b_72, 0.295],
        [-0.627, -0.127, 0x9a_7b_58, -0.16],
    ]) {
        box(builder.matte, c, x, 0.505, z, 0.713, 0.522, 0.617, a, 0.162);
    }

    builder.level();
};

const buildRefuseShelter = builder => {
    const {box, metal, pose} = builder;
    const colour = 0x38_70_54;
    box(metal, colour, 0, 0.856, 0.908, 5.208, 1.711, 0.068);

    for (const s of sides) {
        const x = s * 2.568;

        for (const v of sides) {
            box(metal, colour, x, 1.176, v * 0.907, 0.066, 2.415, 0.064);
        }

        box(metal, colour, x, 0.858, 0, 0.062, 1.696, 1.845);
        box(metal, green, x, 2.096, 0, 0.067, 0.058, 1.896);
    }

    box(metal, green, 0, 2.119, -0.919, 5.181, 0.065, 0.065);
    box(metal, steel, 0, 2.364, 0, 5.494, 0.069, 2.193, 0, 0.09);
    builder.level(169);

    for (let i = 0; i < 34; i++) {
        box(metal, steel, (i - 16.5) * 0.161, 2.409, 0, 0.06, 0.037, 2.213, 0, 0.09);
    }

    builder.level();

    for (let i = 0; i < 4; i++) {
        buildWasteBin(builder, (i - 1.5) * 1.227, i === 3);
    }

    pose(-3.913, 0, -0.179, 0, () => buildSkip(builder));
};

export const buildRailway4Yard = builder => {
    const [x, z, a] = binShelter;
    builder.pose(x, builder.ground(x, z), z, a, () => buildRefuseShelter(builder));
    fenceSections(builder, timberFence, 2.597, boards);
    buildTyres(builder);
};
