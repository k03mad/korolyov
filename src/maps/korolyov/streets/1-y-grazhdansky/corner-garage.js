import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {buildGardenWalls} from './garden-houses.js';
import {garageStair} from './shkolny-plan.js';

const iron = 0x43_40_3b;
const white = 0xee_ee_ea;
const zinc = 0x75_76_75;
const timber = 0x79_5b_43;

// на обеих сторонах перекрёстка в дверь наверху ведёт открытая лестница
export const buildSteelStair = (builder, span, depth, h, tint, screen = false) => {
    const {box, metal, matte, level, rod} = builder;

    const left = -span * 0.5,
        right = span * 0.5;

    const start = left + 1.285,
        width = right - start;

    const landing = left + 0.643;
    const face = depth * 0.5;
    const frame = screen ? tint : iron;
    box(metal, frame, landing, h - 0.092, 0, 1.298, 0.162, depth);
    box(matte, iron, landing, h + 1.084, -face, 0.994, 2.218, 0.116);
    box(metal, tint, landing, h + 1.065, -face + 0.053, 0.911, 2.083, 0.091);
    box(metal, zinc, landing - 0.329, h + 1.032, -face + 0.135, 0.064, 0.125, 0.095);

    for (const z of [-face + 0.093, face - 0.084]) {
        for (const x of [left + 0.048, start]) {
            box(metal, frame, x, h + 0.487, z, 0.072, 1.145, 0.077);
        }

        rod(metal, frame, [left, h - 0.146, z], [start, 0.311, z], 0.086);
        box(metal, frame, start, h * 0.482, z, 0.091, h + 0.275, 0.086);
        rod(metal, frame, [start, h - 0.153, z], [right, -0.073, z], 0.104);
        rod(metal, frame, [start, h + 1.032, z], [right, 1.093, z], 0.063);
        box(metal, frame, right, 0.442, z, 0.061, 1.282, 0.065);
    }

    const n = Math.ceil(h / 0.209);
    level(206);

    for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;

        box(
            metal,
            zinc,
            start + width * t,
            (1 - t) * h,
            0,
            width / n + 0.027,
            0.067,
            depth - 0.072,
        );

        if (i % 3 === 1) {
            for (const z of [-face + 0.093, face - 0.084]) {
                box(metal, frame, start + width * t, (1 - t) * h + 0.443, z, 0.046, 1.247, 0.061);
            }
        }
    }

    for (const y of [0.5, 1.036]) {
        box(metal, frame, landing, h + y, face - 0.085, 1.331, 0.054, 0.064);
        box(metal, frame, left + 0.048, h + y, 0, 0.056, 0.055, depth);
    }

    if (screen) {
        box(builder.glass, 0xa4_6e_46, landing, h + 0.503, face - 0.105, 1.206, 0.905, 0.054);
        box(builder.glass, 0xa9_70_51, left + 0.041, h + 0.502, 0, 0.05, 0.897, depth - 0.16);
        box(metal, frame, landing, h + 0.495, face - 0.063, 0.047, 0.96, 0.043);
    }

    level();
};

const buildWeatheredEnd = builder => {
    const {box, pose, matte, panel, letters, level, skin} = builder;

    buildElevation(builder, {
        w: 8.065,
        h: 4.229,
        base: 0.262,
        width: 0,
        color: 0xdf_b3_95,
        tile: wallFinish.weathered,
    });

    box(matte, 0x77_64_52, 0, 0.101, 0.027, 8.084, 0.461, 0.068);
    level(168);

    pose(2.439, 0, 0.076, 0, () => {
        skin(matte, 0x97_8e_7e, [
            [
                [-0.684, 1.384, 0],
                [0.385, 1.384, 0],
            ],
            [
                [-1.153, 2.154, 0],
                [0.277, 2.154, 0],
            ],
            [
                [-1.651, 3.551, 0],
                [0.673, 3.551, 0],
            ],
            [
                [-1.501, 4.441, 0],
                [1.353, 4.441, 0],
            ],
        ]);
    });

    for (const [label, x, y, w] of [
        ['СТАВИТЬ!', -0.224, 0.756, 2.146],
        ['DANGER', 2.352, 0.78, 2.394],
        ['ЛУЧ КГБ', 2.789, 0.483, 1.416],
    ]) {
        panel(letters(label), 0x55_4f_49, x, y, 0.113, w, 0.237);
    }

    for (let i = 0; i < 5; i++) {
        box(
            matte,
            0x50_4f_52,
            -2.482 + 0.088 * Math.sin(i),
            1.221 + 0.058 * i,
            0.098,
            1.178 + 0.167 * Math.sin(i * 3),
            0.084,
            0.027,
            0,
            0,
            0.043 * Math.sin(i),
        );
    }

    builder.rod(matte, 0x6a_53_41, [0.917, -0.251, 0.585], [2.41, 4.499, 0.081], 0.114);
    level();
};

const buildNumberSix = builder => {
    const {box, metal, panel, letters} = builder;
    const blue = 0x36_55_7d;
    box(metal, blue, 0, 0, 0, 0.923, 0.246, 0.042);
    box(metal, white, -0.074, 0, 0.02, 0.755, 0.219, 0.026);
    panel(letters('переулок'), blue, -0.064, 0.052, 0.04, 0.271, 0.067);
    panel(letters('1-й ГРАЖДАНСКИЙ'), blue, -0.071, -0.034, 0.041, 0.684, 0.088);
    panel(letters('6'), white, 0.388, 0, 0.042, 0.266, 0.179);
};

const buildLogPatch = builder => {
    const {box, matte, level} = builder;
    box(matte, 0x6d_5e_4d, 0, 3.208, 0.062, 3.579, 2.479, 0.11);
    level(168);

    for (let j = 0; j < 10; j++) {
        const tone = [0x90_7b_62, 0x82_72_5f, 0x92_81_6d, 0x8c_78_5f][j % 4];
        const w = 3.651 + 0.074 * Math.sin(j * 2.761);
        box(matte, tone, 0, 2.151 + j * 0.222, 0.142, w, 0.204, 0.149, 0, 0, 0.012 * Math.cos(j));

        box(
            matte,
            0x73_63_51,
            w * 0.5,
            2.151 + j * 0.222,
            0.14,
            0.133,
            0.178,
            j % 2 ? 0.276 : 0.203,
        );
    }

    for (let i = 0; i < 12; i++) {
        const h = 1.128 + 0.462 * Math.cos(i * 0.431) + 0.123 * Math.sin(i * 2.41);

        box(
            matte,
            0x92_82_5c,
            (i - 5.5) * 0.303,
            4.394 - 0.5 * h,
            0.249,
            0.314,
            h,
            0.067,
            0,
            0,
            0.056 * Math.cos(i * 0.567),
        );
    }

    level();
};

export const buildCornerGarage = builder => {
    const {box, matte, metal, pose, level} = builder;

    // глухой торец вдоль грунтовки, оштукатуренный сруб и площадка на косоурах
    pose(9.683, 0, 9.707, 0, () => {
        buildGardenWalls(builder, 8.065, 11.685, 4.469, 0xe5_c8_98, wallFinish.weathered);
        buildGabledRoof(builder, 8.476, 12.049, 4.367, 5.156, 0x81_63_52, 0x72_57_43);
        pose(0, 0, -5.854, Math.PI, () => buildWeatheredEnd(builder));
    });

    pose(5.65, 0, 3.868, Math.PI * 0.5, () => {
        pose(0.812, 2.362, 0.107, 0, () => buildNumberSix(builder));
        pose(9.851, 0, 0.041, 0, () => buildLogPatch(builder));
        box(matte, 0x7d_6a_53, 5.824, 4.357, 0.153, 11.941, 0.108, 0.216);
        box(matte, 0x87_78_64, 11.624, 2.174, 0.099, 0.156, 4.438, 0.176);
        box(metal, iron, 9.702, 0.793, 0.078, 3.916, 0.103, 0.057);
    });

    const [x, z, width, span, h] = garageStair;
    pose(x, 0, z, Math.PI * 0.5, () => buildSteelStair(builder, span, width, h, 0x52_4c_48));

    pose(13.052, 0, 20.528, 0, () => {
        buildGardenWalls(builder, 14.803, 9.985, 4.367, 0xe7_da_bc, wallFinish.silicate);

        gabled(
            builder,
            0,
            4.339,
            4.993,
            14.803,
            9.985,
            1.241,
            0xd4_c1_9e,
            0x89_79_69,
            0x74_63_52,
            0.297,
        );

        pose(0, 0, 4.999, 0, () => {
            buildCountryWindow(builder, -1.69, 3.267, 0.034, 2.376, 1.461, white, 3);
            box(metal, 0x68_4d_45, -1.693, 4.142, 0.184, 3.056, 0.092, 0.221);
            box(metal, 0x68_4d_45, 2.748, 1.126, 0.074, 1.171, 2.361, 0.094);
        });
    });

    // неровный пояс бетонных блоков под светлой кладкой
    pose(5.65, 0, 15.545, Math.PI * 0.5, () => {
        box(builder.concrete, 0xa8_9b_87, 4.982, 0.873, 0.057, 9.984, 2.119, 0.092);
        box(matte, 0xb2_76_59, 4.976, 1.964, 0.074, 9.966, 0.134, 0.122);
        box(metal, 0x5c_43_3d, 1.469, 0.985, 0.124, 1.11, 2.03, 0.095);
        box(metal, iron, 1.836, 1.093, 0.218, 0.088, 0.197, 0.091);
        const center = 6.466;
        box(matte, 0x50_3b_33, center, 3.797, 0.086, 5.962, 0.224, 0.183);
        box(metal, iron, center, 1.823, 0.165, 4.977, 3.81, 0.153);
        box(matte, 0x6c_55_49, center, 1.796, 0.251, 4.46, 3.668, 0.147);
        level(172);

        for (let i = 0; i < 9; i++) {
            const y = 0.174 + i * 0.401;
            box(metal, 0x68_52_44, center, y, 0.345, 4.392, 0.38, 0.068);
        }

        for (const postX of [4.081, 8.879]) {
            box(metal, timber, postX, 1.856, 0.344, 0.133, 3.763, 0.137);
        }

        for (let i = 0; i < 6; i++) {
            box(metal, 0x89_77_60, 9.156 + i * 0.161, 1.051, 0.174, 0.102, 2.145, 0.075);
        }

        level();
    });
};
