import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';

import {cellarEntrances, porchDepth} from './corner-plan.js';

const iron = 0x49_37_3a;
const wine = 0x74_27_28;
const trim = 0xec_e7_d7;

export const buildCornerEntrance = (builder, x, y, isInner, isArched) => {
    const {box, metal, matte, plaster, pose} = builder;

    pose(x, y, 0, 0, () => {
        box(
            builder.concrete,
            0x94_87_78,
            0,
            -0.076,
            porchDepth * 0.5 - 0.07,
            1.856,
            0.422,
            porchDepth,
        );

        box(plaster, trim, 0, 1.556, 0.025, 1.723, 2.883, 0.118);
        box(matte, iron, 0, 1.201, 0.103, 1.402, 2.235, 0.066);
        box(metal, wine, 0, 1.208, 0.152, 1.349, 2.148, 0.079);
        box(metal, 0x4c_22_21, -0.258, 1.214, 0.196, 0.025, 2.146, 0.017);
        box(metal, 0x96_7f_6d, -0.176, 1.219, 0.251, 0.04, 0.334, 0.084);
        box(metal, 0x39_2c_28, -0.812, 1.393, 0.152, 0.151, 0.277, 0.073);
        box(metal, iron, 0, 2.537, 0.155, 0.254, 0.142, 0.116);
        box(builder.lamp, 0xff_db_9c, 0, 2.513, 0.222, 0.178, 0.113, 0.077);

        if (!isInner) {
            box(plaster, trim, 0, 3.115, 0.072, 1.921, 0.293, 0.156);
            box(plaster, trim, 0, 3.308, 0.115, 2.078, 0.123, 0.229);
        }

        if (isArched) {
            buildArchedAwning(builder, 0, 2.696, 2.435, 1.515, 0.584, wine);
            return;
        }

        const width = isInner ? 2.206 : 2.069;
        const drop = isInner ? 0.385 : 0.592;
        const depth = isInner ? 1.893 : 1.425;
        const top = isInner ? 3.143 : 3.153;

        box(
            metal,
            isInner ? 0x68_42_3a : 0x81_3e_3b,
            0,
            top - drop * 0.5,
            depth * 0.5,
            width,
            0.089,
            Math.hypot(depth, drop) + 0.149,
            0,
            Math.atan2(drop, depth),
        );

        box(metal, iron, 0, top - drop - 0.042, depth, width + 0.028, 0.08, 0.066);

        builder.level(157);

        for (const s of [-1, 1]) {
            const u = s * (width * 0.5 - 0.108);
            box(metal, iron, u, top - 0.724, 0.096, 0.064, 1.441, 0.067);

            builder.rod(
                metal,
                iron,
                [u, top - 1.383, 0.094],
                [u, top - drop - 0.045, depth - 0.114],
                0.052,
            );
        }

        builder.level();
    });
};

export const buildCellarEntrances = (builder, ground) => {
    const {box, metal, plaster, pose} = builder;

    for (const [x, z, w, d, h] of cellarEntrances) {
        const door = x < 0;
        const color = door ? 0xe7_e2_d9 : 0xe9_d2_c4;
        const flat = w * (door ? 0.512 : 0.438);
        const run = w - flat;
        const fall = h - 0.497;

        pose(x, ground(x), z - 0.07, door ? 0 : Math.PI, () => {
            box(plaster, color, -run * 0.5, h * 0.5 - 0.248, 0, flat, h + 0.276, d);
            box(plaster, color, flat * 0.5, 0.123, 0, run, 0.543, d);

            for (const s of [-1, 1]) {
                const side = s * (d * 0.5 - 0.031);

                builder.skin(
                    plaster,
                    color,
                    [
                        [
                            [-w * 0.5 + flat, 0.372, side],
                            [w * 0.5, 0.372, side],
                        ],
                        [
                            [-w * 0.5 + flat, h - 0.079, side],
                            [w * 0.5, 0.467, side],
                        ],
                    ],
                    true,
                );
            }

            box(metal, 0x89_81_7b, -run * 0.5, h - 0.05, 0, flat + 0.122, 0.172, d + 0.161);

            box(
                metal,
                0x7d_77_72,
                flat * 0.5,
                h - 0.5 * fall - 0.049,
                0,
                Math.hypot(fall, run) + 0.064,
                0.153,
                d + 0.112,
                0,
                0,
                -Math.atan2(fall, run),
            );

            if (door) {
                box(metal, 0x8c_53_41, -w * 0.5 - 0.033, 1.028, 0.013, 0.087, 2.126, 1.032);
                box(metal, 0x87_84_7a, -w * 0.5 - 0.448, h - 0.146, 0, 0.922, 0.206, d + 0.147);
            } else {
                box(metal, 0x59_4a_44, -w * 0.5 - 0.021, 0.899, 0, 0.082, 1.575, 1.292);
            }
        });
    }
};

export const buildGardenTerrace = (builder, y, {x, w, d, stair, hasPosts}) => {
    const {box, concrete, brick} = builder;
    const center = stair - x;
    const grey = 0x82_7c_73;

    builder.pose(x, y, -0.071, 0, () => {
        box(concrete, grey, 0, 0.063, d * 0.5, w, 0.758, d);
        box(concrete, 0xb6_ae_a2, 0, 0.454, d * 0.5, w + 0.089, 0.115, d + 0.106);

        for (let i = 0; i < 3; i++) {
            const h = 0.375 - i * 0.125;

            box(
                concrete,
                grey,
                center,
                h * 0.5 - 0.055,
                d + 0.159 + i * 0.289,
                2.358,
                h + 0.111,
                0.301,
            );
        }

        if (!hasPosts) {
            return;
        }

        for (const s of [-1, 1]) {
            for (const u of [center + s * 1.387, s * (w * 0.5 - 0.193)]) {
                box(brick, 0xab_74_5d, u, 0.748, d - 0.206, 0.455, 0.493, 0.422);
                box(concrete, 0xba_bc_af, u, 1.029, d - 0.206, 0.542, 0.123, 0.521);
            }
        }
    });
};
