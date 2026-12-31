import {
    buildArchedCasement,
    buildBoarding,
    buildMuseumGutter,
    buildRoundLight,
    buildVerandaPanes,
} from './museum-details.js';

const dark = 0x4a_32_28;
const walnut = 0x87_4c_32;
const pine = 0x28_62_44;
const ivory = 0xee_e9_d6;
const grey = 0x74_7e_7f;

const plaque = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x64_54_49, 2.677, 2.379, 0.206, 0.681, 0.937, 0.121);

    const relief = builder.graphic('durylin-plaque', 448, 608, ctx => {
        ctx.fillStyle = '#efe5cf';
        ctx.fillRect(0, 0, 448, 608);
        ctx.strokeStyle = '#7d715a';
        ctx.lineWidth = 7;
        ctx.strokeRect(12, 12, 424, 584);
        const copper = ctx.createLinearGradient(144, 83, 283, 178);
        copper.addColorStop(0, '#80593d');
        copper.addColorStop(0.39, '#b2885f');
        copper.addColorStop(1, '#573822');
        ctx.fillStyle = copper;
        ctx.beginPath();
        ctx.moveTo(143, 216);
        ctx.lineTo(174, 184);
        ctx.lineTo(166, 163);
        ctx.lineTo(156, 161);
        ctx.lineTo(168, 150);
        ctx.lineTo(151, 144);
        ctx.lineTo(174, 122);
        ctx.bezierCurveTo(184, 106, 177, 73, 222, 58);
        ctx.bezierCurveTo(290, 31, 335, 117, 285, 188);
        ctx.lineTo(267, 199);
        ctx.lineTo(254, 221);
        ctx.lineTo(209, 235);
        ctx.lineTo(187, 221);
        ctx.lineTo(160, 226);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#543627';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(184, 114);
        ctx.lineTo(206, 118);
        ctx.lineTo(186, 128);
        ctx.moveTo(248, 142);
        ctx.bezierCurveTo(275, 114, 264, 165, 251, 165);
        ctx.moveTo(170, 165);
        ctx.lineTo(194, 161);
        ctx.stroke();
        ctx.fillStyle = '#755030';
        ctx.textAlign = 'center';

        for (const [text, y, size] of [
            ['ЗДЕСЬ ЖИЛ И РАБОТАЛ', 294, 27],
            ['С 1936 ПО 1954 ГГ.', 331, 23],
            ['ПИСАТЕЛЬ', 380, 23],
            ['ДОКТОР ФИЛОЛОГИЧЕСКИХ НАУК', 414, 23],
            ['СЕРГЕЙ НИКОЛАЕВИЧ', 457, 31],
            ['ДУРЫЛИН', 511, 48],
        ]) {
            ctx.font = `bold ${size}px Georgia`;
            ctx.fillText(text, 224, y, 376);
        }
    });

    builder.panel(relief, ivory, 2.677, 2.379, 0.272, 0.653, 0.912);

    for (const s of [-1, 1]) {
        builder.orb(metal, dark, 2.677 + s * 0.259, 1.995, 0.276, 0.012, 0.012, 0.009, 6);
    }
};

const staircase = builder => {
    const {box, matte, rod} = builder;
    box(matte, 0x7d_52_37, -2.208, 0.198, 0.749, 1.713, 0.549, 1.494);
    box(matte, dark, -2.168, 0.136, 1.639, 1.529, 0.217, 0.281);
    box(matte, dark, -2.168, 0.283, 1.478, 1.529, 0.164, 0.284);
    box(matte, walnut, -3.497, 0.472, 0.847, 0.863, 1.441, 1.509);
    buildBoarding(builder, -3.476, 1.638, 0.887, 0.837, 1.184);

    const x0 = -3.283,
        y0 = 1.156;

    const dx = 0.18,
        dy = 0.218;

    for (let i = 0; i < 12; i++) {
        const x = x0 + i * dx;
        const y = y0 + i * dy;
        box(matte, dark, x, y, 0.948, dx + 0.07, 0.061, 0.931);
        box(matte, walnut, x - 0.041, y - 0.094, 0.948, 0.055, dy, 0.838);

        if (i % 2 === 0) {
            box(matte, dark, x, y + 0.49, 1.413, 0.056, 1.03, 0.059);
        }
    }

    for (const z of [0.488, 1.423]) {
        for (const h of [-0.117, 0.52, 0.929]) {
            rod(
                matte,
                dark,
                [x0 - 0.1, y0 + h - 0.131, z],
                [x0 + 2.012, y0 + h + 2.437, z],
                h < 0 ? 0.147 : 0.077,
            );
        }
    }

    for (let i = 0; i < 7; i++) {
        box(matte, dark, -3.854 + i * 0.141, 1.626, 1.591, 0.041, 0.868, 0.059);
    }

    box(matte, dark, -3.442, 2.018, 1.589, 0.969, 0.075, 0.072);
};

const annex = builder => {
    const {box, matte, metal, pose} = builder;
    box(matte, 0x8a_62_4b, -3.878, 1.412, -1.815, 1.953, 3.546, 3.994);
    buildBoarding(builder, -3.878, 0.245, 1.949, 0.445, 1.172);
    buildVerandaPanes(builder, -3.888, 0.278, 1.815, 1.182, 2.728, 4);
    buildVerandaPanes(builder, -3.888, 0.278, 1.815, 2.729, 2.955, 4, 1);

    pose(-4.913, 0, -1.846, Math.PI * 0.5, () => {
        buildBoarding(builder, 0, 0.019, 3.997, 0.452, 1.185);
        buildVerandaPanes(builder, 1.023, 0.074, 1.816, 1.211, 2.749, 4);
        box(matte, dark, -1.06, 1.435, 0.067, 1.425, 2.596, 0.157);
        box(matte, 0x5c_36_28, -1.06, 1.323, 0.172, 1.116, 2.393, 0.095);
        box(metal, pine, -1.06, 2.026, 0.237, 0.315, 0.134, 0.035);
        builder.orb(metal, 0xb0_83_48, -0.655, 1.142, 0.245, 0.044, 0.05, 0.034, 8);
        box(matte, dark, -1.06, 0.109, 0.335, 1.347, 0.207, 0.522);
        box(metal, grey, -1.06, 2.753, 0.382, 1.932, 0.079, 1.019, 0, 0.266);
    });

    for (const z of [0.286, -3.879]) {
        builder.skin(
            matte,
            pine,
            [
                [
                    [-5.117, 2.956, z],
                    [-3.518, 2.956, z],
                    [-2.814, 2.956, z],
                ],
                [
                    [-5.117, 2.956, z],
                    [-3.518, 3.983, z],
                    [-2.814, 3.983, z],
                ],
            ],
            z < 0,
        );
    }

    box(metal, grey, -4.369, 3.48, -1.853, 2.101, 0.092, 4.531, 0, 0, 0.592);
    box(metal, grey, -3.143, 4.062, -1.853, 0.866, 0.113, 4.542);
    box(matte, pine, -4.367, 3.371, 0.393, 2.078, 0.168, 0.146, 0, 0, 0.592);
    box(matte, pine, -3.133, 3.929, 0.391, 0.807, 0.174, 0.144);
    buildMuseumGutter(builder, -5.011, 0.275, 2.948, 0.214);
};

export const buildDurylinFront = builder => {
    const {box, matte, metal, pose} = builder;
    buildArchedCasement(builder, -2.037, 0.179, 0.745, 1.262, 2.429);
    buildArchedCasement(builder, 1.87, 0.165, 0.721, 1.255, 2.379);
    plaque(builder);
    box(metal, 0x7c_50_39, 0, 3.168, 0.198, 5.972, 0.033, 0.041);
    const w = 2.534;
    const z = 1.583;
    box(matte, 0x75_44_35, 0, 1.674, z * 0.5, w, 3.808, z);
    box(matte, 0x89_60_4c, 0, 0.153, 0.853, w + 0.036, 0.364, 1.667);
    buildBoarding(builder, 0, z, w, 0.308, 1.181);
    buildVerandaPanes(builder, 0, z + 0.031, 2.419, 2.244, 3.319, 6, 2);

    for (const side of [-1, 1]) {
        pose(side * w * 0.5, 0, z * 0.5, -side * Math.PI * 0.5, () => {
            buildBoarding(builder, 0, 0, z, 0.291, 1.166);
            buildVerandaPanes(builder, 0, 0.041, z - 0.115, 1.194, 3.32, 4, 3);
        });

        box(builder.glass, 0x40_54_53, side * 0.901, 1.741, z + 0.032, 0.612, 1.079, 0.059);
        box(builder.glass, 0x87_28_3a, side * 0.901, 1.422, z + 0.069, 0.584, 0.438, 0.039);
        box(matte, ivory, side * 0.901, 1.657, z + 0.096, 0.658, 0.041, 0.045);
        box(matte, ivory, side * 0.901, 1.195, z + 0.096, 0.704, 0.053, 0.079);
        box(matte, ivory, side * 1.217, 1.71, z + 0.076, 0.053, 1.086, 0.068);
        box(matte, dark, side * 0.563, 1.165, z + 0.116, 0.082, 2.341, 0.086);
        box(matte, walnut, side * 0.264, 1.135, z + 0.112, 0.517, 2.256, 0.114);

        for (const [y, h] of [
            [0.375, 0.526],
            [1.441, 1.308],
        ]) {
            box(matte, 0x57_35_21, side * 0.264, y, z + 0.166, 0.398, h, 0.048);
            box(matte, 0x82_48_31, side * 0.264, y, z + 0.195, 0.346, h - 0.075, 0.024);
        }

        box(matte, dark, side * 1.232, 1.327, z + 0.096, 0.096, 2.15, 0.129);

        for (let i = 0; i <= 10; i++) {
            if (side < 0 && i > 1 && i < 8) {
                continue;
            }

            box(matte, dark, side * 1.404, 4.102, 0.143 + i * 0.15, 0.057, 0.802, 0.049);
        }
    }

    box(metal, 0x99_78_47, -0.066, 0.917, z + 0.21, 0.052, 0.258, 0.081);
    box(matte, pine, 0, 3.491, 0.942, 2.938, 0.323, 1.857);
    box(metal, 0x37_4b_40, 0, 3.679, 0.942, 2.979, 0.079, 1.921);

    for (let i = -9; i <= 9; i++) {
        box(matte, dark, i * 0.157, 4.106, 1.799, 0.054, 0.794, 0.066);
    }

    box(matte, dark, 0, 4.508, 1.798, 2.982, 0.077, 0.078);

    for (const s of [-1, 1]) {
        box(
            matte,
            dark,
            s * 1.412,
            4.508,
            s > 0 ? 0.927 : 1.681,
            0.074,
            0.077,
            s > 0 ? 1.794 : 0.287,
        );
    }

    buildRoundLight(builder, 0, 4.294, 0.057, 1.386, 1.144, 0.089, 9);
    buildRoundLight(builder, 0, 4.284, 0.119, 0.678, 0.496, 0.073, 3);
    buildVerandaPanes(builder, 0, 0.146, 1.228, 3.729, 4.273, 2, 1);
    staircase(builder);
    annex(builder);
};
