import {buildBicycle} from '../../traffic/cyclists/bicycle.js';

const {PI} = Math,
    sides = [-1, 1];

const wood = 0xb6_71_34;
const board = 0x9b_58_2a;
const edge = 0xd3_94_4e;
const zinc = 0xd3_d9_d7;
const iron = 0x44_45_41;
const coal = 0x34_32_33;
const black = 0x20_21_26;
const blue = 0x34_7b_d3;
const purple = 0x90_62_bb;
const brick = 0xbd_51_49;
const clay = 0xdf_89_60;
const salmon = 0xc5_5b_70;
const white = 0xe6_e1_d5;

// colourful rubber tiles are draped over the terrain under each play island
const tile = (builder, x, z, u, v, tone) => {
    const n = Math.max(2, Math.ceil((u - x) * 0.47));
    const m = Math.max(2, Math.ceil((v - z) * 0.47));
    const rows = [];

    for (let i = 0; i <= m; i++) {
        const row = [];

        for (let j = 0; j <= n; j++) {
            const a = x + (j * (u - x)) / n,
                b = v - (i * (v - z)) / m;

            row.push([a, builder.ground(a, b) + 0.047, b, a, b]);
        }

        rows.push(row);
    }

    builder.skin(builder.matte, tone, rows);
};

const pole = (builder, x, z, h, bottom = -0.312, r = 0.103) => {
    const {drum, matte, metal} = builder;
    drum(matte, wood, x, (h + bottom) * 0.5, z, r, h - bottom, r, 9);
    drum(metal, iron, x, h, z, r + 0.016, 0.041, r + 0.014, 8);

    if (bottom < 0) {
        drum(metal, zinc, x, 0.086, z, r + 0.021, 0.765, r + 0.019, 8);
    }
};

// the bend follows the tangent of each segment. The mouth is open at the bottom with a flared lip
const spiral = (builder, direction, h, turn, side) => {
    const {skin, rod, drum, metal} = builder;
    const n = 33;

    const point = t => {
        const a = direction + side * turn * t,
            r = 2.507;

        const x = (r + 1.293) * Math.cos(direction) - r * Math.cos(a);
        const z = (r + 1.293) * Math.sin(direction) - r * Math.sin(a);
        const drop = h - 0.893;
        return [x, h - drop * t, z, Math.sin(a) * side, -Math.cos(a) * side, drop / (r * turn)];
    };

    const rings = [];

    const arc = (a, r, open = 0) => {
        const [x, y, z, dx, dz, b] = a;
        const m = Math.sqrt(1 + b * b);

        return Array.from({length: 17}, (_, j) => {
            const theta = open + ((2 * PI - 2 * open) * j) / 16;

            const u = r * Math.sin(theta),
                v = r * Math.cos(theta);

            return [x - dz * u + (dx * b * v) / m, y + v / m, z + dx * u + (dz * b * v) / m];
        });
    };

    const collar = (pt, r = 0.577) => {
        const [x, y, z, dx, dz, b] = pt;
        const rim = t => arc([x + dx * t, y - b * t, z + dz * t, dx, dz, b], r);
        skin(metal, 0x74_7c_7e, [rim(-0.056), rim(0.056)]);
    };

    for (let j = 0; j <= n; j++) {
        const v = point(j / n);
        rings.push(arc(v, 0.547));

        if (j % 4 === 0) {
            collar(v);
        }

        if (j === 15 || j === 28) {
            drum(
                metal,
                0x6a_71_6e,
                v[0],
                (v[1] - 0.719) * 0.5,
                v[2],
                0.109,
                v[1] - 0.242,
                0.097,
                8,
            );

            for (const s of sides) {
                rod(
                    metal,
                    iron,
                    [v[0], v[1] - 1.033, v[2]],
                    [v[0] + s * 0.338 * v[4], v[1] - 0.357, v[2] - s * 0.338 * v[3]],
                    0.066,
                );
            }
        }
    }

    skin(metal, zinc, rings);
    const [x, y, z, dx, dz] = point(1);

    const lips = [
        [0, y, 0.251, 0.021],
        [0.231, y - 0.037, 0.154, 0.241],
        [0.43, y - 0.072, 0.05, PI * 0.411],
        [0.614, y - 0.084, 0, PI * 0.557],
        [1.618, y - 0.097, 0, PI * 0.621],
        [1.774, y - 0.093, 0, PI * 0.637],
    ].map(([l, Y, b, open]) => arc([x + l * dx, Y, z + l * dz, dx, dz, b], 0.551, open));

    skin(metal, 0xb6_b8_b2, lips);

    for (const k of [0, 16]) {
        builder.line(
            metal,
            0x73_76_76,
            lips.map(r => r[k]),
            0.057,
            0.05,
            6,
        );
    }

    collar(point(1));
};

const netTower = builder => {
    const {box, metal, matte} = builder;

    for (const h of [1.617, 4.543, 7.438]) {
        box(matte, board, 0, h, 0, 2.964, 0.157, 2.968);

        if (h === 7.438) {
            box(metal, iron, 0, h + 0.081, 0, 3.073, 0.105, 3.051);
        }
    }

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * PI * 0.5, () => {
            pole(builder, -1.364, 1.376, 7.519);
            pole(builder, 0, 1.366, 7.478, 1.637, 0.064);

            for (const y of [1.791, 4.381, 4.851, 7.251]) {
                box(metal, zinc, 0, y, 1.446, 2.976, 0.066, 0.094);
            }

            for (const y of [3.052, 6.065]) {
                for (const x of [-1.374, -0.501, 0.443, 1.388]) {
                    box(metal, white, x, y, 1.468, 0.067, 2.599, 0.086);
                }

                builder.level(142);

                for (let j = 1; j <= 14; j++) {
                    box(metal, zinc, 0, y + 0.171 * (j - 7.5), 1.457, 2.722, 0.013, 0.024);
                }

                for (let j = 1; j <= 18; j++) {
                    box(metal, 0x8e_93_8f, (j - 9.5) * 0.148, y, 1.433, 0.013, 2.494, 0.017);
                }

                builder.level();
            }

            if (i !== 0) {
                for (let k = 0; k < 6; k++) {
                    box(matte, board, -1.225 + k * 0.493, 0.801, 1.36, 0.442, 1.482, 0.066);
                }
            }
        });
    }

    for (let i = 0; i < 10; i++) {
        box(matte, wood, 0, 1.768 + 0.283 * i, 0.854 - i * 0.178, 1.141, 0.088, 0.312);
    }

    spiral(builder, PI, 5.096, 4.897, -1);
    spiral(builder, 0, 3.123, 4.521, -1);
};

const localPole = (x, step) => [x, ...step];

const chute = (builder, x, z, y, pitch = 0) => {
    builder.pose(x, y, z, pitch, () => {
        const profile = [
            [0, 0],
            [-0.077, 0.244],
            [-1.531, 2.132],
            [-1.716, 2.504],
            [-1.773, 2.883],
            [-1.769, 3.69],
        ];

        const innerEdge = (edgeX, d) => profile.map(([v, u]) => [edgeX, v + d, u]);

        builder.skin(
            builder.metal,
            0xae_b1_b0,
            profile.map(t => [localPole(-0.383, t), localPole(0.383, t)]),
        );

        for (const s of sides) {
            builder.skin(builder.matte, black, [
                innerEdge(s * 0.413, -0.104),
                innerEdge(s * 0.413, 0.224),
            ]);

            builder.line(builder.matte, black, innerEdge(s * 0.409, 0.212), 0.067, 0.064, 6);
            builder.box(builder.metal, iron, 0.294 * s, -1.978, 3.478, 0.084, 0.527, 0.092);
        }
    });
};

const ladder = (builder, x, z, a, rope = false) => {
    const sticks = rope ? builder.metal : builder.matte;

    builder.pose(x, 0, z, a, () => {
        for (const s of sides) {
            builder.rod(
                builder.matte,
                wood,
                [s * 0.943, 2.117, 0],
                [s * 1.126, -0.118, 2.049],
                0.191,
                0.191,
                8,
            );

            builder.rod(
                builder.metal,
                zinc,
                [s * 1.077, 0.266, 1.691],
                [s * 1.146, -0.239, 2.149],
                0.207,
                0.207,
                8,
            );
        }

        for (let i = 1; i <= 7; i++) {
            const y = 2.111 - 0.263 * i;
            const t = 0.242 * i;
            const u = 0.963 + i * 0.019;

            builder.rod(
                sticks,
                rope ? coal : board,
                [-u, y, t],
                [u, y, t],
                rope ? 0.026 : 0.122,
                rope ? 0.026 : 0.124,
                7,
            );
        }

        if (!rope) {
            return;
        }

        for (let i = -3; i <= 3; i++) {
            builder.rod(sticks, coal, [i * 0.252, 2.081, 0.018], [i * 0.304, 0.049, 1.92], 0.026);
        }
    });
};

const climbingDeck = builder => {
    const {box, metal, matte} = builder;

    for (const x of [-1.257, 1.257]) {
        for (const z of [-1.231, 1.222]) {
            pole(builder, x, z, 3.03 + (x + z) * 0.214);
        }
    }

    box(matte, board, 0, 1.931, 0, 2.712, 0.171, 2.613);

    for (const x of [-0.547, 0.547]) {
        pole(builder, x, 1.255, 2.866);
    }

    for (const z of [-1.011, 0.928]) {
        box(matte, wood, 0, 2.666, z, 2.54, 0.116, 0.107);

        for (const x of [-1.108, -0.888, -0.668, 0.668, 0.888, 1.108]) {
            box(matte, edge, x, 2.293, z, 0.168, 0.725, 0.055);
        }
    }

    chute(builder, 0, 1.208, 2.045);
    ladder(builder, -1.271, 0, PI * 0.5);
    ladder(builder, 1.271, 0, -PI * 0.5, true);

    for (const s of sides) {
        builder.line(
            metal,
            iron,
            [
                [s * 0.786, 2.536, -1.31],
                [s * 0.749, 2.539, -3.212],
                [s * 0.823, 2.497, -4.961],
            ],
            0.046,
            0.044,
            6,
        );
    }

    for (let i = 0; i < 10; i++) {
        box(
            matte,
            board,
            0,
            1.844 - 0.187 * Math.sin((PI * i) / 10),
            -1.42 - 0.339 * i,
            1.539,
            0.081,
            0.303,
        );
    }
};

const parkRack = builder => {
    const {line, metal} = builder;

    for (const v of [-1.112, 1.112]) {
        for (let i = 0; i <= 6; i++) {
            const z = 1.617 - i * 0.582;
            builder.box(metal, iron, 0.314, 2.427 - z * 0.128, z, 3.527, 0.065, 0.057);
        }

        builder.rod(metal, iron, [v, 0, -1.35], [v, 2.734, -1.35], 0.091);
        builder.rod(metal, iron, [v, 1.722, -1.35], [v, 2.275, 1.196], 0.074);
    }

    builder.box(builder.glass, 0x80_97_a4, 0.331, 2.436, -0.096, 3.644, 0.068, 3.732, 0, 0.128);

    for (let i = 0; i < 6; i++) {
        const x = -1.071 + i * 0.525;

        line(
            metal,
            iron,
            [
                [x, 0, -0.496],
                [x, 0.631, -0.496],
                [x, 0.777, -0.399],
                [x, 0.777, 0.319],
                [x, 0.581, 0.434],
                [x, 0, 0.434],
            ],
            0.052,
            0.052,
            6,
        );
    }

    for (const x of [-0.293, 0.744]) {
        builder.pose(x, 0.077, 0.173, 0, () =>
            buildBicycle(builder, metal, x < 0 ? 0x4c_55_65 : 0xb8_4f_19, false, true),
        );
    }
};

export const buildDoubleSlideTower = builder => {
    const {pose} = builder;
    tile(builder, -14.169, -13.277, -2.337, 0.18, brick);
    tile(builder, -14.169, 0.18, -2.337, 11.027, purple);
    tile(builder, -2.337, -13.277, 14.187, 3.173, salmon);
    tile(builder, -2.337, 3.173, 6.318, 11.027, blue);
    tile(builder, 6.318, 3.173, 14.187, 11.027, clay);
    pose(0, 0, -1.901, 0, () => netTower(builder));
    pose(0.47, builder.ground(0.47, 3.144), 3.144, 0, () => climbingDeck(builder));
    pose(11.781, builder.ground(11.781, 9.105), 9.105, -0.098, () => parkRack(builder));
};

export const buildNestSeat = (builder, x, z, rim = 0x22_2a_40) => {
    const {metal, matte, rod, line} = builder;

    builder.pose(x, 0.501, z, 0, () => {
        const points = Array.from({length: 25}, (_, j) => [
            Math.cos((j * PI) / 12) * 0.672,
            0,
            Math.sin((j * PI) / 12) * 0.672,
        ]);

        line(matte, rim, points, 0.122, 0.099, 7);

        for (const s of sides) {
            rod(metal, iron, [s * 1.008, 2.318, 0], [s * 0.614, 0, 0.321], 0.021);
            rod(metal, iron, [s * 1.008, 2.318, 0], [s * 0.614, 0, -0.321], 0.021);
        }

        for (let i = 1; i < 12; i++) {
            rod(metal, black, points[i], points[24 - i], 0.019);
            rod(metal, black, points[i + 6], points[(30 - i) % 24], 0.018);
        }
    });
};

export const buildWoodenSwings = (builder, double = true) => {
    const {metal, matte, rod, box} = builder;
    const r = double ? 3.424 : 1.829;

    for (const x of double ? [-r, 0, r] : [-r, r]) {
        for (const s of sides) {
            rod(matte, board, [x, -0.116, s * 0.939], [x, 2.927, 0], 0.179, 0.191, 8);
            rod(metal, iron, [x, 0.138, s * 0.862], [x, -0.165, s * 0.961], 0.212, 0.211, 8);
        }

        box(metal, zinc, x, 2.813, 0, 0.341, 0.203, 0.232);
        box(matte, wood, x, 1.044, 0, 0.12, 0.099, 1.344);
    }

    rod(matte, wood, [-r - 0.18, 2.877, 0], [r + 0.18, 2.877, 0], 0.219, 0.218, 9);
    buildNestSeat(builder, double ? -1.731 : 0, 0);

    if (!double) {
        return;
    }

    for (const x of [0.883, 2.445]) {
        for (const s of sides) {
            rod(metal, iron, [x + s * 0.467, 2.812, 0], [x + s * 0.333, 0.501, 0.04], 0.023);
        }

        box(matte, black, x, 0.499, 0, 0.768, 0.091, 0.318);
    }
};

const ashRoof = 0x83_60_44;

const hut = builder => {
    const {box, matte, metal} = builder;

    for (const x of [-1.037, 1.034]) {
        for (const z of [-0.878, 0.878]) {
            pole(builder, x, z, 2.626 + x * 0.233);
        }
    }

    box(matte, edge, 0, 2.486, 0, 2.673, 0.164, 2.403, 0, 0, 0.207);
    box(metal, ashRoof, 0, 2.566, 0, 2.792, 0.074, 2.536, 0, 0, 0.207);

    for (const s of sides) {
        box(matte, board, 1.014 * s, 0.734, 0, 0.189, 0.108, 1.893);
        box(matte, board, 0, 0.736, -0.913, 2.144, 0.102, 0.181);

        for (let i = 0; i < 9; i++) {
            box(matte, wood, 1.014 * s, 0.398, (i - 4) * 0.194, 0.138, 0.628, 0.123);

            if (s > 0) {
                box(matte, wood, (i - 4) * 0.209, 0.394, -0.92, 0.124, 0.626, 0.094);
            }
        }
    }
};

export const buildToddlerPlayground = builder => {
    tile(builder, -12.018, -6.173, -0.932, 6.189, clay);
    tile(builder, -0.932, -6.173, 12.049, 6.189, brick);

    for (const x of [-8.438, -4.16]) {
        builder.pose(x, builder.ground(x, 0), 0, 0.085, () => hut(builder));
    }

    builder.pose(4.128, builder.ground(4.128, 0), 0, 0, () => buildWoodenSwings(builder, false));
};
