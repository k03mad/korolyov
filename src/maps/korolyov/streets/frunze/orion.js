import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay, buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildClinicSteps, buildHandrail} from '../../buildings/facades/hospital.js';
import {buildPizzeriaRack} from '../lesnaya/pizzeria.js';

const {PI} = Math;
const half = PI * 0.5;
const iron = 0x34_33_38;
const cream = 0xe6_cc_94;
const rust = 0xbf_56_37;
const stone = 0x9a_8d_7e;
const white = 0xf5_f2_e7;
const red = 0xa9_43_2c;
const steel = 0xa6_a7_a4;
const dy = 3.022;
const base = 0.536;

const eight = [
    [-10.673, -15.08],
    [10.592, -15.08],
    [15.138, -10.397],
    [15.138, 10.608],
    [10.711, 15.123],
    [-10.546, 15.123],
    [-15.114, 10.693],
    [-15.114, -10.438],
];

const stripe = (builder, w, offset = 0) => {
    for (let i = 0; i < 4; i++) {
        builder.box(builder.matte, cream, 0, 1.035 + i * 0.793, offset, w + 0.032, 0.263, 0.049);
    }
};

const curvedBalconies = (builder, w, low) => {
    const n = low ? 4 : 11;
    const y = base + (low ? 1 : 5) * dy;
    const h = dy * n;
    const clr = low ? rust : cream;

    const path = Array.from({length: 11}, (_, i) => {
        const x = (i / 5 - 1) * w * 0.5;
        return [x, 1.312 - 0.86 * (i / 5 - 1) ** 2];
    });

    const corners = [[-w * 0.5, 0.014], ...path, [w * 0.5, 0.011]];

    buildGlassRibbon(builder, path, y, y + h, {
        loggia: true,
        recess: 0.652,
        rows: n,
        n: Math.round(w / 1.055),
        unit: 4,
        tint: clr,
        seed: w * 0.008 + (low ? 0.341 : 0.884),
    });

    buildGlassRoof(builder, corners, y + h + 0.038, 0.202, steel);

    builder.line(
        builder.metal,
        iron,
        path.map(([x, z]) => [x, y - 0.024, z]),
        0.178,
        0.207,
    );

    for (const s of [-1, 1]) {
        builder.box(builder.matte, clr, w * 0.5 * s, y + h * 0.5, 0.194, 0.157, h, 0.582);
    }

    for (let i = 1; i < path.length; i++) {
        const [x, z] = path[i - 1],
            [u, v] = path[i];

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            builder.box(
                builder.matte,
                0x42_3e_38,
                0,
                y + 0.021,
                -0.408,
                u - x + 0.066,
                0.143,
                1.105,
            );

            builder.level(304);

            for (let j = 0; j < n; j++) {
                const sill = y + dy * j;

                builder.box(
                    builder.metal,
                    0xbc_b2_a1,
                    0,
                    sill + 0.666,
                    0.034,
                    Math.hypot(u - x, v - z) + 0.03,
                    0.057,
                    0.086,
                );

                if (i === 2 && j % 3 === 0) {
                    builder.box(builder.metal, iron, 0, sill + 1.423, 0.066, 0.059, 1.512, 0.086);
                }
            }

            builder.level();
        });
    }
};

// the same octagonal plan is repeated on either side of the glazed rotunda
export const buildOrionApartments = (builder, building) => {
    const {box, metal, matte} = builder;
    const high = base + 16 * dy;
    const number = building.id === 2509 ? '1Б' : '1Е';

    buildArcadeShell(builder, eight, high + 0.353, cream, (i, w) => {
        box(metal, white, 0, high + 0.187, -0.019, w + 0.229, 0.201, 0.741);
        box(metal, 0x78_69_52, 0, high - 0.013, 0.054, w + 0.1, 0.061, 0.229);
        const seed = 0.53 + i * 0.124 + building.id * 0.037;

        const wall = (x, z, span, color, width, rows = 16, baseY = base, columns = 1) => {
            buildElevation(builder, {
                w: span,
                x,
                z,
                base: baseY,
                h: dy,
                n: columns,
                rows,
                color,
                tile: color === cream ? wallFinish.whiteBrick : wallFinish.brick,
                width,
                height: 1.591,
                seed: seed + x * 0.782,
            });
        };

        if (i % 2) {
            wall(0, 0.039, w, cream, 0);

            for (const s of [-1, 1]) {
                const a = s * 0.292;

                builder.pose(s * 2.037, 0, 0.136, a, () => {
                    wall(0, 0.104, 1.098, rust, 0);
                });
            }

            const line = [
                [-2.054, 0.151],
                [-1.385, 0.705],
                [-0.418, 0.833],
                [0.527, 0.838],
                [1.418, 0.724],
                [2.074, 0.167],
            ];

            buildGlassRibbon(builder, line, base + dy, high, {
                rows: 15,
                n: 5,
                loggia: true,
                unit: 5,
                recess: 0.757,
                tint: rust,
                seed,
            });

            buildGlassRoof(builder, line, high + 0.217, 0.19);
            box(matte, 0x77_64_51, 0, base + dy - 0.065, 0.267, 3.719, 0.152, 0.737);
            stripe(builder, w, 0.119);
            return;
        }

        wall(0, 0.013, w, cream, 1.581, 16, base, 7);

        for (const s of [-1, 1]) {
            const x = s * (w * 0.5 - 1.653);
            wall(x, 0.079, 3.296, rust, 1.564);
            builder.pose(x, 0, 0.024, 0, () => stripe(builder, 3.296, 0.092));

            for (const j of [2, 8, 14]) {
                if ((i + j + building.id) % 4) {
                    buildCondenser(builder, x + s * 0.368, base + j * dy + 0.241, 0.094, s, 0.823);
                }
            }
        }

        if (i === 0 || i === 4) {
            wall(0, 0.107, 8.26, rust, 1.764, 1, base, 3);
            curvedBalconies(builder, 8.781, true);
            curvedBalconies(builder, 14.379, false);

            for (let k = 0; k < 4; k++) {
                if ((k + i + building.id) % 3 === 1) {
                    buildCondenser(
                        builder,
                        (k % 2 ? 1 : -1) * 5.659,
                        base + dy * (k + 1) + 0.181,
                        0.097,
                        1,
                        0.785,
                    );
                }

                if (k % 2 === 0) {
                    buildCondenser(
                        builder,
                        (k % 4 ? 1 : -1) * 1.291,
                        base + dy * (k + 7) + 0.143,
                        1.314,
                        -1,
                        0.871,
                    );
                }
            }

            if (i === 0) {
                box(matte, rust, -1.642, 2.025, 0.656, 5.721, 3.668, 1.104);
                box(metal, 0x59_33_2b, -1.68, 1.796, 1.278, 1.468, 2.44, 0.14);
                box(metal, 0x76_67_61, -1.319, 1.791, 1.355, 0.087, 0.912, 0.113);
                box(metal, rust, -1.778, 3.234, 1.547, 4.639, 0.221, 1.65);
                const y = builder.ground(-1.688, 3.189);

                box(
                    builder.concrete,
                    stone,
                    -1.684,
                    (y + 0.39) * 0.5,
                    1.889,
                    3.512,
                    0.781 - y,
                    1.573,
                );

                buildClinicSteps(
                    builder,
                    -1.684,
                    2.675,
                    3.508,
                    y,
                    0.576 - y,
                    Math.max(3, Math.round((0.576 - y) / 0.175)),
                    0.342,
                    0x95_68_57,
                );

                for (const s of [-1, 1]) {
                    buildHandrail(
                        builder,
                        [
                            [-1.684 + s * 1.691, 0.576, 1.486],
                            [-1.684 + s * 1.691, 0.576, 2.683],
                            [-1.684 + s * 1.691, y, 4.258],
                        ],
                        0.941,
                        0x54_49_43,
                    );
                }

                addAddressPlate(builder, 'улица Фрунзе', number, 2.629, 3.095, 0.264);
            }
        } else {
            for (const s of [-1, 1]) {
                const x = s * 2.84;

                const pane = [
                    [-2.413, 0.155],
                    [-1.51, 0.772],
                    [1.657, 0.772],
                    [2.451, 0.158],
                ].map(([u, z]) => [u + x, z]);

                buildGlassRibbon(builder, pane, base + dy, high, {
                    n: 5,
                    unit: 4,
                    loggia: true,
                    rows: 15,
                    recess: 0.674,
                    tint: cream,
                    seed: seed + 0.142 * s,
                });

                buildGlassRoof(builder, pane, high + 0.188, 0.223);
                builder.box(matte, stone, x, base + dy, 0.357, 4.387, 0.098, 0.816);
            }
        }

        box(matte, stone, 0, -0.074, 0.041, w, 0.991, 0.092);
    });

    box(matte, cream, 0, high + 1.656, 0, 11.772, 3.034, 6.693);
    box(metal, iron, 0, high + 3.238, 0, 12.284, 0.129, 7.127);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            box(metal, stone, s * 9.471, high + 0.769, -7.428 + 5.253 * i, 1.55, 1.141, 1.309);
        }

        builder.rod(
            metal,
            steel,
            [s * 4.116, high + 3.233, 0],
            [s * 4.116, high + 7.008, 0],
            0.067,
            0.064,
            6,
        );
    }
};

const portal = (builder, tag, side) => {
    const {box, metal, matte, light} = builder;
    const shell = side === 1;
    box(matte, rust, 0, 1.963, 0.067, 2.216, 3.411, 0.116);

    buildShopBay(builder, 0, 0.131, 1.499, 0.462, 2.327, {
        n: 2,
        id: 7,
        door: 1,
        sill: 0.023,
        frame: 0x71_32_2c,
    });

    const y = builder.ground(0, 1.49);
    box(builder.granite, stone, 0, y * 0.5 + 0.143, 0.893, 2.931, 0.573 - y, 1.344);

    buildClinicSteps(
        builder,
        0,
        1.543,
        2.93,
        y,
        0.422 - y,
        Math.max(2, Math.round((0.422 - y) / 0.16)),
    );

    for (const s of [-1, 1]) {
        buildHandrail(
            builder,
            [
                [s * 1.329, 0.41, 0.305],
                [s * 1.329, 0.41, 1.467],
                [s * 1.329, y, 2.767],
            ],
            0.867,
            iron,
        );
    }

    const hood = ellipse(0, 0, 1.104, 0.777, PI, 0, 10);

    builder.skin(
        matte,
        0x84_2b_1d,
        [0.121, 1.76].map(z => hood.map(([x, h]) => [x, h + 2.764, z])),
    );

    builder.line(
        metal,
        0x9f_4d_45,
        hood.map(([x, h]) => [x, h + 2.755, 1.767]),
        0.083,
        0.097,
    );

    tag(shell ? 1 : 2, 0, 3.847, 0.146, 4.773, 0.526);
    box(builder.lamp, light(0xff_e6_bc), 0, 2.778, 1.673, 0.907, 0.051, 0.056);
};

const porthole = (builder, r = 0.824) => {
    builder.pose(
        0,
        0,
        0.152,
        0,
        () => {
            builder.drum(builder.metal, red, 0, 0, 0, r + 0.12, 0.221, r + 0.12, 26);
            builder.drum(builder.glass, 0x90_ad_bb, 0, 0.119, 0, r, 0.051, r, 26);
            builder.box(builder.metal, white, 0, 0.158, 0, 2 * r, 0.044, 0.081);
            builder.box(builder.metal, white, 0, 0.156, 0, 0.082, 0.046, 2 * r);
        },
        1,
        half,
    );
};

const rotunda = builder => {
    const {drum, metal, matte, light, box, pose} = builder;
    const path = ellipse(-0.23, 7.832, 5.082, 5.079, PI - 0.162, 0.162, 22);

    const strip = (text, r, y, w, h, tint, trim, italic = 0) => {
        const chars = [...text],
            d = w / chars.length;

        chars.forEach((v, i) => {
            if (v === ' ') {
                return;
            }

            const t = (d * (i - (chars.length - 1) * 0.5)) / r;

            pose(-0.23 + r * Math.sin(t), 0, 7.832 + r * Math.cos(t), -t, () => {
                buildChannelLetters(
                    builder,
                    v,
                    0,
                    y,
                    0,
                    d * 0.895,
                    h,
                    tint,
                    trim,
                    0.114,
                    1.332,
                    true,
                    italic,
                );
            });
        });
    };

    for (const [y, h, r, m, t] of [
        [3.586, 0.833, 5.245, metal, iron],
        [3.109, 0.121, 5.346, metal, steel],
        [4.086, 0.096, 5.34, metal, steel],
        [5.265, 2.38, 4.997, matte, cream],
        [7.818, 2.755, 5.031, matte, cream],
        [9.18, 0.203, 5.261, metal, white],
        [9.384, 0.206, 5.34, metal, steel],
        [9.534, 0.122, 5.249, metal, iron],
    ]) {
        drum(m, t, -0.23, y, 7.832, r, h, r, 48);
    }

    for (const a of [-1, 1]) {
        pose(-0.23 + a * 3.817, 0, 10.586, -a * 0.963, () => {
            box(matte, cream, 0, 1.722, -0.243, 4.674, 3.874, 0.678);
            box(builder.granite, stone, 0, 0.08, 0.113, 4.611, 0.993, 0.188);

            buildShopBay(builder, 0, 0.131, 1.664, 1.949, 0.642, {
                n: 2,
                id: 6,
                sill: 0.032,
                frame: iron,
            });
        });
    }

    for (let i = 0; i < path.length - 1; i++) {
        const [x, z] = path[i],
            [u, v] = path[i + 1];

        pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            const w = Math.hypot(u - x, v - z);

            buildElevation(builder, {
                w: w + 0.017,
                base: 4.149,
                h: 2.396,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: cream,
            });

            buildElevation(builder, {
                w: w + 0.025,
                base: 6.478,
                h: 2.617,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: cream,
            });

            for (const y of [6.545, 7.318, 8.094, 8.76]) {
                box(matte, red, 0, y, 0.048, w + 0.036, 0.228, 0.121);
            }

            if (i === 6 || i === 10 || i === 15) {
                buildShopBay(builder, 0, 0.101, 0.621, 7.59, 0.439, {
                    sill: 0.013,
                    frame: steel,
                    n: 1,
                    id: 7,
                });
            }
        });
    }

    buildGlassRibbon(builder, ellipse(-0.23, 7.832, 5.13, 5.134, 2.174, 0.972, 9), 4.104, 6.389, {
        n: 6,
        rows: 1,
        step: 1.02,
        seed: 0.816,
    });

    strip('ОРИОН', 5.171, 10.059, 8.671, 1.081, 0x12_6a_d1, 0x15_37_79);
    strip('ДЕЛОВОЙ ЦЕНТР', 5.206, 8.694, 10.979, 0.541, 0xff_ce_46, 0x86_60_43);
    strip('ДОДО ПИЦЦА', 5.293, 3.587, 7.959, 0.453, 0xff_61_1c, 0x99_35_23, 0.123);
    box(matte, red, -0.23, 1.182, 10.242, 5.379, 3.821, 0.435);

    buildShopBay(builder, -0.241, 10.523, 2.712, 0.626, 2.378, {
        frame: iron,
        n: 3,
        leaves: 2,
        door: 1,
        id: 4,
        sill: 0.032,
    });

    const y = builder.ground(0, 14.282);

    for (const s of [-1, 1]) {
        box(metal, 0x76_50_30, s * 2.871, 1.483, 11.337, 0.149, 2.668, 0.218);
    }

    for (const s of [-1, 1]) {
        pose(-0.23 + s * 1.748, 0, 11.707, s * 0.327, () => {
            box(metal, iron, 0, 1.812, 0, 1.09, 2.547, 0.553);
            buildShowcase(builder, s < 0 ? 8 : 9, 0, 1.761, 0.303, 0.863, 1.42);
            box(builder.lamp, light(0xff_ed_c4), 0, 2.788, 0.363, 0.617, 0.041, 0.19);
        });

        drum(metal, 0x54_2a_22, -0.23 + s * 2.761, 1.797, 11.874, 0.142, 2.769, 0.142, 12);
    }

    for (let i = 0; i < 3; i++) {
        const r = 3.369 + i * 0.367;

        drum(
            builder.concrete,
            0xa6_9b_8c,
            -0.229,
            0.617 - i * 0.147 - 0.098,
            10.614,
            r,
            0.196,
            r,
            32,
            0,
            0.843,
        );
    }

    for (const t of [-1.184, -0.968, -0.629, -0.317, 0, 0.317, 0.629, 0.968, 1.184]) {
        drum(
            builder.lamp,
            light(0xff_d5_a2),
            -0.23 + 4.476 * Math.sin(t),
            3.037,
            7.832 + 4.476 * Math.cos(t),
            0.11,
            0.041,
            0.11,
            9,
        );
    }

    buildPizzeriaRack(builder, 5.231, 12.407, y + 0.004, 5, -0.203);
    buildPizzeriaRack(builder, -5.071, 12.446, y + 0.064, 4, 0.206);
};

export const buildOrionBusinessCentre = builder => {
    const {metal, box, matte} = builder;

    const tag = buildStoreStrips(builder, 'orion-frontage', [
        ['ПИКАССО', 'd0b686', '572222'],
        ['ВХОД В ОФИСЫ', 'ded2ad', '704236'],
        ['ЦЕНТР ПОДОЛОГИИ', 'e6e1d1', '413a43'],
        ['ТОДЕС', '282525', 'fff9eb'],
    ]);

    const body = [
        [-16.789, -10.575],
        [-7.123, -10.575],
        [-7.09, -13.106],
        [6.281, -13.047],
        [6.281, -10.52],
        [16.797, -10.515],
        [16.797, 5.741],
        [10.537, 8.886],
        [-10.781, 8.886],
        [-16.789, 5.41],
    ];

    buildArcadeShell(builder, body, 7.718, cream, (i, w) => {
        box(metal, steel, 0, 7.368, 0.076, w + 0.073, 0.253, 0.414);
        box(metal, stone, 0, 7.152, 0.031, w + 0.054, 0.073, 0.242);

        if (i === 7) {
            for (const s of [-1, 1]) {
                const x = s * 7.327;

                buildElevation(builder, {
                    x,
                    z: 0.019,
                    w: 5.278,
                    base: 0.317,
                    h: 3.383,
                    rows: 2,
                    n: 1,
                    width: 0,
                    color: cream,
                    tile: wallFinish.whiteBrick,
                });

                builder.pose(x, 5.34, 0, 0, () => porthole(builder, 0.794));

                for (const t of [-1, 1]) {
                    box(matte, rust, x + 2.202 * t, 3.632, 0.062, 1.041, 6.937, 0.237);
                }

                buildShopBay(builder, x, 0.079, 1.727, 1.045, 1.77, {
                    n: 2,
                    id: 5,
                    frame: white,
                    sill: 0.039,
                });
            }
        } else if (i === 6 || i === 8) {
            buildElevation(builder, {
                z: 0.022,
                w,
                base: 0.434,
                h: 3.422,
                n: 4,
                width: 0.928,
                height: 1.884,
                tile: wallFinish.whiteBrick,
                color: cream,
                rows: 2,
            });

            if (i === 6) {
                buildChannelLetters(
                    builder,
                    'ПИКАССО',
                    0,
                    3.757,
                    0.139,
                    3.498,
                    0.441,
                    0x56_29_1e,
                    0x3c_20_15,
                    0.095,
                );
            } else {
                tag(2, 0, 3.817, 0.113, 3.55, 0.421);
            }
        } else if (i === 9 || i === 5) {
            const x = (i === 9 ? -1 : 1) * (w * 0.5 - 2.831);

            buildElevation(builder, {
                w,
                z: 0.018,
                base: 0.315,
                h: 6.831,
                width: 0,
                tile: wallFinish.brick,
                color: rust,
            });

            for (let j = 0; j < 7; j++) {
                box(matte, cream, 0, 0.571 + j * 0.942, 0.049, w + 0.056, 0.391, 0.034);
            }

            const side = i === 5 ? 1 : -1;
            builder.pose(x, 0, 0, 0, () => portal(builder, tag, side));
            builder.pose(x, 5.468, 0.117, 0, () => porthole(builder, 0.491));

            if (i === 5) {
                tag(3, -1.318, 3.543, 0.152, 3.248, 0.618);
            }
        } else {
            buildElevation(builder, {
                w,
                z: 0.012,
                base: 0.367,
                h: 3.36,
                rows: 2,
                width: 1.218,
                height: 1.567,
                n: Math.ceil(w / 2.673),
                color: rust,
                tile: wallFinish.brick,
                seed: i * 0.721,
            });

            box(matte, cream, 0, 3.628, 0.112, w + 0.073, 0.226, 0.173);

            if (i === 2) {
                buildShopBay(builder, 0, 0.134, 2.278, 0.113, 2.51, {
                    frame: iron,
                    door: 0,
                    leaves: 2,
                    n: 2,
                    id: 6,
                    sill: 0.029,
                });

                box(metal, iron, 0, 2.754, 0.949, 3.567, 0.19, 1.918);
            }
        }
    });

    rotunda(builder);
    // vaulted roof above the rear hall
    const arch = ellipse(0, 7.623, 6.734, 1.613, PI, 0, 12);

    builder.skin(
        metal,
        0x93_8e_82,
        [-13.397, 5.46].map(z => arch.map(([x, y]) => [x, y, z])),
    );

    for (const z of [-13.388, 5.41]) {
        builder.skin(matte, rust, [
            arch.map(([x]) => [x, 7.587, z]),
            arch.map(([x, y]) => [x, y, z]),
        ]);

        builder.line(
            metal,
            steel,
            arch.map(([x, y]) => [x, y, z]),
            0.187,
            0.176,
        );
    }
};
