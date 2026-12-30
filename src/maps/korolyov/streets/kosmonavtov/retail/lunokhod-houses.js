import {
    buildTowerRoof,
    buildCondenser,
    buildRainPipe,
    addAddressPlate,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildTowerCurtainWall} from '../../../../../city/architecture/tower-cladding.js';

const {PI} = Math;
const concrete = 0x9d_97_92;
const glass = 0xab_ae_ac;
const cream = 0xe6_e1_d7;
const iron = 0x41_41_43;
const cocoa = 0x95_5d_3f;
const sand = 0xc6_aa_91;
const slate = 0x65_60_60;
const clay = 0xab_77_50;
const step = 2.846;
const first = 0.596;
const h = first + 14 * step;
const cap = 4.31;

const wall = (builder, x, w, z, rows, color, n = 4, width = 1.547, base = first, dy = step) => {
    buildElevation(builder, {
        w,
        x,
        z,
        n,
        width,
        rows,
        h: dy,
        base,
        color,
        kind: wallStyle.flat,
        tile: wallFinish.tile,
        height: 1.55,
        seed: 0.213 + (17 + x) * 0.0042 + z * 0.051,
    });
};

const highGlass = (builder, d, x, w, y, rows, color = cocoa, depth = 0.929) => {
    buildTowerCurtainWall(builder, x, d + depth, w, depth, y, step, rows, {
        n: Math.round(w / 0.924),
        unit: 4,
        cut: 0.491,
        tones: [[rows, color]],
        rail: slate,
        seed: 0.103 + 0.017 * x,
    });

    builder.level(249);

    for (let i = 0; i < rows; i++) {
        const v = y + step * i;
        builder.box(builder.metal, concrete, x, v + 0.036, d + depth + 0.031, w, 0.064, 0.043);
        builder.box(builder.matte, color, x, v + 0.277, d + depth + 0.046, w, 0.473, 0.101);
    }

    builder.level();
};

const front = (builder, building, d, end, gate) => {
    const width = 5.948;

    const l = gate - width * 0.5,
        r = l + width;

    const outerLeft = gate - 6.168,
        outerRight = gate + 6.443;

    for (const [x, u, c, n, wid] of [
        [-end, -21.394, cocoa, 2, 1.81],
        [-21.394, outerLeft, cream, 4, 1.615],
        [outerRight, 19.732, cream, 4, 1.883],
        [19.732, end, cocoa, 2, 2.139],
    ]) {
        wall(builder, (x + u) * 0.5, u - x, d, 14, c, n, wid);

        if (c === cocoa) {
            highGlass(builder, d, (x + u) * 0.5, u - x - 0.048, first + step, 13, cocoa, 1.018);
        }
    }

    const span = outerRight - outerLeft,
        x = (outerRight + outerLeft) * 0.5;

    wall(builder, x, span, d, 12, clay, 4, 1.653, first + 2 * step);

    for (const [a, b] of [
        [outerLeft, l],
        [r, outerRight],
    ]) {
        wall(builder, (a + b) * 0.5, b - a, d, 2, clay, 1, 1.633);
    }

    if (building.id === 5409) {
        wall(builder, gate, width, d, 2, clay, 2, 1.644);
    } else {
        wall(builder, gate, width, d, 1, clay, 1, 0, cap, first + 2 * step - cap + 0.003);
    }

    highGlass(builder, d, x, span, first + step * 3, 11);

    for (let i = 0; i <= 4; i++) {
        const u = outerLeft + 0.108 + (i * (span - 0.216)) / 4;
        builder.box(builder.matte, cream, u, first + step * 2.636, d + 0.193, 0.224, 1.929, 0.553);

        builder.rod(
            builder.matte,
            cream,
            [u, first + step * 2.36, d + 0.217],
            [u, first + step * 3 - 0.087, d + 0.757],
            0.211,
            0.206,
        );
    }

    addAddressPlate(builder, 'проспект Космонавтов', building.number, r + 1.236, 4.181, d + 0.213);
    buildRainPipe(builder, outerLeft - 0.094, h, d + 0.111, 0.19);
    buildRainPipe(builder, 19.621, h, d + 0.119, 0.19);

    for (const [u, i] of [
        [-16.964, 4],
        [-14.263, 9],
        [7.76, 8],
        [14.373, 6],
        [9.125, 7],
        [12.094, 12],
        [16.111, 10],
        [-6.613, 2],
    ]) {
        buildCondenser(builder, u, first + step * i + 0.657, d + 0.09);
    }
};

const porches = (builder, building, d, end, gate) => {
    const {box, metal, matte} = builder;

    const l = gate - 2.978,
        r = gate + 2.971;

    for (const [x, u, col, n, w] of [
        [-end, -20.465, cream, 2, 1.667],
        [-20.465, -14.233, sand, 2, 0.741],
        [-14.233, -6.167, sand, 2, 1.114],
        [-6.167, l, cream, 2, 1.933],
        [r, 13.963, cream, 2, 1.876],
        [13.963, end, sand, 4, 0.839],
    ]) {
        wall(builder, (x + u) * 0.5, u - x, d, 14, col, n, w);
    }

    wall(builder, gate, r - l, d, 12, cream, 2, 1.764, first + step * 2);

    if (building.id === 5409) {
        wall(builder, gate, r - l, d, 2, cream, 2, 1.811);
    } else {
        wall(builder, gate, r - l, d, 1, sand, 2, 0, cap, first + step * 2 - cap + 0.028);
    }

    for (const x of [-21.019, -11.296, -4.083, 12.784, 21.409]) {
        highGlass(builder, d, x, 2.138, first + step, 13, 0x96_6d_59, 0.283);
    }

    for (const x of [-6.953, 15.856]) {
        box(matte, sand, x, 1.962, 7.823, 4.674, 4.289, 3.717);

        let boxColor;

        if (building.id === 5399) {
            boxColor = 0x21_8b_be;
        } else {
            boxColor = building.id === 5409 ? 0x8f_2d_38 : 0xad_a3_9a;
        }

        box(matte, boxColor, x, 4.103, 7.89, 4.898, building.id === 5420 ? 0.192 : 0.476, 3.863);

        box(metal, 0x66_64_64, x, 4.196, 7.882, 4.977, 0.087, 3.958);
        box(matte, slate, x, 0.271, 7.874, 4.717, 0.871, 3.787);

        buildShopBay(builder, x, 9.729, 4.351, 0.571, 2.997, {
            n: 5,
            id: 1,
            sill: 1.118,
            frame: glass,
        });

        for (const s of [-1, 1]) {
            const door = s * (x - gate) > 0;

            builder.pose(x + s * 2.356, 0, 7.89, -s * PI * 0.5, () => {
                buildShopBay(builder, 0, 0.03, 3.269, 0.528, 3.091, {
                    n: 3,
                    id: 1,
                    door: door ? 1 : -1,
                    frame: glass,
                    sill: door ? 0.11 : 0.976,
                    doorFrame: iron,
                });

                if (door) {
                    buildStoop(builder, 0, 0.15, 2.347, 0.509, 4, 0.143, 1.066, true);
                    buildEntryLights(builder, 0, 3.64, 0.316, 1.624, 1);
                }
            });
        }

        for (const s of [-1, 1]) {
            box(metal, concrete, x + s * 2.361, 2.031, 9.73, 0.074, 4.067, 0.073);
        }
    }

    for (const [x, f] of [
        [-2.084, 6],
        [8.93, 4],
        [9.697, 8],
        [11.164, 10],
        [-19.493, 11],
        [-12.539, 9],
    ]) {
        buildCondenser(builder, x, first + step * f + 0.324, d + 0.053);
    }

    for (const x of [-14.841, 10.36, 23.179]) {
        buildRainPipe(builder, x, h, d + 0.117);
    }
};

// the drive crosses the block at a slight angle, so the two openings are offset
export const buildLunokhodCourtyardHouse = (builder, building) => {
    const {box, matte, metal} = builder;

    const d = building.l * 0.5,
        end = building.w * 0.5,
        gate = building.id !== 5409;

    const centre = building.id === 5420 ? -4.056 : -2.002,
        side = gate ? 2.973 : 0;

    const skew = Math.atan2(building.id === 5420 ? 0.667 : 0.572, 2 * d);

    for (const s of [-1, 1]) {
        if (gate) {
            builder.pose(centre + side * s, 0, 0, -skew, () => {
                box(
                    matte,
                    concrete,
                    s * 0.068,
                    cap * 0.5 - 0.211,
                    0,
                    0.136,
                    cap + 0.423,
                    2 * d + 0.086,
                );

                box(matte, slate, 0, 0.211, 0, 0.058, 1.062, 2 * d + 0.101);

                for (let j = 0; j <= 8; j++) {
                    box(metal, slate, 0, 3.97, -d + (j * d) / 4, 0.049, 0.688, 0.073);
                }
            });
        }

        box(
            matte,
            slate,
            (centre + s * (end + side)) * 0.5,
            -0.116,
            0,
            end - s * centre - side,
            1.427,
            2 * d + 0.014,
        );

        builder.pose(s * end, 0, 0, -s * PI * 0.5, () => {
            wall(builder, 0, 2 * d, 0, 14, 0xd1_c9_b9, 3, 0);

            for (let i = 0; i < 14; i++) {
                box(matte, concrete, 0, first + i * step, 0.019, 2 * d, 0.061, 0.041);
            }
        });
    }

    if (gate) {
        box(
            matte,
            0x95_8a_79,
            centre,
            cap + 0.149,
            0,
            side * 2 + 0.166,
            0.295,
            2 * d + 0.021,
            -skew,
        );
    }

    if (gate) {
        for (let i = 0; i < 9; i++) {
            const z = (i - 4) * 1.357;
            const u = centre + 0.054 * z;
            box(metal, iron, u, cap - 0.011, z, side * 2, 0.031, 0.071);

            if (i === 2 || i === 6) {
                box(
                    builder.lamp,
                    builder.light(0xff_ef_d7),
                    u,
                    cap - 0.094,
                    z,
                    0.964,
                    0.079,
                    0.273,
                );
            }
        }
    }

    front(builder, building, d, end, centre + d * Math.tan(skew));

    builder.pose(0, 0, 0, PI, () =>
        porches(builder, building, d, end, -centre + d * Math.tan(skew)),
    );

    buildTowerRoof(builder, end * 2, d * 2, h, building.seed, true);
};
