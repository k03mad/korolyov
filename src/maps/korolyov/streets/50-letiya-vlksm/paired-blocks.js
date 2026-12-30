import {
    buildCondenser,
    buildTowerRoof,
    buildEntrance,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRibbonBalconies} from '../../../../city/architecture/apartments/ribbon-balconies.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {getAngledBlockLayout, ANGLED_BLOCK_FLOOR_HEIGHT} from './angled-blocks-plan.js';

const {PI} = Math;
const zinc = 0x9c_a1_a1;
const trim = 0xaf_a9_9c;
const soot = 0x46_43_44;
const h = ANGLED_BLOCK_FLOOR_HEIGHT;
const base = 0.948;
const crown = base + h * 16;
const top = crown + 1.972;

const flank = (builder, part, peach, seed) => {
    const {w, d, side} = part;
    const {box, pose, concrete, metal} = builder;
    const end = side * w * 0.5;

    pose(end, 0, 0, -side * PI * 0.5, () => {
        const slab = 0xbe_b9_ad;
        box(concrete, peach ? 0x93_87_78 : 0x93_8f_86, 0, 0.098, 0, d + 0.014, 1.71, 0.136);
        const col = peach ? 0xc6_ba_aa : 0xd9_d3_c7;
        const width = d / 5;

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * width;
            const center = i === 2;

            buildElevation(builder, {
                w: width + 0.002,
                x,
                h,
                base,
                rows: 16,
                seed: seed + 0.1531 * i,
                kind: wallStyle.grout,
                width: center ? 1.513 : 0,
                height: 1.482,
                tile: center ? wallFinish.concrete : wallFinish.chip,
                color: center ? 0xb7_af_9f : col,
            });
        }

        buildElevation(builder, {
            w: d,
            h: top - crown,
            base: crown,
            seed: seed + 0.33,
            kind: wallStyle.grout,
            tile: wallFinish.chip,
            width: 0,
            n: 5,
            color: col,
        });

        for (const s of [-1, 1]) {
            box(
                concrete,
                slab,
                s * width * 0.5,
                (top + base) * 0.5,
                0.034,
                0.113,
                top - base,
                0.129,
            );
        }

        if (peach && side < 0) {
            addAddressPlate(builder, 'проспект Королёва', '18/6', d * 0.287, 3.669);
        }

        for (const k of side > 0 ? [2, 7, 9, 13] : [3, 8, 11]) {
            buildCondenser(
                builder,
                (k % 2 ? 1 : -1) * 1.311,
                base + h * k + 0.313,
                0.016,
                k % 2 ? -1 : 1,
                0.711,
            );
        }

        if (side < 0) {
            builder.level(211);
            const u = d * 0.5 - 1.024;

            for (const s of [-1, 1]) {
                box(metal, zinc, u * s, 4.285, 0.037, 0.06, 8.666, 0.068);
            }

            builder.level();
        }
    });
};

const stairwell = (builder, building, fold) => {
    const {box, metal, matte, pose, lamp, light} = builder;

    const {
        hinge: [x, z],
        bend,
    } = fold;

    const peach = building.id === 56;
    const t = building.seed;
    const peak = top + (peach ? 1.752 : 2.552);
    const width = peach ? 9.38 : 9.336;
    const span = peach ? 6.702 : 5.936;
    const rear = peach ? 15.519 : 16.42;
    const shade = peach ? 0xa9_a4_97 : 0xcc_c6_b8;
    const center = peach ? -0.604 : 0;

    pose(x, 0, z, bend * 0.5, () => {
        box(matte, 0x78_71_65, 0, peak * 0.5 - 0.236, -8.193, width - 0.35, peak + 0.341, 11.459);
        box(metal, 0x78_78_76, 0, peak - 0.183, -9.41, width + 0.096, 0.217, 14.379);
        // the narrow window above the entrance follows the bisector of the wings
        const well = 2.439;
        const cap = peach ? peak : top + 0.437;
        box(matte, shade, 0, (cap + 3.11) * 0.5, -1.936, well + 0.194, cap - 2.91, 4.292);

        buildElevation(builder, {
            w: well,
            base: base + h,
            rows: 15,
            h,
            z: 0.281,
            width: well - 0.12,
            height: h - 0.305,
            seed: t,
            kind: wallStyle.shaft,
            tile: wallFinish.metal,
            color: 0x8c_8a_83,
        });

        if (peach) {
            box(matte, soot, 0, crown + 1.642, 0.195, well - 0.16, 3.432, 0.087);
            builder.level(331);

            for (let j = 0; j < 14; j++) {
                box(
                    metal,
                    0x94_8a_7b,
                    (j - 6.5) * 0.167,
                    crown + 1.773,
                    0.292,
                    0.039,
                    3.288,
                    0.057,
                );
            }

            builder.level();
        }

        box(metal, 0x70_59_52, 0, cap + 0.037, 0.026, well + 0.37, 0.158, 0.739);

        for (const s of [-1, 1]) {
            box(
                matte,
                trim,
                s * (well * 0.5 + 0.047),
                (cap + 3.316) * 0.5,
                0.214,
                0.137,
                cap - 3.21,
                0.497,
            );
        }

        const y = builder.ground(x, z);

        buildEntrance(builder, 0, 0.09, y, {
            color: peach ? 0xa1_88_6e : 0xa8_a1_90,
            door: 0x31_35_33,
            posts: false,
        });

        for (const s of [-1, 1]) {
            box(matte, 0xb0_a8_91, s * 2.027, 1.444, 0.746, 0.362, 3.201, 1.808);
            box(metal, 0x43_46_48, s * 2.079, 1.997, 1.659, 0.21, 0.337, 0.078);
            box(lamp, light(0xff_cd_83), s * 2.079, 1.961, 1.702, 0.168, 0.165, 0.015);
        }

        box(matte, trim, 0, 3.259, 0.588, 4.731, 0.751, 1.588);
        box(metal, 0x73_66_57, 0, 3.304, 1.515, 4.818, 0.146, 1.611, 0, 0.079);

        addAddressPlate(
            builder,
            'ул. 50-летия ВЛКСМ',
            peach ? '6/18' : building.number,
            0,
            3.582,
            1.465,
        );

        pose(0, 0, -rear, PI, () => {
            const open = width * 0.5;

            box(
                builder.concrete,
                shade,
                0,
                peak * 0.5 - 0.244,
                -1.144,
                width - 0.114,
                peak + 0.36,
                2.184,
            );

            const from = base + h;

            const plate = {
                z: 0.021,
                base: from,
                rows: 16,
                h,
                kind: wallStyle.grout,
                tile: wallFinish.concrete,
                seed: t + 0.078,
                width: 0,
                color: shade,
            };

            for (const s of [-1, 1]) {
                const edge = center + span * 0.5 * s;
                const innerFlank = (width - span) * 0.5 - center * s;
                const innerX = edge + s * innerFlank * 0.5;
                buildElevation(builder, {...plate, x: innerX, w: innerFlank});

                box(
                    builder.concrete,
                    shade,
                    innerX,
                    from * 0.5 - 0.385,
                    0.061,
                    innerFlank,
                    from + 0.786,
                    0.209,
                );

                box(matte, trim, s * (open - 0.08), peak * 0.5, 0.076, 0.24, peak - 0.181, 0.201);
            }

            buildElevation(builder, {
                ...plate,
                x: center,
                w: span,
                z: 0.045,
                kind: wallStyle.shaft,
                width: span - 0.174,
                height: h - 0.343,
                tile: wallFinish.slab,
                color: 0xaa_a7_9d,
                seed: t + 0.396,
            });

            box(
                matte,
                peach ? 0x9c_81_74 : 0xbd_b9_ae,
                center,
                from * 0.5 - 0.45,
                0.045,
                span,
                from + 0.939,
                0.153,
            );

            box(
                matte,
                peach ? 0x7d_66_60 : 0x91_3e_35,
                0,
                0.058,
                0.116,
                width + 0.027,
                1.069,
                0.127,
            );

            if (!peach) {
                box(matte, 0xa9_ac_b4, center, 1.024, 0.118, span, 1.212, 0.101);
                box(matte, 0xb1_5b_3e, center, 2.074, 0.133, span, 0.613, 0.091);
            }

            if (peach) {
                const innerY = from + 15 * h;

                box(
                    matte,
                    0x31_31_36,
                    center,
                    innerY + h * 0.468,
                    0.057,
                    span + 0.106,
                    h * 0.974,
                    0.166,
                );

                builder.level(331);

                for (let i = 0; i < 28; i++) {
                    box(
                        metal,
                        0x8d_80_73,
                        center + ((i - 13.5) * span) / 28,
                        innerY + h * 0.46,
                        0.149,
                        0.044,
                        h * 0.921,
                        0.073,
                    );
                }

                builder.level();
            }

            box(builder.concrete, shade, 0, peak - 0.26, 0.036, width + 0.057, 0.481, 0.21);
            box(metal, 0x5e_59_55, 0, peak + 0.029, 0.062, width + 0.193, 0.088, 0.29);
        });
    });
};

const plumbing = builder => {
    const {metal, box, pose, level, matte, concrete} = builder;

    const x = -34.09,
        y = builder.ground(x, -1.587),
        z = -1.582;

    pose(x, y, z, 0, () => {
        const dark = 0x44_46_4b;
        box(concrete, 0xa8_a2_94, 0, 0.471, 0.784, 6.59, 1.761, 1.787);
        box(matte, 0xea_ab_67, 0, 2.476, 0.151, 6.523, 2.424, 0.521);
        box(metal, 0xe6_e1_d6, 1.684, 2.288, 0.483, 2.676, 2.07, 0.174);
        box(matte, 0xe3_e0_d5, -0.714, 2.334, 0.446, 1.641, 2.31, 0.27);
        box(builder.glass, 0x30_45_50, -0.714, 2.617, 0.59, 1.451, 1.411, 0.038);
        box(metal, soot, 0, 4.532, 0.184, 6.674, 0.991, 0.592);

        buildChannelLetters(
            builder,
            'САНТЕХНИКА',
            0,
            4.504,
            0.552,
            5.592,
            0.586,
            0xf5_ff_ff,
            0xc3_b9_ab,
            0.077,
        );

        box(metal, 0x61_57_48, 0, 3.818, 0.891, 6.879, 0.158, 1.921, 0, 0.077);
        box(metal, 0xe0_de_d8, 0, 3.744, 1.872, 6.946, 0.277, 0.133);

        for (let j = 0; j < 7; j++) {
            const height = 1.301 - j * 0.189;
            box(concrete, 0x92_82_72, 1.947, height * 0.5, 1.807 + j * 0.297, 2.214, height, 0.371);
        }

        for (const side of [-1, 1]) {
            const innerX = 1.943 + 1.063 * side;

            builder.line(
                metal,
                zinc,
                [
                    [innerX, 0.071, 3.671],
                    [innerX, 1.156, 3.671],
                    [innerX, 2.279, 1.69],
                    [innerX, 2.279, 0.27],
                ],
                0.058,
                0.061,
                6,
            );
        }

        level(167);

        for (let j = 0; j < 14; j++) {
            box(metal, 0xa9_a3_9c, 1.684, 1.435 + 0.132 * j, 0.586, 2.634, 0.021, 0.023);
        }

        for (let i = 0; i <= 4; i++) {
            box(metal, dark, -3.124 + i * 0.969, 1.173, 1.757, 0.048, 2.249, 0.063);
        }

        for (let i = 0; i < 5; i++) {
            box(metal, zinc, -1.181, 1.394 + i * 0.22, 1.75, 3.932, 0.039, 0.037);
        }

        for (const s of [-1, 1]) {
            box(metal, 0x70_67_61, 1.947 + s * 0.683, 0.769, 2.753, 0.217, 0.092, 2.573, 0, 0.562);
        }

        level();
    });
};

const slab = (builder, building, part) => {
    const peach = building.id === 56,
        warm = building.id === 2841;

    const {w, d, side, x, z, a} = part;
    const {pose, box, matte} = builder;
    const seed = building.seed + 0.149 * side;

    pose(x, 0, z, a, () => {
        box(matte, 0x64_5d_54, 0, top * 0.5, -0.082, w - 0.229, top - 0.24, d - 3.219);
        buildTowerRoof(builder, w, d, top, seed, false);
        flank(builder, part, peach, seed);

        for (const front of [true, false]) {
            let raw;

            if (front) {
                raw = peach
                    ? [[7, 11], [6], [8, 14], [11], [11], [4]]
                    : [[5], [7], [12], [3, 5, 9], [8, 14], [4]];
            } else {
                raw = [
                    warm ? [5] : [5, 10],
                    peach ? [9, 11] : [4, 14],
                    [2, 4, 5, 7, 9, 10, 12, 13, 14],
                    [],
                    warm ? [12] : [5, 9],
                    [],
                ];
            }

            const air = front
                ? [
                      [[3, -1]],
                      [
                          [7, 1],
                          [9, -1],
                      ],
                      [
                          [3, -1],
                          [7, 1],
                      ],
                      [[8, 1]],
                      [
                          [4, 1],
                          [10, -1],
                      ],
                      [[12, 1]],
                  ]
                : [
                      [
                          [4, -1],
                          [9, -1],
                      ],
                      [[8, 1]],
                      [],
                      [
                          [8, -1],
                          [5, 1],
                          [14, -1],
                      ],
                      [[11, -1]],
                      [[5, 1]],
                  ];

            const sign = front ? 1 : -1;
            const length = w - (front ? 1.182 : 0.579);
            let color;

            if (peach) {
                color = 0xff_d5_aa;
            } else {
                color = warm ? 0xff_f9_f0 : 0xf9_fc_ff;
            }

            pose(side * (w - length) * 0.5, 0, d * 0.5 * sign, front ? 0 : PI, () => {
                buildRibbonBalconies(builder, {
                    w: length,
                    count: 6,
                    h,
                    rows: 16,
                    base,
                    top,
                    seed: seed + (front ? 0.235 : 0),
                    paint: color,
                    interior: peach || warm ? 0xcc_8e_6e : 0xb6_b8_b2,
                    trim: peach ? 0xce_bc_aa : trim,
                    tile: peach ? wallFinish.painted : wallFinish.chip,
                    side: -side * sign,
                    raw,
                    air,
                    depth: 1.291,
                    window: 5.438,
                    balustrade: peach ? 0xcb_97_75 : 0xba_b5_a8,
                    service(id, u, span, rand) {
                        if (!peach || side > 0 || id > 1 || !front) {
                            return false;
                        }

                        buildElevation(builder, {
                            w: span,
                            h,
                            base,
                            seed: rand,
                            tile: wallFinish.squares,
                            z: -0.082,
                            width: 0,
                            color: 0xdf_b2_7d,
                        });

                        if (id === 1) {
                            box(matte, 0x4a_47_41, 1.439, base + 1.229, 0.016, 2.986, 1.486, 0.25);

                            box(
                                builder.glass,
                                0x3a_47_45,
                                1.439,
                                base + 1.277,
                                0.174,
                                2.841,
                                1.333,
                                0.173,
                            );

                            box(
                                builder.metal,
                                0x76_33_44,
                                1.438,
                                base + 2.344,
                                0.232,
                                3.085,
                                0.53,
                                0.296,
                            );

                            builder.panel(
                                builder.letters('СЕРВИС'),
                                0xe7_da_ce,
                                1.438,
                                base + 2.363,
                                0.389,
                                2.387,
                                0.299,
                            );
                        }

                        return true;
                    },
                });

                box(
                    builder.concrete,
                    trim,
                    -side * sign * length * 0.5,
                    (top + base) * 0.5,
                    -1.961,
                    0.183,
                    top - base,
                    4.14,
                );
            });
        }
    });
};

// narrow street information case on the end wall side
const board = builder => {
    const {pose, metal, box} = builder;

    pose(-56.723, builder.ground(-56.723, 5.277), 5.277, PI * 0.5, () => {
        box(metal, 0x26_37_3e, 0, 1.452, 0, 2.814, 2.92, 0.291);
        box(metal, 0x37_48_50, 0, 2.967, 0, 3.056, 0.144, 0.493);

        for (const s of [-1, 1]) {
            box(metal, zinc, s * 1.436, 1.411, 0, 0.053, 3.169, 0.349);
        }

        builder.level(177);

        const paper = builder.graphic('Афиши аллеи', 1280, 944, (ctx, w, canvasHeight) =>
            ctx.drawImage(builder.w.posters, 0, 0, w, canvasHeight),
        );

        for (const [x, k] of [
            [-0.64, 2],
            [0.64, 0],
        ]) {
            const point = (i, j) => [
                x + (i - 0.5) * 1.187,
                0.499 + 2.139 * j,
                0.151,
                (k + i * 0.99 + 0.005) * 0.25,
                0.5025 + 0.495 * j,
            ];

            builder.skin(paper, 0xe2_e1_d8, [
                [point(0, 0), point(1, 0)],
                [point(0, 1), point(1, 1)],
            ]);
        }

        builder.level();
    });
};

export const buildVlksmPairedBlocks = (builder, building) => {
    const plan = getAngledBlockLayout();
    stairwell(builder, building, plan);

    for (const part of plan.sections) {
        slab(builder, building, part);
    }

    if (building.id === 56) {
        plumbing(builder);
        board(builder);
    }
};
