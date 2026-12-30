import {siteLamp, streetPart} from '../../../../city/furniture/fixture-parts.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    tsvetaevaParkOrigin,
    tsvetaevaSpotlights,
    tsvetaevaHearthPosition,
    tsvetaevaQuietBenches,
    tsvetaevaFestivalSeats,
    tsvetaevaPoetryStones,
    tsvetaevaMuseumGate,
} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const bronze = 0x59_42_34;
const timber = 0x62_3a_28;
const dark = 0x33_2c_28;
const iron = 0x33_36_32;
const white = 0xed_ec_e3;

const lamp = (builder, x, z) => {
    const {drum, metal} = builder;

    siteLamp(builder, x, z, 0, {classic: true, reach: 0}, () =>
        builder.pose(x, builder.ground(x, z), z, 0, () => {
            drum(metal, iron, 0, 1.441, 0, 0.063, 3.319, 0.043, 8);
            drum(metal, iron, 0, 0.129, 0, 0.121, 0.386, 0.088, 8);
            drum(metal, iron, 0, 3.032, 0, 0.085, 0.141, 0.161, 9);

            drum(
                builder.lamp,
                builder.light(0xff_ed_cd, 1.465),
                0,
                3.158,
                0,
                0.122,
                0.249,
                0.236,
                11,
            );

            drum(metal, 0x40_50_4a, 0, 3.303, 0, 0.293, 0.143, 0.11, 11);
            drum(metal, iron, 0, 3.405, 0, 0.117, 0.127, 0.039, 9);
            drum(metal, 0x65_70_6a, 0, 3.296, 0, 0.298, 0.039, 0.296);
        }),
    );
};

const quiet = builder => {
    const {box, metal, matte} = builder;

    streetPart(builder, 0, 0, 'bench', () => {
        for (const x of [-1.128, 0, 1.128]) {
            box(metal, dark, x, 0.153, 0, 0.166, 0.514, 0.454);
        }

        box(metal, dark, 0, 0.296, 0, 2.638, 0.138, 0.42);

        for (let i = 0; i < 23; i++) {
            box(
                matte,
                i % 3 === 0 ? 0x67_44_30 : timber,
                (i - 11) * 0.116,
                0.439,
                0,
                0.109,
                0.127,
                0.541,
            );
        }
    });

    streetPart(builder, 1.653, 0.023, 'bin', () => {
        box(metal, 0x24_25_21, 1.653, 0.32, 0.023, 0.386, 0.721, 0.386);

        for (let s = 0; s < 4; s++) {
            builder.pose(1.653, 0, 0.023, s * PI * 0.5, () => {
                for (let i = 0; i < 5; i++) {
                    box(matte, 0x68_49_38, (i - 2) * 0.08, 0.336, 0.196, 0.074, 0.637, 0.043);
                }

                box(metal, iron, 0, 0.689, 0.193, 0.431, 0.057, 0.055);
            });
        }
    });
};

// the two stands are concentric but cover unequal arcs, leaving three free approaches
const seats = builder => {
    const {box, matte, skin} = builder;
    const at = (x, z, h) => [x, builder.ground(x, z) + h, z];

    for (const arc of tsvetaevaFestivalSeats) {
        const row = (i, offset, h) => {
            const x = arc[i][0] - tsvetaevaHearthPosition[0],
                z = arc[i][1] - tsvetaevaHearthPosition[1];

            const delta = Math.hypot(x, z) || 0.01;
            return at(x + (x * offset) / delta, z + (z * offset) / delta, h);
        };

        for (let i = 1; i < arc.length; i++) {
            const section = (a, y, b, h, col) =>
                skin(
                    matte,
                    col,
                    [
                        [row(i - 1, a, y), row(i, a, y)],
                        [row(i - 1, b, h), row(i, b, h)],
                    ],
                    true,
                );

            for (let t = 0; t < 3; t++) {
                const d = t * 0.574 - 0.837,
                    h = (t + 1) * 0.38;

                for (let j = 0; j < 3; j++) {
                    section(
                        d,
                        h - 0.384 + j * 0.126,
                        d,
                        h - 0.251 + j * 0.126,
                        j % 2 ? 0x87_43_29 : 0x9b_51_33,
                    );
                }

                section(d - 0.037, h - 0.023, d - 0.037, h + 0.021, 0x5e_34_21);

                for (let j = 0; j < 4; j++) {
                    section(
                        d - 0.037 + j * 0.144,
                        h + 0.021,
                        d + 0.103 + j * 0.144,
                        h + 0.021,
                        (j + t + i) % 4 === 0 ? 0x9c_55_35 : 0xb7_6a_47,
                    );
                }

                for (const k of [i - 1, i]) {
                    if (k !== 0 && k !== arc.length - 1) {
                        continue;
                    }

                    skin(
                        matte,
                        0x72_41_2c,
                        [
                            [row(k, d, -0.077), row(k, d + 0.585, -0.077)],
                            [row(k, d, h + 0.018), row(k, d + 0.585, h + 0.018)],
                        ],
                        k === 0,
                    );
                }
            }

            section(0.893, 1.156, 0.893, -0.093, 0x67_3c_2a);
            builder.level(142);

            for (const s of [-0.769, -0.195, 0.379]) {
                const [x, y, z] = row(i - 1, s, (1 + (s + 0.769) / 0.574) * 0.38 + 0.029);
                box(builder.metal, 0x63_5c_55, x, y, z, 0.027, 0.014, 0.026);
            }

            builder.level();
        }
    }

    const edge = (i, r, h) => at(Math.sin((i * PI) / 20) * r, Math.cos((i * PI) / 20) * r, h);
    const hearthTop = 0xa8_a1_95;

    skin(
        builder.concrete,
        hearthTop,
        [0.006, 0.477, 1.036].map(r => Array.from({length: 41}, (_, i) => edge(i, r, -0.044))),
        true,
    );

    for (let i = 0; i < 40; i++) {
        builder.rod(
            builder.concrete,
            i % 2 ? 0x8a_86_83 : 0xaf_a7_9a,
            edge(i, 1.078, -0.027),
            edge(i + 1, 1.078, -0.027),
            0.103,
            0.091,
        );

        builder.rod(
            builder.concrete,
            0xa5_99_87,
            edge(i, 1.961, -0.045),
            edge(i + 1, 1.961, -0.045),
            0.068,
            0.064,
        );
    }

    for (let i = 0; i < 39; i++) {
        const [x, y, z] = edge(i * 3.745, 0.902 * (1 - (i % 10) * 0.089), -0.031);

        box(
            matte,
            i % 4 ? 0x82_76_6a : 0x56_51_4e,
            x,
            y,
            z,
            0.074 + 0.036 * (i % 3),
            0.011,
            0.036 + 0.014 * (i % 7),
            i * 0.829,
        );
    }
};

const boulder = (builder, k) => {
    const {box, pose, matte, metal} = builder;

    const shapes = [
        [0.478, -0.149],
        [0.501, 0.183],
        [0.379, 0.396],
        [0.201, 0.534],
        [0.012, 0.572],
    ];

    const rows = shapes.map(([r, y], i) =>
        Array.from({length: 11}, (_, n) => {
            const a = PI * n * 0.2;
            const l = r * (1 + 0.085 * Math.cos(3 * a + k * 1.71 - i * 0.34));

            return [
                l * Math.sin(a) - 0.024 * i,
                y + 0.043 * Math.sin(2 * a + k * 0.314),
                l * 0.781 * Math.cos(a) - 0.02 * i,
            ];
        }),
    );

    builder.skin(builder.granite, [0xb6_aa_a0, 0xa8_a0_91, 0xc0_c0_b9, 0x95_94_8c][k % 4], rows);

    pose(
        -0.025,
        0.338,
        0.252,
        0,
        () => {
            box(metal, bronze, 0, 0, 0, 0.332, 0.248, 0.041);
            box(metal, 0x25_23_1e, 0, 0, 0.021, 0.308, 0.229, 0.018);
            builder.level(89);

            builder.panel(
                builder.letters('МАРИНА ЦВЕТАЕВА'),
                0xf8_d7_9c,
                0,
                0.076,
                0.033,
                0.254,
                0.026,
            );

            for (const s of sides) {
                for (const d of sides) {
                    box(metal, 0xbb_97_64, 0.139 * s, 0.094 * d, 0.031, 0.013, 0.012, 0.007);
                }
            }

            for (let i = 0; i < 6; i++) {
                box(
                    matte,
                    0xc4_b3_99,
                    0,
                    0.038 - i * 0.018,
                    0.033,
                    i % 3 === 2 ? 0.147 : 0.204,
                    0.006,
                    0.003,
                );
            }

            builder.level();
        },
        1,
        -0.563,
    );
};

const park = builder => {
    for (const [x, z] of [...tsvetaevaSpotlights, ...builder.data.museumLights]) {
        lamp(builder, x, z);
    }

    for (const [i, [x, z, a, k]] of tsvetaevaPoetryStones.entries()) {
        builder.pose(x, builder.ground(x, z) - 0.028, z, a, () => boulder(builder, i), k);
    }

    for (const [x, z, a] of [
        [-13.42, -47.566, 0.159],
        [-36.735, 41.864, 1.646],
        tsvetaevaMuseumGate,
    ]) {
        for (const s of sides) {
            const u = x + Math.cos(a) * 1.366 * s,
                v = z + Math.sin(a) * 1.366 * s;

            builder.pose(u, builder.ground(u, v), v, a, () => {
                builder.box(builder.metal, iron, 0, 0.753, 0, 0.117, 1.76, 0.126);
                builder.box(builder.metal, 0x54_54_50, 0, 1.65, 0, 0.158, 0.085, 0.159);

                if (z === tsvetaevaMuseumGate[1] && s === 1) {
                    builder.box(
                        builder.metal,
                        0x73_58_39,
                        0.436,
                        1.357,
                        0.069,
                        0.777,
                        0.553,
                        0.057,
                    );

                    builder.panel(
                        builder.letters('ДОМ-МУЗЕЙ'),
                        white,
                        0.436,
                        1.445,
                        0.1,
                        0.572,
                        0.084,
                    );

                    builder.panel(
                        builder.letters('МАРИНЫ ЦВЕТАЕВОЙ'),
                        white,
                        0.436,
                        1.32,
                        0.1,
                        0.679,
                        0.069,
                    );
                }
            });
        }
    }
};

export const buildTsvetaevaPark = site => {
    site(createSiteFrame(tsvetaevaParkOrigin.x, tsvetaevaParkOrigin.z), park, 412, 97);

    // each section is grounded at its own anchor so benches follow the surface
    for (const [x, z, a] of tsvetaevaQuietBenches) {
        site(
            createSiteFrame(tsvetaevaParkOrigin.x + x, tsvetaevaParkOrigin.z + z, a),
            quiet,
            193,
            2,
        );
    }

    site(
        createSiteFrame(
            tsvetaevaParkOrigin.x + tsvetaevaHearthPosition[0],
            tsvetaevaParkOrigin.z + tsvetaevaHearthPosition[1],
        ),
        seats,
        376,
        13,
    );
};
