import {
    addAddressPlate,
    buildCondenser,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildDiamondGrille} from '../../komitetskaya/brick-stair-house.js';

import {grabina8A, platformDoor, sidePorch} from './house-8a-plan.js';
import {buildServiceYard} from './service-yard.js';

const {PI} = Math;
const iron = 0x44_36_31;
const brown = 0x56_35_2d;
const clay = 0xd5_98_67;
const cream = 0xee_e7_da;
const sill = 0x99_89_78;
const glass = 0x4c_56_58;

const windowBay = (builder, x, y, short = false) => {
    const {box, metal} = builder;
    const h = short ? 0.839 : 1.817;
    box(builder.matte, brown, x, y, 0.007, 1.591, h + 0.061, 0.067);
    box(builder.matte, cream, x, y, 0.045, 1.507, h, 0.052);

    for (const dir of [-1, 1]) {
        box(builder.glass, glass, x + dir * 0.358, y, 0.075, 0.648, h - 0.123, 0.036);
    }

    box(metal, sill, x, y - h * 0.5, 0.087, 1.646, 0.057, 0.239, 0, 0.104);

    if (!short) {
        buildDiamondGrille(builder, x, y);
    }
};

const door = (builder, y, panes) => {
    const {box, metal} = builder;
    const w = panes === 2 ? 1.682 : 1.044;
    box(builder.matte, iron, 0, y + 1.123, 0.042, w + 0.155, 2.273, 0.124);
    box(metal, brown, 0, y + 1.084, 0.111, w, 2.168, 0.068);
    builder.level(125);

    if (panes) {
        for (const sign of [-1, 1]) {
            const u = sign * w * 0.241;
            box(builder.glass, 0x33_39_37, u, y + 1.457, 0.162, w * 0.396, 1.153, 0.038);

            if (panes === 2) {
                for (let i = -2; i <= 2; i++) {
                    box(metal, iron, u + i * 0.114, y + 1.452, 0.197, 0.025, 1.179, 0.033);
                }

                for (const v of [0.948, 1.612, 1.986]) {
                    box(metal, iron, u, y + v, 0.208, 0.68, 0.032, 0.031);
                }
            }
        }
    }

    if (panes === 2) {
        box(metal, iron, 0, y + 1.089, 0.154, 0.047, 2.189, 0.028);
    }

    box(metal, cream, panes === 2 ? 0.077 : 0.413, y + 1.118, 0.224, 0.042, 0.532, 0.055);
    builder.level();
};

const mainPorch = builder => {
    const {box, metal, rod} = builder;
    const {cover, length} = platformDoor;
    const reach = cover * 0.5 - 0.089;
    box(builder.concrete, sill, 0, -0.223, length * 0.5, cover, 0.816, length);
    box(builder.concrete, 0xba_b0_9b, 0, 0.172, length * 0.5, cover + 0.044, 0.06, length + 0.041);
    door(builder, 0.197, 2);

    for (const sign of [-1, 1]) {
        const u = sign * reach;

        box(
            builder.cream,
            sign > 0 ? 0xd4_ce_bc : 0xc2_8b_62,
            u,
            0.611,
            length * 0.5,
            0.193,
            0.863,
            length,
        );

        box(builder.concrete, 0xd3_c5_ad, u, 1.064, length * 0.5, 0.216, 0.083, length + 0.077);
        box(metal, brown, u, 1.443, length - 0.096, 0.124, 2.726, 0.133);
        box(metal, iron, u, 2.72, length * 0.5, 0.112, 0.129, length + 0.202);

        box(
            metal,
            brown,
            u * 0.542,
            2.962,
            length * 0.5,
            1.864,
            0.082,
            length + 0.418,
            0,
            0,
            -sign * 0.239,
        );

        rod(
            metal,
            iron,
            [u * 1.07, 2.742, length + 0.171],
            [0, 3.187, length + 0.171],
            0.126,
            0.103,
        );

        box(metal, iron, u * 1.069, 2.935, length + 0.166, 0.055, 0.533, 0.052);
    }

    for (const h of [2.713, 3.22]) {
        box(metal, iron, 0, h, length + 0.161, cover + 0.183, 0.081, 0.082);
    }

    box(metal, iron, 0, 2.966, length + 0.161, 0.084, 0.536, 0.078);
    box(builder.lamp, builder.light(0xff_d8_aa), 0, 2.464, 0.324, 0.307, 0.097, 0.238);
};

const westEntrance = builder => {
    const {x, z, w, l} = sidePorch;
    const {box, metal} = builder;
    box(builder.cream, 0xde_a5_6d, x, 0.973, z, w, 3.105, l);
    box(builder.concrete, sill, x, -0.171, z, w + 0.096, 0.421, l + 0.082);
    builder.pose(x, 0, z + l * 0.5, 0, () => door(builder, 0.041, 1));
    builder.pose(x - w * 0.5, 0, z, PI * 0.5, () => door(builder, 0.041, 0));
    const cap = 0x68_3e_36;

    builder.pose(x, 0, z, 0, () => {
        const deep = l * 0.5 + 0.324,
            half = w * 0.5 + 0.321;

        box(metal, cap, 0, 2.919, 0, half * 2 - 0.701, 0.087, deep * 2 - 0.701);

        // four roof skirts meet at mitred corners
        for (let i = 0; i < 4; i++) {
            const along = i % 2 === 0;

            const a = along ? half : deep,
                b = along ? deep : half;

            builder.pose(0, 0, 0, i * PI * 0.5, () => {
                builder.skin(metal, cap, [
                    [
                        [-a, 2.396, b, 0, 0],
                        [a, 2.396, b, 2 * a, 0],
                    ],
                    [
                        [-a + 0.37, 2.952, b - 0.37, 0.37, 0.657],
                        [a - 0.37, 2.952, b - 0.37, 2 * a - 0.37, 0.657],
                    ],
                ]);

                box(metal, brown, 0, 2.399, b, a * 2, 0.104, 0.056);
                builder.rod(metal, brown, [-a, 2.396, b], [-a + 0.37, 2.956, b - 0.37], 0.055);
                builder.level(153);

                for (let u = 0.229 - a; u < a; u += 0.233) {
                    const d = Math.min(0.37, a - Math.abs(u));
                    builder.rod(metal, brown, [u, 2.397, b], [u, 2.397 + 1.502 * d, b - d], 0.025);
                }

                builder.level();
            });
        }
    });
};

const platformFace = builder => {
    const {box, metal} = builder;
    const {x} = platformDoor;

    for (const u of [-6.027, -2.671, 4.319, 7.394]) {
        windowBay(builder, u, 4.986);
    }

    windowBay(builder, x, 5.024, true);

    for (const sign of [-1, 1]) {
        const u = x + sign * 5.503;
        box(metal, cream, u, 1.946, 0.069, 1.817, 1.492, 0.119);
        box(metal, sill, u, 2.779, 0.152, 2.033, 0.162, 0.277);
        builder.level(106);

        for (let i = -6; i <= 6; i++) {
            box(metal, 0xb7_b0_a6, u + 0.138 * i, 1.954, 0.145, 0.022, 1.472, 0.053);
        }

        for (const h of [1.328, 2.419]) {
            box(metal, sill, u, h, 0.155, 1.831, 0.026, 0.031);
        }

        builder.level();
    }

    for (let i = -2; i <= 2; i++) {
        const angle = i * 0.391;

        box(
            builder.brick,
            0x9c_63_39,
            x + 1.113 * Math.sin(angle),
            4.784 + 1.026 * Math.cos(angle),
            0.031,
            0.221,
            0.149,
            0.063,
            0,
            0,
            -angle,
        );
    }

    builder.pose(x, 0, 0, 0, () => mainPorch(builder));
};

const eastEnd = builder => {
    const {box, metal} = builder;
    windowBay(builder, -2.417, 4.969);
    windowBay(builder, 1.527, 4.969);
    buildCondenser(builder, 4.611, 2.972, 0.038);
    box(metal, iron, 1.23, 2.942, 0.07, 0.622, 0.618, 0.13);

    for (let i = 0; i < 9; i++) {
        box(metal, sill, 1.23, 2.721 + i * 0.057, 0.144, 0.57, 0.022, 0.053);
    }

    for (const x of [-2.966, -2.161]) {
        box(metal, sill, x, 2.863, 0.247, 0.067, 0.063, 0.563);
        box(metal, sill, x, 3.056, 0.058, 0.068, 0.436, 0.089);
    }

    builder.rod(metal, iron, [2.866, 5.98, 0.057], [2.931, 2.03, 0.095], 0.032);

    builder.pose(
        4.555,
        3.977,
        0.044,
        0,
        () => addAddressPlate(builder, 'ул. Грабина', '8А', 0, 0),
        0.529,
    );
};

export const buildGrabina8A = builder => {
    const {width: w, depth, wing, eaves} = grabina8A;
    const half = depth * 0.5;
    const l = depth - wing;
    const {box, pose, metal} = builder;
    box(builder.plaster, clay, 0, eaves * 0.5 - 0.361, wing * 0.5, w, eaves + 0.721, l);
    box(builder.concrete, 0xaa_9a_86, 0, -0.159, wing * 0.5, w + 0.08, 0.589, l + 0.08);
    box(builder.plaster, 0xde_d6_c8, 0, 0.426, half, w + 0.04, 1.133, 0.059);
    box(builder.plaster, 0xdb_d4_c5, w * 0.5, 0.384, wing * 0.5, 0.068, 1.15, l + 0.042);
    pose(0, 0, half, 0, () => platformFace(builder));
    pose(w * 0.5, 0, wing * 0.5, -PI * 0.5, () => eastEnd(builder));

    pose(-w * 0.5, 0, wing * 0.5, PI * 0.5, () => {
        windowBay(builder, -2.23, 4.867);

        pose(
            -5.116,
            3.827,
            0.054,
            0,
            () => addAddressPlate(builder, 'ул. Грабина', '8А', 0, 0),
            0.505,
        );
    });

    westEntrance(builder);

    pose(0, 0, -half + wing, PI, () => {
        box(builder.plaster, 0xdc_c9_a9, 0, 4.999, 0.004, w, 3.587, 0.061);

        for (const u of [-7.766, -4.569, -1.371, 2.053, 4.563, 7.773]) {
            windowBay(builder, u, 5.026);
        }

        box(builder.brick, 0x93_4d_39, 0, 1.251, wing * 0.5, w, 4.052, wing);
        box(metal, 0x65_64_5c, 0, 3.291, wing * 0.5, w + 0.444, 0.124, wing + 0.718, 0, 0.039);
        box(metal, 0x55_59_52, 0, 3.173, wing + 0.213, w + 0.416, 0.154, 0.147);
        box(metal, iron, -4.175, 1.887, wing + 0.029, 1.238, 1.286, 0.072);
        box(metal, sill, -4.175, 1.246, wing + 0.085, 1.358, 0.063, 0.238);
        pose(-0.199, 0, wing, 0, () => door(builder, 0.087, 0));
    });

    pose(0, 0, wing * 0.5, 0, () => {
        buildHippedRoof(builder, w, l, eaves, {
            hip: 5.5,
            lift: 1.447,
            tint: 0x8a_86_7c,
            guards: false,
            flues: 0,
        });

        builder.level(175);

        for (let i = -10; i <= 10; i++) {
            box(metal, brown, i * 0.984, eaves - 0.238, 0, 0.091, 0.143, l + 0.94);
        }

        builder.level();
    });

    buildServiceYard(builder);
};
