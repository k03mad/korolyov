import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../../city/architecture/garage-doors.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {buildRows} from '../garages/rows.js';

import {garageRows} from './bend-plan.js';

const brick = 0xc6_bb_a2;
const rust = 0x94_4a_33;
const metalGrey = 0x82_82_7f;
const dark = 0x4c_48_46;
const roof = 0x57_57_53;
const whitewash = 0xd4_d2_c3;
const {PI} = Math;

const facing = (builder, w, base, top, z = 0.021, color = brick) => {
    buildElevation(builder, {
        w,
        z,
        base,
        h: top - base,
        color,
        width: 0,
        tile: wallFinish.silicate,
    });
};

const buildVent = ({box, metal, matte}, x, y, z, offset) => {
    const h = 0.277 + 0.283 * (1 + Math.sin(offset * 5));
    box(metal, dark, x, y + h * 0.5, z, 0.127, h, 0.127);
    box(matte, 0x33_31_2f, x, y + h + 0.038, z, 0.218, 0.083, 0.237);
};

const buildBrickWall = (builder, w, h, idx) => {
    const {box, metal, matte, level} = builder;
    facing(builder, w, -0.087, h);
    box(matte, 0x8c_85_77, 0, 0.048, 0.036, w, 0.389, 0.034);
    const seam = idx % 2 === 0;

    if (seam) {
        box(matte, rust, w * 0.5 - 0.143, h * 0.5, 0.034, 0.268, h - 0.205, 0.057);
        box(metal, dark, w * 0.5 - 0.184, h - 0.146, 0.083, 0.393, 0.087, 0.201);
        box(metal, metalGrey, w * 0.5 - 0.318, h + 0.049, 0.093, 0.052, 0.283, 0.219);
    }

    level(247);

    for (const k of [-1, 0, 1]) {
        const x = k * w * 0.29;
        box(matte, 0x79_4c_39, x, h - 0.383, 0.061, 0.274, 0.25, 0.076);
        box(matte, rust, x, h - 0.361, 0.108, 0.216, 0.142, 0.024);
    }

    if ([1, 4, 5, 11, 14, 15, 19, 21].includes(idx)) {
        for (let i = 0; i < 7; i++) {
            const t = i * 0.339 - 1.026;

            box(
                matte,
                whitewash,
                t,
                1.176 + 0.117 * Math.cos(idx + i),
                0.051,
                0.347,
                0.893 + 0.175 * Math.sin(i + idx),
                0.022,
            );
        }
    }

    level();
};

// сплошная стена вдоль улицы, створки открываются во внутренний проезд
const buildOuterRow = (builder, building, number) => {
    const {w, l, height} = building;
    const {box, metal, matte, pose, ground} = builder;

    const count = garageRows[number][6],
        step = w / count;

    for (let i = 0; i < count; i++) {
        const x = (i + 0.5 - count * 0.5) * step;
        const y = ground(x, 0);
        const h = height + 0.043 * Math.sin(i * 1.632);

        pose(x, y, 0, 0, () => {
            box(matte, brick, 0, h * 0.5 - 0.31, 0, step + 0.009, h + 0.62, l);
            box(metal, roof, 0, h + 0.054, 0, step + 0.045, 0.139, l + 0.176);
            box(metal, dark, 0, h + 0.098, l * 0.5 + 0.112, step, 0.122, 0.091);
            pose(0, 0, l * 0.5, 0, () => buildBrickWall(builder, step, h, i + number * 22));

            pose(0, 0, -l * 0.5, PI, () => {
                facing(builder, step, -0.128, h);

                buildGarageDoors(
                    builder,
                    step * 0.781,
                    h - 0.548,
                    [0x70_43_3e, 0x73_7a_7b, 0x53_61_50, 0x66_4a_43][i % 4],
                    i,
                    false,
                );
            });

            buildVent(builder, -0.421, h + 0.122, 0.58, i);

            if (i % 3 === 0) {
                buildVent(builder, 1.056, h + 0.121, -2.015, i + 4);
            }
        });
    }

    for (const side of [-1, 1]) {
        const x = side * w * 0.5;

        pose(x, 0, 0, -PI * 0.5 * side, () =>
            facing(builder, l, ground(x, 0) - 0.285, ground(x, 0) + height),
        );
    }
};

export const registerBrickRows = block => {
    block(15_208, (builder, b) => buildOuterRow(builder, b, 0), 0, 583);
    block(15_209, (builder, b) => buildOuterRow(builder, b, 1), 0, 597);

    for (const [id, index] of [
        [15_210, 2],
        [15_211, 3],
        [15_212, 4],
    ]) {
        block(
            id,
            (builder, b) =>
                buildRows(
                    builder,
                    {w: b.w, l: b.l, height: b.height, front: garageRows[index][6]},
                    index + 2,
                ),
            index === 4 ? PI : 0,
            601,
        );
    }

    block(
        15_213,
        (builder, b) => {
            tracedWalls(
                builder,
                b,
                b.height,
                brick,
                (index, w, y) => {
                    facing(builder, w, y + 0.348, b.height, 0.023);

                    if (index >= 11 && index % 2 === 1 && w > 3.52) {
                        builder.pose(0, y, 0, 0, () =>
                            buildGarageDoors(builder, 2.664, 2.273, 0x71_4d_43, index, false),
                        );
                    }
                },
                roof,
            );

            for (let i = 0; i < 6; i++) {
                buildVent(builder, (i - 2.67) * 6.825, b.height, 0.473, i);
            }
        },
        0,
        566,
    );
};

export const buildGate = builder => {
    const {box, metal, rod, level} = builder;
    box(metal, dark, 0, 1.178, 0, 4.876, 2.217, 0.102);

    for (const x of [-2.411, -1.521, 2.38]) {
        box(metal, 0x41_36_39, x, 1.218, 0.069, 0.094, 2.449, 0.145);
    }

    box(metal, metalGrey, 2.887, 2.513, 0.339, 1.862, 0.064, 1.243, 0, 0.269);
    box(metal, dark, -1.734, 1.081, 0.146, 0.223, 0.118, 0.074);
    rod(metal, dark, [-1.533, 0.134, 0], [-1.533, 4.385, 0], 0.089);
    rod(metal, dark, [-1.533, 4.385, 0], [-1.206, 4.758, 0.393], 0.073);
    rod(metal, dark, [-1.206, 4.758, 0.393], [-0.818, 4.758, 0.826], 0.067);
    box(metal, metalGrey, -0.743, 4.735, 0.912, 0.439, 0.132, 0.231, -0.641);
    box(builder.lamp, builder.light(0xff_e8_bc), -0.741, 4.661, 0.916, 0.382, 0.051, 0.185, -0.641);
    level(174);

    for (let i = 0; i < 32; i++) {
        box(metal, 0x47_38_3d, -2.313 + i * 0.149, 1.164, 0.052, 0.048, 2.205, 0.034);
    }

    level();
};
