import {
    buildCondenser,
    buildPlinth,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildTsiolkovskogoWindowGrilles} from '../../streets/tsiolkovskogo/brick-house-29.js';

const sides = [-1, 1],
    {PI} = Math;

const wall = 0xe0_c4_9c;
const red = 0x9f_43_33;
const zinc = 0x64_62_5c;
const stone = 0xf0_df_c0;
const bone = 0xf6_ef_db;
const door = 0x71_2b_22;
const cream = 0xe9_df_ca;

export const GULETSKAYA_FLOOR_HEIGHT = 3.271,
    GULETSKAYA_SILL_HEIGHT = 0.692;

export const getGuletskayaWallHeight = rows =>
    GULETSKAYA_SILL_HEIGHT + rows * GULETSKAYA_FLOOR_HEIGHT;

export const buildGuletskayaWing = (builder, x0, z0, x1, z1, rows, options = {}) => {
    const w = x1 - x0;
    const d = z1 - z0;
    const h = getGuletskayaWallHeight(rows);
    const x = (x0 + x1) * 0.5;
    const z = (z0 + z1) * 0.5;
    builder.box(builder.matte, options.wall || wall, x, h * 0.5 - 0.27, z, w, h + 1.342, d);
    const turn = options.turn ?? (d > w ? PI * 0.5 : 0);

    builder.pose(x, 0, z, turn, () => {
        buildHippedRoof(builder, turn ? d : w, turn ? w : d, h + 0.567, {
            hip: options.hip || 3.659,
            lift: options.lift ?? 1.596,
            tint: options.iron ?? 0x77_73_68,
            flues: options.flues ?? 1,
            flue: 0xbe_98_74,
        });
    });
};

const arch = (builder, x, z, y, w, col = bone) => {
    const rim = Array.from({length: 17}, (_, j) => {
        const a = PI * (j / 16 - 1);
        return [x + Math.cos(a) * w * 0.5, y - Math.sin(a) * w * 0.5, z];
    });

    builder.line(builder.plaster, col, rim, 0.157, 0.199);
    builder.box(builder.plaster, col, x, y + w * 0.5, z + 0.091, 0.193, 0.269, 0.183);

    for (const s of sides) {
        builder.box(builder.plaster, col, x + s * w * 0.5, y, z, 0.281, 0.172, 0.252);
    }
};

// raised courtyard entry, arched staircase window and the pressed shell above the door
const redEntry = (builder, x) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, 0.133, 0, () => {
        box(matte, 0x74_35_2d, 0, 1.022, 0.119, 2.249, 1.39, 0.257);
        box(builder.plaster, cream, 0, 2.836, 0.131, 2.693, 3.713, 0.252);

        for (const s of sides) {
            box(builder.plaster, bone, s * 1.117, 2.629, 0.302, 0.348, 3.869, 0.192);
            box(builder.plaster, 0xcb_bb_9c, s * 1.342, 2.622, 0.171, 0.089, 4.047, 0.149);
            box(metal, 0x91_4a_38, s * 1.117, 0.449, 0.321, 0.401, 1.059, 0.234);
            box(builder.plaster, bone, s * 1.137, 4.519, 0.303, 0.58, 0.182, 0.374);
            box(builder.plaster, stone, s * 1.137, 4.361, 0.297, 0.495, 0.178, 0.296);

            builder.pose(
                s * 1.133,
                4.825,
                0.272,
                0,
                () => {
                    builder.drum(builder.plaster, bone, 0, 0, 0, 0.293, 0.154, 0.287, 14);
                    builder.drum(metal, 0xc6_b4_93, 0, 0.103, 0, 0.152, 0.073, 0.152, 12);
                },
                1,
                PI * 0.5,
            );
        }

        fanlight(builder, 0, 0.329, 1.702, 3.334, 2.139, {
            n: 2,
            id: 7,
            base: 1.291,
            tint: 0xad_ab_a3,
            edge: stone,
            rail: 0.615,
        });

        arch(builder, 0, 0.414, 4.621, 1.877);
        box(metal, 0x42_26_24, 0, 1.689, 0.294, 1.902, 2.63, 0.163);

        for (const s of sides) {
            box(metal, door, s * 0.438, 1.633, 0.391, 0.844, 2.508, 0.127);
            box(metal, 0x80_34_28, s * 0.44, 2.089, 0.464, 0.743, 1.462, 0.037);
            box(metal, 0x86_32_2c, s * 0.44, 0.955, 0.464, 0.743, 0.584, 0.038);
            box(metal, 0x38_35_31, s * 0.139, 1.609, 0.513, 0.067, 0.348, 0.088);
        }

        box(metal, 0x83_71_5a, -1.108, 1.762, 0.426, 0.184, 0.333, 0.086);
        box(builder.concrete, 0xa9_a1_8f, 0, 0.143, 0.868, 2.442, 0.51, 1.516);
        box(builder.concrete, 0x95_90_84, 0, 0.079, 1.753, 2.688, 0.347, 0.319);
        box(builder.concrete, 0x99_8e_7f, 0, -0.013, 2.039, 2.771, 0.223, 0.326);

        for (const s of sides) {
            builder.rod(
                metal,
                0x43_33_2a,
                [s * 1.355, 2.489, 0.174],
                [s * 1.355, 3.119, 1.877],
                0.052,
            );

            box(metal, 0x63_2f_27, s * 1.355, 3.226, 1.083, 0.054, 0.096, 2.031, 0, 0.149);
        }

        box(metal, 0xa7_4d_39, 0, 3.331, 1.079, 3.011, 0.088, 2.117, 0, 0.157);
        box(metal, 0x84_33_28, 0, 3.131, 2.137, 3.114, 0.174, 0.18);
        box(builder.lamp, builder.light(0xff_e6_b6), 0, 3.107, 0.877, 0.606, 0.059, 0.179);
        builder.level(111);

        for (let i = 0; i < 5; i++) {
            const innerX = -1.108;
            builder.box(metal, 0x45_37_31, innerX, 1.828 - i * 0.051, 0.474, 0.128, 0.021, 0.017);
        }

        builder.level();
    });
};

export const buildGuletskayaEaves = (builder, w, h, ceramic = cream) => {
    const {box, metal} = builder;
    box(builder.plaster, ceramic, 0, h + 0.106, 0.067, w + 0.048, 0.646, 0.182);
    box(builder.plaster, stone, 0, h - 0.136, 0.116, w + 0.126, 0.091, 0.216);
    box(builder.plaster, bone, 0, h + 0.334, 0.207, w + 0.437, 0.183, 0.466);
    box(metal, zinc, 0, h + 0.457, 0.408, w + 0.826, 0.118, 0.282);
    builder.level(216);
    const n = Math.max(2, Math.round(w / 0.823));

    for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5);
        box(builder.matte, 0xe6_d9_bb, u, h + 0.173, 0.284, 0.227, 0.303, 0.242);
        box(builder.matte, bone, u, h + 0.279, 0.278, 0.289, 0.137, 0.326);
    }

    builder.level();
};

export const buildGuletskayaBrickFacade = (builder, w, n, rows, settings = {}) => {
    const {
        tone = wall,
        tile = wallFinish.whiteBrick,
        balconies = [],
        entries = [],
        seed = 0.719,
        washed = true,
        age = false,
        plain = false,
        panels = false,
        sash = 1.575,
        opening = 1.769,
        arcade = false,
        fascia = true,
    } = settings;

    const h = getGuletskayaWallHeight(rows),
        step = w / n;

    const center = i => (i + 0.5) * step - w * 0.5;
    buildPlinth(builder, w, 0.083, GULETSKAYA_SILL_HEIGHT + 0.019, -1.068, red);

    const cell = {
        w,
        n,
        z: 0.048,
        h: GULETSKAYA_FLOOR_HEIGHT,
        tile,
        kind: wallStyle.classical,
        width: sash,
        height: opening,
    };

    buildElevation(builder, {
        ...cell,
        base: GULETSKAYA_SILL_HEIGHT,
        color: washed ? 0xf9_ee_d8 : tone,
        seed: seed + 0.491,
    });

    buildElevation(builder, {
        ...cell,
        base: GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT,
        rows: rows - 1,
        color: tone,
        seed,
    });

    if (panels) {
        const y = GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT * (rows - 1);
        builder.box(builder.plaster, 0xf5_eb_d6, 0, y, 0.181, w + 0.163, 0.207, 0.241);
        builder.box(builder.plaster, 0xde_d1_b6, 0, y + 0.142, 0.172, w + 0.077, 0.091, 0.154);

        builder.box(
            builder.plaster,
            stone,
            0,
            GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT,
            0.139,
            w + 0.088,
            0.146,
            0.204,
        );

        for (let i = 0; i < n; i++) {
            const u = center(i);
            builder.box(builder.plaster, cream, u, y + 2.669, 0.141, 2.077, 0.097, 0.142);

            for (const s of sides) {
                builder.box(
                    builder.matte,
                    cream,
                    u + s * 0.831,
                    y + 1.691,
                    0.096,
                    0.107,
                    1.991,
                    0.146,
                );
            }
        }
    }

    const main = !plain && !age;

    if (arcade) {
        for (let i = 0; i < n; i++) {
            if (entries.includes(i)) {
                continue;
            }

            const x = center(i);

            fanlight(builder, x, 0.167, 1.435, 1.372, 2.253, {
                id: 7,
                n: 2,
                base: 1.534,
                edge: cream,
                rail: 0.684,
                tint: 0xc2_bb_b1,
            });

            arch(builder, x, 0.224, 2.9, 1.614);
            builder.box(builder.plaster, 0xec_e4_d0, x, 1, 0.131, 1.617, 0.705, 0.092);

            for (const s of sides) {
                builder.box(
                    builder.plaster,
                    bone,
                    x + s * 0.795,
                    2.048,
                    0.141,
                    0.129,
                    1.781,
                    0.159,
                );
            }
        }
    }

    for (const [k, i] of balconies.entries()) {
        const x = center(i);

        for (let j = 2; j < rows; j++) {
            const t = (seed + 0.275 * k + 0.587 * j) % 1;
            let variant;

            if (t < 0.517 || (age && t < 0.733)) {
                variant = 0;
            } else {
                variant = t > 0.795 ? 2 : 1;
            }

            buildClassicBay(
                builder,
                x,
                GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT * j,
                GULETSKAYA_FLOOR_HEIGHT,
                Math.min(2.346, step * 0.761),
                variant,
                t,
                cream,
                age,
            );
        }
    }

    if (fascia) {
        buildGuletskayaEaves(builder, w, h);
    }

    if (plain) {
        return;
    }

    for (const i of entries) {
        redEntry(builder, center(i));
    }

    for (let i = 0; i < n; i++) {
        if (entries.includes(i)) {
            continue;
        }

        const x = center(i);

        if (!arcade && (i * 1.164 + seed) % 3 < 0.824) {
            buildTsiolkovskogoWindowGrilles(builder, x, 2.273, sash, opening, 0.123);
        }

        if ((i * 4.85 + seed) % 7 < 1.46 && !balconies.includes(i)) {
            buildCondenser(
                builder,
                x + (i % 2 ? -1 : 1) * 0.944,
                3.797 + Math.floor(((i * 0.273 + seed) % 1) * (rows - 2)) * GULETSKAYA_FLOOR_HEIGHT,
                0.118,
                1,
                0.813,
            );
        }
    }

    if (main && w > 11) {
        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.529), h + 0.465, 0.236);
        }
    }

    if (n >= 8) {
        buildRainPipe(builder, step * (Math.floor(n / 2) - n * 0.5), h + 0.464, 0.279);
    }
};

export const buildGuletskayaBayWindow = (builder, x, floors = 4) => {
    const {box, metal} = builder;
    const h = getGuletskayaWallHeight(floors);

    builder.pose(x, 0, 0, 0, () => {
        const rim = [
            [-2.253, 0.033],
            [-1.137, 1.275],
            [1.121, 1.275],
            [2.217, 0.033],
        ];

        builder.box(builder.matte, cream, 0, h * 0.5, 0.515, 2.941, h, 0.935);

        for (let i = 0; i < 3; i++) {
            const [innerX, z] = rim[i],
                [u, v] = rim[i + 1];

            const w = Math.hypot(u - innerX, v - z);

            builder.pose(
                (innerX + u) * 0.5,
                0,
                (z + v) * 0.5,
                Math.atan2(v - z, u - innerX),
                () => {
                    buildElevation(builder, {
                        z: 0.042,
                        w: w + 0.037,
                        base: GULETSKAYA_SILL_HEIGHT,
                        h: GULETSKAYA_FLOOR_HEIGHT,
                        rows: floors,
                        width: i === 1 ? 1.528 : 1.104,
                        height: 1.841,
                        kind: wallStyle.classical,
                        tile: wallFinish.render,
                        color: 0xff_f0_cc,
                        seed: 0.221 + 0.051 * i,
                    });

                    buildPlinth(
                        builder,
                        w + 0.069,
                        0.099,
                        GULETSKAYA_SILL_HEIGHT + 0.121,
                        -0.99,
                        red,
                    );

                    for (let j = 0; j < floors; j++) {
                        box(
                            builder.plaster,
                            0xe1_d6_b7,
                            0,
                            GULETSKAYA_SILL_HEIGHT + j * GULETSKAYA_FLOOR_HEIGHT + 0.174,
                            0.103,
                            w + 0.084,
                            0.382,
                            0.161,
                        );

                        box(
                            builder.plaster,
                            bone,
                            0,
                            GULETSKAYA_SILL_HEIGHT + j * GULETSKAYA_FLOOR_HEIGHT + 0.356,
                            0.188,
                            w + 0.17,
                            0.118,
                            0.228,
                        );

                        box(
                            metal,
                            0x8e_8d_85,
                            0,
                            GULETSKAYA_SILL_HEIGHT + j * GULETSKAYA_FLOOR_HEIGHT + 0.409,
                            0.186,
                            w + 0.133,
                            0.051,
                            0.234,
                        );
                    }

                    box(builder.matte, cream, 0, h + 0.238, 0.139, w + 0.131, 0.547, 0.284);
                    box(metal, zinc, 0, h + 0.587, 0.171, w + 0.182, 0.144, 0.364);
                    box(builder.plaster, cream, w * 0.5, h * 0.5, 0.029, 0.153, h + 0.043, 0.156);
                },
            );
        }

        box(metal, zinc, 0, h + 0.546, 0.645, 3.77, 0.156, 1.379);

        for (const s of sides) {
            buildTsiolkovskogoWindowGrilles(builder, s * 0.492, 2.32, 0.89, 1.916, 1.471);
        }
    });
};
