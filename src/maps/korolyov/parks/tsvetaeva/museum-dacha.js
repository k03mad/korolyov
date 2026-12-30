import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

const {PI} = Math,
    sides = [-1, 1];

const pine = 0x16_49_33;
const deep = 0x0e_33_24;
const trim = 0x26_72_4b;
const leaf = 0x23_70_4e;
const lead = 0x58_63_65;
const cream = 0xf5_ed_db;
const white = 0xf8_f2_eb;
const bark = 0x51_36_2b;
const oak = 0x36_25_21;
const iron = 0x56_51_4e;
const grey = 0x70_69_63;

const pane = (
    builder,
    x,
    y,
    z,
    width,
    height,
    n = 3,
    m = 4,
    shutters = false,
    tone = 0x34_4c_51,
) => {
    const {box, metal, matte} = builder;
    box(matte, 0x24_3b_31, x, y, z, width + 0.21, height + 0.228, 0.115);
    box(builder.glass, tone, x, y, z + 0.08, width, height, 0.061);

    for (const s of sides) {
        box(matte, white, x + s * width * 0.5, y, z + 0.14, 0.077, height + 0.107, 0.084);
        box(matte, cream, x, y + s * height * 0.5, z + 0.134, width + 0.126, 0.078, 0.099);

        if (shutters) {
            box(
                matte,
                pine,
                x + s * (width * 0.716 + 0.15),
                y,
                z + 0.101,
                width * 0.408,
                height + 0.19,
                0.122,
            );

            for (const k of sides) {
                box(
                    matte,
                    0x11_3c_2b,
                    x + s * (width * 0.716 + 0.164),
                    y + k * (height * 0.477),
                    z + 0.168,
                    width * 0.422,
                    0.097,
                    0.04,
                );
            }

            for (const k of sides) {
                box(
                    metal,
                    0x23_2e_2a,
                    x + s * (width * 0.522 + 0.117),
                    y + k * height * 0.373,
                    z + 0.181,
                    0.256,
                    0.038,
                    0.06,
                );
            }
        }
    }

    box(matte, white, x, y - height * 0.5 - 0.062, z + 0.136, width + 0.247, 0.085, 0.261);
    builder.level(237);

    for (let i = 1; i < n; i++) {
        box(
            matte,
            white,
            x + (i / n - 0.5) * width,
            y,
            z + 0.136,
            n === 2 ? 0.059 : 0.039,
            height,
            0.055,
        );
    }

    for (let i = 1; i < m; i++) {
        box(
            matte,
            white,
            x,
            y + (i / m - 0.5) * height,
            z + 0.138,
            width,
            i === m - 1 ? 0.052 : 0.035,
            0.053,
        );
    }

    builder.level();
};

const door = (builder, x, y, z, hue) => {
    const {box, matte, metal} = builder;
    box(matte, hue, x, y + 1.168, z, 1.19, 2.411, 0.148);

    for (const s of sides) {
        box(matte, cream, x + 0.581 * s, y + 1.198, z + 0.08, 0.087, 2.461, 0.084);
    }

    box(matte, cream, x, y + 2.406, z + 0.086, 1.228, 0.073, 0.12);
    box(builder.glass, 0x36_43_46, x, y + 2.184, z + 0.076, 0.996, 0.289, 0.067);

    for (const s of sides) {
        box(matte, cream, x + s * 0.158, y + 2.184, z + 0.12, 0.044, 0.318, 0.053);
    }

    for (let j = 0; j < 3; j++) {
        for (const s of sides) {
            box(
                matte,
                0xed_ec_e3,
                x + s * 0.243,
                y + 0.394 + j * 0.602,
                z + 0.075,
                0.431,
                0.527,
                0.066,
            );
        }
    }

    box(metal, 0x8f_70_45, x - 0.435, y + 1.147, z + 0.136, 0.067, 0.267, 0.073);
    box(metal, 0xc3_ac_77, x - 0.368, y + 1.216, z + 0.177, 0.171, 0.033, 0.059);
};

const stairs = (builder, x, z, tint) => {
    const {box, rod, matte} = builder;

    for (let j = 0; j < 4; j++) {
        const h = (j + 1) * 0.153;
        box(matte, tint, x, 0.5 * h - 0.125, z + 1.328 - 0.325 * j, 1.618, h + 0.224, 0.329);
        box(matte, 0x73_5f_46, x, h, z + 1.338 - 0.325 * j, 1.668, 0.057, 0.342);
    }

    for (const s of sides) {
        const u = x + 0.79 * s;
        box(matte, tint, u, 0.531, z + 1.46, 0.079, 1.076, 0.077);
        box(matte, tint, u, 0.942, z + 0.241, 0.076, 1.118, 0.078);
        rod(matte, tint, [u, 1.489, z + 0.128], [u, 1.028, z + 1.546], 0.089, 0.094);
    }
};

const dormer = (builder, y, z, tint) => {
    const {box, metal, matte} = builder;
    box(matte, tint, 0, y + 0.406, z - 0.571, 1.783, 1.136, 1.482);

    for (const s of sides) {
        box(metal, lead, s * 0.527, y + 1.012, z - 0.57, 1.191, 0.094, 1.976, 0, 0, -0.339 * s);
        box(matte, tint, 0, y + 0.485, z + 0.19, 1.168, 0.732, 0.085);
    }

    builder.skin(matte, tint, [
        [
            [-0.876, y + 0.913, z + 0.181],
            [0.876, y + 0.913, z + 0.181],
        ],
        [
            [0, y + 1.238, z + 0.181],
            [0, y + 1.238, z + 0.181],
        ],
    ]);

    box(matte, 0x1e_27_23, 0, y + 0.473, z + 0.248, 1.042, 0.679, 0.069);

    for (let i = 0; i < 6; i++) {
        box(matte, tint, 0, y + 0.176 + 0.111 * i, z + 0.283, 1.073, 0.055, 0.091, 0, 0.331);
    }
};

const veranda = (builder, s) => {
    const {box, metal, matte} = builder;
    const w = 4.874;
    const z = 5.584;
    const x = s * 8.637;
    box(builder.concrete, grey, x, 0.089, 4.294, w + 0.095, 0.968, 2.647);
    box(matte, leaf, x, 1.908, 4.317, w, 2.886, 2.504);
    box(matte, deep, x, 0.571, z, w + 0.261, 0.186, 0.23);
    box(metal, lead, x, 3.456, 4.46, w + 0.584, 0.147, 3.492, 0, 0.153);
    box(matte, pine, x, 3.207, 6.158, w + 0.561, 0.216, 0.139);
    box(matte, trim, x, 3.14, z, w + 0.093, 0.17, 0.137);

    for (const u of [-1.583, -0.071, 1.468]) {
        if (s < 0 && u < -1.5) {
            door(builder, x + u, 0.631, z + 0.045, cream);
            stairs(builder, x + u, z + 0.086, trim);
        } else {
            pane(builder, x + u, 2.124, z + 0.03, 1.278, 1.619, 4, 5);
        }
    }

    builder.level(204);

    for (let j = 0; j < 36; j++) {
        box(matte, trim, x + (j - 17.5) * 0.136, 0.962, z + 0.017, 0.033, 0.73, 0.027);
    }

    builder.level();
};

const plaque = builder => {
    const {box, metal} = builder;

    const sign = builder.graphic('bolshevo-dacha-tablet', 416, 248, (ctx, w, h) => {
        ctx.fillStyle = '#eee9dd';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#977138';
        ctx.textAlign = 'center';
        ctx.font = '18px Georgia';
        ctx.fillText('ПАМЯТНИК ИСТОРИИ', 208, 36);
        ctx.font = 'bold 27px Georgia';
        ctx.fillText('ДАЧА', 208, 85);
        ctx.font = '18px Georgia';
        ctx.fillText('ГДЕ В 1939 ГОДУ ЖИЛА', 208, 109);
        ctx.fillText('ПОЭТ', 208, 130);
        ctx.font = 'bold 28px Georgia';
        ctx.fillText('М. И. ЦВЕТАЕВА', 208, 166);
        ctx.font = '13px Georgia';
        ctx.fillText('ОХРАНЯЕТСЯ ГОСУДАРСТВОМ', 208, 213);

        for (const x of [17, 399]) {
            for (const y of [16, 232]) {
                ctx.fillRect(x, y, 5, 5);
            }
        }
    });

    box(metal, 0xad_a9_9a, 0, 1.923, 4.332, 1.094, 0.684, 0.107);
    builder.panel(sign, 0xff_ff_ff, 0, 1.923, 4.391, 1.079, 0.657);
};

// the glazed wings stand in front of the log wall. The small white entrance faces the garden
export const buildTsvetaevaMuseumDacha = (builder, building) => {
    const {box, matte, metal, pose, rod, level} = builder;

    const {w} = building,
        {l} = building;

    box(builder.concrete, 0x70_6b_62, 0, 0.113, 0, w + 0.142, 1.017, l + 0.296);
    box(matte, pine, 0, 1.971, 0, w, 3.014, l);

    buildHippedRoof(builder, w, l, 3.528, {
        hip: 3.789,
        lift: 1.858,
        tint: 0x72_84_83,
        flues: 0,
        guards: false,
    });

    for (const s of sides) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            for (let j = 0; j < 16; j++) {
                const y = 0.753 + 0.164 * j;

                rod(
                    matte,
                    j % 4 ? pine : 0x1d_53_39,
                    [-11.153, y, 4.158],
                    [11.193, y, 4.158],
                    0.196,
                    0.196,
                    7,
                );
            }

            for (const k of sides) {
                box(matte, trim, k * 10.771, 2.092, 4.202, 0.352, 2.76, 0.18);
                box(matte, deep, k * 10.997, 1.954, 0, 0.248, 3.172, 8.514);
            }

            for (const x of s === 1
                ? [-4.519, -1.778, 1.782, 4.542]
                : [-9.533, -6.669, -3.417, 0.016, 3.41, 6.652, 9.49]) {
                pane(
                    builder,
                    x,
                    1.987,
                    4.242,
                    1.362,
                    1.693,
                    3,
                    4,
                    Math.abs(x) > 3,
                    Math.abs(x) > 4 ? 0x40_52_53 : 0x37_42_3d,
                );
            }

            box(matte, trim, 0, 0.551, 4.215, w + 0.284, 0.143, 0.253);
            box(matte, deep, 0, 3.389, 4.227, w + 0.208, 0.262, 0.275);
            box(matte, trim, 0, 3.442, 4.379, w + 0.442, 0.079, 0.12);
            box(metal, lead, 0, 3.561, 4.716, w + 0.876, 0.159, 0.119);

            for (const x of [-10.924, 10.924]) {
                builder.line(
                    metal,
                    0x64_71_73,
                    [
                        [x, 3.57, 4.713],
                        [x, 3.32, 4.733],
                        [x, 3.054, 4.429],
                        [x, 0.343, 4.429],
                        [x, 0.216, 4.701],
                    ],
                    0.093,
                    0.097,
                    8,
                );
            }

            for (let j = -10; j <= 10; j++) {
                rod(
                    metal,
                    0x58_6a_6a,
                    [j * 0.703, 3.577, 4.699],
                    [j * 0.703, 5.411, 0],
                    0.039,
                    0.042,
                );
            }
        });

        pose(s * 11.078, 0, 0.002, -s * PI * 0.5, () => {
            for (let j = 0; j < 5; j++) {
                pane(builder, (j - 2) * 1.551, 2.014, 0.042, 1.329, 1.807, 3, 5);
            }

            pane(builder, s * 4.841, 2.09, 0.042, 1.215, 1.689, 3, 5);
            box(matte, trim, 0.324 * s, 0.519, 0.047, 9.308, 0.179, 0.104);
            box(matte, pine, 4.855 * s, 1.822, -0.145, 1.425, 2.91, 0.198);
        });

        veranda(builder, s);
        const x = s * 5.724;
        box(builder.concrete, 0x73_75_73, x, 4.961, -0.432, 0.504, 2.014, 0.457);
        box(metal, lead, x, 5.973, -0.432, 0.741, 0.138, 0.676);
        box(matte, 0x28_33_35, x, 6.133, -0.432, 0.432, 0.185, 0.506);
        box(metal, lead, x, 6.252, -0.432, 0.686, 0.093, 0.667);
    }

    plaque(builder);

    for (const s of sides) {
        pose(s * 7.903, 4.154, -1.093, PI, () => dormer(builder, 0, 0.555, trim));
    }

    level(133);

    for (const x of [-6.621, -3.829, -2.163, 3.739, 5.219]) {
        const z = 5.652;
        const y = builder.ground(x, z);
        box(metal, 0x67_5a_41, x, y + 0.242, z, 0.019, 0.544, 0.027);
        box(metal, 0xaf_a9_86, x, y + 0.458, z, 0.198, 0.127, 0.019, 0, -0.555);
        box(matte, cream, x, y + 0.463, z + 0.011, 0.182, 0.095, 0.013, 0, -0.555);
    }
};

// the small brown lodge carries the information board by the street
export const buildTsvetaevaMuseumLodge = (builder, building) => {
    const {box, matte, metal, pose} = builder;
    const w = building.l;
    const l = building.w;
    const z = l * 0.5;
    box(builder.concrete, grey, 0, 0.085, 0, w + 0.218, 1.125, l + 0.196);
    box(matte, bark, 0, 1.939, 0, w, 3.102, l);

    buildHippedRoof(builder, w, l, 3.525, {
        hip: 2.729,
        lift: 2.264,
        tint: 0x58_59_56,
        flues: 0,
        guards: false,
    });

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, i * PI * 0.5, () => {
            const width = i % 2 ? l : w;
            const d = (i % 2 ? w : l) * 0.5;

            for (let n = 0; n < 19; n++) {
                box(
                    matte,
                    n % 3 ? bark : 0x4c_33_2a,
                    0,
                    0.578 + 0.154 * n,
                    d + 0.013,
                    width,
                    0.143,
                    0.057,
                );
            }

            for (const s of sides) {
                box(matte, oak, s * (width * 0.5 - 0.042), 1.959, d + 0.012, 0.107, 3.026, 0.108);
            }

            box(matte, oak, 0, 3.463, d + 0.075, width + 0.21, 0.146, 0.168);
            box(metal, iron, 0, 3.522, d + 0.529, width + 0.951, 0.164, 0.12);

            if (i === 0) {
                return;
            }

            const n = i % 2 ? 3 : 2;

            for (let k = 0; k < n; k++) {
                pane(builder, ((k + 0.5) / n - 0.5) * width, 1.97, d + 0.092, 1.086, 1.709, 2, 2);
            }
        });
    }

    dormer(builder, 4.144, z - 1.024, bark);
    pane(builder, -1.089, 1.966, z + 0.076, 0.899, 1.888, 2, 3);
    door(builder, 1.001, 0.566, z + 0.098, 0xec_e9_db);
    stairs(builder, 1.001, z + 0.075, oak);
    box(metal, 0x60_5e_58, 1.002, 3.173, z + 0.896, 2.432, 0.139, 2.128, 0, 0.203);

    for (const s of sides) {
        box(matte, oak, 1.005 + 1.012 * s, 1.469, z + 1.644, 0.096, 3.083, 0.113);

        builder.rod(
            matte,
            oak,
            [1.005 + 1.012 * s, 2.37, z + 1.638],
            [1.005 + 0.422 * s, 2.993, z + 1.638],
            0.107,
            0.11,
        );
    }

    box(builder.lamp, builder.light(0xff_db_ac, 1.077), 1.036, 2.949, z + 0.635, 0.56, 0.11, 0.163);

    const poster = builder.graphic('poets-note', 276, 525, (ctx, canvasWidth, h) => {
        ctx.fillStyle = '#ece4cc';
        ctx.fillRect(0, 0, canvasWidth, h);
        ctx.fillStyle = '#314830';
        ctx.fillRect(0, 0, canvasWidth, 98);
        ctx.fillStyle = '#fff9ea';
        ctx.font = 'bold 27px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('ДОМ-МУЗЕЙ', 138, 42);
        ctx.fillText('М. И. ЦВЕТАЕВОЙ', 138, 78, 246);
        ctx.fillStyle = '#8c9b82';
        ctx.fillRect(17, 119, 242, 141);
        ctx.fillStyle = '#dac9a6';
        ctx.fillRect(41, 178, 197, 58);
        ctx.fillStyle = '#223929';
        ctx.beginPath();
        ctx.moveTo(27, 182);
        ctx.lineTo(71, 143);
        ctx.lineTo(201, 143);
        ctx.lineTo(255, 182);
        ctx.fill();

        for (let i = 0; i < 6; i++) {
            ctx.fillRect(55 + i * 30, 194, 16, 31);
        }

        ctx.fillStyle = '#574333';
        ctx.font = 'italic 25px Georgia';
        ctx.fillText('Болшево', 138, 303);
        ctx.font = '23px Georgia';
        ctx.fillText('Экскурсии', 138, 352);
        ctx.fillText('Выставки', 138, 392);
        ctx.fillText('Встречи', 138, 432);
        ctx.fillRect(52, 462, 172, 3);
    });

    box(matte, oak, -2.135, 1.479, z + 0.093, 0.968, 1.763, 0.137);
    builder.panel(poster, white, -2.135, 1.479, z + 0.166, 0.887, 1.661);
    box(metal, 0xa8_93_66, -0.119, 1.898, z + 0.129, 0.734, 0.533, 0.132);
    builder.panel(builder.letters('МЕМОРИАЛЬНЫЙ'), white, -0.119, 1.991, z + 0.199, 0.587, 0.063);
    builder.panel(builder.letters('ДОМ-МУЗЕЙ'), white, -0.119, 1.905, z + 0.199, 0.535, 0.073);

    builder.panel(
        builder.letters('МАРИНЫ ЦВЕТАЕВОЙ'),
        white,
        -0.119,
        1.806,
        z + 0.199,
        0.626,
        0.058,
    );

    builder.level(168);
    box(matte, 0xd3_cb_b3, 2.264, 1.837, z + 0.117, 0.577, 0.566, 0.097);
    builder.panel(builder.letters('БОЛШЕВО'), oak, 2.264, 1.861, z + 0.169, 0.468, 0.096);
};
