import {
    buildCondenser,
    addAddressPlate,
    addNotices,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLowRiseBalcony,
    buildHippedRoof,
} from '../../../../city/architecture/low-rise-houses.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const shadeTint = 0x5e_4d_44;
const red = 0x87_34_3a;

const ink = 0x38_35_38,
    steel = 0x92_98_97,
    white = 0xe6_e1_d7;

const outlets = [
    ['ДИКСИ', 'ed851e', 'ffffff', '', '900 118px Arial'],
    ['Карандаш', '787371', 'ff9834', '', 'italic 700 103px Georgia'],
    ['КАНЦТОВАРЫ', '737370', 'f9c67f', '', '700 76px Arial'],
    ['ЭЛЬБРУС', '5a5756', 'ddd5b1', '', '700 78px Arial'],
    ['ГОРЗДРАВ', '566d64', 'fffdf3', '', '900 88px Arial'],
    ['ПРОДУКТЫ', 'f69b2e', '8a2618', '', '700 80px Arial'],
];

// the elevated shop floor has its own pitch, unlike the four storeys above
const tereshkova = builder => {
    const sign = buildStoreStrips(builder, 'tereshkova', outlets);
    const {box, metal, matte, level, light, lamp} = builder;

    const stores = [
        [-32.95, -11.943, 16, -14.207, 0, 0xf5_a2_39],
        [-11.943, 2.025, 10, -1.635, 1, 0x77_6b_64],
        [2.025, 11.337, 9, 5.63, 2, 0x75_6e_6b],
        [11.337, 25.486, 14, 18.836, 3, 0x6a_64_64],
        [25.486, 33.781, 12, 30.764, 4, 0x57_70_65],
    ];

    for (const [u, v, id, door, index, tint] of stores) {
        const len = v - u,
            x = (u + v) * 0.5;

        const base = index ? 0.353 : 0.418;

        const count = Math.ceil(len / 6.966),
            dx = len / count;

        let frame;

        if (index === 0) {
            frame = 0x50_41_39;
        } else {
            frame = index === 1 ? 0xdd_cc_66 : 0x80_64_54;
        }

        box(matte, 0x39_36_31, x, 2.012, 0.094, len, 4.264, 0.142);
        box(builder.concrete, 0xa4_99_82, x, base - 0.268, 0.236, len, 0.578, 0.394);

        for (let i = 0; i < count; i++) {
            const left = u + i * dx;

            buildShopInterior(
                builder,
                id,
                left + dx * 0.5,
                (3.229 + base) * 0.5,
                0.319,
                dx + 0.017,
                3.226 - base,
                0,
                0,
                1.966,
                0xd7_e2_ea,
            );

            const n = Math.round(dx / 1.398);

            for (let j = 0; j <= n; j++) {
                const a = left + (j * dx) / n;

                if (Math.abs(door - a) < 0.914) {
                    continue;
                }

                box(metal, frame, a, 1.799, 0.398, j ? 0.066 : 0.135, 2.974, 0.134);
            }
        }

        for (const y of [base + 0.047, 2.619, 3.219]) {
            box(metal, frame, x, y, 0.412, len, 0.062, 0.157);
        }

        box(metal, tint, x, 3.651, 0.612, len - 0.029, 0.981, 0.788);
        box(metal, ink, x, 3.165, 0.705, len, 0.077, 0.701);
        box(metal, steel, x, 4.159, 0.641, len + 0.036, 0.055, 0.864);
        let logo;

        if (index === 0) {
            logo = -14.797;
        } else {
            logo = index === 1 ? -2.349 : door;
        }

        sign(
            index,
            logo,
            3.671,
            1.059,
            index === 0 ? 4.637 : 5.073,
            index === 0 ? 0.783 : 0.674,
            0.071,
        );

        if (!index) {
            sign(5, -23.475, 3.533, 1.028, 4.153, 0.54, 0.035);
        }

        box(matte, 0x3e_35_31, door, 1.568, 0.518, 1.928, 2.813, 0.188);
        buildShopInterior(builder, id, door, 1.626, 0.652, 1.818, 2.651, 0, 0, 1.661, 0xbf_b8_b2);

        buildRecessedEntry(
            builder,
            door,
            0.244,
            0.705,
            1.844,
            2.532,
            index ? 0xd4_c8_89 : 0xbd_41_1a,
        );

        box(builder.granite, steel, door, 0.057, 0.857, 2.601, 0.346, 1.461);
        level(187);

        for (const tereshkovaDx of [-0.395, 0.395]) {
            box(lamp, light(0xff_ef_d7), door + tereshkovaDx, 3.118, 0.885, 0.531, 0.063, 0.149);
        }

        if (index === 1) {
            for (let i = 0; i < 6; i++) {
                box(
                    metal,
                    i % 2 ? 0xa7_3b_2b : 0xef_db_cd,
                    0.961,
                    0.668 + 0.063 * i,
                    0.541,
                    1.715,
                    0.045,
                    0.077,
                );
            }
        }

        for (let i = u + 1.205; i < v - 0.122; i += 1.244) {
            box(metal, shadeTint, i, 3.673, 1.015, 0.009, 0.959, 0.029);
        }

        level();
    }

    addAddressPlate(builder, 'улица Терешковой', '12', -31.761, 5.263, 0.178);

    for (const i of [-32.87, 33.747]) {
        box(metal, ink, i, 3.824, 1.342, 0.094, 0.084, 1.471);
        box(metal, i < 0 ? 0xe8_95_28 : 0x23_81_4b, i, 3.812, 1.789, 0.143, 0.602, 0.634);

        if (i < 0) {
            for (const s of [-1, 1]) {
                builder.pose(i + 0.094 * s, 3.811, 1.785, -s * PI * 0.5, () => {
                    builder.drum(metal, 0xd8_60_19, 0, -0.071, 0.024, 0.191, 0.411, 0.026, 3, 0.52);
                    box(lamp, light(0xff_ef_d7), 0, -0.109, 0.077, 0.263, 0.077, 0.051);
                    box(lamp, light(0xff_ef_d7), 0, 0.017, 0.077, 0.073, 0.245, 0.051);
                });
            }
        }

        if (i > 0) {
            for (const s of [-1, 1]) {
                box(lamp, light(0x83_ff_ad), i + 0.085 * s, 3.825, 1.782, 0.028, 0.536, 0.163);
                box(lamp, light(0x83_ff_ad), i + 0.085 * s, 3.825, 1.782, 0.028, 0.163, 0.549);
            }
        }
    }
};

const door = (builder, x, y, index, panel) => {
    const {box, pose, metal, level} = builder;

    pose(x, y, 0, 0, () => {
        box(builder.matte, ink, 0, 1.198, 0.073, 1.385, 2.434, 0.184);
        box(metal, panel ? 0x92_39_31 : 0x70_26_2d, 0, 1.165, 0.171, 1.228, 2.321, 0.074);
        box(builder.concrete, 0x86_7b_73, 0, 0.023, 0.47, 1.872, 0.201, 0.943);
        box(metal, panel ? 0x7d_8c_83 : 0x5b_64_68, 0, 2.566, 0.682, 2.312, 0.114, 1.571, 0, 0.083);
        box(builder.lamp, builder.light(0xff_d4_84), -0.084, 2.468, 0.389, 0.405, 0.047, 0.157);
        level(149);

        for (const s of [-1, 1]) {
            builder.rod(metal, 0x4d_46_43, [s, 2.528, 1.153], [s, 2.125, 0.094], 0.053);
            box(metal, steel, s, 2.314, 0.084, 0.085, 0.508, 0.074);
        }

        if (panel) {
            for (let i = -9; i <= 9; i++) {
                box(metal, 0x90_9a_8c, i * 0.126, 2.654, 1.478, 0.041, 0.354, 0.053);
            }
        }

        box(metal, steel, 0.439, 1.156, 0.264, 0.04, 0.373, 0.057);
        box(metal, 0x18_2b_48, 0.086, 2.036, 0.218, 0.314, 0.181, 0.036);
        box(metal, 0x30_43_60, -1.62, 1.486, 0.086, 0.809, 0.722, 0.124);
        builder.panel(addNotices(builder, index), 0xff_ff_ff, -1.62, 1.492, 0.162, 0.784, 0.687);
        level();
    });
};

const ladder = (builder, x, base, roof) => {
    const {level, metal, box} = builder;
    level(235);

    for (const s of [-1, 1]) {
        const a = x + s * 0.261;
        box(metal, ink, a, (base + roof) * 0.5 + 0.545, 0.317, 0.029, roof - base + 1.09, 0.043);

        for (let y = base + 0.214; y < roof + 0.191; y += 2.696) {
            box(metal, shadeTint, a, y, 0.131, 0.051, 0.041, 0.352);
        }
    }

    for (let y = base; y < roof + 0.979; y += 0.348) {
        box(metal, ink, x, y, 0.324, 0.526, 0.023, 0.031);
    }

    level();
};

// the stair windows sit half a flight lower than those in the apartments
const landing = (builder, common, x, portal, panel, mall, seed) => {
    const {h, base} = common;
    let sill;

    if (panel) {
        sill = 2.793;
    } else {
        sill = mall ? 3.445 : 3.413;
    }

    const height = panel ? 1.887 : 1.955;
    const bars = !panel && !mall;
    const width = bars ? 1.264 : 1.294;
    const offset = sill - 0.338;
    const head = offset + 4 * h;
    const line = {...common, x, w: portal, seed};
    buildElevation(builder, {...line, width: 0, h: offset - base, rows: 1});

    buildElevation(builder, {
        ...line,
        base: offset,
        rows: 4,
        width,
        height,
        kind: wallStyle.stairwell,
    });

    buildElevation(builder, {...line, width: 0, base: head, h: base + 5 * h - head, rows: 1});
    const {box, metal, matte} = builder;

    if (!panel) {
        for (const dir of [-1, 1]) {
            box(matte, 0xe4_dd_ca, x + 0.924 * dir, 1.582, 0.054, 0.507, 2.411, 0.071);
        }

        box(matte, white, x, 2.726, 0.059, 2.351, 0.395, 0.098);
    }

    builder.level(208);

    for (let j = 0; j < 4; j++) {
        const low = sill + h * j;

        if (bars) {
            for (const s of [-1, 1]) {
                box(
                    metal,
                    shadeTint,
                    x + s * 0.624,
                    low + height * 0.5,
                    0.037,
                    0.083,
                    height + 0.051,
                    0.089,
                );
            }

            for (let i = 0; i < 6; i++) {
                box(metal, 0x52_3c_32, x, low + 0.391 * i, 0.073, 1.282, 0.087, 0.104);
            }
        }

        box(metal, 0x72_78_7a, x, low - 0.014, 0.086, width + 0.189, 0.046, 0.276);
    }

    builder.level();
};

const cellar = (builder, w, base, facade) => {
    const {box, metal} = builder;
    const height = base - 0.054;

    buildElevation(builder, {
        ...facade,
        w,
        z: 0.057,
        base: -0.887,
        h: height + 0.887,
        width: 0,
        rows: 1,
        color: red,
    });

    buildElevation(builder, {
        ...facade,
        w,
        z: 0.062,
        base: height - 0.024,
        h: 0.784,
        width: 0,
        rows: 1,
        color: 0xef_ee_e8,
        tile: wallFinish.whitewash,
    });

    builder.level(168);
    const n = Math.max(2, Math.round(w / 8.71));

    for (let j = 0; j < n; j++) {
        const x = ((j + 0.271) * w) / n - w * 0.5;
        box(metal, 0x44_2d_28, x, 0.472, 0.074, 0.381, 0.237, 0.077);

        for (let i = -1; i <= 1; i++) {
            box(metal, 0x89_3e_3b, x + i * 0.118, 0.472, 0.117, 0.038, 0.227, 0.043);
        }
    }

    builder.level();
};

const gable = (builder, side, d, panel, mall, top, facade) => {
    const {metal, box, level} = builder;

    const {color} = facade,
        store = mall && side < 0;

    const {base} = facade;

    if (store) {
        buildElevation(builder, {...facade, w: 8.893, x: 4.4465 - d * 0.5, n: 2, width: 1.47});
        buildElevation(builder, {...facade, w: d - 8.893, x: 4.4465, width: 0});
    } else {
        buildElevation(builder, {...facade, w: d, n: 2, width: panel ? 1.363 : 1.482});
    }

    buildElevation(builder, {
        w: d,
        base: top - 0.498,
        h: 0.498,
        color,
        tile: facade.tile,
        width: 0,
    });

    if (panel) {
        box(builder.matte, red, 0, base * 0.5 - 0.439, 0.012, d, base + 0.878, 0.107);
    } else {
        cellar(builder, d, base, facade);
    }

    for (const z of [-1, 1]) {
        box(metal, 0x9a_92_7a, z * d * 0.5, (top + base) * 0.5, 0.043, 0.039, top - base, 0.069);
    }

    if (panel) {
        for (let i = 1; i <= 5; i++) {
            box(builder.matte, 0xb5_ab_87, 0, base + i * facade.h, 0.028, d, 0.064, 0.037);
        }

        box(builder.matte, 0xb4_a5_8c, 0, (top + base) * 0.5, 0.034, 0.067, top - base, 0.057);

        if (side < 0) {
            addAddressPlate(builder, 'Пионерская ул.', '29/11', -4.441, 3.697, 0.147);
            buildRainPipe(builder, -5.921, top);
        }
    } else if (store) {
        ladder(builder, -2.337, 4.516, top);
        level(299);
        box(metal, shadeTint, -4.581, 2.511, 0.146, 1.635, 3.996, 0.241);
        box(metal, steel, -4.564, 2.548, 0.287, 1.539, 3.919, 0.108);
        box(metal, 0x59_5b_5e, -1.941, 1.342, 0.069, 1.418, 2.602, 0.134);
        box(metal, steel, -2.163, 2.578, 0.156, 1.896, 0.225, 0.113);
        box(metal, shadeTint, -0.967, 3.739, 0.099, 11.482, 0.059, 0.044);
        box(metal, shadeTint, 2.156, 2.566, 0.109, 0.055, 2.197, 0.043);
        box(metal, 0x61_4f_45, 0.151, 7.248, 0.064, 0.317, 0.328, 0.085);
        level();
        buildCondenser(builder, -0.142, 7.332, 0.117, 1, 1.022);
        buildCondenser(builder, -0.256, 12.437, 0.121);
    } else {
        buildRainPipe(builder, d * 0.5 - 0.352, top, 0.138);
    }
};

const gasMain = (builder, w, k) => {
    const {box, metal, rod} = builder;
    const yellow = 0xe6_a1_2b;
    const h = 3.128;
    rod(metal, yellow, [-w * 0.5, h, 0.224], [w * 0.5, h, 0.224], 0.102, 0.102, 8);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * k + 3.702;

        const branch = [
            [x - 0.2, h, 0.196],
            [x - 0.2, 0.674, 0.196],
            [x - 0.108, 0.582, 0.196],
            [x + 0.173, 0.582, 0.196],
            [x + 0.276, 0.71, 0.196],
            [x + 0.276, h - 0.302, 0.196],
            [x + 0.425, h - 0.153, 0.196],
            [x + 1.054, h - 0.153, 0.196],
        ];

        builder.line(metal, yellow, branch, 0.044, 0.048);
        box(metal, 0x32_53_79, x - 0.2, 1.51, 0.196, 0.083, 0.061, 0.084);
        box(metal, 0xf2_bc_4d, x + 1.17, h - 0.153, 0.179, 0.256, 0.281, 0.169);

        for (let j = 0; j < 4; j++) {
            box(metal, shadeTint, x - 8.611 + (j * k) / 4, h, 0.152, 0.076, 0.137, 0.182);
        }
    }
};

// pairs of open and enclosed balconies face the avenue, the staircase landings face the court
export const buildOldQuarterApartments = (builder, building) => {
    const panel = building.id === 1719;
    const mall = building.id === 1723;
    const park = building.id === 2389;
    const {w, l: d} = building;
    const n = 4;
    const k = w / n;
    const h = mall ? 2.798 : 2.808;
    let base;

    if (mall) {
        base = 1.352;
    } else {
        base = panel ? 0.737 : 0.893;
    }

    const row = base + 5 * h,
        top = row + 0.498;

    const {box, pose, metal, matte} = builder;
    let color;

    if (mall) {
        color = 0xe1_d6_c6;
    } else if (panel) {
        color = 0xd4_be_78;
    } else {
        color = park ? 0xdd_be_9c : 0xc6_b6_9e;
    }

    const tile = panel ? wallFinish.painted : wallFinish.silicate;

    const common = {
        base,
        h,
        rows: 5,
        color,
        tile,
        seed: building.seed,
        kind: panel ? wallStyle.panel : wallStyle.flat,
    };

    buildHippedRoof(builder, w, d, top, {
        hip: 3.941,
        lift: panel ? 0.431 : 0.297,
        flues: 4,
        guards: false,
        tint: 0x5d_61_5b,
    });

    for (const s of [-1, 1]) {
        pose(w * s * 0.5, 0, 0, -s * PI * 0.5, () =>
            gable(builder, s, d, panel, mall, top, common),
        );
    }

    for (const s of [-1, 1]) {
        const rear = s < 0;
        const facing = mall && !rear;

        pose(0, 0, s * d * 0.5, rear ? PI : 0, () => {
            if (panel || facing) {
                box(matte, 0x75_38_33, 0, (base - 0.837) * 0.5, -0.043, w, base + 0.837, 0.17);
            } else {
                cellar(builder, w, base, common);
            }

            let upper;

            if (park && rear) {
                upper = {...common, color: 0xe9_db_c0, tile: wallFinish.whiteBrick};
            } else {
                upper = facing
                    ? {...common, color: 0xff_f8_ea, tile: wallFinish.whiteBrick}
                    : common;
            }

            if (panel) {
                box(matte, 0xe0_c8_95, 0, base - 0.032, 0.058, w, 0.079, 0.084);
            }

            buildElevation(builder, {
                w,
                base: row,
                h: 0.498,
                tile: upper.tile,
                width: 0,
                color: upper.color,
            });

            for (let j = 0; j < n; j++) {
                const mid = (j + 0.5 - n * 0.5) * k,
                    seed = building.seed * 13 + 0.492 * j;

                const pane = (center, width, height = 1.504) => {
                    if (panel) {
                        buildElevation(builder, {
                            x: mid + center,
                            w: k / 6,
                            base,
                            h,
                            width,
                            height,
                            color: 0xe9_db_b9,
                            seed,
                            tile,
                            kind: wallStyle.panel,
                        });
                    }
                };

                if (rear) {
                    const portal = 2.431,
                        side = (k - portal) * 0.5;

                    landing(builder, upper, mid, portal, panel, mall, seed);

                    for (const direction of [-1, 1]) {
                        const u = mid + direction * (side + portal) * 0.5;
                        const start = panel ? 1 : 0;

                        for (let i = 0; i < 3; i++) {
                            const x = u + (direction * side * (i - 1)) / 3;
                            let windowWidth;

                            if (i === 1) {
                                windowWidth = 1.991;
                            } else {
                                windowWidth = i === 2 ? 1.291 : 1.328;
                            }

                            buildElevation(builder, {
                                ...upper,
                                x,
                                w: side / 3,
                                width: windowWidth,
                                seed: seed + i * 0.353 + direction * 0.653,
                                base: base + start * h,
                                rows: 5 - start,
                            });

                            if (park) {
                                box(
                                    matte,
                                    0xf2_e5_d7,
                                    x,
                                    base + 2.344,
                                    0.097,
                                    windowWidth + 0.242,
                                    0.133,
                                    0.237,
                                );

                                if (i !== 0) {
                                    box(
                                        metal,
                                        0x76_77_73,
                                        x,
                                        base + 3.453,
                                        0.141,
                                        windowWidth + 0.126,
                                        0.062,
                                        0.214,
                                    );
                                }
                            }

                            if (panel) {
                                buildElevation(builder, {
                                    ...common,
                                    x,
                                    w: side / 3,
                                    rows: 1,
                                    width: windowWidth,
                                    color: 0xe5_d6_b7,
                                    seed: seed + i * 0.653,
                                });

                                if (i !== 1) {
                                    continue;
                                }

                                for (let l = 1; l < 5; l++) {
                                    const kind = [
                                        [3, 3, 0, 1],
                                        [0, 3, 0, 0],
                                        [3, 3, 0, 1],
                                        [0, 2, 0, 3],
                                    ][(j + (direction > 0 ? 1 : 0)) % 4][l - 1];

                                    pose(x, base + l * h, 0, 0, () =>
                                        buildLowRiseBalcony(
                                            builder,
                                            2.822,
                                            h,
                                            kind,
                                            0.312 + 0.51 * Math.abs(Math.sin(seed * l)),
                                            false,
                                        ),
                                    );
                                }
                            }
                        }
                    }

                    door(builder, mid, builder.ground(-mid, -d * 0.5 - 0.784) + 0.083, j, panel);

                    if (!j) {
                        addAddressPlate(
                            builder,
                            building.street,
                            building.number,
                            mid + 4.153,
                            3.291,
                            0.167,
                        );
                    }

                    if (!panel && j % 2) {
                        buildCondenser(builder, mid + 5.183, base + h * 4 + 0.411, 0.178, -1);
                    }

                    if (park) {
                        box(
                            metal,
                            0x95_3c_37,
                            mid + k * 0.5 - 0.061,
                            top * 0.5,
                            0.144,
                            0.151,
                            top,
                            0.155,
                        );
                    } else {
                        buildRainPipe(builder, mid + k * 0.5 - 0.274, top, 0.157);
                    }
                } else {
                    const start = facing || panel ? 1 : 0;

                    // two pairs flanking a broader central window and its counterpart
                    for (const dir of [-1, 1]) {
                        const outer = mid + dir * (k * 0.5 - 2.924);

                        for (let i = 0; i < 3; i++) {
                            const x = mid + (dir * k * (i + 0.5)) / 6;
                            let ww;

                            if (i === 0) {
                                ww = 1.621;
                            } else {
                                ww = i === 1 ? 1.483 : 1.351;
                            }

                            buildElevation(builder, {
                                ...upper,
                                base: base + start * h,
                                rows: 5 - start,
                                x,
                                w: k / 6,
                                seed: seed + i * 0.371 + dir * 0.331,
                                width: ww,
                            });

                            if (panel) {
                                pane(x - mid, ww);
                            }
                        }

                        const x = panel ? mid + dir * k * 0.255 : outer;

                        for (let l = 1; l < 5; l++) {
                            const t = Math.abs(Math.sin(j * 51.379 + dir * 11.267 + l * 2.319));

                            let kind;

                            if (park) {
                                if (t < 0.134) {
                                    kind = 3;
                                } else {
                                    kind = t < 0.465 ? 0 : 2;
                                }
                            } else if (facing && l === 1 && j === 0 && dir < 0) {
                                kind = 2;
                            } else if (facing) {
                                if (t < 0.318) {
                                    kind = 3;
                                } else {
                                    kind = t < 0.813 ? 0 : 2;
                                }
                            } else if (t < 0.319) {
                                kind = 3;
                            } else if (t < 0.686) {
                                kind = 0;
                            } else {
                                kind = t < 0.894 ? 1 : 2;
                            }

                            pose(x, base + l * h, 0, 0, () =>
                                buildLowRiseBalcony(builder, 2.743, h, kind, t, panel || park),
                            );
                        }
                    }

                    if (j % 2 === 0) {
                        buildCondenser(builder, mid - 2.332, base + 2 * h + 0.327, 0.089);
                    }

                    if (!facing && j) {
                        buildRainPipe(builder, mid - k * 0.5, top, 0.129);
                    }
                }

                if (panel) {
                    for (let l = 0; l < 3; l++) {
                        box(
                            matte,
                            0xa9_9e_7e,
                            mid - k * 0.5 + (l * k) / 3,
                            (row + base) * 0.5,
                            0.015,
                            0.044,
                            row - base,
                            0.047,
                        );
                    }
                }
            }

            if (panel) {
                for (let j = 1; j <= 5; j++) {
                    box(matte, 0xb6_a5_80, 0, base + h * j, 0.024, w, 0.073, 0.042);
                }
            }

            if (facing) {
                tereshkova(builder);
            } else if (!rear) {
                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    -w * 0.5 + 3.46,
                    3.026,
                    0.156,
                );
            } else if (park) {
                gasMain(builder, w, k);
            } else {
                box(metal, shadeTint, 0, 3.383, 0.127, w, 0.031, 0.051);

                for (let i = 0; i < 13; i++) {
                    box(metal, 0x80_6c_59, ((i - 6) * w) / 13, 3.362, 0.094, 0.038, 0.153, 0.144);
                }
            }

            box(metal, 0x69_61_59, 0, top + 0.011, 0.396, w + 0.988, 0.132, 0.289);
        });
    }
};
