import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop, buildCladding} from '../../../../city/architecture/shopfronts/fixtures.js';

import {chaikinaOrigin, school20HallBridge} from './layout.js';

const sides = [-1, 1],
    {PI} = Math;

const chalk = 0xef_ec_e0;
const gray = 0xaf_af_a6;
const ink = 0x42_44_48;
const pearl = 0xdd_dc_d5;
const cream = 0xe6_ca_6e;
const orange = 0xe2_8c_27;
const blue = 0x2d_3e_87;
const blood = 0xc6_38_30;
const inkBlue = 0x3c_46_56;
const zinc = 0x92_99_96;
const stone = 0x86_87_86;
const primary = [blood, orange, 0xf5_c9_3c];

const arch = (builder, span, col) => {
    const {box, matte} = builder;

    const head = 5.543,
        r = span * 0.5 - 0.332;

    const wall = (z, high) =>
        Array.from({length: 19}, (_, i) => {
            const a = PI * (1 - i / 18);
            return [r * Math.cos(a), high ? head : 2.537 + r * Math.sin(a), z];
        });

    const edge = (z, t) =>
        Array.from({length: 19}, (_, i) => [
            -Math.cos((i * PI) / 18) * (r + t),
            2.537 + Math.sin((i * PI) / 18) * (r + t),
            z,
        ]);

    for (const s of sides) {
        box(matte, chalk, s * (r + 0.166), 2.58, 0, 0.336, 5.931, 0.686);
        builder.skin(matte, chalk, [wall(s * 0.343, false), wall(s * 0.343, true)], s < 0);
        box(matte, col, s * (r + 0.103), 1.209, -0.347, 0.151, 2.664, 0.025);
    }

    builder.skin(matte, chalk, [wall(-0.343, false), wall(0.343, false)]);
    builder.skin(matte, col, [edge(-0.354, 0), edge(-0.354, 0.163)], true);
    box(builder.metal, ink, 0, head + 0.04, 0, span + 0.139, 0.136, 0.845);
};

const getPositions = i => {
    if (i === 1) {
        return [chalk, 0x22_57_a1, blood];
    }

    return i ? [blood, blood, 0x98_27_27] : [0x25_71_bd, chalk, blue];
};

// the south portico is a separate open arcade, with daylight between it and the school
const front = builder => {
    const {box, metal, matte} = builder;

    for (let i = 0; i < 3; i++) {
        builder.pose((i - 1) * 5.816, 0, 0, 0, () => arch(builder, 5.816, blood));
    }

    for (const [i, x] of [-8.724, -2.908, 2.908, 8.724].entries()) {
        builder.pose(x, 0, -2.613, -PI * 0.5, () =>
            arch(builder, 5.276, [cream, blue, 0x67_96_3c, blood][i]),
        );

        box(matte, blood, x, 2.67, 0.373, 0.201, 5.758, 0.091);
    }

    box(matte, gray, 0, 3.988, -6.264, 17.527, 0.468, 3.106);
    box(metal, ink, 0, 4.22, -6.28, 17.549, 0.101, 3.091);

    for (const x of [-5.793, 0, 5.793]) {
        buildShopBay(builder, x, -7.142, 4.967, 0.522, 3.211, {
            frame: pearl,
            id: 1,
            n: 5,
            door: x ? 1 : 2,
            leaves: 2,
        });

        box(builder.lamp, builder.light(0xff_eb_cc), x, 3.713, -6.037, 1.763, 0.075, 0.306);
    }

    buildStoop(builder, 0, -7.03, 16.847, 0.531, 4, 0.189, 2.866);

    for (const x of [-9.388, 9.481]) {
        box(metal, 0x6a_2a_27, x, 2.317, -7.051, 1.257, 0.713, 0.082);
        builder.panel(builder.letters('МБОУ СОШ № 20'), 0xe8_c8_78, x, 2.311, -6.992, 1.088, 0.142);
    }

    for (const s of sides) {
        builder.rod(metal, zinc, [s * 8.012, 0.12, -4.019], [s * 8.012, 0.934, -4.019], 0.051);
        builder.rod(metal, zinc, [s * 8.012, 0.93, -4.019], [s * 8.012, 1.447, -5.408], 0.052);
        builder.rod(metal, zinc, [s * 8.012, 1.424, -5.394], [s * 8.012, 0.298, -5.394], 0.054);
    }

    for (let i = 0; i < 3; i++) {
        const x = 10.62 + i * 1.392;
        builder.drum(metal, zinc, x, 3.376, -0.119, 0.061, 6.967, 0.045, 8);

        for (const [j, color] of getPositions(i).entries()) {
            const edge = k =>
                Array.from({length: 7}, (_, l) => [
                    x - 0.185 * l,
                    6.769 - k * 0.246 - l * 0.129,
                    -0.119 + 0.134 * Math.sin(l + i + k * 0.173),
                ]);

            builder.skin(matte, color, [edge(j), edge(j + 1)], true);
        }
    }
};

const schoolBand = (builder, i, width, n, base, gyms) => {
    const {box, metal, matte} = builder;

    const count = Math.max(1, Math.round(width / (gyms ? 3.556 : 6.087))),
        step = width / count;

    const rise = 3.538,
        top = 0.552 + rise * n;

    const blind = i === 6 || i === 4;
    const wall = gyms ? 0xe2_d6_af : pearl;

    buildElevation(builder, {
        w: width,
        base: 0.497,
        h: rise,
        n: count,
        rows: n,
        width: 0,
        z: 0.017,
        color: wall,
        tile: wallFinish.tile,
        seed: i + 0.817,
    });

    box(builder.concrete, stone, 0, base - 0.125, 0.031, width + 0.059, 1.425, 0.156);

    for (let j = 0; j <= n; j++) {
        const y = 0.42 + j * rise;

        if (gyms && j === 2) {
            continue;
        }

        box(matte, chalk, 0, y, 0.102, width + 0.12, 0.343, 0.332);
        box(metal, zinc, 0, y + 0.171, 0.227, width + 0.124, 0.052, 0.164);
    }

    box(matte, chalk, 0, top + 0.089, 0.041, width + 0.102, 0.637, 0.186);
    box(metal, ink, 0, top + 0.433, 0.088, width + 0.182, 0.142, 0.352);

    for (let j = 0; j <= count; j++) {
        box(matte, chalk, (j - count * 0.5) * step, top * 0.5, 0.135, 0.241, top + 0.563, 0.331);
    }

    for (let j = 0; j < count; j++) {
        const x = (j + 0.5 - count * 0.5) * step;

        if (gyms) {
            if (j > 0 && j < count - 1) {
                buildElevation(builder, {
                    x,
                    z: 0.078,
                    w: step - 0.371,
                    base: 4.152,
                    h: 6.983,
                    n: 1,
                    width: step - 0.954,
                    height: 4.841,
                    color: 0xd9_c8_99,
                    tile: wallFinish.tile,
                    kind: wallStyle.transom,
                    seed: j + 0.131,
                });

                box(metal, zinc, x, 7.649, 0.133, step - 0.894, 0.061, 0.092);

                if (j % 4 !== 1) {
                    buildShopBay(builder, x, 0.083, step - 0.671, 1.248, 2.122, {
                        n: 2,
                        id: 4,
                        frame: gray,
                        transom: 1.518,
                    });
                }
            }

            continue;
        }

        const staircase = count > 3 && j % 6 === 4 && i !== 5;
        let stripe;

        if (blind) {
            stripe = step - 0.672;
        } else {
            stripe = staircase ? 0 : 0.766;
        }

        const s = j % 2 === 0 ? -1 : 1;
        const w = step - 0.268 - stripe;

        if (stripe > 0.012) {
            let selectedColor;

            if (blind) {
                selectedColor = 0xe5_cc_73;
            } else {
                selectedColor = j % 3 === 0 ? 0xd7_b5_47 : cream;
            }

            buildElevation(builder, {
                x: x + (step - stripe - 0.264) * 0.5 * s,
                w: stripe - 0.041,
                base: 0.554,
                z: 0.074,
                h: rise,
                n: 1,
                rows: n,
                width: 0,
                color: selectedColor,
                tile: wallFinish.tile,
            });
        }

        if (!blind && w > 1) {
            buildElevation(builder, {
                x: x - stripe * 0.5 * s,
                w,
                base: 0.436,
                z: 0.089,
                h: rise,
                n: staircase ? 1 : 2,
                rows: n,
                width: staircase ? 3.324 : w * 0.5 - 0.193,
                height: staircase ? 1.416 : 2.172,
                color: chalk,
                tile: wallFinish.whitewash,
                kind: wallStyle.transom,
                seed: i + j + 0.173,
            });

            builder.level(208);

            for (let k = 0; k < n; k++) {
                if (staircase) {
                    continue;
                }

                for (const side of sides) {
                    const u = x - stripe * 0.5 * s + w * 0.25 * side;
                    box(metal, gray, u, 0.997 + k * rise, 0.174, w * 0.5 - 0.117, 0.087, 0.24);

                    if (k === 0 && i !== 8 && i !== 7) {
                        for (let l = -4; l <= 4; l++) {
                            box(
                                metal,
                                ink,
                                u + (l * (w * 0.5 - 0.255)) / 9,
                                1.884,
                                0.171,
                                0.021,
                                1.786,
                                0.026,
                            );
                        }
                    }
                }
            }

            builder.level();
        }
    }

    if (width > 9) {
        buildRainPipe(builder, width * 0.5 - 0.365, top, 0.298);
    }
};

export const buildSchool20 = (builder, building) => {
    // omit the roofed porch from the closed shell
    const points = corners(building, builder.f);
    const west = [points[0], points[1], points[9], points[12]];
    const tall = points.slice(3, 8);
    const short = [points[2], points[3], points[8], [-1.85, 5.514]];
    const roof = 0x79_7b_7a;
    buildGlassRoof(builder, west, 11.582, 0.189, zinc, roof);
    buildGlassRoof(builder, tall, 15.123, 0.193, zinc, roof);
    buildGlassRoof(builder, short, 7.895, 0.167, zinc, roof);

    for (const [i, [x, z]] of points.entries()) {
        if (i === 2 || i === 8) {
            continue;
        }

        const [u, v] = points[(i + 1) % points.length];

        const dx = u - x,
            dz = v - z;

        const cx = (x + u) * 0.5;
        const cz = (z + v) * 0.5;
        const a = Math.atan2(-dz, -dx);
        const w = Math.hypot(dx, dz);
        const base = builder.ground(cx, cz);
        const n = i >= 3 && i <= 7 ? 4 : 3;

        builder.pose(cx, 0, cz, a, () => {
            builder.box(
                builder.matte,
                pearl,
                0,
                n * 1.769,
                0.015 - 0.151,
                w + 0.09,
                n * 3.538 + 1.689,
                0.26,
            );

            schoolBand(builder, i, w, n, base, i === 12);

            if (i === 5) {
                addAddressPlate(builder, 'Космонавтов', '5А', -w * 0.5 + 3.517, 4.114, 0.35);
            }
        });
    }

    for (const [i, j] of [
        [2, 3],
        [8, 9],
    ]) {
        const [x, z] = points[i],
            [u, v] = points[j],
            w = Math.hypot(u - x, v - z);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            builder.box(builder.matte, cream, 0, 3.297, -0.085, w, 8.967, 0.18);
            schoolBand(builder, i, w, 2, 0.117, false);
        });
    }

    const [x, z] = builder.f.local(chaikinaOrigin.x - 30.391, chaikinaOrigin.z + 115.978);

    builder.pose(x, builder.ground(x, z), z, 0.084 - builder.f.a, () => {
        builder.box(builder.matte, chalk, 0, 1.871, -7.42, 19.146, 4.099, 0.321);
        front(builder);
    });

    for (const [school20X, school20Z] of [
        [21.625, -18.48],
        [12.25, -29.42],
        [22.182, -4.431],
        [24.429, -32.763],
        [8.216, 28.475],
        [-14.579, 30.847],
    ]) {
        const y = school20Z > 20 ? 15.036 : 11.503;
        builder.box(builder.metal, gray, school20X, y + 0.409, school20Z, 1.296, 0.972, 1.131);
        builder.box(builder.metal, ink, school20X, y + 0.98, school20Z, 1.494, 0.154, 1.285);
    }
};

const colouredClassrooms = (builder, w, rows, seed, base, colonnade = false) => {
    const {box, matte, metal} = builder;

    const n = Math.max(2, Math.round(w / 3.524)),
        step = w / n;

    const top = rows * 3.892 + 0.533;
    box(matte, chalk, 0, top + 0.018, 0.062, w + 0.114, 0.942, 0.43);
    box(metal, inkBlue, 0, top + 0.461, 0.194, w + 0.154, 0.104, 0.235);

    for (let j = 0; j < rows; j++) {
        const low = 0.414 + j * 3.892;
        const count = colonnade && j === 0 ? 0 : n;
        const band = primary[j];

        if (count) {
            buildElevation(builder, {
                x: 0,
                z: 0.044,
                w,
                base: low,
                h: 3.892,
                n,
                rows: 1,
                width: step - 1.071,
                height: 2.524,
                color: 0x49_53_61,
                kind: wallStyle.anthracite,
                tile: wallFinish.metal,
                seed: seed + j,
            });
        }

        box(matte, j ? chalk : inkBlue, 0, low + 0.068, 0.111, w + 0.047, j ? 0.399 : 0.569, 0.426);

        for (let i = 0; i <= n; i++) {
            const full = i > 0 && i < n;
            const x = step * (i - n * 0.5);
            const c = colonnade && j === 0 ? primary[i % 3] : band;

            if (!count && !full) {
                continue;
            }

            if (!count && i % 2 === 1) {
                continue;
            }

            const thickness = count ? 0.261 : 0.802;
            const y = count ? low + 1.963 : base + 2.036;

            box(
                matte,
                full ? c : chalk,
                x,
                y,
                thickness * 0.5 + 0.047,
                full ? 0.646 : 0.351,
                count ? 3.632 : 4.672,
                thickness,
            );

            if (count && full) {
                box(metal, chalk, x - 0.266, y, 0.241, 0.179, 3.638, 0.367);
            }
        }
    }
};

const faceGlass = (builder, w) => {
    const {box, metal, matte} = builder;
    const edge = w * 0.5;
    buildCladding(builder, 0, 0.02, w, 0.144, 9.764, inkBlue, 1.048, 0.582);

    buildGlassRibbon(
        builder,
        [
            [-edge + 0.355, 0.164],
            [edge - 0.388, 0.164],
        ],
        4.349,
        7.95,
        {n: 15, rows: 1, step: 1.787, split: false, unit: 2},
    );

    buildGlassRibbon(
        builder,
        [
            [-edge + 0.355, 0.164],
            [edge - 0.388, 0.164],
        ],
        0.54,
        3.919,
        {n: 18, rows: 1, split: false, unit: 3},
    );

    for (const s of sides) {
        box(matte, blue, s * (edge - 0.591), 5.068, 0.252, 1.224, 10.148, 0.613);
    }

    const cols = 6;

    for (let j = 0; j <= cols; j++) {
        const x = (w - 2.612) * (j / cols - 0.5);
        box(metal, primary[Math.floor(j * 0.5) % 3], x, 2.049, 0.491, 0.676, 4.398, 0.725);
        box(metal, zinc, x, 5.184, 0.973, 0.128, 10.176, 0.181);
        box(metal, inkBlue, x, 9.212, 0.535, 0.138, 0.169, 1.185);
    }

    box(metal, zinc, 0, 10.24, 0.963, w - 2.474, 0.096, 0.134);
};

const mainGlass = (builder, w, y) => {
    const {box, metal, matte} = builder;
    const span = 15.817;
    const x = -w * 0.5 + span * 0.5 + 0.582;
    buildCladding(builder, x, 0.169, span, 0.194, 12.896, blue, 1.192, 0.62);

    buildGlassRibbon(
        builder,
        [
            [x - span * 0.5 + 0.82, 0.627],
            [x + span * 0.5 - 2.458, 0.627],
        ],
        3.647,
        11.947,
        {n: 9, rows: 2, unit: 3, split: false},
    );

    for (let i = 0; i < 12; i++) {
        const dx = x + (i - 5.5) * 1.381;
        box(metal, inkBlue, dx, 8.151, 0.818, 0.104, 9.36, 0.222);

        if (i % 3 === 0) {
            box(metal, zinc, dx, 8.579, 0.859, 0.067, 9.638, 0.298);
        }
    }

    box(matte, inkBlue, x, 3.661, 0.621, span, 0.426, 1.23);

    for (const s of sides) {
        box(matte, pearl, x + 5.416 * s, 1.729, 0.706, 1.923, 3.774, 1.634);
    }

    box(metal, ink, x, 12.234, 0.611, span, 0.919, 0.616);

    builder.panel(
        builder.letters('СРЕДНЯЯ ШКОЛА № 20'),
        0xff_cb_43,
        x,
        12.285,
        0.938,
        13.152,
        0.732,
    );

    const door = x + span * 0.5 + 3.303;

    buildShopBay(builder, door, 0.354, 5.921, y + 0.369, 3.31, {
        n: 6,
        frame: gray,
        id: 8,
        door: 2,
        leaves: 2,
    });

    buildStoop(builder, door, 0.225, 6.159, y + 0.354, 3, 0.134, 1.874);
    box(metal, inkBlue, door, 3.632, 1.121, 6.425, 0.329, 2.498);
    box(builder.lamp, builder.light(0xff_df_aa), door, 3.448, 1.967, 3.904, 0.065, 0.114);
};

// a three-storey classroom wing with a lower blue gym and a glazed gallery to the old building
export const buildSchool20PrimaryWing = (builder, building) => {
    const points = corners(building, builder.f);
    const west = [points[0], points[1], points[5], points[6]];
    const east = [points[1], points[2], points[3], points[4], points[5]];
    const roof = 0x75_79_7c;
    buildGlassRoof(builder, west, 12.86, 0.225, inkBlue, roof);
    buildGlassRoof(builder, east, 10.113, 0.224, inkBlue, roof);
    const outer = points;

    for (const [i, [x, z]] of outer.entries()) {
        const [u, v] = outer[(i + 1) % outer.length],
            w = Math.hypot(u - x, v - z);

        const cx = (x + u) * 0.5,
            cz = (z + v) * 0.5;

        const tall = i === 0 || i > 4;
        const h = tall ? 12.836 : 10.098;
        const base = builder.ground(cx, cz);

        builder.pose(cx, 0, cz, Math.atan2(z - v, x - u), () => {
            builder.box(
                builder.matte,
                i === 2 ? blue : chalk,
                0,
                h * 0.5 - 0.371,
                -0.17,
                w + 0.061,
                h + 0.591,
                0.32,
            );

            if (i === 3) {
                faceGlass(builder, w);
            } else if (i === 2) {
                buildCladding(builder, 0, 0.034, w, 0.01, h, blue, 1.031, 0.618);

                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.47, 0.157],
                        [w * 0.469, 0.157],
                    ],
                    5.336,
                    9.169,
                    {step: 1.62, rows: 1, split: false, unit: 3},
                );

                builder.box(builder.matte, primary[2], 0, 4.713, 0.149, w, 1.083, 0.362);
            } else if (i === 1) {
                buildCladding(builder, 0, 0.038, w, 0.087, 12.787, inkBlue, 1.19, 0.751);
            } else {
                colouredClassrooms(builder, w, tall ? 3 : 2, i + 0.374, base, i === 4);

                if (i === 0) {
                    mainGlass(builder, w, base);
                }

                if (i === 4) {
                    buildCladding(builder, 0, 0.072, w, 0.242, 4.201, 0x78_77_77, 1.047, 0.75);

                    buildGlassRibbon(
                        builder,
                        [
                            [w * 0.217, 0.145],
                            [w * 0.491, 0.145],
                        ],
                        0.336,
                        4.118,
                        {n: 8, rows: 1, split: false, unit: 2},
                    );

                    buildShopBay(builder, -w * 0.373, 0.114, 4.756, base + 0.126, 3.396, {
                        frame: inkBlue,
                        n: 4,
                        id: 8,
                        door: 1,
                        leaves: 2,
                    });
                }
            }
        });
    }

    // a clerestory closes the return above the low roof
    const [xa, za] = points[1],
        [xb, zb] = points[5];

    builder.pose((xa + xb) * 0.5, 0, (za + zb) * 0.5, Math.atan2(za - zb, xa - xb), () => {
        buildCladding(
            builder,
            0,
            0.06,
            Math.hypot(xb - xa, zb - za),
            9.933,
            12.827,
            inkBlue,
            1.104,
            0.592,
        );
    });

    const [u, v, a] = school20HallBridge,
        [x, z] = builder.f.local(chaikinaOrigin.x + u, chaikinaOrigin.z + v);

    builder.pose(x, 0, z, a - builder.f.a, () => {
        builder.box(builder.matte, blue, 0, 5.898, 0, 5.128, 4.461, 22.26);
        builder.box(builder.metal, inkBlue, 0, 8.116, 0, 5.361, 0.215, 22.176);

        for (const s of sides) {
            builder.pose(2.567 * s, 0, 0, -s * PI * 0.5, () => {
                buildGlassRibbon(
                    builder,
                    [
                        [-10.125, 0.058],
                        [10.272, 0.058],
                    ],
                    4.468,
                    7.577,
                    {step: 1.33, rows: 1, unit: 4},
                );

                builder.box(builder.matte, 0xe5_ba_31, 0, 4.042, 0.059, 20.962, 0.731, 0.175);
            });
        }

        for (const innerX of [-2.149, 2.149]) {
            for (const innerZ of [-5.618, 5.618]) {
                builder.box(builder.concrete, zinc, innerX, 1.528, innerZ, 0.511, 4.597, 0.538);
            }
        }
    });

    builder.box(builder.metal, inkBlue, 20.296, 13.603, -1.44, 32.561, 1.653, 6.137);
    builder.box(builder.metal, gray, 20.296, 14.479, -1.44, 32.591, 0.128, 6.201);
};
