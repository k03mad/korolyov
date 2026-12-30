import {
    buildBalconies,
    buildCondenser,
    buildEntrance,
    addAddressPlate,
    buildPlinth,
    buildRainPipe,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {
    kostinoLongBlocks,
    kostinoParkFacingBlocks,
    kostinoCouncilWings,
} from './palace-quarter-plan.js';

const {PI} = Math,
    half = PI * 0.5,
    sides = [-1, 1];

const chalk = 0xf8_f8_ef;
const slab = 0xde_db_d2;
const iron = 0x42_46_4a;
const smoke = 0x6d_6a_63;
const ink = 0x24_37_55;
const red = 0x99_35_33;
const orange = 0xe6_8c_3b;
const sage = 0x87_b1_65;
const cream = 0xed_e4_d9;

const blue = 0x27_69_aa,
    yellow = 0xff_d1_2d;

const awning = (builder, x, y, z, w, d, col) => {
    const {rod, metal} = builder;
    const arch = t => [x + w * 0.5 * Math.sin(t), y + 0.598 * Math.cos(t)];

    for (let i = 0; i < 12; i++) {
        const a = PI * (i / 12 - 0.5),
            b = a + PI / 12;

        const a0 = arch(a),
            a1 = arch(b);

        builder.skin(metal, col, [
            [
                [...a0, z],
                [...a1, z],
            ],
            [
                [...a0, z + d],
                [...a1, z + d],
            ],
        ]);

        for (const n of [0, d * 0.5, d]) {
            rod(metal, ink, [...a0, z + n], [...a1, z + n], 0.046);
        }

        if (i % 3 === 0) {
            rod(metal, ink, [...a0, z], [...a0, z + d], 0.034);
        }
    }

    for (const s of sides) {
        rod(metal, ink, [x + s * w * 0.5, y - 0.602, z], [x + s * w * 0.5, y, z + d], 0.048);
    }
};

const transformer = builder => {
    const w = 7.833;
    const d = 7.475;
    builder.box(builder.matte, 0x93_91_8a, 0, 1.138, 0, w, 3.389, d);
    buildTowerRoof(builder, w + 0.079, d + 0.118, 3.016, 0.631, false);

    for (const s of sides) {
        builder.pose(0, 0, s * d * 0.5, s === 1 ? 0 : PI, () => {
            builder.box(builder.metal, 0x57_72_61, 0, 1.211, 0.069, 5.831, 2.41, 0.138);

            for (const x of [-1.44, 1.44]) {
                builder.box(builder.metal, 0x30_44_38, x, 1.8, 0.156, 1.674, 0.61, 0.039);

                builder.box(
                    builder.metal,
                    0xf5_c5_2c,
                    x,
                    1.112,
                    0.156,
                    0.23,
                    0.23,
                    0.043,
                    0,
                    0,
                    0.785,
                );

                for (let i = 0; i < 6; i++) {
                    builder.box(
                        builder.metal,
                        0x71_80_75,
                        x,
                        1.532 + i * 0.106,
                        0.191,
                        1.672,
                        0.044,
                        0.063,
                    );
                }
            }
        });
    }
};

const electricity = builder => {
    const {box, metal} = builder;
    box(builder.porcelain, 0xb6_ab_a9, 0, 1.969, 0.091, 2.178, 2.788, 0.177);
    box(metal, 0x5b_39_31, 0, 1.737, 0.223, 1.682, 2.567, 0.114);

    for (let i = 0; i < 4; i++) {
        box(
            builder.granite,
            0xb7_af_9e,
            0,
            0.407 - 0.16 * i,
            0.403 + i * 0.347,
            2.962,
            0.226,
            0.84,
        );
    }

    awning(builder, 0, 2.887, 0.123, 2.819, 1.655, 0xaf_61_2e);
    box(builder.matte, 0xfb_ef_e3, -1.778, 1.932, 0.111, 1.083, 0.478, 0.103);
    builder.panel(builder.letters('ВХОД'), red, -1.778, 1.933, 0.179, 0.972, 0.331);

    buildChannelLetters(
        builder,
        'ЭЛЕКТРИКА',
        9.072,
        3.396,
        0.185,
        8.018,
        0.666,
        0xff_dc_13,
        0x39_29_0f,
        0.104,
        1.09,
    );

    builder.line(
        metal,
        yellow,
        [
            [9.443, 2.951, 0.176],
            [8.915, 2.078, 0.176],
            [9.481, 2.122, 0.176],
            [9.051, 1.285, 0.176],
        ],
        0.173,
        0.132,
    );

    for (const x of [3.26, 6.177, 11.947, 14.912]) {
        box(builder.matte, 0xea_ea_e5, x, 2.112, 0.087, 1.883, 1.811, 0.146);
        box(builder.glass, 0x6a_74_70, x, 2.112, 0.168, 1.764, 1.713, 0.074);

        for (let i = -6; i <= 6; i++) {
            box(metal, 0xde_de_cd, x + 0.14 * i, 2.113, 0.217, 0.024, 1.734, 0.029);
        }

        for (let j = 0; j < 4; j++) {
            box(metal, 0xde_de_cd, x, 1.413 + j * 0.463, 0.214, 1.852, 0.034, 0.027);
        }
    }
};

const homes = (builder, building) => {
    const count = building.id === 2866 ? 3 : 4,
        east = building.id === 5125;

    let wall;

    if (building.id === 2865) {
        wall = 0xe9_d9_b8;
    } else {
        wall = building.id === 2866 ? 0xd4_c0_a5 : 0xdb_c7_a8;
    }

    let under;

    if (east) {
        under = 0xb7_be_bd;
    } else {
        under = building.id === 2863 ? 0xd1_87_71 : 0xe4_99_87;
    }

    const getFronts = () => {
        if (building.id === 2863) {
            return [1, 3];
        }

        return building.id === 2866 ? [2, 4] : [1, 4];
    };

    buildLowRiseHouse(builder, building, {
        sections: count,
        lower: under,
        color: wall,
        brick: building.id === 2863 ? wallFinish.slab : wallFinish.silicate,
        liner: east ? 0x91_3e_35 : 0x6e_45_3a,
        base: 0.614,
        backs: east ? [1, 5] : [1],
        fronts: getFronts(),
        door: east ? 0x58_39_26 : 0x35_46_52,
        shutters:
            building.id === 2863
                ? [
                      [1, 1, 2, 1],
                      [1, 1, 1, 1],
                      [0, 2, 1, 0],
                      [1, 3, 0, 3],
                  ]
                : undefined,
        roof: {lift: building.id === 2866 ? 1.217 : 1.04, tint: 0x68_5f_5b},
        paintedRails: [0x63_66_61, 0x70_67_55, 0xb3_90_63, 0x3e_58_55],
    });

    if (east) {
        builder.pose(19.384, 0, -building.l * 0.5, PI, () => electricity(builder));
    }
};

const stairBay = (builder, x, z, w, s, front, seed) => {
    const h = 2.835;
    const base = 0.586;
    const dy = base + h;
    const rows = 16;
    const y = base + h * 17;
    const {box, matte} = builder;
    const side = w * 0.5;
    const axis = position => x + s * position;

    const cell = (
        at,
        width,
        color,
        n,
        window,
        height = 1.503,
        kind = wallStyle.panel,
        depth = 0,
    ) => {
        buildElevation(builder, {
            w: width,
            x: axis(at),
            z: z + depth,
            base: dy,
            h,
            n,
            rows,
            width: window,
            height,
            tile: wallFinish.painted,
            kind,
            color,
            seed: seed + at * 0.162,
        });
    };

    const main = w * 0.311;
    const wing = w * 0.227;
    const sideLight = w * 0.238;
    const balcony = w - main - wing - sideLight;
    cell(main * 0.5, main, orange, 1, main * 0.736, front ? 0.897 : 1.523, wallStyle.flat, 0.041);
    cell(main + wing * 0.5, wing, orange, 1, wing * 0.632, 1.528, wallStyle.flat);
    cell(main + wing + balcony * 0.5, balcony, slab, 1, 1.46);
    cell(w - sideLight * 0.5, sideLight, cream, 1, 1.332, 1.473, wallStyle.panel);

    buildBalconies(builder, {
        x: axis(main + wing + balcony * 0.5),
        z,
        w: balcony - 0.051,
        n: 2,
        base: dy,
        h,
        rows,
        depth: front ? 1.052 : 1.196,
        seed: seed + 0.531,
        color: slab,
        tile: wallFinish.tile,
        kind: wallStyle.balcony,
        band: 0xad_a9_9f,
    });

    for (const pos of [main, main + wing, w - 0.043]) {
        box(matte, 0xad_a4_95, axis(pos), 0.5 * (y + dy), z + 0.029, 0.062, y - dy, 0.081);
    }

    for (let k = 0; k < rows; k++) {
        const pane = dy + (k + 0.5) * h;
        const edge = front ? 0.362 : 0.218;

        for (const d of sides) {
            box(
                matte,
                slab,
                axis(main + wing * 0.5),
                pane + 0.5 * (h - edge) * d,
                z + 0.044,
                wing,
                edge,
                0.063,
            );
        }

        if (front) {
            box(
                matte,
                0xf9_e6_d6,
                axis(main * 0.5),
                pane - 0.517,
                z + 0.139,
                main * 0.741,
                0.082,
                0.211,
            );

            if (k % 4 === 2) {
                box(matte, 0xb3_ad_a0, axis(side), pane - 0.91, z + 0.117, 0.31, 0.405, 0.148);
            }
        }
    }

    if (seed % 0.77 > 0.286) {
        buildCondenser(builder, axis(main * 0.776), dy + 4.332, z + 0.152);
    }
};

const panels = (builder, x, z, a, w, d, n, seed) => {
    builder.pose(x, 0, z, a, () => {
        const h = 2.835,
            top = 0.586 + 17 * h;

        const {box, metal, matte} = builder;
        const step = w / n;
        buildTowerRoof(builder, w, d, top + 0.543, seed, false);

        for (const s of sides) {
            const tail = s * d * 0.5;
            const front = s < 0;

            builder.pose(0, 0, tail, front ? PI : 0, () => {
                buildPlinth(builder, w, 0, 0.586, -1.338, 0x75_69_61);

                for (let j = 0; j < n; j++) {
                    const mid = (j + 0.5 - n * 0.5) * step;
                    const v = seed + j * 0.817;

                    buildElevation(builder, {
                        w: step,
                        x: mid,
                        base: 0.586,
                        h,
                        n: 9,
                        width: 1.455,
                        height: 1.481,
                        tile: wallFinish.slab,
                        kind: wallStyle.flat,
                        color: slab,
                        seed: v,
                    });

                    for (const k of sides) {
                        stairBay(builder, mid, 0, step * 0.5, k, front, v + k * 0.137);
                    }

                    box(matte, slab, mid, top + 0.235, 0.04, step, 0.548, 0.178);
                    box(matte, 0x99_97_8c, mid, top + 0.559, 0.026, step, 0.132, 0.276);

                    if (!front) {
                        continue;
                    }

                    const xx = x - mid * Math.cos(a) - tail * Math.sin(a),
                        zz = z - mid * Math.sin(a) + tail * Math.cos(a);

                    const b = builder.ground(xx, zz);

                    buildEntrance(builder, mid, 0.029, b, {
                        color: sage,
                        door: 0x4c_60_37,
                        index: j + 1,
                        posts: false,
                    });

                    for (const k of sides) {
                        box(matte, sage, mid + k * 1.824, b + 1.481, 0.837, 1.224, 3.178, 1.916);
                    }

                    box(metal, 0xab_a9_a4, mid, b + 3.031, 1.627, 6.067, 0.425, 3.566);
                    box(metal, 0xd5_d4_ce, mid, b + 3.222, 1.641, 6.107, 0.11, 3.592);
                    box(matte, 0xdc_da_d4, mid, top + 1.628, -d * 0.462, 6.438, 2.943, 4.432);
                    box(metal, iron, mid, top + 3.153, -d * 0.462, 6.733, 0.182, 4.651);

                    if (!j) {
                        addAddressPlate(
                            builder,
                            'Дворцовый проезд',
                            '4',
                            mid + 4.641,
                            b + 2.768,
                            0.129,
                        );
                    }
                }
            });

            builder.pose(s * w * 0.5, 0, 0, -s * half, () => {
                buildPlinth(builder, d, 0, 0.586, -1.29, 0x75_69_61);

                buildElevation(builder, {
                    w: d,
                    base: 0.586,
                    h,
                    n: 3,
                    rows: 17,
                    color: slab,
                    width: 0,
                    kind: wallStyle.panel,
                    tile: wallFinish.slab,
                    seed,
                });

                box(matte, slab, 0, top + 0.217, 0.026, d, 0.564, 0.19);

                for (const innerX of [-d * 0.319, d * 0.319]) {
                    box(metal, 0xaa_b0_ad, innerX, top * 0.5, 0.087, 0.094, top, 0.094);
                }
            });
        }
    });
};

const dvortsovy = (builder, building) => {
    for (const [i, t] of kostinoLongBlocks.entries()) {
        panels(builder, ...t, building.seed + 0.27 * i);
    }

    // в угловых стыках корпуса смыкаются узкими глухими участками
    for (const s of sides) {
        builder.pose(54.911 * s, 0, 13.269, -s * 0.396, () => {
            builder.box(builder.plaster, slab, 0, 24.592, 0, 2.767, 49.683, 2.743);

            for (let i = 0; i < 17; i++) {
                builder.box(
                    builder.metal,
                    0x9b_97_92,
                    0,
                    0.536 + 2.835 * i,
                    1.411,
                    2.846,
                    0.064,
                    0.076,
                );
            }
        });
    }
};

const television = (builder, building) => {
    const {box, metal} = builder;

    const {w} = building,
        d = building.l,
        top = 8.811;

    for (const s of sides) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildPlinth(builder, w, 0, 0.476, -0.828, 0xab_a2_9c);

            buildElevation(builder, {
                w,
                base: 0.476,
                h: 4.134,
                n: 9,
                rows: 2,
                color: 0xe8_e8_df,
                tile: wallFinish.stucco,
                width: 1.852,
                height: 2.219,
                kind: wallStyle.sash,
                seed: 0.18,
            });

            if (s > 0) {
                buildShopBay(builder, w * 0.331, 0.123, 3.294, 0.235, 2.973, {
                    door: 1,
                    n: 3,
                    depth: 1.231,
                });

                for (let i = 0; i < 2; i++) {
                    box(
                        builder.granite,
                        0xa7_a4_9f,
                        w * 0.331,
                        0.18 - i * 0.14,
                        0.458 + 0.46 * i,
                        3.817,
                        0.126,
                        0.936,
                    );
                }

                for (const h of [2.611, 5.176, 7.782, 9.811]) {
                    box(builder.matte, 0x88_71_54, -4.593, h, 0.907, 20.781, 0.101, 1.366);
                }

                for (let j = 0; j <= 8; j++) {
                    const x = -14.822 + 2.554 * j;

                    for (const z of [0.324, 1.672]) {
                        box(metal, 0x35_4b_77, x, 5.134, z, 0.072, 10.601, 0.072);
                    }

                    for (const h of [2.637, 5.261, 7.835, 9.843]) {
                        box(metal, 0x36_4c_79, x, h, 0.953, 0.072, 0.062, 1.624);
                    }

                    if (j < 8) {
                        for (const y of [0, 5.232]) {
                            builder.rod(
                                metal,
                                smoke,
                                [x, y, 1.628],
                                [x + 2.553, y + 2.566, 1.628],
                                0.059,
                            );
                        }
                    }
                }
            }
        });

        builder.pose(s * w * 0.5, 0, 0, -s * half, () => {
            buildPlinth(builder, d, 0, 0.476, -0.828, 0xab_a2_9c);

            buildElevation(builder, {
                w: d,
                base: 0.476,
                h: 4.134,
                n: 4,
                rows: 2,
                color: chalk,
                tile: wallFinish.silicate,
                width: 1.578,
                height: 2.219,
                kind: wallStyle.sash,
                seed: 0.624,
            });
        });
    }

    buildTowerRoof(builder, w, d, top, 0.527, false);

    for (const y of [9.237, 9.858]) {
        box(metal, 0xd6_d2_c9, 7.134, y, -4, 0.329, 0.189, 0.437);
    }

    builder.drum(metal, smoke, 7.134, 12.832, -4, 0.117, 8.539, 0.066, 7);
    builder.orb(builder.lamp, 0xff_3f_19, 7.134, 17.114, -4, 0.097, 0.097, 0.097, 6);
};

const skyLake = builder => {
    const {box, metal, matte} = builder;
    const sun = 0xff_d9_48;
    const steel = 0x78_98_b8;
    const frame = 0x50_6e_8d;
    box(metal, frame, 0, 1.746, 0.092, 15.955, 4.157, 0.454);

    for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.995;

        for (let j = 0; j < 4; j++) {
            const colour = i < 1 || i > 13 || j === 0 || j === 3 ? steel : 0xee_e4_c6;
            box(matte, colour, x, 0.245 + j * 0.891, 0.367, 0.982, 0.882, 0.109);
        }
    }

    buildShopBay(builder, -4.587, 0.502, 2.526, 0.072, 2.903, {
        door: 1,
        n: 3,
        frame: chalk,
        doorFrame: sun,
        tint: 0x8c_ab_ae,
        depth: 2.178,
    });

    box(metal, steel, -4.59, 3.126, 0.651, 3.034, 0.514, 0.697);

    const poster = builder.graphic('школьная форма · Дзержинского', 716, 187, (ctx, w, h) => {
        ctx.fillStyle = '#efe5df';
        ctx.fillRect(0, 0, w, h);

        // платья, юбки и пиджаки на витрине
        for (let i = 0; i < 14; i++) {
            const x = 27 + i * 51;
            ctx.save();
            ctx.translate(x, 25);
            ctx.fillStyle = i % 3 ? '#1e2f46' : '#801838';
            ctx.beginPath();
            ctx.moveTo(-20, 17);
            ctx.lineTo(-7, 1);
            ctx.lineTo(7, 1);
            ctx.lineTo(21, 17);
            ctx.lineTo(14, 46);
            ctx.lineTo(12, 66);
            ctx.lineTo(i % 2 ? 25 : 14, 127);
            ctx.lineTo(i % 2 ? -21 : -13, 127);
            ctx.lineTo(-12, 63);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fff9ef';
            ctx.beginPath();
            ctx.moveTo(-11, 7);
            ctx.lineTo(10, 7);
            ctx.lineTo(0, 49);
            ctx.fill();
            ctx.fillStyle = '#ad2735';
            ctx.fillRect(-3, 15, 6, 18);
            ctx.restore();
        }
    });

    for (const x of [-1.785, 4.321]) {
        builder.panel(poster, 0xff_ff_ff, x, 1.596, 0.449, x < 0 ? 2.978 : 5.282, 1.506);
    }

    box(metal, steel, 0, 3.591, 0.431, 16.176, 0.843, 0.227);

    for (const y of [3.179, 3.974]) {
        box(metal, sun, 0, y, 0.561, 16.197, 0.078, 0.099);
    }

    buildChannelLetters(
        builder,
        'Sky Lake',
        0.418,
        3.633,
        0.577,
        4.872,
        0.584,
        0x24_3b_80,
        0xe6_a2_24,
        0.096,
    );

    for (const s of sides) {
        for (const j of [0, 1, 2]) {
            const wave = Array.from({length: 14}, (_, i) => [
                0.463 + 3.839 * s + (i - 6.5) * 0.133,
                3.725 - j * 0.139 + 0.054 * Math.sin(0.768 * i),
                0.603,
            ]);

            builder.line(metal, [chalk, blue, red][j], wave, 0.114, 0.081);
        }
    }
};

const clinic = builder => {
    const {box, matte, metal} = builder;
    box(matte, 0xea_ea_e6, 0, 1.619, 0.078, 27.96, 4.102, 0.242);

    for (let j = 0; j < 14; j++) {
        box(metal, 0xd1_d3_d4, 0, 0.266 * j, 0.224, 27.988, 0.015, 0.04);
    }

    buildShopBay(builder, -8.972, 0.277, 4.034, 0.239, 2.37, {
        door: 1,
        n: 4,
        frame: chalk,
        depth: 1.829,
    });

    for (const x of [-5.317, -2.496, 1.479, 5.791, 9.037, 11.657]) {
        box(builder.glass, 0x59_74_8c, x, 1.767, 0.27, 2.129, 1.452, 0.077);

        for (const s of sides) {
            box(matte, chalk, x + s * 1.04, 1.767, 0.327, 0.088, 1.49, 0.072);
            box(matte, chalk, x, 1.767 + s * 0.726, 0.347, 2.235, 0.09, 0.089);
        }

        box(matte, chalk, x, 1.767, 0.328, 0.079, 1.507, 0.074);
    }

    awning(builder, -8.949, 2.66, 0.294, 2.977, 2.939, blue);

    for (const s of sides) {
        box(metal, blue, -8.935 + s * 1.411, 1.263, 3.21, 0.09, 2.937, 0.09);
    }

    for (let j = 0; j < 2; j++) {
        box(
            builder.granite,
            0xb7_af_9e,
            -8.953,
            0.174 - 0.13 * j,
            1.316 + j * 0.659,
            2.861,
            0.262,
            2.483,
        );
    }

    box(matte, chalk, 2.158, 3.231, 0.352, 12.274, 0.907, 0.244);

    buildChannelLetters(
        builder,
        'Инденто',
        -1.602,
        3.253,
        0.51,
        4.211,
        0.426,
        red,
        0x62_36_3a,
        0.062,
    );

    buildChannelLetters(
        builder,
        'СТОМАТОЛОГИЯ',
        4.438,
        3.218,
        0.534,
        6.874,
        0.45,
        blue,
        ink,
        0.058,
    );

    buildCondenser(builder, 8.243, 3.117, 0.391);
    buildCondenser(builder, -5.612, 3.118, 0.391);
};

const police = builder => {
    const {box, metal, matte} = builder;
    box(metal, 0x66_34_31, 0, 1.656, 0.336, 5.022, 3.917, 0.847);
    box(matte, 0xc0_a5_97, 0, 3.632, 0.767, 5.339, 0.261, 1.635);

    buildShopBay(builder, 0, 0.892, 2.686, 0.344, 2.732, {
        door: 1,
        n: 3,
        frame: 0x38_2a_2a,
        tint: 0x39_34_34,
        depth: 1.88,
    });

    for (let i = 0; i < 3; i++) {
        box(builder.granite, smoke, 0, 0.283 - i * 0.136, 1.115 + 0.244 * i, 3.21, 0.19, 0.516);
    }

    box(matte, chalk, 0, 3.071, 0.863, 3.213, 0.78, 0.137);
    builder.panel(builder.letters('КОСТИНСКИЙ ОТДЕЛ'), ink, 0, 3.237, 0.948, 2.886, 0.244);
    builder.panel(builder.letters('ПОЛИЦИИ'), ink, 0, 2.929, 0.948, 1.562, 0.272);
    box(metal, red, 1.976, 1.922, 0.831, 0.827, 0.744, 0.077);
    builder.panel(builder.letters('МВД'), 0xff_eb_b2, 1.977, 1.963, 0.888, 0.662, 0.34);
    builder.rod(metal, iron, [1.912, 3.769, 0.786], [1.912, 5.946, 1.476], 0.051);

    for (const i of [0, 1, 2]) {
        builder.skin(
            matte,
            [chalk, blue, red][i],
            [0, 1].map(k =>
                Array.from({length: 8}, (_, j) => {
                    const h = (i + k) * 0.249;

                    return [
                        1.915 - j * 0.173,
                        5.936 - h - j * 0.031,
                        1.491 + 0.146 * Math.sin(j * 1.28) - 0.304 * h,
                    ];
                }),
            ),
        );
    }
};

const instituteWing = builder => {
    const {box, metal, matte} = builder;
    box(matte, chalk, 0, 1.654, 0.093, 16.838, 3.88, 0.216);
    box(metal, 0x93_26_2b, -3.895, 3.284, 0.491, 9.049, 0.101, 0.872, 0, 0.116);
    box(metal, 0x64_47_3d, 0, 1.445, 0.267, 1.551, 2.525, 0.134);
    box(metal, 0xa6_96_83, 0, 2.784, 0.714, 2.092, 0.133, 1.172, 0, 0.153);

    for (let i = 0; i < 4; i++) {
        box(builder.granite, smoke, 0, 0.412 - i * 0.142, 0.527 + i * 0.274, 2.368, 0.218, 0.647);
    }

    box(matte, 0xe9_bf_32, 2.675, 3.094, 0.262, 5.874, 0.791, 0.119);

    buildChannelLetters(
        builder,
        'АВТОШКОЛА',
        2.677,
        3.107,
        0.388,
        5.188,
        0.493,
        0x22_5d_91,
        0x1d_43_73,
        0.084,
        1.21,
    );

    addAddressPlate(builder, 'Дзержинского', '24/2', 6.768, 2.678, 0.253);
};

const kostinoHall = builder => {
    const {box, matte, metal} = builder;

    for (const [j, [l, b, r, f, top]] of kostinoCouncilWings.entries()) {
        const rose = j === 4;
        const w = r - l;
        const d = f - b;
        const base = rose ? 0.496 : 0.63;

        let colour;

        if (j === 4) {
            colour = 0xd8_97_ae;
        } else if (j === 2 || j === 5) {
            colour = 0xc9_9c_73;
        } else {
            colour = j === 1 ? 0xc1_98_82 : 0xb8_aa_a0;
        }

        const step = (top - base - 0.473) * 0.25;

        builder.pose((l + r) * 0.5, 0, (b + f) * 0.5, 0, () => {
            buildTowerRoof(builder, w, d, top, j * 0.523, false);

            for (let i = 0; i < 4; i++) {
                const side = i % 2,
                    span = side ? d : w;

                const n = Math.max(2, Math.round(span / (j === 1 ? 3.781 : 3.869)));
                const a = -half * i;

                const hidden =
                    ((j === 5 || j === 4) && i === 2) || (j === 1 && i === 0) || (j === 3 && side);

                if (hidden) {
                    continue;
                }

                const plain = j < 3 && i === 2;

                builder.pose(
                    Math.round(-Math.sin(a)) * w * 0.5,
                    0,
                    Math.round(Math.cos(a)) * d * 0.5,
                    a,
                    () => {
                        buildPlinth(builder, span, 0, base, -0.739, 0x75_69_60);
                        const bare = (j === 4 && i === 0) || plain;
                        const tint = rose && i === 0 ? 0xd6_a3_b2 : colour;

                        const face = {
                            w: span,
                            h: step,
                            n,
                            width: bare ? 1.614 : 2.527,
                            height: 1.833,
                            tile: wallFinish.silicate,
                            kind: plain ? wallStyle.vacant : wallStyle.transom,
                            color: tint,
                            seed: j * 0.354 + i * 0.412,
                        };

                        const panel = (i === 0 && j >= 4) || (i === 1 && (j === 2 || j === 5));

                        buildElevation(builder, {
                            ...face,
                            base,
                            rows: 1,
                            width: panel ? 0 : face.width,
                        });

                        buildElevation(builder, {...face, base: base + step, rows: 3});

                        buildElevation(builder, {
                            ...face,
                            base: base + step * 4,
                            h: 0.496,
                            width: 0,
                        });

                        box(metal, smoke, 0, top - 0.021, 0, span + 0.16, 0.135, 0.283);

                        if (j === 0 || j === 2 || j === 4 || j === 5) {
                            buildRainPipe(builder, span * 0.5 - 0.182, top, 0.172);
                        }

                        if (j === 4 && i === 0) {
                            builder.pose(-1.11, 0, 0, 0, () => police(builder));
                        }

                        if (j === 5 && i === 0) {
                            instituteWing(builder);
                        }

                        if (j === 5 && i === 1) {
                            builder.pose(0.156, 0, 0, 0, () => clinic(builder));
                        }

                        if (j === 2 && i === 1) {
                            builder.pose(9.411, 0, 0, 0, () => skyLake(builder));

                            for (let k = 0; k < 5; k++) {
                                const x = -17.228 + k * 3.745;
                                box(matte, 0x49_33_23, x, 2.093, 0.052, 2.507, 1.879, 0.132);

                                box(
                                    builder.glass,
                                    0x42_3e_38,
                                    x,
                                    2.093,
                                    0.143,
                                    2.398,
                                    1.816,
                                    0.072,
                                );

                                for (let loopRow = -5; loopRow <= 5; loopRow++) {
                                    box(
                                        metal,
                                        iron,
                                        x + loopRow * 0.221,
                                        2.093,
                                        0.208,
                                        0.032,
                                        1.854,
                                        0.027,
                                    );
                                }

                                box(metal, iron, x, 2.093, 0.222, 2.416, 0.041, 0.045);
                            }

                            buildCondenser(builder, -6.244, 8.681);
                            buildCondenser(builder, 3.335, 4.28);
                        }
                    },
                );
            }
        });
    }
};

export const registerKostinoPalaceQuarterBuildings = block => {
    for (const [id, turn] of kostinoParkFacingBlocks) {
        block(id, homes, turn, 1131);
    }

    block(2818, dvortsovy, 0, 2186);
    block(2860, television, 0, 946);
    block(5132, kostinoHall, 0, 1519);
    block(5143, transformer, 0, 594);
};
