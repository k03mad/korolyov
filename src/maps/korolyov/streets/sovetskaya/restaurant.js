import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildStoop,
    buildEntryLights,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const dark = 0x38_36_38;
const ivory = 0xd6_d4_d0;
const ash = 0x48_4a_51;
const red = 0x9c_29_27;
const bronze = 0x8c_5a_39;

const outsideStairs = builder => {
    const {box, metal, matte, glass, rod} = builder;
    box(matte, ash, 2.447, 3.664, 0.251, 10.447, 8.168, 0.744);

    for (const x of [-1.238, 1.643, 3.331, 5.871]) {
        box(metal, dark, x, 5.208, 0.687, 1.383, 1.964, 0.193);
        box(glass, 0x3e_4d_5b, x, 5.218, 0.796, 1.226, 1.808, 0.051);
    }

    const a = 3.831;
    const rise = 3.913;
    const run = 5.822;
    const slope = Math.atan2(rise, run);

    for (let i = 0; i < 23; i++) {
        const step = i / 23;
        box(metal, ash, a - step * run, 0.097 + step * rise, 1.858, 0.295, 0.073, 1.755);
    }

    for (const z of [1.035, 2.724]) {
        box(metal, dark, a - run * 0.5, rise * 0.5 - 0.057, z, 7.035, 0.274, 0.087, 0, 0, -slope);
        rod(metal, bronze, [a, 0.952, z], [a - run, rise + 0.957, z], 0.086);

        for (let i = 0; i < 16; i++) {
            const t = i / 16;
            box(metal, dark, a - run * t, rise * t + 0.396, z, 0.043, 1.144, 0.049);
        }

        rod(metal, dark, [a + 1, 2.36, z], [a - run + 0.746, rise + 2.545, z], 0.095);
    }

    box(metal, 0x3b_4b_5b, 1.832, 4.466, 1.863, 7.749, 0.171, 2.049, 0, 0, -slope);
    box(metal, 0x3b_4b_5b, -2.253, 6.586, 1.863, 1.954, 0.182, 2.049);
    box(metal, ash, -2.672, 3.857, 1.861, 1.386, 0.174, 1.852);
};

const curve = (builder, x0, z0, top) => {
    const {box, matte, metal, glass} = builder;
    const radius = 7.626;
    const width = 2 * radius * Math.tan(0.068);

    for (let i = 0; i < 7; i++) {
        const a = (i - 6.5) * 0.136;

        builder.pose(x0 + radius * Math.sin(a), 0, z0 + radius * (Math.cos(a) - 1), -a, () => {
            box(matte, ivory, 0, 6.871, -0.709, width + 0.178, 6.36, 1.585);
            box(metal, ivory, 0, top - 0.12, -0.884, width + 0.277, 0.286, 2.045);
            box(glass, 0x56_70_83, 0, 6.981, 0.149, width, 1.695, 0.116);
            box(metal, ivory, 0, 6.983, 0.201, 0.058, 1.731, 0.099);

            for (const y of [8.244, 8.677, 9.11]) {
                box(metal, red, 0, y, 0.145, width + 0.056, 0.113, 0.156);
            }
        });
    }
};

export const buildSovetskaya35 = (builder, b) => {
    const {box, matte, metal, letters, panel, glass} = builder;

    tracedWalls(builder, b, 11.548, ivory, (i, w) => {
        buildCladding(builder, 0, 0.074, w, 0.244, 11.51, ivory, 1.683, 1.441);
        box(metal, ash, 0, 11.529, 0, w + 0.123, 0.117, 0.301);

        if (i === 0) {
            buildCladding(builder, 0, 0.142, w, 0.192, 11.419, 0x88_53_4c, 2.1, 1.228, 0xd1_bc_ad);

            for (const x of [-7.195, -4.221, -1.247, 1.727, 4.701, 7.675]) {
                box(matte, ivory, x, 5.643, 0.212, 0.357, 11.184, 0.359);
                box(glass, 0x36_4a_57, x - 1.144, 7.494, 0.227, 0.758, 5.324, 0.097);
            }

            buildShopBay(builder, 8.527, 0.261, 2.532, 0.347, 2.488, {
                n: 2,
                id: 24,
                door: 0,
                leaves: 2,
                frame: dark,
            });

            buildStoop(builder, 8.527, 0.112, 3.012, 0.343, 2);
            box(metal, dark, 8.543, 3.126, 1.026, 3.187, 0.334, 2.262);
            buildEntryLights(builder, 8.52, 2.933, 1.466, 2.293, 2);
            return;
        }

        if (i === 2) {
            outsideStairs(builder);
            return;
        }

        if (i === 1) {
            box(matte, 0xe2_ba_61, 0, 5.398, 0.12, w, 12.117, 0.164);
            box(matte, 0xe9_ba_63, -0.659, 7.357, 0.609, 20.982, 7.649, 1.116);
            box(builder.brick, 0xef_af_87, -0.666, 11.233, 0.597, 20.959, 0.742, 1.189);

            for (const y of [6.554, 9.977]) {
                box(metal, 0x71_49_39, -0.663, y, 1.158, 21.146, 1.743, 0.22);
                box(glass, 0x47_53_5c, -0.666, y, 1.287, 20.876, 1.504, 0.064);

                for (let j = 0; j <= 16; j++) {
                    box(metal, 0xe3_db_cf, -11.105 + j * 1.306, y, 1.333, 0.073, 1.604, 0.068);
                }

                for (const s of [-1, 1]) {
                    box(metal, 0xdb_d6_c6, -0.663, y + 0.823 * s, 1.303, 21.398, 0.084, 0.371);
                }
            }

            box(builder.brick, 0xe2_c0_ac, -0.664, 1.614, 0.219, 21.116, 3.951, 0.176);

            for (let j = 0; j < 7; j++) {
                box(glass, dark, -10.358 + j * 2.761, 2.683, 0.368, 1.617, 0.738, 0.121);

                if (j % 2 === 0) {
                    buildAirConditioner(builder, -9.097 + j * 2.761, 2.327, 0.364);
                }
            }

            for (const [x, y] of [
                [-8.061, 8.782],
                [0.076, 5.005],
                [8.95, 5.117],
            ]) {
                buildAirConditioner(builder, x, y, 1.226);
            }

            buildShopBay(builder, 8.734, 0.387, 1.758, 0.168, 2.539, {
                n: 2,
                frame: bronze,
                id: 3,
                door: 0,
            });

            box(metal, 0x8e_53_3d, 8.835, 2.882, 1.009, 3.163, 0.143, 1.779, 0, 0.128);
            box(builder.brick, 0xdb_74_53, 11.976, 0.875, 1.651, 3.426, 2.838, 2.398);
            box(metal, ash, 11.976, 2.326, 1.651, 3.712, 0.128, 2.663, 0, 0.052);

            for (const s of [-1, 1]) {
                box(matte, 0x88_69_59, 11.978 + s * 0.461, 1.034, 2.893, 0.909, 2.174, 0.129);
            }

            return;
        }

        box(matte, ivory, -13.775, 6.081, 1.157, 4.061, 13.418, 2.984);
        box(matte, 0xf6_f2_ea, -14.167, 3.678, 2.695, 3.18, 0.609, 0.13);
        panel(letters('WILDBERRIES'), 0x8e_24_72, -14.167, 3.676, 2.774, 2.847, 0.371);
        box(glass, 0x45_56_66, -12.526, 6.314, 2.681, 0.723, 10.106, 0.054);
        box(metal, 0x34_48_55, 1.116, 9.973, 0.141, 20.696, 1.142, 0.075);
        box(matte, ivory, 3.471, 6.89, 1.194, 18.693, 6.348, 2.229);
        curve(builder, -5.875, 2.266, 10.17);

        for (const y of [8.244, 8.677, 9.11]) {
            box(metal, red, 3.477, y, 2.327, 18.714, 0.113, 0.166);
        }

        buildShopBay(builder, 3.381, 2.336, 18.266, 6.019, 1.913, {
            n: 12,
            id: 0,
            frame: ivory,
            transom: 1.829,
        });

        for (const x of [6.377, 7.969, 9.55]) {
            buildAirConditioner(builder, x, 5.824, 2.611);
        }

        buildChannelLetters(
            builder,
            'РЕСТОРАН   КАСПИЙ',
            -1.812,
            5.195,
            2.367,
            11.961,
            0.684,
            red,
            0x68_32_30,
            0.073,
        );

        buildShopBay(builder, -2.69, 0.196, 17.521, 0.374, 3.126, {
            n: 12,
            door: 8,
            leaves: 2,
            frame: dark,
            id: 8,
        });

        buildShopBay(builder, 9.702, 0.145, 5.214, 0.196, 3.053, {n: 4, door: 1, leaves: 2, id: 2});
        box(metal, bronze, 0.805, 3.853, 1.512, 24.173, 0.637, 2.934);
        box(metal, dark, 0.811, 4.188, 1.503, 24.22, 0.085, 3.076);

        for (const x of [-10.893, 4.737, 10.826, 12.554]) {
            box(metal, bronze, x, 1.746, 2.736, 0.153, 4.001, 0.151);
        }

        panel(letters('Цветочная Галерея'), 0xee_54_7f, -3.061, 3.856, 3.011, 8.611, 0.659);
        panel(letters('АПТЕКА'), 0x4b_b9_6f, 10.383, 3.857, 3.011, 3.469, 0.612);
        box(metal, 0x24_a1_59, 11.856, 4.78, 2.787, 0.828, 0.819, 0.119);

        for (const [dx, dy] of [
            [0.671, 0.193],
            [0.193, 0.671],
        ]) {
            box(metal, 0xde_f7_da, 11.856, 4.78, 2.878, dx, dy, 0.066);
        }
    });
};
