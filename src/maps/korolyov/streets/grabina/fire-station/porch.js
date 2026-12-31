import {rampFlight} from '../../../buildings/facades/civic-facades.js';

const iron = 0x5e_32_32;
const steel = 0xba_c1_c3;
const stone = 0xb6_b3_ac;
const brown = 0x42_2c_2b;
const {PI} = Math;
const both = [-1, 1];

const plate = (builder, x, y, z, text, bg = '#203f7e') => {
    const plaque = builder.graphic(text, 348, 209, (ctx, w, h) => {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#cfae79';
        ctx.lineWidth = 5;
        ctx.strokeRect(7, 7, w - 14, h - 14);
        ctx.fillStyle = '#efece6';
        ctx.textAlign = 'center';
        const rows = text.split('|');
        ctx.font = 'bold 39px Arial';

        for (const [i, row] of rows.entries()) {
            ctx.fillText(row, w / 2, h * 0.57 + (i - (rows.length - 1) / 2) * 54, w - 31);
        }
    });

    builder.box(builder.metal, 0x56_5c_62, x, y, z, 0.673, 0.401, 0.067);
    builder.panel(plaque, 0xff_ff_ff, x, y, z + 0.04, 0.662, 0.397);
};

const buildAccessRamp = (builder, y, west, depth) => {
    // the lower flight returns to the steps, on the opposite side at the western building
    const s = west ? -1 : 1;
    const start = west ? 2.846 : 3.169;
    const bend = 8.895;
    const foot = west ? 3.445 : 4.063;
    const end = builder.ground(s * foot, depth + 2.895) - 0.024;
    const h = (y + end) * 0.5;
    const turn = (PI / 2) * s;
    rampFlight(builder, s * start, y, 1.311, bend - start, y - h, 1.316, -turn);
    rampFlight(builder, s * bend, h, 2.895, bend - foot, h - end - 0.003, 1.328, turn);
    const {box, metal, rod} = builder;
    box(builder.concrete, stone, s * (bend + 0.776), h - 0.102, 2.105, 1.566, 0.185, 2.919);

    for (const z of [0.655, 2.121, 3.555]) {
        box(metal, steel, s * (bend + 1.528), h + 0.421, z, 0.06, 0.973, 0.06);
        box(metal, iron, s * (bend + 1.428), h * 0.5 - 0.146, z, 0.073, h + 0.087, 0.068);
    }

    for (const dy of [0.59, 0.88]) {
        const v = h + dy;

        builder.line(
            metal,
            steel,
            [
                [s * bend, v, 0.656],
                [s * (bend + 1.528), v, 0.656],
                [s * (bend + 1.528), v, 3.552],
                [s * bend, v, 3.552],
            ],
            0.052,
            0.052,
            6,
        );
    }

    for (const x of [4.354, 6.415, 8.209]) {
        for (const z of [0.689, 1.939]) {
            const j = y - ((y - h) * (x - start)) / (bend - start);
            const ground = builder.ground(s * x, depth + z) - 0.05;
            rod(metal, iron, [s * x, ground, z], [s * x, j - 0.104, z], 0.086);
        }
    }
};

const ironwork = (builder, x, top, z) => {
    const {metal, box} = builder;
    const half = z * 0.5;
    builder.level(121);

    for (let i = 0; i < 8; i++) {
        const d = 0.242 + (i * (z - 0.334)) / 7;
        box(metal, iron, x, top + 1.364, d, 0.021, 2.644, 0.021);

        if (i % 2 !== 0) {
            continue;
        }

        const arc = Array.from({length: 13}, (_, j) => {
            const a = (j * PI) / 6;
            return [x, top + 1.326 + 0.217 * Math.sin(a), d + 0.135 + 0.159 * Math.cos(a)];
        });

        builder.line(metal, iron, arc, 0.023, 0.023, 4);
    }

    for (const y of [0.293, 0.676, 1.087, 1.566, 2.044, 2.423]) {
        box(metal, iron, x, top + y, half, 0.031, 0.034, z);
    }

    builder.level();
};

export const buildTrainingPorch = (builder, west, depth) => {
    const {box, metal, matte, concrete, rod, level} = builder;
    const tone = west ? 0x4c_3c_3c : iron;
    const y = builder.ground(0, depth + 2.128) + (west ? 0.754 : 0.986) - 0.024;
    const n = west ? 5 : 6;
    const w = west ? 5.692 : 6.339;
    const end = west ? 3.575 : 4.025;
    const d = end - n * 0.323;
    const ground = builder.ground(0, depth + end) - 0.024;
    const door = west ? 1.745 : 1.927;

    box(concrete, stone, 0, (y - 0.371) * 0.5, d * 0.5, w, y + 0.371, d);

    for (let i = 0; i < n; i++) {
        const v = d + 0.16 + i * 0.323;
        const h = y - ((i + 1) * (y - ground)) / (n + 1);
        const width = w + (i + 1) * 0.177;
        box(concrete, 0x97_94_8f, 0, h * 0.5 - 0.183, v, width, h + 0.365, 0.341);
        box(concrete, stone, 0, h - 0.031, v + 0.011, width + 0.055, 0.079, 0.349);

        if (west) {
            box(matte, 0x31_32_38, 0.512, h + 0.024, v, 1.271, 0.019, 0.287);
        } else {
            box(matte, 0xcb_b2_43, -1.336, h - 0.082, v + 0.172, 0.442, 0.128, 0.021);
        }
    }

    box(metal, brown, 0, y + 1.189, 0.129, door, 2.401, 0.136);
    box(matte, 0x20_1d_20, 0, y + 1.175, 0.213, 0.019, 2.321, 0.017);
    box(metal, 0xe1_de_cf, 0, y + 2.549, 0.156, door + 0.096, 0.286, 0.177);
    box(metal, 0x4e_48_47, 0, y + 2.776, d * 0.515, w + 0.218, 0.107, d + 0.521, 0, 0.057);

    box(
        metal,
        west ? tone : 0xda_da_d4,
        0,
        y + 2.614,
        d + 0.249,
        w + 0.233,
        west ? 0.381 : 0.247,
        0.165,
    );

    box(metal, 0x39_37_36, 0, y + 2.828, d + 0.249, w + 0.288, 0.069, 0.226);

    for (const s of both) {
        box(
            builder.lamp,
            builder.light(0xff_f3_de),
            s * 0.753,
            y + 2.54,
            0.257,
            0.152,
            0.151,
            0.093,
        );

        box(metal, tone, s * (w * 0.5 - 0.288), y + 1.346, d - 0.073, 0.129, 2.694, 0.132);
        box(metal, tone, s * (w * 0.5 - 0.288), y + 2.619, d / 2, 0.132, 0.14, d + 0.226);

        if (s !== (west ? -1 : 1)) {
            ironwork(builder, s * (w * 0.5 - 0.288), y, d);
        }

        const x = s * (w / 2 + 0.116);

        for (let i = 0; i <= 3; i++) {
            const t = i / 3;
            const dy = y + (ground - y) * t;
            box(metal, iron, x, dy + 0.405, d + (end - d) * t, 0.05, 0.937, 0.052);
        }

        rod(
            metal,
            west ? steel : iron,
            [x, y + 0.887, d - 0.027],
            [x, ground + 0.882, end + 0.135],
            0.065,
        );

        rod(metal, iron, [x, y + 0.397, d], [x, ground + 0.397, end], 0.041);
        level(101);

        const arc = Array.from({length: 10}, (_, i) => {
            const a = (i / 9 - 0.5) * PI;
            return [s * (0.061 + 0.157 * Math.cos(a)), y + 1.092 + 0.168 * Math.sin(a), 0.292];
        });

        builder.line(metal, steel, arc, 0.031, 0.031, 5);

        for (const j of [0, 9]) {
            const [u, h] = arc[j];
            rod(metal, steel, [u, h, 0.196], [u, h, 0.292], 0.032);
        }

        level();
    }

    if (west) {
        plate(builder, -1.351, y + 1.785, 0.083, 'УЧЕБНЫЙ КОМПЛЕКС|ПЕРСОНАЛ-КОСМОС', '#3a4849');
        plate(builder, -1.351, y + 1.311, 0.083, 'КОВОРКИНГ-ЦЕНТР|Грабина, 2Б');
        box(matte, 0x21_25_25, 0, y + 0.016, 0.654, 1.764, 0.033, 0.79);
        box(matte, 0x24_25_25, 0.497, y + 0.023, 1.449, 1.394, 0.033, 0.751);
    } else {
        plate(builder, -1.885, y + 1.665, 0.078, 'МБУ ДПО|«УМОЦ»');
        plate(builder, 1.866, y + 1.634, 0.078, 'УЧЕБНО-МЕТОДИЧЕСКИЙ|ОБРАЗОВАТЕЛЬНЫЙ|ЦЕНТР');
        box(matte, 0xe4_e3_dc, -0.32, y + 1.385, 0.219, 0.324, 0.225, 0.017);
    }

    buildAccessRamp(builder, y, west, depth);
};

export const buildStaffSteps = (builder, x, y, paint, withRoof = true) => {
    const {box, metal} = builder;
    box(metal, paint, x, y + 1.09, 0.109, 1.225, 2.233, 0.147);
    box(metal, steel, x + 0.401, y + 1.002, 0.225, 0.175, 0.038, 0.071);
    box(builder.concrete, stone, x, y - 0.681, 0.449, 1.803, 1.343, 0.909);

    for (let i = 0; i < 4; i++) {
        box(
            builder.concrete,
            stone,
            x,
            y - 0.749 - i * 0.071,
            1.037 + i * 0.262,
            1.817,
            1.205 - i * 0.143,
            0.277,
        );
    }

    if (withRoof) {
        box(metal, 0x68_67_64, x, y + 2.476, 0.787, 2.404, 0.198, 1.641, 0.002, 0.034);

        for (const s of both) {
            box(metal, iron, x + s * 0.923, y + 1.208, 1.465, 0.065, 2.573, 0.072);
        }
    }
};
