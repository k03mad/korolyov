import {
    buildBalconies,
    buildCondenser,
    buildEntrance,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {buildGreatWallShoppingGallery} from './great-wall-gallery.js';
import {GREAT_WALL_PORTAL, greatWallWings, greatWallVaults} from './great-wall-plan.js';

const {PI} = Math;
const h = 2.842;
const base = 4.204;
const upper = base + h * 11;
const cap = 1.681;
const top = upper + cap;
const d = 6.752;
const soot = 0x5b_57_53;
const iron = 0x48_44_41;

const chalk = 0xdc_e6_e6,
    cold = 0xdb_e3_e1;

const street = 'улица 50-летия ВЛКСМ';

const roof = (builder, building) => {
    const {box, metal, matte, level, line} = builder;
    const {w} = building;
    const material = builder.gravel;
    box(material, 0x70_69_6a, 0, top - 0.189, 0, w, 0.324, d * 2);

    for (const s of [-1, 1]) {
        box(metal, soot, 0, top, d * s, w + 0.184, 0.112, 0.232);
        box(metal, soot, w * 0.5 * s, top, 0, 0.209, 0.118, d * 2);
    }

    for (const wing of greatWallWings) {
        for (const [i, x] of wing.entrances.entries()) {
            box(builder.rubble, 0xbf_b1_a5, x, top + 0.779, -1.385, 4.677, 1.707, 4.329);
            box(matte, 0x42_3e_41, x, top + 1.635, -1.383, 4.881, 0.133, 4.612);

            for (const s of [-1, 1]) {
                box(matte, 0x38_35_3a, x, top + 0.822, -1.385 + s * 2.166, 1.184, 0.489, 0.073);
                box(matte, 0x7d_77_72, x + 4.663 * s, top + 0.364, 0.021, 1.936, 0.842, 2.351);
                box(metal, 0x57_53_4f, x + 4.663 * s, top + 0.809, 0.021, 2.059, 0.124, 2.483);
            }

            if ((i * 3 + wing.i) % 3 === 1) {
                box(metal, 0x74_6e_6c, x, top + 3.098, -0.942, 0.07, 5.612, 0.07);

                line(
                    metal,
                    0x53_4d_48,
                    [
                        [x - 2.389, top + 0.277, -0.924],
                        [x, top + 5.681, -0.931],
                        [x + 2.406, top + 0.277, -0.931],
                    ],
                    0.027,
                );
            }

            level(468);

            for (let j = 0; j < 7; j++) {
                box(
                    metal,
                    0x78_77_77,
                    x + 2.484,
                    top + 0.248 + j * 0.235,
                    -1.374,
                    0.041,
                    0.046,
                    0.621,
                );
            }

            for (const s of [-1, 1]) {
                box(metal, soot, x + 2.488, top + 0.918, -1.374 + 0.309 * s, 0.046, 1.846, 0.045);
            }

            level();
        }
    }

    level(505);

    for (const s of [-1, 1]) {
        const z = s * (d - 0.48);

        for (const y of [0.243, 0.574]) {
            box(metal, 0x70_68_5d, 0, top + y, z, building.w - 0.914, 0.036, 0.034);
        }

        for (let i = 0; i < 101; i++) {
            box(metal, iron, ((i - 50) * (w - 0.916)) / 100, top + 0.297, z, 0.049, 0.663, 0.042);
        }
    }

    level();
};

// a panel bay is seven room modules wide. The gap between stairwells carries four glazed loggias
const storeys = (builder, x, step, k, outside) => {
    const {box, matte} = builder;
    const panel = step / 7;
    const seed = 0.11723 + k * 0.31921 + (outside ? 0.4237 : 0);

    const scheme = {
        tile: wallFinish.lime,
        kind: wallStyle.panel,
        color: outside ? chalk : cold,
        base,
        h,
        rows: 11,
    };

    buildElevation(builder, {
        ...scheme,
        x,
        base: upper,
        rows: 1,
        h: cap,
        n: 7,
        w: step,
        kind: wallStyle.cornice,
        width: 0,
        seed,
    });

    for (const s of [-1, 1]) {
        const common = {...scheme, seed: seed + 0.396 * s};

        if (outside) {
            const u = x + s * 2.5 * panel;

            buildBalconies(builder, {
                x: u,
                z: 0,
                w: 2 * panel - 0.006,
                n: 2,
                depth: 0.823,
                rows: common.rows,
                base: common.base,
                h,
                seed: common.seed,
                color: 0xdf_db_d0,
                sides: false,
                band: 0xaa_a1_9b,
            });

            box(
                matte,
                0xb8_b8_b1,
                u,
                upper + 0.123,
                0.457,
                panel * 2 - 0.019,
                0.181,
                1.042,
                0,
                0.058,
            );
        } else {
            buildElevation(builder, {...common, w: panel, x: x + s * panel * 2, width: 2.036});

            buildElevation(builder, {
                ...common,
                w: panel,
                x: x + s * panel * 3,
                width: 1.393,
                seed: seed + 0.478 * s,
            });
        }

        buildElevation(builder, {
            ...scheme,
            w: panel,
            x: x + s * panel,
            width: 1.483,
            seed: seed + 0.12851 * s,
        });

        if (!outside && k % 3 !== 0) {
            buildCondenser(
                builder,
                x + s * 1.583 * panel,
                base + h * (2.081 + ((k * 5 + s + 3) % 8)),
                0.025,
                s,
            );
        }
    }

    if (outside) {
        buildElevation(builder, {...scheme, w: panel, x, width: 1.427, seed});

        if ((k + 1) % 3) {
            buildCondenser(
                builder,
                x + 1.526,
                base + (2.261 + ((k * 7 + 1) % 8)) * h,
                0.017,
                k % 2 ? 1 : -1,
            );
        }
    } else {
        buildElevation(builder, {
            ...scheme,
            w: panel,
            x,
            width: 1.714,
            height: 1.018,
            kind: wallStyle.stairs,
            seed: seed + 0.623,
        });

        for (let i = 2; i < 11; i++) {
            box(matte, 0x9b_9f_9e, x, base + h * i, 0.019, panel, 0.073, 0.043);
        }
    }
};

const backside = (builder, x, number) => {
    const v = builder.ground(x, -d);
    buildEntrance(builder, -x, 0.053, v, {index: number, door: 0x30_2d_28, color: 0x8e_55_47});

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            0xc3_b8_9f,
            -x + s * 2.319,
            1.622 + v,
            0.186,
            0.234,
            3.376,
            0.393,
        );

        builder.box(
            builder.metal,
            0x77_79_77,
            -x + s * 2.322,
            3.348 + v,
            0.207,
            0.282,
            0.076,
            0.465,
        );
    }

    builder.box(builder.metal, 0x48_47_4a, -x, v + 3.079, 1.158, 5.091, 0.173, 2.422, 0, 0.061);

    if (number === 9) {
        const sign = buildStoreStrips(builder, 'fifty-delivery', ['ozon']);
        sign(0, -x, 2.96 + v, 2.419, 2.54, 0.522);
        sign(0, -x + 1.346, 2.156 + v, 0.392, 1.238, 0.396);
    }

    if ([1, 4, 8, 11, 16].includes(number)) {
        addAddressPlate(builder, street, '5/16', -x - 4.977, 3.423 + v);
    }
};

// chipped ceramic tiles catch a little daylight at the two ends of the passage
const tiles = builder =>
    builder.graphic('porcelain-vault', 1536, 384, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#938579';
        ctx.fillRect(0, 0, w, canvasHeight);
        let seed = 762;

        const noise = () =>
            (seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0) / 4_294_967_296;

        for (let i = 0; i < 128; i++) {
            for (let j = 0; j < 32; j++) {
                const n = noise(),
                    x = i * 12,
                    y = j * 12;

                const grey = i > 42 && i < 52 && j >= 16 && j < 24;
                const tint = grey ? 110 + 17 * n : 62 + 34 * n + (j < 16 ? 4 : -8);
                ctx.fillStyle = `rgb(${tint},${tint - 4},${grey ? tint + 4 : tint - 11})`;
                ctx.fillRect(x + 0.46, y + 0.46, 11.06, 11.06);

                if (n > 0.959) {
                    ctx.fillStyle = 'rgba(216,210,207,.24)';
                    ctx.fillRect(x + 0.46, y + 0.46, 11, 1.316);
                }
            }
        }

        const shade = ctx.createLinearGradient(0, 0, w, 0);

        for (const [a, t] of [
            [0, 0],
            [0.28, 0.354],
            [0.69, 0.404],
            [1, 0.018],
        ]) {
            shade.addColorStop(a, `rgba(9,8,7,${t})`);
        }

        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, w, canvasHeight);
    });

const abutment = (builder, {x, cap: abutmentCap, half, walk}) => {
    const {box, matte, metal, pose, level} = builder;
    const span = 15.611;
    const mid = 1.061;
    const front = mid + span * 0.5;
    const sidewalk = GREAT_WALL_PORTAL - half - 0.562;
    const y = builder.ground(x, 0);
    const floor = y + 0.112;
    const width = GREAT_WALL_PORTAL * 2;
    const wall = tiles(builder);

    box(
        builder.concrete,
        0xa5_a3_9b,
        x,
        (base + abutmentCap) * 0.5,
        mid,
        width + 0.146,
        base - abutmentCap + 0.018,
        span + 0.174,
    );

    box(matte, 0x92_8e_87, x, abutmentCap - 0.015, mid, width, 0.063, span);

    for (const s of [-1, 1]) {
        const u = x + s * half;
        const w = s === walk ? 0.562 : GREAT_WALL_PORTAL - half;
        const xx = u + w * s * 0.5;
        box(matte, 0x88_7e_77, xx, abutmentCap * 0.5 - 0.51, mid, w, abutmentCap + 1.02, span);

        pose(u, 0, mid, s * PI * 0.5, () => {
            const innerHeight = abutmentCap - floor;

            if (s > 0) {
                builder.panel(
                    wall,
                    0xbd_b9_be,
                    0,
                    floor + innerHeight * 0.5,
                    0.014,
                    span,
                    innerHeight,
                );
            } else {
                buildElevation(builder, {
                    w: span,
                    base: -0.952,
                    h: abutmentCap + 0.956,
                    z: 0.012,
                    tile: wallFinish.flaking,
                    color: 0x95_8a_82,
                    width: 0,
                });

                buildElevation(builder, {
                    w: span,
                    base: -0.949,
                    h: floor + 2.598,
                    z: 0.025,
                    tile: wallFinish.render,
                    color: 0x89_90_91,
                    width: 0,
                });

                box(metal, 0x6d_69_66, 0.164, 2.284, 0.043, span - 0.36, 0.034, 0.064);

                for (let i = -1; i <= 1; i++) {
                    box(metal, 0x63_5e_5b, i * 5.347, 2.274, 0.067, 0.051, 0.172, 0.051);
                }

                box(metal, 0x69_67_68, 4.132, floor + 0.841, 0.094, 0.822, 0.59, 0.056);
            }

            box(builder.granite, 0xb8_b0_a7, 0, floor - 0.128, 0.132, span, 0.234, 0.261);
            box(builder.matte, 0x57_52_4c, 0, floor - 0.051, 0.271, span, 0.11, 0.041);
        });

        for (const dir of [-1, 1]) {
            const z = dir > 0 ? front + 0.036 : -d - 0.043;

            pose(xx, 0, z, dir > 0 ? 0 : PI, () => {
                buildElevation(builder, {
                    w,
                    base: -0.872,
                    h: abutmentCap + 0.893,
                    width: 0,
                    tile: dir > 0 ? wallFinish.whiteBrick : wallFinish.render,
                    color: dir > 0 ? 0xb8_a7_92 : 0x99_8e_84,
                });

                box(matte, 0x57_49_46, 0, y + 0.031, 0.036, w, 0.764, 0.085);

                const divider = () => {
                    box(
                        metal,
                        0xa5_a2_9c,
                        0,
                        abutmentCap * 0.5,
                        0.077,
                        0.352,
                        abutmentCap + 0.077,
                        0.157,
                    );

                    for (const dividerLevel of [1.32, 1.61]) {
                        box(matte, 0xb8_6a_32, 0, dividerLevel, 0.163, 0.349, 0.165, 0.029);
                    }
                };

                if (s === walk) {
                    divider();
                } else if (dir < 0) {
                    box(matte, 0x38_36_3a, 0, y + 1.362, 0.045, 2.136, 2.971, 0.115);

                    for (const j of [-1, 1]) {
                        box(metal, 0x77_3c_34, j * 0.503, y + 1.368, 0.116, 0.98, 2.75, 0.093);
                        box(metal, 0x5b_39_31, j * 0.276, y + 1.878, 0.174, 0.087, 0.438, 0.057);
                    }

                    box(metal, 0xd1_c9_a8, 0.548, y + 2.076, 0.177, 0.263, 0.102, 0.056);

                    if (x < -60 && s > 0) {
                        box(builder.metal, 0x92_88_83, 0, 3.123, 0.797, w + 0.142, 0.116, 1.723);

                        box(
                            builder.lamp,
                            builder.light(0xff_df_c4),
                            0,
                            3.028,
                            0.813,
                            0.621,
                            0.071,
                            0.326,
                        );

                        builder.pose(-w * 0.5 + 0.072, y, 0.713, -PI * 0.5, () => {
                            box(matte, 0x3c_39_3d, 0, 1.592, -0.068, 1.596, 3.246, 0.173);
                            box(metal, 0xad_97_71, 0, 2.28, 0.042, 1.165, 0.655, 0.043);
                            box(metal, 0x23_42_7d, 0, 2.28, 0.08, 1.125, 0.615, 0.027);

                            builder.panel(
                                builder.letters('УЧАСТКОВЫЙ ПУНКТ'),
                                0xde_db_c8,
                                0,
                                2.341,
                                0.113,
                                0.951,
                                0.105,
                            );

                            builder.panel(
                                builder.letters('ПОЛИЦИИ'),
                                0xe9_c3_83,
                                0,
                                2.163,
                                0.113,
                                0.531,
                                0.114,
                            );

                            box(metal, 0x68_55_44, 0, 1.356, 0.043, 0.833, 0.911, 0.066);
                            box(matte, 0xe5_dd_d7, 0, 1.358, 0.085, 0.744, 0.779, 0.034);

                            for (let i = 0; i < 6; i++) {
                                box(
                                    matte,
                                    i ? 0x80_79_79 : 0x46_58_82,
                                    0,
                                    1.607 - 0.086 * i,
                                    0.112,
                                    0.522,
                                    i ? 0.022 : 0.079,
                                    0.014,
                                );
                            }
                        });
                    }
                } else {
                    box(metal, 0x6e_5f_56, 0, 2.032, 0.073, 0.631, 0.389, 0.036);

                    for (let k = 0; k < 6; k++) {
                        box(metal, 0x44_3b_37, 0, 1.904 + k * 0.048, 0.099, 0.568, 0.021, 0.022);
                    }
                }
            });
        }

        if (s === walk) {
            pose(u + s * 0.562, 0, mid, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: span,
                    base: -0.62,
                    h: abutmentCap + 0.642,
                    width: 0,
                    tile: wallFinish.lime,
                    color: 0x99_8a_84,
                });
            });

            pose(x + s * GREAT_WALL_PORTAL, 0, mid, s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: span,
                    base: -0.62,
                    h: abutmentCap + 0.642,
                    width: 0,
                    tile: wallFinish.whitewash,
                    color: 0xae_9a_85,
                });

                box(matte, 0x5e_55_52, 0.1, 0.041, 0.016, span, 1.033, 0.074);
                box(metal, 0x41_43_46, -1.842, y + 1.17, 0.063, 1.027, 2.414, 0.102);
                box(metal, 0xb5_94_56, -1.508, y + 1.236, 0.131, 0.045, 0.243, 0.047);
            });

            const xw = x + s * (GREAT_WALL_PORTAL - sidewalk * 0.5);
            box(builder.concrete, 0xbf_b8_ab, xw, y - 0.06, mid, sidewalk, 0.328, span + 0.778);

            box(
                builder.lamp,
                builder.light(0xff_e6_c6),
                xw,
                abutmentCap - 0.15,
                mid,
                0.186,
                0.057,
                1.584,
            );
        }
    }

    for (const [z, tone] of [
        [-d - 0.089, 0xbd_c1_c3],
        [front + 0.097, 0xbc_b7_ae],
    ]) {
        box(builder.concrete, tone, x, abutmentCap + 0.446, z, width + 0.231, 0.96, 0.201);
        box(metal, 0x68_64_61, x, abutmentCap + 0.954, z, width + 0.287, 0.071, 0.284);
    }

    for (let i = -1; i <= 1; i++) {
        const z = mid + i * 5.463;
        box(metal, iron, x, abutmentCap - 0.071, z, 0.29, 0.117, 1.263);
        box(builder.lamp, builder.light(0xff_ef_db), x, abutmentCap - 0.144, z, 0.228, 0.042, 1.14);
    }

    level(162);

    for (let i = 0; i < 49; i++) {
        box(
            metal,
            0x65_5f_59,
            x,
            abutmentCap - 0.057,
            mid + span * (i / 49 - 0.49),
            width,
            0.036,
            0.023,
        );
    }

    box(metal, 0x53_4b_47, x + 0.224, abutmentCap - 0.073, mid, 0.03, 0.044, span);
    level();
};

export const buildVlksmGreatWall = (builder, building) => {
    roof(builder, building);

    for (const s of [-1, 1]) {
        const front = s > 0;

        builder.pose(0, 0, d * s, front ? 0 : PI, () => {
            let i = 0;

            for (const {left, start, end, entrances, step} of greatWallWings) {
                if (!front) {
                    const width = end - start;
                    const u = -(end + start) * 0.5;

                    buildElevation(builder, {
                        w: width,
                        n: Math.round(width / 3.05),
                        x: u,
                        h: base,
                        base: 0,
                        kind: wallStyle.modern,
                        width: 1.487,
                        height: 1.598,
                        tile: wallFinish.concrete,
                        color: 0xe4_dd_ca,
                        seed: left * 0.097,
                    });

                    builder.box(builder.matte, 0x7c_73_67, u, -0.127, 0.076, width, 1.887, 0.151);

                    builder.box(
                        builder.metal,
                        0x7b_7f_81,
                        u,
                        base - 0.054,
                        0.074,
                        width,
                        0.189,
                        0.181,
                    );
                }

                for (const x of entrances) {
                    storeys(builder, x * s, step, i, front);

                    if (!front) {
                        backside(builder, x, 16 - i);
                    }

                    i++;
                }
            }
        });

        builder.pose(s * 161.676, 0, 0, -s * PI * 0.5, () => {
            const color = s > 0 ? 0xd4_df_df : 0xe4_e3_d8;

            buildElevation(builder, {
                w: 2 * d,
                h: base + 1.513,
                n: 4,
                z: 0,
                base: -1.513,
                tile: wallFinish.concrete,
                width: 0,
                color,
            });

            for (const dir of [-1, 1]) {
                buildElevation(builder, {
                    w: d - 3.239,
                    base,
                    x: dir * (d + 3.239) * 0.5,
                    h,
                    rows: 11,
                    kind: wallStyle.panel,
                    width: 0,
                    tile: wallFinish.chip,
                    color,
                });
            }

            buildBalconies(builder, {
                x: 0,
                w: 6.489,
                depth: 0.996,
                n: 2,
                base,
                h,
                rows: 11,
                seed: 0.22413 + s * 0.226,
                sides: false,
            });

            builder.box(
                builder.matte,
                0x8c_82_79,
                0,
                upper + 0.094,
                0.537,
                6.676,
                0.173,
                1.241,
                0,
                0.076,
            );

            buildElevation(builder, {
                w: 2 * d,
                n: 4,
                base: upper,
                h: cap,
                z: 0,
                tile: wallFinish.lime,
                width: 0,
                color,
            });
        });
    }

    for (const vault of greatWallVaults) {
        abutment(builder, vault);
    }

    buildGreatWallShoppingGallery(builder);
};
