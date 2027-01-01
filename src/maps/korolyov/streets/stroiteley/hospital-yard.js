import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {wardSteps} from './ambulance-station-plan.js';

const cloud = 0xe1_e4_e0;
const zinc = 0x89_8c_8d;
const red = 0x95_42_38;
const sky = 0x9b_c4_d7;
const iron = 0x42_49_4b;

const buildWardPorch = (builder, x, y, side) => {
    const {box, metal, matte} = builder;
    const w = side ? 4.163 : 3.15;
    const h = y + (side ? 0.689 : 0.522);
    buildStoop(builder, x, 0.03, w, h, side ? 4 : 3, 0.171, side ? 1.533 : 1.442);
    box(matte, sky, x, h + 1.273, 0.094, w, 2.973, 0.142);
    box(metal, cloud, x, h + 1.213, 0.173, 2.548, 2.467, 0.116);
    box(metal, iron, x, h + 1.378, 0.241, 2.387, 1.923, 0.041);

    for (const dir of [-1, 1]) {
        box(metal, cloud, x + dir * 0.426, h + 1.409, 0.281, 0.081, 2.034, 0.065);
        box(metal, cloud, x + dir * 0.127, h + 1.002, 0.316, 0.044, 0.536, 0.053);

        if (side) {
            box(metal, zinc, x + dir * 1.854, h + 1.23, 1.247, 0.116, 2.504, 0.114);
        }
    }

    box(metal, cloud, x, h + 1.979, 0.286, 2.47, 0.085, 0.062);
    box(metal, red, x, h + 2.581, 1.231, w + 0.657, 0.176, 2.571, 0, 0.051);
    box(metal, 0x7d_38_30, x, h + 2.481, 2.478, w + 0.706, 0.184, 0.076);
};

const buildWard = (builder, building) => {
    const {box, metal, level} = builder;
    const top = 11.891;

    tracedWalls(
        builder,
        building,
        top,
        sky,
        (i, w, y) => {
            const long = i % 2 === 1;
            const door = i === 1 || i === 2;
            const x = i === 1 ? wardSteps : 0.631;
            const gap = i === 1 ? 2.379 : 2.022;
            const base = 0.795;
            const h = 3.478;

            const section = (l, r, n, first = 0) => {
                casements(builder, (l + r) * 0.5, 0.034, r - l, 3 - first, {
                    n,
                    width: long ? 2.047 : 1.589,
                    height: 1.856,
                    h,
                    base: base + h * first,
                    tint: sky,
                    tile: wallFinish.render,
                    cap: top - base - h * 3,
                    plinth: first ? 0 : red,
                    units: long ? 0.084 : 0,
                    seed: i * 21.43 + l,
                });
            };

            if (door) {
                section(-w * 0.5, x - gap, long ? 4 : 2);
                section(x - gap, x + gap, 1, 1);
                section(x + gap, w * 0.5, long ? 10 : 1);
                buildWardPorch(builder, x, y, long);
            } else {
                section(-w * 0.5, w * 0.5, long ? 16 : 4);
            }

            box(metal, cloud, 0, top - 0.169, 0.049, w + 0.076, 0.242, 0.177);

            if (long) {
                for (const pos of [-0.484, -0.154, 0.484]) {
                    buildRainPipe(builder, w * pos, top, 0.212);
                }
            }
        },
        0x69_72_7a,
    );

    level(362);

    for (const x of [-21.508, -11.428, -0.324, 9.538, 20.788]) {
        for (const z of [-1.483, 1.719]) {
            box(builder.concrete, 0xba_be_bc, x, top + 0.443, z, 0.817, 0.959, 0.879);
            box(metal, iron, x, top + 0.992, z, 0.772, 0.174, 0.798);
            box(metal, zinc, x, top + 1.1, z, 1.147, 0.094, 1.261);
        }
    }

    level();
};

const buildHeatingPlant = (builder, building) => {
    const {box, pose, metal, brick} = builder;
    const top = 7.383;
    const buff = 0xcc_ad_86;

    tracedWalls(
        builder,
        building,
        top,
        buff,
        (i, w, y) => {
            const long = i % 2 === 1;
            const n = long ? 6 : 3;

            for (const [base, h, width] of [
                [0.364, 3.782, 0],
                [4.146, 3.201, long ? 2.713 : 2.141],
            ]) {
                buildElevation(builder, {
                    w,
                    n,
                    base,
                    h,
                    z: 0.041,
                    color: buff,
                    width,
                    height: 2.371,
                    tile: wallFinish.silicate,
                    kind: wallStyle.transom,
                    seed: 1.287 + i,
                });
            }

            for (let k = 0; k <= n; k++) {
                const x = w * (k / n - 0.5);
                box(brick, 0xac_76_54, x, top * 0.49, 0.083, 0.421, top, 0.424);
                box(metal, zinc, x, top - 0.049, 0.134, 0.52, 0.157, 0.557);
            }

            if (i === 3 || i === 0 || i === 1) {
                const x = long ? (w * 0.5) / n : 0;
                const depot = i === 3;

                pose(x, y, 0.056, 0, () =>
                    buildGarageDoors(
                        builder,
                        depot ? 3.781 : 1.651,
                        depot ? 3.548 : 2.518,
                        0x6a_6a_62,
                        2,
                        false,
                    ),
                );

                box(
                    metal,
                    iron,
                    x,
                    y + (depot ? 3.804 : 2.763),
                    0.468,
                    depot ? 4.096 : 2.156,
                    0.116,
                    0.998,
                    0,
                    0.085,
                );
            }

            if (long) {
                buildRainPipe(builder, -w * 0.5 + 0.476, top, 0.237);
            }
        },
        0x82_7d_71,
    );

    buildHippedRoof(builder, building.w, building.l, top, {
        hip: 3.71,
        lift: 1.276,
        guards: false,
        tint: 0x68_64_59,
        flues: 1,
    });
};

const buildServiceShed = (builder, building) => {
    const {box, metal, pose} = builder;

    tracedWalls(
        builder,
        building,
        3.342,
        zinc,
        (i, w, y) => {
            casements(builder, 0, 0.036, w, 1, {
                n: 3,
                width: i % 2 === 1 ? 1.432 : 0,
                height: 0.997,
                h: 2.728,
                base: 0.352,
                cap: 0.262,
                tile: wallFinish.silicate,
                tint: 0xc2_bd_ab,
            });

            if (i === 0) {
                pose(0, y, 0.048, 0, () =>
                    buildGarageDoors(builder, 3.183, 2.697, 0x60_6e_69, 3, false),
                );
            }

            box(metal, iron, 0, 3.308, 0.061, w + 0.224, 0.158, 0.266);
        },
        zinc,
    );
};

export const registerHospitalYard = block => {
    block(5093, buildWard);
    block(5131, buildHeatingPlant);
    block(15_200, buildServiceShed);
};
