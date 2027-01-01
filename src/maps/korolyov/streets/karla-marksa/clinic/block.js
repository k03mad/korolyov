import {
    addAddressPlate,
    buildLandingWindow,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../../city/architecture/low-rise-houses.js';
import {lattice} from '../../../../../city/architecture/post-office-entrance.js';
import {buildOfficeLights} from '../../../../../city/architecture/shopfronts/buildings.js';
import {buildMarksaPorch} from '../brick-porch.js';
import {stationYard} from '../station-yard-plan.js';

import {buildClinicFront} from './entrance.js';
import {stepsAt} from './grounds.js';
import {playCentre} from './playground-plan.js';
import {buildClinicPlayground} from './playground.js';
import {mural, service} from './substations-plan.js';
import {buildFlowerSubstation, buildServiceSubstation} from './substations.js';

const base = 1.073;
const floor = 2.797;
const white = 0xe6_e3_d9;

const buildSideDoor = (builder, b) => {
    const {box, metal, rod} = builder;
    const x = -1.274;
    const y = builder.ground(-b.w * 0.5 - 1.382, -x);

    builder.pose(x, y, 0, 0, () => {
        box(metal, 0x5b_3e_36, 0, 1.281, 0.121, 1.31, 2.284, 0.166);
        box(metal, 0xaa_aa_9e, 0.42, 1.255, 0.256, 0.043, 0.289, 0.083);
        box(metal, 0x69_49_45, 0, 2.579, 0.838, 2.438, 0.074, 1.832, 0, 0.199);

        for (const s of [-1, 1]) {
            rod(metal, 0xb7_b0_96, [s * 1.082, 0.275, 0.047], [s * 1.082, 2.418, 1.523], 0.049);
        }

        box(builder.concrete, 0xa4_9e_8c, 0, -0.013, 0.716, 1.954, 0.289, 1.432);
        box(builder.concrete, 0xb4_ae_a1, 0, 0.104, 0.563, 1.671, 0.221, 1.143);
    });
};

const buildGable = (p, b, side, w, top, color) => {
    const clinic = b.id === 2407;
    const {box, metal} = p;
    const sideDoor = clinic && side === -1;
    const wall = {w, width: 0, tile: wallFinish.silicate, color};
    buildElevation(p, {...wall, base, h: top - base});

    if (clinic) {
        buildElevation(p, {...wall, base, h: floor + 0.205, z: 0.031, color: 0xdf_bc_6f});
        box(metal, 0x8e_4d_42, 0, base + floor + 0.051, 0.134, w, 0.096, 0.244);

        const lightX = sideDoor ? -4.041 : 1.324;
        buildOfficeLights(p, lightX, 0.114, 1, base + 0.345, 1.489, 1.955, white);

        box(metal, white, lightX, base + 1.845, 0.311, 1.49, 0.055, 0.064);
        box(metal, white, lightX, base + 1.095, 0.311, 0.074, 1.509, 0.064);

        if (sideDoor) {
            buildSideDoor(p, b);
        }
    }

    if (!clinic && side === 1) {
        buildElevation(p, {
            ...wall,
            tile: wallFinish.whitewash,
            z: 0.035,
            base,
            h: 2.603,
            color: white,
        });

        buildElevation(p, {
            ...wall,
            z: 0.057,
            base,
            h: floor,
            rows: 5,
            x: -2.288,
            w: 2.937,
            width: 1.169,
        });
    }

    if (!clinic && side === -1) {
        for (const x of [1.761, 2.268]) {
            box(metal, 0x50_41_39, x, 8.094, 0.268, 0.044, 14.206, 0.051);
        }

        p.level(169);

        for (let i = 0; i < 39; i++) {
            box(metal, 0x4d_45_42, 2.015, 1.241 + 0.361 * i, 0.269, 0.56, 0.035, 0.038);
        }

        p.level();
    }

    return true;
};

const buildWheelChannels = (builder, x, y, [n, end]) => {
    const run = (n - 1) * 0.306;
    const rise = (n - 1) * 0.143;

    for (const side of [0.367, 0.866]) {
        builder.box(
            builder.metal,
            0x92_55_41,
            x + side,
            y + rise * 0.5 + 0.147,
            end - run * 0.5,
            0.162,
            0.065,
            Math.hypot(run, rise) + 0.332,
            0,
            Math.atan2(rise, run),
        );
    }
};

const buildHouse = (builder, b) => {
    const {w, l, id} = b;
    const clinic = id === 2407;
    const color = clinic ? 0xc1_b1_99 : 0xc2_af_8b;

    buildLowRiseHouse(builder, b, {
        sections: 4,
        base,
        h: floor,
        cornice: 0.334,
        wallSign: false,
        color,
        liner: clinic ? 0x94_41_45 : 0x9b_39_3c,
        brick: wallFinish.silicate,
        fronts: [1, 4],
        backs: [5],
        shutters: clinic
            ? [
                  [0, 0, 2, 1],
                  [0, 2, 0, 0],
                  [1, 0, 0, 0],
                  [2, 1, 0, 2],
              ]
            : [
                  [0, 2, 0, 0],
                  [1, 0, 2, 0],
                  [0, 0, 0, 1],
                  [2, 0, 2, 0],
              ],
        roof: {
            lift: 1.126,
            hip: 5.627,
            flues: 5,
            flue: 0x88_7a_62,
            tint: 0x79_7a_76,
            guards: false,
        },
        endWall: (p, side, width, low, top) => buildGable(p, b, side, width, top, color),
        omitGroundWindow: (x, rear) => clinic && !rear,
        portal: (p, x, y, i) => {
            const size = stepsAt(id, i);

            buildMarksaPorch(p, x, y, {
                size,
                isFlat: clinic,
                color: clinic ? 0x7d_32_31 : 0x88_32_27,
                hasPipe: !clinic && i === 3,
            });

            if (!clinic && i === 0) {
                buildWheelChannels(p, x, y, size);
            }
        },
    });

    if (clinic) {
        buildClinicFront(builder, b, base, floor);
    }

    builder.pose(0, 0, l * 0.5, 0, () => {
        const {box, metal, line} = builder;
        const gas = 0xda_9f_34;
        const y = base + floor - 0.196;

        for (let i = 0; i < 4; i++) {
            const mid = (w * (i - 1.5)) / 4;
            const size = stepsAt(id, i);

            const top =
                builder.ground(mid, l / 2 + 1.742) + size[0] * 0.143 + (clinic ? 2.894 : 3.162);

            const x = mid - 1.518;
            const u = mid + 1.518;

            line(
                metal,
                gas,
                [
                    [mid - w / 8, y, 0.22],
                    [x, y, 0.22],
                    [x, top, 0.22],
                    [u, top, 0.22],
                    [u, y, 0.22],
                    [mid + w / 8, y, 0.22],
                ],
                0.058,
                0.058,
                7,
            );

            builder.level(268);

            for (let k = 1; k < 5; k++) {
                buildLandingWindow(builder, mid, base + k * floor + 1.121, white);
            }

            builder.level();

            if (clinic) {
                for (const j of [-3, -2, -1, 1, 2, 3]) {
                    const width = [0, 1.442, 1.782, 1.297][Math.abs(j)];

                    lattice(
                        builder,
                        mid + (w * j) / 28,
                        base + 1.553,
                        0.121,
                        width,
                        1.694,
                        0x59_57_53,
                    );
                }
            }
        }

        if (clinic) {
            const x = -16.83;
            const level = builder.ground(x, l / 2 + 1.25);
            box(builder.concrete, 0x9c_63_64, x, level + 0.232, 0.794, 5.462, 0.901, 1.588);
            box(metal, 0x77_52_56, x, level + 0.784, 0.848, 5.603, 0.078, 1.736, 0, 0.278);
        } else {
            addAddressPlate(builder, 'Лесная', '1', w * 0.5 - 1.217, 2.646, 0.179);
        }
    });
};

export const registerClinicBlock = (block, site, frame) => {
    for (const id of [2407, 2408]) {
        block(id, buildHouse, 0, 1278);
    }

    const court = frame(...stationYard);
    site(frame(...court.at(...playCentre), court.a), buildClinicPlayground, 337, 17);
    site(frame(...mural.origin), buildFlowerSubstation, 532, 9);
    site(frame(...service.origin), buildServiceSubstation, 447, 7);
};
