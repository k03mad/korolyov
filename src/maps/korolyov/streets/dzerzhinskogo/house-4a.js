import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {handDisplay} from '../../../../city/shops/window-displays.js';

import {dzerzhinskogo4AArch} from './house-4a-plan.js';

const {PI} = Math;
const {left, right, front, back, roof} = dzerzhinskogo4AArch;

const edge = [
    [-10.572, 1.475],
    [-6.527, front],
    [10.572, front],
    [10.108, 6.478],
    [1.129, 6.31],
    [0.407, 7.717],
];

const height = 7.647;
const stone = 0xbe_b9_b0;
const base = 0x42_40_44;
const iron = 0x37_35_37;
const light = 0xe5_e2_dc;
const zinc = 0xb1_b1_b2;

const shield = (builder, x, w, z = 0, color = base, tile = wallFinish.squares) => {
    buildElevation(builder, {w, x, z, color, h: roof + 0.937, base: -0.887, width: 0, tile});
};

const office = (builder, x, w, vertical = false) => {
    const n = vertical ? Math.max(1, Math.round(w / 1.056)) : 1;
    const sill = vertical ? 4.964 : 4.826;
    const size = vertical ? 1.813 : 2.223;
    buildShopInterior(builder, 6, x, sill + size * 0.5, 0.018, w, size, 0, 0, 2.447, 0xca_cd_d1);

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            0xd4_d3_d0,
            x - w * 0.5 + (w * i) / n,
            sill + size * 0.5,
            0.042,
            0.063,
            size,
            0.089,
        );
    }

    for (const y of [sill, sill + size - 0.495, sill + size]) {
        builder.box(builder.metal, light, x, y, 0.062, w + 0.051, 0.076, 0.094);
    }

    builder.box(builder.metal, zinc, x, sill - 0.049, 0.11, w + 0.15, 0.085, 0.189, 0, 0.117);
};

const serviceDoor = (builder, x, y, z, color) => {
    const {box, metal} = builder;
    box(metal, 0x29_25_27, x, y + 1.092, z, 1.171, 2.278, 0.121);
    box(metal, color, x, y + 1.097, z + 0.079, 1.082, 2.177, 0.066);
    box(builder.matte, light, x, y + 1.523, z + 0.119, 0.302, 0.179, 0.023);
    box(metal, zinc, x - 0.399, y + 1.044, z + 0.164, 0.043, 0.26, 0.061);
    box(metal, 0x4e_51_4f, x - 0.629, y + 1.176, z + 0.12, 0.102, 0.164, 0.066);
};

const streetOffices = builder => {
    const {box, matte, metal} = builder;

    const sign = (text, x, y, w, h, tint) => {
        builder.panel(builder.letters(text), iron, x + 0.017, y - 0.014, 0.086, w, h);
        builder.panel(builder.letters(text), tint, x, y, 0.158, w, h);
    };

    for (const x of [-3.649, -1.167, 1.246, 3.722]) {
        office(builder, x, 1.143);
    }

    buildCondenser(builder, -2.324, 5.927, 0.163, -1);

    for (const x of [-4.426, 4.446]) {
        box(metal, 0x62_61_5e, x, 5.791, 0.051, 0.041, 2.919, 0.052);
        box(metal, 0x65_67_65, x, 7.116, 0.085, 0.139, 0.161, 0.106);
    }

    const green = 0x3a_96_6e;
    buildChannelLetters(builder, 'РЕСО', -3.277, 3.924, 0.106, 1.458, 0.414, green);
    buildChannelLetters(builder, 'СТРАХОВАНИЕ', -1.566, 3.923, 0.106, 1.613, 0.214, green);

    for (const s of [-1, 1]) {
        box(
            metal,
            green,
            -4.431,
            3.899,
            0.156,
            s > 0 ? 0.177 : 0.489,
            s > 0 ? 0.509 : 0.177,
            0.151,
        );
    }

    sign('travelata', 1.792, 4.031, 2.021, 0.448, 0x37_80_c6);
    sign('.ru', 3.042, 4.031, 0.522, 0.442, 0xd9_65_3d);
    sign('ТУРАГЕНТСТВО', 4.096, 4.046, 1.488, 0.187, 0x33_5d_a2);
    shield(builder, -1.976, 6.157, -1.057);
    shield(builder, -3.428, 3.118, -0.966, 0xb3_b4_b2, wallFinish.metal);
    shield(builder, 3.023, 4.126, -0.278);
    box(builder.concrete, 0x86_82_85, -0.011, roof - 0.125, -0.643, 10.031, 0.254, 1.542);

    builder.pose(-3.241, 0, -0.839, 0, () => {
        serviceDoor(builder, 0, 0.682, 0.062, 0x41_40_3c);
        const w = 2.328;
        box(builder.concrete, 0xb7_bb_b8, -0.491, 0.222, 1.458, w, 1.087, 2.79);
        box(metal, 0xd4_d7_d2, -0.51, 1.078, 2.843, w, 0.881, 0.123);
        box(metal, zinc, -0.508, 1.554, 2.843, w + 0.129, 0.058, 0.176);

        for (const s of [-1, 1]) {
            const x = -0.491 + s * w * 0.476;
            box(metal, 0xb9_c0_c2, x, 1.093, 1.416, 0.12, 0.941, 2.817);
            box(metal, 0xe3_e6_db, x, 1.564, 1.416, 0.151, 0.059, 2.872);
        }

        for (let i = 0; i < 5; i++) {
            const y = 0.659 - 0.159 * i;

            box(
                builder.concrete,
                0x8e_87_82,
                -0.496,
                y - 0.074,
                3.046 + i * 0.277,
                w + 0.056,
                0.19,
                0.317,
            );
        }
    });

    serviceDoor(builder, -1.031, 0.116, -0.919, 0x58_39_29);
    box(matte, 0x4b_43_43, 0.815, 1.747, -0.514, 0.321, 3.848, 1.054);
    serviceDoor(builder, 1.479, 0.614, -0.191, light);
    buildShopInterior(builder, 13, 1.479, 1.708, -0.042, 0.906, 1.886);
    box(metal, 0xb5_45_34, 2.633, 3.261, -0.124, 4.231, 0.662, 0.176);
    const glass = handDisplay(builder);

    for (const [x, w, k] of [
        [2.759, 1.352, 5],
        [4.097, 1.09, 0],
    ]) {
        box(metal, zinc, x, 1.836, -0.209, w, 2.222, 0.163);
        glass.poster(k, x, 1.84, -0.093, w - 0.092, 2.069);
    }

    box(builder.concrete, 0x51_52_54, 2.783, 0.199, 0.388, 4.317, 1.019, 1.718);

    for (const x of [0.881, 4.697]) {
        box(metal, iron, x, 1.714, 0.969, 0.069, 2.223, 0.066);

        builder.orb(
            builder.lamp,
            builder.light(0xff_df_bd),
            x,
            2.867,
            0.969,
            0.143,
            0.143,
            0.14,
            9,
        );
    }

    builder.level(138);

    for (let i = 0; i < 18; i++) {
        box(metal, 0x9c_a5_a3, -4.77 + i * 0.12, 0.91, 2.098, 0.041, 1.269, 0.058);
    }

    for (let i = 0; i < 6; i++) {
        box(
            matte,
            i % 2 ? 0xa9_d0_b1 : 0xef_bc_7c,
            1.307 + (i % 2) * 0.383,
            2.196 - Math.floor(i / 2) * 0.373,
            0.042,
            0.294,
            0.311,
            0.018,
        );
    }

    builder.level();
};

const barred = (builder, x, y, w) => {
    const {box, metal} = builder;
    box(metal, light, x, y, 0.057, w, 1.488, 0.156);
    buildShopInterior(builder, 6, x, y, 0.161, w - 0.189, 1.335, 0, 0, 1.091);

    for (let j = 0; j < 7; j++) {
        box(metal, 0xac_a3_94, x + ((j - 3) * (w - 0.221)) / 6, y, 0.209, 0.029, 1.373, 0.035);
    }

    for (const s of [-1, 1]) {
        box(metal, 0xba_af_9d, x, y + s * 0.418, 0.222, w, 0.038, 0.06);
    }
};

const workshop = builder => {
    const {box, metal, matte} = builder;
    const x = 2.204;
    serviceDoor(builder, x, 0.479, 0.054, 0x64_4c_3f);
    barred(builder, 4.116, 2.314, 1.361);
    box(metal, 0x56_4f_49, x, 2.931, 0.484, 1.822, 0.095, 1.024, 0, 0.095);

    for (let j = 0; j < 3; j++) {
        box(metal, 0x90_6e_51, x, 0.437 - 0.164 * j, 0.483 + j * 0.32, 1.26, 0.092, 0.386);

        for (const s of [-1, 1]) {
            box(
                metal,
                iron,
                x + 0.546 * s,
                0.164 - 0.078 * j,
                0.514 + j * 0.321,
                0.069,
                0.615 - 0.142 * j,
                0.064,
            );
        }
    }

    for (const s of [-1, 1]) {
        const u = x + 0.608 * s;

        builder.line(
            metal,
            zinc,
            [
                [u, 1.352, 0.282],
                [u, 1.352, 0.526],
                [u, 0.828, 1.223],
                [u, 0.088, 1.224],
            ],
            0.05,
        );

        box(metal, zinc, u, 0.879, 0.49, 0.038, 1.015, 0.043);
    }

    box(matte, 0x49_32_35, x, 3.236, 0.134, 2.144, 0.493, 0.213);

    builder.panel(
        builder.letters('MISS  BEAUTY'),
        builder.light(0xee_cc_ab),
        x,
        3.238,
        0.268,
        1.932,
        0.318,
    );

    box(metal, 0xb8_4d_30, 3.16, 2.049, 0.153, 0.496, 0.707, 0.068);

    for (let j = 0; j < 4; j++) {
        box(matte, 0xf5_df_bf, 3.16, 2.15 - 0.071 * j, 0.201, 0.292, 0.036, 0.023);
    }
};

const tunnel = builder => {
    const {box, matte, metal} = builder;
    const d = back - front;
    const w = right - left;
    const u = (right + left) * 0.5;
    const v = (front + back) * 0.5;
    const shade = 0x64_5f_5a;
    box(builder.concrete, shade, u, roof + 0.069, v, w + 0.301, 0.231, d + 0.098);
    const x0 = -6.531;

    for (const s of [-1, 1]) {
        builder.pose(u + s * (w * 0.5 + 0.017), 0, v, s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d + 0.034,
                h: roof + 1.211,
                base: -0.909,
                width: 0,
                color: 0x9c_94_86,
                tile: wallFinish.concrete,
            });

            shield(builder, 0, d, 0.137, 0x4c_49_49);
            box(builder.concrete, 0x40_3c_37, 0, 0.107, 0.116, d, 0.481, 0.153);
            box(metal, zinc, 0, roof - 0.245, 0.149, d, 0.056, 0.104);

            for (const x of [-5.296, 5.396]) {
                box(metal, 0x54_50_50, x, 1.981, 0.176, 0.825, 0.171, 0.129);

                for (let l = 0; l < 3; l++) {
                    box(
                        matte,
                        0xc3_bc_a9,
                        x + (l - 1) * 0.233,
                        1.978,
                        0.254,
                        0.119,
                        0.162,
                        0.026,
                        0,
                        0,
                        0.34,
                    );
                }
            }
        });
    }

    for (const z of dzerzhinskogo4AArch.lights) {
        box(metal, 0x4a_49_44, u, roof - 0.123, z, 1.154, 0.121, 0.391);
        box(builder.lamp, builder.light(0xff_e6_c6), u, roof - 0.196, z, 0.947, 0.044, 0.217);
    }

    builder.pose(0, 0, front, PI, () => {
        shield(builder, -(x0 + left) * 0.5, left - x0);
        shield(builder, -(right + 10.572) * 0.5, 10.572 - right);
        shield(builder, 0.959, 10.682, 0.01, 0xc3_c2_b9, wallFinish.metal);

        for (let i = 0; i < 3; i++) {
            barred(builder, -4.275 + i * 3.667, 1.95, 2.586);
        }

        addAddressPlate(builder, 'улица Дзержинского', '4А', -0.846, 3.239, 0.216);
    });

    builder.pose(0, 0, 6.377, 0.018, () => {
        shield(builder, (left + 1.06) * 0.5, left - 1.06);
        shield(builder, (10.09 + right) * 0.5, 10.09 - right);
        workshop(builder);
        box(metal, 0x40_3f_3c, u, 3.994, 0.483, w + 0.524, 0.204, 1.027);
        box(metal, 0x3b_38_38, u, 4.633, 0.91, w + 0.163, 0.048, 0.045);
        builder.level(207);

        for (let i = 0; i < 19; i++) {
            box(metal, 0x62_4f_44, u + ((i - 9) * w) / 18, 4.316, 0.904, 0.027, 0.676, 0.028);
        }

        builder.level();
    });
};

export const buildDzerzhinskogo4A = builder => {
    const {box, metal} = builder;
    buildGlassRoof(builder, edge, height, 0.167, 0x80_82_80, iron);

    for (const [i, [x, z]] of edge.entries()) {
        const [u, v] = edge[(i + 1) % edge.length],
            w = Math.hypot(u - x, v - z);

        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(z - v, x - u), () => {
            buildElevation(builder, {
                w,
                base: roof - 0.142,
                h: height - roof + 0.211,
                width: 0,
                tile: wallFinish.concrete,
                color: stone,
            });

            box(metal, 0x63_63_60, 0, height - 0.032, 0.065, w + 0.075, 0.164, 0.141);

            if (!i) {
                streetOffices(builder);
            } else if (i === 1) {
                office(builder, 2, 11.611, true);
                office(builder, -6.431, 2.16, true);

                for (const innerX of [-3.392, 5.669]) {
                    buildCondenser(builder, innerX, 4.613, 0.188, 1, 0.883);
                }
            } else if (i === 3) {
                for (let k = 0; k < 4; k++) {
                    office(builder, ((k - 1.5) * w) / 4, 1.289);
                }
            } else {
                shield(builder, 0, w);

                if (w > 6) {
                    office(builder, w * 0.063, 1.183);
                }
            }
        });
    }

    tunnel(builder);
};
