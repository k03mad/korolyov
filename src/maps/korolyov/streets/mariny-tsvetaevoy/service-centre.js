import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../kaliningradskaya/courtyard-lighting.js';

import {tsvetaevoyCafePoles, BALKAN_GRILL_WIDTH, BALKAN_GRILL_DEPTH} from './service-plan.js';

const {PI} = Math;
const silver = 0xbc_be_bc;
const slate = 0x34_38_3b;
const frame = 0x29_2b_2e;
const ivory = 0xe5_e1_d6;
const red = 0x9d_1c_26;
const blue = 0x15_44_8b;
const plum = 0x64_1d_2f;

const balkan = builder => {
    const {box, metal, matte, lamp, pose, light, panel, letters, level} = builder;
    const w = BALKAN_GRILL_WIDTH;
    const d = BALKAN_GRILL_DEPTH;
    box(matte, 0x70_46_2c, 0, 1.666, -d * 0.5, w, 3.713, d);
    box(metal, 0x40_40_44, 0, 3.376, -d * 0.5, w + 0.142, 0.691, d + 0.218);
    box(metal, 0x77_78_78, 0, 3.738, -d * 0.5, w + 0.293, 0.086, d + 0.324);

    for (const s of [-1, 1]) {
        box(metal, slate, s * (w * 0.5 - 0.062), 1.488, -0.031, 0.15, 3.234, 0.184);
    }

    const flame = builder.graphic(
        'balkanGrill',
        223,
        143,
        ctx => {
            ctx.fillStyle = '#ed5427';
            ctx.beginPath();
            ctx.arc(69, 70, 62, 0, PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fcba52';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(69, 70, 52, -2.14, -0.74);
            ctx.stroke();
            ctx.fillStyle = '#81331c';
            ctx.fillRect(7, 58, 197, 47);
            ctx.translate(8, 78);
            ctx.rotate(-0.246);
            ctx.fillStyle = '#fff4c9';
            ctx.font = '900 48px Arial';
            ctx.fillText('BALKAN', 0, -2, 196);
            ctx.fillText('GRILL', 0, 42, 158);
        },
        true,
    );

    for (const [x, z, width, a] of [
        [0, 0, w, 0],
        [-w * 0.5, -d * 0.5, d, PI * 0.5],
    ]) {
        pose(x, 0, z, a, () => {
            const dx = width * 0.276;

            if (a) {
                box(matte, slate, 0.142, 1.46, 0.025, width - 0.287, 3.227, 0.222);
            }

            for (let j = 0; j < 12; j++) {
                box(
                    metal,
                    j % 2 ? 0x9c_5d_31 : 0x8c_4f_28,
                    dx + (j - 5.5) * 0.148,
                    1.476,
                    0.116,
                    0.127,
                    3.067,
                    0.111,
                );
            }

            buildShopBay(builder, -0.88, 0.153, width - 2.057, 0.039, 2.943, {
                n: 3,
                id: 4,
                frame: slate,
                transom: 2.271,
                door: a ? -1 : 1,
                sill: 0.069,
            });

            box(metal, slate, -0.68, 3.028, 0.208, width - 1.42, 0.101, 0.371);
            box(lamp, light(0xff_e6_c6), -0.568, 2.981, 0.334, width * 0.507, 0.044, 0.036);

            panel(
                letters('Балкан Гриль'),
                light(0xff_f8_ef),
                -0.577,
                3.414,
                0.161,
                width * 0.647,
                0.423,
            );

            panel(flame, light(0xff_e9_de, 1.143), dx, 2.479, 0.225, 1.276, 0.758);
            box(metal, 0x9d_9c_99, width * 0.359, 3.294, 0.211, 0.106, 1.099, 0.19);
        });
    }

    level(103);

    for (const q of [-1, 1]) {
        box(metal, slate, 1.034, 0.359, 0.733 + q * 0.17, 0.681, 1.114, 0.061, 0, q * 0.349);
    }

    panel(letters('МЕНЮ'), light(0xfa_f2_d8, 0.769), 1.034, 0.654, 0.826, 0.564, 0.174, 0, -0.349);

    for (let i = 0; i < 5; i++) {
        box(
            matte,
            0xe5_d6_be,
            1.032,
            0.529 - i * 0.087,
            0.869 + i * 0.03,
            0.422,
            0.024,
            0.021,
            0,
            -0.349,
        );
    }

    level();
};

const driveIn = (builder, r, h) => {
    const {metal, box, matte, lamp, light, panel, letters, level} = builder;
    box(builder.corrugated, red, 0, h * 0.5 - 0.096, 0, r * 2, h + 0.326, 0.237);

    for (const s of [-1, 1]) {
        box(metal, blue, s * (r - 0.08), 3.238, 0.114, 0.154, 6.687, 0.134);
        box(metal, slate, s * 2.311, 1.845, 0.169, 0.103, 3.931, 0.167);
        box(metal, slate, s * 5.429, 6.851, 0.18, 0.381, 0.269, 0.306);
        box(lamp, light(0xf0_f6_ff), s * 5.429, 6.831, 0.363, 0.262, 0.121, 0.073);
    }

    box(metal, slate, 0, 3.892, 0.228, 4.726, 0.151, 0.166);
    box(metal, 0xb4_b3_ad, 0, 1.864, 0.158, 4.544, 3.848, 0.102);

    for (let j = 1; j <= 7; j++) {
        box(metal, 0x92_90_8a, 0, 0.483 * j, 0.224, 4.569, 0.019, 0.016);

        if (j < 3 || j > 5) {
            continue;
        }

        for (const s of [-1, 1]) {
            const x = s * 0.927,
                y = 0.491 * j - 0.148;

            box(matte, frame, x, y, 0.227, 0.774, 0.318, 0.053);
            box(builder.glass, 0x30_38_3f, x, y, 0.25, 0.708, 0.256, 0.024);
            box(metal, 0x74_76_76, x, y + 0.119, 0.261, 0.661, 0.029, 0.018);
        }
    }

    box(matte, slate, 0, 4.594, 0.174, 4.683, 0.08, 0.146);

    for (const i of [1, 2, 3]) {
        box(matte, slate, 0, 4.74 + i * 0.186, 0.174, 4.598, 0.04, 0.12);
    }

    box(metal, 0xf5_f2_e7, 1.167, 5.118, 0.261, 2.271, 0.991, 0.216);
    panel(letters('ВИЛ'), light(0x28_27_2d, 1.116), -1.216, 5.191, 0.32, 2.255, 0.694);
    panel(letters('ГУД'), 0x78_22_37, 1.184, 5.134, 0.395, 2.002, 0.735);
    box(matte, ivory, -1.167, 4.75, 0.315, 2.356, 0.185, 0.168);
    panel(letters('СЕТЬ УМНЫХ АВТОСЕРВИСОВ'), 0x37_3c_43, -1.167, 4.75, 0.411, 2.169, 0.126);
    box(matte, blue, 8.634, 4.238, 0.175, 1.367, 0.503, 0.129);
    panel(letters('ЦВЕТАЕВОЙ  3А'), 0xe7_ef_f1, 8.643, 4.238, 0.255, 1.223, 0.238);

    for (const u of [3.513, 6.72]) {
        box(matte, ivory, u, 1.905, 0.186, 0.722, 0.385, 0.096);
        box(matte, plum, u, 1.917, 0.247, 0.552, 0.042, 0.022);
    }

    level(129);

    for (let i = -54; i <= 54; i++) {
        if (Math.abs(i) > 13 || Math.abs(i) < 12) {
            const y = Math.abs(i) > 13 ? 3.264 : 5.174;
            const t = Math.abs(i) > 13 ? 6.476 : 2.474;
            box(metal, red, i * 0.176, y, 0.128, 0.024, t, 0.029);
        }
    }

    box(matte, frame, 1.898, 0.62, 0.249, 0.249, 0.101, 0.069);
    level();
};

const leadGrey = 0x55_57_53;

const coffee = builder => {
    const {metal, box, matte, panel, letters, lamp, light, rod, level} = builder;
    const colors = [0xc3_a1_7a, 0x82_5c_40, 0xb9_98_79, 0xc8_af_8b, 0x9a_77_55];
    box(matte, 0x6a_4e_3b, -6.057, 1.536, 0.112, 7.123, 3.564, 0.186);

    for (let i = 0; i < 24; i++) {
        const h = 0.077 + 0.143 * i;
        box(matte, colors[(i * 3 + Math.floor(i / 4)) % 5], -6.056, h, 0.217, 7.125, 0.133, 0.071);
    }

    buildShopBay(builder, -7.461, 0.261, 2.206, 0.032, 2.178, {
        n: 2,
        id: 4,
        frame: 0xc2_bd_b2,
        sill: 0.746,
        transom: 1.591,
    });

    buildShopBay(builder, -3.872, 0.26, 1.364, 0.048, 2.662, {
        n: 1,
        id: 4,
        frame: silver,
        transom: 2.269,
        door: 0,
        sill: 0.031,
    });

    panel(letters('КОФЕЙНЯ'), light(0xff_f4_e3, 1.169), -7.487, 2.898, 0.369, 2.681, 0.657);
    box(metal, frame, -5.375, 1.464, 0.291, 1.093, 1.185, 0.146);
    box(matte, 0xe5_c2_95, -5.375, 1.464, 0.382, 0.983, 1.074, 0.042);
    box(matte, 0x54_26_19, -5.375, 1.384, 0.452, 0.537, 0.289, 0.039);
    builder.orb(matte, ivory, -5.375, 1.416, 0.467, 0.249, 0.126, 0.024, 12);
    box(matte, 0x71_39_1e, -5.375, 1.537, 0.463, 0.431, 0.027, 0.039);
    rod(metal, frame, [-5.21, 2.987, 0.257], [-5.21, 2.872, 0.787], 0.056);
    box(lamp, light(0xff_c8_80), -5.21, 2.841, 0.768, 0.281, 0.093, 0.162);
    level(111);
    box(matte, frame, -9.174, 1.764, 0.288, 0.682, 1.063, 0.089);

    for (let j = 0; j < 8; j++) {
        box(
            matte,
            0xe9_e1_d5,
            -9.175,
            2.12 - j * 0.098,
            0.337,
            0.481 - (j % 3) * 0.061,
            0.026,
            0.018,
        );
    }

    for (const x of [-4.431, -4.317, -3.81, -3.251, -3.088]) {
        const y = 2.965 + 0.064 * Math.sin(16 * x);
        builder.orb(matte, 0x52_26_11, x, y, 0.304, 0.157, 0.102, 0.069, 9, 0.338);
        box(matte, 0x97_67_4c, x, y, 0.374, 0.162, 0.026, 0.022, 0, 0, -0.273);
    }

    box(matte, 0xf1_ed_e0, -2.761, 1.644, 0.269, 0.382, 0.693, 0.045);

    for (let i = 0; i < 5; i++) {
        box(matte, leadGrey, -2.757, 1.868 - i * 0.079, 0.302, 0.288, 0.022, 0.021);
    }

    level();
};

export const buildTsvetaevoyServiceCentre = builder => {
    const {box, metal, pose, matte, skin, level} = builder;
    const r = 9.697;
    const h = 6.373;
    const d = 32.544;

    pose(0, 0, -d * 0.5, PI * 0.5, () =>
        buildGabledRoof(builder, d + 0.744, r * 2 + 0.731, h, 8.244, 0x51_54_59, 0x31_34_3c, false),
    );

    for (const s of [-1, 1]) {
        const v = s > 0 ? 0 : -d;

        pose(0, 0, v, s > 0 ? 0 : PI, () => {
            skin(metal, blue, [
                [
                    [-r, h - 0.138, 0],
                    [r, h - 0.138, 0],
                ],
                [
                    [-0.003, 8.226, 0],
                    [0.003, 8.226, 0],
                ],
            ]);

            if (s > 0) {
                driveIn(builder, r, h);
            } else {
                box(builder.corrugated, blue, 0, h * 0.5 - 0.168, 0, 2 * r, h + 0.461, 0.145);
            }
        });

        pose(r * s, 0, -d * 0.5, -s * PI * 0.5, () => {
            box(builder.corrugated, blue, 0, h * 0.5 - 0.119, 0, d, h + 0.376, 0.172);

            for (let i = 0; i < 8; i++) {
                const x = d * (i / 8 - 0.5);
                box(metal, slate, x, 3.114, 0.119, 0.122, 6.67, 0.147);

                if (i !== 7) {
                    box(builder.glass, 0x56_62_70, x + 1.875, 4.789, 0.096, 2.747, 0.914, 0.241);
                }

                if (i !== 7) {
                    box(metal, silver, x + 1.875, 4.787, 0.231, 0.061, 1.01, 0.064);
                }
            }

            buildShutter(builder, 0, 0.107, 1.196, 0.03, 2.31, slate);

            if (s === -1) {
                buildWallMountedAcUnit(builder, -4.912, 3.652, 0.14);
            }
        });
    }

    coffee(builder);
    pose(-9.613 - BALKAN_GRILL_WIDTH * 0.5, 0, -0.304, 0, () => balkan(builder));

    for (const [i, t] of tsvetaevoyCafePoles.entries()) {
        buildCourtyardLightMast(builder, i + 3, t);
    }

    for (const u of [1, 2]) {
        buildOverheadLightWire(builder, 0, u, 3, 0.439, tsvetaevoyCafePoles);
    }

    level(112);

    for (const x of [-11.457, -11.932]) {
        pose(
            x,
            builder.ground(x, 2.38),
            2.38,
            0.438,
            () => buildBicycle(builder, matte, x < -11.61 ? 0xbd_6a_37 : 0x36_46_66, false, true),
            1,
            0,
            0.062,
        );
    }

    level();
};
