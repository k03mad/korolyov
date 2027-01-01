import {parkedResponse} from '../../../../traffic/emergency/responders.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';

import {
    ambulances,
    westGates,
    eastGates,
    wardGates,
    flag,
    flowers,
    warningSign,
    flue,
} from './ambulance-station-plan.js';

const iron = 0x38_35_33;
const cloud = 0xe6_e8_e3;
const zinc = 0x8c_8c_88;
const halfTurn = Math.PI * 0.5;

const buildChimney = builder => {
    const {drum, rod, metal, brick, level} = builder;
    const color = 0xb3_51_39;
    drum(brick, color, 0, 9.746, 0, 1.187, 20.218, 0.866, 20);

    for (let i = 0; i < 5; i++) {
        drum(
            i % 2 ? builder.matte : brick,
            i % 2 ? cloud : color,
            0,
            21.094 + i * 2.479,
            0,
            0.867 - i * 0.027,
            2.482,
            0.84 - i * 0.027,
            20,
        );
    }

    drum(metal, iron, 0, 32.291, 0, 0.781, 0.135, 0.781, 20);
    level(275);

    for (const dir of [-1, 1]) {
        rod(metal, iron, [dir * 0.219, 0.214, 1.316], [dir * 0.219, 32.394, 0.877], 0.052, 0.049);
    }

    for (let i = 0; i < 82; i++) {
        const y = 0.516 + i * 0.391;
        builder.box(metal, iron, 0, y, 1.318 - y * 0.0137, 0.484, 0.038, 0.052);
    }

    for (let j = 0; j < 8; j++) {
        const y = 2.395 + j * 4.169;

        const r =
            (y < 19.855 ? 1.187 - (0.321 * y) / 19.855 : 0.866 - (y - 19.855) * 0.011) + 0.027;

        drum(metal, iron, 0, y, 0, r, 0.088, r, 20);
    }

    level();
};

const buildFlowers = builder => {
    const {orb, box, concrete, matte, level} = builder;
    box(concrete, 0xca_c7_bc, 0, 0.183, 0, 0.788, 0.409, 0.774);
    box(concrete, cloud, 0, 0.394, 0, 0.836, 0.077, 0.824);
    box(matte, 0x52_47_36, 0, 0.435, 0, 0.694, 0.026, 0.685);
    level(121);

    for (let i = 0; i < 9; i++) {
        const x = ((i % 3) - 1) * 0.201;
        const z = (Math.floor(i / 3) - 1) * 0.194;
        const y = 0.525 + Math.sin(7.84 * i) * 0.057;
        orb(matte, 0x4c_65_32, x, y, z, 0.157, 0.142, 0.159, 5);

        orb(
            matte,
            i % 3 ? 0xb7_3d_55 : 0xd9_b2_c0,
            x + 0.016,
            y + 0.122,
            z + 0.025,
            0.081,
            0.072,
            0.077,
            5,
        );
    }

    level();
};

const buildWarning = builder => {
    const {box, metal, skin, matte} = builder;
    box(metal, 0x67_60_55, 0, 1.531, 0, 0.071, 3.519, 0.071);

    const face = (size, z, tint) =>
        skin(matte, tint, [
            [
                [-0.427 * size, 2.959 - 0.249 * size, z],
                [0.427 * size, 2.959 - 0.249 * size, z],
            ],
            [
                [-0.001, 2.959 + 0.492 * size, z],
                [0.001, 2.959 + 0.492 * size, z],
            ],
        ]);

    face(1.047, -0.044, zinc);
    face(1.031, 0.039, cloud);
    face(0.967, 0.049, 0xb3_32_30);
    face(0.779, 0.057, cloud);

    const hump = Array.from({length: 15}, (_, j) => {
        const t = j / 14;
        return [(t - 0.5) * 0.436, 2.865 + 0.106 * Math.sin(t * Math.PI) ** 3, 0.064];
    });

    skin(matte, 0x21_21_24, [hump.map(([x, , z]) => [x, 2.831, z]), hump]);
};

const buildStationGates = (builder, w, service) => {
    const {box, metal, level, panel, letters} = builder;

    for (const x of [-w * 0.5, 0, w * 0.5]) {
        box(metal, iron, x, 0.897, 0, 0.111, x ? 2.206 : 1.523, 0.117);
    }

    for (const y of [0.09, 1.583]) {
        box(metal, iron, 0, y, 0, w, 0.064, 0.136);
    }

    if (service) {
        level(171);
        const x = w * 0.236;
        box(metal, 0x21_31_30, x, 1.035, 0.112, 0.697, 0.304, 0.064);
        panel(letters('МАШИНЫ'), cloud, x, 1.076, 0.152, 0.478, 0.093);
        panel(letters('НЕ СТАВИТЬ'), cloud, x, 0.967, 0.152, 0.566, 0.091);
        level();
    }
};

const buildWardGates = builder => {
    const {box, metal, rod} = builder;

    for (const x of [-3.157, 0, 3.157]) {
        box(metal, iron, x, 0.909, 0, 0.11, 2.192, 0.114);
    }

    box(metal, iron, 0, 1.949, 0, 6.362, 0.092, 0.105);

    for (const x of [-2.347, 2.347]) {
        rod(metal, iron, [0, 0.131, 0.086], [x, 1.91, 0.086], 0.055, 0.046);
    }

    box(metal, cloud, 0.571, 1.362, 0.108, 0.384, 0.426, 0.058);
    box(metal, 0x9d_ab_b6, 1.134, 1.362, 0.109, 0.533, 0.392, 0.052);
};

export const buildAmbulanceParking = builder => {
    const {pose, ground, level} = builder;

    for (const [x, z, a] of ambulances) {
        level(287);
        pose(x, ground(x, z) - 0.009, z, a, () => parkedResponse(builder));
        level();
    }

    const position = ([x, z], a, build) => pose(x, ground(x, z), z, a, () => build(builder));
    position(flue, 0, buildChimney);
    position(westGates, Math.PI, b => buildStationGates(b, 5.888, true));
    position(eastGates, Math.PI, b => buildStationGates(b, 5.792, false));
    position(wardGates, -halfTurn, buildWardGates);
    position(warningSign, halfTurn, buildWarning);

    for (const point of flowers) {
        position(point, 0, buildFlowers);
    }

    buildCampusFlag(builder, ...flag, ground(...flag), 9.46);
};
