import {
    buildArchedAwning,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildChainLetters,
    buildCladding,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildPyaterochkaLogo} from '../suvorova/pyaterochka.js';

import {servicesDoor, shopEnd, shopFront, storeDoor} from './polevoy-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const ironGrey = 0x6a_6c_68;
const umber = 0x40_32_2b;
const black = 0x29_2b_2a;
const steel = 0xbe_c3_c4;
const stone = 0x9a_91_82;
const sand = 0xc3_a0_6d;
const ivory = 0xe6_e0_d7;
const cream = 0xc9_bf_ac;
const white = 0xff_ff_ff;
const red = 0xcc_26_23;
const top = 12.747;
const end = shopEnd;
const face = shopFront;

const buildGlazing = (builder, x, y, z, w, h, panes, rows = 1, tint = 0x83_8c_8c) => {
    const {box, metal, glass, level} = builder;
    box(metal, umber, x, y, z + 0.067, w + 0.047, h + 0.048, 0.12);
    box(glass, tint, x, y, z + 0.137, w - 0.134, h - 0.139, 0.038);

    for (let i = 1; i < panes; i++) {
        box(metal, umber, x - w / 2 + (w * i) / panes, y, z + 0.173, 0.068, h, 0.067);
    }

    for (let i = 1; i < rows; i++) {
        box(metal, umber, x, y - h / 2 + (h * i) / rows, z + 0.173, w, 0.072, 0.069);
    }

    level(151);
    box(metal, black, x, y - h / 2, z + 0.158, w + 0.155, 0.047, 0.247);
    level();
};

const buildDoor = (builder, x, y, z, w, h) => {
    const {box, metal, level} = builder;
    buildGlazing(builder, x, y + h * 0.5, z, w, h, 2, 1, 0x33_39_36);
    box(metal, umber, x, y + 0.236, z + 0.181, w, 0.174, 0.059);
    level(112);

    for (const s of sides) {
        box(metal, steel, x + s * 0.116, y + 1.168, z + 0.271, 0.038, 0.467, 0.066);

        for (const dy of [0.964, 1.362]) {
            box(metal, steel, x + s * 0.116, y + dy, z + 0.22, 0.036, 0.034, 0.131);
        }
    }

    level();
};

const buildRamp = (builder, x, y) => {
    const {box, metal, granite, rod} = builder;
    const run = 5.694;
    const start = x + 2.041;
    const slope = 0.459;
    const t = Math.atan2(slope, run);

    builder.pose(
        start + run / 2,
        y - slope / 2 - 0.147,
        0.876,
        0,
        () => {
            box(granite, stone, 0, 0, 0, run + 0.054, 0.287, 1.278);
        },
        1,
        0,
        -t,
    );

    for (const z of [0.313, 1.439]) {
        for (let i = 0; i < 4; i++) {
            const u = start + (run * i) / 3;
            box(metal, steel, u, y + 0.434 - (slope * i) / 3, z, 0.046, 0.877, 0.046);
        }

        for (const h of [0.692, 0.918]) {
            rod(
                metal,
                steel,
                [start - 0.073, y + h, z],
                [start + run + 0.081, y + h - slope, z],
                0.048,
                0.048,
                6,
            );
        }
    }
};

const buildStore = (builder, y) => {
    const {box, metal, matte} = builder;
    const x = storeDoor;
    const level = y + 0.467;
    buildStoop(builder, x, 0.011, 4.163, level, 3, 0.154, 1.642, true);

    for (let i = 0; i < 3; i++) {
        box(
            matte,
            0xe2_bc_48,
            x,
            level - i * 0.154 - 0.032,
            1.659 + 0.326 * i,
            4.087,
            0.064,
            0.019,
        );
    }

    buildDoor(builder, x, level, 0.041, 1.743, 2.411);
    buildShopInterior(builder, 16, x, level + 1.231, 0.204, 1.601, 2.218, 0, 0, 2.074, 0xd7_d4_b7);
    buildRamp(builder, x, level);

    for (const u of [-7.617, -3.536, 0.537, 4.617, 8.694, 12.113]) {
        buildGlazing(builder, u, 2.465, 0.019, 1.827, 2.092, 2, 1, 0x39_41_3c);
        buildShopInterior(builder, 16, u, 2.465, 0.183, 1.689, 1.949, 0, 0, 2.864, 0x88_8e_84);
    }

    box(metal, 0x3e_38_37, x + 1.228, level + 1.423, 0.139, 0.439, 0.641, 0.074);
    builder.panel(builder.letters('8–23'), white, x + 1.228, level + 1.453, 0.182, 0.382, 0.184);
    buildChainLetters(builder, 'five', -5.784, 4.587, 0.637, 5.627, 0.846, 'ffffff');
    builder.panel(builder.letters('УНИВЕРСАМ'), white, -4.579, 4.941, 0.761, 1.871, 0.156);

    box(builder.concrete, stone, 6.531, y + 0.091, 0.391, 11.38, 0.529, 0.806);

    builder.pose(
        6.531,
        y + 0.418,
        0.478,
        0,
        () => {
            box(metal, 0x9e_9d_95, 0, 0, 0, 11.498, 0.069, 1.059);
        },
        1,
        0.303,
    );

    box(metal, ironGrey, 1.335, y + 0.321, 1.235, 0.477, 0.651, 0.448);
    box(metal, black, 1.335, y + 0.651, 1.235, 0.411, 0.027, 0.372);
};

const buildRestaurantSign = builder => {
    const sign = builder.graphic(
        'polevoy-versal',
        1024,
        268,
        (ctx, w, h) => {
            ctx.translate(w / 2, h / 2);
            ctx.fillStyle = '#742536';
            ctx.strokeStyle = '#e2b16b';
            ctx.lineWidth = 7;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold italic 213px Georgia, serif';
            ctx.strokeText('Версаль', 0, 41, 990);
            ctx.fillText('Версаль', 0, 41, 990);

            for (const s of sides) {
                ctx.save();
                ctx.scale(s, 1);
                ctx.beginPath();
                ctx.moveTo(0, -89);
                ctx.bezierCurveTo(51, -35, 96, -33, 115, -64);
                ctx.bezierCurveTo(147, -133, 41, -109, 83, -79);
                ctx.bezierCurveTo(102, -64, 118, -37, 188, -52);
                ctx.bezierCurveTo(314, -72, 280, -21, 392, -51);
                ctx.lineWidth = 13;
                ctx.stroke();
                ctx.strokeStyle = '#863544';
                ctx.lineWidth = 7;
                ctx.stroke();
                ctx.restore();
            }
        },
        true,
    );

    builder.panel(sign, 0xdc_a2_5b, -0.307, 11.971, 0.736, 10.891, 2.565);
    builder.panel(sign, white, -0.371, 12.021, 0.858, 10.891, 2.565);

    buildChannelLetters(
        builder,
        'РЕСТОРАН',
        -0.281,
        8.243,
        0.663,
        10.473,
        0.997,
        0xdb_4a_51,
        0xd6_c8_bd,
    );
};

const buildFront = (builder, y) => {
    const {box, metal, matte, level} = builder;
    buildCladding(builder, 0, 0.017, 2 * end, -0.712, 3.892, cream, 1.074, 0.794);
    buildCladding(builder, 0, 0.539, 2 * end, 3.892, 8.158, sand, 1.046, 0.753, 0x8e_77_56);
    buildCladding(builder, 0, 0.539, 2 * end, 8.158, top, ivory, 1.033, 0.766);
    box(matte, 0x8b_80_72, 0, 3.859, 0.247, 2 * end, 0.103, 0.605);
    box(metal, umber, 0, top, 0.506, end * 2 + 0.192, 0.094, 0.189);

    for (const s of sides) {
        buildGlazing(builder, s * 16.818, 7.812, 0.556, 6.192, 7.811, 5, 5);
        level(186);

        for (let i = 0; i < 5; i++) {
            const mid = s * 16.818 + (i - 2) * 1.238;

            for (const h of [5.47, 8.589, 10.156]) {
                const tint = h > 8 ? 0x9e_a9_aa : 0x9f_96_81;
                box(builder.glass, tint, mid, h, 0.716, 1.142, 1.466, 0.012);
            }
        }

        level();
    }

    for (let i = 0; i < 7; i++) {
        buildGlazing(builder, (i - 3) * 3.913, 6.253, 0.551, 1.98, 2.047, 2, 1, 0x71_7b_7d);
    }

    for (let i = -1; i <= 1; i++) {
        buildGlazing(builder, i * 8.766, 10.121, 0.551, 6.664, 2.237, 4, 2);
    }

    buildRestaurantSign(builder);
    buildStore(builder, y);
    buildGlazing(builder, -16.837, 2.081, 0.043, 5.699, 3.283, 5, 2);
    buildDoor(builder, -16.959, y + 0.429, 0.219, 2.346, 2.728);
    buildStoop(builder, -16.904, 0.174, 5.887, y + 0.425, 3, 0.142, 1.259);
    builder.panel(builder.letters('РЕСТОРАН'), white, -16.914, 3.311, 0.277, 2.317, 0.338);

    for (const x of [-19.892, -13.549]) {
        buildCladding(builder, x, 0.581, 0.661, -0.346, 3.885, cream, 0.67, 0.806);
        box(matte, cream, x, 1.815, 0.249, 0.659, 4.063, 0.617);
    }

    level(142);

    for (let i = 0; i < 34; i++) {
        const x = -19.589 + 0.17 * i;
        const y0 = 3.593 + 0.121 * Math.sin(i * 2.381);
        box(metal, steel, x, (3.863 + y0) / 2, 0.521, 0.015, 3.863 - y0, 0.014);
        box(builder.lamp, builder.light(0xff_ed_c9), x, y0, 0.53, 0.032, 0.049, 0.035);
    }

    level();
    box(metal, 0x51_30_27, 16.832, 3.397, 1.678, 6.834, 0.591, 0.172);
    box(metal, 0xac_a3_93, 16.832, 3.222, 1.776, 6.398, 0.049, 0.044);
    buildGlazing(builder, 16.832, 1.617, 1.562, 6.751, 2.988, 6, 1, 0x3e_4d_47);
    buildDoor(builder, 16.812, y + 0.137, 1.732, 1.817, 2.415);
    box(metal, 0x69_33_2b, 16.725, 1.983, 1.946, 0.537, 0.222, 0.019);
    builder.panel(builder.letters('ЗАКРЫТО'), white, 16.725, 1.983, 1.966, 0.509, 0.153);
    box(matte, stone, 16.781, y + 0.018, 1.968, 1.825, 0.157, 0.53);

    for (const s of sides) {
        box(matte, cream, 16.832 + 3.376 * s, 1.796, 0.819, 0.078, 3.793, 1.712);
    }

    buildPyaterochkaLogo(builder, 13.859, 3.943, 1.744, 0.903);
};

const buildServices = (builder, y) => {
    const {box, metal, matte, level} = builder;
    const x = -servicesDoor;
    buildChannelLetters(builder, 'ДОМ БЫТА', -4.505, 4.927, 0.168, 7.145, 0.91, red, 0x91_61_50);
    buildArchedAwning(builder, x, 2.736, 4.729, 3.203, 0.778, 0x8a_55_3d);
    box(matte, 0x54_48_39, x, y + 0.039, 1.479, 4.18, 0.149, 2.841);
    buildDoor(builder, x, y + 0.035, 0.072, 2.428, 2.136);

    for (const s of sides) {
        const u = x + s * 2.108;
        box(metal, umber, u, 1.274, 2.917, 0.091, 2.899, 0.098);
        box(matte, stone, u, y + 0.021, 1.395, 0.187, 0.943, 2.99);
        box(metal, steel, u, y + 0.819, 1.439, 0.052, 0.061, 2.969);

        for (const v of [0.694, 2.313]) {
            box(metal, steel, u, y + 0.634, v, 0.043, 0.414, 0.042);
        }
    }

    const blue = 0x1f_54_8f;
    box(metal, blue, -6.876, y + 1.079, 0.653, 1.729, 2.171, 1.376);
    box(metal, 0x55_a9_e0, -6.876, y + 2.146, 0.667, 1.813, 0.207, 1.474);
    box(metal, black, -6.923, y + 1.066, 1.366, 0.882, 1.214, 0.077);
    box(metal, 0x47_96_af, -6.831, y + 1.557, 1.419, 0.617, 0.156, 0.091);
    builder.panel(builder.letters('ARTEZIAN'), white, -6.876, y + 1.931, 1.369, 1.512, 0.246);
    level(118);
    box(matte, 0xed_c5_29, -8.006, 1.879, 0.181, 0.593, 1.519, 0.092);

    for (const [text, h] of [
        ['РЕМОНТ', 2.399],
        ['ОБУВИ', 2.263],
        ['КЛЮЧЕЙ', 1.344],
    ]) {
        builder.panel(builder.letters(text), black, -8.006, h, 0.239, 0.538, 0.112);
    }

    level();
    buildAirConditioner(builder, 0.987, 2.543, 0.119);
    buildShutter(builder, 4.013, 0.039, 1.646, y + 0.667, 2.382, ironGrey);
    box(builder.granite, stone, 3.402, y + 0.114, 0.905, 5.119, 0.851, 1.889);
    box(metal, black, 3.398, y + 0.773, 1.841, 5.123, 0.136, 0.111);

    for (let i = 0; i < 15; i++) {
        box(metal, 0xd6_ae_37, 1.007 + i * 0.339, y + 0.782, 1.841, 0.18, 0.14, 0.113);
    }
};

const buildEndWall = (builder, s, base) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.038, 2 * face, -0.647, 3.892, cream, 1.072, 0.787);

    buildCladding(
        builder,
        0,
        0.126,
        2 * face + 1.031,
        3.892,
        8.158,
        sand,
        1.063,
        0.763,
        0x8e_77_56,
    );

    buildCladding(builder, 0, 0.126, 2 * face + 1.031, 8.158, top, ivory);
    box(metal, umber, 0, top, 0.127, 2 * face + 1.167, 0.087, 0.149);

    for (const x of [-1.737, 1.739]) {
        buildGlazing(builder, x, 6.328, 0.144, 1.692, 2.033, 2);
        buildGlazing(builder, x, 10.035, 0.144, 1.484, 1.981, 2);
    }

    if (s > 0) {
        buildServices(builder, base);
    } else {
        buildChannelLetters(
            builder,
            'САУНА',
            2.727,
            4.963,
            0.158,
            5.619,
            0.787,
            0xbc_31_31,
            0xc0_ac_9a,
        );

        buildAirConditioner(builder, 6.439, 7.166, 0.185);
        buildDoor(builder, 4.457, base + 0.431, 0.067, 1.786, 2.226);
        buildStoop(builder, 4.457, 0.088, 4.906, base + 0.431, 3, 0.143, 0.877);

        for (const x of [-4.513, -1.437, 1.171]) {
            buildGlazing(builder, x, 2.152, 0.059, 1.388, 1.967, 1);
        }
    }
};

export const buildVersal = (builder, building) => {
    const {box, matte, metal, ground, pose} = builder;
    const {w} = building;
    const depth = building.l;
    box(matte, 0x73_70_6a, 0, 5.864, 0, w - 0.155, 13.156, depth - 0.132);
    box(matte, 0x72_73_6e, 0, top - 0.185, 0, w + 0.069, 0.211, depth + 0.173);

    for (const s of sides) {
        box(metal, 0x87_86_82, 0, top - 0.177, s * (face - 0.048), w, 0.487, 0.179);
        box(metal, 0x85_85_83, s * (end - 0.059), top - 0.182, 0, 0.163, 0.513, depth);
        const y = ground(s * (end + 1.26), s > 0 ? servicesDoor : 4.457);
        pose(s * end, 0, 0, (-s * PI) / 2, () => buildEndWall(builder, s, y));
    }

    box(matte, 0xab_a8_9d, 11.971, top + 0.607, -0.814, 7.729, 1.698, 8.916);
    box(metal, 0x61_61_5f, 11.971, top + 1.482, -0.814, 8.062, 0.106, 9.248);
    box(metal, stone, -14.341, top + 0.533, -4.145, 3.437, 1.263, 4.411);

    for (const x of [-13.821, -7.186, 0.256, 12.761]) {
        builder.drum(metal, steel, x, top + 0.462, 3.161, 0.286, 1.462, 0.286, 8);
        builder.drum(metal, 0x65_69_6a, x, top + 1.189, 3.161, 0.413, 0.141, 0.388, 8);
    }

    const level = ground(storeDoor, face + 2.271);
    pose(0, 0, face, 0, () => buildFront(builder, level));

    pose(0, 0, -face, PI, () => {
        buildCladding(builder, 0, 0.027, w, -0.645, 3.892, cream);
        buildCladding(builder, 0, 0.027, w, 3.892, 8.158, sand);
        buildCladding(builder, 0, 0.027, w, 8.158, top, ivory);

        for (let i = -3; i <= 3; i++) {
            const x = i * 4.876;
            buildGlazing(builder, x, 6.218, 0.073, 1.912, 1.988, 2);
            buildGlazing(builder, x, 9.988, 0.073, 1.932, 1.895, 2);
        }

        buildShutter(builder, 5.628, 0.063, 2.459, -0.028, 3.134, ironGrey, true);
        buildAirConditioner(builder, -9.443, 3.217, 0.108);
        buildAirConditioner(builder, 1.197, 4.106, 0.121);
    });
};
