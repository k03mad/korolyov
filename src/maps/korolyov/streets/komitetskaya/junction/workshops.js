import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../../city/architecture/garage-doors.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {garagePosts, roofEdge} from './precinct-plan.js';

const cream = 0xc6_be_b0;
const rust = 0x77_59_49;
const iron = 0x4c_49_45;
const blue = 0x2d_67_8d;
const tin = 0x85_97_a8;
const sides = [-1, 1];

const buildTransoms = builder => {
    const {box, metal, matte, level} = builder;

    for (let j = 0; j < 3; j++) {
        const x = -4.61 + j * 3.956;
        box(metal, rust, x, 2.517, 0.123, 3.263, 1.296, 0.115);
        box(matte, 0x42_3e_3a, x, 2.517, 0.211, 3.098, 1.113, 0.069);
        level(138);

        for (let i = 0; i < 5; i++) {
            box(metal, 0x65_56_4b, x + (i - 2) * 0.521, 2.517, 0.248, 0.041, 1.116, 0.038);
        }

        box(metal, rust, x, 2.515, 0.251, 3.122, 0.046, 0.039);
        level();
    }
};

export const buildWorkshops = (builder, b) => {
    const {box, metal, level} = builder;

    tracedWalls(
        builder,
        b,
        b.height,
        cream,
        (i, w, base) => {
            const end = i === 0;
            const painted = i === 11 || i === 13;
            const finish = painted ? wallFinish.flaking : wallFinish.silicate;
            const wall = painted ? 0xa9_a2_9a : cream;

            buildElevation(builder, {
                w,
                z: 0.042,
                base: base - 0.244,
                h: b.height - base + 0.21,
                width: 0,
                tile: end ? wallFinish.brick : finish,
                color: end ? 0x9e_56_42 : wall,
                seed: i * 0.143,
            });

            box(metal, iron, 0, b.height - 0.036, 0.05, w + 0.143, 0.139, 0.207);

            if (i === 13) {
                buildTransoms(builder);
            }

            if (i === 6) {
                box(builder.matte, cream, 7.955, b.height + 0.172, -0.162, 3.674, 0.514, 0.492);
                box(metal, iron, 7.966, b.height + 0.459, 0.111, 3.907, 0.119, 0.982, 0, 0.129);
                level(216);

                for (let k = 0; k < 6; k++) {
                    box(
                        metal,
                        rust,
                        6.311 + k * 0.641,
                        b.height + 0.33,
                        0.211,
                        0.077,
                        0.156,
                        0.651,
                        0,
                        0.134,
                    );
                }

                level();
            }
        },
        0x67_68_63,
    );
};

// край навеса служит общей осью стоек и проёмов в мастерской
export const buildGarageCanopy = builder => {
    const {box, metal, level, ground, pose} = builder;
    const y = ground(0, roofEdge) + 2.934;

    for (const [i, x] of garagePosts.entries()) {
        const baseline = ground(x, roofEdge) - 0.048;
        box(metal, 0x56_84_a1, x, (y + baseline) * 0.5, roofEdge, 0.106, y - baseline, 0.106);
        box(metal, iron, x, y + 0.151, 2.407, 0.091, 0.114, 4.84, 0, 0.074);
        const u = (x + (garagePosts[i + 1] ?? 9.774)) * 0.5;

        pose(u, ground(u, 0.087), 0.019, 0, () => {
            buildGarageDoors(
                builder,
                i === 5 ? 3.161 : 2.673,
                i === 5 ? 3.117 : 2.654,
                i % 2 ? 0x37_6f_97 : blue,
                i,
                false,
            );
        });
    }

    box(metal, iron, -1.839, y, roofEdge, 16.029, 0.117, 0.127);
    box(metal, tin, -1.839, y + 0.262, 2.499, 16.107, 0.091, 5.096, 0, 0.074);
    level(201);

    for (let i = 0; i < 77; i++) {
        box(metal, 0x74_85_91, -9.821 + i * 0.21, y + 0.317, 2.499, 0.044, 0.043, 5.087, 0, 0.074);
    }

    for (const dir of sides) {
        box(metal, iron, -1.839 + dir * 7.99, y + 0.197, 2.491, 0.067, 0.088, 5.075, 0, 0.074);
    }

    level();
};
