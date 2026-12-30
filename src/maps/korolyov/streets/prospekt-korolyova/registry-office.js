import * as T from 'three';

import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const tile = 0xef_d1_ae;
const clay = 0xc4_a1_7d;
const trim = 0x5c_51_44;
const iron = 0x19_1c_1b;

// the facade carries two profile cutouts. The bent metal rings, roses and stems stand proud of the wall
const profiles = builder => {
    const {metal, box, rod} = builder;

    const section = (path, z, width = 0.11, closed = false, tint = iron) => {
        const pts = path.map(([x, y, d = 0]) => new T.Vector3(x, y, z + d));
        const curve = new T.CatmullRomCurve3(pts, closed);

        const shape = new T.TubeGeometry(
            curve,
            path.length * (path.length > 18 ? 1 : 3),
            width * 0.5,
            6,
            closed,
        );

        builder.geometry(metal, tint, shape);
        shape.dispose();
    };

    const cut = (path, depth, color) => {
        const shape = new T.Shape();

        for (const [i, node] of path.entries()) {
            if (i === 0) {
                shape.moveTo(...node);
            } else if (node.length === 2) {
                shape.lineTo(...node);
            } else if (node.length === 4) {
                shape.quadraticCurveTo(...node);
            } else {
                shape.bezierCurveTo(...node);
            }
        }

        const slab = new T.ExtrudeGeometry(shape, {
            depth: 0.101,
            bevelSegments: 1,
            bevelSize: 0.018,
            bevelThickness: 0.017,
            curveSegments: 4,
        });

        builder.geometry(metal, color, slab, 0, 0, depth);
        slab.dispose();
    };

    const tau = PI * 2;

    for (const [i, r] of [2.78, 2.476].entries()) {
        const points = [];

        for (let j = 0; j < 52; j++) {
            const a = (j * tau) / 52;

            points.push([
                Math.cos(a) * r + 0.063 * (i ? 1 : -1),
                Math.sin(a) * r,
                i ? 0.121 * Math.sin(a * 2) : 0.079 * Math.sin(a - 0.3),
            ]);
        }

        section(points, i ? 0.609 : 0.496, i ? 0.148 : 0.203, true, i ? 0x29_2c_2a : 0x1e_22_21);

        for (let j = 0; j < 8; j++) {
            const a = ((j + 0.083) * tau) / 8;

            rod(
                metal,
                0x26_27_25,
                [Math.cos(a) * r, Math.sin(a) * r, -0.048],
                [Math.cos(a) * r, Math.sin(a) * r, i ? 0.612 : 0.479],
                0.077,
                0.072,
                6,
            );
        }
    }

    for (const s of [-1, 1]) {
        const x = s * 1.351;
        box(metal, 0x24_28_27, x, -1.92, 0.261, 0.142, 0.159, 0.918, 0, 0.316);

        section(
            [
                [x * 0.935, -3.016],
                [x * 0.892, -2.613],
                [x * 0.907, -2.011],
                [x * 1.014, -1.294],
                [x * 1.132, -0.678],
                [x * 1.058, 0.229],
                [x * 1.044, 1.752],
            ],
            0.844,
            0.131,
        );
    }

    cut(
        [
            [-1.733, 1.703],
            [-1.206, 1.784],
            [-0.918, 1.558, -0.979, 1.182],
            [-0.963, 0.891, -0.789, 0.725],
            [-0.853, 0.639],
            [-0.762, 0.457, -0.632, 0.284],
            [-0.598, 0.19, -0.793, 0.168],
            [-0.776, 0.047],
            [-0.883, 0.021],
            [-0.808, -0.091],
            [-0.868, -0.195],
            [-0.829, -0.491, -1.011, -0.579],
            [-1.262, -0.536, -1.353, -0.944],
            [-1.422, -1.289],
            [-1.633, -1.186],
            [-1.49, -0.344, -1.743, 0.129],
            [-1.925, 0.596, -1.816, 1.479],
            [-1.733, 1.703],
        ],
        0.789,
        0x37_3a_35,
    );

    cut(
        [
            [1.814, 1.773],
            [1.061, 1.842],
            [0.824, 1.72, 0.792, 1.428],
            [0.753, 0.951, 0.524, 0.726],
            [0.608, 0.659],
            [0.489, 0.424, 0.395, 0.306],
            [0.383, 0.222, 0.597, 0.184],
            [0.571, 0.061],
            [0.633, 0.004],
            [0.581, -0.08],
            [0.674, -0.141],
            [0.644, -0.557, 0.836, -0.562],
            [1.046, -0.563, 1.223, -0.711],
            [1.408, -1.187],
            [1.539, -1.425],
            [1.375, 0.021, 1.721, 0.43],
            [1.93, 0.941, 1.919, 1.566],
            [1.814, 1.773],
        ],
        0.838,
        0x30_33_2e,
    );

    builder.level(215);

    section(
        [
            [-1.461, -1.462],
            [-1.451, -0.695],
            [-1.533, 0.09],
            [-1.249, 1.055],
            [-1.717, 1.742],
        ],
        0.956,
        0.057,
        false,
        0x57_53_4a,
    );

    section(
        [
            [1.322, -1.018],
            [1.227, -0.102],
            [1.458, 0.791],
            [1.149, 1.752],
        ],
        1.008,
        0.061,
        false,
        0x54_51_4d,
    );

    // each leaf consists of a fine outline and a separate central vein
    for (const side of [-1, 1]) {
        const rose = (path, z = 0.928, w = 0.099, closed = false) =>
            section(
                path.map(([x, y]) => [x * side, y]),
                z,
                w,
                closed,
            );

        rose(
            [
                [0.177, 1.157],
                [0.633, 1.927],
                [1.669, 2.443],
                [2.508, 2.111],
                [2.918, 1.311],
                [2.871, 0.74],
            ],
            0.77,
            0.111,
        );

        rose([
            [0.329, 1.074],
            [1.061, 1.622],
            [1.546, 2.085],
            [2.219, 2.176],
            [2.974, 1.682],
        ]);

        rose(
            [
                [0.562, 1.896],
                [1.093, 2.622],
                [2.106, 2.837],
                [2.675, 2.492],
                [2.542, 1.846],
                [1.939, 1.496],
                [1.212, 1.437],
            ],
            1.084,
            0.108,
            true,
        );

        rose(
            [
                [0.934, 1.926],
                [1.537, 2.413],
                [2.258, 2.482],
                [2.231, 2.106],
                [1.586, 1.765],
                [1.283, 1.872],
                [1.816, 2.172],
                [2.038, 2.124],
            ],
            1.112,
            0.087,
        );

        rose(
            [
                [2.236, 1.674],
                [2.768, 1.471],
                [3.154, 0.968],
                [3.11, 0.563],
                [2.432, 0.828],
                [2.119, 1.42],
            ],
            1.064,
            0.074,
            true,
        );

        rose(
            [
                [2.071, 1.567],
                [2.406, 1.19],
                [3.079, 0.61],
            ],
            1.112,
            0.069,
        );

        rose(
            [
                [1.651, 1.494],
                [2.197, 1.038],
                [2.353, 0.117],
                [1.889, 0.624],
                [1.657, 1.224],
            ],
            1.051,
            0.078,
            true,
        );
    }

    for (const x of [-0.916, 0.737]) {
        builder.orb(metal, iron, x, 0.655, 0.991, 0.086, 0.041, 0.046, 8);
        box(metal, 0x59_58_56, x, 0.806, 0.983, 0.199, 0.043, 0.039, 0, 0, x < 0 ? -0.228 : 0.286);
    }

    builder.level();
};

const brickwork = (builder, w, h, z = 0, color = tile, base = -0.594, course = 0) => {
    buildElevation(builder, {
        w,
        h: h - base,
        base,
        width: 0,
        z,
        tile: wallFinish.tile,
        color,
        course,
    });
};

const lobby = (builder, s) => {
    const {box, metal, matte} = builder;
    const side = s * 6.267;

    builder.pose(side, 0, -3.422, 0, () => {
        const bronze = 0x83_62_4a,
            umber = 0x45_37_31;

        box(matte, 0x71_48_33, 0, 1.731, 0.013, 3.717, 4.562, 0.191);
        buildShopInterior(builder, 1, 0, 1.586, 0.117, 3.601, 3.041, 0, 0, 2.271, 0xde_cd_9f);

        for (let j = -2; j <= 2; j++) {
            box(metal, bronze, j * 0.896, 1.627, 0.169, 0.087, 3.093, 0.138);
        }

        for (const y of [0.172, 2.281, 3.164]) {
            box(metal, bronze, 0, y, 0.178, 3.757, 0.112, 0.147);
        }

        for (const u of [-0.105, 0.105]) {
            box(metal, umber, u, 1.228, 0.31, 0.043, 0.676, 0.042);

            for (const y of [0.914, 1.562]) {
                box(metal, bronze, u, y, 0.251, 0.051, 0.056, 0.141);
            }
        }

        box(matte, 0x7d_74_72, 0, -0.071, 0.441, 3.921, 0.349, 1.658);
        box(metal, 0x98_3f_3c, 0, 3.732, 1.668, 3.916, 1.29, 3.461);
        box(builder.concrete, 0xd3_c4_b5, 0, 3.123, 1.679, 3.93, 0.115, 3.517);
        box(metal, 0xbc_a9_9d, 0, 4.348, 1.695, 3.948, 0.092, 3.579);
        box(builder.lamp, builder.light(0xff_de_9d), 0, 3.057, 2.177, 1.064, 0.037, 0.33);
        const top = 13.475;
        const bottom = 4.369;
        box(matte, 0x3c_39_35, 0, 9, 0.113, 3.698, 10, 0.302);

        for (let k = 0; k < 8; k++) {
            const u = (k - 3.5) * 0.466;
            const begin = k % 2 === 0 ? 1.011 : 0.021;

            for (let j = 0; j < 6; j++) {
                const a = Math.max(0, begin + (j - 1) * 2.027),
                    b = Math.min(top - bottom, begin + j * 2.027);

                if (b - a < 0.103) {
                    continue;
                }

                const pane = (k + 3 * j) % 7;

                const tint = [
                    0xa0_ab_aa, 0xbc_bb_a7, 0xb5_c2_c1, 0x89_7c_70, 0x9c_a8_a3, 0x72_78_7b,
                    0x91_99_99,
                ][pane];

                box(
                    builder.glass,
                    tint,
                    u,
                    bottom + (a + b) * 0.5,
                    0.268,
                    0.421,
                    b - a - 0.086,
                    0.12,
                );

                box(metal, iron, u, bottom + b - 0.026, 0.396, 0.506, 0.08, 0.173);
            }

            box(metal, iron, u - 0.233, (top + bottom) * 0.5, 0.413, 0.066, top - bottom, 0.134);
        }

        box(matte, 0xd3_a3_7b, 0, 14.261, 0.128, 3.859, 1.637, 0.271);

        for (let k = 0; k < 8; k++) {
            box(metal, trim, (k - 3.5) * 0.487, 14.258, 0.301, 0.056, 1.686, 0.093);
        }

        if (s > 0) {
            builder.pose(0.357, 4.246, 3.426, 0, () => {
                for (const t of [-1, 1]) {
                    const x = 0.461 * t;
                    builder.rod(metal, trim, [0, -0.31, 0], [x, 1.362, 0.551], 0.038, 0.053, 7);

                    for (let j = 0; j < 3; j++) {
                        const col = t > 0 ? [0xdd_dc_ca, 0x1b_46_88, 0xc3_36_2c][j] : 0xb8_2e_27;

                        const row = i =>
                            Array.from({length: 6}, (_, k) => {
                                const u = j + i;

                                return [
                                    x - u * 0.047 * t + k * 0.076 * t,
                                    1.289 - 0.207 * u - 0.183 * k,
                                    0.532 - 0.059 * u + 0.17 * Math.sin(k * 1.657 + t) + 0.127 * k,
                                ];
                            });

                        builder.skin(matte, col, [row(1), row(0)]);
                    }
                }
            });
        }

        builder.level(177);

        builder.pose(-1.899, 1.766, 2.184, -PI * 0.5, () => {
            box(metal, 0x24_42_78, 0, 0, 0.019, 0.889, 0.582, 0.058);
            builder.panel(builder.letters('ОТДЕЛ ЗАГС'), 0xe7_d5_9e, 0, 0.038, 0.057, 0.752, 0.097);

            builder.panel(
                builder.letters('г. КОРОЛЁВ'),
                0xea_d2_98,
                0,
                -0.091,
                0.055,
                0.572,
                0.063,
            );
        });

        for (const x of [-0.51, 0.51]) {
            builder.orb(
                builder.lamp,
                builder.light(0xff_e9_69),
                x,
                1.515,
                0.27,
                0.078,
                0.079,
                0.014,
            );
        }

        builder.level();
    });
};

export const buildMarriageRegistryOffice = builder => {
    const {box, matte, metal} = builder;

    builder.pose(30.64, -0.174, -18.677, PI, () => {
        box(builder.concrete, 0xa3_92_8a, 0, 0.001, 0.119, 7.636, 0.217, 0.892);
        const w = 16.803;
        const span = 37.392;

        const aw = 8.148,
            r = 0.924;

        // a pair of tall end plates flanks the two entrances
        box(matte, clay, 0, 6.11, -19.576, w - 0.31, 13.933, 31.887);
        box(matte, tile, 0, 13.788, -9.77, w - 0.335, 2.312, 12.453);
        box(matte, 0x46_47_4c, 0, 15.077, -9.77, w - 0.24, 0.263, 12.522);

        for (const s of [-1, 1]) {
            const flank = s * 8.199;
            lobby(builder, s);
            box(matte, clay, flank, 7.284, -8.712, 0.379, 15.633, 17.716);
            box(metal, trim, flank, 15.108, -8.712, 0.422, 0.142, 17.924);
            builder.pose(flank, 0, 0.192, 0, () => brickwork(builder, 0.391, 15.067));

            builder.pose(s * 8.392, 0, -8.742, -PI * 0.5 * s, () =>
                brickwork(builder, 17.816, 15.052),
            );

            builder.pose(s * 8.002, 0, -1.65, PI * 0.5 * s, () =>
                brickwork(builder, 3.61, 15.036, 0, 0xd6_98_6f),
            );

            builder.pose(s * 8.409, 0, -26.751, -PI * 0.5 * s, () =>
                brickwork(builder, 21.262, 12.87, 0, 0xe5_bd_91),
            );

            box(metal, trim, s * 8.217, 12.871, -26.745, 0.458, 0.171, 21.373);
            box(metal, 0x90_79_6a, s * 8.206, 7.454, -16.668, 0.439, 15.497, 0.384);
        }

        box(matte, tile, 0, 7.672, -4.273, aw, 16.804, 6.659);
        box(matte, tile, 0, 7.672, -1.11, aw - r * 2, 16.804, 2.182);
        brickwork(builder, aw - 2 * r, 16.132, 0.012, tile, -0.531, -aw * 0.5 + r);

        for (const s of [-1, 1]) {
            const end = (aw * 0.5 - r) * s;

            for (let j = 0; j < 9; j++) {
                const a = ((PI * 0.5 * (j + 0.5)) / 9) * s;

                const x = end + r * Math.sin(a),
                    z = r * (Math.cos(a) - 1) + 0.012;

                builder.pose(x, 0, z, -a, () =>
                    brickwork(
                        builder,
                        2 * r * Math.tan(PI / 36) + 0.004,
                        16.132,
                        0,
                        tile,
                        -0.531,
                        end + a * r - 0.081,
                    ),
                );
            }

            builder.pose(aw * 0.5 * s, 0, -2.284, -PI * 0.5 * s, () =>
                brickwork(builder, 2.794, 16.118, 0.009),
            );

            box(matte, tile, s * (aw * 0.5 - 0.34), 14.753, -5.931, 0.676, 2.717, 10.02);
        }

        box(metal, trim, 0, 16.128, -5.08, aw - 0.08, 0.123, 8.739);
        box(metal, trim, 0, 16.169, -0.658, aw - 1.42, 0.117, 1.388);

        for (const s of [-1, 1]) {
            builder.drum(
                metal,
                trim,
                s * (aw * 0.5 - r),
                16.146,
                -r,
                r + 0.042,
                0.141,
                r + 0.034,
                28,
            );
        }

        builder.pose(0, 10.01, 0.058, 0, () => profiles(builder));
        // rounded projection at the garden side of the hall
        box(builder.plaster, 0xdb_ac_7f, 0, 5.935, -35.823, w, 13.737, 2.998);
        box(metal, trim, 0, 12.832, -26.776, w + 0.093, 0.151, 21.491);

        builder.pose(0, 0, -span, PI, () => {
            brickwork(builder, w, 12.724, 0, 0xc5_8a_5d);

            for (const x of [-6.015, 6.015]) {
                box(matte, 0x49_33_2d, x, 3.41, 0.148, 2.919, 9.169, 0.683);
                const n = 7;

                for (let i = 0; i < n; i++) {
                    box(
                        builder.glass,
                        0x6a_74_71,
                        x + (i - 3) * 0.386,
                        5.422,
                        0.521,
                        0.31,
                        5.064,
                        0.088,
                    );
                }

                box(matte, 0x60_33_29, x, 1.173, 0.534, 2.449, 2.434, 0.136);
                box(metal, 0x7e_33_2c, x, 2.623, 1.107, 3.012, 0.261, 1.744);
            }

            box(builder.plaster, 0xe6_88_46, 0, 4.994, 0.087, 8.019, 11.816, 0.141);

            for (const s of [-1, 1]) {
                builder.drum(
                    builder.plaster,
                    0xef_90_4a,
                    s * 3.85,
                    4.962,
                    0.121,
                    0.394,
                    11.869,
                    0.399,
                    16,
                );
            }

            addAddressPlate(builder, 'проспект Королёва', '14', 1.693, 3.518, 0.232);
        });
    });
};
