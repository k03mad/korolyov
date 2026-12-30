import {
    addAddressPlate,
    buildCondenser,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../../city/shops/interior-glass.js';
import {handDisplay} from '../../../../../city/shops/window-displays.js';
import {buildMarriageRegistryOffice} from '../registry-office.js';

const {PI} = Math;
const wine = 0x76_29_39;
const brass = 0xc6_b2_8a;
const grey = 0xb9_bd_bd;
const light = 0xe6_e5_df;
const red = 0x9f_41_4d;
const metallic = 0x5b_57_51;
const sand = 0xec_d2_a8;
const graphite = 0x45_49_47;

const signs = [
    ['ПОДАРКИ', 'edece7', '942c37', '', '900 103px Georgia'],
    ['Городская База Цветов', 'd0d0d5', 'f8f6ea', '', 'bold 74px Arial'],
    ['МОБИЛКА', 'eeeded', '253665', 'ремонт телефонов'],
    ['ПОСУДА', 'ececeb', '4a585b', '', '700 84px Georgia'],
    ['ЧАСЫ', 'efeeee', '96423a'],
    ['СУМКИ', 'eeece7', '824837'],
    ['Оптика', 'eceae6', '187048', ''],
    ['ТЕКСТИЛЬ', 'edebe7', 'b64934', 'УЮТ ВАШЕГО ДОМА'],
    ['Кофе • Чай', 'ecebe7', '6b3f2a', '', 'italic bold 82px Georgia'],
    ['Аксессуары', '29272a', 'efe6da', ''],
    ['Подарки', 'f0eee7', 'c1a060', 'ювелирный салон', 'italic bold 93px Georgia'],
    ['VIS-À-VIS', '2e292c', 'f8eee3', 'одежда и аксессуары', 'italic bold 82px Georgia'],
    ['ПАРФЮМЕРИЯ', 'dbd9cd', '703f41', ''],
    ['MILAVITSA', '90222c', 'fcf5e5', '', 'bold 89px Georgia'],
    ['Билайн', 'edece8', '292722', 'офис продаж и обслуживания'],
    ['Комус', 'e3e1dc', 'bd1d25', 'товары для офиса и школы', '900 92px Arial'],
    ['Coral   Турагентство', '19588a', 'edecec', '', 'bold 68px Arial'],
    ['ФЕРМЕР', '922f29', 'ffcf35'],
    ['КУЛИНАРИЯ', '292525', 'ffcb2e'],
    ['Подарки', '813c3d', 'fff0c1', '', 'italic bold 87px Georgia'],
    ['ЛОМБАРД', '594035', 'ffdc2f', '', 'bold 112px Arial'],
    ['ПОДМОСКОВНЫЙ', '427351', 'eee8d8', 'ломбард', 'bold 83px Arial'],
];

const service = (builder, x, u, seed) => {
    const {box, metal, matte} = builder;
    const w = u - x;

    builder.pose((u + x) * 0.5, 0, 1.685, 0, () => {
        const n = Math.max(2, Math.round(w / 5.84)),
            step = w / n;

        buildElevation(builder, {
            w,
            n,
            base: -0.792,
            z: 0.082,
            h: 6.217,
            tile: wallFinish.whiteBrick,
            color: 0xe1_b8_8f,
            width: 0,
        });

        box(matte, 0x73_70_6a, 0, 0.146, 0.119, w, 0.885, 0.129);
        box(metal, 0x50_3f_3b, 0, 5.51, 0.02, w + 0.106, 0.209, 0.346);

        for (let i = 0; i < n; i++) {
            const a = step * (i + 0.5 - 0.5 * n),
                k = i + seed;

            if (k % 3 === 0) {
                box(matte, 0x43_3d_33, a, 1.342, 0.169, 2.411, 2.918, 0.159);

                for (let j = 0; j < 2; j++) {
                    box(
                        metal,
                        k % 2 ? 0x6a_6d_68 : 0x70_53_49,
                        a + 0.547 * (j * 2 - 1),
                        1.324,
                        0.232,
                        1.053,
                        2.547,
                        0.123,
                    );
                }

                box(matte, 0x6b_66_60, a, -0.013, 0.594, 3.376, 0.393, 1.541);
                box(metal, 0x8c_82_78, a, 2.904, 0.719, 3.391, 0.158, 1.349, 0, 0.121);

                box(
                    builder.lamp,
                    builder.light(0xff_e6_bc),
                    a + 0.783,
                    2.716,
                    0.327,
                    0.696,
                    0.119,
                    0.084,
                );
            } else {
                const y = k % 2 ? 2.798 : 3.164;
                box(matte, 0x4c_49_46, a, y, 0.131, 3.052, 1.252, 0.176);

                buildShopInterior(
                    builder,
                    k % 2 ? 29 : 27,
                    a,
                    y,
                    0.233,
                    2.889,
                    1.089,
                    0,
                    0,
                    1.748,
                    0x93_8f_86,
                );

                for (let j = -1; j < 2; j++) {
                    box(metal, 0x74_6e_64, a + j * 0.704, y, 0.275, 0.064, 1.179, 0.092);
                }

                if (k % 4 === 1) {
                    buildCondenser(builder, a + 1.79, 4.114, 0.176);
                }
            }

            if (i % 2 === 0) {
                builder.drum(
                    metal,
                    0x81_7e_73,
                    a - step * 0.44,
                    2.693,
                    0.211,
                    0.106,
                    5.618,
                    0.123,
                    7,
                );
            }
        }
    });
};

const roof = (builder, x, u) => {
    const {box, matte, metal} = builder;
    const width = u - x;
    const mid = (x + u) * 0.5;
    const material = builder.gravel;
    const inset = u > 119 ? 1.894 : 0;
    box(matte, 0x5f_56_4c, mid - inset * 0.5, 2.311, -5.27, width - inset, 5.979, 13.933);

    if (inset) {
        box(matte, 0x5f_56_4c, u - inset * 0.5, 2.311, -4.302, inset, 5.979, 12.001);
    }

    box(material, 0x7d_77_73, mid, 5.343, -5.263, width, 0.239, 14.116);

    for (const s of [-1, 1]) {
        box(metal, metallic, mid + width * 0.5 * s, 5.449, -5.29, 0.214, 0.169, 14.26);
    }

    for (let i = 0; i < Math.floor(width / 12.373); i++) {
        const a = x + 5.681 + 12.373 * i;
        box(metal, 0x8a_88_86, a, 5.748, -7.649, 1.647, 0.597, 1.15);
        builder.drum(metal, 0x71_6f_6b, a, 6.573, -7.649, 0.381, 1.056, 0.368, 8);
        builder.drum(metal, 0x56_51_4c, a, 6.977, -7.649, 0.467, 0.36, 0.594, 9);
        box(metal, 0x58_53_50, a + 3.717, 5.718, -2.445, 1.478, 0.546, 1.044);
        box(matte, 0x34_37_37, a + 3.741, 5.792, -1.899, 0.887, 0.319, 0.126);
    }

    service(builder, x, u, Math.abs(Math.round(x)) % 5);
};

const wrap = (builder, x, z, w, d, height = 5.455) => {
    const {box, matte, metal} = builder;

    builder.pose(x, 0, z, 0, () => {
        box(matte, 0xc3_a1_7c, 0, (height - 0.75) * 0.5, 0, w, height + 0.75, d);

        for (const s of [-1, 1]) {
            builder.pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
                buildElevation(builder, {
                    w,
                    n: 6,
                    base: -0.814,
                    h: height + 0.814,
                    z: 0.012,
                    tile: wallFinish.tile,
                    color: sand,
                    width: 0,
                });

                box(matte, 0xa9_7b_59, 0, 0.144, 0.048, w, 0.987, 0.09);
            });

            builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: d,
                    n: 4,
                    base: -0.812,
                    h: height + 0.812,
                    z: 0.011,
                    tile: wallFinish.tile,
                    color: sand,
                    width: 0,
                });
            });
        }

        box(metal, 0x6d_61_59, 0, height - 0.032, 0, w + 0.142, 0.153, d + 0.139);
    });
};

const displayLine = (builder, sign, left, right, y, z, paint, sections, curtain = false) => {
    const {box, matte, metal, level} = builder;
    const w = right - left;
    const handle = handDisplay(builder);
    const frame = curtain ? 0x9a_9d_9c : wine;

    builder.pose((left + right) * 0.5, y, z, PI, () => {
        box(matte, paint, 0, 4.967, 0.526, w, 1.779, 1.794);
        box(metal, 0x75_56_55, 0, 5.892, 0.538, w + 0.038, 0.139, 1.867);
        box(metal, grey, 0, 4.05, 0.51, w, 0.113, 1.957);
        box(metal, frame, 0, 0.078, 0.1, w, 1.009, 0.279);
        box(metal, frame, 0, 3.283, 0.122, w, 0.114, 0.216);
        box(matte, 0x4a_4b_4d, 0, 2.071, -0.059, w, 4.231, 0.12);
        box(metal, frame, 0, 0.531, 0.164, w, 0.118, 0.185);

        for (const [i, [start, end, plate, id, door]] of sections.entries()) {
            const a = (right + left - start - end) * 0.5,
                width = end - start;

            sign(plate, a, 5.051, 1.487, width - 0.079, 1.442, 0.052);

            const n = Math.max(2, Math.round(width / (curtain ? 1.574 : 1.757))),
                step = width / n;

            let k;

            if (door === undefined) {
                k = -1;
            } else if (door > 0) {
                k = n - 1;
            } else {
                k = door < 0 ? 0 : Math.floor(n / 2);
            }

            const count = Math.ceil(width / 6.414);

            for (let j = 0; j < count; j++) {
                const d = width / count;

                let curtainColor;

                if (curtain) {
                    curtainColor = i % 2 ? 0xaf_a7_9d : 0xc2_bd_b6;
                } else {
                    curtainColor = 0xd8_d2_ce;
                }

                buildShopInterior(
                    builder,
                    id,
                    a + (j + 0.5 - 0.5 * count) * d,
                    2.038,
                    0.052,
                    d + 0.006,
                    3.942,
                    0,
                    0,
                    curtain ? 1.87 : 1.687,
                    curtainColor,
                );
            }

            for (let j = 0; j <= n; j++) {
                const x = a + (j - n * 0.5) * step;
                box(metal, frame, x, 2.11, 0.132, 0.069, 3.951, 0.177);

                if (j === n) {
                    continue;
                }

                const pane = x + step * 0.5;

                if (k === j) {
                    box(matte, frame, pane, 1.31, 0.221, step, 2.634, 0.074);

                    buildShopInterior(
                        builder,
                        id,
                        pane,
                        1.364,
                        0.277,
                        step - 0.138,
                        2.357,
                        0,
                        0,
                        2.146,
                    );

                    buildRecessedEntry(
                        builder,
                        pane,
                        0.151,
                        0.353,
                        step - 0.14,
                        2.407,
                        frame,
                        step < 1.416 ? 1 : 2,
                    );

                    box(matte, 0x9a_91_88, pane, -0.047, 0.424, step + 0.145, 0.391, 0.821);
                } else if (curtain) {
                    level(196);

                    for (let b = 0; b < 8; b++) {
                        const l = pane + ((b - 3.5) * step) / 8;

                        box(
                            matte,
                            (j + b + i) % 7 === 3 ? 0x81_7f_7c : 0xb7_af_ac,
                            l,
                            1.217,
                            0.11,
                            step * 0.116,
                            1.627,
                            0.026,
                            0.172,
                        );
                    }

                    level();
                }

                if ((i * 3 + j) % 5 === 1 && k !== j) {
                    level(239);
                    box(metal, light, pane, 2.364, 0.211, 0.867, 1.24, 0.053);
                    handle.poster((i + 2 * j) % 8, pane, 2.364, 0.245, 0.804, 1.183);
                    level();
                }

                if ((i + j) % 2 === 0) {
                    box(
                        builder.lamp,
                        builder.light(0xff_ee_d9),
                        pane,
                        3.989,
                        1.006,
                        0.572,
                        0.043,
                        0.144,
                    );
                }
            }
        }
    });
};

const westShops = (builder, sign) => {
    const {box, metal, matte} = builder;
    roof(builder, -39.178, 22.298);

    displayLine(
        builder,
        sign,
        -39.178,
        22.298,
        0.062,
        -12.297,
        0x9b_48_3b,
        [
            [-39.178, -32.412, 2, 29, 1],
            [-32.412, -25.72, 3, 28],
            [-25.72, -19.633, 4, 29],
            [-19.633, -12.783, 5, 15, 0],
            [-12.783, -6.788, 6, 12],
            [-6.788, 1.517, 8, 11, 0],
            [1.517, 9.81, 7, 30],
            [9.81, 16.688, 9, 15, 1],
            [16.688, 22.298, 19, 10],
        ],
        true,
    );

    builder.pose(-8.345, 0, -13.761, PI, () => {
        const width = 10.421;
        box(matte, 0x64_24_33, 0, 6.618, -0.325, width, 0.975, 0.416);
        box(metal, red, 0, 6.618, -0.08, width + 0.021, 1.023, 0.113);
        builder.panel(builder.letters('ПОДАРКИ'), 0xf2_ee_e6, 0, 6.627, 0.023, 9.362, 1.106);

        for (let i = -1; i <= 1; i++) {
            box(metal, graphite, i * 4.098, 6.535, -1.065, 0.149, 0.209, 2.225, 0, -0.339);
        }

        addAddressPlate(builder, 'проспект Королёва', '14с6', -28.629, 3.644, -1.103);
    });

    // the small stand projects into the alley towards the shopping gallery
    wrap(builder, -42.163, -9.748, 5.918, 10.06, 5.919);
    box(matte, 0x9e_43_32, -46.643, 4.783, -9.74, 3.126, 1.412, 9.96);
    box(metal, 0x79_59_4b, -46.643, 5.487, -9.74, 3.209, 0.151, 10.134);
    box(builder.plaster, 0xff_ff_ff, -46.643, 4.081, -9.74, 3.136, 0.16, 9.956);

    for (const z of [-6.19, -9.491, -12.809]) {
        box(builder.lamp, builder.light(0xff_e6_c6), -46.601, 3.989, z, 0.811, 0.054, 0.224);
    }

    builder.pose(-42.167, 0.127, -14.909, PI, () => {
        box(metal, red, 0, 4.426, 0.176, 5.973, 1.654, 0.671);
        sign(1, 0, 4.529, 0.562, 5.813, 1.022);
        buildShopInterior(builder, 8, 0, 1.868, 0.033, 5.781, 3.428, 0, 0, 1.921);

        for (let j = -3; j <= 3; j++) {
            box(metal, light, j * 0.935, 1.926, 0.073, 0.064, 3.549, 0.137);
        }

        buildRecessedEntry(builder, 0.467, 0.167, 0.164, 0.858, 2.454, light, 1);
        box(metal, grey, 0, 2.722, 0.135, 5.827, 0.092, 0.146);
        box(matte, 0x99_97_8c, 0, 0.166, 0.123, 5.824, 0.249, 0.29);

        for (const s of [-1, 1]) {
            const x = s * 2.119;
            builder.level(149);
            builder.drum(matte, graphite, x, 0.289, 0.339, 0.149, 0.482, 0.207, 8);

            for (let j = 0; j < 18; j++) {
                const k = x + 0.149 * Math.cos(j * 2.12);
                const z = 0.403 + 0.143 * Math.sin(j * 2.12);
                const y = 0.813 + 0.107 * Math.cos(j * 4.533);
                builder.rod(matte, 0x21_42_2b, [x, 0.388, 0.312], [k, y, z], 0.021, 0.022);

                builder.orb(
                    matte,
                    [0xd6_3b_62, 0xed_a7_a7, 0xf4_cb_b6][j % 3],
                    k,
                    y,
                    z,
                    0.073,
                    0.084,
                    0.088,
                    6,
                );
            }

            builder.level();
        }
    });

    wrap(builder, -36.694, -14.024, 5.112, 3.484, 7.605);

    builder.pose(-36.694, 0.068, -15.796, PI, () => {
        sign(10, 0, 5.045, 0.109, 4.686, 0.957);
        box(matte, 0xc6_88_53, 0, 1.348, 0.016, 5.103, 2.314, 0.038);
        box(matte, 0x64_4d_42, 0, 0.054, 0.072, 5.157, 0.266, 0.137);
        box(matte, sand, 0, 1.196, 0.061, 5.121, 2.149, 0.051);
        builder.level(159);

        const tag = builder.graphic(
            'old-paint',
            621,
            122,
            ctx => {
                ctx.lineJoin = 'round';
                ctx.lineWidth = 7;
                ctx.strokeStyle = '#352634';
                ctx.beginPath();

                for (let i = 0; i < 19; i++) {
                    ctx.moveTo(15 + 29 * i, 46 + 18 * Math.sin(i));

                    ctx.quadraticCurveTo(
                        67 + 29 * i,
                        137 - 28 * Math.cos(i),
                        18 + 29 * i,
                        15 + 23 * Math.sin(i * 1.138),
                    );
                }

                ctx.stroke();
            },
            true,
        );

        builder.panel(tag, 0x53_46_3f, 0.762, 1.228, 0.097, 2.97, 0.552);
        builder.level();
    });

    builder.pose(-39.239, 0, -1.479, PI * 0.5, () => {
        buildElevation(builder, {
            w: 6.448,
            h: 5.886,
            base: -0.276,
            n: 4,
            z: 0.036,
            tile: wallFinish.whiteBrick,
            color: 0xee_ce_9c,
            width: 0,
        });

        box(matte, 0x7f_6c_60, 0, 0.194, 0.083, 6.489, 0.618, 0.13);
    });
};

const passage = (builder, sign) => {
    const {box, metal, matte} = builder;

    // a 5.94 m clear span is shared by the road and the two masonry jambs
    builder.pose(82.093, -0.306, -12.293, PI, () => {
        box(matte, 0x88_5d_4d, 0, 2.127, 0.059, 4.141, 4.672, 0.274);
        box(metal, 0x20_56_7d, 0, 4.958, 0.583, 4.281, 1.818, 1.687);
        sign(16, 0, 4.976, 1.493, 4.198, 0.993);

        const face = (x, z, a, w, door) => {
            builder.pose(x, 0, z, a, () => {
                buildElevation(builder, {
                    w,
                    n: 2,
                    base: -0.367,
                    h: 4.472,
                    tile: wallFinish.tile,
                    color: 0xdf_c9_b3,
                    width: 0,
                });

                const y = door ? 1.416 : 1.482;
                const height = door ? 2.425 : 2.144;
                box(metal, 0xe6_de_d4, 0, y, 0.069, w - 0.112, height + 0.174, 0.105);
                buildShopInterior(builder, 12, 0, y, 0.125, w - 0.237, height, 0, 0, 1.216);

                if (door) {
                    buildRecessedEntry(builder, 0, 0.196, 0.183, w - 0.259, 2.443, light);
                    sign(20, 0, 3.126, 0.149, w - 0.109, 0.466);
                    box(builder.granite, 0xb7_af_a5, 0, 0.051, 0.391, w + 0.115, 0.281, 0.95);
                } else {
                    sign(21, 0, 1.469, 0.173, w - 0.253, 0.362, 0.032);
                    box(matte, 0x31_6c_4b, 0, 0.873, 0.143, w - 0.241, 0.832, 0.04);
                    box(metal, light, 0, 2.127, 0.158, w - 0.169, 0.063, 0.078);

                    for (let j = 0; j < 3; j++) {
                        box(
                            matte,
                            0xd7_d0_bc,
                            0,
                            1.079 - 0.104 * j,
                            0.168,
                            (w - 0.638) * 0.82,
                            0.044,
                            0.023,
                        );
                    }
                }

                box(matte, 0x6d_62_5a, 0, 0.001, 0.04, w, 0.291, 0.124);
            });
        };

        face(-0.626, 1.041, 0, 2.783, true);
        face(1.397, 0.648, -PI * 0.178, 1.486, false);
        face(2.027, -0.426, -PI * 0.5, 1.407, false);
    });

    builder.pose(77.016, -0.3, -5.358, -0.0125, () => {
        box(matte, 0xc3_b7_a3, 0, 5.104, 0, 6.135, 1.552, 14.033);
        box(metal, 0x77_62_65, 0, 5.292, -7.283, 6.254, 1.408, 1.162);
        box(metal, 0x90_9c_a6, 0, 5.762, 0, 6.251, 0.139, 14.397);

        for (const s of [-1, 1]) {
            const x = 2.979 * s;

            builder.pose(x, 0, 0, s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: 14.028,
                    base: -0.531,
                    h: 4.973,
                    n: 5,
                    z: 0.013,
                    tile: wallFinish.whiteBrick,
                    color: 0xdf_a6_75,
                    width: 0,
                });

                buildElevation(builder, {
                    w: 14.028,
                    base: -0.479,
                    h: 2.536,
                    n: 5,
                    z: 0.036,
                    tile: wallFinish.concrete,
                    color: 0x9c_a5_ae,
                    width: 0,
                });

                box(matte, graphite, -1.682, 1.155, 0.054, 1.628, 2.533, 0.112);
                box(metal, 0x77_6b_64, -1.682, 1.19, 0.137, 1.466, 2.324, 0.104);
                box(metal, 0x99_8e_7e, -1.233, 1.248, 0.197, 0.082, 0.304, 0.085);
                buildCondenser(builder, 3.717, 3.427, 0.024);
            });

            for (const z of [-6.432, 6.441]) {
                box(metal, 0x5d_5c_59, x, 2.178, z, 0.237, 4.582, 0.327);
                box(matte, 0xc7_b6_8e, x, 4.021, z, 0.369, 0.69, 0.512);
            }

            for (let j = 0; j < 4; j++) {
                const z = 4.31 * j - 6.46;
                box(metal, metallic, s * 1.126, 4.299, z, 0.213, 0.069, 1.649);

                box(
                    builder.lamp,
                    builder.light(0xff_ef_d7),
                    s * 1.126,
                    4.246,
                    z,
                    0.176,
                    0.059,
                    1.442,
                );
            }
        }

        builder.pose(0, 0, -7.89, PI, () => {
            box(metal, 0x25_83_68, 0, 5.215, 0, 6.301, 1.439, 0.172);

            for (let j = 0; j < 3; j++) {
                const l = -3.131;
                const u = 3.131;
                const h = 4.539 + j * 0.224;

                builder.skin(matte, [0xa4_dd_d0, 0x5e_bd_89, 0x07_9a_60][j], [
                    [
                        [l, h, 0.112],
                        [0, h - 0.039, 0.112],
                        [u, h + 0.108, 0.112],
                    ],
                    [
                        [l, h + 0.237, 0.112],
                        [0, h + 0.197, 0.112],
                        [u, h + 0.343, 0.112],
                    ],
                ]);
            }
        });
    });
};

const bakery = (builder, sign) => {
    const {box, metal, matte} = builder;

    builder.pose(93.114, -0.34, -12.328, PI, () => {
        const w = 17.838;
        box(matte, 0x82_2e_27, 0, 5.05, 0.435, w, 1.68, 1.139);
        box(metal, 0x86_37_33, 0, 5.886, 0.519, w + 0.074, 0.16, 1.242);

        for (let i = 0; i < 5; i++) {
            box(metal, 0xbb_59_48, 0, 4.239 + i * 0.356, 1.036, w, 0.035, 0.064);
        }

        sign(18, 1.78, 5.079, 1.155, 8.678, 1.261);
        sign(17, -5.536, 5.075, 1.163, 5.459, 1.259);

        buildElevation(builder, {
            w,
            base: -0.624,
            h: 4.913,
            n: 7,
            z: 0.089,
            tile: wallFinish.brick,
            color: 0xe6_bf_a3,
            width: 0,
        });

        box(matte, 0x64_43_37, 0, 0.088, 0.117, w, 0.659, 0.213);

        for (const [x, width, id] of [
            [7.546, 2.179, 4],
            [3.826, 4.142, 4],
            [-1.004, 4.071, 4],
            [-4.987, 3.134, 19],
            [-7.717, 1.518, 19],
        ]) {
            const door = width < 3;
            const y = door ? 1.325 : 1.946;
            const h = door ? 2.447 : 1.542;
            box(matte, 0x49_33_2b, x, y, 0.164, width + 0.237, h + 0.218, 0.152);
            buildShopInterior(builder, id, x, y, 0.264, width, h);

            if (door) {
                buildRecessedEntry(builder, x, y - h * 0.5, 0.414, width, h);
                box(matte, 0xa6_98_8e, x, 0.068, 0.603, width + 0.432, 0.173, 1.19);
            } else {
                box(metal, brass, x, 1.128, 0.301, width + 0.172, 0.141, 0.233);

                for (let i = -1; i <= 1; i++) {
                    box(metal, 0x68_44_33, x + i * width * 0.256, 1.94, 0.274, 0.056, 1.523, 0.084);
                }
            }
        }

        for (const [x, width] of [
            [-5.858, 6.033],
            [1.84, 9.23],
            [7.821, 2.654],
        ]) {
            box(matte, 0x55_2d_23, x, 3.636, 0.974, width, 0.173, 2.147, 0, 0.467);
            box(metal, 0x47_2e_27, x, 3.102, 1.953, width, 0.138, 0.176);

            box(
                builder.lamp,
                builder.light(0xff_c7_7d),
                x,
                3.317,
                1.142,
                width * 0.796,
                0.041,
                0.093,
            );

            builder.level(177);
            const n = Math.floor(width / 0.203);

            for (let i = 0; i < n; i++) {
                const l = x + width * ((i + 0.5) / n - 0.5);

                box(
                    metal,
                    (i + 2) % 5 ? 0x8c_49_40 : 0xb1_64_50,
                    l,
                    3.719,
                    0.979,
                    width / n - 0.007,
                    0.083,
                    2.134,
                    0,
                    0.467,
                );
            }

            builder.level();
        }

        builder.pose(-6.07, 0, 2.113, 0.019, () => {
            builder.orb(matte, 0x73_41_27, 0, 2.933, -0.192, 0.791, 0.576, 0.135);
            builder.panel(builder.letters('ХЛЕБ'), 0xff_cf_70, 0.017, 2.935, -0.041, 1.162, 0.446);
        });
    });
};

// the market presents two shopfronts and a single recessed door on the corner
const market = builder => {
    const {box, metal, matte, lamp, panel, pose, level} = builder;
    const violet = 0x77_5b_99;
    const apricot = 0xe4_77_3c;
    const steel = 0x89_92_9d;

    const sign = builder.graphic(
        'corner-store',
        642,
        152,
        (ctx, w) => {
            ctx.fillStyle = '#fe8a26';
            ctx.beginPath();
            ctx.arc(76, 76, 71, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#91b431';
            ctx.beginPath();
            ctx.moveTo(20, 114);
            ctx.quadraticCurveTo(76, 142, 132, 114);
            ctx.quadraticCurveTo(76, 183, 20, 114);
            ctx.fill();
            ctx.fillStyle = '#fefefe';
            ctx.font = '900 121px Arial';
            ctx.fillText('Д', 37, 107, 79);
            ctx.font = '900 124px Arial';
            ctx.fillText('ДИКСИ', 164, 119, w - 173);
        },
        true,
    );

    const wall = (w, front) => {
        const start = front ? 1 : -1;
        const n = front ? 11 : 8;
        box(matte, 0x43_4a_4d, 0, 1.773, 0, w, 4.676, 0.16);
        box(builder.rubble, 0xc7_99_78, 0, 0.305, 0.132, w, 0.924, 0.157);
        box(metal, 0x56_46_47, 0, 0.821, 0.148, w + 0.082, 0.106, 0.227);
        box(metal, 0x84_82_86, 0, 0.016, 0.176, w + 0.046, 0.16, 0.246);

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < 4; j++) {
                const x = w * ((i + 0.5) / n - 0.5);

                box(
                    metal,
                    (i + 2 * j) % 5 ? 0xa9_b1_ba : 0xae_b0_b6,
                    x,
                    1.354 + j * 0.972,
                    0.116,
                    w / n - 0.018,
                    0.954,
                    0.136,
                );
            }
        }

        const display = (x, width) => {
            box(matte, 0x47_49_50, x, 2.184, 0.193, width + 0.277, 2.529, 0.103);
            buildShopInterior(builder, 16, x, 2.164, 0.266, width, 2.379, 0, 0, 1.46, 0xdc_dd_dd);

            for (const s of [-1, 1]) {
                box(metal, light, x + s * width * 0.5, 2.169, 0.303, 0.065, 2.461, 0.151);
                box(metal, light, x, 2.178 + s * 1.182, 0.297, width + 0.068, 0.083, 0.162);
            }

            const displayCount = Math.max(2, Math.round(width / 1.316));

            for (let i = 1; i < displayCount; i++) {
                box(
                    metal,
                    light,
                    x + width * (i / displayCount - 0.5),
                    2.174,
                    0.292,
                    0.047,
                    2.338,
                    0.098,
                );
            }

            box(metal, light, x, 2.998, 0.311, width, 0.055, 0.111);
            panel(sign, 0xff_ff_ff, x + 0.246, 2.081, 0.323, 1.589, 0.376);
        };

        if (front) {
            display(-4.013, 2.971);
            display(5.815, 2.917);
        } else {
            // utility side towards 50-letiya VLKSM
            for (const x of [3.376, 4.589]) {
                builder.level(347);
                buildCondenser(builder, x, 2.589, 0.173, x < 4 ? -1 : 1, 1.141);
                builder.level();
                box(metal, 0x6e_6e_75, x, 2.128, 0.387, 1.297, 0.143, 0.827);
                box(metal, 0x4e_50_53, x, 1.386, 0.284, 0.62, 0.637, 0.185);
            }

            builder.line(
                metal,
                0x77_77_7c,
                [
                    [2.448, 2.988, 0.211],
                    [2.448, 1.682, 0.211],
                    [4.945, 1.682, 0.211],
                    [4.945, 0.768, 0.211],
                ],
                0.063,
            );
        }

        const length = w + 3.031;
        const u = -start * 1.515;
        box(metal, violet, u, 3.988, 0.639, length, 0.307, 1.391);
        box(metal, apricot, u, 4.937, 0.639, length, 1.768, 1.388);
        box(metal, 0x84_7b_76, u, 5.888, 0.614, length + 0.039, 0.122, 1.491);
        const nt = Math.round(length / 1.53);

        for (let i = 1; i < nt; i++) {
            box(metal, 0xb8_5c_30, u + length * (i / nt - 0.5), 4.932, 1.339, 0.013, 1.775, 0.021);
        }

        const x = -start * (w * 0.5 - 1.024);
        panel(sign, 0xff_fa_f3, x, 4.986, 1.411, 4.94, 1.177);

        if (front) {
            addAddressPlate(builder, 'улица 50-летия ВЛКСМ', '5/16', 6.084, 3.564, 0.411);

            for (let i = 0; i < 5; i++) {
                const wallX = -4.721 + 2.146 * i;
                builder.drum(metal, 0x2d_30_30, wallX, 0.271, 0.723, 0.066, 0.562, 0.07, 8);
                builder.drum(metal, graphite, wallX, 0.033, 0.723, 0.115, 0.086, 0.093, 8);
                builder.orb(metal, 0x28_2e_2e, wallX, 0.592, 0.723, 0.089, 0.093, 0.092, 8);

                if (i === 4) {
                    continue;
                }

                const knots = [];

                for (let j = 0; j <= 8; j++) {
                    knots.push([
                        wallX + (j * 2.146) / 8,
                        0.499 - 0.271 * Math.sin((PI * j) / 8),
                        0.723,
                    ]);
                }

                builder.line(metal, 0x26_29_25, knots, 0.02);
            }
        }
    };

    pose(110.17, -0.374, -12.316, PI, () => wall(16.25, true));
    pose(120.022, -0.374, -4.433, -PI * 0.5, () => wall(12.333, false));

    pose(119.154, -0.389, -11.504, -PI * 0.75, () => {
        box(matte, violet, 0, 2.135, 0, 2.532, 4.438, 0.294);
        box(matte, 0x43_37_45, 0, 1.575, 0.133, 1.927, 2.538, 0.173);
        buildShopInterior(builder, 17, 0, 1.605, 0.244, 1.854, 2.528, 0, 0, 1.637);
        buildRecessedEntry(builder, 0, 0.334, 0.296, 1.867, 2.589, 0x64_64_76);

        for (let i = 0; i < 2; i++) {
            box(
                builder.concrete,
                steel,
                0,
                0.045 + i * 0.149,
                1.049 - i * 0.347,
                2.989,
                0.278,
                1.646 - i * 0.099,
            );
        }

        for (let i = 0; i < 4; i++) {
            box(matte, 0xf1_ed_dd, -0.556 + 0.371 * i, 1.668, 0.341, 0.313, 0.479, 0.054);
        }

        box(metal, 0xb0_a6_9e, 0, 3.109, 0.317, 1.723, 0.129, 0.309);
        box(lamp, 0xff_ec_ba, 0, 3.042, 0.424, 1.615, 0.049, 0.097);
        level(174);

        for (let i = 0; i < 3; i++) {
            box(metal, 0x73_6e_68, 0, 0.352, 0.884 + 0.113 * i, 1.775, 0.017, 0.041);
        }

        level();
    });
};

const eastShops = (builder, sign) => {
    roof(builder, 39.129, 73.989);
    roof(builder, 80.059, 120.029);

    displayLine(builder, sign, 39.129, 73.989, -0.211, -12.29, 0x81_2d_41, [
        [39.129, 46.94, 11, 15, 0],
        [46.94, 53.35, 12, 12, 1],
        [53.35, 60.87, 13, 15, 0],
        [60.87, 67.362, 14, 29, -1],
        [67.362, 73.989, 15, 24, 1],
    ]);

    bakery(builder, sign);
    passage(builder, sign);
    market(builder);
};

export const buildKorolyova14GiftsArcade = builder => {
    buildMarriageRegistryOffice(builder);
    const sign = buildStoreStrips(builder, 'arcade', signs);
    westShops(builder, sign);
    eastShops(builder, sign);
};
