import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildCladdingSheets,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {bolshevoSquareMasts} from './station-square-plan.js';

const iron = 0x34_3b_3c;
const grey = 0x7e_81_80;
const milk = 0xe6_e1_d7;
const white = 0xf5_f2_e7;
const tin = 0xb3_b6_b3;
const chestnut = 0x59_33_29;
const grape = 0x4c_3a_39;
const green = 0x18_57_45;
const ochre = 0xb8_76_34;
const brick = 0xb6_58_35;
const pink = 0xd0_29_56;
const red = 0xcd_25_31;
const lemon = 0xff_ce_39;
const {PI} = Math;

const names = [
    ['аптека ФАРМАТ', '362b31', '66f24c', '', 'bold 96px Arial'],
    ['КУРИЦА ГРИЛЬ', '4e3025', '8eda57'],
    ['РЕМОНТ', '372525', 'fce5b2', 'ТЕЛЕФОНОВ'],
    ['СМЕШНЫЕ ЦЕНЫ', '5d3527', 'f9c232'],
    ['Пекарня', '38282a', 'fff4dd', '', 'bold italic 95px Georgia'],
    ['НАПИТКИ', '533027', 'f9bbab'],
    ['ПИОН', '374624', 'fbf1db', 'ЦВЕТОЧНАЯ ЛАВКА'],
    ['BetBoom', '18213f', 'ffdb3a'],
    ['ВИКТОРИЯ', '6e361e', 'ffed4e'],
    ['КОМОК', '282a2d', 'efefef'],
    ['СКУПКА', '282a2d', 'efefef', 'ПРОДАЖА'],
    ['ЛОМБАРД · ЮВЕЛИР', '242429', 'ffffff'],
    ['БЕЛОРУССКИЕ', 'ebe8dd', '19713a', 'ПРОДУКТЫ'],
    ['●  МТС', 'ce1721', 'ffffff'],
    ['ПИВО   ♦   ЗДЕСЬ', '482719', 'ffcc45'],
    ['ЦВЕТЫ', '433134', 'ff695e'],
    ['Пятёрочка', 'b81819', 'fff3f1'],
    'bristol',
    ['АПТЕЧНЫЙ ПУНКТ', 'd1ccc1', '217345'],
    ['АПТЕКА', '187541', 'ffffff'],
    ['ПРОДУКТЫ', 'b4211e', 'faf4de'],
];

const serviceWall = (builder, w, base, shade = chestnut) => {
    const {box, metal} = builder;

    if (w > 6.382) {
        for (let i = 0; i < Math.floor(w / 6); i++) {
            const x = -w * 0.5 + 3.455 + i * 6;
            buildShutter(builder, x, 0.131, 1.382, base + 0.161, 2.411, shade);
            box(metal, shade, x, base + 2.759, 0.661, 2.189, 0.085, 1.156, 0, 0.181);
            buildCondenser(builder, x - 1.534, base + 2.354, 0.166);
        }
    }

    if (w > 3.562) {
        buildRainPipe(builder, w * 0.5 - 0.186, 3.456, 0.194, base + 0.143);
    }
};

const pharmacy = (builder, x, z, y, k) => {
    for (const [w, h] of [
        [0.301, 0.952],
        [0.931, 0.307],
    ]) {
        builder.box(builder.metal, green, x, y, z, w + 0.096, h + 0.086, 0.134);
        builder.box(builder.lamp, builder.light(0x56_ef_29, k), x, y, z + 0.061, w, h, 0.066);
    }
};

const getSignScale = j => {
    if (j === 2) {
        return 0.931;
    }

    return j === 0 ? 0.767 : 0.632;
};

const forecourtStores = (builder, building, sign) => {
    const {box, metal, matte, lamp, light} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 2) {
                buildCladdingSheets(builder, grape, 0, 0.287, w, 3.313, 1.045, 1.098, 0.962);
                box(metal, chestnut, 0, 3.341, 0.723, w + 0.368, 0.161, 1.611);
                box(metal, chestnut, 0, 4.039, 1.527, w + 0.268, 1.464, 0.162, 0, -0.181);
                box(metal, 0x3a_22_1f, 0, 4.758, 1.676, w + 0.419, 0.116, 0.239);
                const sections = [0, 7.435, 12.328, 14.926, 18.109, 23.384, 28.733, w];

                for (let j = 0; j < sections.length - 1; j++) {
                    const span = sections[j + 1] - sections[j],
                        x = (sections[j] + sections[j + 1] - w) * 0.5;

                    const rise = base + (x / w) * 0.136;
                    const n = Math.max(2, Math.round(span / 0.995));
                    const door = [1, 2, 1, 1, -1, 3, -1][j];

                    buildShopBay(builder, x, 0.233, span - 0.28, rise + 0.048, 3.253, {
                        id: [2, 18, 21, 15, 20, 17, 0][j],
                        frame: j === 0 ? grey : chestnut,
                        n,
                        door,
                        doorFrame: j === 5 ? milk : chestnut,
                        transom: 2.245,
                        sill: 0.572,
                    });

                    box(metal, grape, x - span * 0.5, 1.623, 1.096, 0.154, 3.389, 0.199);
                    box(metal, grey, x - span * 0.5, 0.311, 1.096, 0.233, 0.738, 0.254);

                    if (j < 6) {
                        sign(
                            j,
                            x,
                            j === 0 || j === 2 ? 3.723 : 3.022,
                            1.681,
                            span - 0.165,
                            getSignScale(j),
                        );
                    }

                    box(
                        lamp,
                        light(0xff_eb_c3, 0.776),
                        x,
                        3.223,
                        1.314,
                        span - 0.811,
                        0.054,
                        0.107,
                    );
                }

                const l = -w * 0.5 + 1.031;

                for (const x of [l, l + 5.253]) {
                    pharmacy(builder, x, 1.789, 2.263, 0.822);
                    box(metal, 0xd3_b2_26, x, 1.173, 1.082, 0.064, 2.514, 0.067);
                    box(metal, 0xb5_a0_29, x, 0.109, 1.082, 0.142, 0.333, 0.164);
                }

                const x = w * 0.5 - 1.435;
                box(metal, iron, x, 5.089, 0.847, 3.264, 1.924, 0.167);
                sign(7, x, 5.53, 0.968, 3.263, 0.911);
                sign(8, x, 4.746, 0.959, 3.263, 0.569);
            } else if (i === 3) {
                const step = w / 3;

                for (let j = -1; j < 2; j++) {
                    const x = j * step;

                    buildShopBay(builder, x, 0.186, step - 0.341, base + 0.096, 3.047, {
                        n: 5,
                        id: j ? 21 : 20,
                        frame: chestnut,
                        door: 2,
                    });

                    let signType;

                    if (j < 0) {
                        signType = 5;
                    } else {
                        signType = j ? 7 : 4;
                    }

                    sign(signType, x, 3.411, 0.434, step - 0.299, 0.678);
                }

                box(metal, chestnut, 0, 4.226, 0.229, w + 0.118, 1.071, 0.737, 0, -0.083);
            } else if (i === 0) {
                for (let j = -2; j <= 2; j++) {
                    const x = (j * w) / 5;

                    buildShopBay(builder, x, 0.154, w / 5 - 0.454, base + 0.091, 3.063, {
                        n: 5,
                        id: 7 + j,
                        door: 1,
                        frame: chestnut,
                    });

                    sign([5, 4, 7, 3, 6][j + 2], x, 3.362, 0.347, w / 5 - 0.296, 0.636);
                }
            } else {
                serviceWall(builder, w, base);
            }
        },
        chestnut,
        grape,
        4.526,
    );

    for (const x of [-4.168, 0.74, 7.332]) {
        box(matte, 0xb6_58_34, x, 5.544, -4.408, 0.648, 2.125, 0.693);
        box(metal, iron, x, 6.557, -4.408, 0.844, 0.129, 0.888);
        box(metal, iron, x, 6.841, -4.408, 0.756, 0.156, 0.808);

        for (const s of [-1, 1]) {
            box(metal, grape, x + s * 0.238, 6.681, -4.408, 0.059, 0.468, 0.152);
        }
    }
};

const steps = (builder, x, z, w, high, base, tone, rail = false) => {
    const {box, metal} = builder;
    const n = Math.max(1, Math.round(high / 0.157));

    for (let i = 0; i < n; i++) {
        const length = 0.179 + (n - i) * 0.337;
        const h = ((i + 1) * high) / n;

        box(
            builder.concrete,
            tone,
            x,
            base + h * 0.5 - 0.089,
            z + length * 0.5,
            w,
            h + 0.178,
            length,
        );

        box(metal, grey, x, base + h - 0.012, z + length, w, 0.031, 0.048);
    }

    if (rail) {
        for (const d of [-1, 1]) {
            builder.pose(x + d * (w * 0.5 - 0.159), base, z, PI * 0.5, () =>
                buildShopRails(builder, 0.112, 1.063, high, 0.018, 0, tin, 2),
            );
        }
    }
};

const flowerCart = (builder, x, z, y, seed) => {
    const {box, matte, level} = builder;
    box(builder.metal, grey, x, y + 0.106, z, 1.759, 0.176, 0.882);
    level(109);

    for (let i = -2; i <= 2; i++) {
        for (let j = 0; j < 2; j++) {
            const u = x + i * 0.336,
                v = z + j * 0.397 - 0.215;

            const k = 12 + i * 2 + j + seed;
            const h = 0.606 + 0.188 * Math.sin(k * 1.221);
            builder.drum(matte, 0x56_36_2a, u, y + 0.317, v, 0.119, 0.299, 0.157, 7);
            builder.orb(matte, 0x48_76_3c, u, y + h - 0.067, v, 0.179, 0.221, 0.196, 7);

            const col = [0xf7_71_8e, 0xff_fc_f6, 0xc0_25_2a, 0xff_b9_37, 0xb2_55_b7, 0xf1_4c_50][
                k % 6
            ];

            for (let loopOffset = 0; loopOffset < 4; loopOffset++) {
                builder.orb(
                    matte,
                    col,
                    u + 0.103 * Math.cos(loopOffset * 1.58),
                    y + h + 0.073 + 0.08 * Math.sin(2.26 * loopOffset),
                    v + 0.096 * Math.sin(loopOffset * 1.58),
                    0.089,
                    0.081,
                    0.099,
                    6,
                );
            }
        }
    }

    level();
};

const getFrame = i => {
    if (i === 2) {
        return red;
    }

    return i === 6 ? chestnut : milk;
};

const getStepColor = i => {
    if (i === 2) {
        return brick;
    }

    return i === 6 ? ochre : grey;
};

const lowRow = (builder, w, base, sign) => {
    const {box, metal, matte} = builder;

    builder.pose(-w * 0.5, 0, 0, 0, () => {
        const split = [0, 5.271, 7.833, 11.02, 13.153, 15.77, 20.808, w];

        for (let i = 0; i < split.length - 1; i++) {
            const left = split[i],
                span = split[i + 1] - left;

            const x = left + span * 0.5,
                y = base + (x / w - 0.5) * 0.212;

            let top;

            if (i === 0) {
                top = 4.581;
            } else {
                top = i < 5 ? 3.781 : 3.942;
            }

            let boxColor;

            if (i === 0) {
                boxColor = 0xd4_a1_51;
            } else {
                boxColor = i < 4 ? 0xc2_a6_7b : 0xaf_81_51;
            }

            box(matte, boxColor, x, 1.982, 0.145, span, 4.122, 0.267);

            let band;

            if (i === 0) {
                band = iron;
            } else if (i === 1) {
                band = white;
            } else {
                band = i < 5 ? green : grape;
            }

            box(metal, band, x, top - 0.458, 0.386, span + 0.062, 0.966, 0.496, 0, 0.298);

            if (i === 2 || i === 3 || i === 4) {
                for (let j = 0; j < span / 0.115; j++) {
                    box(
                        metal,
                        0x32_73_66,
                        left + 0.097 + j * 0.115,
                        top - 0.461,
                        0.642,
                        0.03,
                        0.918,
                        0.042,
                        0,
                        0.298,
                    );
                }
            }

            if (i === 4) {
                buildShutter(builder, x, 0.312, span - 0.286, y + 0.392, 2.38, tin, true);
            } else {
                const door = [3, 0, 2, 0, -1, 3, 0][i],
                    n = [5, 2, 3, 2, 0, 4, 4][i];

                buildShopBay(builder, x, 0.346, span - 0.245, y + 0.362, 2.508, {
                    id: [4, 3, 21, 21, 0, 17, 14][i],
                    n,
                    door,
                    sill: i === 5 ? 0.751 : 0.518,
                    frame: getFrame(i),
                    doorFrame: white,
                    transom: 2.149,
                });

                if (i === 5) {
                    buildShutter(
                        builder,
                        x - 0.545,
                        0.491,
                        span * 0.651,
                        y + 1.518,
                        1.317,
                        grape,
                        true,
                    );
                }

                if (i === 0 || i === 2 || i === 5 || i === 6) {
                    const u = x + ((door + 0.5) / n - 0.5) * (span - 0.245);

                    steps(
                        builder,
                        u,
                        0.419,
                        i === 0 ? 2.283 : 1.817,
                        0.381,
                        y - 0.02,
                        getStepColor(i),
                        i < 3,
                    );
                }
            }

            const key = [11, 12, 13, -1, -1, 14, 15][i];

            if (key !== -1) {
                sign(key, x, top - 0.461, 0.785, span - 0.039, i === 0 ? 0.87 : 0.733);
            }

            if (i !== 6) {
                continue;
            }

            flowerCart(builder, w - 1.071, 1.463, y, 4);
            flowerCart(builder, w + 0.623, 1.327, y, 3);
        }
    });
};

const schoolStreet = (builder, building, sign) => {
    const {box, metal, lamp, light} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 12) {
                return lowRow(builder, w, base, sign);
            }

            if (i === 13) {
                buildCladdingSheets(builder, 0xc3_9d_66, 0, 0.198, w, 0.102, 4.447, 1.081, 1.616);
                box(metal, iron, 0, 3.988, 0.372, w + 0.248, 1.171, 0.337);

                buildShopBay(builder, w * 0.141, 0.31, w * 0.512, base + 0.436, 2.845, {
                    id: 21,
                    n: 4,
                    door: 2,
                    frame: milk,
                });

                sign(10, -1.785, 4.014, 0.563, 3.678, 0.914);
                sign(9, 1.953, 3.934, 0.573, 3.587, 1.034);
                const x = 1.647;
                steps(builder, x, 0.298, 4.023, 0.473, base, 0x83_67_48, true);
                box(metal, iron, -2.486, 1.698, 0.315, 1.659, 2.199, 0.178);
                box(metal, lemon, -2.486, 1.698, 0.414, 1.466, 2.087, 0.031);

                for (let j = 0; j < 4; j++) {
                    box(metal, 0x98_62_1a, -2.476, 1.166 + j * 0.244, 0.437, 1.026, 0.041, 0.039);
                }

                return;
            }

            if (i === 14) {
                buildCladdingSheets(builder, tin, 0, 0.212, w, 0, 4.119);

                for (const s of [-1, 1]) {
                    const key = s < 0 ? 16 : 17,
                        x = s * 0.249 * w;

                    buildShopBay(builder, x, 0.35, w * 0.482, base + 0.256, 3.042, {
                        frame: s > 0 ? red : milk,
                        n: 9,
                        id: s > 0 ? 16 : 18,
                        door: s > 0 ? 4 : 6,
                        leaves: s > 0 ? 2 : 1,
                        transom: 2.42,
                    });

                    const tint = s < 0 ? red : pink;
                    box(metal, tint, x, 3.838, 0.318, w * 0.5, 1.475, 0.441);
                    sign(key, x, 3.921, 0.634, w * 0.337, 0.913);
                    steps(builder, x, 0.282, 4.274, 0.268, base, grey, true);
                    box(metal, tint, x, 3.167, 0.892, 4.586, 0.159, 1.717, 0, 0.14);
                    box(lamp, light(0xff_ef_d7, 0.837), x, 3.013, 1.236, 3.521, 0.062, 0.141);
                }

                return;
            }

            if (i === 0) {
                const x = -w * 0.279;
                buildShutter(builder, x, 0.131, 1.672, base + 0.165, 2.406, grape);

                buildShopBay(builder, x + 2.151, 0.229, 1.979, base + 0.16, 2.726, {
                    id: 17,
                    n: 2,
                    frame: tin,
                    sill: 0.851,
                });

                box(metal, red, 0, 3.486, 0.223, w + 0.074, 1.015, 0.412);
                sign(17, 0, 3.51, 0.467, w - 0.482, 0.936);
                return;
            }

            serviceWall(builder, w, base, grey);
        },
        0x93_79_61,
        iron,
        3.8,
    );
};

const railsidePharmacy = (builder, building, sign) => {
    const {box, metal, matte} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i !== 1) {
                serviceWall(builder, w, base);
                return;
            }

            box(matte, 0x74_46_37, 0, 4.372, 0.086, w, 1.369, 0.213);
            box(metal, iron, -0.212, 4.389, 0.268, 12.444, 1.018, 0.148);

            for (const s of [-1, 1]) {
                const x = s * w * 0.247;

                buildCladdingSheets(
                    builder,
                    s > 0 ? tin : 0xdd_d8_d1,
                    x,
                    0.241,
                    w * 0.5,
                    base,
                    3.739,
                    1.511,
                    0.226,
                );

                buildShopBay(builder, x, 0.38, w * 0.431, base + 0.466, 2.692, {
                    id: s < 0 ? 2 : 5,
                    door: 4,
                    n: 8,
                    transom: 2.192,
                    frame: milk,
                    sill: 0.575,
                });

                steps(
                    builder,
                    x + 0.461,
                    0.435,
                    3.614,
                    0.486,
                    base,
                    s < 0 ? 0x73_93_31 : grey,
                    true,
                );

                if (s > 0) {
                    sign(20, x, 3.267, 0.566, 5.224, 0.692);
                } else {
                    sign(18, x, 3.326, 0.565, 4.752, 0.454);
                    pharmacy(builder, x - 3.624, 0.599, 2.139, 0.777);
                }
            }
        },
        brick,
        grape,
        4.932,
    );
};

// dockless scooters line the pointed kerb at the entrance to the station
const rental = (builder, x, z, a, shade) => {
    const {rod, metal, matte} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        for (const u of [-0.479, 0.479]) {
            rod(matte, iron, [u, 0.128, -0.048], [u, 0.128, 0.048], 0.247, 0.247, 12);
            rod(metal, grey, [u, 0.128, -0.052], [u, 0.128, 0.052], 0.139, 0.139, 10);
        }

        builder.box(metal, shade, 0, 0.127, 0, 0.721, 0.078, 0.152);
        builder.box(matte, iron, 0, 0.167, 0, 0.65, 0.025, 0.146);
        rod(metal, shade, [0.477, 0.123, 0], [0.318, 1.194, 0], 0.075, 0.075, 8);
        rod(metal, iron, [0.321, 1.163, -0.276], [0.321, 1.163, 0.276], 0.046, 0.044, 8);
        rod(metal, iron, [-0.193, 0.139, 0], [-0.275, 0.006, 0.136], 0.027);
        builder.box(metal, iron, 0.396, 0.89, 0, 0.152, 0.277, 0.106);
    });
};

export const buildBolshevoMarketLights = p => {
    const lights = bolshevoSquareMasts.map(([x, z, a]) => [x - p.f.x, z - p.f.z, a]);

    for (const [k, v] of lights.entries()) {
        buildCourtyardLightMast(p, k + 4, v);

        if (k && k !== 5) {
            buildOverheadLightWire(p, k - 1, k, 2, 0.847, lights);
        }
    }
};

export const buildShkolnayaShops = (builder, building) => {
    const sign = buildStoreStrips(builder, 'stationSquare', names);

    if (building.id === 120) {
        forecourtStores(builder, building, sign);
        const {x, z} = building;

        for (let i = 0; i < 5; i++) {
            rental(
                builder,
                -467.11 - x - 0.732 * i,
                -1391.878 - z + 0.368 * i,
                -1.517 + i * 0.072,
                i === 3 ? 0x98_5c_ae : lemon,
            );
        }
    } else if (building.id === 5782) {
        schoolStreet(builder, building, sign);
    } else {
        railsidePharmacy(builder, building, sign);
    }
};
