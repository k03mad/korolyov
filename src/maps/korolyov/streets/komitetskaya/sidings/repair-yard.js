import {repairs} from './works-plan.js';

const dark = 0x26_28_2a;
const steel = 0x7d_84_86;
const glassTint = 0x32_46_57;
const silver = 0xcc_cf_cf;
const sides = [-1, 1];

const buildWheel = (builder, x, z, r, bare) => {
    const {pose, drum, matte, metal, level} = builder;

    const disc = (mat, color, radius, y, w) => drum(mat, color, 0, y, 0, radius, w, radius, 18);

    pose(
        x,
        r,
        z,
        0,
        () => {
            const dir = Math.sign(x);
            disc(matte, dark, r, 0, 0.227);
            disc(matte, 0x15_18_1c, r * 0.852, -dir * 0.113, 0.032);
            disc(metal, bare ? 0x55_45_39 : silver, r * 0.623, -dir * 0.136, 0.021);
            disc(metal, bare ? 0x7d_52_3f : steel, r * 0.197, -dir * 0.151, 0.039);
            level(123);

            for (let i = 0; i < 8; i++) {
                const t = i * Math.PI * 0.25;

                drum(
                    matte,
                    dark,
                    r * 0.43 * Math.cos(t),
                    -dir * 0.146,
                    r * 0.43 * Math.sin(t),
                    0.029,
                    0.014,
                    0.028,
                    7,
                );
            }

            level();
        },
        1,
        0,
        Math.PI * 0.5,
    );
};

const corners = (y, w, a, b) => [
    [w - 0.103, y, a],
    [w, y, a + 0.202],
    [w, y, b - 0.213],
    [w - 0.143, y, b],
    [-w + 0.143, y, b],
    [-w, y, b - 0.213],
    [-w, y, a + 0.202],
    [-w + 0.103, y, a],
    [w - 0.103, y, a],
];

// у синего седана остались фары, у белого кроссовера видны радиатор и усилитель бампера
const buildBody = (builder, w, d, kind, r) => {
    const {box, metal, matte, skin, glass, rod, level} = builder;
    const white = kind === 'white';
    const complete = kind === 'grey';

    const [paint, h, top] = {
        white: [0xe8_ea_e9, 1.073, 1.692],
        grey: [0x58_59_65, 0.962, 1.487],
        blue: [0x35_5a_cb, 0.882, 1.381],
    }[kind];

    const end = white ? -d + 0.138 : -d + 0.538;
    const near = white ? 1.285 : 1.103;
    const rear = end + (white ? 0.239 : 0.593);
    const edge = white ? 0.497 : 0.441;
    const frame = corners(h, w - 0.071, end, near);
    const rim = corners(top - 0.088, w - 0.169, rear, edge);
    const cap = corners(top, w - 0.206, rear + 0.091, edge - 0.084);
    const nose = d - (complete ? 0.053 : 0.262);
    const hood = corners(h - 0.069, w - 0.051, -d + 0.079, d - 0.101);

    skin(
        metal,
        paint,
        [
            corners(r - 0.121, w - 0.083, -d + 0.136, nose - 0.114),
            corners(r + 0.035, w - 0.018, -d + 0.042, nose),
            corners(h - 0.253, w, -d + 0.03, nose),
            hood,
        ],
        true,
    );

    skin(metal, paint, [hood, frame], true);
    skin(glass, glassTint, [frame, rim], true);

    skin(
        metal,
        white ? dark : paint,
        [rim, cap, cap.map(() => [0, top + 0.033, (rear + edge) * 0.5])],
        true,
    );

    box(matte, dark, 0, r - 0.119, 0, w * 1.72, 0.092, d * 1.71);

    for (const s of sides) {
        const u = (w - 0.079) * s,
            v = (w - 0.159) * s;

        for (const [a, b] of [
            [end + 0.118, rear + 0.085],
            [near - 0.108, edge - 0.054],
        ]) {
            rod(metal, paint, [u, h - 0.035, a], [v, top - 0.073, b], 0.087, 0.078, 6);
        }

        for (const z of white ? [-0.917, 0.127] : [-0.057]) {
            rod(matte, dark, [w * s, h - 0.063, z], [v, top - 0.056, z], 0.086, 0.092, 6);
        }

        box(matte, dark, s * (w + 0.027), h + 0.084, near - 0.192, 0.197, 0.114, 0.123);
        box(metal, paint, s * (w + 0.054), h + 0.102, near - 0.166, 0.167, 0.089, 0.111);
        box(metal, 0xb0_2f_20, s * (w - 0.252), h - 0.237, -d + 0.021, 0.336, 0.162, 0.083);

        box(
            metal,
            complete ? silver : dark,
            s * w * 0.718,
            h - 0.242,
            nose + 0.062,
            0.338,
            0.186,
            0.139,
        );

        if (!white) {
            box(metal, 0xf2_ee_d9, s * w * 0.703, h - 0.222, d - 0.053, 0.343, 0.142, 0.094);
            box(metal, 0xe3_9c_42, s * w * 0.861, h - 0.238, d - 0.04, 0.058, 0.099, 0.085);
        }

        level(106);

        for (const z of [-0.838, 0.209]) {
            box(metal, complete ? silver : paint, s * w, h - 0.234, z, 0.042, 0.044, 0.162);
        }

        box(matte, dark, s * (w - 0.047), 0.291, 0, 0.045, 0.097, d * 1.001);

        for (let i = 0; i < 9; i++) {
            const arc = (centre, t) => [
                s * (w - 0.019),
                r + 0.028 + (r + 0.046) * Math.sin((t * Math.PI) / 9),
                centre + (r + 0.046) * Math.cos((t * Math.PI) / 9),
            ];

            for (const z of [-0.61 * d, 0.603 * d]) {
                rod(matte, white ? dark : paint, arc(z, i), arc(z, i + 1), 0.065);
            }
        }

        level();
    }

    box(metal, 0xca_cb_c3, 0, h - 0.362, -d, 0.511, 0.133, 0.038);
    box(matte, dark, 0, h - 0.341, nose + 0.027, w * 0.991, 0.414, 0.114);

    if (!complete) {
        box(metal, steel, 0, r + 0.018, d - 0.102, w * 1.719, 0.094, 0.141);
        box(matte, 0x35_36_39, 0, 0.241, d - 0.098, w * 1.645, 0.092, 0.183);
    }

    level(91);

    for (let i = 0; i < 8; i++) {
        box(
            metal,
            complete ? silver : steel,
            0,
            h - 0.437 + i * 0.039,
            nose + 0.091,
            w * 0.984,
            0.012,
            0.024,
        );
    }

    level();
};

// в траве рядом с забором остался пустой кузов без дверей и стёкол
const buildShell = (builder, w, d) => {
    const {metal, matte, box, rod} = builder;
    const ash = 0x67_68_63;
    box(matte, 0x67_48_32, 0, 0.189, 0, w * 1.794, 0.113, 2 * d - 0.213);
    box(metal, ash, 0, 0.555, d - 0.489, w * 1.862, 0.413, 0.964);
    box(matte, dark, 0, 0.505, d - 0.073, w * 1.212, 0.296, 0.169);
    box(metal, ash, 0, 1.435, -0.703, w * 1.71, 0.123, 2.447);
    box(matte, 0x57_4e_44, 0, 0.488, -d + 0.084, w * 1.802, 0.659, 0.18);

    for (const s of sides) {
        box(metal, ash, w * 0.953 * s, 0.527, -d + 0.462, 0.104, 0.672, 0.901);
        box(metal, ash, w * 0.81 * s, 1.114, -d + 0.194, 0.159, 0.634, 0.279);
        box(matte, dark, w * 0.832 * s, 0.603, -d, 0.169, 0.275, 0.093);
        box(matte, 0x89_46_27, w * 0.945 * s, 0.217, -0.113, 0.086, 0.129, 2.348);
        box(matte, dark, w * 0.433 * s, 0.383, 0.146, 0.638, 0.274, 0.669);
        box(matte, 0x39_37_35, w * 0.433 * s, 0.682, -0.129, 0.604, 0.624, 0.211, 0, 0.199);

        for (const [z, u] of [
            [-1.189, -1.185],
            [-0.194, -0.263],
            [1.112, 0.488],
        ]) {
            rod(
                metal,
                ash,
                [s * w * 0.942, z > 0 ? 0.69 : 0.216, z],
                [s * w * 0.798, 1.423, u],
                0.119,
                0.09,
            );
        }
    }
};

export const buildRepairCars = builder => {
    for (const [x, z, a, width, length, kind] of repairs) {
        const bare = kind === 'shell';
        const r = {shell: 0.292, white: 0.369, blue: 0.321, grey: 0.321}[kind];

        const w = width * 0.5;
        const d = length * 0.5;

        builder.pose(x, builder.ground(x, z) - 0.023, z, a, () => {
            builder.panel(
                builder.shadow,
                0x12_14_18,
                0,
                0.042,
                0,
                width * 1.767,
                length * 1.608,
                0,
                -Math.PI * 0.5,
            );

            if (bare) {
                buildShell(builder, w, d);
            } else {
                buildBody(builder, w, d, kind, r);
            }

            for (const s of sides) {
                for (const u of [-0.61 * d, 0.603 * d]) {
                    buildWheel(builder, s * (w - 0.105), u, r, bare);
                }
            }
        });
    }
};
