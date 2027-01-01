import {
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildAmbulanceParking} from './ambulance-parking.js';
import {annexSteps, entranceSteps} from './ambulance-station-plan.js';
import {registerHospitalYard} from './hospital-yard.js';
import {westCourtOrigin} from './west-courts-plan.js';

const iron = 0x62_5a_53;
const red = 0xdd_78_52;
const ochre = 0xe1_9e_58;
const copper = 0x9c_59_41;
const brown = 0x68_3b_2e;
const dark = 0x41_3a_33;
const cloud = 0xe1_e4_e0;
const top = 15.284;
const vestibule = 12.831;

const courses = (
    builder,
    w,
    base,
    h,
    color,
    n = 1,
    width = 0,
    height = 1.856,
    rows = 1,
    kind = wallStyle.transom,
) =>
    buildElevation(builder, {
        w,
        z: 0.034,
        base,
        h,
        color,
        tile: color === ochre ? wallFinish.silicate : wallFinish.brick,
        kind,
        n,
        width,
        height,
        rows,
        seed: 0.477 + w * 0.374,
    });

const buildStationSteps = (builder, y) => {
    const {box, metal, matte, level} = builder;
    const h = y + 1.116;
    buildStoop(builder, 0, 0.052, 3.664, h, 7, 0.159, 2.411);
    box(matte, cloud, 0, h + 1.304, 0.083, 2.641, 2.671, 0.149);
    box(matte, 0x33_3b_3d, 0, h + 1.287, 0.168, 2.463, 2.483, 0.049);

    for (const x of [-0.775, 0, 0.775]) {
        box(metal, cloud, x, h + 1.306, 0.237, 0.083, 2.554, 0.073);
    }

    box(metal, cloud, 0, h + 2.213, 0.236, 2.619, 0.063, 0.077);
    box(metal, cloud, 0, h + 0.222, 0.231, 2.637, 0.376, 0.081);
    buildArchedAwning(builder, 0, h + 2.918, 4.118, 4.851, 1.034, copper);
    level(243);

    for (const s of [-1, 1]) {
        for (const z of [0.512, 3.337]) {
            box(metal, brown, s * 1.814, y + 2.014, z, 0.136, 4.148, 0.137);
        }

        box(metal, brown, s * 1.813, h + 2.84, 2.417, 0.156, 0.122, 4.782);
        box(metal, 0xa1_9f_94, s * 0.115, h + 1.083, 0.318, 0.041, 0.533, 0.044);
        box(metal, brown, s * 1.795, h + 0.992, 1.517, 0.061, 0.071, 2.856);
    }

    level();
};

const buildFrontWing = (builder, local) => {
    const {box, matte, metal, pose, level} = builder;

    buildArcadeShell(
        builder,
        local,
        vestibule,
        red,
        (i, w, y) => {
            if (i === 3) {
                return;
            }

            const face = i === 1;
            const n = face ? 6 : 1;
            const h = 3.271;
            box(builder.brick, 0x96_4b_34, 0, 0.399, 0.034, w + 0.034, 1.287, 0.076);

            courses(
                builder,
                w,
                1.013,
                3.945,
                ochre,
                face ? 3 : 1,
                face ? 3.628 : 0,
                2.744,
                1,
                wallStyle.classroom,
            );

            courses(
                builder,
                w,
                4.958,
                h,
                red,
                n,
                face ? 0.997 : 1.886,
                2.021,
                2,
                face ? wallStyle.sash : wallStyle.transom,
            );

            courses(builder, w, 11.5, vestibule - 11.5, ochre);
            box(metal, brown, 0, vestibule - 0.018, 0.065, w + 0.19, 0.137, 0.199);

            if (face) {
                // высокие оконные переплёты над ступенями и вдоль палисадника
                level(207);

                for (let k = 0; k < 3; k++) {
                    const x = ((k - 1) * w) / 3;
                    box(matte, cloud, x, 2.633, 0.089, 3.631, 0.065, 0.063);
                    box(metal, 0xd3_cf_bf, x, 1.571, 0.134, 3.851, 0.087, 0.194);
                }

                for (let k = 0; k < 6; k++) {
                    const x = ((k + 0.5) / 6 - 0.5) * w;

                    for (const bar of [6.982, 10.253]) {
                        box(matte, cloud, x, bar, 0.072, 1.021, 0.061, 0.061);
                    }
                }

                level();
            } else if (i === 2) {
                pose(entranceSteps, 0, 0, 0, () => buildStationSteps(builder, y));
            }
        },
        brown,
    );
};

const buildStationBlock = (builder, local) => {
    const {box, metal, matte, level} = builder;
    const bays = [4, 4, 3, 1, 2, 13, 1, 1, 1];

    buildArcadeShell(
        builder,
        local,
        top,
        red,
        (i, w) => {
            const blank = i === 1 || i >= 6;
            const width = blank ? 0 : Math.min(1.959, w / bays[i] - 0.611);
            const height = 3.283;
            const base = 1.037;
            const band = base + height * 4;
            box(builder.brick, 0x9b_4b_36, 0, 0.312, 0.023, w + 0.043, 1.464, 0.109);
            courses(builder, w, base, height, red, bays[i], width, 1.645, 4);
            courses(builder, w, band, top - band, ochre);
            box(metal, dark, 0, top - 0.067, 0.062, w + 0.198, 0.178, 0.218);

            if (i === 2) {
                builder.pose(
                    -w / 6,
                    2.673,
                    0.044,
                    0,
                    () => addAddressPlate(builder, 'Строителей', '4', 0, 0, 0.159),
                    0.568,
                );
            }

            if (i === 3) {
                box(matte, 0x28_5c_98, 0, 4.246, 0.083, 1.334, 1.114, 0.105);
                const gold = 0xdd_b5_61;

                for (const s of [-1, 1]) {
                    builder.rod(
                        metal,
                        gold,
                        [0, 4.17, 0.159],
                        [s * 0.414, 4.472, 0.159],
                        0.088,
                        0.062,
                    );
                }

                box(metal, gold, 0, 4.1, 0.173, 0.086, 0.557, 0.077);
            }

            if (i === 4) {
                buildCondenser(builder, w * 0.421, 3.546, 0.074);
            }

            if (i === 4 || i === 6 || i === 8) {
                box(builder.brick, red, 0, top + 0.443, -0.027, w + 0.063, 0.907, 0.364);
                box(metal, brown, 0, top + 0.916, -0.022, w + 0.284, 0.105, 0.479);
                return;
            }

            if (i === 0 || i === 2 || i === 5) {
                buildRainPipe(builder, -w * 0.5 + 0.237, top - 0.113, 0.183);
            }

            if (w < 2.2) {
                return;
            }

            level(339);
            box(metal, iron, 0, top + 0.575, 0.043, w, 0.045, 0.054);

            for (let x = -w * 0.5 + 0.071; x < w * 0.5; x += 1.233) {
                box(metal, iron, x, top + 0.269, 0.052, 0.043, 0.673, 0.045);
            }

            level();
        },
        0x69_63_60,
    );
};

const buildSubstation = (builder, building) => {
    const {box, metal} = builder;
    const loop = building.loops[0];
    const vertex = i => builder.f.local(loop[i * 2] * 0.1, loop[i * 2 + 1] * 0.1);

    buildStationBlock(
        builder,
        [0, 1, 4, 5, 6, 7, 8, 9, 10].map(i => vertex(i)),
    );

    buildFrontWing(
        builder,
        [1, 2, 3, 4].map(i => vertex(i)),
    );

    // пологие скаты сходятся над внутренним коридором
    for (const s of [-1, 1]) {
        const z = -2.676 + s * 3.481;

        box(
            metal,
            s < 0 ? 0x79_71_67 : 0x8c_76_63,
            0,
            top + 0.388,
            z,
            39.349,
            0.162,
            7.199,
            0,
            s * 0.094,
        );
    }

    for (const x of [-11.782, -6.692, 8.527]) {
        box(builder.brick, 0x87_58_44, x, top + 0.649, -2.631, 1.324, 1.351, 0.931);
        box(metal, dark, x, top + 1.411, -2.631, 1.549, 0.141, 1.122);
    }
};

const buildStationAnnex = (builder, building) => {
    const {pose, box, matte, metal, line} = builder;
    const cap = 4.238;

    tracedWalls(
        builder,
        building,
        cap,
        red,
        (i, w, y) => {
            box(matte, 0x39_80_9c, 0, y + 0.004, 0.038, w + 0.084, 0.695, 0.127);
            const door = i === 0;

            if (door) {
                const split = annexSteps - 2.013;
                const right = annexSteps + 2.093;

                const spans = [
                    [-w * 0.5, split, 4, 1.797],
                    [split, right, 1, 0],
                    [right, w * 0.5, 1, 1.687],
                ];

                for (const [x, u, n, width] of spans) {
                    pose((x + u) * 0.5, 0, 0, 0, () =>
                        courses(builder, u - x, 0.342, 2.873, 0xb6_5c_41, n, width, 1.503),
                    );
                }

                buildStoop(builder, annexSteps, 0.071, 3.803, y + 0.411, 3, 0.14, 0.936);
                box(matte, 0xde_db_ce, annexSteps, y + 1.657, 0.074, 2.893, 2.644, 0.132);
                box(metal, 0x45_33_2b, annexSteps, y + 1.543, 0.165, 1.857, 2.278, 0.086);
                box(metal, iron, annexSteps, y + 2.983, 0.811, 3.642, 0.186, 1.852, 0, 0.092);

                for (const s of [-1, 1]) {
                    const u = annexSteps + s * 1.574;

                    builder.rod(
                        metal,
                        dark,
                        [u, y + 0.271, 1.283],
                        [u, y + 2.846, 1.592],
                        0.072,
                        0.053,
                    );
                }

                line(
                    metal,
                    0x7d_4e_35,
                    [
                        [-w * 0.5, 3.047, 0.118],
                        [1.359, 3.047, 0.118],
                        [1.602, 2.838, 0.118],
                        [1.602, 1.271, 0.118],
                        [1.865, 1.09, 0.118],
                        [2.943, 1.09, 0.118],
                    ],
                    0.062,
                    0.056,
                );
            } else {
                const blank = i === 3 || i === 5;

                courses(
                    builder,
                    w,
                    0.342,
                    2.873,
                    0xb6_5c_41,
                    Math.max(1, Math.floor(w / 3.398)),
                    blank ? 0 : 1.538,
                    1.509,
                );

                if (blank) {
                    const n = i === 3 ? 3 : 5;

                    for (let k = 0; k < n; k++) {
                        pose(w * ((k + 0.5) / n - 0.5), y, 0.042, 0, () =>
                            buildGarageDoors(builder, 3.466, 2.935, 0x96_4a_37, k, false),
                        );
                    }
                }
            }

            courses(builder, w, 3.215, 0.559, 0x9e_52_39);
            courses(builder, w, 3.774, 0.427, 0xc0_8f_62);
            box(metal, iron, 0, cap, 0.039, w + 0.187, 0.093, 0.233);
        },
        iron,
    );
};

export const registerAmbulanceStation = (block, site, frame) => {
    block(5094, buildSubstation);
    block(15_199, buildStationAnnex);
    registerHospitalYard(block);
    site(frame(...westCourtOrigin), buildAmbulanceParking, 431, 102);
};
