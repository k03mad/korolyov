import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

const chalk = 0xd1_c9_b7;
const concrete = 0x9b_9a_91;
const iron = 0x46_43_3e;
const black = 0x31_2f_2d;
const red = 0x9d_47_35;
const green = 0x33_63_4a;

const primer = [
    0x92_48_37, 0x84_5a_43, 0x69_78_57, 0x66_72_78, 0x70_43_32, 0x41_49_52, 0xa9_a7_92, 0xb0_61_46,
    0x63_75_68, 0x8e_48_3a, 0x68_50_47, 0x56_5b_61,
];

const sheets = [
    0x63_62_5c, 0x93_95_91, 0x60_60_60, 0x69_6c_63, 0x56_55_50, 0x84_85_81, 0x75_74_70, 0x72_64_54,
    0x97_9f_a4, 0x5f_61_62,
];

const sides = [-1, 1];

const masonry = (builder, w, top, tint = chalk) => {
    buildElevation(builder, {
        z: 0.022,
        w,
        base: -0.195,
        h: top + 0.203,
        width: 0,
        height: 0,
        tile: wallFinish.whiteBrick,
        color: tint,
    });

    builder.box(builder.matte, concrete, 0, -0.331, 0.041, w, 0.264, 0.063);
};

const doors = (builder, w, h, tint, index) => {
    const {box, metal, level} = builder;
    box(metal, black, 0, h * 0.5, 0.062, w + 0.142, h + 0.074, 0.107);

    for (const s of sides) {
        box(metal, tint, w * 0.249 * s, h * 0.5, 0.115, w * 0.491, h, 0.048);
    }

    level(146);
    const latch = index % 3 === 0 ? 0.73 : 0.085;
    box(metal, iron, latch, 1.013, 0.152, 0.229, 0.147, 0.061);

    if (index % 3 === 0) {
        for (const x of [0.157, w * 0.5 - 0.236]) {
            box(metal, black, x, 0.958, 0.146, 0.023, 1.784, 0.026);
        }

        box(metal, black, w * 0.251 - 0.047, 1.854, 0.146, w * 0.5 - 0.375, 0.028, 0.027);
        box(metal, black, w * 0.251 - 0.047, 0.097, 0.146, w * 0.5 - 0.375, 0.028, 0.027);
    }

    for (const s of sides) {
        for (const y of [0.277, h - 0.307]) {
            box(metal, iron, w * 0.493 * s, y, 0.159, 0.068, 0.211, 0.075);
        }
    }

    if (index % 4 === 0) {
        box(metal, concrete, 0.059, h + 0.159, 0.146, 0.412, 0.153, 0.102);
        box(metal, 0xf6_f0_d7, 0.059, h + 0.145, 0.211, 0.357, 0.101, 0.038);
    }

    level();
};

const office = (builder, w) => {
    const {box, matte, metal, rod, level} = builder;
    box(metal, black, 0, 1.121, 0.066, 1.258, 2.31, 0.102);
    box(metal, red, 0, 1.104, 0.136, 1.174, 2.24, 0.073);
    box(metal, iron, 0.398, 1.118, 0.191, 0.081, 0.217, 0.078);
    box(metal, iron, -0.338, 2.416, 0.673, w + 0.507, 0.096, 1.438, 0, 0.098);

    for (const x of [-1.76, 1.092]) {
        rod(metal, iron, [x, 1.793, 0.073], [x, 2.371, 1.148], 0.062);
    }

    box(matte, 0x71_48_34, -1.554, 1.514, 0.067, 1.563, 0.975, 0.125);
    level(117);

    for (const [x, y, a] of [
        [-0.381, -0.195, -0.017],
        [-0.016, 0.138, 0],
        [0.248, -0.193, -0.094],
        [0.519, 0.176, 0.117],
        [0.477, -0.268, 0.038],
        [-0.587, 0.159, -0.075],
    ]) {
        box(matte, 0xdb_d6_c3, x - 1.554, 1.512 + y, 0.136, 0.237, 0.316, 0.012, 0, 0, a);
    }

    box(matte, 0xec_e4_d3, -0.331, 1.576, 0.183, 0.327, 0.416, 0.024);
    box(metal, black, 0, 2.277, 0.174, 0.198, 0.183, 0.116);
    level();
};

const front = (builder, n, s, plot, key, isOffice) => {
    const {box, metal, matte, level, ground, pose} = builder;
    const {w, l, height} = plot;
    const z = l / 2;
    const depth = plot.back ? z : l;
    const step = w / n;
    const rise = plot.back ? 0.351 : 0.223;
    const width = Math.min(step - 0.374, 2.983);
    const tilt = Math.atan2(rise, depth);

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n / 2) * step;
        const idx = key * 17 + i * 5 + (s === 1 ? 2 : 6);
        const y = ground(s * u, 0);
        const base = ground(s * u, s * z) - y;
        const eave = height - rise + 0.037 * Math.sin(idx);
        const painted = isOffice && s > 0;
        const staff = painted && key === 13 && i === n - 1;
        let tint = primer[idx % primer.length];

        if (painted) {
            tint = key === 13 ? red : green;
        }

        const roof = painted ? 0x94_99_9a : sheets[(idx + Math.floor(i / 3)) % sheets.length];

        pose(s * u, y, s * z, s === 1 ? 0 : Math.PI, () => {
            box(matte, chalk, 0, eave / 2 - 0.329, -depth / 2, step + 0.003, eave + 0.654, depth);
            masonry(builder, step, eave);

            box(
                metal,
                roof,
                0,
                eave + 0.161 + rise / 2,
                -depth / 2 + 0.116,
                step + 0.019,
                0.157,
                Math.hypot(depth, rise) + 0.375,
                0,
                tilt,
            );

            box(metal, iron, 0, eave + 0.054, 0.243, step + 0.013, 0.175, 0.094);

            if (staff) {
                office(builder, step);
            } else {
                pose(0, base, 0.024, 0, () =>
                    doors(
                        builder,
                        width,
                        Math.min(eave - 0.282 - base, 2.229 + 0.068 * (i % 3)),
                        tint,
                        idx,
                    ),
                );
            }

            if ((i * 3 + key) % 5 === 0) {
                box(
                    metal,
                    iron,
                    -step * 0.297,
                    height + 0.432,
                    -depth * 0.863,
                    0.172,
                    0.729,
                    0.158,
                );

                box(
                    metal,
                    0x74_73_67,
                    -step * 0.297,
                    height + 0.848,
                    -depth * 0.863,
                    0.252,
                    0.106,
                    0.236,
                );
            }

            level(201);

            for (const sign of sides) {
                box(
                    metal,
                    roof,
                    step * 0.428 * sign,
                    eave + 0.244 + rise / 2,
                    -depth / 2 + 0.118,
                    0.046,
                    0.039,
                    depth + 0.343,
                    0,
                    tilt,
                );
            }

            level();
        });
    }
};

const endWall = (builder, plot, s) => {
    const {w, l, height, back} = plot;
    const rise = back ? 0.351 : 0.223;
    const eave = height - rise;
    const x = (s * w) / 2;
    const y = builder.ground(x, 0);
    const d = l / 2;
    const a = back ? 0 : s * d;

    builder.pose(x, y, 0, -s * Math.PI * 0.5, () => {
        masonry(builder, l, eave + 0.049);

        const eaves = [
            [-d, eave, 0.043],
            [d, eave, 0.043],
        ];

        const ridge = [
            [a, height + 0.122, 0.043],
            [a, height + 0.122, 0.043],
        ];

        builder.skin(builder.matte, chalk, [eaves, ridge]);

        for (const u of [-d, d]) {
            if (u !== a) {
                builder.rod(
                    builder.metal,
                    iron,
                    [a, height + 0.14, 0.096],
                    [u, eave + 0.104, 0.096],
                    0.177,
                    0.107,
                );
            }
        }

        builder.box(builder.matte, 0x93_6b_55, 0, 0.046, 0.058, l, 0.201, 0.058);
        builder.level(168);

        for (const u of [-d + 0.417, d - 0.442]) {
            builder.box(builder.metal, iron, u, eave * 0.466, 0.061, 0.101, eave + 0.34, 0.116);
        }

        builder.level();
    });
};

// each garage floor follows its own threshold. The two sides can have different bay widths
export const buildRows = (builder, plot, key, isOffice = false) => {
    front(builder, plot.front, 1, plot, key, isOffice);

    if (plot.back) {
        front(builder, plot.back, -1, plot, key, isOffice);
    } else {
        const {w, l, height} = plot;
        const n = Math.ceil(w / 8.51);
        const step = w / n;

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - n / 2) * step;

            builder.pose(x, builder.ground(x, 0), -l / 2, Math.PI, () => {
                builder.box(builder.matte, chalk, 0, height - 0.094, -0.126, step, 0.437, 0.241);
                masonry(builder, step, height + 0.057, key >= 11 ? 0xb7_94_7b : chalk);
            });
        }
    }

    for (const s of sides) {
        endWall(builder, plot, s);
    }
};
