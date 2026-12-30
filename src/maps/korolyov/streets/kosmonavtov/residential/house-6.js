import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    buildCondenser,
    buildRainPipe,
    addAddressPlate,
    addNotices,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {chaikinaOrigin} from '../../../parks/chaikina/layout.js';
import {kosmonavtovTransformerPosition} from '../public-spaces/bank-quarter-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe5_e5_e2;
const chalk = 0xe6_e5_df;
const ash = 0x98_98_93;
const grey = 0x77_80_88;
const iron = 0x41_49_4e;
const zinc = 0x9e_a5_a8;
const blue = 0x62_9f_ce;
const edge = 0xb3_b6_b5;
const cement = 0xbc_b8_b2;
const slate = 0x4a_58_61;
const title = 'проспект Космонавтов';

// broad concrete steps, a slatted ramp and a glazed landing below each blue stair core
const lobby = (builder, x, y, i) => {
    const {pose, box, matte, metal, rod} = builder;

    pose(x, y, 0.213, 0, () => {
        box(builder.concrete, cement, 0, 0.393, 1.139, 5.437, 1.315, 2.427);
        box(matte, slate, 0, 2.287, 1.054, 5.373, 2.713, 2.187);

        for (const s of sides) {
            box(matte, chalk, s * 2.636, 2.375, 1.579, 0.215, 2.898, 3.239);

            pose(s * 2.759, 0, 1.602, -s * PI * 0.5, () =>
                buildElevation(builder, {
                    base: 0.159,
                    w: 3.214,
                    width: 0,
                    h: 3.656,
                    tile: wallFinish.tile,
                    color: pale,
                }),
            );
        }

        const z = 2.211;

        buildShopBay(builder, 0.01, z, 4.981, 0.978, 2.593, {
            n: 4,
            tint: 0xb6_c4_ca,
            id: 7,
            sill: 0.752,
            transom: 1.824,
            frame: chalk,
        });

        box(metal, iron, -1.876, 1.898, z + 0.059, 1.235, 1.876, 0.096);
        box(metal, 0x56_67_76, -1.883, 1.894, z + 0.122, 1.149, 1.801, 0.049);
        box(metal, 0x2d_35_39, -1.54, 1.964, z + 0.163, 0.122, 0.188, 0.041);
        box(metal, edge, -1.541, 1.963, z + 0.194, 0.081, 0.086, 0.026);
        box(metal, iron, -1.477, 1.794, z + 0.216, 0.045, 0.244, 0.092);
        box(matte, ash, 0, 3.818, 1.641, 5.828, 0.45, 3.513);

        buildElevation(builder, {
            w: 5.819,
            z: 3.407,
            base: 3.584,
            h: 0.482,
            width: 0,
            color: 0xb7_bd_c1,
            tile: wallFinish.fluted,
        });

        box(metal, grey, 0, 4.083, 1.627, 5.989, 0.083, 3.647);

        for (const u of [-2.143, 0, 2.143]) {
            box(
                builder.lamp,
                builder.light(0xff_e6_bc, 0.719),
                u,
                3.554,
                2.767,
                0.361,
                0.092,
                0.225,
            );
        }

        buildStoop(builder, 0, 2.17, 5.173, 0.987, 7, 0.145, 1.261, false);
        const u = 1.617;
        rod(metal, iron, [u, 0.989, 3.434], [u, 0.029, 6.419], 1.283, 0.058);
        builder.level(191);

        for (let n = 0; n < 16; n++) {
            const c = u + (n - 7.5) * 0.081;
            rod(metal, zinc, [c, 1.018, 3.429], [c, 0.059, 6.43], 0.044, 0.034);
        }

        for (const s of sides) {
            const c = u + s * 0.658;

            for (const h of [0.119, 0.563, 0.933]) {
                builder.line(
                    metal,
                    zinc,
                    [
                        [c, 1.012 + h, 2.697],
                        [c, 1.012 + h, 3.425],
                        [c, 0.042 + h, 6.429],
                    ],
                    0.042,
                    0.042,
                    6,
                );
            }

            for (const t of [0, 0.5, 1]) {
                box(metal, zinc, c, 1.474 - t * 0.966, 3.428 + t * 2.996, 0.046, 0.96, 0.046);
            }
        }

        builder.panel(addNotices(builder, i), 0xff_ff_ff, 0.061, 1.351, z + 0.069, 0.729, 0.574);

        builder.panel(
            builder.letters(`№ ${i}`),
            0xff_ff_ff,
            -1.901,
            2.539,
            z + 0.156,
            0.345,
            0.148,
        );

        builder.level();
    });
};

const blueCore = (builder, x, base, h, w, seed) => {
    const {box, matte, metal} = builder;
    const rows = 12;
    const mid = base + 6 * h;
    // the two flights have offset windows and share one shaft
    box(matte, blue, x, mid, 0.148, 5.365, h * rows, 0.303);

    for (const s of sides) {
        const c = x + s * 1.443;

        buildElevation(builder, {
            x: c,
            z: 0.321,
            base,
            h,
            rows,
            w: 2.889,
            width: 0,
            tile: wallFinish.tile,
            kind: wallStyle.panel,
            color: blue,
            seed,
        });

        buildElevation(builder, {
            x: c + s * 0.349,
            z: 0.338,
            base: base + s * 0.493,
            h,
            rows: 11,
            w: 1.231,
            width: 0.792,
            height: 0.777,
            kind: wallStyle.flat,
            tile: wallFinish.tile,
            color: blue,
            seed: seed + s,
        });

        if (s < 0) {
            buildElevation(builder, {
                x: c + s * 0.349,
                z: 0.339,
                base: base + 11 * h - 0.48,
                h,
                rows: 1,
                w: 1.236,
                width: 0.794,
                height: 0.777,
                tile: wallFinish.tile,
                color: blue,
                seed,
            });
        }

        box(matte, 0xca_cd_d0, x + s * 2.689, mid, 0.258, 0.081, rows * h, 0.218);

        buildBalconies(builder, {
            x: x + s * 4.207,
            w: 2.496,
            n: 1,
            base,
            h,
            rows,
            depth: 0.539,
            z: 0.128,
            seed: seed + 0.534 * s,
            color: pale,
            sides: false,
            band: 0x98_96_92,
        });

        box(matte, blue, x + s * 5.554, mid, 0.243, 0.192, rows * h, 0.52);
        const len = w * 0.5 - 5.643;

        buildElevation(builder, {
            x: x + s * (5.643 + len * 0.5),
            z: 0.055,
            w: len + 0.028,
            base,
            h,
            n: 3,
            rows,
            width: 1.764,
            height: 1.524,
            kind: wallStyle.panel,
            color: pale,
            tile: wallFinish.tile,
            seed: seed + 2.687 * s,
        });

        for (let j = 1; j < 12; j++) {
            const t = Math.sin(seed * 31.237 + s * 5.524 + j * 7.022);

            if (t > 0.748) {
                buildCondenser(
                    builder,
                    x + s * (t > 0.941 ? 6.976 : 9.113),
                    base + j * h + 0.474,
                    0.118,
                    s,
                    0.755,
                );
            }
        }
    }

    for (let i = 1; i < 12; i++) {
        box(metal, edge, x, base + h * i, 0.33, 5.816, 0.093, 0.042);
    }
};

const liftRoom = (builder, x, h, index) => {
    const {box, matte, metal} = builder;
    box(matte, ash, x, h + 0.953, -2.698, 5.91, 2.083, 4.859);
    box(metal, grey, x, h + 1.991, -2.716, 6.206, 0.156, 5.195);
    box(metal, iron, x - 0.825, h + 0.876, -0.222, 1.137, 1.684, 0.118);

    for (const s of sides) {
        const u = x + s * 6.225;
        box(matte, ash, u, h + 0.467, -6.878, 2.523, 1.126, 1.809);
        box(metal, iron, u, h + 0.878, -6.868, 2.195, 0.318, 1.838);
        box(metal, grey, u, h + 1.114, -6.878, 2.734, 0.14, 2.079);
    }

    if (index % 2 === 0) {
        builder.level(436);
        box(metal, iron, x + 1.233, h + 3.516, -4.21, 0.074, 3.822, 0.075);

        for (let j = 0; j < 4; j++) {
            box(
                metal,
                grey,
                x + 1.233,
                h + 5.259 - 0.229 * j,
                -4.21,
                1.244 - 0.196 * j,
                0.043,
                0.039,
                0.628,
            );
        }

        builder.level();
    }
};

export const buildKosmonavtov6 = (builder, building) => {
    const {box, matte, metal} = builder;
    const top = building.height;
    const rows = 12;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        top,
        pale,
        (i, w, y) => {
            const base = y + 1.019,
                h = (top - 0.645 - base) / rows;

            box(matte, iron, 0, y + 0.336, 0.043, w + 0.095, 1.342, 0.133);
            box(metal, grey, 0, top - 0.058, 0.072, w + 0.129, 0.113, 0.234);
            box(matte, 0xc6_c7_c3, 0, top - 0.394, 0.052, w + 0.079, 0.556, 0.142);

            if (i === 3 || i === 1) {
                for (let j = 0; j < 5; j++) {
                    const span = w * 0.2;
                    const x = (j - 2) * span;
                    const seed = 0.753 + j * 1.229;

                    if (i === 3) {
                        blueCore(builder, x, base, h, span, seed);
                        lobby(builder, x, y, j + 1);
                        liftRoom(builder, x, top, j);
                    } else {
                        buildElevation(builder, {
                            x,
                            w: span + 0.012,
                            n: 9,
                            base,
                            h,
                            rows,
                            z: 0.034,
                            width: 1.673,
                            height: 1.522,
                            color: 0xdd_dc_d6,
                            tile: wallFinish.tile,
                            kind: wallStyle.panel,
                            seed,
                        });

                        const start = base + h;

                        buildBalconies(builder, {
                            x,
                            z: 0.099,
                            w: 8.717,
                            n: 3,
                            base: start,
                            h,
                            rows: 11,
                            seed: seed + 0.082,
                            color: chalk,
                            depth: 0.809,
                            sides: false,
                            band: 0xb0_a8_99,
                        });

                        for (const s of sides) {
                            box(
                                matte,
                                pale,
                                x + s * 4.416,
                                start + 5.5 * h,
                                0.494,
                                0.18,
                                11 * h,
                                0.986,
                            );
                        }

                        for (const s of sides) {
                            for (let k = 1; k < 11; k++) {
                                if (Math.sin(5.762 * k + s * 1.947 + seed * 3.16) > 0.854) {
                                    buildCondenser(
                                        builder,
                                        x + s * (k % 2 ? 7.755 : 10.985),
                                        base + h * k + 0.386,
                                        0.134,
                                        s,
                                        0.825,
                                    );
                                }
                            }
                        }
                    }

                    if (j) {
                        buildRainPipe(builder, x - span * 0.5, top - 0.138, 0.225);
                    }
                }

                return;
            }

            // both ends carry a short line of windows and the corner loggia
            const s = i === 2 ? -1 : 1;

            buildElevation(builder, {
                w,
                z: 0.07,
                base,
                h,
                rows,
                width: 0,
                n: 4,
                tile: wallFinish.tile,
                color: pale,
                kind: wallStyle.panel,
            });

            buildElevation(builder, {
                x: 0.683 * s,
                z: 0.102,
                base,
                h,
                rows,
                w: 5.704,
                n: 2,
                width: 1.497,
                height: 1.478,
                tile: wallFinish.tile,
                color: 0xd4_d3_ce,
                kind: wallStyle.panel,
                seed: i + 0.388,
            });

            buildBalconies(builder, {
                x: -s * (w * 0.5 - 1.355),
                z: 0.124,
                w: 2.583,
                n: 1,
                base,
                h,
                rows,
                seed: i + 0.85,
                depth: 0.36,
                sides: false,
                color: 0xab_b0_b5,
                band: 0x77_7e_81,
            });

            addAddressPlate(builder, title, '6', s * (w * 0.5 - 1.566), y + 3.964, 0.227);
            builder.level(266);

            for (let j = 1; j < 12; j++) {
                box(matte, 0x94_91_8b, 0, base + h * j, 0.106, w, 0.05, 0.024);
            }

            builder.level();
        },
        edge,
    );
};

// the turquoise heat station has a double service door under six deeply recessed vents
export const buildHeatingStation5 = (builder, building) => {
    const {box, metal, matte} = builder;
    const c = 0x74_c9_c6;
    const green = 0x49_8c_8e;
    const dark = 0x35_5d_5e;
    const top = building.height;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        top,
        green,
        (i, w, y) => {
            const h = top - y - 0.172,
                n = Math.round(w / 2.98);

            buildElevation(builder, {
                w,
                z: 0.042,
                base: y + 0.135,
                h,
                width: 0,
                tile: wallFinish.weathered,
                color: c,
                seed: i * 0.227,
            });

            box(matte, dark, 0, y + 0.021, 0.06, w, 0.272, 0.106);
            box(metal, 0x44_4c_4c, 0, top - 0.036, 0.065, w + 0.213, 0.13, 0.224);

            for (const dy of [h - 1.339, h - 0.677]) {
                box(matte, green, 0, y + dy, 0.077, w, 0.033, 0.059);
            }

            for (let k = 1; k < n; k++) {
                box(matte, green, w * (k / n - 0.5), y + h * 0.51, 0.066, 0.044, h, 0.044);
            }

            if (i === 2) {
                const x = -5.105;

                for (let j = 0; j < 6; j++) {
                    const d = x + (j - 2.5) * 0.637;
                    box(matte, dark, d, y + 3.379, 0.082, 0.366, 0.962, 0.088);
                    box(matte, green, d + 0.047, y + 3.345, 0.134, 0.285, 0.841, 0.035);
                    box(matte, 0x69_b7_b6, d, y + 2.899, 0.131, 0.396, 0.061, 0.17);
                }

                box(metal, iron, x, y + 1.273, 0.107, 2.896, 2.681, 0.147);

                for (const s of sides) {
                    box(metal, 0x60_69_6d, x + s * 0.695, y + 1.306, 0.204, 1.355, 2.556, 0.096);

                    for (const arcadeShellHeight of [0.602, 2.057]) {
                        box(
                            metal,
                            dark,
                            x + s * 1.41,
                            y + arcadeShellHeight,
                            0.24,
                            0.209,
                            0.312,
                            0.139,
                        );
                    }
                }

                box(metal, zinc, x + 0.241, y + 1.784, 0.267, 0.377, 0.472, 0.02);
                box(metal, iron, x + 0.087, y + 1.151, 0.316, 0.044, 0.263, 0.077);
                box(metal, iron, x - 2.332, y + 2.513, 0.117, 0.676, 0.413, 0.136);

                builder.panel(
                    builder.letters('ЦТП № 5'),
                    chalk,
                    x - 2.339,
                    y + 2.549,
                    0.192,
                    0.586,
                    0.133,
                );

                builder.panel(
                    builder.letters('ТЕПЛОСЕТЬ'),
                    chalk,
                    x - 2.339,
                    y + 2.416,
                    0.192,
                    0.511,
                    0.071,
                );

                builder.line(
                    metal,
                    grey,
                    [
                        [x + 2.328, y + 2.534, 0.109],
                        [x + 2.328, y + 3.736, 0.116],
                        [x + 1.806, y + 3.736, 0.119],
                        [x + 1.704, y + 2.641, 0.527],
                    ],
                    0.052,
                );

                box(
                    builder.lamp,
                    builder.light(0xff_e6_b7, 0.663),
                    x + 1.701,
                    y + 2.608,
                    0.541,
                    0.226,
                    0.087,
                    0.134,
                );
            } else if (i === 1) {
                buildElevation(builder, {
                    x: 1.524,
                    w: 1.053,
                    base: y + 1.991,
                    h: 1.867,
                    z: 0.12,
                    width: 0.653,
                    height: 1.58,
                    tile: wallFinish.stucco,
                    color: c,
                    kind: wallStyle.flat,
                });

                builder.line(
                    metal,
                    dark,
                    [
                        [1.54, y + 2.109, 0.239],
                        [w * 0.5 - 0.035, y + 2.109, 0.235],
                        [w * 0.5 - 0.032, y + 2.109, -1.7],
                    ],
                    0.069,
                    0.072,
                    6,
                );

                builder.level(145);

                for (let j = -1; j < 2; j++) {
                    box(metal, iron, 1.524 + 0.179 * j, y + 2.894, 0.203, 0.022, 1.497, 0.033);
                }

                builder.level();
            }
        },
        iron,
    );

    for (const [x, z, r] of [
        [-5.936, 0.117, 0.855],
        [7.356, 0.186, 0.722],
    ]) {
        box(matte, 0x8c_86_76, x, top + 0.371, z, r * 1.511, 0.952, r);
        box(metal, iron, x, top + 0.751, z, r * 1.521, 0.265, r + 0.033);
        box(metal, grey, x, top + 0.971, z, r * 2.091, 0.167, r * 1.522);
    }
};

export const buildKosmonavtovUtilities = site => {
    site(
        createSiteFrame(
            ...createSiteFrame(chaikinaOrigin.x, chaikinaOrigin.z, 0).at(
                kosmonavtovTransformerPosition[0],
                kosmonavtovTransformerPosition[1],
            ),
            kosmonavtovTransformerPosition[2],
        ),
        builder => {
            const {box, metal, matte} = builder;

            const base = 0x53_9a_9d,
                red = 0x8e_48_42;

            box(matte, base, 0, 1.695, 0, 8.205, 4.379, 7.901);
            box(metal, iron, 0, 3.892, 0, 8.439, 0.169, 8.153);

            for (const s of sides) {
                builder.pose(0, 0, 0, s === 1 ? 0 : PI, () => {
                    buildElevation(builder, {
                        w: 8.21,
                        z: 3.983,
                        base: -0.053,
                        h: 3.879,
                        width: 0,
                        tile: wallFinish.weathered,
                        color: 0x9e_cb_c8,
                    });

                    box(matte, grey, 0, 0.063, 3.994, 8.298, 0.335, 0.106);

                    for (const x of s < 0 ? [-2.265, 0.046, 2.273] : [-1.691, 1.768]) {
                        const wide = Math.abs(x) > 0.317;
                        const w = wide ? 1.856 : 1.168;
                        box(metal, 0x52_3e_36, x, 1.379, 4.044, w + 0.139, 2.829, 0.104);
                        box(metal, red, x, 1.398, 4.132, w, 2.708, 0.079);

                        if (wide) {
                            box(metal, iron, x, 1.334, 4.183, 0.044, 2.676, 0.026);
                        }

                        box(
                            metal,
                            zinc,
                            x + (wide ? 0.081 : 0.414),
                            1.275,
                            4.209,
                            0.057,
                            0.167,
                            0.047,
                        );

                        const u = x - (wide ? 0.452 : 0);
                        builder.level(153);
                        box(metal, 0xd3_aa_48, u, 1.839, 4.193, 0.296, 0.296, 0.036, 0, 0, 0.785);

                        builder.line(
                            metal,
                            iron,
                            [
                                [u + 0.049, 1.999, 4.224],
                                [u - 0.052, 1.836, 4.226],
                                [u + 0.061, 1.836, 4.228],
                                [u - 0.046, 1.683, 4.228],
                            ],
                            0.032,
                        );

                        builder.level();
                    }
                });

                builder.pose(s * 4.116, 0, 0, -s * PI * 0.5, () => {
                    buildElevation(builder, {
                        w: 7.949,
                        z: 0.029,
                        base: -0.017,
                        h: 3.875,
                        width: 0,
                        tile: wallFinish.weathered,
                        color: 0x9e_cb_c8,
                    });

                    for (const x of [-2.121, 2.136]) {
                        box(metal, iron, x, 2.859, 0.083, 1.529, 0.587, 0.072);
                        builder.level(177);

                        for (let j = 0; j < 6; j++) {
                            box(
                                metal,
                                base,
                                x,
                                2.633 + j * 0.093,
                                0.132,
                                1.537,
                                0.054,
                                0.096,
                                0,
                                0.371,
                            );
                        }

                        builder.level();
                    }
                });
            }
        },
        541,
        7,
    );
};
