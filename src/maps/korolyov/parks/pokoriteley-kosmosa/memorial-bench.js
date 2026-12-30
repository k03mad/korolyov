import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {createAtlasTile} from '../../../../engine/geometry/assembly.js';
import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';
import {buildGagarinAndKorolyovFigures} from '../../landmarks/kalinin-palace/gagarin-and-korolyov.js';

// three levels of polished stone with a dark inlay and a radial joint at each sector
const dais = builder => {
    const {w, box, drum, panel, shadow, skin, level} = builder;
    const map = createAtlasTile(w.pediment, 0, 1);

    const stone = applyCityLighting(
        w,
        standard(0xff_ff_ff, 0.253, 0.319, {
            map,
            vertexColors: true,
            bumpMap: map,
            bumpScale: 0.006,
            roughnessMap: map,
        }),
        'landmark',
    );

    const core = 0x5c_53_60;
    const side = 0x50_49_56;
    const lip = 0x89_87_87;
    const grout = 0x30_2c_32;

    const platform = (y, r, inner, c, t, n, sectors, depth = 0.104) => {
        const base = y - depth;

        drum(
            stone,
            side,
            0,
            base + depth * 0.5 - 0.007,
            0.121,
            r - 0.016,
            depth + 0.005,
            r - 0.016,
            n,
        );

        drum(stone, grout, 0, y - 0.024, 0.121, r, 0.023, r, n);
        drum(stone, c, 0, y - 0.013, 0.121, r, 0.026, r - 0.007, n);

        if (inner) {
            drum(stone, t, 0, y + 0.001, 0.121, inner, 0.006, inner, n);
        }

        level(84);

        for (let i = 0; i < sectors; i++) {
            const a = (i * Math.PI * 2) / sectors,
                u = Math.sin(a),
                v = Math.cos(a);

            const span = inner || r - 0.36;

            const make = (offset, h, makeSide) => [
                u * offset + v * makeSide,
                h,
                0.121 + v * offset - u * makeSide,
            ];

            skin(stone, grout, [
                [make(r - 0.015, y + 0.001, -0.002), make(r - 0.015, y + 0.001, 0.002)],
                [make(span, y + 0.001, -0.002), make(span, y + 0.001, 0.002)],
            ]);

            if (depth < 0.09) {
                continue;
            }

            box(
                stone,
                0x95_8c_89,
                u * (r - 0.015),
                base + 0.044,
                0.121 + v * (r - 0.015),
                0.006,
                0.086,
                0.005,
                -a,
            );
        }

        level();
    };

    platform(0.071, 3.319, 0, lip, core, 120, 24, 0.175);
    platform(0.172, 3.03, 0, 0x72_6f_76, core, 120, 24);
    platform(0.273, 2.737, 0, 0x71_6c_71, core, 120, 24);
    platform(0.374, 2.447, 2.038, lip, core, 120, 24);
    box(stone, core, 0, 0.409, 0.127, 2.483, 0.075, 1.528);
    box(stone, 0x77_70_71, 0, 0.449, 0.127, 2.478, 0.008, 1.522);
    panel(shadow, 0x17_18_1b, 0, 0.456, 0.034, 2.884, 1.277, 0, -Math.PI * 0.5);

    for (const x of [-0.435, 0.015, 0.39]) {
        panel(shadow, 0x12_17_20, x, 0.457, 0.663, 0.416, 0.615, 0, -Math.PI * 0.5);
    }

    for (const s of [-1, 1]) {
        for (const v of [-0.239, 0.228]) {
            panel(shadow, 0x11_16_18, 0.864 * s, 0.457, v, 0.387, 0.462, 0, -Math.PI * 0.5);
        }
    }
};

const seat = (builder, metal) => {
    const {box, pose, level, rod} = builder;

    const board = 0xa7_ba_b5,
        face = 0xc2_ce_c6,
        iron = 0x89_94_90;

    level(171);

    // individually angled slats over a cast arch at either end
    for (const [h, z, a] of [
        [0.375, 0.321, 0.41],
        [0.438, 0.277, 0.147],
        [0.452, 0.19, 0.014],
        [0.452, 0.103, -0.057],
        [0.447, 0.016, -0.077],
        [0.442, -0.068, -0.076],
        [0.437, -0.154, 0.021],
        [0.443, -0.231, 0.012],
        [0.509, -0.298, -0.153],
        [0.584, -0.314, -0.139],
        [0.659, -0.329, -0.156],
        [0.733, -0.344, -0.172],
        [0.807, -0.357, -0.181],
        [0.882, -0.372, -0.194],
    ]) {
        const back = h > 0.5 || h < 0.411;

        pose(
            0,
            h,
            z,
            0,
            () => {
                box(metal, board, 0, 0, 0, 2.032, back ? 0.051 : 0.029, back ? 0.031 : 0.076);

                box(
                    metal,
                    face,
                    0,
                    back ? 0.022 : 0.012,
                    back ? 0.013 : 0.032,
                    2.029,
                    0.007,
                    0.008,
                );
            },
            1,
            a,
        );
    }

    for (const s of [-1, 1]) {
        const x = s * 0.86;
        box(metal, iron, x, 0.421, -0.024, 0.068, 0.066, 0.631);

        const span = [
            [-0.287, 0],
            [-0.278, 0.177],
            [-0.277, 0.356],
            [-0.376, 0.659],
            [-0.417, 0.895],
        ];

        for (const strip of [
            span,
            [
                [0.237, 0],
                [0.227, 0.147],
                [0.226, 0.306],
                [0.242, 0.408],
            ],
            [
                [-0.281, 0.298],
                [-0.216, 0.358],
                [-0.109, 0.391],
                [0.09, 0.397],
                [0.169, 0.373],
                [0.217, 0.301],
            ],
        ]) {
            for (let i = 1; i < strip.length; i++) {
                const [v, h] = strip[i - 1],
                    [z, y] = strip[i];

                rod(metal, iron, [x, h, v], [x, y, z], 0.069, 0.055);
            }
        }
    }

    level();
};

// laid carnations, a red ribbon and white daisies against the polished side of the slab
const flowers = builder => {
    const {level, rod, line, orb, matte} = builder;
    level(39);

    for (const [x, y, z, dx, dy, dz, n] of [
        [-0.048, 0.539, 0.766, -0.451, -0.054, -0.032, 5],
        [0.383, 1.278, 0.479, 0.377, -0.267, -0.216, 3],
    ]) {
        for (let i = 0; i < n; i++) {
            const offset = i - (n - 1) * 0.5;
            const u = x + 0.051 * Math.sin(4 * i + 0.27) + 0.013 * offset;
            const v = z + 0.047 * offset;
            const h = y + 0.022 * Math.sin(9 * i);
            const mid = [x + dx * 0.38, y + dy * 0.39, z + dz * 0.38];

            line(
                matte,
                0x40_5e_25,
                [
                    [u, h, v],
                    mid,
                    [
                        x + dx + 0.035 * Math.sin(i),
                        y + dy + 0.012 * offset,
                        z + dz + 0.033 * offset,
                    ],
                ],
                0.0054,
                0.0054,
                5,
            );

            const start = [
                u * 0.518 + mid[0] * 0.482,
                h * 0.518 + mid[1] * 0.482,
                v * 0.518 + mid[2] * 0.482,
            ];

            for (const s of [-1, 1]) {
                rod(
                    matte,
                    0x49_71_2c,
                    start,
                    [start[0] + s * 0.056, start[1] + 0.053, start[2] - 0.088],
                    0.019,
                    0.005,
                );
            }

            const red = i % 3 !== 2;
            orb(matte, red ? 0xb5_14_28 : 0xdb_cd_ac, u, h, v, 0.032, 0.029, 0.032, 7);

            for (let j = 0; j < 7; j++) {
                const a = (2 * Math.PI * j) / 7;

                let orbColor;

                if (red) {
                    orbColor = j % 2 ? 0xd2_11_29 : 0xe6_34_49;
                } else {
                    orbColor = 0xff_fb_eb;
                }

                orb(
                    matte,
                    orbColor,
                    u + 0.024 * Math.cos(a),
                    h + 0.018 + 0.003 * (j % 3),
                    v + 0.025 * Math.sin(a),
                    0.024,
                    0.018,
                    0.023,
                    5,
                );
            }

            orb(matte, red ? 0xcc_0b_0b : 0xf9_aa_14, u, h + 0.035, v, 0.013, 0.012, 0.014, 6);
        }
    }

    line(
        matte,
        0xb1_0f_16,
        [
            [-0.209, 0.481, 0.711],
            [-0.186, 0.525, 0.758],
            [-0.184, 0.489, 0.788],
            [-0.073, 0.456, 0.889],
            [-0.105, 0.384, 0.901],
            [-0.069, 0.382, 0.983],
        ],
        0.024,
        0.007,
    );

    level();
};

export const buildGagarinKorolyovBench = builder => {
    dais(builder);
    builder.pose(0, 0.453, 0, 0, () => seat(builder, buildGagarinAndKorolyovFigures(builder)));
    flowers(builder);
};

export const buildCosmonautMemorialDetails = builder => {
    const {level, ground, box, rod, drum, orb, lamp, metal, matte, granite, pose, panel, shadow} =
        builder;

    const {lights, seats} = builder.data.cosmonautGarden;
    const zinc = 0x9e_a5_a8;
    const head = 0x73_78_7b;
    const white = 0xec_ef_e9;

    for (const [x, z, s] of lights) {
        const y = ground(x, z);
        level(269);
        drum(metal, zinc, x, y + 2.873, z, 0.082, 5.879, 0.05, 9);
        rod(metal, zinc, [x, y + 5.361, z], [x - s * 1.103, y + 5.63, z], 0.081, 0.084, 7);
        orb(metal, head, x - s * 1.093, y + 5.603, z, 0.233, 0.084, 0.144, 10);
        orb(lamp, white, x - s * 1.115, y + 5.556, z, 0.191, 0.054, 0.107, 9);
        level(99);
        drum(metal, head, x, y + 0.05, z, 0.119, 0.242, 0.112, 8);
        box(metal, zinc, x - 0.478 * s, y + 4.937, z, 1.013, 0.028, 0.044);
        panel(shadow, 0x43_44_41, x, y - 0.006, z, 1.092, 1.136, 0, -Math.PI * 0.5);
    }

    for (const [x, z, a, body] of seats) {
        const y = ground(x, z);
        level(167);
        panel(shadow, 0x19_1d_1f, x, y - 0.007, z, 3.012, 1.116, a, -Math.PI * 0.5);

        streetPart(
            builder,
            x,
            z,
            'bench',
            () =>
                pose(x, y, z, a, () => {
                    for (const s of [-1, 1]) {
                        box(granite, 0xf6_f5_f3, s * 0.99, 0.178, 0, 0.298, 0.521, 0.627);
                    }

                    box(metal, 0x47_40_44, 0, 0.333, 0, 1.757, 0.107, 0.415);

                    for (let i = 0; i < 5; i++) {
                        box(matte, 0x9c_76_58, 0, 0.408, 0.122 * (i - 2), 1.713, 0.077, 0.111);
                    }
                }),
            y,
            body,
        );
    }

    level();
};
