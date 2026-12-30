import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildFasciaStrip} from '../../../../city/architecture/shopfronts/fascia.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    bolshevoMarketAisles,
    bolshevoMarketPierWall,
    bolshevoToolMarketPosts,
    bolshevoMarketBarriers,
} from './north-market-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x16_45_8b;
const ink = 0x19_35_5d;
const cream = 0xe6_e4_d7;
const iron = 0x68_69_67;
const silver = 0x97_9c_9d;
const slate = 0x40_48_56;
const vermilion = 0xea_4b_1f;
const ivory = 0xcd_d1_ca;
const copper = 0xac_52_34;

const cards = [
    ['ЭЛЕКТРИКА'],
    ['ОПТ-СТРОЙ', '#e9c74a', '#232628'],
    ['КРЕПЁЖ', '#ae2f26'],
    ['САНТЕХНИКА', '#e3e3da', '#123968'],
    ['КРАСКИ', '#277d5c'],
    ['ИНСТРУМЕНТЫ'],
    ['ЛИНОЛЕУМ', '#edeadd', '#e43219'],
    ['МЕТИЗЫ', '#efe8d7', '#3a4962'],
    ['СТЕКЛО', '#397997'],
    ['ЗАМКИ  •  КЛЮЧИ', '#212928', '#deb674'],
    ['ОБОИ', '#c3daf3', '#5b3828'],
    ['СКУПКА'],
    ['ХОЗТОВАРЫ'],
    ['ПРОВОД  ЛАМПОЧКИ'],
    ['АВТОМАТЫ  РОЗЕТКИ'],
];

const blueDoors = (builder, x, z, w, y, key, sign, num) => {
    const {box, metal, lamp, light} = builder;

    if (num === 5 || num === 11) {
        buildShutter(
            builder,
            x,
            z + 0.019,
            w - 0.157,
            y,
            2.553,
            num === 5 ? 0x53_6d_8a : 0x50_71_94,
            true,
        );

        return;
    }

    const pos = num % 3 ? 2 : 1;
    const step = w / 6;
    const at = x + step * (pos - 2.5);

    buildShopBay(builder, x, z + 0.051, w - 0.129, y, 2.462, {
        n: 6,
        door: pos,
        frame: cream,
        id: 3 + (num % 3),
        sill: 1.101,
        depth: 3.119,
        transom: 2.446,
        tint: 0xb1_ba_ba,
    });

    box(metal, ivory, at, y + 0.573, z + 0.215, step - 0.039, 1.103, 0.058);
    box(metal, cream, at, y + 0.571, z + 0.253, step - 0.216, 0.872, 0.035);
    box(metal, iron, at + step * 0.387, y + 1.201, z + 0.283, 0.032, 0.351, 0.07);

    if (key < 0) {
        return;
    }

    const u = x + w * 0.204;
    box(metal, silver, u, y + 2.787, z + 0.113, w * 0.557, 0.573, 0.092);
    sign(key, u, y + 2.788, z + 0.169, w * 0.551, 0.51);

    if (key === 0 || num % 4 === 0) {
        sign(key === 0 ? 13 : key, u, y + 0.792, z + 0.063, w * 0.555, 0.382);
        sign(key === 0 ? 14 : 7, u, y + 0.381, z + 0.063, w * 0.555, 0.366);
    }

    if (num % 2 === 0) {
        box(metal, iron, u, y + 3.038, z + 0.332, 0.055, 0.063, 0.612);
        box(metal, slate, u, y + 2.997, z + 0.608, 0.384, 0.137, 0.199, 0, -0.441);
        box(lamp, light(0xff_f6_df, 0.879), u, y + 2.935, z + 0.587, 0.337, 0.056, 0.14, 0, -0.446);
    }
};

const row = (builder, idx, sign) => {
    const {box, pose, metal, matte} = builder;
    const [x, z, w, d, a] = bolshevoMarketAisles[idx];
    const front = idx === 0 || idx === 3 ? 1 : -1;
    const h = idx === 0 ? 3.017 : 3.241;
    const y = builder.ground(x, z);

    pose(x, y, z, a, () => {
        box(
            builder.corrugated,
            idx === 2 ? 0x1e_57_9a : blue,
            0,
            (h - 0.498) * 0.5,
            0,
            w,
            h + 0.542,
            d,
        );

        buildGabledRoof(builder, w + 0.547, d + 0.724, h, h + 0.689, silver, ivory);

        for (const s of sides) {
            const main = s === front;
            const extra = idx === 1;

            if (!main && !extra) {
                continue;
            }

            const base = u =>
                builder.ground(
                    x + Math.cos(a) * u * s - Math.sin(a) * s * d * 0.5,
                    z + Math.sin(a) * u * s + Math.cos(a) * s * d * 0.5,
                ) - y;

            pose(0, 0, s * d * 0.5, s === 1 ? 0 : PI, () => {
                const n = [3, 10, 11, 4][idx],
                    step = w / n;

                for (let i = 0; i < n; i++) {
                    const u = step * (i - (n - 1) * 0.5);
                    const level = base(u);
                    const street = idx === 1 && main;
                    let key;

                    if (street) {
                        key = i === 6 ? 1 : -1;
                    } else {
                        key = idx === 0 ? 12 : (i * 5 + idx) % 11;
                    }

                    if (idx === 0 && i === 2) {
                        sign(11, u, 2.367, 0.034, 4.173, 0.919);
                        continue;
                    }

                    if (street && i === 0) {
                        blueDoors(builder, u + 1.121, 0, step - 2.215, level, -1, sign, i);

                        box(
                            builder.corrugated,
                            blue,
                            u - 1.989,
                            level + 1.443,
                            0.019,
                            2.253,
                            2.87,
                            0.059,
                        );
                    } else {
                        blueDoors(
                            builder,
                            u,
                            0,
                            step - 0.006,
                            level,
                            key,
                            sign,
                            i + (idx === 0 ? 2 : 0),
                        );
                    }

                    box(metal, cream, u - step * 0.5, 1.459, 0.056, 0.071, 3.346, 0.121);
                    box(metal, ivory, u, level + 2.588, 0.072, step + 0.011, 0.086, 0.222);
                }

                box(metal, cream, 0, h - 0.049, 0.084, w + 0.098, 0.102, 0.136);

                if (!main || idx === 3) {
                    for (let k = 0; k < 4; k++) {
                        const u = w * (k * 0.244 - 0.371);
                        box(metal, iron, u, 2.914, 0.397, 0.077, 0.079, 0.886);
                        box(metal, cream, u, 2.87, 0.789, 0.91, 0.127, 0.146);
                    }
                }
            });
        }

        for (const s of sides) {
            box(metal, ink, w * 0.5 * s, 1.466, 0, 0.071, 3.469, d);

            if (idx === 0 && s === 1) {
                pose(w * 0.5 + 0.042, 0, 0, -PI * 0.5, () => {
                    sign(11, 2.326, 2.476, 0.023, 4.337, 0.859);
                    buildShutter(builder, -1.693, 0.043, 2.522, -0.021, 2.387, 0x69_7f_92, true);
                });
            }
        }

        if (idx === 2) {
            builder.level(162);

            for (let k = 0; k < 16; k++) {
                const u = (k % 4) * 0.26 + (Math.floor(k / 4) - 1.5) * 12.051;

                box(
                    matte,
                    [0xd6_ac_63, 0x74_40_28, 0x86_87_83, 0xa7_a8_96][k % 4],
                    u,
                    1.516,
                    -d * 0.5 - 0.537,
                    0.178,
                    3.104,
                    0.136,
                    0,
                    -0.346,
                );
            }

            builder.level();
        }
    });
};

const booth = builder => {
    const {box, metal, matte, drum, rod, level} = builder;

    const x = -2.974,
        z = -13.187;

    builder.pose(x, builder.ground(x, z), z, -PI * 0.5, () => {
        box(builder.corrugated, 0x71_89_9a, 0, 1.233, 0, 2.038, 2.762, 2.509);
        box(metal, 0xb6_b8_b2, 0, 2.656, 0, 2.263, 0.188, 2.791);

        buildShopBay(builder, 0.269, 1.271, 1.048, 0, 2.151, {
            n: 2,
            id: 2,
            sill: 1.181,
            frame: cream,
            transom: 2.159,
        });

        builder.pose(-1.029, 0, 0, PI * 0.5, () =>
            buildShopBay(builder, 0, 0.023, 1.842, 0, 2.173, {
                n: 3,
                id: 2,
                sill: 0.993,
                frame: cream,
            }),
        );
    });

    const stop = builder.graphic(
        'yard-stop',
        192,
        192,
        (ctx, w, h) => {
            ctx.fillStyle = '#fffbf7';

            for (const [r, tone] of [
                [95, '#fffaf5'],
                [88, '#ca2c26'],
            ]) {
                ctx.beginPath();

                for (let i = 0; i < 8; i++) {
                    const a = PI * (i + 0.5) * 0.25;
                    ctx.lineTo(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r);
                }

                ctx.closePath();
                ctx.fillStyle = tone;
                ctx.fill();
            }

            ctx.fillStyle = '#fffef6';
            ctx.font = '900 59px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('STOP', 96, 117, 155);
        },
        true,
    );

    builder.pose(-0.829, builder.ground(-0.829, -13.968), -13.968, -1.492, () => {
        drum(metal, iron, 0, 1.658, 0, 0.041, 3.315, 0.04, 8);
        builder.panel(stop, 0xff_ff_ff, 0, 2.557, 0.067, 0.971, 0.971);
        box(metal, 0xcc_8d_27, 0.178, 0.517, -0.419, 0.387, 1.185, 0.414);
        box(metal, slate, 0.182, 1.091, -0.417, 0.381, 0.269, 0.408);
        const end = [0.807, 6.52, -0.566];
        rod(metal, cream, [0.161, 1.089, -0.566], end, 0.107, 0.136);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                0xb5_31_28,
                0.234 + i * 0.107,
                1.677 + i * 0.892,
                -0.566,
                0.113,
                0.457,
                0.143,
                0,
                0,
                0.119,
            );
        }
    });

    level(171);

    for (const boothX of [-5.879, -8.879, -11.879]) {
        builder.pose(boothX, builder.ground(boothX, 1.219), 1.219, 0, () => {
            box(matte, 0x2d_4d_8c, 0, 2.289, 0, 3.022, 0.232, 2.666);

            for (const s of sides) {
                box(matte, 0x3e_62_ab, s * 0.749, 2.565, 0, 1.624, 0.074, 2.631, 0, 0, s * 0.341);

                for (const v of sides) {
                    box(metal, ivory, s * 1.429, 1.123, v * 1.204, 0.043, 2.353, 0.043);
                }

                box(metal, slate, s * 1.131, 0.457, 0.433, 0.064, 0.971, 0.761);
            }

            box(matte, 0x8c_7c_53, 0, 0.91, 0.378, 2.683, 0.111, 0.874);

            for (let i = 0; i < 6; i++) {
                const d = (i - 2.5) * 0.407;
                box(matte, 0x83_56_34, d, 1.117, 0.399, 0.363, 0.336, 0.613);

                for (let j = 0; j < 3; j++) {
                    builder.drum(
                        matte,
                        [0xd2_8f_42, copper, 0xc0_ad_73, slate][(i + j) % 4],
                        d,
                        0.132 * j + 1.327,
                        0.579,
                        0.112,
                        0.14,
                        0.12,
                        8,
                    );
                }
            }
        });
    }

    level();
};

const slidingFence = (builder, points) => {
    const {box, metal, level} = builder;

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const len = Math.hypot(u - x, v - z);
        const a = Math.atan2(v - z, u - x);
        const n = Math.ceil(len / 3.086);

        for (let k = 0; k < n; k++) {
            const left = x + ((u - x) * (k + 0.5)) / n,
                top = z + ((v - z) * (k + 0.5)) / n,
                w = len / n;

            builder.pose(left, builder.ground(left, top), top, a, () => {
                for (const y of [0.132, 0.914, 2.067]) {
                    box(metal, silver, 0, y, 0, w + 0.047, 0.054, 0.047);
                }

                box(metal, iron, -w * 0.5, 1.024, 0, 0.097, 2.236, 0.118);
                level(202);

                for (let j = 0; j < 16; j++) {
                    box(metal, silver, w * (j / 16 - 0.5), 1.06, 0, 0.023, 2.033, 0.028);
                }

                level();
            });
        }
    }
};

const counter = builder => {
    const {box, metal, matte} = builder;

    builder.pose(-12.647, builder.ground(-12.647, -12.606), -12.606, PI, () => {
        box(metal, silver, 0, 2.788, 0.224, 7.441, 0.086, 1.691, 0, 0.109);

        for (let i = -1; i <= 1; i++) {
            box(metal, iron, 3.54 * i, 1.367, 0.726, 0.046, 2.823, 0.063);
        }

        for (let i = 0; i < 5; i++) {
            const x = 2.891 - i * 1.468;
            box(matte, 0x66_46_35, x, 0.471, 0, 1.358, 0.922, 0.859);
            box(metal, 0x8c_8a_83, x, 0.938, 0, 1.482, 0.059, 0.986);

            for (let j = 0; j < 4; j++) {
                const color = [silver, blue, 0xa5_4e_23, 0xcb_86_28][(i + j) % 4];

                builder.drum(
                    matte,
                    color,
                    x + (j - 1.5) * 0.303,
                    1.132,
                    0.192,
                    0.133,
                    0.323,
                    0.124,
                    7,
                );
            }
        }
    });
};

export const buildBolshevoConstructionMarket = builder => {
    const sign = buildFasciaStrip(builder, 'tool-market', cards);

    for (let i = 0; i < 4; i++) {
        row(builder, i, sign);
    }

    booth(builder);
    counter(builder);

    for (const [i, strip] of bolshevoMarketPierWall.entries()) {
        if (i === 3) {
            buildConstructionFence(builder, strip, {high: 2.074, tint: 0x72_6f_65});
        } else {
            slidingFence(builder, strip);
        }
    }

    for (const [i, v] of bolshevoToolMarketPosts.entries()) {
        buildCourtyardLightMast(builder, i, v);

        if (i > 0) {
            buildOverheadLightWire(
                builder,
                i - 1,
                i,
                1,
                i < 3 ? 0.553 : 1.142,
                bolshevoToolMarketPosts,
            );
        }
    }

    buildOverheadLightWire(builder, [0.122, 6.211, -14.056], [-0.046, 6.271, -34.336], 1, 0.67);

    for (const z of bolshevoMarketBarriers) {
        const x = 1.537;
        const y = builder.ground(x, z);

        builder.pose(x, y, z, -1.58, () => {
            builder.box(builder.matte, 0xca_2e_24, 0, 0.336, 0, 1.961, 0.611, 0.392);
            builder.box(builder.matte, 0xe9_43_32, 0, 0.72, 0, 1.832, 0.213, 0.233);

            for (const u of sides) {
                builder.box(builder.matte, 0x98_2c_25, u * 0.773, 0.161, 0, 0.192, 0.315, 0.471);
            }
        });
    }
};

export const buildBolshevoProduceMarket = (builder, building) => {
    const {box, metal, matte, level, pose} = builder;
    const w = building.w - 0.041;
    const d = building.l - 0.119;
    const h = 3.817;
    box(builder.corrugated, slate, 0, 1.677, 0, w, 4.337, d);
    buildGabledRoof(builder, w + 0.815, d + 1.141, h, 4.364, slate, 0x36_3e_42);

    for (const s of sides) {
        pose(0, 0, s * d * 0.5, s < 0 ? PI : 0, () => {
            box(matte, vermilion, 0, 1.933, 0.034, w, 1.39, 0.071);
            box(metal, 0x89_95_a0, 0, 0.177, 0.084, w, 0.426, 0.173);

            for (let i = 0; i < 14; i++) {
                const x = (i / 14 - 0.5) * w;
                const u = x + w / 28;
                const gate = i === 0 || i === 13 || (i === 7 && s < 0);
                box(metal, vermilion, x, 1.823, 0.112, 0.089, 3.996, 0.128);

                if (gate) {
                    box(
                        builder.corrugated,
                        vermilion,
                        u,
                        1.844,
                        0.131,
                        w / 14 - 0.019,
                        3.937,
                        0.148,
                    );

                    if (s === -1 && i === 7) {
                        buildShutter(builder, u, 0.218, 3.951, -0.041, 3.344, 0x93_99_99, true);
                    } else {
                        buildShopBay(builder, u, 0.226, 2.246, 0.011, 2.467, {
                            n: 2,
                            id: 4,
                            door: 0,
                            leaves: 2,
                            frame: cream,
                            transom: 2.106,
                        });

                        box(metal, slate, u, 2.766, 0.677, 3.636, 0.124, 1.316, 0, 0.075);
                        box(metal, cream, u, 2.461, 0.478, 2.814, 0.071, 0.623);
                    }
                } else if (i % 3 !== 1) {
                    box(metal, 0x98_35_13, u, 1.918, 0.117, 3.438, 1.438, 0.101);

                    buildShopBay(builder, u, 0.178, 3.266, 0, 2.519, {
                        n: 2,
                        id: 1,
                        sill: 1.348,
                        frame: ivory,
                        transom: 0,
                        depth: 3.431,
                        tint: 0x97_b1_b2,
                    });
                }
            }

            level(118);

            for (let i = 0; i < 15; i++) {
                box(
                    metal,
                    i < 5 || i > 10 ? 0x50_56_64 : 0xed_62_2d,
                    0,
                    0.417 + i * 0.224,
                    0.081,
                    w,
                    0.016,
                    0.027,
                );
            }

            level();
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            box(builder.corrugated, vermilion, 0, 1.894, 0.044, d, 3.957, 0.079);

            buildShopBay(builder, 0, 0.158, 3.866, 0.035, 2.759, {
                n: 4,
                door: 1,
                leaves: 2,
                frame: cream,
                transom: 2.197,
                id: 3,
            });

            box(metal, slate, 0, 2.818, 0.698, 5.495, 0.129, 1.394, 0, 0.116);

            builder.panel(
                builder.letters('ПРОДУКТОВЫЙ РЫНОК'),
                cream,
                0,
                3.27,
                0.109,
                8.314,
                0.623,
            );
        });
    }
};
