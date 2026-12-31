import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildPairedSwings, buildSeesaw} from '../../../../../city/furniture/slide-tower.js';
import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {buildPreschoolPlayShelter} from '../preschool-yard.js';

import {shelters, sandpits, playFrames} from './grounds.js';

const cream = 0xec_e8_d7;
const steel = 0x5c_64_63;
const green = 0x24_79_5c;
const sides = [-1, 1];

export const buildStorage = (builder, b) => {
    const {box, metal} = builder;
    const wall = 0xb3_a2_85;

    tracedWalls(
        builder,
        b,
        2.339,
        wall,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                base: -0.156,
                h: 2.51,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: wall,
            });

            if (i === 0) {
                for (const x of [-6.145, -1.613, 2.194, 6.897]) {
                    box(metal, 0x55_59_54, x, y + 1.018, 0.118, 2.012, 2.133, 0.074);
                    box(metal, 0x35_38_37, x, y + 1.021, 0.16, 0.024, 2.138, 0.041);
                    box(metal, 0xa9_98_74, x + 0.12, y + 0.894, 0.237, 0.133, 0.083, 0.143);
                }
            }
        },
        steel,
    );

    buildGabledRoof(builder, b.w + 0.421, b.l + 0.43, 2.348, 2.724, 0x62_5a_53, steel);
};

const buildFlowerBowl = builder => {
    const {concrete, matte, drum, orb} = builder;
    drum(concrete, 0xa5_a4_93, 0, 0.099, 0, 0.16, 0.199, 0.251, 10);
    drum(concrete, 0xcd_cb_b8, 0, 0.349, 0, 0.514, 0.331, 0.152, 12);
    drum(matte, 0x60_53_40, 0, 0.509, 0, 0.456, 0.041, 0.442, 12);

    for (let i = 0; i < 8; i++) {
        const x = 0.246 * Math.cos(i * 0.785),
            z = 0.246 * Math.sin(i * 0.785);

        orb(matte, 0x66_83_3e, x, 0.56, z, 0.157, 0.152, 0.134, 5);
        orb(matte, i % 3 ? 0xcb_57_66 : 0xe9_a7_3d, x, 0.69, z, 0.077, 0.071, 0.079, 5);
    }
};

const buildTrainingRoad = builder => {
    const {box, metal, matte, level, ground} = builder;
    const stripe = (x, z, w, d) => box(matte, cream, x, ground(x, z) - 0.011, z, w, 0.012, d);
    level(203);

    for (let i = -21; i <= 19; i++) {
        if (i === 0) {
            continue;
        }

        stripe(0.517 + i * 1.757, -17.438, 0.786, 0.087);
    }

    for (let i = 0; i < 8; i++) {
        stripe(0.517, -19.031 + i * 0.452, 1.975, 0.263);
    }

    for (const [x, z] of [
        [-1.11, -19.822],
        [2.197, -19.822],
        [-12.318, -13.852],
        [6.615, -13.87],
    ]) {
        builder.pose(x, ground(x, z), z, 0, () => buildFlowerBowl(builder));
    }

    for (let i = 0; i < 14; i++) {
        const x = -29.74 + i * 0.994;
        const y = ground(x, -14.6);
        box(builder.concrete, cream, x, y + 0.042, -14.608, 0.97, 0.142, 0.107);
        box(matte, 0x65_50_3b, x, y + 0.029, -13.876, 1.004, 0.119, 1.326);

        for (let j = 0; j < 3; j++) {
            const dz = 0.248 * Math.sin(i * 4.23 + j * 7.152);

            builder.orb(
                matte,
                0x68_86_3f,
                x - 0.31 + j * 0.313,
                y + 0.211,
                -13.8 + dz,
                0.211,
                0.267,
                0.239,
                5,
            );

            builder.orb(
                matte,
                i % 4 ? 0xdc_78_94 : cream,
                x - 0.283 + j * 0.317,
                y + 0.452,
                -13.8 + dz,
                0.079,
                0.087,
                0.091,
                5,
            );
        }
    }

    level(119);

    for (let i = 0; i < 5; i++) {
        const x = 2.675 + i * 0.529;
        const y = ground(x, -14.412);

        builder.line(
            metal,
            steel,
            [
                [x, y, -13.68],
                [x, y + 0.542, -13.68],
                [x, y + 0.542, -14.258],
                [x, y, -14.258],
            ],
            0.043,
            0.048,
            6,
        );

        if (i % 2 === 0) {
            builder.pose(
                x + 0.141,
                y,
                -14.408,
                Math.PI + i * 0.04,
                () => buildBicycle(builder, metal, i === 0 ? 0x3f_6d_9c : 0x42_49_54, false, true),
                i === 2 ? 0.682 : 0.87,
            );
        }
    }

    level();
};

const buildSandpit = builder => {
    const {box, matte} = builder;
    box(matte, 0xde_b9_86, 0, 0.069, 0, 2.775, 0.234, 2.717);

    for (const s of sides) {
        box(matte, 0xbd_58_3f, 1.397 * s, 0.126, 0, 0.143, 0.342, 2.815);
        box(matte, 0x3a_72_93, 0, 0.128, s * 1.366, 2.696, 0.348, 0.146);
        box(matte, 0xee_ba_43, 1.209 * s, 0.328, 1.193 * s, 0.569, 0.071, 0.586);
    }
};

const buildWestGate = builder => {
    const {box, metal, ground, level} = builder;
    const x = -53.917;
    level(297);
    const siding = 0x26_69_62;
    box(metal, siding, -51.498, 2.139, -6.811, 4.184, 5.069, 7.218);
    box(metal, 0x24_4a_44, -51.498, 2.431, -6.811, 4.321, 0.083, 7.349);

    for (const z of [-3.23, -10.392]) {
        box(metal, green, -53.596, 2.263, z, 0.129, 4.711, 0.116);
    }

    level(103);

    for (let i = 0; i < 22; i++) {
        const y = 0.126 + i * 0.209;
        box(metal, 0x29_5a_53, -53.592, y, -6.811, 0.029, 0.032, 7.218);
        box(metal, 0x36_62_5d, -51.498, y, -3.202, 4.184, 0.031, 0.023);
    }

    level(297);
    box(metal, 0x3c_52_4f, -51.498, 4.738, -6.811, 4.502, 0.175, 7.561, 0, 0.034);
    box(metal, cream, -51.404, 1.741, -3.15, 2.604, 1.254, 0.153);
    box(builder.glass, 0x53_68_70, -51.404, 1.741, -3.035, 2.437, 1.126, 0.075);
    box(metal, cream, -51.11, 1.741, -2.974, 0.051, 1.148, 0.064);

    for (const z of [1.878, 6.91, 8.634]) {
        box(metal, green, x, ground(x, z) + 0.934, z, 0.158, 2.161, 0.162);
    }

    for (const z of [3.132, 5.658]) {
        box(metal, green, x, ground(x, z) + 0.867, z, 0.137, 0.092, 2.524);
        box(metal, green, x, ground(x, z) + 1.838, z, 0.137, 0.08, 2.532);
    }

    box(metal, green, x, ground(x, 4.396) + 0.927, 4.396, 0.131, 1.83, 0.145);
    box(metal, 0x86_4b_3d, x - 0.089, ground(x, 2.68) + 1.285, 2.68, 0.046, 0.426, 0.724);
    box(metal, cream, x - 0.115, ground(x, 2.68) + 1.29, 2.68, 0.021, 0.322, 0.642);

    for (const y of [1.207, 1.289, 1.37]) {
        box(metal, 0x8d_5d_54, x - 0.133, ground(x, 2.68) + y, 2.68, 0.013, 0.037, 0.535);
    }

    box(metal, steel, x - 0.115, ground(x, 7.027) + 1.22, 7.019, 0.091, 0.244, 0.152);
    level();
};

export const buildSchoolGarden = builder => {
    buildWestGate(builder);
    buildTrainingRoad(builder);
    const {pose, ground, level} = builder;
    level(322);

    for (const [x, z, a, tint] of shelters) {
        pose(x, ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, tint));
    }

    level(204);

    for (const [x, z] of sandpits) {
        pose(x, ground(x, z), z, 0, () => buildSandpit(builder));
    }

    for (const [i, [x, z, a]] of playFrames.entries()) {
        pose(x, ground(x, z), z, a, () =>
            i < 2 ? buildPairedSwings(builder, false) : buildSeesaw(builder),
        );
    }

    level();
};
