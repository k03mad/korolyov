import {
    buildCondenser,
    buildPlinth,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLowRiseBalcony,
    buildHippedRoof,
} from '../../../../city/architecture/low-rise-houses.js';
import {fanlight} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math,
    sides = [-1, 1];

const brick = 0xe6_cd_ab;
const red = 0x91_34_2f;
const iron = 0x4c_49_46;
const step = 2.966;
const floor = 0.749;

const gate = (builder, x, arch = false) => {
    const {box, metal} = builder;

    builder.pose(x, 0, 0.112, 0, () => {
        box(metal, 0xf0_df_cb, 0, 1.959, 0.071, 2.127, 3.349, 0.174);
        box(metal, 0x54_2a_22, 0, 1.556, 0.174, 1.497, 2.563, 0.063);

        for (const s of sides) {
            box(metal, 0x85_2d_24, s * 0.357, 1.547, 0.23, 0.69, 2.433, 0.064);
        }

        box(metal, iron, 0.096, 1.599, 0.301, 0.104, 0.33, 0.109);
        box(metal, 0xce_b4_92, 0.093, 1.542, 0.359, 0.079, 0.084, 0.049);
        box(metal, 0xd1_cd_c0, -0.413, 2.091, 0.283, 0.37, 0.277, 0.047);
        box(metal, 0xaa_7b_62, -0.413, 2.101, 0.317, 0.291, 0.116, 0.036);
        box(builder.concrete, brick, 0, 0.264, 0.678, 2.786, 0.593, 1.722);
        box(builder.concrete, 0xa9_83_65, 0, 0.157, 1.724, 2.68, 0.434, 0.423);
        box(builder.concrete, 0x94_79_63, 0, 0.054, 2.038, 2.667, 0.236, 0.332);

        if (arch) {
            fanlight(builder, 0, 0.171, 2.253, 3.83, 1.156, {
                n: 2,
                id: 1,
                base: 0.108,
                edge: 0xe9_e3_da,
                rail: 0,
            });

            box(metal, iron, 0, 3.783, 0.106, 2.435, 0.152, 0.298);
            box(builder.concrete, 0xcc_ba_a5, 0, 3.189, 0.859, 3.266, 0.215, 1.947);
            box(metal, 0x61_5c_59, 0, 3.308, 0.923, 3.416, 0.107, 1.983);

            for (const s of sides) {
                box(metal, red, s * 1.548, 2.913, 0.849, 0.09, 0.289, 1.711);

                builder.rod(
                    metal,
                    red,
                    [s * 1.535, 2.309, 0.119],
                    [s * 1.535, 3.062, 1.166],
                    0.066,
                );
            }
        } else {
            box(metal, 0x8c_43_33, 0, 3.147, 0.858, 2.558, 0.078, 1.977, 0, 0.172);

            for (const s of sides) {
                builder.rod(
                    metal,
                    iron,
                    [s * 1.099, 2.369, 0.069],
                    [s * 1.099, 3.03, 1.241],
                    0.049,
                );
            }
        }

        box(builder.lamp, builder.light(0xff_df_ac, 0.946), 0, 2.934, 0.604, 0.493, 0.068, 0.187);
    });
};

const buildTsiolkovskogoWindowGrilles = (builder, x, y, width = 1.521, h = 1.759, z = 0.163) => {
    const {metal, box} = builder;
    builder.level(152);

    for (const s of sides) {
        box(metal, 0x69_6b_61, x + s * width * 0.478, y, z, 0.037, h, 0.043);
        box(metal, 0x7d_7b_6e, x, y + s * h * 0.416, z, width, 0.03, 0.044);
    }

    for (let j = 1; j < 10; j++) {
        box(metal, 0x85_7f_6d, x + width * (j / 10 - 0.5), y, z, 0.022, h, 0.019);
    }

    for (let j = -1; j <= 1; j++) {
        box(metal, 0x6a_6b_63, x, y + j * 0.421, z + 0.02, width, 0.027, 0.039);
    }

    builder.level();
};

export {buildTsiolkovskogoWindowGrilles};

const wall = (builder, w, n, salt, balcs = [], doors = []) => {
    const {metal, box} = builder;
    const dx = w / n;
    const at = i => dx * (i + 0.5) - w * 0.5;
    const y = 15.563;

    buildElevation(builder, {
        w,
        n,
        base: floor,
        z: 0.041,
        h: step,
        rows: 5,
        width: 1.602,
        height: 1.644,
        seed: salt,
        kind: wallStyle.flat,
        tile: wallFinish.whiteBrick,
        color: brick,
    });

    buildPlinth(builder, w, 0.083, floor + 0.008, -0.807, 0x88_3b_30);
    box(metal, red, 0, floor - 0.026, 0.184, w + 0.138, 0.146, 0.114);
    box(builder.concrete, 0xb3_88_68, 0, 3.61, 0.043, w + 0.039, 0.151, 0.22);
    box(metal, iron, 0, 3.718, 0.166, w + 0.157, 0.049, 0.229);
    box(builder.plaster, 0xc3_a0_80, 0, y + 0.282, 0.012, w + 0.098, 0.804, 0.233);
    box(builder.plaster, 0xdd_cd_b3, 0, y + 0.597, 0.185, w + 0.293, 0.254, 0.268);

    for (const [k, i] of balcs.entries()) {
        for (let j = 1; j <= 4; j++) {
            const seed = (salt + 0.223 * k + 0.688 * j) % 1;
            const u = at(i);

            builder.pose(u, floor + step * j, 0.064, 0, () => {
                let balconyType;

                if (seed > 0.79) {
                    balconyType = 2;
                } else {
                    balconyType = seed > 0.25 ? 0 : 1;
                }

                return buildLowRiseBalcony(builder, 2.671, step, balconyType, seed, false);
            });

            if (seed > 0.822) {
                buildCondenser(
                    builder,
                    u + (k % 2 ? 1.812 : -1.802),
                    floor + step * j + 1.901,
                    0.096,
                );
            }
        }
    }

    for (let i = 0; i < n; i++) {
        const x = at(i);

        if (doors.includes(i)) {
            gate(builder, x, true);
        } else if ((i + salt * 13) % 6 < 2.257) {
            buildTsiolkovskogoWindowGrilles(builder, x, 2.362, 1.653, 1.702);
        }

        if ((i + salt * 13) % 7 < 1.064 && !doors.includes(i)) {
            buildCondenser(builder, x - 1.026, 3.378, 0.086, -1, 0.849);
        }

        if ((i + 2) % 7 === 0) {
            buildRainPipe(builder, x + dx * 0.5, y + 0.715, 0.174);
        }
    }

    const ends = doors.length > 0;

    if (ends) {
        const line = [[-w * 0.5, 0.819, 0.16]];

        for (const i of doors) {
            const x = at(i);

            line.push(
                [x - 1.684, 0.821, 0.161],
                [x - 1.665, 3.635, 0.173],
                [x + 1.693, 3.635, 0.178],
                [x + 1.706, 0.834, 0.177],
            );
        }

        line.push([w * 0.5, 0.833, 0.16]);
        builder.line(metal, 0xb2_95_4c, line, 0.051, 0.056, 6);
    }
};

export const buildTsiolkovskogo29 = builder => {
    for (const [x, z, w, d] of [
        [0.072, 3.814, 66.221, 13.042],
        [-28.119, -6.181, 10.187, 7.12],
        [28.791, -6.227, 9.078, 7.481],
    ]) {
        builder.box(builder.concrete, brick, x, 7.645, z, w, 16.843, d);
    }

    const row = (x, z, a, w, n, seed, balcs, doors) =>
        builder.pose(x, 0, z, a, () => wall(builder, w, n, seed, balcs, doors));

    row(0.117, 10.34, 0, 66.684, 21, 0.325, [0, 3, 7, 9, 13, 16, 20]);
    row(0.712, -2.962, PI - 0.0072, 46.807, 15, 0.703, [0, 3, 6, 9, 12], [2, 7, 13]);
    row(-33.352, 0.269, PI * 0.5 - 0.014, 20.208, 6, 0.219, [1, 4]);
    row(33.465, 0, -PI * 0.5, 20.693, 6, 0.732, [1, 4]);
    row(-28.185, -9.811, PI, 10.649, 3, 0.43, [1]);
    row(28.777, -10.168, PI - 0.037, 9.351, 3, 0.097, [1]);
    row(24.113, -6.544, PI * 0.5, 6.905, 2, 0.119);
    row(-22.778, -6.306, -PI * 0.5 - 0.034, 7.049, 2, 0.182);
    builder.pose(-22.681, 0, -6.149, -PI * 0.5, () => gate(builder, 0));
    builder.pose(24.077, 0, -6.173, PI * 0.5, () => gate(builder, 0));

    builder.pose(-33.397, 0, 0.236, PI * 0.5, () =>
        addAddressPlate(builder, 'Циолковского', '29', -6.517, 3.186, 0.283),
    );

    builder.pose(0.092, 0, 3.696, 0, () =>
        buildHippedRoof(builder, 66.813, 13.494, 16.306, {
            hip: 4.421,
            lift: 1.516,
            tint: 0x76_59_57,
            flues: 5,
        }),
    );

    for (const s of sides) {
        builder.pose(s > 0 ? 28.781 : -28.073, 0, 0.048, PI * 0.5, () => {
            buildHippedRoof(builder, 20.593, s > 0 ? 9.436 : 10.737, 16.306, {
                hip: 3.941,
                lift: 1.515,
                tint: 0x76_59_57,
                flues: 1,
            });
        });
    }
};
