import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {gateLine, gatePiers} from './preschool-plan.js';
import {buildWindowReveal} from './stair-fronts.js';

const aqua = 0x9b_d0_db;
const eaves = 0x43_91_a4;
const blue = 0x30_70_aa;
const white = 0xed_f0_ed;
const zinc = 0xb7_bf_be;
const steel = 0x77_86_86;
const dark = 0x34_48_49;
const floor = 3.63;
const base = 0.584;

const buildRoof = (builder, y) => {
    const {box, metal, matte} = builder;
    const hip = {lift: 2.315, hip: 5.598, tint: zinc, flues: 0, guards: false};

    builder.pose(0, y + 0.254, 1.426, 0, () => {
        buildHippedRoof(builder, 27.126, 15.804, 0, hip);

        for (const s of [-1, 1]) {
            // the two side bays project beyond the recessed central doorway
            builder.pose(s * 9.564, -0.05, 5.871, 0, () =>
                buildHippedRoof(builder, 7.925, 8.361, 0, {...hip, hip: 3.597, lift: 1.518}),
            );

            box(metal, zinc, s * 14.094, 0.037, -6.971, 8.229, 0.128, 12.386, 0, -0.015);
            box(metal, steel, s * 14.094, 0.048, -13.134, 8.397, 0.192, 0.145);
            box(matte, 0xca_c9_bd, s * 5.982, 1.964, -1.716, 0.969, 1.466, 0.827);
            box(metal, steel, s * 5.982, 2.699, -1.716, 1.192, 0.126, 0.953);
        }

        // single dormer above the front door
        box(matte, white, 0, 1.503, 4.52, 2.176, 1.251, 2.965);
        box(metal, dark, 0, 1.612, 6.016, 1.897, 0.841, 0.073);
        box(metal, zinc, 0, 2.164, 3.825, 2.413, 0.156, 4.713, 0, 0.044);
        box(metal, zinc, 0, 1.118, 6.024, 2.131, 0.089, 0.235);
        box(metal, white, 0, 1.662, 6.065, 0.104, 0.904, 0.071);
        builder.level(174);

        for (let i = -16; i <= 16; i++) {
            const x = 0.498 * i;

            if (Math.abs(x) < 1.296) {
                continue;
            }

            builder.rod(metal, steel, [x, 2.331, 0], [x, 0.087, 8.389], 0.038, 0.036);
        }

        builder.level();
    });
};

const buildDoor = (builder, front) => {
    const {metal, box} = builder;
    const landing = front ? 1.933 : 0.994;
    const y = front ? 0.644 : 0.506;
    const w = front ? 3.664 : 2.378;
    buildStoop(builder, 0, 0, w, y, front ? 4 : 3, 0.154, landing, front);
    box(metal, white, 0, y + 1.236, 0.091, 1.96, 2.524, 0.182);

    for (const dir of [-1, 1]) {
        box(metal, blue, dir * 0.433, y + 1.223, 0.184, 0.842, 2.349, 0.111);
        box(metal, eaves, dir * 0.433, y + 0.558, 0.255, 0.664, 0.872, 0.028);
        box(metal, dark, dir * 0.433, y + 1.678, 0.253, 0.66, 0.989, 0.041);
        box(metal, zinc, dir * 0.076, y + 0.996, 0.286, 0.041, 0.324, 0.069);
    }

    const h = y + 2.598;

    if (front) {
        buildArchedAwning(builder, 0, h, 4.225, 2.374, 1.027, 0x39_65_6f);

        for (const s of [-1, 1]) {
            box(metal, dark, s * 1.939, h * 0.5 + 0.092, 2.086, 0.088, h + 0.105, 0.088);

            builder.rod(
                metal,
                steel,
                [s * 1.914, h + 0.053, 2.39],
                [0, h + 0.969, 2.39],
                0.051,
                0.053,
            );

            box(metal, dark, s * 1.62, h + 0.123, 2.392, 3.326 * 0.22, 0.043, 0.047);
        }
    } else {
        box(metal, steel, 0, h, 0.696, 2.659, 0.129, 1.562, 0, 0.061);
    }

    box(builder.lamp, builder.light(0xff_f0_d4, 1.094), 0, h - 0.021, 0.335, 0.411, 0.081, 0.167);
};

const buildWall = (builder, i, w) => {
    const {box, plaster, metal} = builder;
    const front = i === 9;
    const service = i === 3 || i === 15;
    const side = i === 6 || i === 12 || i === 14 || i === 4;
    const blank = i === 2 || i === 0 || i === 8 || i === 10;
    const n = front ? 3 : Math.max(1, Math.round(w / (side ? 3.676 : 2.833)));
    const step = w / n;
    const tint = i < 5 || i >= 13 ? 0x9f_c8_d1 : aqua;

    for (let j = 0; j < n; j++) {
        const x = step * (j + 0.5 - n * 0.5);
        const door = (service || front) && j === Math.floor(n * 0.5);

        const pane = {
            kind: wallStyle.transom,
            width: 1.358,
            height: 1.954,
            color: tint,
            tile: wallFinish.stucco,
        };

        const plain = {...pane, width: 0, height: 0};
        const options = {w: step + 0.004, x, z: 0.057, h: floor, seed: i * 1.418 + j * 2.731};
        buildElevation(builder, {...options, ...(blank || door ? plain : pane), base});
        buildElevation(builder, {...options, ...(blank ? plain : pane), base: base + floor});

        if (blank) {
            continue;
        }

        builder.level(198);

        for (let row = door ? 1 : 0; row < 2; row++) {
            const y = base + 0.783 + floor * row;
            buildWindowReveal(builder, x, 0.132, y, pane.width, pane.height);
            box(plaster, white, x, y + pane.height + 0.146, 0.165, 1.793, 0.133, 0.21);
        }

        builder.level();
    }

    box(plaster, 0x73_86_89, 0, -0.076, 0.042, w + 0.131, 1.392, 0.127);
    box(metal, 0x7d_95_97, 0, 0.657, 0.081, w + 0.219, 0.087, 0.237);
    box(plaster, eaves, 0, 7.882, 0.05, w + 0.174, 0.426, 0.207);
    box(plaster, aqua, 0, 7.711, 0.11, w + 0.204, 0.114, 0.346);
    box(plaster, 0xb4_dc_e0, 0, 8.067, 0.152, w + 0.417, 0.119, 0.473);

    if (w > 6.936) {
        builder.level(187);
        const count = Math.floor(w / 0.735);

        for (let j = 0; j < count; j++) {
            box(plaster, eaves, w * ((j + 0.5) / count - 0.5), 7.627, 0.148, 0.156, 0.176, 0.208);
        }

        builder.level();
    }

    if (front || service) {
        buildDoor(builder, front);
    }

    if (i === 7 || i === 11 || i === 1 || i === 14 || i === 4) {
        buildRainPipe(builder, -w * 0.5 + 0.298, 7.932, 0.209, 0.46);
    }
};

const buildPreschool = (builder, b) => {
    tracedWalls(builder, b, b.height, aqua, (i, w) => buildWall(builder, i, w));
    buildRoof(builder, b.height);

    for (const x of gatePiers) {
        const z = gateLine(x);
        const y = builder.ground(x, z);
        builder.box(builder.plaster, blue, x, y + 0.765, z, 0.503, 2.093, 0.501);
        builder.box(builder.metal, 0x50_94_c0, x, y + 1.837, z, 0.545, 0.092, 0.563);

        if (x === gatePiers[3]) {
            builder.box(builder.metal, white, x, y + 1.589, z + 0.271, 0.366, 0.225, 0.043);
        }
    }
};

export const registerGrabinaPreschool = block => block(2630, buildPreschool, 0, 836);
