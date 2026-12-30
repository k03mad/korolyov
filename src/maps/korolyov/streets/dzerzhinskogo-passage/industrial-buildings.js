import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe6_e4_dc;
const graphite = 0x5c_63_66;
const iron = 0x36_3a_3c;
const alu = 0xb3_b6_b5;
const heat = 0xff_74_19;
const pearl = 0xb7_b5_a3;
const slate = 0x73_77_7b;
const glaze = 0x9c_ae_ba;

const cloud = 0xb5_b7_c1,
    shadow = 0x8e_93_a2,
    white = 0xe7_e6_dc;

const lights = (builder, x, z, y, w, h, n = 4, count = 1, sill = true) => {
    const {box, metal} = builder;

    if (sill) {
        box(metal, 0xd4_d3_cd, x, y - 0.021, z, w + 0.19, 0.091, 0.219);
    }

    box(metal, white, x, y + h * 0.5, z, w + 0.141, h + 0.119, 0.081);

    const l = x - w * 0.5,
        r = l + w;

    buildGlassRibbon(
        builder,
        [
            [l, z + 0.076],
            [r, z + 0.076],
        ],
        y,
        y + h,
        {
            h: h / count,
            n,
            rows: count,
            unit: n,
            recess: 0.038,
            silver: true,
            tint: glaze,
            split: false,
        },
    );

    for (const s of [-1, 0, 1]) {
        box(metal, pale, x + w * 0.5 * s, y + h * 0.5, z + 0.105, 0.056, h + 0.09, 0.07);
    }

    if (count === 2) {
        box(metal, white, x, y + h * 0.5, z + 0.099, w, 0.06, 0.076);
    }
};

const door = (builder, x, y, z) => {
    const {box, metal} = builder;
    box(metal, iron, x, y + 1.123, z, 1.148, 2.211, 0.078);
    box(metal, 0xf2_ee_e6, x, y + 1.119, z + 0.079, 1.075, 2.173, 0.073);
    box(metal, iron, x - 0.43, y + 0.959, z + 0.138, 0.051, 0.157, 0.069);
    box(metal, iron, x - 0.359, y + 1, z + 0.168, 0.178, 0.043, 0.039);

    builder.orb(
        builder.lamp,
        builder.light(0xff_e6_af, 0.764),
        x,
        y + 2.436,
        z + 0.076,
        0.118,
        0.123,
        0.114,
    );
};

const stair = builder => {
    const {box, metal, rod} = builder;
    box(metal, graphite, -0.493, 4.114, 0.832, 1.786, 0.169, 1.687);

    for (const s of sides) {
        const z = 0.842 + s * 0.747;

        for (const [x, h] of [
            [0.22, 4.107],
            [-1.298, 4.107],
            [-3.179, 2.112],
            [-4.076, 2.112],
        ]) {
            box(metal, graphite, x, h * 0.5 - 0.088, z, 0.122, h + 0.37, 0.117);
            box(metal, alu, x, h + 0.569, z, 0.049, 1.177, 0.053);
        }

        for (const d of [0, 0.541, 1.04]) {
            const mat = d ? alu : graphite;

            builder.line(
                metal,
                mat,
                [
                    [-5.991, d + 0.117, z],
                    [-4.087, d + 2.153, z],
                    [-3.18, d + 2.153, z],
                    [-1.318, d + 4.183, z],
                    [0.178, d + 4.183, z],
                ],
                d ? 0.045 : 0.13,
                d ? 0.044 : 0.083,
            );
        }

        rod(metal, graphite, [0.215, 3.111, z], [-0.613, 4.141, z], 0.081);
    }

    for (const d of [0.61, 1.123]) {
        box(metal, alu, 0.184, 4.088 + d, 0.84, 0.042, 0.044, 1.537);
    }

    for (let i = 0; i < 24; i++) {
        box(
            metal,
            0x93_96_95,
            -5.942 + i * 0.164 + (i < 12 ? 0 : 0.89),
            0.222 + i * 0.17,
            0.836,
            0.188,
            0.051,
            1.499,
        );
    }

    box(metal, graphite, -3.61, 2.112, 0.834, 0.948, 0.127, 1.581);
};

const outlet = (builder, u, w) => {
    const {box, metal} = builder;
    box(metal, 0x5a_5d_58, u, 5.69, 0.097, w, 1.688, 0.153);

    for (const s of sides) {
        box(metal, white, u + s * w * 0.5, 5.691, 0.235, 0.133, 1.819, 0.162);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, white, u + ((i - 1.5) * w) / 4, 5.691, 0.208, 0.067, 1.711, 0.13);
    }

    builder.level(205);

    for (let i = 0; i <= 16; i++) {
        box(metal, alu, u, 4.892 + i * 0.099, 0.203, w, 0.043, 0.091, 0, 0.371);
    }

    builder.level();
};

const shedWall = (builder, w, long, service) => {
    const {box, metal} = builder;

    for (const [y, h, ink] of [
        [0.136, 1.124, 0x88_76_60],
        [2.962, 4.59, pearl],
        [5.94, 1.458, heat],
        [8.156, 3.003, pale],
    ]) {
        if (y < 1) {
            buildElevation(builder, {
                w,
                n: 1,
                width: 0,
                z: 0.036,
                base: y - h * 0.5,
                h,
                rows: 1,
                color: ink,
                tile: wallFinish.slab,
            });
        } else {
            box(builder.matte, ink, 0, y, 0.024, w, h, 0.04);
        }
    }

    box(metal, alu, 0, 0.739, 0.083, w + 0.087, 0.128, 0.26);
    builder.level(196);

    for (let j = 1; j < 16; j++) {
        box(metal, 0xac_ab_a6, 0, 0.733 + j * 0.551, 0.05, w, 0.011, 0.014);
    }

    builder.level();
    const n = long ? 12 : 6;

    for (let i = 0; i <= n; i++) {
        box(metal, 0xa0_a0_99, (i / n - 0.5) * w, 5.092, 0.078, 0.024, 8.77, 0.061);
    }

    if (long) {
        for (const x of [-17.607, -9.843, -2.066, 5.666, 13.395, 21.13]) {
            lights(builder, x, 0.118, 5.29, 5.672, 1.239, 4);
        }

        if (service) {
            for (const x of [-31.292, -23.403]) {
                lights(builder, x, 0.102, 2.148, 3.501, 1.278);
                buildCondenser(builder, x - 2.283, 3.421, 0.118);
            }

            door(builder, -20.359, 0.138, 0.093);
            outlet(builder, 31.414, 3.81);
        }
    } else if (service) {
        for (const x of [-8.515, -1.839, 4.895, 11.519]) {
            lights(builder, x, 0.106, 2.006, 4.091, 1.221);
            lights(builder, x, 0.113, 6.926, 4.237, 1.256);
        }

        for (const x of [-6.964, 3.131, 13.559]) {
            buildCondenser(builder, x, 3.787, 0.131);
        }

        builder.pose(-12.684, 0.057, 0.127, 0, () => stair(builder));
        door(builder, -13.183, 4.221, 0.133);
        door(builder, 16.865, 0.218, 0.088);
    } else {
        for (const x of [-12.142, -4.528, 3.045, 10.673]) {
            lights(builder, x, 0.107, 5.267, 5.521, 1.234);
        }
    }
};

export const buildDzerzhinskogoAssemblyHall = builder => {
    const {box, metal} = builder;
    box(builder.matte, pearl, 0, 4.571, 0, 73.895, 10.142, 37.632);
    box(metal, 0xb1_b5_b4, 0, 9.752, 0, 74.113, 0.209, 37.905);

    for (const s of sides) {
        builder.pose(0, 0, s * 18.831, s === 1 ? 0 : PI, () =>
            shedWall(builder, 73.981, true, s > 0),
        );

        builder.pose(s * 36.977, 0, 0, -s * PI * 0.5, () => shedWall(builder, 37.61, false, s > 0));
    }
};

const casing = (builder, w, loader) => {
    const {box, metal} = builder;

    for (const [base, h, color] of [
        [-0.689, 1.376, slate],
        [0.681, 1.202, cloud],
        [1.874, 3.886, shadow],
        [5.75, 1.106, cloud],
        [6.85, 4.142, shadow],
        [10.98, 1.339, cloud],
    ]) {
        box(metal, color, 0, base + 0.5 * h, 0.018, w, h, 0.107);
    }

    for (let j = 0; j <= 4; j++) {
        box(metal, 0x82_85_8b, (j * 0.25 - 0.5) * w, 6.367, 0.079, 0.031, 11.332, 0.042);
    }

    box(metal, graphite, 0, 12.681, 0.019, w, 0.058, 0.052);

    for (let u = -w * 0.5; u <= w * 0.5; u += 2.79) {
        box(metal, graphite, u, 12.511, 0.011, 0.036, 0.478, 0.035);
    }

    for (let i = -1; i <= 1; i++) {
        const u = i * w * 0.282 - 1.314;
        lights(builder, u, 0.124, 7.53, w * 0.244, 2.283, 5, 2);

        if (i === -1 && loader) {
            lights(builder, u, 0.124, 3.583, w * 0.244, 1.407, 5);
            lights(builder, u - 0.722, 0.091, 1.048, 1.079, 1.119, 2);
        } else {
            lights(builder, u, 0.124, 2.756, w * 0.244, 2.189, 5, 2);
        }
    }

    for (const s of sides) {
        const x = s * w * 0.293;
        builder.rod(metal, iron, [x, 11.327, 0], [x, 11.927, 0.876], 0.052);
        box(metal, graphite, x, 11.899, 0.968, 0.539, 0.127, 0.372, 0, 0.222);
        box(builder.lamp, builder.light(0xfa_f1_d9, 0.74), x, 11.856, 1.119, 0.47, 0.088, 0.217);
    }
};

const glassBox = builder => {
    const {box, metal} = builder;
    box(metal, 0x96_9d_a0, 0, 1.436, 0.918, 3.673, 3.197, 1.971);

    buildShopBay(builder, 0, 1.943, 3.511, 0.1, 2.872, {
        n: 4,
        door: 1,
        leaves: 2,
        frame: alu,
        sill: 0,
        transom: 2.271,
        id: 4,
    });

    box(metal, 0x79_86_84, 0, 3.516, 1.027, 3.95, 0.076, 2.974, 0, 0.36);

    for (let i = -4; i <= 4; i++) {
        box(metal, alu, i * 0.463, 3.604, 1.022, 0.036, 0.069, 2.97, 0, 0.36);
    }

    for (const s of sides) {
        builder.rod(metal, alu, [1.807 * s, 3.011, 0], [1.807 * s, 3.043, 2.351], 0.041);

        builder.pose(1.852 * s, 0, 0.941, -s * PI * 0.5, () =>
            lights(builder, 0, 0.045, 0.638, 1.647, 1.724, 2),
        );
    }
};

export const buildLenina10AProductionWing = builder => {
    const {box, metal, matte} = builder;
    const roof = alu;
    box(matte, 0x99_9b_a1, 0, 5.716, -3.206, 68.661, 13.059, 22.591);
    box(metal, roof, 0, 12.339, -3.191, 68.866, 0.197, 22.841);

    for (const s of sides) {
        builder.pose(s * 34.374, 0, -3.185, -s * PI * 0.5, () => casing(builder, 22.629, s > 0));

        builder.pose(0, 0, s > 0 ? 8.145 : -14.539, s < 0 ? PI : 0, () => {
            for (let i = -1; i <= 1; i++) {
                builder.pose(i * 22.886, 0, 0, 0, () => casing(builder, 22.885, false));
            }

            if (s > 0) {
                builder.pose(31.395, -0.099, 0.238, 0, () => glassBox(builder));
            }
        });
    }

    // the taller office section steps back from the two main workshop windows
    box(matte, 0x98_9b_aa, -8.948, 7.151, 11.237, 37.944, 15.641, 6.632);
    box(metal, roof, -8.943, 15.036, 11.232, 38.081, 0.181, 6.845);

    builder.pose(10.084, 0, 11.192, -PI * 0.5, () => {
        box(metal, shadow, 0, 7.45, 0.004, 6.623, 15.273, 0.18);
        lights(builder, 1.181, 0.144, 1.578, 1.492, 12.811, 2, 9);
        box(metal, graphite, 1.188, 15.219, 0.17, 2.782, 0.54, 0.369);
    });

    for (let i = 0; i < 4; i++) {
        lights(builder, -8.963, 14.611, 1.954 + i * 3.411, 32.037, 1.821, 24);
    }

    box(matte, shadow, 6.797, 15.714, 10.39, 4.163, 1.463, 4.496);
    box(metal, graphite, 6.787, 16.46, 10.388, 4.171, 0.119, 4.556);

    for (const x of [6.417, 7.448]) {
        box(metal, graphite, x, 17.245, 9.238, 0.073, 1.766, 0.069);
    }

    builder.pose(38.91, builder.ground(38.91, 2.55), 2.55, 0, () => {
        box(metal, 0xae_36_21, 0, 0.638, 0, 1.444, 1.521, 1.238);

        for (const s of sides) {
            box(metal, 0xc4_32_1c, 0, 1.442, s * 0.332, 1.557, 0.067, 0.795, 0, 0.37 * s);
        }

        box(matte, 0x3e_24_1a, 0.742, 0.941, 0, 0.049, 0.097, 0.634);
    });

    box(metal, 0xdc_54_22, 32.767, 0.543, 11.807, 0.44, 1.106, 0.394);
    box(matte, white, 32.773, 0.931, 15.226, 0.145, 0.116, 6.783);

    for (let i = 0; i < 10; i++) {
        box(matte, 0xbe_2c_26, 32.786, 0.929, 12.219 + i * 0.673, 0.168, 0.126, 0.339);
    }
};

export const buildDzerzhinskogo4AOffice = builder => {
    const {box, metal, matte} = builder;
    const wall = 0xce_ba_a0;
    box(matte, wall, 0, 4.678, 0, 49.294, 10.556, 15.369);
    box(metal, 0x73_66_58, 0, 10.024, 0, 49.719, 0.168, 15.732);

    for (const s of sides) {
        builder.pose(0, 0, 7.732 * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.047,
                w: 49.413,
                n: 16,
                base: 0.377,
                h: 3.063,
                rows: 3,
                width: 1.381,
                height: 1.613,
                kind: wallStyle.flat,
                tile: wallFinish.whiteBrick,
                color: wall,
            });

            box(matte, 0x9a_7a_5a, 0, 0.163, 0, 49.457, 0.677, 0.165);

            for (const u of [-21.173, -2.272, 17.136]) {
                buildRainPipe(builder, u, 9.864, 0.101);
            }

            if (s < 0) {
                buildShopBay(builder, -18.427, 0.126, 2.147, 0.241, 2.697, {
                    n: 3,
                    door: 1,
                    sill: 0,
                    frame: alu,
                });

                box(metal, slate, -18.432, 2.98, 0.661, 3.041, 0.201, 1.437);
                box(builder.concrete, 0xa3_93_7e, -18.401, 0.144, 0.628, 2.883, 0.33, 1.368);
            }
        });

        builder.pose(s * 24.718, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 15.428,
                n: 2,
                z: 0.047,
                base: 0.381,
                h: 3.064,
                rows: 3,
                width: 1.511,
                height: 1.699,
                tile: wallFinish.whiteBrick,
                color: wall,
            });

            box(matte, 0x99_72_56, 0, 0.112, 0.09, 15.423, 0.841, 0.176);

            for (let j = 0; j < 3; j++) {
                const y = 1.905 + j * 3.064;

                for (let i = 0; i < 6; i++) {
                    box(matte, 0x96_60_48, 0, y + (i - 2.5) * 0.303, 0.063, 5.758, 0.169, 0.078);
                }
            }

            if (s === 1) {
                addAddressPlate(builder, 'проезд Дзержинского', '4А', -5.866, 3.425, 0.199);
                buildCondenser(builder, -2.456, 5.33, 0.115);
                door(builder, 5.201, 7.218, 0.149);
                box(metal, graphite, 5.238, 7.149, 0.787, 1.637, 0.113, 1.397);

                for (let i = 0; i < 7; i++) {
                    box(metal, graphite, 4.414 + i * 0.27, 7.661, 1.454, 0.034, 1.038, 0.033);
                }

                box(metal, slate, 5.236, 8.151, 1.457, 1.702, 0.047, 0.048);

                for (const t of sides) {
                    box(metal, slate, 5.236 + t * 0.811, 8.161, 0.741, 0.059, 0.058, 1.457);
                }
            }
        });
    }
};
