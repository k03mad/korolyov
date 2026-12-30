import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildShutter,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math;
const milk = 0xf5_f2_e7;
const tin = 0x9c_a5_aa;
const iron = 0x53_4e_49;
const ash = 0x65_6c_71;
const grey = 0x88_8b_91;
const cream = 0xe6_d7_b6;
const red = 0xa7_27_1b;
const black = 0x35_2f_2c;
const green = 0x24_57_4c;
const yellow = 0xef_bc_1f;
const berry = 0x68_42_3e;

const titles = [
    ['Пивная № 1', 'a01715', 'ffffff', 'РАЗЛИВНЫЕ НАПИТКИ'],
    ['САЛОН КРАСОТЫ', '818380', 'fffffa', '', '64px Georgia'],
    ['ПАРИКМАХЕРСКАЯ', 'af4628', 'ffd583'],
    ['САНТЕХНИКА', '24435d', 'ffce2a'],
    ['РЕМОНТ', '366b43', 'ffffff', 'ТЕЛЕФОНОВ'],
    ['ЦВЕТЫ', '122950', 'ffffff', 'КОМНАТНЫЕ РАСТЕНИЯ'],
    ['Бакалея', '2f2859', 'ffffff'],
    ['КОСМЕТИКА', '333056', 'ffffff'],
    ['КОФЕ', '2c4253', 'ffffff'],
    ['АТЕЛЬЕ', 'a04532', 'eeead8'],
    ['РЕМОНТ ОБУВИ', '5f3126', 'faeaa5'],
    ['ДОКТОР СОТ', '14415c', 'fdd044'],
    'bristol',
    ['КАФЕ', '19473e', 'ffffff'],
    ['СПЕЦОДЕЖДА', '154473', 'ffd94a'],
    ['РЫБОЛОВ', '1d4962', 'e9fbff'],
    ['ОБУВЬ', '395933', 'fed663'],
    ['ШАШЛЫЧНЫЙ ДВОР', '822421', 'ffe9b7'],
    ['ТЕЛЕФОНЫ', '1e543a', 'f6edda', 'АКСЕССУАРЫ'],
    ['МЕРНЫЙ ЛОСКУТ', '933b33', 'fffba6'],
    ['ФРУКТЫ', '4d702f', 'ffffff'],
];

const cladding = (builder, x, z, w, lo, hi, tint, across = false) => {
    const {box, metal, level} = builder;
    box(metal, tint, x, (hi + lo) * 0.5, z - 0.054, w, hi - lo, 0.149);
    const n = Math.max(1, Math.round((across ? hi - lo : w) / (across ? 0.233 : 0.276)));
    level(174);

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;

        if (across) {
            box(metal, ash, x, lo + (hi - lo) * u, z + 0.034, w, 0.035, 0.057);
        } else {
            box(metal, tint, x + w * (u - 0.5), (hi + lo) * 0.5, z + 0.034, 0.061, hi - lo, 0.073);
        }
    }

    level();
};

// ridge over the middle workshop, lower awnings on the shop side
const peak = (builder, x, z, w, y, rise, deep, tint, edge) => {
    const {box, metal, matte} = builder;
    const w2 = w * 0.5;
    const h = Math.hypot(w2, rise);

    for (const s of [-1, 1]) {
        const a = -s * Math.atan2(rise, w2);

        box(
            metal,
            edge,
            x + s * w2 * 0.5,
            y + rise * 0.5,
            z - deep * 0.5,
            h + 0.296,
            0.135,
            deep + 0.482,
            0,
            0,
            a,
        );

        box(
            metal,
            iron,
            x + s * w2 * 0.5,
            y + rise * 0.5 - 0.043,
            z + 0.211,
            h + 0.336,
            0.143,
            0.093,
            0,
            0,
            a,
        );

        const v = s > 0 ? z + 0.063 : z - deep;

        builder.skin(
            matte,
            tint,
            [
                [
                    [x - w2, y - 0.192, v],
                    [x + w2, y - 0.192, v],
                ],
                [
                    [x, y + rise, v],
                    [x + 0.004, y + rise, v],
                ],
            ],
            s < 0,
        );
    }
};

const hut = (builder, x, z, w, h, top, door, tint, id, ad, key) => {
    const {box, metal} = builder;
    box(metal, tint, x, h + (top - h) * 0.5, z - 0.062, w, top - h, 0.212);

    buildShopBay(builder, x, z + 0.075, w - 0.289, h + 0.079, 2.573, {
        frame: milk,
        n: Math.max(3, Math.floor(w)),
        door,
        id,
        transom: 2.077,
        sill: 0.384,
    });

    if (key !== null) {
        ad(key, x, h + 2.797, z + 0.324, w - 0.216, 0.531);
    }

    box(metal, ash, x, h + 3.156, z + 0.461, w + 0.188, 0.108, 0.976, 0, 0.112);
};

const courtyard = (builder, w, base, ad) => {
    const {box, metal, matte, lamp, light} = builder;

    builder.pose(-w * 0.5, 0, 0, 0, () => {
        cladding(builder, 6.434, 0.137, 12.974, base - 0.077, 4.963, grey);
        ad(1, 6.745, 4.301, 0.27, 4.423, 0.746);
        ad(2, 6.745, 3.54, 0.276, 2.393, 0.53);

        for (const x of [4.1, 8.973]) {
            buildShutter(builder, x, 0.211, 1.411, base + 0.158, 2.369, ash);
            box(metal, iron, x, 2.732, 0.723, 2.181, 0.144, 1.167, 0, 0.034);
        }

        buildCondenser(builder, 2.946, 3.992, 0.216);
        box(metal, 0x68_42_44, 15.711, 2.49, 0.151, 5.972, 5.162, 0.233);

        buildShopBay(builder, 14.894, 0.357, 3.391, base + 0.137, 2.714, {
            n: 3,
            door: 1,
            frame: milk,
            doorFrame: milk,
            id: 21,
            transom: 2.089,
        });

        ad(0, 15.641, 4.242, 0.427, 6.01, 1.066);

        for (const x of [17.167, 18.181]) {
            buildCondenser(builder, x, 2.91, 0.37);
        }

        peak(builder, 24.229, 0.191, 12.025, 4.991, 2.157, 12.672, tin, ash);

        for (const x of [20.84, 26.674]) {
            buildShopBay(builder, x, 0.212, 2.394, base + 0.141, 4.473, {
                n: 2,
                id: 4,
                frame: tin,
                sill: 3.164,
                door: -1,
            });
        }

        for (const [x, y] of [
            [24.262, 5.947],
            [23.337, 5.259],
            [25.172, 5.259],
        ]) {
            builder.orb(metal, ash, x, y, 0.285, 0.266, 0.263, 0.058, 8);

            for (let j = 0; j < 4; j++) {
                box(metal, iron, x, y - 0.144 + j * 0.095, 0.352, 0.368, 0.032, 0.054);
            }
        }

        buildShutter(builder, 25.302, 0.234, 0.984, base + 0.095, 2.565, grey);
        box(metal, tin, 22.64, 2.883, 0.84, 7.931, 0.127, 1.685, 0, 0.154);
        const dx = (w - 28.767) / 4;

        for (let i = 0; i < 4; i++) {
            const x = 28.733 + (i + 0.5) * dx;
            hut(builder, x, 0.193, dx - 0.286, base, 4.629, 1, tin, [14, 16, 6, 21][i], ad, 5 + i);

            if (!i || i === 2) {
                for (const s of [-1, 1]) {
                    box(matte, 0x63_50_44, x + s * 1.347, base + 0.314, 0.683, 0.658, 0.551, 0.488);

                    builder.orb(
                        matte,
                        0x56_66_43,
                        x + s * 1.347,
                        base + 0.706,
                        0.683,
                        0.386,
                        0.216,
                        0.329,
                        7,
                    );

                    for (let k = 0; k < 4; k++) {
                        builder.orb(
                            matte,
                            [0xff_ba_24, 0xdc_54_87, 0xf5_ef_e4, 0xe4_42_38][k],
                            x + s * 1.347 + 0.137 * Math.sin(k * 2),
                            base + 0.946 + 0.111 * Math.cos(3 * k),
                            0.689 + 0.115 * Math.cos(k * 2),
                            0.117,
                            0.089,
                            0.098,
                            7,
                        );
                    }
                }
            }

            box(lamp, light(0xff_e6_a1, 0.834), x, base + 3.028, 0.721, 0.793, 0.048, 0.161);
        }
    });
};

const workshops = (builder, building, ad) => {
    const {box, metal, lamp, light} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 3) {
                return courtyard(builder, w, base, ad);
            }

            if (i === 4) {
                buildCladdingSheets(builder, tin, 0, 0.224, w, 3.319, 1.661, 1.312, 0.907);
                hut(builder, 1.592, 0.129, 5.51, base, 3.326, 2, grey, 21, ad, 18);
                ad(4, 1.632, 4.118, 0.344, 3.014, 0.415);

                for (const x of [-4.537, -2.14]) {
                    buildCondenser(builder, x, 3.186, 0.179);
                    box(metal, 0x34_67_68, x, 1.792, 0.215, 1.104, 0.51, 0.103);
                }

                ad(11, -3.37, 2.139, 0.272, 1.149, 0.375);
                return;
            }

            if (i === 5) {
                buildCladdingSheets(builder, tin, 0, 0.217, w, 3.043, 1.943, 1.612, 1.044);
                box(metal, 0xb7_b2_11, 0, 1.429, 0.088, w, 3.414, 0.247);

                for (let j = 0; j < 4; j++) {
                    const x = ((j - 1.5) * w) / 4;

                    if (j === 0 || j === 2) {
                        buildShopBay(builder, x, 0.267, w / 4 - 0.233, base + 0.093, 2.683, {
                            id: 5,
                            n: 3,
                            frame: ash,
                            door: 1,
                        });
                    } else {
                        buildShutter(
                            builder,
                            x,
                            0.213,
                            w / 4 - 0.056,
                            base + 0.089,
                            2.788,
                            0xb7_b5_20,
                            true,
                        );
                    }

                    box(
                        metal,
                        j === 2 ? 0xa7_31_34 : 0xbd_45_43,
                        x,
                        3.048,
                        0.831,
                        w / 4 + 0.018,
                        0.084,
                        1.62,
                        0,
                        0.278,
                    );

                    box(metal, red, x, 2.748, 1.597, w / 4 + 0.036, 0.231, 0.086);

                    box(
                        lamp,
                        light(0xff_df_99, 0.603),
                        x,
                        2.828,
                        1.298,
                        w / 4 - 0.671,
                        0.042,
                        0.08,
                    );
                }

                ad(19, 3.586, 3.959, 0.336, 3.749, 0.477);
                ad(17, -2.817, 3.946, 0.362, 5.018, 0.633);
                return;
            }

            const rear = i === 1;
            cladding(builder, 0, 0.147, w, base - 0.077, 3.163, 0x81_8b_93, true);
            cladding(builder, 0, 0.131, w, 3.163, 4.999, i === 6 ? 0xa7_9d_88 : tin);

            if (rear) {
                for (const x of [-19.271, -9.6, 2.955, 9.544, 18.931]) {
                    if (x < 0) {
                        buildShutter(builder, x, 0.241, 1.546, base + 0.159, 2.424, ash);
                    } else {
                        buildShopBay(builder, x, 0.226, 1.106, base, 4.662, {
                            id: 23,
                            n: 1,
                            sill: 3.614,
                            frame: ash,
                            transom: 0,
                        });
                    }

                    if (x > 0) {
                        buildCondenser(builder, x - 1.448, 3.239, 0.167);
                    }

                    buildRainPipe(builder, x + 0.991, 4.91, 0.261, base);
                }

                box(metal, iron, -11.279, 3.238, 0.44, 23.261, 0.119, 0.937, 0, 0.157);
                box(metal, 0x65_43_40, -14.926, 1.362, 0.226, 16.414, 2.997, 0.214);
                buildShutter(builder, -12.044, 0.269, 3.855, base + 0.099, 2.973, tin);
                box(metal, tin, 0, 3.136, 0.302, w, 0.128, 0.202);
            } else if (i === 2) {
                buildShutter(builder, 0, 0.161, 3.815, base + 0.139, 3.208, grey, true);
                ad(8, 3.088, 3.619, 0.369, 1.856, 0.489);
                buildCondenser(builder, -3.74, 2.983, 0.191);
            } else if (i === 6) {
                for (const x of [-6.43, 0.133, 5.877]) {
                    buildShutter(builder, x, 0.261, 1.336, base + 0.11, 2.441, iron);
                    box(metal, cream, x, 2.816, 1.013, 5.7, 0.233, 1.927, 0, 0.214);
                }

                for (const x of [-8.698, -3.23, 2.821, 8.48]) {
                    buildRainPipe(builder, x, 4.93, 0.36);
                }
            } else if (i === 7) {
                for (const s of [-1, 1]) {
                    buildShutter(builder, s * 2.569, 0.154, 3.639, base + 0.138, 2.594, ash, true);
                }

                ad(3, 0, 3.558, 0.26, 6.296, 0.687);
                box(metal, 0x61_51_4c, 0, 3.014, 0.813, w, 0.119, 1.511, 0, 0.178);
            }
        },
        tin,
        iron,
        4.994,
    );
};

const parasol = (builder, x, z, y, cover) => {
    const {box, drum, rod, matte, metal} = builder;
    drum(metal, iron, x, y + 0.095, z, 0.409, 0.184);
    drum(metal, tin, x, y + 1.423, z, 0.042, 2.819, 0.035, 8);
    drum(matte, 0xca_ad_7b, x, y + 0.843, z, 0.821, 0.114, 0.821, 12);
    const loop = [];

    for (let i = 0; i <= 8; i++) {
        const a = PI * 0.25 * i,
            c = Math.cos(a),
            s = Math.sin(a);

        const tip = [x + c * 1.643, y + 2.237, z + s * 1.643];
        const centre = [x + c * 0.109, y + 2.71, z + s * 0.109];
        loop.push([tip, centre]);
        rod(metal, grey, [x, y + 2.623, z], tip, 0.027);

        if (i % 2 !== 1) {
            continue;
        }

        const u = x + c * 1.068,
            v = z + s * 1.068;

        box(matte, ash, u, y + 0.453, v, 0.424, 0.094, 0.47, a);

        for (const d of [-1, 1]) {
            for (const e of [-1, 1]) {
                const r = u + c * d * 0.161 - s * e * 0.168;
                const q = v + s * d * 0.161 + c * e * 0.168;
                box(metal, grey, r, y + 0.218, q, 0.033, 0.462, 0.035);
            }
        }

        box(matte, ash, u + c * 0.223, y + 0.689, v + s * 0.223, 0.057, 0.486, 0.447, a);
    }

    builder.skin(matte, cover, loop);
    builder.skin(matte, cover, loop, true);
    drum(matte, cover, x, y + 2.168, z, 1.663, 0.158, 1.647, 8, PI / 8);
    drum(metal, tin, x, y + 2.755, z, 0.099, 0.149, 0.063, 8);
};

const cafe = (builder, building, ad) => {
    const {box, metal, matte, light, lamp} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            if (i === 1) {
                builder.pose(-w * 0.5, 0, 0, 0, () => {
                    cladding(builder, 6.703, 0.121, 13.403, base - 0.142, 3.293, ash, true);

                    for (const [x, span, door, key] of [
                        [1.179, 2.32, 0, 14],
                        [5.067, 5.296, 1, 12],
                        [10.586, 5.389, 3, null],
                    ]) {
                        buildShopBay(builder, x, 0.258, span - 0.1, base + 0.089, 2.798, {
                            n: Math.round(span),
                            door,
                            id: key === 14 ? 15 : 17,
                            frame: key === 12 ? red : ash,
                        });

                        if (key === 12) {
                            buildShutter(
                                builder,
                                6.236,
                                0.356,
                                2.319,
                                base + 0.131,
                                2.135,
                                tin,
                                true,
                            );
                        }

                        if (key !== null) {
                            ad(key, x, 3.445, 0.383, span + 0.039, 0.897);
                        }
                    }

                    const start = 13.283;
                    const middle = (start + w) * 0.5;

                    buildCladdingSheets(
                        builder,
                        green,
                        middle,
                        0.261,
                        w - start,
                        2.919,
                        1.664,
                        1.203,
                        1.524,
                    );

                    box(metal, yellow, middle, base + 1.44, 0.197, w - start, 3.259, 0.182);
                    cladding(builder, 28.063, 0.318, 6.452, base + 0.077, 2.85, 0xea_b7_29);

                    for (const x of [18.041, 23.718]) {
                        buildShopBay(builder, x, 0.343, 4.746, base + 0.105, 2.68, {
                            id: 5,
                            door: x < 20 ? 1 : 3,
                            n: 5,
                            frame: green,
                            doorFrame: ash,
                            transom: 2.245,
                        });

                        box(matte, 0xd1_a6_2d, x, 3.092, 0.921, 6.125, 0.167, 1.715, 0, 0.27);
                        box(matte, 0xf6_c8_40, x, 2.812, 1.694, 6.173, 0.291, 0.097);
                        box(lamp, light(0xff_e6_b2, 0.823), x, 2.825, 1.497, 4.086, 0.059, 0.188);
                    }

                    ad(13, 18.477, 3.901, 0.436, 4.526, 1.039);
                    ad(16, 29.046, 3.775, 0.381, 3.089, 0.628);

                    for (const x of [14.864, 21.121, 23.131]) {
                        box(matte, 0x43_33_2a, x, base + 0.564, 1.136, 1.731, 0.189, 0.996);

                        for (const d of [-1, 1]) {
                            box(
                                metal,
                                black,
                                x + d * 0.723,
                                base + 0.305,
                                1.163,
                                0.098,
                                0.61,
                                0.794,
                            );
                        }

                        for (let k = 0; k < 8; k++) {
                            builder.orb(
                                matte,
                                [0xcf_35_30, 0xdb_8d_16, 0x71_9f_4c, 0xee_b2_52][k % 4],
                                x - 0.719 + k * 0.21,
                                base + 0.736 + 0.086 * (k % 2),
                                1.049 + 0.138 * Math.sin(k * 2),
                                0.121,
                                0.122,
                                0.135,
                                6,
                            );
                        }
                    }

                    for (const [x, z, tint] of [
                        [12.217, 4.416, 0x34_71_6c],
                        [19.094, 4.697, 0x23_53_ad],
                    ]) {
                        const a = -1.494269,
                            c = Math.cos(a),
                            s = Math.sin(a);

                        const u = -569.6 - building.x + c * x - s * z,
                            v = -1491.3 - building.z + s * x + c * z;

                        parasol(builder, x, z, builder.ground(u, v), tint);
                        builder.obstacle(u, v, 1.864, 1.934, 1.512, a);
                    }
                });
            } else if (i === 3) {
                cladding(builder, 0, 0.115, w, base - 0.183, 3.466, grey, true);

                for (const k of [-12.336, -6.483, -0.995, 5.193, 11.599]) {
                    buildShutter(
                        builder,
                        k,
                        0.23,
                        1.454,
                        base + 0.099,
                        2.525,
                        k > 0 ? berry : iron,
                    );

                    box(metal, ash, k, 2.849, 0.619, 2.019, 0.148, 1.304, 0, 0.191);

                    if (k < 6) {
                        buildCondenser(builder, k + 1.524, 2.487, 0.263);
                    }

                    buildRainPipe(builder, k - 1.823, 3.378, 0.241);
                }

                ad(15, -9.785, 2.96, 0.417, 3.015, 0.448);
                ad(14, 1.344, 2.99, 0.421, 3.19, 0.512);
            } else if (i === 0) {
                peak(builder, 0, 0.148, w, 3.82, 1.755, 17.886, grey, 0x33_53_6b);
                box(metal, green, 0, 3.714, 0.123, w, 0.881, 0.221);
                buildShutter(builder, 0, 0.249, 2.188, base + 0.117, 2.521, grey, true);
                ad(13, 0, 3.702, 0.286, 3.933, 0.667);
            } else {
                buildCladdingSheets(builder, tin, 0, 0.185, w, base - 0.071, 3.535);
                buildShutter(builder, 1.272, 0.291, 1.535, base + 0.104, 2.619, iron);
                ad(14, 0, 2.964, 0.37, w - 0.624, 0.66);
            }
        },
        grey,
        iron,
        3.376,
    );
};

const kiosk = (builder, building, ad) => {
    const {box, metal, lamp, light} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            cladding(builder, 0, 0.112, w, base - 0.181, 3.55, i === 2 ? berry : ash, true);

            if (i === 2) {
                for (const [j, key] of [15, 16, 20].entries()) {
                    const x = ((j - 1) * w) / 3;

                    hut(
                        builder,
                        x,
                        0.229,
                        w / 3 - 0.13,
                        base,
                        3.357,
                        1,
                        grey,
                        [21, 5, 0][j],
                        ad,
                        key,
                    );

                    box(metal, green, x, 3.17, 0.837, w / 3 + 0.017, 0.134, 1.474, 0, 0.158);
                    box(lamp, light(0xff_de_9d), x, 3.07, 1.375, 2.284, 0.034, 0.061);
                }
            } else if (i === 1) {
                buildShutter(builder, 0, 0.216, 3.069, base + 0.102, 2.541, 0xab_9d_98, true);
                ad(20, 0, 3.007, 0.39, 3.162, 0.582);
            } else {
                for (let x = 2.277 - w * 0.5; x < w * 0.5 - 1.386; x += 4.417) {
                    buildShutter(builder, x, 0.195, 1.43, base + 0.103, 2.486, iron);
                }

                buildCondenser(builder, 0.241, 3.147, 0.204);
            }
        },
        iron,
        tin,
        3.562,
    );
};

const transformer = (builder, building) => {
    const {box, metal, matte, rod} = builder;
    const brick = 0xa9_43_2a;

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            const end = i % 2 === 0;
            box(matte, brick, 0, 3.304, 0.058, w, 0.767, 0.195);
            box(matte, 0x82_3c_2d, 0, 3.711, 0.083, w + 0.179, 0.087, 0.256);

            if (end) {
                const shape = t => [w * t * 0.5, 3.746 + 0.853 * (1 - t * t), 0.091];

                if (i === 2) {
                    const edge = [];

                    for (let j = 0; j <= 16; j++) {
                        const [x, y] = shape(j / 8 - 1);

                        edge.push([
                            [x, y + 0.018, -9.542],
                            [x, y + 0.018, 0.161],
                        ]);
                    }

                    builder.skin(metal, 0x72_45_3a, edge);
                }

                let prev;

                for (let j = 0; j <= 16; j++) {
                    const a = shape(j / 8 - 1);

                    if (prev) {
                        builder.skin(matte, brick, [
                            [
                                [prev[0], 3.522, 0.091],
                                [a[0], 3.522, 0.091],
                            ],
                            [prev, a],
                        ]);

                        rod(metal, 0x62_3d_32, prev, a, 0.111, 0.094);
                    }

                    prev = a;
                }

                if (i === 2) {
                    for (const d of [-1, 1]) {
                        const x = d * 1.229;
                        buildShutter(builder, x, 0.081, 2.08, base + 0.087, 2.381, 0x70_6f_6b);
                        box(metal, 0x49_3b_33, x, 2.924, 0.132, 2.017, 0.781, 0.091);

                        for (let l = 0; l < 7; l++) {
                            box(
                                metal,
                                0x70_58_4a,
                                x,
                                2.589 + 0.107 * l,
                                0.198,
                                2.071,
                                0.049,
                                0.093,
                            );
                        }

                        box(
                            matte,
                            yellow,
                            x + 0.839 * d,
                            1.658,
                            0.263,
                            0.145,
                            0.145,
                            0.038,
                            0,
                            0,
                            0.775,
                        );

                        box(matte, 0xf5_eb_ca, x + 0.838 * d, 1.459, 0.254, 0.211, 0.12, 0.038);
                    }
                }
            } else {
                box(metal, tin, 0, 2.521, 0.095, w - 0.263, 0.385, 0.079);

                for (const x of [-3.48, 2.586]) {
                    buildShutter(builder, x, 0.119, 1.138, base + 0.122, 2.164, ash);
                    box(metal, iron, x, 2.744, 0.099, 1.062, 0.653, 0.181);

                    for (let j = 0; j < 5; j++) {
                        box(metal, ash, x, 2.542 + j * 0.099, 0.203, 1.118, 0.053, 0.092);
                    }
                }

                buildRainPipe(builder, -w * 0.5 + 0.247, 3.739, 0.176);
            }
        },
        brick,
        0x6a_48_3d,
        3.709,
    );
};

export const buildBolshevoStationLane = (builder, building) => {
    if (building.id === 5767) {
        return transformer(builder, building);
    }

    const ad = buildStoreStrips(builder, 'sLane', titles);

    if (building.id === 5766) {
        workshops(builder, building, ad);
    } else if (building.id === 5776) {
        cafe(builder, building, ad);
    } else {
        kiosk(builder, building, ad);
    }
};
