import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildClimbingFrame} from '../../parks/playgrounds/playground-equipment.js';

import {
    gardenGate,
    hoop,
    playFrame,
    preschoolSigns,
    schoolDoors,
    vehicleGate,
} from './preschool-plan.js';
import {westCourtOrigin} from './west-courts-plan.js';

const {PI} = Math;
const buff = 0xe5_be_78;
const green = 0x32_72_54;
const red = 0x94_4f_36;
const iron = 0x55_59_5a;
const slate = 0xa9_a7_9d;
const top = 8.314;

const buildPreschoolRoof = builder => {
    const {box, metal, skin, rod, drum, level} = builder;
    const left = [-14.093, top + 2.118, -3.067];
    const right = [11.079, top + 2.103, -3.044];
    const west = [-19.307, top + 1.149, -7.123];
    const east = [18.537, top + 1.312, -6.198];
    const wingA = [-14.093, top + 1.637, 5.51];
    const wingB = [11.079, top + 1.762, 5.245];

    // ендовы сходятся в двух узлах над углами двора
    const corners = [
        [5.419, 11.204, wingB],
        [5.434, 4.935, right],
        [-9.397, 4.971, left],
        [-9.373, 10.614, wingA],
        [-18.845, 10.568, wingA],
        [-18.843, -2.994, left],
        [-23.528, -3.028, west],
        [-23.498, -11.241, west],
        [-14.093, -11.241, left],
        [11.079, -11.241, right],
        [23.558, -11.241, east],
        [23.553, -1.335, east],
        [16.829, -1.314, right],
        [16.77, 11.195, wingB],
    ];

    for (const [i, [x, z, a]] of corners.entries()) {
        const [u, v, b] = corners[(i + 1) % corners.length];
        const eave = [x, top + 0.036, z];
        const next = [u, top + 0.036, v];

        skin(metal, slate, [
            [eave, next],
            [a, b],
        ]);

        rod(metal, iron, eave, next, 0.124, 0.173);
        rod(metal, 0xc3_c5_c0, eave, a, 0.094, 0.084);

        if (a !== b) {
            rod(metal, slate, a, b, 0.141, 0.15);
        }
    }

    for (const x of [-10.066, -6.444, -2.713, 1.574, 6.214, 9.102]) {
        drum(metal, 0xd4_d5_d0, x, top + 1.694, -4.317, 0.19, 1.897, 0.174, 8);
        drum(metal, iron, x, top + 2.482, -4.317, 0.278, 0.219, 0.28, 10);
        drum(metal, 0xcf_d0_cc, x, top + 2.618, -4.317, 0.296, 0.113, 0.291, 10);
    }

    box(metal, 0x3c_3c_38, 4.096, top + 0.558, 3.728, 1.421, 0.666, 0.422);
    box(metal, slate, 4.094, top + 0.921, 2.994, 1.618, 0.099, 1.972, 0, 0.089);
    level(181);

    for (let x = -8.941; x < 5.183; x += 0.336) {
        rod(metal, 0x87_86_81, [x, top + 0.057, 4.954], [x, top + 2.126, -3.051], 0.018, 0.032);
    }

    level();
};

const buildGardenDoor = (builder, x, y) => {
    const {box, matte, metal, rod} = builder;
    const h = y + 0.656;
    buildStoop(builder, x, 0.046, 2.969, h, 4, 0.161, 1.344);
    box(matte, 0xe4_e1_d1, x, h + 1.139, 0.091, 1.785, 2.34, 0.116);
    box(metal, 0x58_37_29, x, h + 1.108, 0.164, 1.609, 2.23, 0.074);
    box(metal, iron, x + 0.473, h + 1.077, 0.223, 0.037, 0.396, 0.061);
    box(metal, 0x21_5e_4d, x, h + 2.516, 0.915, 3.049, 0.229, 1.981, 0, 0.085);

    for (const dir of [-1, 1]) {
        const u = x + dir * 1.359;
        rod(metal, green, [u, h + 1.774, 0.064], [u, h + 2.347, 1.481], 0.051, 0.045);
    }
};

const windowsPerSide = [2, 5, 2, 3, 5, 2, 2, 14, 3, 2, 4, 3];

const buildPreschool = (builder, building) => {
    const {box, metal, matte, brick, level} = builder;

    tracedWalls(
        builder,
        building,
        top,
        buff,
        (i, w, y) => {
            const n = windowsPerSide[i];
            const doors = schoolDoors.filter(([edge]) => edge === i);
            const width = i === 4 || i === 10 ? 1.181 : Math.min(2.193, w / n - 0.759);
            const h = 3.485;
            const base = 0.863;
            const step = w / n;

            const face = (x, span, count, rows, low, opening) =>
                buildElevation(builder, {
                    w: span,
                    z: 0.038,
                    n: count,
                    rows,
                    x,
                    base: low,
                    h,
                    width: opening,
                    height: 1.858,
                    color: buff,
                    tile: wallFinish.silicate,
                    kind: wallStyle.sash,
                    seed: 0.792 + i * 0.33,
                });

            box(
                matte,
                green,
                0,
                (y + base) * 0.5 - 0.522,
                0.039,
                w + 0.056,
                base - y + 1.057,
                0.132,
            );

            box(metal, 0x64_67_53, 0, base, 0.081, w + 0.071, 0.082, 0.107);
            face(0, w, n, doors.length > 0 ? 1 : 2, doors.length > 0 ? base + h : base, width);

            for (let k = 0; k < n; k++) {
                const x = (k + 0.5) * step - w * 0.5;
                const door = doors.some(([, u]) => Math.abs(x - u) < step * 0.5);

                if (doors.length > 0) {
                    face(x, step, 1, 1, base, door ? 0 : width);
                }

                level(171);

                for (let row = door ? 1 : 0; row < 2; row++) {
                    const sill = base + h * (row + 0.5) - 0.945;
                    box(metal, 0xe1_e1_db, x, sill, 0.124, width + 0.145, 0.081, 0.224, 0, 0.114);

                    if (i === 1) {
                        box(
                            matte,
                            0xd6_d8_d5,
                            x - width * 0.331,
                            sill + 0.946,
                            0.064,
                            width * 0.303,
                            0.037,
                            0.031,
                        );
                    }
                }

                level();
            }

            for (const [, x] of doors) {
                buildGardenDoor(builder, x, y);
            }

            box(brick, red, 0, top - 0.234, 0.07, w + 0.156, 0.493, 0.214);
            box(metal, 0x69_43_33, 0, top - 0.44, 0.107, w + 0.234, 0.076, 0.307);
            box(matte, 0xa7_60_44, 0, top - 0.126, 0.121, w + 0.221, 0.084, 0.257);

            if (i === 1 || i === 3 || i === 11 || i === 4) {
                box(metal, 0x7d_71_5e, 0, 3.773, 0.106, w, 0.049, 0.043);
            }

            if ([1, 4, 7, 10].includes(i)) {
                buildRainPipe(builder, -w * 0.5 + 0.237, top - 0.044, 0.177);
            }

            if (i === 7) {
                buildRainPipe(builder, w * 0.5 - 0.286, top - 0.044, 0.177);
            }
        },
        slate,
    );

    buildPreschoolRoof(builder);
};

const buildGardenShed = (builder, building) => {
    const {pose, box, metal} = builder;

    tracedWalls(
        builder,
        building,
        3.519,
        buff,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                z: 0.039,
                base: 0.289,
                h: 3.139,
                width: i === 1 ? 1.127 : 0,
                height: 0.892,
                n: 3,
                color: 0xdf_b4_72,
                tile: wallFinish.silicate,
            });

            if (i === 2) {
                for (const [k, x] of [-1.824, 1.824].entries()) {
                    pose(x, y, 0.044, 0, () =>
                        buildGarageDoors(builder, 3.074, 2.597, 0x66_6d_64, k, false),
                    );
                }
            }

            box(metal, iron, 0, 3.47, 0.068, w + 0.102, 0.117, 0.211);
        },
        iron,
    );

    buildHippedRoof(builder, 12.34, 8.32, 3.522, {
        hip: 3.639,
        lift: 1.433,
        flues: 0,
        guards: false,
        tint: 0xa7_ac_ad,
    });
};

const buildPlayAreas = builder => {
    const {metal, matte, pose, box, ground, level} = builder;
    const [x, z] = hoop;

    pose(x, ground(x, z), z, 0.072, () => {
        box(metal, green, 0, 1.154, 0, 0.142, 2.679, 0.144);
        box(matte, 0xe4_9e_34, 0, 2.334, 0.088, 1.241, 0.844, 0.104);
        box(matte, 0xd1_6f_2a, 0, 2.364, 0.152, 0.532, 0.421, 0.042);
        box(matte, 0xf2_b9_34, 0, 2.364, 0.185, 0.468, 0.358, 0.029);

        builder.line(
            metal,
            0xa7_41_29,
            Array.from({length: 15}, (_, j) => {
                const angle = (PI * j) / 7;
                return [0.219 * Math.cos(angle), 2.134, 0.412 + 0.218 * Math.sin(angle)];
            }),
            0.044,
            0.045,
        );
    });

    const [u, v] = playFrame;
    pose(u, ground(u, v) + 0.031, v, 0.451, () => buildClimbingFrame(builder, 2), 0.687);
    level(153);

    for (const [px, pz] of [gardenGate, vehicleGate]) {
        const y = ground(px, pz);
        const side = px < -20 ? 1.092 : 0.688;
        box(metal, 0xa9_aa_9b, px + side, y + 1.48, pz + 0.069, 0.429, 0.293, 0.059);
        box(matte, 0xe5_e5_d9, px + side, y + 1.48, pz + 0.109, 0.397, 0.249, 0.04);
    }

    level();
    buildRoadSignGroup(builder, preschoolSigns);
};

export const registerStroiteleyPreschool = (block, site, frame) => {
    block(5707, buildPreschool);
    block(5607, buildGardenShed);
    site(frame(...westCourtOrigin), buildPlayAreas, 379, 64);
};
