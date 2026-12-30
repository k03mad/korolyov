import {
    buildCondenser,
    addAddressPlate,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRoof,
    buildGlassRibbon,
} from '../../../../city/architecture/curtain-wall.js';

import {buildSputnikSupermarket} from './sputnik-supermarket.js';

const {PI} = Math,
    pair = [-1, 1];

const brick = 0xff_97_70;
const orange = 0xc7_68_46;
const cream = 0xef_d3_89;
const sun = 0xd5_a2_62;
const zinc = 0xb9_b2_a5;
const white = 0xe5_e4_d7;
const iron = 0x50_43_3b;
const stone = 0xa9_88_69;
const base = 3.884;
const h = 3.042;
const floors = 15;
const cap = base + floors * h;
const red = {color: brick, tile: wallFinish.brick, kind: wallStyle.flat};
const gold = {color: cream, tile: wallFinish.silicate, kind: wallStyle.flat};
const arc = ellipse(0, 2.013, 3.407, 2.752, PI - 0.718, 0.718, 12);

const right = [
    [5.072, 3.824],
    [7.434, 6.432],
    [10.262, 5.172],
    [17.987, 9.485],
    [27.23, 3.091],
    [23.762, -1.873],
    [22.408, -0.993],
    [20.453, -3.806],
    [21.748, -4.699],
    [18.532, -9.41],
    [13.636, -9.41],
    [13.636, -10.362],
    [10.251, -10.362],
    [10.251, -9.413],
    [3.331, -9.413],
];

const mirror = points => {
    const mirrored = points.map(([x, z]) => [-x, z]);
    mirrored.reverse();
    return mirrored;
};

const shaft = ellipse(0, -9.352, 3.337, 3.425, -0.018, -PI + 0.018, 14);
const roof = [...arc, ...right, ...shaft.slice(1, -1), ...mirror(right)];

const run = (builder, [x, z], [u, v], fn) =>
    builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () =>
        fn(Math.hypot(u - x, v - z)),
    );

const wall = (builder, w, face, width = 1.531, extra = {}) => {
    buildElevation(builder, {...face, w, base, rows: floors, h, width, ...extra});
};

const segment = (i, points) => [points[i], points[i + 1]];

const roundBays = builder => {
    const {box, metal, matte, level} = builder;

    // a gently bowed line of brick aprons with a white strip of frames above each
    buildGlassRibbon(builder, arc, base, cap, {
        n: 8,
        rows: floors,
        unit: 4,
        loggia: true,
        seed: 0.851,
        tint: white,
    });

    const path = arc.filter((_, i) => !(i % 2)).map(([x, z]) => [x, z + 0.046]);

    for (let i = 0; i < path.length - 1; i++) {
        run(builder, ...segment(i, path), w => {
            for (let j = 0; j < floors; j++) {
                const y = base + h * j;

                box(
                    matte,
                    j % 6 === 5 ? 0xd3_74_52 : orange,
                    0,
                    y + 0.397,
                    0.01,
                    w + 0.066,
                    1.327,
                    0.149,
                );

                if (!j) {
                    continue;
                }

                level(178);
                box(metal, zinc, 0, y + 1.031, 0.066, w + 0.046, 0.054, 0.139);
                level();
            }

            buildElevation(builder, {
                ...red,
                w: w + 0.041,
                base: cap - 0.334,
                z: 0.089,
                h: 1.393,
                width: 0,
            });
        });
    }

    for (const s of pair) {
        const l = arc.at(-1)[0],
            r = right[0][0];

        wall(builder, r - l + 0.048, red, 1.657, {
            x: s * (l + r) * 0.5,
            z: right[0][1],
            seed: 0.732 + s * 0.711,
        });

        if (s > 0) {
            buildCondenser(builder, 3.624, base + 2.124 * h, 3.96, -1, 0.744);
        }

        buildCondenser(builder, s * 4.704, base + (s < 0 ? 6.007 : 9.994) * h, 3.917, 1, 0.781);

        buildElevation(builder, {
            ...red,
            x: s * (l + r) * 0.5,
            z: right[0][1],
            w: r - l + 0.064,
            base: cap - 0.034,
            h: 1.081,
            width: 0,
        });
    }
};

const loggia = (builder, w, seed) => {
    const {box, metal, matte, level} = builder;
    wall(builder, w, gold, w - 0.109, {kind: wallStyle.loggia, height: 1.721, seed});

    for (const y of [base, cap]) {
        box(metal, zinc, 0, y + 0.026, 0.066, w + 0.06, 0.129, 0.124);
    }

    buildElevation(builder, {...gold, w, base: cap - 0.016, h: 1.061, width: 0});
    level(279);

    for (let i = 0; i < floors; i++) {
        const y = base + h * i;
        box(matte, 0xcf_a8_74, 0, y + 0.047, 0.037, w + 0.053, 0.167, 0.094);
        box(metal, white, 0, y + 0.873, 0.056, w + 0.081, 0.066, 0.138);
        box(metal, white, -w * 0.5 + 0.027, y + 1.719, 0.037, 0.081, 1.784, 0.086);
    }

    level();
};

const wing = (builder, s) => {
    const {box, matte, metal, level} = builder;

    const side = (i, fn) => {
        const a = right[i],
            b = right[i + 1];

        if (s === 1) {
            run(builder, a, b, fn);
        } else {
            run(builder, [-b[0], b[1]], [-a[0], a[1]], fn);
        }
    };

    for (const i of [0, 1]) {
        side(i, w => loggia(builder, w, 0.37 + 0.22 * i + s * 0.128));
    }

    side(2, w => {
        const ww = w * 0.469;
        wall(builder, w - ww, red, 1.721, {x: -s * ww * 0.5, seed: 0.762 * s});
        wall(builder, ww, red, 3.246, {x: s * (w - ww) * 0.5, seed: 0.183 * s});
        buildElevation(builder, {...red, w, base: cap - 0.056, h: 1.113, width: 0});
        buildElevation(builder, {...gold, w, width: 0, base: -0.546, h: base + 0.568});

        if (s < 0) {
            const x = -2.023;
            box(matte, 0x74_3c_26, x, 5.316, -0.019, 3.561, 2.453, 0.219);
            box(matte, orange, x, 4.538, 0.173, 3.661, 1.131, 0.349);
            box(metal, stone, x, 5.107, 0.249, 3.771, 0.071, 0.249);
        }

        if (s < 0) {
            buildCondenser(builder, -0.021, 5.436, 0.132, 1, 0.756);
        }

        box(metal, stone, 0, base + 0.058, 0.064, w + 0.117, 0.161, 0.143);

        if (s > 0) {
            box(metal, iron, 2.009, 1.444, 0.059, 3.836, 2.981, 0.083);
            box(matte, 0xcb_92_70, 1.833, 1.208, 0.103, 3.326, 2.495, 0.079);
        }

        for (const k of s < 0 ? [3, 7, 10, 13] : [3, 5, 11]) {
            buildCondenser(builder, -s * 0.566, base + h * k - 0.261, 0.077, s, 0.79);
        }
    });

    side(3, w => {
        const a = w * 0.677,
            b = w - a;

        // the flank has a pair of tall windows and a much narrower kitchen light
        wall(builder, a, red, 1.687, {x: -s * b * 0.5, seed: 0.537 * s, n: 2});

        wall(builder, b, gold, b - 0.306, {
            x: s * a * 0.5,
            height: 1.671,
            kind: wallStyle.balcony,
            seed: 0.168 * s,
        });

        buildElevation(builder, {...red, base: -0.425, w, h: base + 0.443, width: 0});
        buildElevation(builder, {...red, base: cap - 0.037, w, h: 1.133, width: 0});
        box(matte, orange, 0, 0.373, 0.002, w, 0.873, 0.115);
        addAddressPlate(builder, 'МАРИНЫ ЦВЕТАЕВОЙ', '1Б', -s * (w * 0.5 - 1.228), 3.619, 0.104);
    });

    side(4, w => {
        const ww = w * 0.44;
        wall(builder, w - ww, red, 1.554, {x: -s * ww * 0.5, seed: 0.131 * s});
        wall(builder, ww, red, 0.851, {x: s * (w - ww) * 0.5, seed: 0.773 * s});
        buildElevation(builder, {...red, base: -0.435, w, h: base + 0.44, width: 0});
        buildElevation(builder, {...red, base: cap - 0.01, w, h: 1.062, width: 0});

        for (const k of [3, 9]) {
            buildCondenser(builder, s * 2.351, base + h * k + 0.465, 0.153, -s, 0.717);
        }
    });

    for (const i of [5, 6, 7]) {
        side(i, w => {
            const hasWindow = i === 6;
            wall(builder, w, red, hasWindow ? 1.53 : 0, {seed: s * 0.333});
            buildElevation(builder, {...red, base: -0.422, w, h: base + 0.425, width: 0});
            buildElevation(builder, {...red, base: cap - 0.022, w, h: 1.081, width: 0});

            if (hasWindow) {
                for (let k = 0; k < floors; k++) {
                    const y = base + k * h;
                    box(matte, stone, 0, y, 1.008, w + 0.064, 0.196, 2.038);

                    box(
                        matte,
                        k < 3 || k >= 13 ? orange : 0xd9_b3_79,
                        0,
                        y + 0.544,
                        1.962,
                        w + 0.081,
                        1.131,
                        0.181,
                    );

                    for (const pairSide of pair) {
                        box(
                            matte,
                            k < 3 || k >= 13 ? orange : 0xd9_b3_79,
                            w * 0.499 * pairSide,
                            y + 0.544,
                            1.543,
                            0.168,
                            1.129,
                            0.855,
                        );
                    }

                    level(227);
                    box(metal, iron, 0, y + 1.152, 2.02, w + 0.093, 0.058, 0.165);
                    level();
                }
            }
        });
    }

    for (const i of [8, 9, 10, 11, 12]) {
        side(i, w => {
            const width = i === 10 || i === 12 ? 0 : 1.614;

            const bands =
                i === 11
                    ? [[0, 15, gold]]
                    : [
                          [0, 4, gold],
                          [4, 9, red],
                          [9, 14, gold],
                          [14, 15, red],
                      ];

            for (const [a, b, t] of bands) {
                wall(builder, w, t, width, {
                    rows: b - a,
                    base: base + a * h,
                    seed: s * 0.676 + a * 0.057,
                });
            }

            buildElevation(builder, {...red, base: -0.433, w, h: base + 0.444, width: 0});
            buildElevation(builder, {...red, base: cap - 0.021, w, h: 1.077, width: 0});
        });
    }

    side(13, w => {
        wall(builder, w, red, 1.773, {n: 2, seed: 0.276 * s, kind: wallStyle.return});
        buildElevation(builder, {...red, base: -0.444, w, h: base + 0.45, width: 0});
        buildElevation(builder, {...red, base: cap - 0.043, w, h: 1.093, width: 0});

        for (let i = 0; i < floors; i++) {
            const y = base + h * i;
            box(matte, sun, 0, y + 0.054, 0.815, w + 0.016, 0.226, 1.804);
            box(metal, iron, 0, y + 1.179, 1.659, w, 0.065, 0.067);
            box(metal, iron, 0, y + 0.279, 1.665, w, 0.051, 0.056);

            for (const u of [-0.49, -0.25, 0, 0.25, 0.49]) {
                box(metal, iron, u * w, y + 0.648, 1.66, 0.054, 1.124, 0.043);
            }

            level(149);

            for (let j = 0; j < 29; j++) {
                box(
                    metal,
                    0x6a_53_41,
                    ((j + 0.5) / 29 - 0.5) * w,
                    y + 0.747,
                    1.655,
                    0.028,
                    0.912,
                    0.029,
                );
            }

            level();
        }
    });
};

const stairTower = builder => {
    const {box, matte, metal, lamp, light, pose} = builder;
    const foot = 3.486;

    for (let i = 0; i < shaft.length - 1; i++) {
        run(builder, shaft[i], shaft[i + 1], w => {
            if (i === 6 || i === 7) {
                buildGlassRibbon(
                    builder,
                    [
                        [-w * 0.5, 0],
                        [w * 0.5, 0],
                    ],
                    foot,
                    cap - 2.936,
                    {rows: 19, n: 1, unit: 4, tint: 0xe1_e9_e9, seed: 0.731, blue: true},
                );
            } else {
                buildElevation(builder, {
                    ...gold,
                    w: w + 0.046,
                    base: foot,
                    h: cap - 0.816 - foot,
                    width: 0,
                });
            }

            for (const k of [10, 11, 12, 14]) {
                const y = base + h * k;
                const thick = k === 14 ? 4.129 : 1.2;
                box(matte, orange, 0, y + thick * 0.5, 0.087, w + 0.069, thick, 0.269);
                box(metal, zinc, 0, y + thick, 0.118, w + 0.082, 0.079, 0.297);
            }

            buildElevation(builder, {
                ...red,
                w: w + 0.073,
                z: 0.171,
                base: -0.431,
                h: foot + 0.495,
                width: 0,
            });
        });
    }

    pose(6.76, 0, -9.478, PI, () =>
        buildEntrance(builder, 0, 0.156, 0, {color: orange, door: 0x5d_43_3f, index: 1}),
    );

    for (const s of pair) {
        box(matte, orange, 6.748 * s, 3.227, -11.143, 7.596, 0.257, 3.735);
        box(metal, zinc, 6.744 * s, 3.112, -13.036, 7.728, 0.151, 0.093);

        for (const x of [3.472, 10.135]) {
            box(matte, orange, s * x, 1.382, -12.678, 0.512, 3.516, 0.422);
        }

        box(lamp, light(0xff_e6_c6), s * 6.738, 3.042, -11.555, 2.948, 0.033, 0.107);
    }
};

export const buildSputnikTower = builder => {
    const {matte, metal, box} = builder;
    roundBays(builder);

    for (const s of pair) {
        wing(builder, s);
    }

    stairTower(builder);
    buildGlassRoof(builder, roof, cap + 1.096, 0.148, zinc, 0x81_79_6a);
    box(matte, 0xb3_6a_4c, 0, cap + 1.494, -4.752, 7.018, 1.094, 4.552);
    box(metal, iron, 0, cap + 2.099, -4.741, 7.127, 0.211, 4.696);

    for (const x of [-14.951, 14.951]) {
        box(matte, orange, x, cap + 1.371, -2.636, 2.18, 0.754, 1.923);
    }

    buildSputnikSupermarket(builder);
};
