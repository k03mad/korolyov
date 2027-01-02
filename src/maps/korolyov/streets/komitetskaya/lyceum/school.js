import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {buildGymWing} from './gym-wing.js';
import {registerPlayingFields} from './playing-fields.js';
import {buildSchoolEntrance, buildSideDoors} from './school-entrance.js';
import {lobby, schoolAxis, shoulders} from './school-plan.js';
import {buildSchoolyard} from './schoolyard.js';
import {buildSchoolStore, buildUtilityShed} from './workshop.js';

const {PI} = Math;

const base = 0.486,
    storey = 3.573,
    top = 11.679;

const sides = [-1, 1];
const brick = 0xd4_b9_95;
const dark = 0x5c_59_50;
const tin = 0x84_86_82;
const chalk = 0xe6_e5_dc;
const pane = 3.232;

const depth = 17.671,
    left = shoulders[0].edge,
    right = shoulders[1].edge;

const buildOpenLight = (builder, x, y) => {
    const {box, metal, matte} = builder;
    box(matte, 0x26_32_3b, x, y, 0.051, 0.752, 1.598, 0.013);

    for (const dir of sides) {
        box(metal, chalk, x + dir * 0.398, y, 0.058, 0.058, 1.655, 0.074);
        box(metal, chalk, x, y + dir * 0.791, 0.063, 0.847, 0.057, 0.079);
    }

    builder.pose(x - 0.372, y, 0.078, 0.59, () => {
        box(builder.glass, 0x7d_96_9c, 0.376, 0, 0, 0.744, 1.548, 0.018);

        for (const dir of sides) {
            box(metal, chalk, 0.366 + dir * 0.354, 0, 0, 0.049, 1.553, 0.039);
            box(metal, chalk, 0.36, dir * 0.757, 0, 0.733, 0.048, 0.042);
        }
    });
};

// белые следы старой окраски на двух простенках над козырьком
const buildPiers = builder => {
    const {box, metal, level, matte} = builder;

    for (let i = -12; i <= 13; i++) {
        const x = lobby + (i - 0.5) * pane;
        const w = i % 3 === 0 ? 0.522 : 0.603;
        box(matte, 0xb6_9c_81, x, (top + base) * 0.5, 0.079, w, top - base, 0.169);

        buildElevation(builder, {
            x,
            z: 0.167,
            w,
            base,
            h: top - base,
            tile: wallFinish.silicate,
            color: brick,
            width: 0,
        });

        if (i === 0 || i === 1) {
            buildElevation(builder, {
                x,
                z: 0.174,
                w,
                base,
                h: 6.173 + i * 0.317,
                width: 0,
                tile: wallFinish.whitewash,
                color: 0xdf_db_cf,
            });
        }

        level(211);
        box(metal, tin, x, top + 0.032, 0.132, w + 0.067, 0.079, 0.282);
        level();
    }
};

const classroomRow = (builder, x, w, n, rows, offset = 0, width = 2.572, height = 2.347) => {
    const y = base + storey * offset;

    buildElevation(builder, {
        x,
        w,
        n,
        rows,
        z: 0.031,
        base: y,
        h: storey,
        width,
        height,
        color: brick,
        tile: wallFinish.silicate,
        kind: wallStyle.classroom,
        seed: 3.691 + x * 0.184 + offset,
    });

    const {box, level, metal, concrete} = builder;
    level(243);

    for (let j = 0; j < n; j++) {
        const u = x + w * ((j + 0.5) / n - 0.5);

        for (let i = 0; i < rows; i++) {
            const sill = y + storey * i + 0.781;
            box(metal, 0xd5_d3_c8, u, sill, 0.087, width + 0.079, 0.067, 0.228, 0, 0.089);
            box(concrete, 0xbe_b9_ac, u, sill + height + 0.119, 0.044, width + 0.155, 0.187, 0.065);
        }
    }

    level();
};

const buildFront = builder => {
    const {box, concrete, metal, level} = builder;
    classroomRow(builder, lobby, pane * 25, 25, 2, 1);

    for (const dir of sides) {
        classroomRow(builder, lobby + dir * 6.5 * pane, pane * 12, 12, 1);
    }

    const end = lobby + 12.5 * pane,
        start = lobby - 12.5 * pane;

    for (const [lo, hi] of [
        [left, start],
        [end, right],
    ]) {
        buildElevation(builder, {
            x: (hi + lo) * 0.5,
            z: 0.032,
            w: hi - lo,
            base,
            h: 3 * storey,
            width: 0,
            color: brick,
            tile: wallFinish.silicate,
        });
    }

    buildPiers(builder);

    for (const dir of sides) {
        const x = dir * 29.878;
        box(concrete, 0x9a_8f_7e, x, 0.421, 0.123, 15.089, 0.289, 0.237);
        buildRainPipe(builder, dir < 0 ? -40.886 : 42.966, top - 0.125, 0.211, 0.077);
    }

    level(157);

    for (const i of [-1, 0, 1]) {
        buildOpenLight(builder, lobby + pane * i, base + storey + 1.619);
    }

    for (const i of [-6, -4, 2, 6]) {
        const v = base + storey + 1.591;
        const x = lobby + pane * i;

        for (let k = 0; k < 8; k++) {
            box(
                builder.matte,
                i === 2 ? 0xa6_92_82 : 0x84_99_9b,
                x + (k - 3.5) * 0.284,
                v,
                0.045,
                0.081,
                1.397,
                0.021,
            );
        }
    }

    box(metal, dark, -0.947, top + 1.712, -1.682, 0.044, 3.682, 0.048);
    level();
    buildSchoolEntrance(builder);
};

const buildBack = builder => {
    for (const dir of sides) {
        const span = dir < 0 ? 35.258 : 37.19;

        builder.pose(dir < 0 ? -23.417 : 24.575, 0, -depth, PI, () => {
            classroomRow(builder, 0, span - 0.226, 12, 3, 0, 1.972, 1.956);
            builder.level(235);
            buildCondenser(builder, dir * 3.14, 5.547, 0.227);
            buildRainPipe(builder, -dir * (span * 0.5 - 0.211), top, 0.166, 0.519);
            builder.level();
        });

        const edge = dir < 0 ? left : right;

        builder.pose(edge, 0, -depth * 0.5, -dir * PI * 0.5, () => {
            const narrow = dir === 1;
            const width = 2.945;
            const centre = 4.833;
            const lw = centre + (depth - width) * 0.5;
            const rw = depth - width - lw;

            const wall = (x, w) =>
                buildElevation(builder, {
                    x,
                    z: 0.026,
                    w,
                    base,
                    h: 3 * storey,
                    width: 0,
                    tile: wallFinish.silicate,
                    color: 0xd9_c7_ad,
                });

            if (narrow) {
                wall((lw - depth) * 0.5, lw);
                wall((depth - rw) * 0.5, rw);
                wall(centre, width);

                builder.pose(0, 0, 0.024, 0, () =>
                    classroomRow(builder, centre, width, 1, 1, 2, 1.591, 2.273),
                );

                builder.level(182);

                builder.rod(
                    builder.metal,
                    dark,
                    [centre, 7.919, 0.094],
                    [centre + 0.218, 4.892, 0.111],
                    0.024,
                );

                builder.level();
            } else {
                wall(0, depth);
            }

            builder.box(builder.matte, brick, 0, top + 0.192, 0.029, depth, 0.458, 0.335);
            builder.box(builder.metal, dark, 0, top + 0.459, 0.029, depth + 0.264, 0.089, 0.416);
        });
    }
};

const buildLyceum = builder => {
    const {box, metal, matte, concrete, pose, ground, f} = builder;
    const [x, z] = f.local(schoolAxis[0], schoolAxis[1]);

    const u = (left + right) * 0.5,
        v = -depth * 0.5,
        w = right - left;

    pose(x, ground(x, z), z, 0, () => {
        box(concrete, 0xaa_a4_9a, u, -0.292, v, w + 0.063, 1.567, depth + 0.06);
        box(matte, brick, u, (top + base) * 0.5, v, w, top - base, depth);
        box(metal, dark, u, top - 0.062, v, w + 0.414, 0.181, depth + 0.523);
        box(matte, 0x66_6a_68, u, top + 0.038, v, w - 0.219, 0.094, depth - 0.373);

        buildElevation(builder, {
            x: u,
            z: 0.031,
            w,
            base: base + storey * 3,
            h: top - base - 3 * storey,
            width: 0,
            color: brick,
            tile: wallFinish.silicate,
        });

        for (const dir of sides) {
            const rim = v + dir * depth * 0.5;
            box(metal, tin, u, top - 0.29, rim, w, 0.157, 0.309);
        }

        builder.level(425);

        for (const ax of [-36.225, -21.771, -7.927, 12.479, 26.219, 36.858]) {
            box(matte, 0xab_9d_8b, ax, top + 0.463, -12.289, 1.959, 0.781, 0.959);
            box(metal, dark, ax, top + 0.906, -12.289, 2.178, 0.098, 1.172);
            box(metal, tin, ax, top + 0.068, -8.72, 0.082, 0.074, 16.765);
        }

        builder.level();
        buildFront(builder);
        buildBack(builder);
        buildSideDoors(builder);
        buildGymWing(builder);
    });
};

export const registerLyceum = (block, site, frame) => {
    block(5735, buildLyceum, Math.PI, 1380);
    block(5799, buildUtilityShed, 0, 496);
    block(15_214, buildSchoolStore, Math.PI, 555);
    site(frame(...schoolAxis), buildSchoolyard, 669, 121);
    registerPlayingFields(site, frame);
};
