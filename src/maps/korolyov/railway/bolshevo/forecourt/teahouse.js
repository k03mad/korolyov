import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildWallMountedAcUnit} from '../../../../../city/architecture/gabled-facades.js';
import {buildGardenTable} from '../../../../../city/shops/summer-terrace.js';
import {random} from '../../../../../core/planar.js';

const {PI} = Math;
const fascia = 0x8e_39_2f;
const tin = 0x59_4c_4b;
const shade = 0x44_39_38;
const pine = 0x9c_63_38;
const timber = 0x62_3e_2b;
const bronze = 0x50_42_38;
const china = 0xdc_d6_c8;
const stucco = 0xce_b6_8d;
const sides = [-1, 1];

const buildTileSlope = (builder, w, z1, h1, z2, h2) => {
    const {box, metal, level} = builder;
    const length = Math.hypot(z2 - z1, h2 - h1);
    const pitch = Math.atan2(h1 - h2, z2 - z1);

    builder.pose(
        0,
        (h1 + h2) * 0.5,
        (z1 + z2) * 0.5,
        0,
        () => {
            box(metal, 0x52_47_43, 0, -0.062, 0, w, 0.119, length + 0.026);
            const n = Math.round(length / 0.331);
            level(175);

            for (let i = 0; i < n; i++) {
                const z = length * ((i + 0.5) / n - 0.5);

                box(
                    metal,
                    i % 2 ? tin : 0x5e_50_4f,
                    0,
                    0.004,
                    z,
                    w + 0.012,
                    0.037,
                    length / n + 0.018,
                    0,
                    pitch * 0.107,
                );
            }

            const ribs = Math.ceil(w / 0.197);

            for (let i = 0; i <= ribs; i++) {
                box(metal, tin, w * (i / ribs - 0.5), 0.032, 0, 0.036, 0.051, length, 0, 0, 0.487);
            }

            level();

            for (const s of sides) {
                box(metal, tin, s * w * 0.5, -0.049, 0, 0.108, 0.178, length + 0.101);
            }
        },
        1,
        pitch,
    );
};

const buildRoof = (builder, w, d) => {
    const {metal, box, matte} = builder;

    const front = -d * 0.5 - 0.211;
    const back = d * 0.5 + 0.166;

    const width = w + 0.481;
    buildTileSlope(builder, width, front, 2.586, -3.033, 3.126);
    buildTileSlope(builder, width, -3.092, 3.108, 0.472, 5.189);
    buildTileSlope(builder, width, 0.472, 5.189, 3.894, 3.084);
    buildTileSlope(builder, width, 3.857, 3.099, back, 2.912);
    box(metal, shade, 0, 5.203, 0.472, width + 0.178, 0.137, 0.189);
    box(matte, timber, 0, 2.455, front + 0.127, width - 0.036, 0.191, 0.182);
    box(metal, fascia, 0, 2.768, back - 0.079, width - 0.049, 0.346, 0.217);

    for (const s of sides) {
        const x = s * w * 0.5;
        box(metal, fascia, x, 2.801, 0.367, 0.183, 0.494, 6.813);

        builder.skin(
            metal,
            fascia,
            [
                [
                    [x, 2.574, 3.71],
                    [x, 2.574, back - 0.113],
                ],
                [
                    [x, 3.064, 3.71],
                    [x, 2.889, back - 0.113],
                ],
            ],
            true,
        );

        const section = (z, r, h) => [
            [x, h, z - r],
            [x, h, z + r],
        ];

        builder.skin(
            matte,
            fascia,
            [section(0.405, 3.49, 3.033), section(0.472, 0.012, 5.181)],
            true,
        );

        builder.skin(
            metal,
            fascia,
            [
                [
                    [x, 2.402, front + 0.11],
                    [x, 2.402, -3.029],
                ],
                [
                    [x, 2.571, front + 0.11],
                    [x, 3.074, -3.029],
                ],
            ],
            true,
        );
    }
};

// узкая полоса вьющихся листьев закрывает верх четырёх пролётов
const makeVines = (ctx, w, h) => {
    const randomValue = random(7643);
    const colors = ['#243c16', '#526727', '#77a22e', '#92a63e', '#526e1e', '#385320', '#738429'];
    ctx.fillStyle = '#213315';
    ctx.fillRect(0, 0, w, h - 19);

    for (let i = 0; i < 36; i++) {
        const u = ((i + 0.5) * w) / 36;
        const stop = h - 27 * randomValue();

        for (let y = 4; y < stop; y += 7 + randomValue() * 5) {
            const x = u + Math.sin(y * 0.06 + i) * 5;
            ctx.fillStyle = colors[Math.floor(randomValue() * colors.length)];
            ctx.beginPath();

            ctx.ellipse(
                x,
                y,
                4 + randomValue() * 4,
                7 + randomValue() * 6,
                randomValue() * 1.8 - 0.9,
                0,
                PI * 2,
            );

            ctx.fill();
            ctx.fillStyle = '#364b22';
            ctx.fillRect(x, y - 5, 0.8, 9);
        }
    }
};

const drawMenu = (ctx, w, h) => {
    const rnd = random(1889);
    ctx.fillStyle = '#342c29';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 12; i++) {
        const x = w * (((i % 4) + 0.5) / 4),
            y = h * ((Math.floor(i / 4) + 0.442) / 3);

        ctx.fillStyle = '#c8b9a2';
        ctx.beginPath();
        ctx.arc(x, y, 32, 0, 2 * PI);
        ctx.fill();
        ctx.fillStyle = i % 3 ? '#ac6238' : '#827645';
        ctx.beginPath();
        ctx.arc(x, y, 27, 0, 2 * PI);
        ctx.fill();

        for (let j = 0; j < 20; j++) {
            const a = j * 0.93,
                r = rnd() * 20;

            ctx.fillStyle = ['#a64831', '#e5b263', '#5c713e', '#d49c62'][j % 4];
            ctx.beginPath();
            ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 5, 0, 2 * PI);
            ctx.fill();
        }
    }
};

const buildTerrace = (builder, width, depth) => {
    const {box, metal, matte, level, light, panel, lamp} = builder;

    const left = -width * 0.5,
        right = width * 0.5;

    const step = 1.859;
    box(builder.concrete, 0x76_69_5d, 0, -0.139, -depth * 0.5, width, 0.513, depth);
    box(matte, timber, 0, 0.169, -depth * 0.5, width, 0.117, depth);
    box(matte, 0x33_30_2a, 1.63, 0.024, 0.452, 1.53, 0.075, 0.805);
    const leaves = builder.graphic('bolshevo-veranda-vines', 384, 252, makeVines, true);

    for (let i = 0; i < 5; i++) {
        const u = left + 0.092 + i * step;
        box(matte, pine, u, 1.356, 0.02, 0.096, 2.362, 0.097);
        box(metal, bronze, u, 2.139, 0.108, 0.141, 0.203, 0.135);
        box(lamp, light(0xff_c3_6c), u, 2.139, 0.166, 0.108, 0.135, 0.081);

        if (i === 4) {
            break;
        }

        const x = u + step * 0.5;
        box(matte, shade, x, 0.684, -0.033, step - 0.038, 0.952, 0.084);
        box(matte, pine, x, 1.152, 0, step, 0.079, 0.087);
        box(matte, 0x34_51_25, x, 1.849, -0.052, step - 0.059, 1.28, 0.081);
        panel(leaves, 0xb7_b5_94, x, 1.807, 0.039, step - 0.053, 1.388);
    }

    for (const x of [2.208, 3.309, 4.941, right - 0.081]) {
        box(matte, pine, x, 1.329, 0.026, 0.096, 2.285, 0.104);
    }

    box(matte, shade, 2.748, 0.648, -0.02, 1.054, 0.867, 0.093);
    box(matte, pine, 2.748, 1.085, 0.026, 1.127, 0.078, 0.097);
    box(matte, shade, 5.659, 0.63, 0.022, 1.406, 0.917, 0.137);
    box(matte, shade, 5.662, 0.815, 0.299, 1.472, 1.289, 0.111);
    box(matte, shade, 4.973, 1.287, 0.313, 0.091, 2.433, 0.104);
    box(matte, shade, 6.368, 1.287, 0.313, 0.091, 2.433, 0.104);

    for (let i = 0; i < 10; i++) {
        box(matte, shade, 5.677, 1.507 + i * 0.105, 0.309, 1.429, 0.058, 0.092);
    }

    for (const s of sides) {
        box(matte, shade, s * (right - 0.082), 0.676, -depth * 0.5, 0.121, 0.947, depth);
    }

    box(metal, 0x8e_8f_78, left + 0.078, 1.811, -depth * 0.5, 0.107, 1.378, depth);
    const menu = builder.graphic('bolshevo-veranda-menu', 448, 324, drawMenu);
    panel(menu, 0xd7_d4_c5, 4.245, 1.739, -depth + 0.154, 3.963, 1.564);
    level(146);
    box(matte, timber, 1.463, 1.34, -depth + 0.089, 1.289, 2.292, 0.128);
    box(matte, 0x31_32_30, 1.463, 1.36, -depth + 0.16, 1.127, 2.078, 0.056);
    box(metal, china, 1.878, 1.238, -depth + 0.211, 0.036, 0.337, 0.06);
    level();
    buildGardenTable(builder, 4.291, -1.453, 0.233, {tone: shade, seat: china, oval: true});
};

const drawTeahouseName = ctx => {
    ctx.fillStyle = '#fffaf3';
    ctx.beginPath();
    ctx.ellipse(52, 68, 46, 22, 0, 0, PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.ellipse(59, 55, 26, 22, -0.216, 0, PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.font = 'bold italic 42px Georgia';
    ctx.fillText('Чайхана', 423, 34, 205);
    ctx.scale(1.63, 1);
    ctx.font = 'italic 64px Georgia';
    ctx.fillText('мар Хайям', 61, 83, 345);
    ctx.fillRect(234, 87, 157, 3);
};

const buildRoofLetters = builder => {
    const {box, metal, panel, light, rod} = builder;
    const title = builder.graphic('omar-tea', 670, 101, drawTeahouseName, true);

    for (const x of [-2.59, 0, 2.537]) {
        box(metal, bronze, x, 5.602, 0.07, 0.042, 1.076, 0.042);
        rod(metal, bronze, [x, 5.757, 0.07], [x, 4.677, -0.876], 0.032);
    }

    for (const y of [5.801, 6.033]) {
        box(metal, bronze, 0, y, 0.118, 6.357, 0.026, 0.046);
    }

    box(metal, bronze, 1.811, 6.253, 0.12, 2.367, 0.026, 0.046);
    panel(title, light(0xff_ff_f5, 1.119), 0, 6.077, 0.169, 6.637, 0.97);
};

const masonry = {width: 0, base: -0.364, h: 3.156, color: stucco, tile: wallFinish.silicate};

export const buildBolshevoTeahouse = (builder, {w, l}) => {
    const {box, metal, matte, pose, level} = builder;

    const front = -3.174;
    const back = l * 0.5;

    const center = (front + back) * 0.5,
        depth = back - front;

    box(matte, shade, 0, 1.176, center, w - 0.037, 3.126, depth - 0.04);
    box(matte, fascia, 0, 2.792, center, w - 0.163, 0.236, depth - 0.653);
    pose(0, 0, front, PI, () => buildElevation(builder, {...masonry, w}));
    pose(0, 0, -back, PI, () => buildTerrace(builder, w, back + front));

    for (const s of sides) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {...masonry, w: depth, x: -s * center});
            box(builder.concrete, 0x78_72_66, -s * center, 0.066, 0.017, depth, 0.476, 0.088);

            if (s === 1) {
                box(metal, bronze, -2.889, 1.118, 0.058, 1.068, 2.294, 0.093);
                box(metal, shade, -2.889, 1.096, 0.119, 0.942, 2.193, 0.06);
                box(metal, china, -2.572, 1.003, 0.175, 0.187, 0.036, 0.054);
                box(matte, china, -0.441, 3.575, 0.047, 0.634, 0.451, 0.081);
                box(matte, shade, -0.441, 3.575, 0.097, 0.536, 0.36, 0.05);
                buildWallMountedAcUnit(builder, 2.146, 2.191, 0.035);
                buildWallMountedAcUnit(builder, -0.446, 4.429, 0.034);
            }
        });
    }

    pose(0, 0, back, 0, () => {
        buildElevation(builder, {...masonry, w});
        box(builder.concrete, 0x78_72_66, 0, 0.08, 0.015, w, 0.501, 0.089);
        box(matte, china, -0.395, 1.593, 0.068, 1.244, 1.265, 0.08);
        box(matte, shade, -0.395, 1.591, 0.134, 1.103, 1.148, 0.064);
        level(102);

        for (let i = -3; i <= 3; i++) {
            box(metal, bronze, -0.395 + 0.169 * i, 1.573, 0.189, 0.027, 1.306, 0.028);
        }

        level();
    });

    buildRoof(builder, w, l);
    box(metal, tin, -2.167, 4.952, 1.221, 0.316, 0.855, 0.409);
    box(metal, shade, -2.167, 5.405, 1.221, 0.413, 0.112, 0.517);
    pose(0.448, 0, 0.462, PI, () => buildRoofLetters(builder));
};
