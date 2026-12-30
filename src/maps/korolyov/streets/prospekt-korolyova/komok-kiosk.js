import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math;
const sand = 0xc6_bc_a5;
const tin = 0x9e_a0_a3;
const ink = 0x2a_29_2c;
const ivory = 0xf2_ee_e6;
const brick = 0xb3_a9_9a;

const lantern = (builder, x, z) => {
    const {box, metal} = builder;

    const loop = [
        [-0.354, -0.997],
        [0, -1.384],
        [0.354, -0.997],
        [0.354, 0.997],
        [0, 1.384],
        [-0.354, 0.997],
    ];

    box(metal, ink, x, 2.1, z, 0.785, 1.995, 0.173);

    for (const [i, [u, y]] of loop.entries()) {
        const [u1, y1] = loop[(i + 1) % loop.length];

        builder.rod(
            metal,
            0x44_41_43,
            [x + u, y + 2.1, z + 0.099],
            [x + u1, y1 + 2.1, z + 0.099],
            0.079,
        );
    }

    box(builder.glass, 0x28_30_35, x, 2.1, z + 0.09, 0.607, 1.917, 0.055);
    box(metal, ink, x, 2.1, z + 0.125, 0.043, 2.487, 0.051);
};

const face = (builder, s) => {
    const {box, metal} = builder;
    box(metal, brick, s * 1.377, 2.491, 0.448, 2.787, 4.657, 0.766);
    box(metal, 0xc0_86_3e, s * 1.377, 1.841, 0.858, 2.808, 0.412, 0.224);
    box(metal, sand, s * 1.377, 4.348, 0.534, 2.791, 1.023, 0.768);
    box(metal, tin, s * 1.371, 4.893, 0.449, 2.859, 0.118, 1.206);

    if (s < 0) {
        buildShutter(builder, -1.444, 0.931, 2.066, 0.458, 2.748, 0x9c_9b_9b, true);
    } else {
        buildShopBay(builder, 1.37, 1.01, 2.236, 0.468, 2.696, {
            frame: ink,
            door: 0,
            n: 2,
            leaves: 2,
            id: 11,
            sill: 0.105,
            depth: 2.543,
        });
    }

    box(metal, ink, s * 1.424, 3.543, 0.998, 2.904, 0.759, 0.401);
    builder.level(121);

    for (let i = 0; i < 24; i++) {
        box(metal, 0xaa_9e_87, s * (i + 0.5) * 0.117, 4.338, 0.929, 0.016, 0.998, 0.014);
    }

    builder.level();
};

export const buildKomokKiosk = builder => {
    const {box, metal} = builder;

    builder.pose(32.736, 0, -20.727, PI, () => {
        buildCladding(builder, -6.938, 0.107, 13.883, -0.227, 4.713, sand, 1.311, 0.81);

        for (const s of [-1, 1]) {
            const x = s > 0 ? -3.969 : -8.141;
            lantern(builder, x, 0.188);
        }

        buildShopBay(builder, -11.632, 0.181, 4.447, 0.466, 3.016, {
            n: 4,
            id: 11,
            frame: ink,
            door: 0,
            sill: 0.064,
        });

        buildChannelLetters(
            builder,
            'ТАБАК',
            -11.627,
            3.996,
            0.241,
            3.072,
            0.48,
            0xb3_2c_36,
            ivory,
            0.171,
        );

        box(metal, 0xb5_ab_96, -6.242, 5.092, -2.337, 11.967, 0.887, 4.971);
        box(metal, ink, -6.245, 5.565, -2.337, 12.113, 0.092, 5.109);
        face(builder, -1);
    });

    builder.pose(32.736, 0, -20.727, PI * 0.5, () => {
        buildCladding(builder, 4.531, 0.155, 9.055, -0.186, 4.719, brick, 1.244, 0.817);
        box(metal, 0x28_48_85, 7.683, 4.061, 0.33, 2.781, 1.761, 0.795);

        buildShopBay(builder, 7.725, 0.231, 2.393, 0.416, 2.661, {
            n: 3,
            id: 14,
            frame: ivory,
            door: 1,
            sill: 0.062,
        });

        box(metal, sand, 4.536, 4.375, 0.454, 3.593, 1.274, 0.967);

        buildChannelLetters(
            builder,
            'СКУПКА',
            4.551,
            4.617,
            0.946,
            2.018,
            0.316,
            ivory,
            tin,
            0.076,
        );

        buildChannelLetters(
            builder,
            'ПРОДАЖА',
            4.551,
            4.128,
            0.946,
            2.301,
            0.316,
            ivory,
            tin,
            0.076,
        );

        lantern(builder, 4.642, 0.174);
        face(builder, 1);
    });

    builder.pose(32.736, 0, -20.727, PI * 0.75, () => {
        buildStoop(builder, 0, 0.343, 5.582, 0.474, 2, 0.122, 1.754, false);

        const a = 3.967,
            b = 6.231;

        for (const side of [-1, 1]) {
            for (let j = 0; j < 2; j++) {
                const d = j ? 0.229 : 1.415;

                builder.skin(
                    metal,
                    j ? 0x79_6c_5c : 0x39_42_51,
                    [
                        [
                            [0, a, d],
                            [side * 2.813, a, d],
                        ],
                        [
                            [0, b, d],
                            [side * 0.002, b, d],
                        ],
                    ],
                    side < 0,
                );
            }

            builder.rod(
                metal,
                sand,
                [side * 2.869, a - 0.09, 1.503],
                [0, b + 0.113, 1.503],
                0.281,
                0.551,
            );

            builder.rod(
                metal,
                ink,
                [side * 2.992, a + 0.14, 1.454],
                [0, b + 0.318, 1.454],
                0.076,
                0.693,
            );

            box(
                metal,
                0xa6_9b_85,
                side * 1.456,
                5.217,
                -0.371,
                3.87,
                0.178,
                4.372,
                0,
                0,
                -side * 0.668,
            );
        }

        box(metal, ink, 0, 3.541, 1.473, 3.219, 0.821, 0.59);
        buildChannelLetters(builder, 'КОМОК', 0, 3.55, 1.793, 2.95, 0.555, ivory, ink, 0.124);
        box(metal, 0x3f_3c_3a, 0, 1.789, 1.424, 0.207, 2.704, 0.213);
        buildEntryLights(builder, 0, 3.126, 1.446, 2.835, 2);
    });
};
