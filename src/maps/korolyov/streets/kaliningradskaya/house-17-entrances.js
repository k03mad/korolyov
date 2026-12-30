import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {sheetWall, MINT, IRON} from '../../buildings/facades/precast.js';

import {BLOCK17_TWO_BACK, BLOCK17_TWO_END, BLOCK17_TWO_END_CAP} from './house-17-2-plan.js';

const {PI} = Math,
    paint = 0xf9_fa_f4,
    roof = 0x6a_2b_31,
    trim = 0x42_3e_37;

const vent = (builder, x, y, z, w, h) => {
    const {box, metal} = builder;
    box(metal, 0x35_31_2d, x, y, z, w, h, 0.066);

    for (let i = 0; i < 5; i++) {
        box(
            metal,
            0x74_69_66,
            x,
            y + h * (i - 2) * 0.188,
            z + 0.037,
            w + 0.02,
            h * 0.059,
            0.082,
            0,
            0.319,
        );
    }
};

// shelters over the stairs into the basement
export const buildHouse17Hatch = (
    builder,
    x,
    z,
    a,
    w = 4.254,
    d = 2.151,
    low = 0.716,
    high = 2.397,
    col = roof,
) => {
    builder.pose(x, 0, z, a, () => {
        const {box, metal, matte} = builder;
        const m = (high - low) / w;
        const y = (high + low) * 0.5;
        box(matte, 0xe3_db_c9, 0, (low - 1.11) * 0.5, d * 0.5, w, low + 0.778, d);
        box(metal, 0xab_a9_a4, 0, low - 0.144, d * 0.5, w + 0.096, 0.097, d + 0.082);

        const row = (rowX, rowY) => [
            [rowX, rowY, 0.046],
            [rowX, rowY, d],
        ];

        builder.skin(matte, 0x45_35_33, [
            [
                [-w * 0.5, low - 0.11, d - 0.055],
                [w * 0.5, low - 0.11, d - 0.055],
            ],
            [
                [-w * 0.5, high, d - 0.055],
                [w * 0.5, low, d - 0.055],
            ],
        ]);

        builder.skin(metal, trim, [row(-w * 0.5, low - 0.21), row(-w * 0.5, high)]);

        box(
            metal,
            col,
            0,
            y + 0.016,
            d * 0.5,
            w * Math.sqrt(1 + m * m) + 0.391,
            0.166,
            d + 0.272,
            0,
            0,
            -Math.atan(m),
        );

        builder.level(156);

        for (let i = 0; i < 14; i++) {
            const u = w * (i / 13 - 0.5);
            const span = y - u * m - low;
            box(metal, 0x6c_5a_50, u, low + span * 0.5, d - 0.041, 0.052, span + 0.11, 0.049);
        }

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                0x40_36_2f,
                0,
                y + 0.108,
                ((d + 0.163) * i) / 5,
                w * Math.sqrt(1 + m * m) + 0.389,
                0.046,
                0.069,
                0,
                0,
                -Math.atan(m),
            );
        }

        box(
            matte,
            0x34_2d_21,
            0,
            y - 0.007,
            d + 0.123,
            w * Math.sqrt(1 + m * m) + 0.429,
            0.216,
            0.063,
            0,
            0,
            -Math.atan(m),
        );

        builder.level();
    });
};

const club = builder => {
    const {box, metal, matte} = builder;

    // front of the orange bay is on the west, the stair runs north
    builder.pose(36.53, 0, BLOCK17_TWO_BACK, PI, () => {
        const h = 1.36;
        const z = 1.014;
        const w = 2.941;
        const u = 0.5 * w;
        const d = 3.12;
        box(matte, 0xe1_de_cb, 0, 1.811, z * 0.5, w, 4.311, z);
        box(matte, 0xff_fc_f8, 0, 2.567, z + 0.068, 1.174, 2.41, 0.138);
        box(metal, IRON, 0.431, 2.371, z + 0.158, 0.193, 0.038, 0.061);
        box(metal, IRON, 0.477, 2.298, z + 0.148, 0.06, 0.212, 0.03);

        for (const s of [-1, 1]) {
            const x = 0.967 * s;
            box(metal, paint, x, 2.899, z + 0.086, 0.882, 1.646, 0.174);
            box(builder.glass, 0x48_47_49, x, 2.913, z + 0.147, 0.764, 1.459, 0.094);
            box(matte, 0x91_3a_33, x, 1.679, z + 0.074, 0.893, 0.682, 0.169);
            box(metal, paint, x, 2.045, z + 0.125, 0.942, 0.084, 0.331);
            builder.level(168);

            for (let j = 0; j < 3; j++) {
                const a = x + 0.245 * (j - 1);
                box(metal, paint, a, 2.922, z + 0.236, 0.024, 1.515, 0.03);

                for (let i = 0; i < 3; i++) {
                    const y = 2.449 + i * 0.457;

                    for (const innerSide of [-1, 1]) {
                        box(
                            metal,
                            paint,
                            a,
                            y,
                            z + 0.247,
                            0.025,
                            0.221,
                            0.025,
                            0,
                            0,
                            innerSide * 0.723,
                        );
                    }
                }
            }

            builder.level();
        }

        box(builder.concrete, 0xa7_a1_90, 0, 0.225, d * 0.5, w, 2.237, d);

        for (const s of [-1, 1]) {
            box(builder.concrete, 0xbf_b8_a9, s * u, 0.147, d * 0.5, 0.04, 2.206, d);
        }

        for (let j = 0; j < 5; j++) {
            const y = h - 0.158 - j * 0.297;
            const innerU = j % 2 !== 0;

            sheetWall(
                builder,
                0,
                w,
                y - 0.126,
                y + 0.15,
                wallFinish.pebble,
                j > 1 ? 0x96_92_82 : 0xb7_b1_9e,
                0.132 * j,
                d + 0.011,
                4,
                wallStyle.precast,
            );

            if (j >= 0) {
                builder.level(187);
                box(matte, 0x66_5f_51, 0, y + 0.148, d + 0.028, w, 0.018, 0.019);

                for (let k = 0; k < 4; k++) {
                    box(
                        matte,
                        0x64_60_53,
                        (k - (innerU ? 1.657 : 1.324)) * 0.767,
                        y,
                        d + 0.023,
                        0.013,
                        0.278,
                        0.029,
                    );
                }

                builder.level();
            }
        }

        box(matte, 0xdf_db_ca, 0, h - 0.049, d * 0.5, w + 0.079, 0.109, d + 0.084);

        const rise = 0.172,
            run = 0.313;

        for (const s of [-1, 1]) {
            const x = s * (u - 0.041);
            box(metal, paint, x, h + 1.414, d - 0.137, 0.079, 2.822, 0.081);
            box(metal, 0x3c_39_34, x, 4.161, (d + z) * 0.5, 0.128, 0.091, d - z + 0.431);
            const v = d - 0.832 + s * 0.626;

            builder.rod(
                metal,
                0x38_35_31,
                [-u - 0.045, h - 0.11, v],
                [-u - 8.47 * run, h - 8.47 * rise - 0.111, v],
                0.128,
                0.168,
            );

            builder.rod(
                metal,
                paint,
                [-u, h + 0.961, v],
                [-u - 8 * run, h - 8 * rise + 0.961, v],
                0.052,
                0.049,
            );

            for (let n = 1; n < 4; n++) {
                const y = h + n * 0.227;

                builder.rod(
                    metal,
                    paint,
                    [-u, y, v],
                    [-u - 8 * run, y - 8 * rise, v],
                    0.022,
                    0.025,
                );
            }

            for (const i of [0, 4, 8]) {
                box(metal, paint, -u - run * i, h + 0.431 - i * rise, v, 0.046, 1.088, 0.041);
            }
        }

        for (let j = 1; j <= 9; j++) {
            const x = -u - (j - 0.5) * run,
                y = h - j * rise;

            box(metal, 0x74_50_44, x, y - 0.054, d - 0.83, run + 0.026, 0.104, 1.474);
            box(metal, paint, x - 0.051, y - 0.064, d - 0.83, run - 0.051, 0.087, 1.531);
        }

        for (let i = 1; i <= 4; i++) {
            const y = h + 0.241 * i;
            box(metal, paint, 0, y, d - 0.158, w, 0.04, 0.034);
            box(metal, paint, u - 0.052, y, (d + z) * 0.5, 0.046, 0.04, d - z - 0.231);
        }

        for (const x of [-0.535, 0.535]) {
            box(metal, paint, x, h + 0.477, d - 0.154, 0.042, 1.016, 0.031);
        }

        box(metal, 0x38_33_31, 0, 4.241, d * 0.5, w + 0.272, 0.134, d + 0.448);
        box(builder.corrugated, 0x64_67_60, 0, 4.333, d * 0.5, w + 0.307, 0.052, d + 0.473);
        box(metal, 0x61_59_50, 0, 4.172, d + 0.22, w + 0.348, 0.172, 0.051);
        box(builder.lamp, builder.light(0xff_f0_cc, 0.898), 0, 4.153, 1.969, 0.721, 0.052, 0.109);
    });

    buildHouse17Hatch(
        builder,
        BLOCK17_TWO_END,
        -24.395,
        -PI * 0.5,
        4.422,
        2.135,
        1.068,
        2.731,
        0x5d_50_37,
    );

    builder.pose(29.046, 0, -30.631, PI, () => {
        box(matte, 0xd3_c5_a7, 0, 0.341, 1.177, 4.631, 2.206, 2.331);
        box(matte, 0x5f_4e_3e, -2.324, 0.747, 1.193, 0.038, 1.387, 1.915);

        for (const s of [-1, 1]) {
            box(metal, roof, 0, 1.784, 1.169 + 0.627 * s, 4.946, 0.156, 1.765, 0, s * 0.598);
        }

        box(metal, roof, 0, 2.234, 1.172, 4.965, 0.11, 0.203);

        builder.skin(matte, 0x38_2a_23, [
            [
                [-2.328, 1.427, 0.024],
                [-2.328, 1.427, 2.331],
            ],
            [
                [-2.328, 2.233, 1.169],
                [-2.328, 2.233, 1.169],
            ],
        ]);
    });
};

const eastSteps = builder => {
    builder.pose(0, 0, BLOCK17_TWO_END_CAP, 0, () => {
        const {box, matte, metal} = builder;
        buildHouse17Hatch(builder, -33.669, 0, 0, 5.811, 2.039, 0.763, 2.145);
        const x = -27.064;
        const d = 1.655;
        box(matte, 0x8c_be_ae, x, 1.21, 0.084, 3.588, 1.711, 0.198);
        box(matte, 0x56_8b_83, x, 1.128, 0.194, 3.488, 2.128, 0.193);
        box(matte, 0x39_59_4a, x + 1.041, 1.148, 0.268, 1.042, 1.827, 0.181);
        box(metal, 0x26_25_24, x + 1.035, 1.214, 0.319, 0.839, 1.331, 0.069);

        for (let j = 0; j <= 7; j++) {
            box(
                builder.concrete,
                0xa3_a5_9a,
                x + (j - 3.5) * 0.436,
                0.064 + j * 0.101,
                0.931,
                0.455,
                0.784 + j * 0.206,
                d,
            );
        }

        box(matte, 0xc3_b1_96, x, 0.236, d + 0.054, 3.571, 1.073, 0.113);

        builder.skin(matte, 0xab_c8_b4, [
            [
                [x - 1.793, 0.723, d + 0.114],
                [x + 1.789, 0.723, d + 0.114],
            ],
            [
                [x - 1.793, 0.927, d + 0.114],
                [x + 1.789, 1.604, d + 0.114],
            ],
        ]);

        box(matte, MINT, x, 1.254, d + 0.037, 3.686, 0.138, 0.237, 0, 0, 0.185);
        addAddressPlate(builder, 'Калининградская ул.', '17/2', -26.993, 3.358, 0.138);
        vent(builder, -29.211, 1.614, 0.074, 1.059, 0.282);
    });
};

export const buildHouse17Annexes = builder => {
    eastSteps(builder);
    club(builder);
};
