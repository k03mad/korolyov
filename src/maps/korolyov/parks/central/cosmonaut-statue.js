// stationary silver sculpture between the two south flower beds
const foil = 0xc1_cb_d2;
const fold = 0x96_a6_b0;
const rim = 0xf5_f2_eb;
const steel = 0x92_a3_ae;
const inner = 0x59_63_70;
const both = [-1, 1];
const tau = Math.PI * 2;

const shell = (builder, rows, n = 12, k = 0.004) => {
    const sections = rows.map(([h, x, r, d, z = 0], i) =>
        Array.from({length: n + 1}, (_, j) => {
            const a = (tau * j) / n,
                b = k * Math.sin(3 * a + 1.814 * i) + k * 0.53 * Math.cos(5 * a + 3.606 * i);

            return [x + Math.sin(a) * (r + b), h + b * 0.85, z + Math.cos(a) * (d + b)];
        }),
    );

    builder.skin(builder.glass, foil, sections, true);
};

const points = r =>
    Array.from({length: 25}, (_, i) => {
        const a = (tau * i) / 24;

        return [
            Math.sin(a) * (0.211 + 0.021 * Math.cos(a)) * r,
            Math.cos(a) * 0.191 * r - 0.017,
            0.131 - 0.027 * Math.cos(a),
        ];
    });

const face = builder => {
    const {orb, metal, glass} = builder;
    orb(metal, foil, 0, 0, 0, 0.231, 0.237, 0.229, 20);
    orb(glass, inner, 0, -0.013, 0.098, 0.207, 0.185, 0.179, 18);

    builder.line(metal, rim, points(1), 0.035, 0.037, 8);
    builder.orb(metal, 0xb7_bd_be, 0, -0.021, 0.18, 0.124, 0.147, 0.117, 16);
    builder.orb(metal, foil, 0, -0.043, 0.206, 0.11, 0.117, 0.1, 14);

    for (const s of both) {
        builder.orb(metal, steel, s * 0.215, -0.035, -0.011, 0.033, 0.077, 0.068, 10);
        builder.orb(metal, fold, s * 0.041, -0.015, 0.287, 0.032, 0.011, 0.014, 9);
        builder.orb(metal, inner, s * 0.042, -0.015, 0.302, 0.018, 0.006, 0.003, 8);
        builder.orb(metal, rim, s * 0.041, 0.007, 0.281, 0.048, 0.009, 0.014, 9, s * 0.126);
        builder.orb(metal, foil, s * 0.052, -0.038, 0.28, 0.039, 0.029, 0.017, 9);
    }

    builder.orb(metal, foil, 0, -0.032, 0.299, 0.019, 0.035, 0.025, 9);
    builder.orb(metal, steel, 0, -0.079, 0.299, 0.035, 0.005, 0.006, 8);
    builder.orb(metal, foil, 0, -0.121, 0.262, 0.064, 0.035, 0.037, 8);
};

const boot = (builder, s) => {
    const {metal, orb} = builder;

    builder.pose(s * 0.202, 0.003, s * 0.033, -s * 0.145, () => {
        orb(metal, 0x82_91_9c, 0, 0.059, 0.058, 0.131, 0.057, 0.237, 12);
        orb(metal, foil, 0, 0.089, 0.065, 0.129, 0.072, 0.228, 12);
        orb(metal, foil, 0, 0.156, 0, 0.116, 0.122, 0.153, 12);

        shell(
            builder,
            [
                [0.114, 0, 0.115, 0.132],
                [0.221, 0, 0.111, 0.123],
                [0.253, 0, 0.093, 0.119],
                [0.294, 0, 0.111, 0.121],
                [0.423, 0, 0.118, 0.123],
                [0.477, 0, 0.135, 0.138],
                [0.507, 0, 0.113, 0.126],
                [0.523, 0, 0.138, 0.133],
                [0.58, 0, 0.125, 0.129],
                [0.617, 0, 0.14, 0.133],
            ],
            12,
        );

        for (let i = 0; i < 4; i++) {
            builder.drum(
                metal,
                i === 1 ? steel : rim,
                0,
                0.36 + i * 0.026,
                0,
                0.123,
                0.011,
                0.121,
                12,
                0,
                1.083,
            );
        }

        builder.line(
            metal,
            rim,
            [
                [0, 0.121, 0.241],
                [0, 0.183, 0.156],
                [0, 0.265, 0.124],
                [0, 0.529, 0.136],
            ],
            0.018,
            0.012,
        );
    });
};

const arm = (builder, s) => {
    const x = s * 0.375;

    shell(
        builder,
        [
            [1.138, 0.356 * s, 0.074, 0.076, 0.056],
            [1.258, 0.377 * s, 0.084, 0.085, 0.029],
            [1.299, 0.386 * s, 0.098, 0.102, 0.017],
            [1.341, 0.401 * s, 0.092, 0.096, 0.008],
            [1.483, 0.417 * s, 0.109, 0.106, -0.011],
            [1.523, 0.42 * s, 0.101, 0.1, -0.027],
            [1.571, 0.422 * s, 0.113, 0.107, -0.028],
            [1.619, 0.42 * s, 0.091, 0.092, -0.041],
            [1.668, 0.409 * s, 0.112, 0.104, -0.041],
            [1.719, 0.4 * s, 0.107, 0.107, -0.043],
            [1.875, 0.362 * s, 0.122, 0.121, -0.042],
            [1.921, 0.349 * s, 0.106, 0.102, -0.043],
            [1.98, 0.326 * s, 0.126, 0.118, -0.038],
            [2.011, 0.29 * s, 0.126, 0.126, -0.034],
            [2.05, 0.26 * s, 0.086, 0.084, -0.019],
            [2.07, 0.229 * s, 0.007, 0.016, -0.016],
        ],
        12,
    );

    builder.drum(builder.metal, steel, x, 1.241, 0.031, 0.087, 0.094, 0.093, 12);
    builder.drum(builder.metal, rim, x, 1.213, 0.041, 0.092, 0.029, 0.089, 12);
    builder.orb(builder.metal, foil, s * 0.359, 1.136, 0.067, 0.068, 0.108, 0.085, 11);

    for (let i = 0; i < 4; i++) {
        const z = 0.115 - i * 0.034;
        const end = 1.003 + Math.abs(i - 1) * 0.018;

        builder.line(
            builder.metal,
            foil,
            [
                [0.391 * s, 1.123, z],
                [0.375 * s, 1.054, z + 0.005],
                [0.337 * s, end, z],
            ],
            0.032,
            0.031,
            7,
        );
    }

    builder.rod(
        builder.metal,
        foil,
        [0.356 * s, 1.154, 0.12],
        [0.305 * s, 1.072, 0.141],
        0.042,
        0.045,
        7,
    );

    builder.box(builder.metal, steel, s * 0.477, 1.404, 0.031, 0.073, 0.156, 0.147);
    builder.box(builder.metal, rim, s * 0.514, 1.407, 0.031, 0.017, 0.127, 0.121);
};

export const buildCentralParkCosmonautStatue = builder => {
    const {metal, drum, box, line} = builder;

    const rock = Array.from({length: 10}, (_, i) => {
        const a = 1.576 * (i / 10 - 0.121);

        return Array.from({length: 33}, (_itemValue, j) => {
            const u = (tau * j) / 32;
            const k = 0.016 * Math.cos(u * 6 + a) + 0.012 * Math.cos(u * 9 + 2 * a);
            const r = 1.137 * Math.cos(a) + k;

            const x = r * Math.sin(u),
                z = r * Math.cos(u);

            return [x, 0.043 + 0.927 * Math.sin(a) + k, z, x * 0.33, z * 0.33];
        });
    });

    builder.skin(builder.matte, 0x93_96_9b, rock, true);
    drum(metal, steel, 0, 0.921, 0, 0.516, 0.069, 0.479, 24);

    for (const s of both) {
        builder.pose(0, 0.889, 0, 0, () => boot(builder, s));
        const z = 0.033 * s;

        shell(
            builder,
            [
                [1.425, 0.203 * s, 0.127, 0.129, z],
                [1.49, 0.201 * s, 0.142, 0.136, z],
                [1.564, 0.195 * s, 0.127, 0.148, z],
                [1.623, 0.191 * s, 0.148, 0.156, z],
                [1.69, 0.184 * s, 0.145, 0.154, z],
                [1.767, 0.177 * s, 0.16, 0.153, z],
                [1.818, 0.17 * s, 0.145, 0.153, z],
                [1.926, 0.161 * s, 0.159, 0.164, z],
                [1.968, 0.16 * s, 0.163, 0.161, z],
                [2.019, 0.15 * s, 0.159, 0.181, z],
                [2.113, 0.137 * s, 0.165, 0.161, z],
                [2.207, 0.13 * s, 0.127, 0.145, z],
            ],
            14,
            0.007,
        );

        box(metal, fold, s * 0.314, 1.827, z, 0.064, 0.276, 0.202, -s * 0.022);
        box(metal, foil, s * 0.346, 1.911, z, 0.049, 0.079, 0.231);
        builder.pose(0, 0.894, 0, 0, () => arm(builder, s));
        builder.orb(metal, foil, 0.277 * s, 2.799, -0.038, 0.139, 0.161, 0.156);
    }

    shell(
        builder,
        [
            [1.97, 0, 0.132, 0.136],
            [2.052, 0, 0.253, 0.179],
            [2.106, 0, 0.307, 0.183],
            [2.209, 0, 0.305, 0.19],
            [2.246, 0, 0.296, 0.183],
            [2.365, 0, 0.294, 0.206],
            [2.419, 0, 0.281, 0.186],
            [2.532, 0, 0.287, 0.216],
            [2.584, 0, 0.291, 0.209],
            [2.64, 0, 0.305, 0.222],
            [2.733, 0, 0.323, 0.217],
            [2.789, 0, 0.316, 0.197],
            [2.904, 0, 0.293, 0.177],
            [2.959, 0, 0.186, 0.157],
        ],
        18,
        0.013,
    );

    drum(metal, steel, 0, 2.959, 0, 0.182, 0.093, 0.17, 16);
    drum(metal, rim, 0, 2.996, 0, 0.196, 0.034, 0.197, 18);
    builder.pose(-0.014, 3.187, 0.005, 0.091, () => face(builder), 1, -0.209, 0.067);
    builder.level(98);

    for (const s of both) {
        line(
            metal,
            steel,
            [
                [s * 0.127, 2.963, 0.127],
                [s * 0.191, 2.82, 0.169],
                [s * 0.261, 2.702, 0.154],
                [s * 0.311, 2.54, 0.063],
            ],
            0.044,
            0.033,
            6,
        );

        line(
            metal,
            rim,
            [
                [s * 0.156, 2.956, 0.134],
                [s * 0.213, 2.82, 0.162],
                [s * 0.278, 2.701, 0.14],
            ],
            0.017,
            0.018,
            6,
        );

        line(
            metal,
            rim,
            [
                [s * 0.221, 2.864, -0.14],
                [s * 0.183, 2.566, -0.179],
                [s * 0.198, 2.237, -0.161],
            ],
            0.023,
            0.014,
        );
    }

    for (const u of [-0.018, 0.018]) {
        line(
            metal,
            u > 0 ? rim : steel,
            [
                [u, 2.95, 0.162],
                [u, 2.76, 0.217],
                [u, 2.656, 0.239],
                [u, 2.416, 0.221],
                [u, 2.234, 0.196],
                [u, 2.058, 0.18],
            ],
            0.022,
            0.025,
            7,
        );
    }

    for (let i = 0; i < 3; i++) {
        builder.drum(
            metal,
            i % 2 ? steel : foil,
            -0.119,
            2.653 + i * 0.032,
            0.21,
            0.044,
            0.027,
            0.039,
            9,
        );
    }

    builder.level();
};
