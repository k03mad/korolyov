import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLetterBox,
    drawPostalEmblem,
} from '../../../../city/architecture/post-office-entrance.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {postalSteps, sideDoor} from './kooperativnaya-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const brick = 0xd4_c0_99;
const umber = 0x6a_44_35;
const fascia = 0xc6_c2_b7;
const steel = 0x86_88_84;
const frame = 0x35_38_38;
const navy = 0x19_32_68;
const white = 0xff_ff_ff;
const base = 1.289;
const storey = 3.518;

const paintPickups = ctx => {
    ctx.font = 'bold 110px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const border = ctx.createLinearGradient(0, 3, 0, 96);
    border.addColorStop(0, '#0064ca');
    border.addColorStop(0.7, '#b73178');
    border.addColorStop(1, '#e51947');
    ctx.strokeStyle = border;
    ctx.lineWidth = 13;
    ctx.strokeText('OZON', 175, 63, 321);
    ctx.fillStyle = '#f9fbff';
    ctx.fillText('OZON', 175, 63, 321);
    const purple = ctx.createLinearGradient(0, 0, 224, 0);
    purple.addColorStop(0, '#cb1557');
    purple.addColorStop(1, '#51276e');
    ctx.fillStyle = purple;
    ctx.font = 'bold 121px Arial';
    ctx.translate(1330, 0);
    ctx.fillText('WB', 104, 63, 197);
};

const buildFrontSigns = builder => {
    const {box, metal, panel, graphic, level} = builder;
    const y = 4.622;
    const z = 2.697;

    const emblem = graphic('kooperativnaya-post', 256, 256, ctx => {
        ctx.fillStyle = '#182f6c';
        ctx.fillRect(0, 0, 256, 256);
        ctx.translate(128, 128);
        ctx.scale(2, 2);
        drawPostalEmblem(ctx, '#182f6c');
    });

    const logos = graphic('kooperativnaya-pickup', 1560, 120, paintPickups, true);
    box(metal, navy, 3.892, y, z, 0.629, 0.629, 0.142);
    panel(emblem, white, 3.892, y, z + 0.077, 0.631, 0.631);
    panel(logos, white, 3.535, y, z + 0.077, 8.514, 0.657);

    buildChannelLetters(
        builder,
        'ПОЧТА РОССИИ',
        2.359,
        y,
        z + 0.012,
        2.374,
        0.294,
        white,
        0x24_2e_42,
        0.083,
        1.202,
        false,
    );

    level(147);
    const magenta = 0x9b_1b_67;
    box(metal, magenta, 8.142, y, 2.966, 0.17, 0.487, 0.507);

    for (const s of sides) {
        panel(
            builder.letters('WB'),
            white,
            8.142 + 0.092 * s,
            y,
            2.966,
            0.449,
            0.28,
            (-s * PI) / 2,
        );
    }

    const sign = graphic(
        'kooperativnaya-neon',
        168,
        303,
        ctx => {
            ctx.fillStyle = '#20328b';
            ctx.fillRect(0, 0, 168, 303);
            ctx.strokeStyle = '#8198fe';
            ctx.lineWidth = 5;
            ctx.strokeRect(4, 4, 160, 148);
            ctx.strokeStyle = '#eb4cbc';
            ctx.strokeRect(4, 155, 160, 143);
            ctx.fillStyle = '#edf5ff';
            ctx.textAlign = 'center';
            ctx.font = 'bold 39px Arial';
            ctx.fillText('ПОЧТА', 84, 66, 142);
            ctx.fillText('РОССИИ', 84, 110, 142);
            ctx.fillText('OZON', 84, 217, 129);
            ctx.fillText('WB', 84, 271, 86);
        },
        true,
    );

    panel(sign, white, 8.708, 2.769, 0.274, 0.611, 1.102);

    for (const [x, w, text, tint] of [
        [0.621, 0.49, 'Avito', 0x36_62_36],
        [3.544, 0.512, 'OZON', 0x92_2c_6a],
    ]) {
        const h = x < 1 ? 3.289 : 2.556;
        box(metal, tint, x, h, 0.301, w, 0.408, 0.058);
        panel(builder.letters(text), white, x, h, 0.337, w * 0.822, 0.145);
    }

    level();
};

const buildCurtainWall = (builder, w) => {
    const {box, metal, glass, level} = builder;
    const span = w * 0.375;
    const high = base + 2 * storey;
    const y = base + storey;
    box(metal, frame, span / 2, y, 0.034, span, 2 * storey, 0.091);

    for (let i = 0; i < 14; i++) {
        const step = span / 14;
        const x = (i + 0.5) * step;

        for (let j = 0; j < 2; j++) {
            const mid = base + (j + 0.5) * storey;
            const tint = [0x52_62_60, 0x50_5a_5c, 0x48_57_59, 0x53_60_63][(i + j) % 4];
            box(glass, tint, x, mid, 0.097, step - 0.032, storey - 0.048, 0.058);
        }

        box(metal, frame, x - step / 2, y, 0.144, 0.062, 2 * storey, 0.112);
        level(217);

        for (const [row, offset] of [
            [0, 2.429],
            [1, 1.165],
            [1, 2.378],
        ]) {
            if (row === 0 && i === 5) {
                continue;
            }

            box(metal, frame, x, base + row * storey + offset, 0.138, step, 0.056, 0.058);
        }

        level();
    }

    box(metal, frame, span / 2, y, 0.151, span, 0.079, 0.087);
    box(metal, steel, span / 2, high + 0.051, 0.144, span + 0.476, 0.133, 0.45);
    box(metal, 0xd3_ce_c1, span / 2, base - 0.019, 0.125, span + 0.184, 0.082, 0.482);

    for (const x of [0, span]) {
        buildElevation(builder, {
            x,
            w: 0.427,
            tile: wallFinish.whiteBrick,
            color: brick,
            h: 2 * storey,
            width: 0,
            z: 0.263,
            base,
        });

        box(builder.matte, brick, x, y, 0.084, 0.397, storey * 2, 0.336);
    }
};

const buildCanopy = (builder, x, w, struts, paint) => {
    const {box, metal, level} = builder;
    box(metal, fascia, x, 4.633, 1.326, w, 0.705, 2.612);

    for (const u of struts) {
        box(metal, paint, u, 2.789, 2.232, 0.114, 3.105, 0.115);
    }

    level(175);

    for (const y of [4.283, 4.972]) {
        box(metal, 0xdf_dc_d1, x, y, 1.344, w + 0.089, 0.059, 2.655);
    }

    for (let u = x - w / 2 + 0.081; u < x + w / 2; u += 0.19) {
        box(metal, 0xad_aa_a0, u, 4.61, 2.637, 0.06, 0.648, 0.056);
        box(metal, 0xad_aa_a0, u, 4.269, 1.351, 0.045, 0.039, 2.546);
    }

    box(builder.lamp, builder.light(0xff_f1_ca), x, 4.252, 1.269, 1.043, 0.043, 0.232);
    level();
};

const buildLanding = (builder, y) => {
    const {box, metal, matte, glass, concrete, rod, line, level} = builder;
    box(concrete, 0x58_5e_63, 3.687, 0.293, 0.718, 9.127, 1.962, 1.436);

    for (const [x, w] of [
        [2.304, 6.359],
        [7.963, 0.577],
    ]) {
        box(concrete, 0x58_5e_63, x, 0.293, 1.943, w, 1.962, 1.026);
    }

    box(matte, 0x50_38_33, 1.946, 2.823, 0.159, 4.384, 3.172, 0.229);
    box(metal, 0x39_2f_2a, 1.953, 2.443, 0.299, 1.277, 2.39, 0.104);
    box(metal, steel, 1.469, 2.368, 0.39, 0.053, 0.358, 0.089);
    buildLetterBox(builder, 0.606, 2.694, 0.278);

    for (let i = 0; i < 3; i++) {
        const x = 4.843 + i * 1.058;
        box(metal, frame, x, 2.539, 0.194, 1.042, 2.52, 0.108);
        box(glass, 0x49_57_57, x, 2.534, 0.257, 0.935, 2.328, 0.024);
        box(metal, frame, x, 2.269, 0.291, 1.021, 0.086, 0.051);
        box(metal, steel, x + 0.34, 2.47, 0.334, 0.039, 0.318, 0.081);
    }

    buildCanopy(builder, 3.672, 9.792, [-0.732, 3.713, 8.116], umber);
    buildFrontSigns(builder);
    const x = postalSteps;
    const top = 1.079;
    const rise = (top - y) / 6;
    buildStoop(builder, x, 1.426, 2.182, top, 6, rise, 1.031, false);

    for (const s of sides) {
        const u = x + s * 1.118;

        line(
            metal,
            umber,
            [
                [u, 1.207, 1.362],
                [u, 2.236, 1.362],
                [u, 2.19, 2.369],
                [u, y + 0.944, 4.08],
                [u, y, 4.08],
            ],
            0.049,
            0.052,
            7,
        );

        rod(metal, umber, [u, 1.252, 2.355], [u, 2.174, 2.355], 0.046);
    }

    level(151);

    for (const dx of [0.271, 0.934]) {
        const u = x + dx;
        const tilt = Math.atan2(top - y, 1.725);

        box(
            metal,
            umber,
            u,
            (top + y) / 2 + 0.042,
            3.282,
            0.184,
            0.038,
            Math.hypot(1.725, top - y),
            0,
            tilt,
        );

        for (const s of sides) {
            box(
                metal,
                0x76_4a_3a,
                u + s * 0.092,
                (top + y) / 2 + 0.067,
                3.282,
                0.017,
                0.073,
                Math.hypot(1.725, top - y),
                0,
                tilt,
            );
        }
    }

    for (let i = 0; i < 5; i++) {
        box(metal, umber, -0.746 + 1.549 * i, 1.769, 2.391, 0.042, 1.087, 0.044);
    }

    for (const h of [1.681, 2.261]) {
        box(metal, umber, 2.359, h, 2.391, 6.214, 0.046, 0.044);
    }

    box(matte, 0x86_5b_40, 1.948, 1.693, 1.159, 5.096, 0.101, 0.388);

    for (const u of [-0.321, 2.103, 4.275]) {
        box(metal, umber, u, 1.472, 1.146, 0.089, 0.465, 0.264);
    }

    builder.drum(metal, 0x25_4c_85, 4.554, y + 0.449, 2.997, 0.171, 0.588, 0.154, 9);
    builder.drum(metal, frame, 4.554, y + 0.74, 2.997, 0.153, 0.017, 0.153, 9);
    level();
};

const buildEastDoor = (builder, y) => {
    const {box, metal, concrete, line} = builder;
    box(concrete, 0x73_75_74, -0.78, 0.312, 1.244, 4.096, 1.893, 2.491);
    box(metal, 0x3e_42_3e, 0, 2.466, 0.085, 1.677, 2.505, 0.188);
    box(metal, 0x75_7b_6d, 0, 2.468, 0.205, 1.576, 2.378, 0.069);
    box(metal, 0xb5_b6_b0, 0.549, 2.474, 0.302, 0.041, 0.269, 0.136);
    buildCanopy(builder, 0, 6.128, [-2.694, 2.672], 0xb8_b8_af);
    box(metal, fascia, 2.672, 0.539, 2.232, 0.114, 1.496, 0.115);

    for (let i = 0; i < 6; i++) {
        box(metal, fascia, -2.682 + i * 0.779, 1.775, 2.36, 0.046, 1.114, 0.043);
    }

    for (const h of [1.587, 2.294]) {
        box(metal, fascia, -0.733, h, 2.36, 3.974, 0.047, 0.041);
    }

    // два марша сходятся на площадке справа от навеса
    const high = 1.258;
    const turn = (high + y) / 2;
    box(metal, frame, 3.535, turn - 0.026, 1.262, 1.502, 0.136, 1.698);
    const slope = Math.atan2(turn - y, 3.827);
    const length = Math.hypot(3.827, turn - y);
    box(metal, steel, 3.535, (turn + y) / 2, 4.029, 1.497, 0.082, length, 0, slope);

    for (const s of sides) {
        const x = 3.538 + s * 0.729;

        for (const z of [2.148, 3.961, 5.799]) {
            box(
                metal,
                frame,
                x,
                turn + 0.459 - (z - 2.117) * Math.tan(slope),
                z,
                0.039,
                1.011,
                0.038,
            );
        }

        for (const h of [0.534, 1.023]) {
            line(
                metal,
                frame,
                [
                    [x, turn + h, 2.11],
                    [x, y + h, 5.92],
                ],
                0.041,
                0.043,
                7,
            );

            line(
                metal,
                frame,
                [
                    [1.27, high + h, 1.262 + s * 0.73],
                    [2.795, turn + h, 1.262 + s * 0.73],
                ],
                0.041,
                0.043,
                7,
            );
        }
    }

    for (const x of [2.8, 4.267]) {
        box(metal, frame, x, turn + 0.429, 0.524, 0.042, 1.206, 0.043);
        box(metal, frame, x, (turn + y) / 2, 1.967, 0.073, turn - y + 0.11, 0.077);
        box(metal, frame, x, (turn + y) / 2, 0.517, 0.073, turn - y + 0.11, 0.077);
    }

    for (const h of [0.534, 1.023]) {
        line(
            metal,
            frame,
            [
                [2.778, turn + h, 0.532],
                [4.269, turn + h, 0.532],
                [4.269, turn + h, 2.119],
            ],
            0.041,
            0.042,
            7,
        );
    }

    box(
        metal,
        steel,
        2.03,
        (turn + high) / 2,
        1.263,
        Math.hypot(1.528, high - turn),
        0.112,
        1.492,
        0,
        0,
        -Math.atan2(high - turn, 1.528),
    );
};

const buildWalls = (builder, w, front, end) => {
    const {box, concrete, metal} = builder;
    const n = end ? 1 : 16;
    const pitch = w / n;

    const properties = {
        tile: wallFinish.whiteBrick,
        color: brick,
        h: storey,
        width: 2.101,
        height: 1.524,
        seed: 0.411,
    };

    box(concrete, 0x54_58_5b, 0, 0.224, 0, w, 2.151, 0.222);

    if (end) {
        buildElevation(builder, {...properties, w, base, rows: 3, width: 0});

        buildElevation(builder, {
            ...properties,
            w: 4.226,
            base,
            rows: 3,
            width: 1.114,
            n: 2,
            z: 0.029,
        });
    } else {
        buildElevation(builder, {...properties, w, n, base, rows: 3});
    }

    buildElevation(builder, {...properties, w, h: 0.843, base: base + storey * 3, width: 0});
    box(metal, 0x82_7d_72, 0, 11.914, 0.149, w + 0.466, 0.163, 0.493);
    box(metal, steel, 0, 12.69, 0.038, w + 0.135, 0.113, 0.221);

    if (!front && !end) {
        return;
    }

    for (const s of sides) {
        for (const h of [5.26, 9.129]) {
            box(metal, 0x8e_8b_80, s * (w / 2 - 0.783), h, 0.065, 1.591, 0.254, 0.049);
        }
    }

    if (!front) {
        return;
    }

    buildCurtainWall(builder, w);

    for (const [x, y] of [
        [-25.996, 5.867],
        [-12.621, 5.598],
        [-6.623, 10.271],
        [23.224, 8.944],
        [25.513, 4.051],
    ]) {
        buildCondenser(builder, x, y, 0.091);
    }

    for (const x of [-14.632, -10.841, 25.569]) {
        for (const y of [5.172, 7.611]) {
            box(metal, steel, x, y, 0.066, pitch * 0.475, 0.221, 0.053);
        }
    }
};

const buildServiceSide = (builder, s, y) => {
    const {box, metal, rod, level} = builder;

    if (s > 0) {
        box(metal, frame, 0.464, 2.468, 0.114, 1.612, 2.449, 0.224);
        box(metal, 0x7f_84_83, 0.464, 3.924, 0.936, 2.772, 0.091, 1.994, 0, 0.093);
        buildStoop(builder, 0.464, 0.114, 2.117, base, 6, (base - y) / 6, 0.811);
    } else {
        const x = -3.791;

        for (const u of [x - 0.283, x + 0.283]) {
            box(metal, umber, u, 7.08, 0.415, 0.053, 12.417, 0.055);
        }

        level(152);

        for (let i = 0; i < 33; i++) {
            const h = 1.352 + i * 0.368;
            box(metal, umber, x, h, 0.416, 0.583, 0.037, 0.035);

            if (i % 5 === 0) {
                rod(metal, umber, [x, h, 0.032], [x, h, 0.418], 0.062);
            }
        }

        level();
    }
};

export const buildKooperativnayaPost = (builder, {w, l}) => {
    const {box, metal, matte, pose, ground, level} = builder;
    const front = l / 2;
    const end = w / 2;
    box(matte, brick, 0, 5.978, 0, w - 0.18, 12.732, l - 0.176);
    box(matte, 0x82_81_79, 0, 12.323, 0, w - 0.089, 0.169, l - 0.089);
    const y = ground(postalSteps, front + 4.094);
    const east = ground(sideDoor + 3.546, front + 5.899);

    pose(0, 0, front, 0, () => {
        buildWalls(builder, w, true, false);
        buildLanding(builder, y);
    });

    pose(sideDoor, 0, front, 0, () => buildEastDoor(builder, east));
    pose(0, 0, -front, PI, () => buildWalls(builder, w, false, false));

    for (const s of sides) {
        const step = ground(s * (end + 1.919), 0);

        pose(s * end, 0, 0, (-s * PI) / 2, () => {
            buildWalls(builder, l, false, true);
            buildServiceSide(builder, s, step);
        });
    }

    for (const x of [-19.212, 24.983]) {
        box(matte, 0xa9_9e_88, x, 1.778, -front - 1.686, 4.132, 5.098, 3.451);
        box(metal, steel, x, 4.348, -front - 1.73, 4.483, 0.165, 3.643);
        box(metal, frame, x, 1.263, -front - 3.432, 2.617, 2.839, 0.088);
        box(metal, 0x6a_70_6d, x, 1.264, -front - 3.492, 2.485, 2.746, 0.036);
    }

    for (const x of [-24.343, 18.336]) {
        box(matte, brick, x, 12.649, 1.721, 3.198, 0.886, 2.391);
        box(metal, steel, x, 13.114, 1.721, 3.432, 0.118, 2.599);
    }

    level(364);

    for (const x of [-18.22, -9.957, 3.727, 8.167, 19.112]) {
        builder.drum(metal, steel, x, 12.891, -3.993, 0.183, 1.194, 0.192, 7);
        builder.drum(metal, frame, x, 13.483, -3.993, 0.341, 0.094, 0.348, 7);
    }

    level();
};
