import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';

import {bedFront, bike, binScreen, cameraPole, forecourtGates, lobby} from './school-plan.js';

const sides = [-1, 1];
const iron = 0x32_35_3a;
const grey = 0x9b_9b_93;
const light = 0xd7_d5_cb;

const buildGate = (builder, w, main) => {
    const {box, metal, matte, level} = builder;

    for (const dir of sides) {
        const edge = dir * w * 0.5;
        box(metal, iron, edge, 0.938, 0, 0.099, 2.104, 0.121);

        const mid = edge * 0.5,
            span = w * 0.5 - 0.108;

        for (const y of [0.105, 1.694, 1.878]) {
            box(metal, iron, mid, y, 0, span, 0.036, 0.046);
        }

        box(metal, iron, dir * 0.04, 0.997, 0, 0.052, 1.798, 0.052);
        level(206);
        const count = Math.ceil(span / 0.165);

        for (let i = 0; i < count; i++) {
            const x = mid + span * ((i + 0.5) / count - 0.5);
            box(metal, iron, x, 0.983, 0, 0.021, 1.742, 0.027);
        }

        for (const y of [0.325, 1.528]) {
            box(metal, iron, edge - dir * 0.066, y, 0.043, 0.098, 0.073, 0.065);
        }

        level();
    }

    box(metal, iron, 0, 0.945, 0.052, 0.324, 0.056, 0.064);

    if (main) {
        box(matte, 0xe3_e4_db, w * 0.5 - 0.27, 1.574, 0.061, 0.369, 0.22, 0.017);
        box(metal, iron, w * 0.5 - 1.153, 0.997, 0.034, 0.042, 1.766, 0.067);
        box(metal, iron, -0.151, 0.309, 0.026, 0.036, 0.5, 0.048);
    }
};

const buildBorder = (builder, x, z, w, d) => {
    const {box, concrete, ground, level} = builder;
    const count = Math.ceil(Math.max(w, d) / 1.871);
    const along = w > d;

    for (let i = 0; i < count; i++) {
        const at = (i + 0.5) / count - 0.5;

        const u = x + (along ? at * w : 0),
            v = z + (along ? 0 : at * d);

        const y = ground(u, v);

        const depth = along ? d : d / count,
            width = along ? w / count : w;

        box(concrete, grey, u, y + 0.133, v, width, 0.499, depth);
        level(203);

        for (let j = 0; j < 4; j++) {
            box(
                concrete,
                j % 2 ? 0xa9_a6_9c : 0xb4_ae_a3,
                u,
                y + 0.106 + 0.084 * j,
                v,
                width + 0.002,
                0.071,
                depth + 0.039,
            );
        }

        box(concrete, light, u, y + 0.418, v, width + 0.011, 0.082, depth + 0.075);
        level();
    }
};

const buildBeds = builder => {
    const {ground, matte, orb, level} = builder;

    for (const dir of sides) {
        const front = bedFront(dir);
        buildBorder(builder, lobby + dir * 13.691, front, 12.681, 0.431);
        buildBorder(builder, lobby + dir * 7.671, (front + 0.561) * 0.5, 0.442, front - 0.561);
        level(115);

        for (let i = 0; i < 38; i++) {
            const x = lobby + dir * (8.102 + i * 0.31);
            const z = front - 0.491 + Math.sin(i) * 0.081;
            const y = ground(x, z) + 0.318 + 0.082 * Math.cos(i * 0.832);
            orb(matte, i % 4 === 0 ? 0x48_64_2f : 0x51_6a_3c, x, y, z, 0.294, 0.327, 0.319, 5);
            const color = [0xe9_ca_4e, 0xb5_49_3f, 0xeb_d2_cf][Math.floor(i / 9) % 3];

            for (const sign of sides) {
                orb(
                    matte,
                    color,
                    x + sign * 0.081,
                    y + 0.237,
                    z + sign * 0.105,
                    0.103,
                    0.114,
                    0.084,
                    4,
                );
            }
        }

        level();
    }
};

const buildPole = builder => {
    const {box, drum, rod, metal, matte, concrete, level} = builder;
    drum(concrete, grey, 0, 4.418, 0, 0.129, 9.457, 0.091, 9);
    level(174);
    box(matte, iron, 0, 5.641, 0.115, 0.152, 0.397, 0.114);

    for (const y of [5.562, 5.782]) {
        drum(metal, light, 0, y, 0, 0.137, 0.038, 0.137, 8);
    }

    rod(metal, grey, [0, 5.686, 0.123], [0.197, 5.633, 0.261], 0.057);
    box(matte, light, 0.285, 5.686, 0.337, 0.148, 0.148, 0.329, -0.817, 0.038);
    box(matte, iron, 0.402, 5.68, 0.454, 0.108, 0.114, 0.026, -0.817);
    level();
};

export const buildSchoolyard = builder => {
    const {pose, box, metal, concrete, ground, level} = builder;

    for (const [i, [x, z, a, w]] of forecourtGates.entries()) {
        pose(x, ground(x, z), z, a, () => buildGate(builder, w, i === 1));
    }

    pose(cameraPole[0], ground(...cameraPole), cameraPole[1], 0, () => buildPole(builder));
    buildBeds(builder);
    const [x, z] = binScreen;

    pose(x, ground(x, z), z, 0.103, () => {
        box(concrete, 0xb5_c4_c6, 0, 0.708, 0, 2.466, 1.823, 1.953);
        box(metal, 0x53_87_83, 0, 1.679, 0, 2.729, 0.194, 2.158, 0, -0.111);
    });

    level(126);

    pose(
        bike[0],
        ground(...bike),
        bike[1],
        -1.525,
        () => buildBicycle(builder, metal, 0xa7_aa_a9, false),
        0.943,
        0,
        0.094,
    );

    level();
};
