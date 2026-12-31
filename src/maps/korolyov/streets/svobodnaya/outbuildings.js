import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {buildRoundLight, buildVerandaPanes} from './museum-details.js';
import {cellar, streetCabin, woodshed} from './museum-plan.js';

const pine = 0x2d_66_4a;
const umber = 0x67_44_37;
const rust = 0x8c_48_37;
const corrugated = 0x83_88_84;

const buildHut = (builder, w, l) => {
    const {box, matte, level, pose} = builder;
    const z = l / 2;
    box(matte, umber, 0, 1.094, 0, w, 3.319, l);
    gabled(builder, 0, 2.731, z, w, l, 1.799, pine, corrugated, pine, 0.359);

    for (const s of [-1, 1]) {
        pose((s * w) / 2, 0, 0, (-s * Math.PI) / 2, () => {
            level(161);

            for (let j = 1; j < 17; j++) {
                box(matte, 0x4a_2d_26, 0, 0.017 + j * 0.154, 0.007, l, 0.018, 0.017);
            }

            for (let j = -2; j <= 2; j++) {
                box(matte, 0x58_38_2d, j * 2.489, 2.336, 0.041, 0.088, 0.801, 0.071);
            }

            level();

            if (s > 0) {
                for (const u of [-2.821, 0, 2.821]) {
                    buildVerandaPanes(builder, u, 0.033, 1.217, 1.156, 2.272, 2);
                }
            }
        });

        box(matte, pine, 0, 2.693, s * z, w + 0.351, 0.146, 0.223);
    }

    buildRoundLight(builder, 0, 3.244, z + 0.041, 0.476, 0.463, 0.069, 3);
    box(matte, 0xe6_dc_c7, 0.894, 1.335, z + 0.047, 1.076, 2.495, 0.101);
    box(matte, 0x4b_31_2b, 0.894, 1.297, z + 0.113, 0.899, 2.332, 0.057);
    buildVerandaPanes(builder, 0.894, z + 0.145, 0.707, 1.492, 2.328, 2);
    buildVerandaPanes(builder, -1.067, z + 0.053, 1.107, 1.179, 2.346, 2);
    box(matte, 0x69_55_42, 0.894, 0.064, z + 0.292, 1.181, 0.251, 0.598);
};

const buildCellar = (builder, w, l) => {
    const {box, matte, pose} = builder;
    const z = l / 2;
    box(matte, 0xd7_c5_a5, 0, 0.693, 0, w, 2.793, l);
    gabled(builder, 0, 2.086, z, w, l, 1.141, rust, 0x84_83_78, 0x62_3b_2e);
    box(matte, 0x5d_31_26, 0, 1.06, z, w + 0.069, 2.116, 0.12);

    for (const s of [-1, 1]) {
        box(matte, rust, s * 0.968, 1.018, z + 0.077, 1.912, 1.983, 0.087);
        box(matte, 0x3c_2e_24, s * 0.124, 0.924, z + 0.145, 0.041, 0.18, 0.063);
    }

    box(matte, 0x35_38_36, 0, 2.416, z + 0.028, 0.473, 0.527, 0.061);

    pose(-w / 2, 0, 0, Math.PI / 2, () => {
        for (const x of [-1.663, 0.449, 2.562]) {
            box(matte, pine, x, 1.209, 0.015, 1.277, 1.176, 0.101);
            buildVerandaPanes(builder, x, 0.068, 1.036, 0.724, 1.673, 2, 1);
        }
    });
};

const buildWoodshed = (builder, w, l) => {
    const {box, matte} = builder;
    box(matte, 0x76_48_39, 0, 0.931, 0, w, 3.118, l);
    gabled(builder, 0, 2.467, l / 2, w, l, 0.891, umber, 0xb7_94_50, 0x61_3e_2f);
    box(matte, 0x51_30_21, 0, 0.982, l / 2, 2.34, 2.137, 0.146);

    for (const s of [-1, 1]) {
        box(matte, 0x68_42_2d, s * 0.611, 0.982, l / 2 + 0.078, 1.073, 2.068, 0.087);
    }
};

export const buildOutbuildings = builder => {
    for (const [[x, z, a, w, l], build] of [
        [streetCabin, buildHut],
        [cellar, buildCellar],
        [woodshed, buildWoodshed],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () => build(builder, w, l));
    }
};
