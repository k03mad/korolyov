import * as T from 'three';

import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

const {PI} = Math;

const chalk = 0xe6_e5_df,
    stone = 0xde_df_dc,
    wear = 0xbe_be_bb;

// a light limestone with coarse tooling, joint shadows and three pools of light
export const createCutStoneMaterial = world => {
    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.018, 0.843, {vertexColors: true, side: T.DoubleSide}),
        'stone',
    );

    material.customProgramCacheKey = () => 'limestone';
    const prior = material.onBeforeCompile;

    material.onBeforeCompile = (s, r) => {
        prior(s, r);

        s.fragmentShader = s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      vec3 localStone=vRoadWorld-vec3(-2194.424,30.81,-318.44);
      localStone.xz=mat2(-.946099,-.323878,.323878,-.946099)*localStone.xz;
      float dist=length(vRoadWorld-cameraPosition);
      vec3 relief=localStone*vec3(19.2,15.2,19.19);
      float grain=sin(dot(relief,vec3(-2.39,3.8,1.3)))*sin(dot(relief,vec3(7.5,4.9,8.7)));
      float fleck=sin(localStone.x*23.+localStone.y*52.)*.037+grain*.115;
      float dust=sin(localStone.y*4.76+.15)*.011+.012*sin(localStone.z*13.+localStone.x*7.13);
      float damp=.765+.235*smoothstep(-.05,.417,localStone.y);
      outgoingLight*=damp*(1.+dust+fleck*(1.-smoothstep(6.,42.,dist)));
      #include <opaque_fragment>
    `,
        );
    };

    return material;
};

const lp = points => {
    const path = new T.Shape();

    for (let i = 0; i < points.length; i++) {
        const [x, y] = points[i];

        if (i === 0) {
            path.moveTo(x, y);
        } else {
            path.lineTo(x, y);
        }
    }

    path.closePath();
    return path;
};

export const buildStoneRelief = (p, m, tint, outline, back, front, bevel = 0.014, holes = []) => {
    const shape = lp(outline);

    for (const path of holes) {
        shape.holes.push(lp(path));
    }

    const geo = new T.ExtrudeGeometry(shape, {
        depth: front - back,
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 1,
        curveSegments: 2,
        steps: 1,
    });

    p.geometry(m, tint, geo, 0, 0, back);
    geo.dispose();
};

// horizontal contours allow a sharp profile change at the chin, cheeks and brow
export const buildStoneCarving = (builder, m, tint, levels, n = 16, squared = 1, fn = null) => {
    const curve = t => Math.sign(t) * Math.abs(t) ** squared;

    const rows = levels.map(([h, w, d, z, x = 0], i) =>
        Array.from({length: n + 1}, (_, j) => {
            const a = PI * ((2 * j) / n - 1);
            const s = curve(Math.sin(a));
            const c = curve(Math.cos(a));
            const pt = [x + s * w, h, z + c * d];
            return fn ? fn(pt, i, s, c, a) : pt;
        }),
    );

    builder.skin(m, tint, rows);
};

// the three figures are carved into a folded banner, above deep square pilasters
const carvedHead = (builder, m, which) => {
    const woman = which === 0;

    buildStoneCarving(builder, m, wear, [
        [14.709, 0.32, 0.334, 2.86],
        [15.47, 0.29, 0.26, 2.955],
    ]);

    const skull = [
        [15.063, 0.03, 0.064, 3.174],
        [15.104, 0.154, 0.229, 3.2],
        [15.225, 0.285, 0.328, 3.166],
        [15.456, 0.381, 0.434, 3.112],
        [15.629, 0.382, 0.457, 3.072],
        [15.79, 0.396, 0.49, 3.102],
        [15.959, 0.38, 0.483, 3.06],
        [16.174, 0.247, 0.346, 3.052],
        [16.222, 0.01, 0.01, 3.052],
    ];

    buildStoneCarving(builder, m, chalk, skull, 20, 0.821, ([x, y, baseZ], i, s, c) => {
        let z = baseZ;

        if (i === 4) {
            z -= Math.max(0, c) * 0.037;
        }

        if (i === 3) {
            z += Math.abs(x) * Math.max(0, c) * 0.117;
        }

        return [x * (woman ? 0.912 : 1), y, z];
    });

    buildStoneCarving(
        builder,
        m,
        chalk,
        [
            [15.379, 0.088, 0.044, 3.52],
            [15.42, 0.091, 0.092, 3.591],
            [15.468, 0.066, 0.094, 3.62],
            [15.732, 0.041, 0.045, 3.552],
            [15.763, 0.017, 0.007, 3.55],
        ],
        10,
        0.721,
    );

    builder.level(183);

    for (const s of [-1, 1]) {
        builder.orb(m, wear, s * 0.364, 15.508, 3.092, 0.075, 0.144, 0.118, 7);
        builder.rod(m, wear, [s * 0.064, 15.611, 3.526], [s * 0.279, 15.612, 3.481], 0.055, 0.046);
        builder.rod(m, chalk, [s * 0.039, 15.707, 3.573], [s * 0.209, 15.734, 3.55], 0.073, 0.089);
        builder.rod(m, chalk, [s * 0.206, 15.734, 3.55], [s * 0.331, 15.669, 3.437], 0.076, 0.071);
        builder.rod(m, chalk, [s * 0.071, 15.586, 3.548], [s * 0.235, 15.587, 3.51], 0.037, 0.048);
        builder.rod(m, wear, [0, 15.299, 3.543], [s * 0.14, 15.287, 3.513], 0.033, 0.032);
        builder.rod(m, chalk, [0, 15.33, 3.543], [s * 0.139, 15.296, 3.536], 0.032, 0.04);
    }

    builder.level();

    if (which === 1) {
        buildStoneCarving(
            builder,
            m,
            stone,
            [
                [15.606, 0.418, 0.378, 3.019],
                [15.706, 0.514, 0.571, 3.094],
                [15.774, 0.51, 0.607, 3.093],
                [15.944, 0.461, 0.545, 3.081],
                [16.13, 0.321, 0.414, 3.075],
                [16.199, 0.178, 0.224, 3.056],
                [16.211, 0.002, 0.001, 3.07],
            ],
            24,
            0.938,
        );
    } else if (woman) {
        for (const s of [-1, 1]) {
            buildStoneCarving(
                builder,
                m,
                wear,
                [
                    [14.861, 0.277, 0.314, 2.935, s * 0.463],
                    [15.156, 0.153, 0.326, 3.023, s * 0.367],
                    [15.573, 0.126, 0.284, 3.114, s * 0.41],
                    [15.95, 0.202, 0.392, 3.124, s * 0.285],
                    [16.192, 0.134, 0.277, 3.083, s * 0.222],
                ],
                12,
                0.862,
            );

            builder.line(
                m,
                stone,
                [
                    [0, 15.984, 3.55],
                    [s * 0.287, 15.934, 3.49],
                    [s * 0.4, 15.752, 3.396],
                    [s * 0.398, 15.366, 3.291],
                    [s * 0.559, 15.176, 3.199],
                ],
                0.133,
                0.176,
                8,
            );
        }

        builder.orb(m, stone, 0, 15.962, 3.044, 0.452, 0.26, 0.471, 14);
    } else {
        buildStoneCarving(
            builder,
            m,
            wear,
            [
                [15.795, 0.432, 0.549, 3.049],
                [15.891, 0.46, 0.567, 3.054],
                [16.07, 0.399, 0.523, 3.041],
                [16.177, 0.227, 0.28, 3.066],
                [16.183, 0.01, 0.007, 3.029],
            ],
            16,
            0.794,
            ([x, y, z], i, s, c) => [
                x,
                y + (i === 0 ? -0.211 * (1 - Math.max(c, 0)) - 0.046 * s : 0),
                z,
            ],
        );

        builder.level(156);

        for (let i = 0; i < 6; i++) {
            builder.rod(
                m,
                stone,
                [-0.314 + i * 0.109, 15.865, 3.554],
                [i * 0.103 - 0.148, 16.066, 3.493],
                0.112,
                0.102,
                5,
            );
        }

        builder.level();
    }
};

const mantle = (builder, m, which) => {
    const lady = which === 0;
    const coat = which < 0 ? 0xd7_d8_d5 : stone;

    const folds = (pt, i, s, c, a) => {
        if (lady && i < 5 && c > 0.15) {
            pt[2] += (0.06 - (0.033 * i) / 4) * (Math.cos(a * 11) * 0.78 + 0.22) * Math.max(c, 0);
        }

        return pt;
    };

    buildStoneCarving(
        builder,
        m,
        coat,
        [
            [8.327, 0.892, 0.705, 2.29],
            [8.576, 0.897, 0.719, 2.274],
            [11.717, 0.803, 0.697, 2.349],
            [12.079, 0.774, 0.72, 2.389],
            [13.204, 0.645, 0.659, 2.456],
            [13.344, 0.641, 0.703, 2.487],
            [14.312, 0.763, 0.791, 2.497],
            [14.726, 0.787, 0.739, 2.467],
            [14.927, 0.474, 0.49, 2.501],
            [15.063, 0.318, 0.455, 2.434],
        ],
        lady ? 42 : 16,
        0.548,
        folds,
    );

    for (const s of [-1, 1]) {
        builder.box(m, wear, s * 0.41, 8.461, 2.942, 0.511, 0.197, 0.306);

        if (!lady) {
            buildStoneRelief(
                builder,
                m,
                stone,
                [
                    [0.715 * s, 14.734],
                    [0.247 * s, 14.431],
                    [0, 14.81],
                    [0.362 * s, 14.966],
                ],
                2.876,
                3.258,
                0.009,
            );

            builder.rod(
                m,
                wear,
                [0.531 * s, 14.211, 3.258],
                [0.116 * s, 14.193, 3.282],
                0.079,
                0.044,
            );
        }
    }

    if (!lady) {
        buildStoneCarving(
            builder,
            m,
            wear,
            [
                [13.112, 0.673, 0.688, 2.495],
                [13.144, 0.697, 0.737, 2.476],
                [13.32, 0.71, 0.742, 2.476],
                [13.35, 0.663, 0.704, 2.476],
            ],
            16,
            0.614,
        );

        builder.box(m, stone, 0, 13.239, 3.221, 0.393, 0.197, 0.09);
        builder.level(171);

        builder.line(
            m,
            wear,
            [
                [0.213, 8.447, 3.008],
                [0.217, 11.86, 3.043],
                [0.032, 13.149, 3.159],
            ],
            0.031,
            0.076,
        );

        for (let i = 0; i < 4; i++) {
            builder.orb(
                m,
                stone,
                0.04,
                13.531 + i * 0.229,
                3.196 + i * 0.027,
                0.06,
                0.058,
                0.043,
                7,
            );
        }

        builder.level();
    }

    for (const s of [-1, 1]) {
        const carrying = which * s < 0;
        const down = lady || !carrying;

        builder.rod(
            m,
            stone,
            [0.806 * s, 14.739, 2.58],
            [s * (down ? 0.993 : 1.074), 13.227, down ? 2.708 : 2.965],
            0.427,
            0.667,
            9,
        );

        builder.orb(m, stone, 0.797 * s, 14.643, 2.594, 0.229, 0.234, 0.339, 9);
        let [x, y, z] = [0.991 * s, lady ? 12.058 : 11.767, 2.77];

        if (carrying) {
            if (which === 1) {
                [x, y, z] = [0.871 * s, 14.044, 3.69];

                builder.line(
                    m,
                    wear,
                    [
                        [s * 1.155, 12.363, 3.549],
                        [s * 0.951, 14.318, 3.549],
                        [s * 0.864, 14.863, 3.219],
                    ],
                    0.16,
                    0.177,
                    8,
                );
            } else {
                [x, y, z] = [1.078, 13.063, 3.671];

                buildStoneCarving(
                    builder,
                    m,
                    wear,
                    [
                        [13.143, 0.357, 0.439, 3.688, 1.086],
                        [13.201, 0.473, 0.497, 3.703, 1.096],
                        [13.299, 0.48, 0.499, 3.687, 1.096],
                        [13.569, 0.371, 0.401, 3.673, 1.095],
                        [13.764, 0.133, 0.154, 3.673, 1.093],
                        [13.77, 0.01, 0.01, 3.673, 1.093],
                    ],
                    20,
                );
            }
        }

        builder.rod(
            m,
            coat,
            [s * (down ? 0.989 : 1.079), 13.389, down ? 2.7 : 2.973],
            [x, y + 0.12, z],
            0.41,
            0.462,
            9,
        );

        builder.orb(m, stone, x, y - 0.031, z, 0.176, 0.26, 0.211, 8);
        builder.level(145);

        for (let j = 0; j < 4; j++) {
            builder.rod(
                m,
                stone,
                [x + s * 0.021, y + 0.123 - j * 0.086, z + 0.175],
                [x + s * 0.09, y + 0.092 - j * 0.086, z + 0.219],
                0.073,
                0.076,
                5,
            );
        }

        builder.level();
    }

    if (lady) {
        buildStoneCarving(
            builder,
            m,
            stone,
            [
                [11.325, 0.671, 0.798, 2.932],
                [12.052, 1.328, 0.976, 2.817],
                [12.153, 1.414, 1.019, 2.826],
            ],
            16,
            0.37,
            ([x, y, z], i, s) => [x, y + 0.294 * Math.abs(s) ** 5, z],
        );

        builder.level(254);

        for (const s of [-1, 1]) {
            builder.rod(
                m,
                wear,
                [0.749 * s, 11.447, 3.536],
                [1.5 * s, 12.363, 3.546],
                0.137,
                0.167,
            );

            builder.rod(
                m,
                stone,
                [0.761 * s, 11.523, 3.637],
                [1.37 * s, 12.432, 3.594],
                0.227,
                0.084,
            );

            builder.rod(
                m,
                wear,
                [s * 0.617, 12.221, 3.787],
                [s * 1.449, 12.407, 3.538],
                0.064,
                0.113,
            );
        }

        for (let i = -4; i <= 4; i++) {
            builder.box(m, stone, i * 0.142, 11.794, 3.763, 0.119, 0.649, 0.099);
        }

        builder.level();
    }

    carvedHead(builder, m, which);
};

const flutter = (builder, m, s) => {
    const profile = [
        [9.53, 3.592, 0.98],
        [10.289, 4.451, 1.145],
        [10.861, 4.832, 1.228],
        [11.067, 4.297, 0.858],
        [11.616, 3.879, 0.579],
        [12.215, 4.12, 0.88],
        [12.268, 5.318, 1.23],
        [13.338, 5.754, 1.691],
        [13.802, 5.668, 1.698],
        [14.075, 4.838, 1.214],
        [14.931, 4.545, 0.932],
        [15.392, 5.619, 1.339],
        [16.095, 5.947, 1.482],
        [16.743, 4.849, 1.588],
        [16.861, 3.389, 1.357],
    ];

    const rows = profile.map(([h, x, d]) => [
        [s * 2.351, h, 1.347],
        [s * 3.366, h, 2.107],
        [s * (x * 0.613 + 1.348), h + 0.12, 1.756],
        [s * x, h - 0.154, d * 0.411],
        [s * (x + 0.066), h - 0.29, -0.583 * d],
        [s * (x - 0.877), h - 0.09, -d * 1.344],
        [s * 2.744, h, -2.681],
        [s * 1.74, h, -2.141],
    ]);

    for (let i = 1; i < rows.length; i++) {
        let tint;

        if ([3, 4, 9, 10].includes(i)) {
            tint = 0xbe_bf_bb;
        } else {
            tint = i % 3 === 0 ? 0xdd_dd_da : 0xd9_d8_d4;
        }

        builder.skin(m, tint, [rows[i - 1], rows[i]], s < 0);
    }

    for (const i of [0, rows.length - 1]) {
        const ridge = rows[i].map(([, y, z]) => [s * 2.61, y, z * 0.017]);
        builder.skin(m, stone, [rows[i], ridge], s < 0 !== (i === 0));
    }
};

export const buildVictoryPillars = (builder, m) => {
    builder.box(m, wear, 0, 0.043, 0, 7.757, 0.361, 4.368);

    for (let i = -1; i <= 1; i++) {
        const x = i * 2.634;

        builder.pose(x, 0, 0, 0, () => {
            const shaft = [
                [0.171, 0.929, 1.737, -0.061],
                [6.201, 0.927, 1.743, -0.06],
                [6.417, 0.97, 2.031, 0.114],
                [6.62, 1.003, 2.155, 0.259],
                [8.377, 1.004, 2.162, 0.258],
                [8.424, 0.994, 2.154, 0.259],
                [8.447, 1.009, 2.159, 0.251],
                [16.497, 1.015, 2.061, 0.158],
                [16.871, 0.943, 2.063, 0.167],
            ];

            for (let j = 1; j < shaft.length; j++) {
                buildStoneCarving(
                    builder,
                    m,
                    j === 5 ? wear : stone,
                    [shaft[j - 1], shaft[j]],
                    16,
                    0.157,
                );
            }

            builder.box(m, stone, 0, 16.809, 0.056, 1.813, 0.173, 3.962);
            builder.level(301);

            for (const h of [2.236, 4.216, 6.214, 8.417]) {
                builder.box(
                    m,
                    wear,
                    0,
                    h,
                    h > 8 ? 0.275 : -0.049,
                    h > 8 ? 2.013 : 1.859,
                    0.019,
                    h > 8 ? 4.322 : 3.481,
                );
            }

            builder.level();

            if (i) {
                const border = [
                    [1.141, 16.8],
                    [0.58, 17.063],
                    [0, 17.141],
                    [-0.58, 17.063],
                    [-1.147, 16.821],
                    [-1.124, 15.484],
                    [-0.836, 15.344],
                    [-0.83, 16.131],
                    [-0.47, 16.54],
                    [0, 16.701],
                    [0.47, 16.54],
                    [0.832, 16.131],
                    [0.822, 15.323],
                    [1.154, 15.466],
                ];

                buildStoneRelief(builder, m, stone, border, -1.882, 2.599, 0.022);

                buildStoneRelief(
                    builder,
                    m,
                    0x93_93_8e,
                    [
                        [-0.837, 14.896],
                        [0.837, 14.896],
                        [0.845, 16.151],
                        [0.454, 16.538],
                        [0, 16.706],
                        [-0.454, 16.538],
                        [-0.845, 16.151],
                    ],
                    2.075,
                    2.297,
                );
            } else {
                buildStoneCarving(
                    builder,
                    m,
                    wear,
                    [
                        [14.485, 1.083, 1.326, 1.451],
                        [16.692, 1.086, 1.267, 1.612],
                        [17.072, 0.96, 1.145, 1.604],
                        [17.271, 0.16, 0.209, 1.537],
                    ],
                    20,
                    0.479,
                );

                builder.level(214);

                for (let j = 0; j < 10; j++) {
                    for (let k = -4; k <= 4; k++) {
                        const u = 0.214 * k + 0.08 * (j % 2),
                            v = 15.112 + 0.212 * j;

                        if (
                            (Math.abs(u) < 0.542 && v < 16.302) ||
                            (v > 17.039 && Math.abs(u) > 0.66)
                        ) {
                            continue;
                        }

                        builder.box(
                            m,
                            j % 2 ? stone : 0xce_ce_c9,
                            u,
                            v,
                            2.74 - 0.418 * u * u,
                            0.207,
                            0.324,
                            0.191,
                            0.23 * u,
                            -0.266,
                            0.511 * (k < 0 ? -1 : 1),
                        );
                    }
                }

                builder.level();
            }

            mantle(builder, m, i);
        });

        if (i) {
            flutter(builder, m, i);
            builder.box(m, 0xaa_a9_a1, i * 1.321, 13.391, -0.369, 1.14, 5.096, 2.72);
            builder.box(m, stone, i * 1.302, 15.964, -0.076, 1.312, 0.818, 3.78);
            builder.box(m, wear, i * 1.289, 13.748, -1.749, 1.265, 0.68, 1.852);

            builder.rod(
                m,
                stone,
                [1.077 * i, 11.894, 1.73],
                [1.828 * i, 11.16, 1.176],
                0.664,
                1.771,
            );
        }
    }
};
