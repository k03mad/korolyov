import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const steel = 0x9c_a4_a7;
const trim = 0xe6_e5_e0;
const panel = 0xd2_d3_d0;
const zinc = 0x74_78_7b;
const blue = 0x52_65_81;
const dark = 0x47_49_47;
const top = 8.273;
const level = 3.576;

const siding = (builder, w, h, base, x, color = panel) => {
    buildElevation(builder, {x, w, z: 0.023, base, h, color, tile: wallFinish.siding, width: 0});
};

const pane = (builder, x, y, barred = false) => {
    const {box, metal} = builder;
    box(builder.matte, trim, x, y, 0.078, 1.324, 2.025, 0.122);
    box(builder.glass, 0x69_76_7b, x, y, 0.151, 1.173, 1.856, 0.05);
    box(metal, trim, x, y + 0.51, 0.194, 1.197, 0.079, 0.065);
    box(metal, trim, x, y - 0.208, 0.194, 0.074, 1.428, 0.067);
    box(metal, zinc, x, y - 1.026, 0.117, 1.385, 0.062, 0.308, 0, 0.118);

    if (barred) {
        builder.level(98);

        for (let i = -4; i <= 4; i++) {
            builder.rod(
                metal,
                steel,
                [x + i * 0.031, y - 0.931, 0.248],
                [x + 0.144 * i, y + 0.893, 0.248],
                0.022,
            );
        }

        box(metal, steel, x, y - 0.917, 0.247, 1.286, 0.046, 0.039);
        box(metal, steel, x, y + 0.892, 0.247, 1.286, 0.046, 0.039);
        builder.level();
    }
};

const serviceDoor = (builder, x, base, w) => {
    const {box, metal, matte} = builder;
    box(matte, dark, x, base + 1.162, 0.097, w + 0.126, 2.336, 0.125);
    box(metal, 0x92_98_95, x, base + 1.124, 0.171, w, 2.231, 0.068);
    box(metal, dark, x + w * 0.29, base + 1.002, 0.249, 0.169, 0.049, 0.099);
    box(metal, zinc, x, base + 2.464, 0.604, w + 0.791, 0.126, 1.316, 0, 0.078);
    box(metal, steel, x, base + 2.338, 1.219, w + 0.789, 0.178, 0.083);
    box(builder.concrete, 0xa7_a2_9c, x, base - 0.474, 0.414, w + 0.544, 0.939, 0.804);
    box(builder.concrete, 0xb7_b0_aa, x, base - 0.561, 0.918, w + 0.547, 0.742, 0.33);
    box(builder.lamp, builder.light(0xff_f0_d7), x, base + 2.301, 0.166, 0.307, 0.083, 0.194);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            zinc,
            [x + s * w * 0.607, base + 1.808, 0.098],
            [x + s * w * 0.607, base + 2.324, 1.093],
            0.044,
        );
    }
};

const wall = (builder, w) => {
    builder.box(builder.matte, 0x76_73_73, 0, -0.294, 0.014, w, 1.584, 0.101);
    siding(builder, w, level * 2, 0.475, 0);
    siding(builder, w, top - 0.475 - level * 2, 0.475 + level * 2, 0, blue);
    builder.box(builder.metal, zinc, 0, top, 0.045, w + 0.245, 0.117, 0.369);

    for (const s of [-1, 1]) {
        for (const x of [w * 0.5 - 0.091, w * 0.192]) {
            builder.box(
                builder.metal,
                trim,
                s * x,
                top * 0.5 + 0.249,
                0.054,
                0.084,
                top - 0.394,
                0.051,
            );
        }
    }
};

const facade = (builder, w, d) => {
    wall(builder, w);
    const step = w / 6.461;

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * step;
        pane(builder, x, 0.475 + 1.5 * level);

        if (i !== 2 && i !== 3) {
            pane(builder, x, 0.475 + level * 0.5, true);
        }
    }

    const y = builder.ground(1.333, -d - 0.772) + 0.339;
    serviceDoor(builder, -1.333, y, 1.226);
    builder.box(builder.matte, trim, 1.375, 2.581, 0.054, 0.838, 0.724, 0.139);
    builder.box(builder.glass, 0x4c_56_5d, 1.375, 2.581, 0.135, 0.712, 0.605, 0.057);

    for (const s of [-1, 1]) {
        builder.drum(builder.metal, steel, s * (w * 0.5 - 0.366), 4.057, 0.162, 0.083, 7.569);
    }
};

const machineRoom = (builder, w, d) => {
    const x = w - 2.412,
        z = -d + 3.076;

    const {box, metal, matte} = builder;
    box(matte, steel, x, 9.074, z, 4.432, 2.329, 5.604);

    builder.pose(x, 0, z - 2.808, PI, () => {
        siding(builder, 4.431, 2.021, top, 0, 0xbf_c4_c6);
        box(matte, dark, 0, 9.24, 0.061, 1.174, 1.135, 0.087);

        for (let i = 0; i < 10; i++) {
            box(metal, zinc, 0, 8.744 + 0.107 * i, 0.163, 1.131, 0.062, 0.132, 0, 0.254);
        }
    });

    builder.pose(x + 2.216, 0, z, -PI / 2, () => siding(builder, 5.604, 2.021, top, 0, steel));
    box(metal, zinc, x, 10.302, z, 4.529, 0.103, 5.752);
    builder.level(302);
    box(metal, zinc, x - 2.595, 9.928, z + 1.031, 0.051, 3.771, 0.061);
    box(metal, zinc, x - 2.004, 11.781, z + 1.031, 2.782, 0.029, 0.032);

    for (let i = 0; i < 9; i++) {
        box(metal, zinc, x - 3.211 + i * 0.294, 11.782, z + 1.031, 0.021, 0.022, 1.163 - 0.083 * i);
    }

    builder.level();
};

const buildUtilities = builder => {
    const {box, metal, matte, drum, rod, pose} = builder;
    const at = (x, z, draw) => pose(x, builder.ground(x, z), z, 0, draw);

    at(-0.893, -10.492, () => {
        box(builder.concrete, 0xa2_95_80, 0, 0.146, 0, 1.596, 0.574, 0.846);
        box(metal, 0x91_85_64, 0, 0.984, 0, 1.543, 1.153, 0.793);
        box(metal, zinc, 0, 1.574, 0, 1.618, 0.081, 0.832);
        box(metal, dark, 0, 1.014, -0.407, 0.025, 1.048, 0.025);

        for (const s of [-1, 1]) {
            rod(metal, dark, [0.264 * s, 1.591, 0], [0.264 * s, 2.038, 0], 0.062);
            box(metal, 0xb5_b7_aa, 0.247 * s, 2.206, 0, 0.384, 0.42, 0.338);
        }
    });

    at(-6.524, -10.528, () => {
        box(builder.concrete, 0x9b_97_92, 0, 4.103, 0, 0.23, 8.489, 0.278);

        for (const y of [2.148, 6.467, 7.867]) {
            box(metal, dark, 0, y, 0, 0.78, 0.062, 0.36);

            for (const s of [-1, 1]) {
                drum(matte, dark, s * 0.292, y + 0.127, 0, 0.063, 0.193);
            }
        }
    });

    const base = builder.ground(-6.524, -10.528);
    builder.level(126);

    for (const s of [-1, 1]) {
        const wire = Array.from({length: 11}, (_, i) => {
            const t = i * 0.1;

            return [
                -6.524 + 0.286 * s + (1.473 - 0.286 * s) * t,
                (base + 7.976) * (1 - t) + 7.573 * t - 3.917 * t * (1 - t),
                -10.527 + t * 3.274,
            ];
        });

        builder.line(matte, dark, wire, 0.026, 0.026, 4);
    }

    builder.level();

    at(12.845, 8.071, () => {
        drum(builder.concrete, zinc, 0, 0.243, 0, 0.482, 0.684);
        drum(metal, steel, 0, 13.239, 0, 0.329, 26.546, 0.197);

        for (let i = 0; i < 3; i++) {
            pose(0, 0, 0, (i * PI * 2) / 3, () => {
                for (const y of [22.45, 24.343, 25.431]) {
                    box(metal, zinc, 0, y, 0.399, 0.093, 0.092, 0.648);
                }

                box(metal, 0xb8_bf_c2, 0, 24.104, 0.616, 0.392, 3.985, 0.184);
            });
        }

        builder.level(155);

        for (const s of [-1, 1]) {
            box(metal, zinc, s * 0.174, 13.443, -0.402, 0.039, 25.768, 0.047);
        }

        for (let i = 0; i < 77; i++) {
            box(metal, zinc, 0, 1.078 + 0.329 * i, -0.41, 0.379, 0.028, 0.034);
        }

        builder.level();
    });
};

export const buildRailwayOffice = (builder, {w, l}) => {
    const d = l * 0.5;
    const u = w * 0.5;
    const {box, metal, pose} = builder;
    box(builder.matte, panel, 0, top / 2 - 0.584, 0, w, top + 1.152, l);
    box(metal, zinc, 0, top + 0.036, 0, w + 0.212, 0.129, l + 0.342);
    pose(0, 0, -d, PI, () => facade(builder, w, d));

    pose(u, 0, 0, -PI / 2, () => {
        wall(builder, l);
        pane(builder, -3.517, 5.85);
        serviceDoor(builder, 3.775, builder.ground(u + 0.721, -3.775) + 0.421, 1.701);
    });

    pose(-u, 0, 0, PI / 2, () => {
        wall(builder, l);

        for (const x of [-4.337, 0, 4.337]) {
            pane(builder, x, 2.29);
            pane(builder, x, 5.85);
        }
    });

    pose(0, 0, d, 0, () => {
        wall(builder, w);

        buildElevation(builder, {
            w: w - 1.31,
            n: 5,
            rows: 2,
            z: 0.064,
            base: 0.475,
            h: level,
            height: 1.877,
            width: 1.224,
            kind: wallStyle.transom,
            tile: wallFinish.siding,
            color: panel,
        });
    });

    machineRoom(builder, u, d);
    buildUtilities(builder);
};
