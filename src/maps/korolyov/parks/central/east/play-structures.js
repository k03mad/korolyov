import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xf9_d9_ac;
const brick = 0xb1_41_28;
const roof = 0x8b_3c_2a;
const wood = 0x9c_69_41;
const oak = 0x70_46_2c;
const stone = 0xc4_bd_a9;
const cream = 0xf2_e5_cb;
const silverTone = 0x9b_98_91;
const blackRod = 0x36_30_2b;
const iron = 0x64_59_4b;
const shade = 0x28_1d_1b;
const steel = 0xcb_d1_d2;
const red = 0xbc_29_22;

const opening = (builder, x, y, z, w, h, top = chalk) => {
    const r = w * 0.5;
    const Y = y + h - r;
    builder.box(builder.matte, shade, x, (y + Y) * 0.5, z, w, Y - y, 0.037);

    const rim = extra =>
        Array.from({length: 15}, (_, j) => {
            const a = PI * (1 - j / 14),
                k = r + extra;

            return [x + k * Math.cos(a), Y + k * Math.sin(a), z + 0.033];
        });

    builder.skin(builder.matte, shade, [
        rim(0).map(([pointX, , pointZ]) => [pointX, Y - 0.008, pointZ]),
        rim(0),
    ]);

    for (const s of sides) {
        builder.box(
            builder.matte,
            top,
            x + s * (r + 0.062),
            (y + Y) * 0.5,
            z + 0.027,
            0.123,
            Y - y,
            0.154,
        );
    }

    builder.level(198);

    for (let i = 0; i < 11; i++) {
        const a = (PI * i) / 11 + PI / 22;
        const R = r + 0.068;

        builder.box(
            builder.matte,
            i % 3 ? top : 0xc9_97_6b,
            x + R * Math.cos(a),
            Y + R * Math.sin(a),
            z + 0.036,
            0.146,
            0.254 * r + 0.009,
            0.148,
            0,
            0,
            a,
        );
    }

    builder.level();
};

const cap = (builder, r, h) => {
    const corner = r * Math.SQRT2;

    for (let i = 0; i < 7; i++) {
        const b = corner * (1 - 0.132 * i);
        const color = i % 2 ? roof : 0x9d_47_3a;
        const a = corner * 0.158;

        builder.drum(
            builder.matte,
            color,
            0,
            h * ((i + 0.5) / 7),
            0,
            b,
            h * 0.173,
            Math.max(0.083, b - a),
            4,
            PI * 0.25,
        );

        builder.drum(
            builder.metal,
            0x60_35_2c,
            0,
            h * (i / 7) - 0.013,
            0,
            b,
            0.079,
            b - 0.029,
            4,
            PI * 0.25,
        );
    }

    builder.drum(builder.metal, iron, 0, h + 0.016, 0, 0.112, 0.419, 0.03, 8);
};

const tower = (builder, x, z, high, small = false) => {
    const {box, pose} = builder;
    const r = small ? 1.289 : 1.415;

    pose(x, 0, z, 0, () => {
        box(builder.limeBrick, chalk, 0, high * 0.5 - 0.056, 0, 2 * r, high + 0.11, 2 * r);
        box(builder.brick, brick, 0, 0.392, 0, 2 * r + 0.087, 1.176, 2 * r + 0.087);
        box(builder.brick, brick, 0, 2.369, 0, 2 * r + 0.091, 0.311, 2 * r + 0.09);
        box(builder.matte, oak, 0, high - 0.12, 0, 2 * r + 0.273, 0.196, 2 * r + 0.273);

        for (let i = 0; i < 4; i++) {
            pose(0, 0, 0, PI * i * 0.5, () => {
                opening(builder, 0, 0.024, r + 0.074, 0.652, 1.274, chalk);

                if ((small && i === 0) || (!small && i === 1)) {
                    opening(builder, 0, small ? 2.135 : 3.789, r + 0.051, 0.961, 1.632);

                    box(
                        builder.metal,
                        iron,
                        0,
                        small ? 2.132 : 3.785,
                        r + 0.14,
                        1.031,
                        0.076,
                        0.326,
                    );
                } else if (small) {
                    opening(builder, 0, 2.817, r + 0.052, 0.449, 0.786);
                } else {
                    opening(builder, 0, 3.661, r + 0.032, 0.478, 0.867);
                    box(builder.matte, oak, 0, 3.628, r + 0.14, 0.686, 0.108, 0.379);
                }
            });
        }

        pose(0, high, 0, 0, () => cap(builder, r + 0.372, small ? 2.082 : 2.726));
    });
};

const chute = (builder, h, len) => {
    const points = Array.from({length: 22}, (_, j) => {
        const t = j / 21;

        return [
            0.176 + (h - 0.184) * (0.928 * (1 - t * t * (3 - 2 * t)) + 0.072 * (1 - t)),
            len * t,
        ];
    });

    const lid = (x, dh) => points.map(([y, z]) => [x, y + dh, z]);
    builder.skin(builder.metal, steel, [lid(-0.514, 0), lid(0.514, 0)]);

    for (const s of sides) {
        builder.skin(builder.metal, oak, [lid(0.508 * s, -0.019), lid(0.508 * s, 0.334)]);
        builder.line(builder.matte, wood, lid(0.518 * s, 0.338), 0.079, 0.089);
        builder.line(builder.metal, iron, lid(0.511 * s, -0.026), 0.089, 0.084);

        for (const i of [4, 9, 15, 20]) {
            const [y, z] = points[i];

            builder.box(
                builder.matte,
                wood,
                s * 0.546,
                y * 0.5 - 0.091,
                z,
                0.142,
                y + 0.228,
                0.146,
            );
        }
    }
};

const balcony = (builder, x, z, width, a = 0) => {
    builder.pose(x, 0, z, a, () => {
        const n = Math.ceil(width / 0.346);

        for (const s of sides) {
            builder.box(builder.matte, oak, s * width * 0.5, 1.604, 0, 0.178, 3.592, 0.189);
            builder.box(builder.matte, brick, s * width * 0.5, 3.466, 0, 0.197, 0.167, 0.217);
        }

        for (let i = 0; i < n; i++) {
            builder.box(
                builder.matte,
                i % 2 ? wood : 0xb9_84_4b,
                width * ((i + 0.5) / n - 0.5),
                2.842,
                0,
                width / n - 0.033,
                1.14,
                0.097,
            );
        }

        for (const y of [2.414, 3.193]) {
            builder.box(builder.matte, oak, 0, y, 0.09, width, 0.114, 0.163);
        }
    });
};

const surrounding = (builder, x, z, width, angle) => {
    const {box} = builder;

    builder.pose(x, 0, z, angle, () => {
        box(builder.brick, brick, 0, 0.327, 0, width, 0.951, 0.323);
        box(builder.matte, 0xbb_75_58, 0, 0.817, 0, width + 0.087, 0.137, 0.386);

        for (const s of sides) {
            box(builder.limeBrick, chalk, s * (width * 0.5 - 0.189), 0.779, 0, 0.468, 1.842, 0.504);
            box(builder.brick, brick, s * (width * 0.5 - 0.189), 1.717, 0, 0.542, 0.194, 0.551);
        }
    });
};

export const buildCentralParkPlayFort = builder => {
    const {box, pose} = builder;
    tower(builder, -2.628, -0.106, 5.637);
    tower(builder, 2.218, 0.331, 4.728, true);
    box(builder.limeBrick, chalk, -0.513, 1.715, -0.039, 2.629, 3.739, 2.157);
    box(builder.brick, brick, -0.55, 0.379, -0.063, 2.376, 1.183, 2.312);
    box(builder.brick, brick, -0.441, 2.371, -0.055, 2.65, 0.313, 2.438);
    opening(builder, -0.227, 0.041, 1.127, 0.787, 1.513);
    opening(builder, -0.189, 2.854, 1.104, 0.47, 0.624);

    for (let i = 0; i < 4; i++) {
        box(builder.limeBrick, chalk, -1.082 + i * 0.569, 3.755, -0.026, 0.351, 0.634, 2.147);
    }

    pose(-3.967, 0, -0.106, PI * 0.5, () => chute(builder, 3.786, 6.927));
    pose(2.216, 0, 1.584, 0, () => chute(builder, 2.157, 5.648));
    box(builder.matte, wood, 0.052, 2.176, -2.73, 7.099, 0.244, 2.77);

    for (const s of sides) {
        balcony(builder, 3.464 * s, -2.652, 2.588, PI * 0.5);
        balcony(builder, 2.036 * s, -4.133, 2.863);
    }

    for (const s of sides) {
        surrounding(builder, 2.288 + s * 2.813, 3.142, 3.283, 0);
        surrounding(builder, s * 7.119, -0.964, 8.314, PI * 0.5);
        surrounding(builder, 7.034 * s, -5.452, 3.677, 0);
        surrounding(builder, 2.204 + s * 0.936, 5.267, 4.314, PI * 0.5);

        builder.rod(
            builder.matte,
            wood,
            [s * 0.659, 2.039, -4.069],
            [s * 0.659, -0.029, -8.151],
            0.146,
            0.167,
        );

        builder.rod(
            builder.metal,
            oak,
            [s * 0.638, 2.896, -4.215],
            [s * 0.638, 1.063, -8.094],
            0.117,
        );
    }

    // staircase runs down behind the towers
    for (let i = 0; i < 12; i++) {
        const t = i / 11;
        box(builder.matte, wood, 0, 2.164 - 2.053 * t, -4.059 - 3.871 * t, 1.408, 0.16, 0.371);

        for (const s of sides) {
            box(
                builder.matte,
                oak,
                s * 0.686,
                2.524 - 1.93 * t,
                -4.069 - 3.891 * t,
                0.065,
                0.779,
                0.071,
            );
        }
    }

    for (let i = 0; i < 4; i++) {
        const x = 8.912,
            z = 1.453 + i * 0.769;

        pose(
            x,
            builder.ground(x, z),
            z,
            -PI * 0.5 + 0.132 * i,
            () =>
                buildBicycle(
                    builder,
                    builder.metal,
                    [0xde_ac_2d, 0x36_88_87, 0xdb_4d_32, 0xc5_58_85][i],
                    false,
                    true,
                ),
            0.78,
        );
    }

    builder.box(builder.metal, iron, 9.043, 0.338, 2.779, 0.097, 0.097, 3.889);

    for (const z of [0.931, 4.517]) {
        builder.box(builder.metal, iron, 9.044, 0.16, z, 0.096, 0.568, 0.099);
    }
};

const path = (t, u, y) => {
    const a = PI * 1.729 * t,
        r = 1.55 + u;

    return [2.11 + r * Math.sin(a), 0.219 + (1 - t) * 2.488 + y, 1.863 - r * Math.cos(a)];
};

const route = (r, h) => Array.from({length: 52}, (_, i) => path(i / 51, r, h));

const slide = builder => {
    const profile = [
        [-0.472, 0.448],
        [-0.456, 0.275],
        [-0.364, 0.086],
        [-0.297, 0.03],
        [0.297, 0.03],
        [0.364, 0.086],
        [0.456, 0.275],
        [0.472, 0.448],
    ];

    builder.skin(
        builder.metal,
        steel,
        profile.map(([u, y]) => route(u, y)),
    );

    for (const s of sides) {
        builder.line(builder.metal, stone, route(s * 0.471, 0.451), 0.045, 0.049, 6);
    }

    for (const t of [0.135, 0.46, 0.73, 0.92]) {
        const [x, h, z] = path(t, 0, 0.006);
        builder.drum(builder.metal, iron, x, h * 0.5 - 0.09, z, 0.066, h + 0.193, 0.079, 6);
    }
};

export const buildCentralParkOrbitPlayground = builder => {
    const {box, drum, rod, metal, matte} = builder;

    const brown = 0x58_42_32,
        ink = 0x37_32_30;

    for (const x of [-3.187, -1.272, 1.994]) {
        for (const z of [-1.614, 0.945]) {
            drum(metal, ink, x, 1.83, z, 0.07, 4.433, 0.069, 8);

            for (const h of [0.354, 1.193, 1.864, 2.795, 3.832]) {
                drum(metal, brick, x, h, z, 0.112, 0.105, 0.112, 8);
            }

            builder.orb(matte, 0xe5_64_3e, x, 4.074, z, 0.186, 0.182, 0.181, 7);

            builder.line(
                metal,
                silverTone,
                [
                    [x, 3.978, z],
                    [x + 0.211, 4.563, z - 0.217],
                    [x + 0.439, 4.771, z - 0.362],
                ],
                0.051,
            );
        }
    }

    box(matte, brown, 0.456, 2.596, -0.344, 3.061, 0.177, 2.443);
    box(matte, brown, -2.416, 1.864, -0.344, 1.82, 0.149, 2.46);

    for (const s of sides) {
        const z = s > 0 ? 0.949 : -1.612;

        for (const h of [2.721, 3.833]) {
            box(metal, ink, 0.355, h, z, 3.175, 0.087, 0.078);
        }

        for (let j = 0; j < 14; j++) {
            box(metal, iron, -1.058 + 0.216 * j, 3.279, z, 0.04, 1.101, 0.039);
        }
    }

    box(matte, 0x42_2c_2a, 1.168, 2.131, 1.011, 1.719, 3.502, 0.16);

    for (let i = 0; i < 13; i++) {
        const x = 1.159 + 0.58 * Math.sin(i * 2.444),
            y = 0.513 + i * 0.231;

        const tone = [red, 0x7d_99_52, 0xd7_8e_58, 0xb4_b3_b0][i % 4];
        builder.orb(matte, tone, x, y, 1.13, 0.098, 0.067, 0.081, 6);
        builder.orb(metal, ink, x, y, 1.207, 0.018, 0.018, 0.014, 5);
    }

    builder.panel(builder.letters('12'), cream, -2.281, 3.246, 0.116, 0.787, 0.855);
    box(metal, red, -2.218, 3.259, 0.021, 1.487, 1.285, 0.124);
    slide(builder);

    for (const s of sides) {
        const pts = Array.from({length: 14}, (_, j) => {
            const t = j / 13;

            return [
                -2.262 + s * 0.427,
                1.904 - 1.72 * (1 - Math.cos(t * PI)) * 0.5,
                0.826 + 4.614 * t,
            ];
        });

        builder.line(
            matte,
            red,
            pts.map(([x, y, z]) => [x, y + 0.161, z]),
            0.093,
            0.138,
            6,
        );

        builder.skin(matte, red, [pts.map(([x, y, z]) => [x, y + 0.161, z]), pts]);

        if (s === 1) {
            builder.skin(matte, red, [pts, pts.map(([x, y, z]) => [x - 0.851, y, z])]);
        }
    }

    for (const x of [-8.641, -5.838]) {
        drum(metal, iron, x, 1.482, -1.343, 0.076, 3.364, 0.074, 8);
        builder.orb(matte, red, x, 3.237, -1.341, 0.14, 0.133, 0.141, 7);

        for (const s of sides) {
            rod(metal, brown, [x, 3.14, -1.342], [x + 0.338 * s, -0.297, 1.977], 0.057);
        }
    }

    box(metal, blackRod, -5.99, 3.168, -1.346, 5.727, 0.079, 0.077);

    for (let j = 0; j < 10; j++) {
        const y = 0.16 + 0.295 * j,
            z = 1.633 - (2.853 * j) / 10;

        rod(matte, j % 2 ? red : brick, [-8.574, y, z], [-3.243, y, z], 0.044);
    }

    for (let j = 0; j < 11; j++) {
        const x = -8.472 + j * 0.495;
        rod(matte, ink, [x, 0.055, 1.749], [x, 3.166, -1.364], 0.039);
    }
};
