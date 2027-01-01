import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';

import {shkolnyFences, gatePiers, blueGate} from './shkolny-plan.js';

const dark = 0x3a_33_30;
const rust = 0x79_51_41;
const zinc = 0x99_a3_a6;
const light = 0xf1_ef_e1;
const brown = 0x61_3d_34;
const boards = [0x96_6d_5c, 0x96_63_4b, 0x95_6b_53, 0x84_5d_4a, 0x99_69_53];

export const buildTimberFence = (builder, points, high) => {
    const {box, matte, ground, pose, level} = builder;
    const [[x, z], [u, v]] = points;
    const span = Math.hypot(u - x, v - z);
    const n = Math.round(span / 2.144);
    const w = span / n;
    const slats = Math.round(w / 0.152);

    for (let i = 0; i < n; i++) {
        const s = (i + 0.5) / n;

        const p = x + (u - x) * s,
            q = z + (v - z) * s;

        pose(p, ground(p, q), q, Math.atan2(v - z, u - x), () => {
            box(matte, dark, -w * 0.5, high * 0.483, -0.072, 0.114, high * 1.117, 0.126);
            box(matte, 0x61_48_39, 0, high * 0.442, 0, w + 0.019, high * 1.048, 0.058);
            level(168);

            for (const h of [0.334, high - 0.325]) {
                box(matte, 0x70_55_43, 0, h, -0.057, w, 0.123, 0.096);
            }

            for (let k = 0; k < slats; k++) {
                const index = i * slats + k;
                const y = high + 0.042 * Math.sin(index * 1.805);

                box(
                    matte,
                    boards[index % boards.length],
                    w * ((k + 0.5) / slats - 0.5),
                    y * 0.453,
                    0.043,
                    w / slats - 0.009,
                    y * 1.092,
                    0.074,
                );
            }

            level();
        });
    }
};

const buildPost = (builder, high, isBrick, hasLight = false) => {
    const {box, matte, metal, brick, level} = builder;
    const cover = high + 0.18;

    box(
        isBrick ? brick : matte,
        isBrick ? 0xb4_72_59 : 0xed_cf_80,
        0,
        high * 0.49,
        0,
        0.414,
        high + 0.332,
        0.408,
    );

    box(matte, isBrick ? 0x8e_5c_4c : brown, 0, cover, 0, 0.479, 0.124, 0.481);
    level(177);

    if (isBrick) {
        box(matte, 0xcf_9d_7c, 0, cover + 0.091, 0, 0.434, 0.062, 0.442);
        box(brick, 0xb6_7c_63, 0, cover + 0.149, 0, 0.271, 0.096, 0.279);
    } else {
        for (let i = 0; i < 4; i++) {
            const size = 0.548 - 0.121 * i;
            box(metal, brown, 0, cover + 0.073 + i * 0.036, 0, size, 0.04, size);
        }
    }

    if (hasLight) {
        box(metal, dark, 0, cover + 0.265, 0, 0.08, 0.19, 0.082);
        box(matte, 0xd8_c6_98, 0, cover + 0.427, 0, 0.146, 0.229, 0.145);

        for (const x of [-0.072, 0.072]) {
            for (const z of [-0.071, 0.071]) {
                box(metal, dark, x, cover + 0.433, z, 0.017, 0.246, 0.018);
            }
        }

        box(metal, dark, 0, cover + 0.544, 0, 0.224, 0.039, 0.225);
        box(metal, dark, 0, cover + 0.588, 0, 0.103, 0.061, 0.111);
    }

    level();
};

export const buildMetalGate = (builder, w, h, tint, trim, isWicket = false) => {
    const {box, metal, level} = builder;

    for (const dir of [-1, 1]) {
        box(metal, trim, dir * w * 0.5, h * 0.472, 0.141, 0.097, h + 0.217, 0.114);
    }

    box(metal, tint, 0, h * 0.479, 0.137, w - 0.062, h + 0.045, 0.064);
    box(metal, trim, 0, h, 0.147, w, 0.064, 0.122);

    if (!isWicket) {
        box(metal, trim, 0, h * 0.487, 0.186, 0.038, h, 0.071);
    }

    level(174);
    const n = Math.floor(w / 0.14);

    for (let i = 0; i < n; i++) {
        box(metal, tint, w * ((i + 0.5) / n - 0.5), h * 0.479, 0.172, 0.064, h - 0.019, 0.034);
    }

    box(metal, trim, isWicket ? w * 0.397 : 0.087, 1.116, 0.205, 0.076, 0.17, 0.084);
    level();
};

const buildPlate = (builder, number, x, y, text, w, h) => {
    const {box, metal, level, letters, panel} = builder;
    const blue = number === '7' ? 0x63_92_a6 : 0x27_40_75;
    const paper = number === '7' ? blue : light;
    const ink = number === '7' ? light : blue;
    const tag = number === '12А' ? 0.176 : 0.164;
    level(132);
    box(metal, light, x, y, 0.225, w, h, 0.032);
    box(metal, ink, x - tag * 0.5, y, 0.247, w - tag - 0.014, h - 0.014, 0.013);
    box(metal, paper, x + (w - tag) * 0.5, y, 0.247, tag - 0.008, h - 0.014, 0.013);
    panel(letters(text), paper, x - tag * 0.5, y, 0.26, w - tag - 0.043, h * 0.618);

    panel(
        letters(number),
        ink,
        x + (w - tag) * 0.5,
        y,
        0.26,
        tag * (number === '12А' ? 1.25 : 2.081),
        h * 0.863,
    );

    level();
};

const buildSevenGate = builder => {
    const {box, metal, level, matte} = builder;

    for (const x of [-2.034, -0.623, 0.557, 2.788, 4.954]) {
        box(metal, dark, x, 0.857, 0.08, 0.082, 1.959, 0.102);
    }

    level(146);
    box(metal, 0x16_80_3a, -2.059, 1.38, 0.161, 0.097, 0.199, 0.098);
    box(metal, dark, 0.451, 1.011, 0.176, 0.086, 0.149, 0.118);
    box(metal, 0x95_6d_53, -1.153, 1.177, 0.142, 0.24, 0.105, 0.054);
    box(matte, dark, -1.153, 1.178, 0.182, 0.179, 0.022, 0.031);
    level();
    buildPlate(builder, '7', -1.024, 1.491, '1-й ГРАЖДАНСКИЙ пер.', 1.05, 0.177);
};

const buildEightGate = builder => {
    const {box, metal, matte, panel, letters, level} = builder;
    buildMetalGate(builder, 3.664, 2.278, brown, rust);
    const wicket = 2.422;
    box(metal, rust, wicket, 2.196, 0.152, 1.21, 0.069, 0.097);
    box(metal, rust, 2.998, 1.051, 0.161, 0.105, 2.452, 0.104);
    box(metal, rust, wicket, 1.989, 0.155, 1.187, 0.065, 0.108);
    buildPlate(builder, '8', wicket, 1.817, '1-ый ГРАЖДАН пер.', 0.979, 0.186);
    level(132);
    box(metal, 0x46_3d_38, 3.299, 1.219, 0.184, 0.361, 0.512, 0.137);
    box(metal, dark, 3.3, 1.493, 0.191, 0.391, 0.049, 0.181, 0, 0.279);
    box(matte, 0x25_23_21, 3.301, 1.411, 0.258, 0.254, 0.018, 0.022);
    box(metal, zinc, 3.03, 1.313, 0.218, 0.061, 0.126, 0.069);
    box(matte, light, 3.268, 1.766, 0.141, 0.331, 0.226, 0.047);
    panel(letters('ВНИМАНИЕ!'), 0xa8_34_31, 3.268, 1.828, 0.172, 0.304, 0.049);
    panel(letters('Осторожно'), dark, 3.268, 1.762, 0.172, 0.248, 0.043);
    panel(letters('СОБАКА'), dark, 3.268, 1.703, 0.172, 0.216, 0.048);
    level();
};

const buildBlueGate = builder => {
    const {box, metal, rod, level} = builder;
    const sky = 0x78_95_b1;

    for (const x of [-0.198, 1.881]) {
        box(metal, sky, x, 1.038, 0.151, 2.068, 2.267, 0.074);
        box(metal, rust, x, 1.032, 0.198, 2.068, 0.038, 0.038);
        box(metal, rust, x - 1.031, 1.079, 0.194, 0.042, 2.198, 0.044);
    }

    const door = -2.395;
    box(metal, sky, door, 0.853, 0.161, 1.511, 1.93, 0.067);
    level(169);

    for (let i = -5; i <= 5; i++) {
        const x = i * 0.134;
        const h = Math.sqrt(0.506 - x * x);

        box(metal, rust, door + x, 1.692 + h * 0.5, 0.207, 0.034, h + 0.042, 0.044);
    }

    for (let i = 0; i < 12; i++) {
        const end = j => [
            door + 0.718 * Math.cos((j * Math.PI) / 12),
            1.69 + 0.718 * Math.sin((j * Math.PI) / 12),
            0.226,
        ];

        rod(metal, rust, end(i), end(i + 1), 0.074);
    }

    box(metal, dark, door + 0.385, 1.166, 0.206, 0.102, 0.188, 0.112);
    level();
};

export const buildShkolnyGates = builder => {
    const {pose, box, ground, metal, matte} = builder;
    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    for (const [tint, high, points, finish] of shkolnyFences) {
        if (finish === 'timber') {
            buildTimberFence(builder, points, high);
        } else {
            buildConstructionFence(builder, points, {tint, high, open: finish === 'mesh'});
        }
    }

    for (const [x, z, a, high, isBrick, hasLight] of gatePiers) {
        place(x, z, a, () => buildPost(builder, high, isBrick, hasLight));
    }

    place(-2.362, 55.64, -1.68, () => buildSevenGate(builder));
    place(-1.967, 59.287, -1.68, () => buildMetalGate(builder, 3.214, 1.866, zinc, rust));
    place(-5.677, 44.663, -1.581, () => buildMetalGate(builder, 3.694, 2.143, 0x21_60_4c, zinc));
    place(-6.631, 5.941, -1.523, () => buildMetalGate(builder, 3.748, 1.945, zinc, 0x62_5e_55));
    place(7.482, 46.91, 1.492, () => buildEightGate(builder));
    place(...blueGate, () => buildBlueGate(builder));

    place(6.638, -24.39, 1.609, () => {
        buildMetalGate(builder, 1.167, 1.996, brown, dark, true);
        buildPlate(builder, '12А', -1.576, 1.72, '1-й Гражданский пер.', 0.811, 0.217);
        box(metal, 0x91_44_31, 0.827, 1.476, 0.328, 0.322, 0.403, 0.158);
        box(matte, dark, 0.827, 1.599, 0.417, 0.243, 0.022, 0.022);
        box(metal, 0x67_45_2e, 0.827, 1.097, 0.289, 0.113, 0.174, 0.064);
    });
};
