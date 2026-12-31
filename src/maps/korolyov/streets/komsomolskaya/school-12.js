import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {createFieldLines, mat} from '../../../../city/furniture/sports-ground.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {buildHouse11} from './house-11.js';
import {buildSchool12Gate, buildSchool12Stairs} from './school-12-entrance.js';
import {school12Sprint, school12Origin, school12Exits} from './school-12-plan.js';

const brick = 0xca_bd_a9;
const band = 0xa8_97_81;
const plinth = 0x86_89_8e;
const iron = 0x49_52_5b;
const zinc = 0x93_9c_9e;
const white = 0xe7_e6_dd;
const base = 1.162;
const floor = 3.423;
const frameDepth = 0.123;

const buildWindows = (builder, x, w, n, y, h, rows, tall = false, depth = frameDepth) => {
    const {box, metal} = builder;
    const width = Math.min(w / n - 0.825, tall ? 2.037 : 2.126);
    const height = tall ? 3.452 : 1.923;
    const tint = tall ? 0xc0_ad_99 : brick;

    casements(builder, x, depth, w, rows, {
        n,
        base: y,
        h,
        width,
        height,
        tile: wallFinish.silicate,
        kind: wallStyle.transom,
        plinth: y === base ? plinth : 0,
        tint,
        cap: 0,
        seed: x * 1.713 + 0.256,
        sill: 0xd9_d3_be,
    });

    builder.level(261);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);

        for (let j = 0; j < rows; j++) {
            const mid = y + (j + 0.5) * h;

            for (const s of [-1, 1]) {
                box(metal, white, u + s * width * 0.161, mid, depth + 0.043, 0.055, height, 0.047);

                if (tall) {
                    box(metal, white, u, mid + s * 0.619, depth + 0.044, width, 0.064, 0.048);
                }
            }

            if (!tall) {
                box(metal, white, u, mid + 0.523, depth + 0.044, width, 0.062, 0.047);
            }
        }
    }

    builder.level();
};

const buildFront = (builder, w, ground) => {
    const {box, matte} = builder;
    const step = w / 13;
    const a = step * 3.5;
    const hall = base + 2 * floor;
    buildWindows(builder, 0, 2 * a, 7, base, floor, 2, false, 0.191);
    buildWindows(builder, 0, 2 * a, 7, hall, 4.876, 1, true, 0.191);
    box(matte, band, 0, hall, 0.227, 2 * a, 0.247, 0.123);

    for (const s of [-1, 1]) {
        buildWindows(builder, s * step * 5, step * 3, 3, base, floor, 3);
        buildRainPipe(builder, s * (a + 0.185), 11.868, 0.287);
        buildRainPipe(builder, s * (w * 0.5 - 0.244), 11.792, 0.215);
    }

    box(matte, brick, 0, 12.068, -8.786, 2 * a, 1.774, 17.759);
    box(matte, band, 0, 12.928, -8.78, 2 * a + 0.219, 0.249, 18.091);
    box(matte, brick, 0, 13.114, -8.767, 2 * a + 0.597, 0.204, 18.394);

    builder.pose(0, 0, -8.764, 0, () =>
        buildHippedRoof(builder, 2 * a + 0.214, 17.728, 13.232, {
            hip: 7.915,
            lift: 1.19,
            tint: zinc,
            flues: 1,
            guards: false,
        }),
    );

    buildSchool12Stairs(builder, ground);
};

const buildExit = (builder, x, ground) => {
    const {box, metal} = builder;
    const y = ground + 0.942;
    buildStoop(builder, x, 0.021, 2.733, y, 6, 0.157, 0.531);
    box(builder.matte, plinth, x, y + 1.369, 0.193, 2.769, 2.922, 0.213);
    box(metal, iron, x, y + 1.057, 0.314, 1.814, 2.184, 0.093);

    for (const s of [-1, 1]) {
        box(metal, 0x53_5e_66, x + s * 0.43, y + 1.059, 0.384, 0.837, 2.101, 0.043);

        builder.rod(
            metal,
            iron,
            [x + s * 1.317, y + 1.622, 0.171],
            [x + s * 1.317, y + 2.473, 1.472],
            0.051,
        );
    }

    box(metal, iron, x, y + 2.327, 0.271, 1.557, 0.307, 0.136);
    box(metal, zinc, x, y + 2.563, 0.797, 2.879, 0.137, 1.664);
};

const buildMainSchool = (builder, b) => {
    const {box, matte, metal, pose} = builder;
    const cap = b.height;
    const windows = [8, 11, 7, 3, 11, 20, 13, 5];

    tracedWalls(builder, b, cap, brick, (i, w, y) => {
        if (i === 6) {
            pose(0, 0, -8.884, 0, () => {
                buildHippedRoof(builder, 40.93, 17.474, cap + 0.148, {
                    hip: 7.348,
                    lift: 1.406,
                    tint: zinc,
                    flues: 2,
                    guards: false,
                });
            });

            buildFront(builder, w, y);
        } else {
            buildWindows(builder, 0, w, windows[i], base, floor, 3);
            buildRainPipe(builder, w * 0.5 - 0.192, cap + 0.187, 0.244);

            if (i === 5 || i === 1) {
                buildRainPipe(builder, 0.096, cap + 0.117, 0.219);

                if (i === 5) {
                    addAddressPlate(builder, b.street, b.number, -w * 0.5 + 2.238, 4.617, 0.295);
                }
            }
        }

        for (const v of [base + floor, base + 2 * floor, cap - 0.622, cap - 0.443, cap - 0.254]) {
            box(matte, band, 0, v, 0.132, w + 0.151, 0.117, 0.127);
        }

        box(metal, zinc, 0, cap + 0.12, 0.216, w + 0.489, 0.114, 0.247);

        for (const [edge, x] of school12Exits) {
            if (i === edge) {
                buildExit(builder, x, y);
            }
        }

        if (i === 5 || i === 4) {
            const depth = i === 5 ? 12.652 : 10.934;

            pose(0, 0, -depth * 0.5, 0, () => {
                buildHippedRoof(builder, w - 0.103, depth, cap + 0.142, {
                    hip: 5.214,
                    lift: 1.217,
                    tint: i === 5 ? 0xc7_d2_d7 : zinc,
                    flues: i === 5 ? 4 : 2,
                    guards: false,
                });
            });
        }
    });
};

const buildSprintLanes = builder => {
    mat(builder, -1.167, -25.762, 1.167, 25.762, 0x77_6b_5e, 0.023);
    const {line} = createFieldLines(builder, 0.043);
    builder.level(307);

    for (const x of [-1.122, 0, 1.122]) {
        line(x, -25.196, x, 25.213, 0.049, 0xdd_d8_c9);
    }

    for (const z of [-24.921, -20.061, 20.065, 24.921]) {
        line(-1.125, z, 1.125, z, 0.071, 0xe4_dd_ca);
    }

    builder.level();
};

export const registerSchool12 = (block, site, frame) => {
    block(2532, buildMainSchool);
    block(2576, buildHouse11, 0, 1028);
    site(frame(...school12Origin), buildSchool12Gate, 387, 19);
    site(frame(...school12Sprint), buildSprintLanes, 464, 27);
};
