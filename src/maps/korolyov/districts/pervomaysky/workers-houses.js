import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {westHouse, workerStairs} from './workers-houses-plan.js';

const cream = 0xdb_cb_a9,
    grey = 0x65_62_5f,
    red = 0xcb_83_67,
    wall = 0x9f_51_3d;

const top = 15.046;

// the older mill houses have a raised brick gable over each staircase
export const buildMillGable = (builder, x, y, z) => {
    const {box, brick, metal, matte} = builder;
    box(brick, red, x, y + 0.429, z, 4.676, 1.547, 0.577);
    box(brick, red, x, y + 1.256, z, 3.271, 0.409, 0.573);

    for (const s of [-1, 1]) {
        box(metal, grey, x + s * 0.612, y + 1.609, z, 1.448, 0.118, 0.732, 0, 0, -0.226 * s);
        box(brick, red, x + s * 1.521, y + 1.154, z, 0.878, 0.349, 0.574, 0, 0, -0.487 * s);
        box(metal, grey, x + s * 1.997, y + 1.255, z, 1.527, 0.128, 0.73, 0, 0, -0.288 * s);
    }

    box(matte, 0x32_31_2f, x, y + 0.767, z + 0.31, 0.731, 0.711, 0.115);
    builder.level(268);

    for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;

        box(
            matte,
            cream,
            x + 0.398 * Math.cos(a),
            y + 0.767 + 0.398 * Math.sin(a),
            z + 0.394,
            0.201,
            0.123,
            0.112,
            0,
            0,
            a + Math.PI * 0.5,
        );
    }

    builder.level();
};

const buildStairwell = (builder, x, base, side) => {
    const {box, metal, brick, matte} = builder;
    box(brick, red, x, top * 0.48, 0.336, 4.54, top * 1.074, 0.723);

    casements(builder, x, 0.718, 4.534, 3, {
        n: 1,
        h: 3.458,
        base: 3.396,
        tint: red,
        tile: wallFinish.brick,
        width: 1.482,
        height: 2.477,
        cap: 1.213,
        plinth: 0xba_8b_6d,
    });

    for (const s of [-1, 1]) {
        box(brick, red, x + s * 1.966, 7.585, 0.8, 0.591, 15.224, 0.319);
        box(matte, wall, x + s * 1.966, 14.61, 0.824, 0.776, 0.284, 0.421);
    }

    buildMillGable(builder, x, top, 0.758);
    const tint = side ? 0xcb_c6_b9 : 0x74_43_38;
    box(matte, tint, x, 1.341 + base, 1.018, 3.484, 3.321, 1.277);
    box(metal, 0x4f_38_30, x, 1.383 + base, 1.695, 1.243, 2.273, 0.109);
    box(metal, 0xa1_98_81, x - 0.418, 1.412 + base, 1.769, 0.063, 0.331, 0.123);
    box(metal, grey, x, 3.058 + base, 1.212, 3.883, 0.161, 1.826, 0, 0.104);
    buildStoop(builder, x, 1.674, 1.636, base + 0.262, 2, 0.131, 0.46);
};

const buildBrickWing = (builder, b) => {
    const east = b.id === 8880;
    const {box, matte, metal} = builder;

    tracedWalls(builder, b, top, wall, (i, w, y) => {
        if (east && i === 2) {
            return;
        }

        const long = w > 31;
        const front = east && i === 4;
        const n = Math.max(2, Math.round(w / (long ? 3.405 : 3.823)));

        casements(builder, 0, 0.056, w, 4, {
            n,
            h: 3.481,
            base: 0.552,
            tint: red,
            tile: wallFinish.brick,
            kind: wallStyle.transom,
            width: 1.433,
            height: 1.998,
            cap: 0.57,
            plinth: 0x71_62_58,
            seed: b.id * 0.28 + i * 0.517,
        });

        for (const h of [3.994, 10.974, 14.81]) {
            box(matte, wall, 0, h, 0.096, w + 0.033, 0.164, 0.196);
        }

        if (long) {
            buildRainPipe(builder, -w * 0.5 + 0.36, top, 0.273, 0.187);
            buildRainPipe(builder, w * 0.5 - 0.36, top, 0.273, 0.187);

            if (w > 51) {
                buildMillGable(builder, w * 0.047, top, 0);

                if (front) {
                    for (const [offset, digits] of [
                        [-1.128, '19'],
                        [1.128, '09'],
                    ]) {
                        builder.panel(
                            builder.letters(digits),
                            cream,
                            w * 0.047 + offset,
                            top + 0.786,
                            0.31,
                            0.755,
                            0.529,
                        );
                    }
                }

                for (const s of [-1, 1]) {
                    box(metal, grey, w * s * 0.162, top + 0.796, -1.471, 1.491, 1.611, 1.061);
                    box(matte, 0x33_37_36, w * s * 0.162, top + 1.146, -0.927, 1.106, 0.736, 0.056);
                    box(metal, grey, w * s * 0.162, top + 1.633, -1.43, 1.739, 0.115, 1.246);
                }
            }
        }

        for (const [j, [edge, x]] of workerStairs.get(b.id).entries()) {
            if (i !== edge) {
                continue;
            }

            buildStairwell(builder, x, y, j === 1);

            if (j === 0) {
                addAddressPlate(builder, 'Учительская', b.number, x + 2.761, 3.43, 0.177);
            }
        }

        if (front) {
            box(matte, 0x75_43_35, 2.991, 1.486, 0.84, 3.767, 3.157, 1.948);
            box(metal, 0x48_39_31, 2.808, 1.291, 1.879, 1.113, 2.346, 0.077);
            box(metal, grey, 2.99, 3.197, 1.167, 4.122, 0.179, 2.276, 0, 0.105);
        }
    });

    const roof = (x, z, a, w, l) => {
        const [u, v] = builder.f.local(x, z);

        builder.pose(u, 0, v, a - b.a, () =>
            buildHippedRoof(builder, w, l, top + 0.093, {
                hip: 6.252,
                lift: 2.186,
                tint: 0x5e_60_60,
                flues: 3,
                guards: false,
            }),
        );
    };

    if (east) {
        roof(-100.779, -3374.787, 1.717, 73.364, 14.527);
        roof(-115.463, -3408.536, 0.144, 28.478, 10.787);
    } else {
        roof(-140.54, -3382.55, 1.717, 69.614, 14.609);
    }
};

const buildCornerHouse = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, cream, (i, w, y) => {
        const front = i === 6;

        casements(builder, 0, 0.064, w, 3, {
            n: Math.max(1, Math.round(w / 3.992)),
            width: w < 11 ? 0 : 1.532,
            height: 1.912,
            h: 3.181,
            base: 0.646,
            tint: 0xd9_b8_62,
            tile: wallFinish.painted,
            plinth: 0x90_77_61,
            cap: 0.564,
            seed: 0.979 + i * 0.182,
            pipe: w > 12,
        });

        if (front || i === 1) {
            for (const x of front ? [0] : [-19.334, 16.599]) {
                box(matte, cream, x, 5.32, 0.517, 4.196, 11.413, 1.021);

                casements(builder, x, 1.061, 4.111, 2, {
                    n: 1,
                    width: 1.934,
                    height: 1.877,
                    h: 3.327,
                    base: 3.573,
                    tint: 0xe6_d5_b4,
                    cap: 0.735,
                    plinth: cream,
                });

                box(metal, grey, x, 11.006, 0.723, 4.649, 0.172, 1.547, 0, 0.061);
                box(metal, 0x80_3e_36, x, y + 1.437, 1.207, 1.499, 2.294, 0.172);

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        grey,
                        x + s * 0.575,
                        y + 2.879,
                        1.452,
                        1.277,
                        0.147,
                        0.888,
                        0,
                        0,
                        -s * 0.447,
                    );
                }

                buildStoop(builder, x, 1.239, 1.88, y + 0.31, 2, 0.154, 0.42);
            }

            if (front) {
                addAddressPlate(builder, 'Первомайская', '12', -13.393, 2.964, 0.277);
            }
        }
    });

    for (const [x, z, a, w, d] of [
        [-202.16, -3428.36, 1.711, 78.391, 12.073],
        [-219.963, -3471.335, 0.142, 39.347, 11.958],
    ]) {
        const [u, v] = builder.f.local(x, z);

        builder.pose(u, 0, v, a - b.a, () =>
            buildHippedRoof(builder, w, d, b.height, {hip: 4.797, lift: 1.433, tint: 0x82_87_83}),
        );
    }
};

export const registerWorkersHouses = block => {
    block(8880, buildBrickWing);
    block(westHouse, buildBrickWing);
    block(8639, buildCornerHouse);
};
