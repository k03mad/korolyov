import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildSchoolRoof,
    buildSchoolVestibule,
    buildCampusFlag,
} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {eastPlay, schoolId, westPlay} from './school-2-plan.js';
import {buildSchool2Yard} from './school-2-yard.js';

const grey = 0xab_b0_b2;
const white = 0xe9_e9_e6;
const frame = 0x5d_67_70;
const hues = [0x3f_a3_dc, 0xeb_7c_34, 0x8e_c4_47, 0xf0_ed_e2];
const floor = 3.831;
const top = 16.357;

const panels = (builder, w, tint) => {
    buildElevation(builder, {
        w,
        n: Math.round(w / 1.26),
        width: 0,
        z: 0.042,
        rows: 4,
        h: floor,
        base: 0.348,
        color: tint,
        tile: wallFinish.tile,
    });

    builder.box(builder.matte, 0x6a_6c_6c, 0, 0.058, 0.095, w, 0.642, 0.165);
    builder.box(builder.metal, tint, 0, 16.001, 0.058, w, 0.699, 0.121);
    builder.box(builder.metal, 0x76_78_7b, 0, top, 0.069, w + 0.091, 0.082, 0.221);
};

const windows = (builder, x, y, w, h, n, rows = 1, z = 0.132) => {
    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z],
            [x + w * 0.5, z],
        ],
        y,
        y + h,
        {n, rows, silver: true, split: false, tint: frame},
    );

    builder.box(builder.metal, 0x8c_92_94, x, y, z, w + 0.08, 0.078, 0.162);
};

const schoolEnd = (builder, w) => {
    panels(builder, w, white);
    const {box, metal} = builder;

    for (let i = 0; i < 4; i++) {
        const y = 1.124 + i * floor;

        for (let j = 0; j < 6; j++) {
            const x = -8.533 + j * 1.77;
            const split = (i * 4 + j * 5) % 7;
            const width = j === 5 ? 1.771 : 0.962;

            if (split < 3 || j === 5) {
                windows(builder, x, y, width, 0.872, 1);
                windows(builder, x, y + 1.236, width, 0.931, 1);
            } else {
                windows(builder, x, y, width, 2.167, 1);
            }
        }
    }

    // forked charcoal bands on the two ends facing Pervomayskaya
    for (const [x, y, u, v] of [
        [5.47, 0.08, 5.47, top],
        [5.49, 0.289, 0.48, 15.915],
        [5.641, 3.291, 9.685, 16.107],
        [5.487, 6.389, 2.916, 16.157],
        [3.869, 9.395, 0.493, 15.731],
    ]) {
        box(
            metal,
            0x71_77_80,
            (x + u) * 0.5,
            (y + v) * 0.5,
            0.174,
            Math.hypot(u - x, v - y),
            0.789,
            0.135,
            0,
            0,
            Math.atan2(v - y, u - x),
        );
    }
};

const classroomBands = (builder, i, w) => {
    panels(builder, w, grey);
    const inner = i === 3 || i === 5;
    const west = i === 7;
    const n = inner ? 4 : 8;
    const dx = w / n;

    for (let j = 0; j < n; j++) {
        const x = dx * (j + 0.5 - n * 0.5);

        if (!inner && i !== 0 && (j === n - 1 || j === 1)) {
            const greyWall = i === 1 ? 0xad_b1_b2 : 0xb0_b2_b1;
            builder.box(builder.metal, greyWall, x, 8.314, 0.526, 4.173, 16.991, 1.076);
            windows(builder, x, 2.996, 2.681, 12.832, 2, 7, 1.107);

            buildSchoolVestibule(builder, x, 1.178, 0, {
                w: 2.475,
                steps: 2,
                base: 0.354,
                h: 2.366,
                roof: 2.59,
                depth: 1.923,
                rail: true,
            });

            continue;
        }

        for (let k = 0; k < 4; k++) {
            const y = 1.117 + k * floor;
            const colors = [hues[(j + 3 * k + i) % 4], hues[(j + 7 * k + i + 2) % 4]];

            if (i === 0 && k > 0) {
                if (k === 1) {
                    windows(builder, x, 5.268, dx - 1.812, 6.78, 5, 4);
                }

                continue;
            }

            if (!inner && i !== 0 && k > 0 && (west ? j === 0 : j === n - 2)) {
                continue;
            }

            const width = (dx - 1.296) / 3;

            for (const sign of [-1, 0, 1]) {
                const u = x + sign * width;
                windows(builder, u, y, width - 0.569, 2.193, 2);

                if (sign < 1) {
                    builder.box(
                        builder.metal,
                        colors[sign + 1],
                        u + width * 0.5,
                        y + 1.095,
                        0.144,
                        0.607,
                        2.249,
                        0.086,
                    );
                }
            }
        }
    }

    if (inner) {
        buildSchoolVestibule(builder, i === 3 ? 9.368 : -9.368, 0.228, 0, {
            w: 4.418,
            steps: 3,
            h: 2.531,
            roof: 2.892,
            span: 5.148,
            rail: true,
            depth: 2.898,
            tint: grey,
            base: 0.489,
        });
    } else if (west) {
        buildCondenser(builder, -9.434, 3.942, 0.247);
        buildCondenser(builder, -5.673, 3.94, 0.247);
    }
};

const schoolPorch = (builder, w) => {
    panels(builder, w, grey);
    const {box, matte} = builder;

    for (let i = 0; i < 3; i++) {
        const y = 4.783 + i * floor;
        const h = i === 2 ? 1.117 : 2.127;

        for (const x of [-10.916, 0, 10.916]) {
            windows(builder, x, y, 8.956, h, 7);

            for (const k of [-1, 1]) {
                box(
                    matte,
                    hues[(i + 2 + k + (x ? 1 : 0)) % 4],
                    x + 1.859 * k,
                    y + h * 0.5,
                    0.191,
                    0.907,
                    h + 0.048,
                    0.121,
                );
            }
        }
    }

    for (const s of [-1, 1]) {
        for (const x of [3.576, 10.581]) {
            box(matte, white, s * x, 1.67, 3.473, 0.694, 3.874, 0.748);
        }

        windows(builder, s * 13.611, 0.243, 5.656, 3.054, 4);

        buildSchoolVestibule(builder, s * 7.559, 0.232, 0, {
            w: 6.087,
            steps: 1,
            base: 0.168,
            h: 3.021,
            tint: white,
            frame,
            depth: 0.867,
            roof: 3.377,
        });

        box(matte, white, s * 3.253, 1.663, 0.226, 0.504, 3.483, 0.524);
    }

    for (const x of [-1.593, 1.593]) {
        windows(builder, x, 1.455, 1.512, 1.782, 1);
    }

    box(matte, white, 0, 3.731, 2.037, w + 0.079, 0.781, 4.198);

    buildChannelLetters(
        builder,
        'Первомайская школа №2 им. М.Ф. ТИХОНОВА',
        0,
        3.727,
        4.154,
        25.764,
        0.597,
        0x27_70_ac,
    );
};

const school = (builder, b) => {
    tracedWalls(builder, b, top, grey, (i, w) => {
        if (i === 2 || i === 6) {
            schoolEnd(builder, w);

            if (i === 6) {
                addAddressPlate(builder, 'Первомайская', '17', 1.696, 3.518, 0.321);
            }
        } else if (i === 4) {
            schoolPorch(builder, w);
        } else {
            classroomBands(builder, i, w);
        }
    });

    for (const s of [-1, 1]) {
        buildSchoolRoof(builder, s * 26.764, 0, 20.276, 72.561, 16.449, 5);
    }

    buildSchoolRoof(builder, 0, -18.111, 33.335, 36.147, 16.466, 2);
    buildCampusFlag(builder, 10.41, 12.271, builder.ground(10.41, 12.271), 6.765);
    buildSchool2Yard(builder, westPlay, eastPlay);
};

export const registerSchool2 = block => {
    block(schoolId, school, 0, 1369);
};
