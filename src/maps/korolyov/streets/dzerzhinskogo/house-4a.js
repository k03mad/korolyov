import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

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

const buildTravelWindows = builder => {
    const {box, metal} = builder;

    const beach = builder.graphic('4a-palm', 228, 414, (c, w, h) => {
        const sky = c.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#468dac');
        sky.addColorStop(0.61, '#a5cfda');
        sky.addColorStop(0.62, '#477e98');
        sky.addColorStop(0.76, '#7cbec7');
        sky.addColorStop(0.85, '#dcdac8');
        sky.addColorStop(1, '#b2bcc2');
        c.fillStyle = sky;
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#4c656b';
        c.beginPath();
        c.moveTo(w + 3, 315);
        c.quadraticCurveTo(158, 262, 109, 173);
        c.lineWidth = 7;
        c.stroke();

        for (let i = 0; i < 9; i++) {
            const t = i * 0.62;
            c.beginPath();
            c.moveTo(109, 173);

            c.quadraticCurveTo(
                132 + 74 * Math.cos(t),
                116 + 67 * Math.sin(t),
                109 + 96 * Math.cos(t),
                163 + 78 * Math.sin(t),
            );

            c.quadraticCurveTo(122 + 63 * Math.cos(t), 119 + 69 * Math.sin(t), 109, 173);
            c.fillStyle = i % 2 ? '#386b60' : '#387275';
            c.fill();
        }
    });

    const tower = builder.graphic('4a-tower', 208, 414, (c, w, h) => {
        c.fillStyle = '#7798c8';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#eadabe';
        c.fillRect(0, 343, w, 71);
        c.fillRect(73, 121, 55, 231);
        c.fillStyle = '#bc8e60';

        for (const y of [145, 197, 269, 341]) {
            c.fillRect(68, y, 65, 11);
        }

        for (let j = 0; j < 4; j++) {
            c.fillRect(78 + j * 13, 211, 6, 56);
        }

        c.fillRect(89, 96, 23, 26);
        c.beginPath();
        c.arc(101, 86, 17, 0, PI * 2);
        c.fill();
        c.fillStyle = '#4c4a5d';

        for (const s of [-1, 1]) {
            c.beginPath();
            c.moveTo(104 + 104 * s, 0);
            c.lineTo(104 + 104 * s, 109);
            c.quadraticCurveTo(104 + 98 * s, 36, 104, 0);
            c.fill();
        }
    });

    for (const [x, w, picture] of [
        [2.759, 1.352, beach],
        [4.097, 1.09, tower],
    ]) {
        box(metal, zinc, x, 1.84, -0.203, w, 2.184, 0.157);
        builder.panel(picture, 0xff_ff_ff, x, 1.84, -0.104, w - 0.082, 2.075);
    }

    const shutter = 0xd2_d5_d4;
    box(metal, shutter, 1.479, 1.807, -0.039, 1.149, 2.357, 0.117);
    box(metal, light, 1.479, 3.073, 0.022, 1.341, 0.227, 0.259);
    builder.level(126);

    for (let i = 0; i < 30; i++) {
        box(metal, zinc, 1.479, 0.689 + i * 0.077, 0.026, 1.119, 0.013, 0.022);
    }

    for (let i = 0; i < 5; i++) {
        const x = 3.676 + i * 0.183;
        box(metal, iron, x, 2.293, -0.048, 0.033, 1.22, 0.041);
        box(metal, iron, 4.047, 2.764 - i * 0.239, -0.048, 0.955, 0.027, 0.039);
    }

    builder.level();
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
    sign('ГАРАНТИЯ', -3.277, 3.669, 1.406, 0.119, green);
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

    const logo = builder.graphic(
        'travelata-4a',
        576,
        117,
        c => {
            c.font = 'italic 900 101px Arial';
            c.shadowColor = 'rgba(0,0,0,.52)';
            c.shadowOffsetY = 6;
            c.fillStyle = '#2671b8';
            c.fillText('travelata', 6, 91, 432);
            c.fillStyle = '#e65d42';
            c.fillText('.ru', 436, 91, 134);
        },
        true,
    );

    builder.panel(logo, 0xff_ff_ff, 1.857, 4.039, 0.154, 2.839, 0.557);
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
    buildTravelWindows(builder);
    box(metal, 0xb5_45_34, 2.633, 3.261, -0.124, 4.231, 0.662, 0.176);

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

    box(matte, 0xea_b5_70, x - 0.222, 3.349, 0.048, 2.388, 0.697, 0.091);

    for (let i = 0; i < 4; i++) {
        box(
            matte,
            [0xd8_96_61, 0xe0_7a_62, 0xd8_60_62, 0xb6_4c_5d][i],
            x - 1.026,
            0.755 + i * 0.642,
            0.056,
            0.781,
            0.646,
            0.077,
        );
    }

    box(metal, zinc, x, 3.213, 0.453, 2.229, 0.115, 1.14, 0, 0.419);
    box(metal, zinc, x, 2.988, 0.993, 2.229, 0.291, 0.097);
    box(matte, 0x53_51_52, x + 1.285, 1.503, 0.136, 0.922, 3.011, 0.209);
    builder.level(118);

    for (const [v, h, col] of [
        [2.153, 0.546, 0xe1_df_d0],
        [1.576, 0.502, 0xae_67_50],
    ]) {
        box(matte, col, x + 1.285, v, 0.265, 0.753, h, 0.036);

        for (let i = 0; i < 3; i++) {
            box(matte, 0xe9_bf_a5, x + 1.334, v + 0.067 - i * 0.082, 0.293, 0.386, 0.034, 0.029);
        }
    }

    builder.level();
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
