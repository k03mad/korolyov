import {
    buildShopShell,
    buildCladdingSheets,
} from '../../../../../city/architecture/shopfronts/fittings.js';

import {serviceBench, yardStore} from './house-8a-plan.js';

const {PI} = Math;
const iron = 0x44_40_3c;
const grey = 0x78_72_6a;
const umber = 0x72_43_30;
const walnut = 0x86_5b_40;

const table = builder => {
    const {box, metal} = builder;

    for (const dir of [-1, 1]) {
        for (const depth of [-0.35, 0.35]) {
            box(metal, iron, dir * 1.024, 0.375, depth, 0.065, 0.767, 0.066);
        }

        box(metal, grey, dir * 1.024, 0.682, 0, 0.079, 0.102, 1.044);
        box(metal, iron, dir * 1.026, 0.218, -0.848, 0.071, 0.452, 0.057);
    }

    for (let i = -2; i <= 2; i++) {
        box(builder.matte, 0x99_7c_58, 0, 0.783, 0.203 * i, 2.658, 0.091, 0.198);
    }

    box(builder.matte, walnut, 0, 0.425, -0.836, 2.573, 0.085, 0.348);
    box(metal, grey, 0, 0.273, -0.353, 2.127, 0.075, 0.061);
};

const border = (builder, x, z, u, v) => {
    const start = builder.ground(x, z);
    const end = builder.ground(u, v);

    builder.rod(
        builder.concrete,
        0xa9_9e_8d,
        [x, start + 0.035, z],
        [u, end + 0.035, v],
        0.132,
        0.168,
    );
};

export const buildServiceYard = builder => {
    const {x, z, a} = serviceBench;
    builder.pose(x, builder.ground(x, z), z, a, () => table(builder));

    const y = builder.ground(2.973, 13.512);

    builder.pose(2.973, y, 13.512, 0, () => {
        builder.drum(builder.metal, 0x67_60_55, 0, 2.613, 0, 0.086, 5.566);
        builder.drum(builder.metal, iron, 0, 0.718, 0, 0.118, 1.514);
        builder.rod(builder.metal, iron, [0, 5.33, 0], [-0.673, 5.589, -0.089], 0.061);
        builder.box(builder.metal, grey, -0.716, 5.588, -0.098, 0.489, 0.129, 0.222);

        builder.box(
            builder.lamp,
            builder.light(0xff_eb_cd),
            -0.759,
            5.515,
            -0.098,
            0.382,
            0.045,
            0.181,
        );
    });

    for (const p of [
        [-23.53, 6.097, -15.473, 6.011],
        [-15.473, 6.011, -15.538, 1.132],
        [-15.473, 6.011, -15.258, 12.167],
        [-15.258, 12.167, -9.736, 12.113],
        [-19.698, -4.897, -19.646, -1.84],
        [-24.632, -2.841, -24.647, -7.782],
        [-14.728, 8.491, -10.492, 8.452],
        [-10.492, 8.452, -10.461, 1.015],
    ]) {
        border(builder, ...p);
    }
};

const electricalDoor = (builder, x, y, w) => {
    const {box, metal} = builder;
    box(metal, iron, x, y + 1.201, 0.094, w + 0.107, 2.394, 0.087);
    box(metal, 0x61_3e_2c, x, y + 1.196, 0.139, w, 2.317, 0.067);
    builder.level(105);
    box(metal, grey, x + w * 0.35, y + 1.071, 0.201, 0.066, 0.136, 0.049);
    box(metal, 0xe6_da_b2, x, y + 1.617, 0.182, 0.129, 0.175, 0.027);

    for (const v of [0.291, 1.879]) {
        box(metal, grey, x - w * 0.479, y + v, 0.186, 0.092, 0.146, 0.069);
    }

    builder.level();
};

export const buildBrickWorkshop = (builder, building) => {
    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            const {box, metal} = builder;
            const h = building.height - y;

            box(
                builder.brick,
                i === 4 ? 0xbb_b2_a2 : 0x9b_53_3d,
                0,
                y + h * 0.5 - 0.135,
                0.028,
                w + 0.036,
                h + 0.204,
                0.092,
            );

            box(metal, grey, 0, building.height + 0.077, 0.127, w + 0.207, 0.119, 0.331);

            if (i === 0) {
                electricalDoor(builder, 1.758, y, 1.014);
                box(metal, 0x42_5b_51, 1.658, building.height - 0.142, 0.514, 4.117, 0.181, 1.041);

                for (const x of [2.508, 2.904]) {
                    builder.pose(x, y + 1.545, 0.112, 0, () => {
                        box(metal, 0xf2_c8_42, 0, 0, 0, 0.171, 0.171, 0.033, 0, 0, PI * 0.25);

                        builder.rod(
                            metal,
                            iron,
                            [0.032, 0.068, 0.028],
                            [-0.026, -0.058, 0.028],
                            0.021,
                        );
                    });
                }
            }

            if (i === 4) {
                electricalDoor(builder, 1.075, y, 0.971);
            }

            if (i === 5) {
                electricalDoor(builder, -1.194, y, 1.242);
            }
        },
        umber,
        iron,
    );
};

export const buildYardStore = builder => {
    const {box, metal, pose} = builder;
    const {w, l, top} = yardStore;
    box(builder.concrete, grey, 0, -0.213, 0, w + 0.124, 0.639, l + 0.133);
    box(metal, umber, 0, top * 0.48, 0, w, top - 0.058, l);
    box(metal, grey, 0, top + 0.075, 0, w + 0.731, 0.136, l + 0.664, 0, 0.021);

    for (let i = 0; i < 4; i++) {
        const side = i % 2 === 1,
            span = side ? l : w;

        pose(0, 0, 0, i * PI * 0.5, () => {
            const front = (side ? w : l) * 0.5;

            buildCladdingSheets(
                builder,
                umber,
                0,
                front + 0.063,
                span,
                0.096,
                top - 0.14,
                0.173,
                3,
                iron,
            );

            box(metal, iron, 0, top - 0.05, front + 0.211, span + 0.519, 0.102, 0.136);

            if (i === 0 || i === 3) {
                builder.level(108);

                for (const sign of [-1, 1]) {
                    box(metal, iron, sign * 1.756, 1.352, front + 0.092, 0.056, 2.545, 0.074);
                    box(metal, grey, sign * 0.091, 1.233, front + 0.141, 0.065, 0.164, 0.063);

                    builder.rod(
                        metal,
                        iron,
                        [sign * 1.641, 2.156, front + 0.082],
                        [sign * 1.641, top - 0.025, front + 0.342],
                        0.041,
                    );

                    for (let j = 0; j < 4; j++) {
                        box(
                            metal,
                            j % 2 ? 0xc2_af_8c : 0xdb_d8_bd,
                            sign * (0.39 + j * 0.337),
                            1.654 + 0.346 * Math.sin(3.964 * j + sign),
                            front + 0.109,
                            0.157,
                            0.223,
                            0.022,
                        );
                    }
                }

                box(metal, iron, 0, 1.368, front + 0.098, 0.054, 2.537, 0.066);
                builder.level();
            }
        });
    }
};
