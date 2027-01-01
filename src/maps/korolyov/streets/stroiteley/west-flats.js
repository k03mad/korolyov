import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {westFlats} from './west-courts-plan.js';

const iron = 0x43_40_39;
const steel = 0x92_9e_9d;
const ivory = 0xd5_d2_c4;
const graphite = 0x47_50_4e;
const floor = 2.814;

const buildStairWindows = (builder, x) => {
    const {box, metal, glass, level} = builder;

    for (let i = 0; i < 4; i++) {
        const y = 4.687 + i * floor;
        box(metal, ivory, x, y, 0.062, 1.312, 2.127, 0.074);
        box(glass, graphite, x, y, 0.117, 1.196, 2.013, 0.051);
        box(metal, steel, x, y - 1.071, 0.139, 1.461, 0.083, 0.214);
        level(172);

        for (const dy of [-0.74, 0, 0.744]) {
            box(metal, ivory, x, y + dy, 0.147, 1.241, 0.048, 0.059);
        }

        level();
    }
};

const buildCanopy = (builder, x, y, sloped) => {
    const {box, metal, rod, level} = builder;
    const w = sloped ? 3.616 : 3.119;
    const pitch = sloped ? 0.31 : 0.056;
    const z = sloped ? 0.854 : 0.763;
    const tint = sloped ? steel : 0x61_5c_51;
    box(metal, tint, x, y + 2.667, z, w, 0.097, 2 * z + 0.138, 0, pitch);

    level(154);

    for (const s of [-1, 1]) {
        const u = x + s * (w / 2 - 0.155);
        rod(metal, iron, [u, y + 1.578, 0.063], [u, y + 2.578 - z * pitch, 1.328], 0.042, 0.042, 6);
        box(metal, iron, u, y + 2.558, z, 0.065, 0.103, 2 * z, 0, pitch);
    }

    if (sloped) {
        for (let i = 0; i <= 22; i++) {
            box(
                metal,
                0xb1_b9_b7,
                x + w * (i / 22 - 0.5),
                y + 2.725,
                z,
                0.037,
                0.056,
                1.842,
                0,
                pitch,
            );
        }
    } else {
        box(metal, 0x68_64_54, x, y + 2.592, 2 * z + 0.046, w + 0.093, 0.127, 0.108);
    }

    level();
};

const buildEntrance = (builder, x, y, id, door) => {
    const {box, matte, metal, glass, level} = builder;
    const sloped = id === 5605;
    const recessed = id === 5604;
    buildStairWindows(builder, x);
    buildStoop(builder, x, 0.016, 2.217, y + 0.179, 1, 0.176, 1.502);

    if (recessed) {
        box(matte, 0xca_bb_97, x, y + 1.281, 0.125, 2.483, 2.466, 0.315);
        box(matte, 0x56_40_35, x, y + 0.348, 0.136, 2.49, 0.768, 0.329);
    }

    const z = recessed ? 0.302 : 0.071;
    box(metal, iron, x, y + 1.341, z, 1.674, 2.364, 0.104);
    box(metal, door, x, y + 1.331, z + 0.067, 1.539, 2.288, 0.051);

    if (!sloped) {
        box(metal, ivory, x, y + 2.995, 0.066, 1.334, 0.524, 0.129);
        box(glass, graphite, x, y + 2.997, 0.152, 1.193, 0.395, 0.066);
    }

    buildCanopy(builder, x, y, sloped);
    level(176);
    box(metal, iron, x + 0.269, y + 1.322, z + 0.106, 0.032, 2.307, 0.051);
    box(metal, steel, x + 0.145, y + 1.279, z + 0.168, 0.035, 0.334, 0.103);
    box(metal, iron, x + 0.531, y + 1.455, z + 0.133, 0.166, 0.392, 0.058);
    box(metal, 0xab_a3_82, x + 0.532, y + 1.43, z + 0.166, 0.102, 0.152, 0.028);
    box(builder.lamp, builder.light(0xff_e8_c4), x, y + 2.493, z + 0.184, 0.283, 0.092, 0.125);

    if (recessed) {
        box(metal, 0x2a_40_58, x - 0.968, y + 1.485, z, 0.315, 0.429, 0.173);
        box(metal, steel, x - 0.968, y + 1.562, z + 0.083, 0.263, 0.034, 0.039);
    }

    level();
};

const buildWestFlat = (builder, building, sections) => {
    const {id, w, l} = building;
    const corner = id === 5606;
    const west = id === 5605;
    const brick = corner ? 0xcb_b2_8c : 0xcd_c0_a1;

    const shutters = west
        ? [
              [0, 2, 3, 0],
              [0, 2, 2, 1],
              [0, 0, 1, 0],
              [1, 0, 0, 2],
          ]
        : [
              [0, 1, 2, 0],
              [0, 0, 1, 2],
              [0, 0, 0, 1],
              [1, 2, 0, 0],
          ];

    buildLowRiseHouse(builder, building, {
        sections,
        base: 0.797,
        h: floor,
        color: brick,
        brick: wallFinish.whiteBrick,
        liner: corner ? 0x99_43_31 : 0x7f_41_38,
        wallSign: false,
        backs: corner ? [0, 6] : [1, 5],
        shutters,
        roof: {
            hip: 1.756,
            lift: 0.569,
            guards: false,
            tint: corner ? 0x72_73_72 : 0x7e_85_86,
            flue: brick,
        },
        door: west ? 0x58_37_32 : 0x56_34_30,
        portal: (b, x, y, i, door) => buildEntrance(b, x, y, id, door),
        paintedRails: west
            ? [0x87_a5_a5, 0xd4_d0_c4, 0xa0_aa_ad, 0x6a_88_8d]
            : [0xbe_b7_9e, 0x65_84_52, 0xc0_bd_a9, 0x56_73_56],
    });

    const {box, metal, level} = builder;
    // стояки у подъездов и надземная подводка на северном торце дома 5
    level(201);

    if (!corner) {
        for (let i = 0; i < sections; i++) {
            const x = ((i + 0.5) / sections - 0.5) * w + 1.43;
            box(metal, 0xce_9a_35, x, 0.878, l / 2 + 0.318, 0.069, 1.881, 0.079);
            box(metal, 0xce_9a_35, x, 1.814, l / 2 + 0.154, 0.069, 0.078, 0.376);
        }
    }

    if (id === 5604) {
        const x = -w / 2 - 0.134;
        box(metal, iron, x, 2.955, 1.864, 0.107, 0.101, l / 2 + 3.173);
        box(metal, iron, x, 1.497, -3.119, 0.107, 2.994, 0.109);
    }

    level();
};

export const registerWestFlats = block => {
    for (const [id, sections] of westFlats) {
        block(id, (builder, building) => buildWestFlat(builder, building, sections), 0, 927);
    }
};
