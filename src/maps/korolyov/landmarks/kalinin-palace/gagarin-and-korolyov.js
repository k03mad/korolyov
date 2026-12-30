import {
    createBronzeCastingTools,
    buildBronzePortrait,
} from '../../../../city/architecture/bronze-sculpture.js';

// coordinates in millimetres above the upper slab, looking towards the two sitters
const {PI, sin, cos, abs, hypot, exp} = Math;
const alloy = 0xd1_da_d9;
const lapel = 0xac_be_bc;
const rim = 0xe9_eb_e4;
const edge = 0x89_99_99;
const recess = 0x63_7b_75;
const polish = 0xff_ef_c6;
const wave = x => exp(-x * x);
const shape = (a, e) => Math.sign(a) * abs(a) ** e;
const sample = (n, f) => Array.from({length: n + 1}, (_, i) => f(i / n, i));
const product = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const unit = ([x, y, z]) => {
    const r = 1 / (hypot(x, y, z) || 1);
    return [x * r, y * r, z * r];
};

const diff = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
];

// parallel transport around a bent knee keeps the pressed trouser crease continuous
const foundry = (builder, metal) => {
    const sculpt = (tint, rows, flip = false, shade = null) => {
        let h = 0;

        const strips = rows.map((row, i) => {
            if (i) {
                h += hypot(...diff(row[0], rows[i - 1][0]));
            }

            let u = 0;

            return row.map(([x, y, z], j) => {
                if (j) {
                    u += hypot(...diff([x, y, z], row[j - 1]));
                }

                return [x, y, z, u / 613, h / 613];
            });
        });

        builder.skin(metal, tint, strips, flip, shade);
    };

    const tube = (col, list, n = 14, ref = [1, 0, 0], crease = 0, shade = null) => {
        let side = ref;

        sculpt(
            col,
            list.map(([x, y, z, r, d = r, fold = 0], i) => {
                const t = unit(
                    diff(list[Math.min(i + 1, list.length - 1)], list[Math.max(0, i - 1)]),
                );

                const q = product(t, side);
                side = unit(side.map((a, j) => a - t[j] * q));
                const face = cross(side, t);

                return sample(n, v => {
                    const a = (v * 2 - 1) * PI,
                        c = cos(a),
                        s = sin(a);

                    const bias =
                        (fold * (0.64 * sin(3 * a + 1.714 * i) + 0.347 * cos(5 * a - 0.746 * i)) +
                            crease *
                                (2.45 * sin(5 * a + 0.21 * i) + 1.08 * sin(9 * a - 0.34 * i))) *
                        Math.min(1, r * 0.057);

                    const w = s * (r + bias);
                    const h = c * (d + bias + crease * 5.257 * wave(s / 0.151));
                    const b = fold * (cos(a * 1.72 - 0.87 * i) - 0.41);

                    return [
                        x + side[0] * w + face[0] * h + t[0] * b,
                        y + side[1] * w + face[1] * h + t[1] * b,
                        z + side[2] * w + face[2] * h + t[2] * b,
                    ];
                });
            }),
            false,
            shade,
        );
    };

    const welt = (col, ps, r = 2, n = 6) => {
        tube(
            col,
            ps.map((v, i) => [...v, r * (i && i < ps.length - 1 ? 1 : 0.49)]),
            n,
            abs(ps[0][0] - ps.at(-1)[0]) > abs(ps[0][1] - ps.at(-1)[1]) ? [0, 1, 0] : [1, 0, 0],
        );
    };

    const bands = (col, list, n = 24, refine = null, shade = null) => {
        sculpt(
            col,
            list.map(([y, x, z, w, f, b = f, e = 0.84], i) =>
                sample(n, t => {
                    const a = PI * (t * 2 - 1);
                    const s = sin(a);
                    const c = cos(a);

                    const u = x + w * shape(s, e),
                        v = z + (c > 0 ? f : b) * shape(c, e);

                    return refine ? refine(u, y, v, s, c, i) : [u, y, v];
                }),
            ),
            false,
            shade,
        );
    };

    return {...builder, m: metal, sculpt, tube, welt, bands};
};

const toe = (u, h, v) => [
    u * (1 - 0.113 * wave((v - 8) / 56)),
    h + 0.027 * Math.max(v - 127, 0) ** 1.374,
    v,
];

const oxford = (b, x, y, z, a, tilt = 0, roll = 0) => {
    const {bands, welt, pose, level} = b;

    pose(
        x,
        y,
        z,
        a,
        () => {
            bands(
                recess,
                [
                    [1, 0, -13, 50, 59, 51, 0.652],
                    [23, 0, -14, 51, 59, 50, 0.652],
                ],
                16,
            );

            bands(
                edge,
                [
                    [9, 0, 34, 1, 1],
                    [9, 0, 34, 58, 192, 109, 0.769],
                    [17, 0, 34, 61, 195, 112, 0.798],
                    [24, 0, 34, 61, 194, 111, 0.814],
                    [25, 0, 34, 54, 188, 106, 0.858],
                ],
                24,
                toe,
            );

            bands(
                alloy,
                [
                    [22, 0, 38, 57, 185, 111],
                    [32, 0, 38, 59, 184, 111],
                    [45, 0, 38, 58, 178, 109],
                    [57, 0, 30, 57, 166, 99],
                    [66, 0, 21, 56, 131, 89],
                    [82, 0, 5, 55, 108, 71],
                    [97, 0, 0, 51, 84, 66],
                    [118, 0, -1, 48, 59, 62],
                    [163, 0, 0, 49, 57, 59],
                ],
                24,
                (u, h, v) => {
                    const crease =
                        3.973 *
                        sin(v * 0.146 + 0.394 * cos(u * 0.08)) *
                        wave((v - 93) / 38) *
                        wave((h - 62) / 21);

                    return toe(u, h + crease, v);
                },
            );

            level(43);

            welt(
                lapel,
                [
                    [-49, 34, 164],
                    [-41, 56, 157],
                    [-22, 62, 151],
                    [3, 66, 148],
                    [26, 61, 152],
                    [42, 55, 158],
                    [49, 34, 162],
                ],
                2.09,
            );

            for (let i = 0; i < 4; i++) {
                const v = 72 + i * 12;
                const h = 103 - i * 8;

                welt(
                    i === 0 ? edge : rim,
                    [
                        [-24, h - 7, v - 2],
                        [-7, h, v + 4],
                        [5, h + 2, v],
                        [23, h - 7, v - 4],
                    ],
                    2.81,
                );
            }

            level(171);
        },
        1,
        tilt,
        roll,
    );
};

const legsShade = ([x, h, z]) =>
    0.922 -
    0.28 * wave((h - 456) / 99) * wave((z - 122) / 186) -
    0.26 * wave((h - 660) / 100) * wave((x - 322) / 126) +
    0.094 * wave((z - 587) / 51);

const legs = b => {
    const {tube, bands} = b;

    for (const [x, z, a] of [
        [-438, 565, -0.053],
        [-19, 509, -0.416],
        [385, 632, -0.114],
    ]) {
        oxford(b, x, 0, z, a);
    }

    oxford(b, 194, 398, 715, 0.254, -0.411, 0.135);

    // four pressed cuffs, including the raised boot over the other leg
    for (const rows of [
        [
            [-439, 105, 562, 65, 68],
            [-437, 98, 562, 77, 79],
            [-437, 119, 561, 74, 79, 2],
            [-439, 162, 560, 71, 79, 2],
            [-440, 248, 555, 78, 87],
            [-446, 346, 545, 82, 91],
            [-453, 437, 532, 83, 91, 5],
            [-456, 484, 512, 83, 90, 4],
            [-454, 516, 495, 87, 82, 4],
            [-447, 537, 470, 91, 80, 7],
            [-438, 546, 431, 95, 85, 5],
            [-428, 552, 379, 102, 88, 7],
            [-409, 560, 319, 105, 95, 11],
            [-404, 561, 250, 124, 111, 8],
            [-399, 562, 150, 129, 111],
            [-398, 576, 31, 104, 121],
            [-394, 586, -113, 61, 61],
        ],
        [
            [-18, 109, 510, 68, 67],
            [-19, 103, 511, 79, 81],
            [-25, 122, 510, 74, 79, 2],
            [-36, 205, 507, 75, 79],
            [-47, 290, 505, 81, 91],
            [-57, 374, 497, 81, 89, 2],
            [-62, 431, 487, 79, 87, 6],
            [-67, 469, 471, 84, 86, 8],
            [-77, 514, 454, 86, 86, 5],
            [-89, 537, 428, 88, 82, 6],
            [-106, 547, 385, 94, 83, 8],
            [-129, 552, 341, 93, 89, 5],
            [-164, 556, 282, 111, 93, 12],
            [-185, 567, 206, 113, 98, 7],
            [-206, 564, 99, 117, 112],
            [-218, 569, -28, 109, 112],
            [-222, 577, -136, 63, 74],
        ],
        [
            [385, 101, 632, 72, 78],
            [384, 96, 631, 88, 88],
            [382, 114, 629, 84, 85],
            [368, 206, 617, 85, 92, 3],
            [355, 290, 603, 89, 94],
            [341, 382, 581, 93, 107, 3],
            [330, 442, 558, 99, 104, 6],
            [322, 484, 525, 107, 102, 6],
            [310, 513, 470, 105, 93, 5],
            [293, 544, 394, 106, 94, 8],
            [278, 558, 324, 121, 107, 4],
            [252, 568, 240, 133, 117, 11],
            [243, 576, 127, 142, 129, 5],
            [244, 582, 44, 138, 121],
            [245, 579, -77, 115, 98],
            [244, 582, -175, 58, 77],
        ],
        [
            [205, 394, 704, 73, 71],
            [207, 390, 706, 90, 89],
            [214, 406, 696, 87, 87],
            [241, 462, 678, 83, 87, 3],
            [291, 560, 617, 89, 98],
            [328, 621, 582, 91, 108, 2],
            [367, 684, 531, 96, 113, 4],
            [399, 721, 491, 99, 106, 8],
            [431, 735, 450, 98, 92, 5],
            [449, 736, 409, 103, 96, 7],
            [454, 727, 358, 112, 102, 9],
            [455, 707, 307, 115, 109, 7],
            [459, 677, 259, 131, 107, 12],
            [460, 628, 175, 126, 126, 7],
            [457, 591, 84, 144, 122],
            [454, 583, -37, 128, 118],
            [444, 579, -163, 68, 71],
        ],
    ]) {
        tube(alloy, rows, 22, [1, 0, 0], 1, legsShade);
    }

    for (const [u, z, w] of [
        [-323, -19, 189],
        [347, -57, 218],
    ]) {
        bands(
            lapel,
            [
                [448, u, z, w * 0.773, 134],
                [471, u, z, w, 179],
                [573, u, z, w + 7, 221],
                [691, u, z, w, 174],
            ],
            22,
        );
    }
};

const jacketShade = ([x, h, z]) =>
    0.906 -
    0.297 * wave((abs(x) - 208) / 57) * wave((h - 871) / 211) -
    0.311 * wave((h - 637) / 72) * wave((z - 108) / 140) -
    0.097 * wave((h - 1134) / 34);

// from the cutaway hem and waist folds up to the lining of the open collar
const jacket = (b, uniform) => {
    const {m, pose, bands, orb, sculpt, welt, box, level} = b;

    const rows = uniform
        ? [
              [524, -9, -22, 207, 167, 174],
              [581, -5, -11, 211, 239, 171],
              [632, 11, -7, 203, 248, 172],
              [661, 20, -7, 201, 245, 165],
              [688, 22, -4, 197, 225, 164],
              [719, 24, -3, 183, 181, 160],
              [754, 21, 0, 180, 185, 173],
              [788, 18, 0, 175, 169, 163],
              [815, 20, 1, 181, 164, 162],
              [842, 18, 1, 187, 172, 174],
              [862, 16, 2, 189, 173, 170],
              [889, 17, 4, 191, 173, 166],
              [942, 11, 4, 206, 171, 174],
              [991, 5, 0, 218, 162, 165],
              [1049, 2, 0, 224, 142, 151],
              [1108, -1, 2, 226, 121, 139],
              [1131, 1, -1, 223, 105, 127],
              [1157, 3, -3, 141, 104, 121],
              [1175, 4, -3, 95, 89, 101],
              [1186, 6, -5, 84, 66, 93],
              [1215, 8, -9, 71, 62, 72],
              [1251, 9, -9, 59, 61, 64],
              [1281, 9, -9, 49, 56, 48],
          ]
        : [
              [506, 2, 41, 227, 153, 206],
              [554, 4, 44, 237, 192, 218],
              [610, 6, 36, 246, 217, 225],
              [667, 4, 41, 245, 229, 226],
              [709, 7, 22, 242, 219, 218],
              [764, 9, 13, 250, 231, 211],
              [792, 2, 3, 242, 235, 203],
              [817, 0, -1, 241, 222, 199],
              [849, 0, -14, 246, 226, 186],
              [881, -2, -18, 235, 232, 181],
              [907, 2, -23, 239, 224, 178],
              [935, 4, -37, 246, 221, 166],
              [966, 7, -46, 252, 205, 158],
              [1006, 5, -58, 261, 182, 156],
              [1071, 1, -68, 281, 154, 161],
              [1108, 5, -68, 251, 133, 152],
              [1129, 3, -68, 162, 119, 141],
              [1138, 2, -66, 122, 116, 131],
              [1159, 5, -67, 102, 107, 116],
              [1171, 6, -71, 96, 79, 112],
              [1204, 6, -72, 81, 68, 92],
              [1247, 5, -72, 73, 82, 87],
              [1266, 8, -64, 51, 75, 74],
          ];

    const surface = (x, y, z, s, c) => {
        const v = y + abs(x) * 0.27,
            waist = wave((y - 792) / 151);

        const fold = cos(0.082 * v + 1.316 * sin(0.017 * x)) * (8.23 + 4.09 * sin(0.027 * x));
        const pull = 6 * cos(10 * s + sin(y * 0.014)) + 4.756 * sin(17 * s - y * 0.019);
        const crease = waist * fold * 1.52 * Math.max(0, c) + pull * 0.723;
        const seam = wave((x - 8) / 9) * Math.max(0, c) * wave((y - 777) / 162);
        const closed = uniform ? wave((y - 578) / 84) : 0;

        return [
            x + s * crease,
            y +
                waist * sin(4 * s + y * 0.024) * 6.54 +
                (c > 0 ? closed * (84 - 69 * s * s + 27 * wave(x / 43)) : 0),
            z + c * (crease + 6.106 * seam),
        ];
    };

    const point = (u, h, d = 6) => {
        let i = 1;

        while (i < rows.length - 1 && rows[i][0] < h) {
            i++;
        }

        const left = rows[i - 1],
            right = rows[i];

        const t = (h - left[0]) / (right[0] - left[0]);
        const [y, x, z, w, f] = left.map((v, k) => v + (right[k] - v) * t);
        const s = shape(Math.min(0.998, Math.max(-0.998, (u - x) / w)), 1 / 0.84);

        const c = Math.sqrt(1 - s * s),
            pt = surface(u, y, z + f * shape(c, 0.84), s, c);

        pt[2] += d;
        return pt;
    };

    const patch = (col, patchRows, flip = false) =>
        sculpt(
            col,
            patchRows.map(([y, x, l, h]) => [
                point(x, y, h),
                point((x + l) * 0.5, y, h + 2),
                point(l, y, h),
            ]),
            flip,
        );

    const at = (u, h, d, build) => {
        const [x, y, z] = point(u, h, d);
        pose(x, y, z, Math.asin(u / (uniform ? 238 : 294)), build);
    };

    pose(uniform ? -331 : 344, 0, uniform ? -47 : -87, uniform ? -0.341 : 0.056, () => {
        bands(alloy, rows, 36, surface, jacketShade);

        const button = uniform ? 962 : 857,
            lap = uniform ? 1127 : 1102,
            neck = uniform ? 1172 : 1153;

        patch(rim, [
            [button - 7, -3, 16, 12],
            [button + 45, -23, 34, 13],
            [lap - 55, -62, 61, 13],
            [lap, -79, 83, 16],
            [neck, -53, 51, 16],
        ]);

        patch(recess, [
            [button, 1, 14, 20],
            [button + 54, -13, 28, 24],
            [lap - 54, -6, 19, 24],
            [lap - 34, -15, 23, 24],
            [lap - 10, -24, 24, 23],
            [lap + 5, -3, 2, 23],
        ]);

        for (const s of [-1, 1]) {
            const mid = uniform ? 61 : 84,
                wide = uniform ? 142 : 186;

            patch(
                lapel,
                [
                    [button - 26, 3, 8, 18],
                    [button + 8, 9, s * 24, 23],
                    [button + 56, 34 * s, 72 * s, 22],
                    [lap - 77, mid * 0.79 * s, wide * 0.899 * s, 21],
                    [lap - 21, mid * s, wide * s, 18],
                    [lap - 12, mid * s, wide * 0.74 * s, 20],
                    [lap - 2, mid * s, wide * 0.889 * s, 19],
                    [neck - 8, (mid + 8) * s, 89 * s, 14],
                    [neck - 2, 81 * s, 83 * s, 8],
                ],
                s > 0,
            );

            patch(
                rim,
                [
                    [lap - 39, s * 31, s * 38, 17],
                    [lap - 2, s * 8, s * 71, 23],
                    [neck - 6, s * 42, s * 69, 17],
                    [neck, s * 49, s * 61, 13],
                ],
                s < 0,
            );

            welt(
                rim,
                [
                    point(8, button, 18),
                    point(s * mid * 0.731, lap - 78, 21),
                    point(s * mid, lap, 24),
                    point(s * (mid + 5), neck - 8, 19),
                ],
                3.27,
            );

            welt(
                edge,
                [
                    point(s * 83, neck - 9, 11),
                    point(s * 69, neck - 15, 21),
                    point(s * 49, neck - 18, 23),
                    point(s * 5, lap + 4, 26),
                ],
                3.476,
            );

            welt(
                recess,
                [
                    point(wide * 0.876 * s, lap - 19, 19),
                    point(wide * 0.738 * s, lap - 13, 24),
                    point(wide * 0.831 * s, lap, 21),
                ],
                2.87,
            );
        }

        level(61);
        const first = uniform ? 709 : 758;

        for (let i = 0; i <= (uniform ? 3 : 1); i++) {
            const y = first + i * (uniform ? 82 : 96);

            at(6, y, 18, () => {
                orb(m, edge, 0, 0, 0, 14.4, 14.4, 7, 10);
                orb(m, polish, 0, 0, 3.8, 11.3, 11.3, 6.8, 10);
            });
        }

        welt(
            lapel,
            [
                point(17, button, 24),
                ...sample(11, t => point(19 - 7 * t, button - 18 - (button - 683) * t, 9.3)),
            ],
            2.239,
        );

        if (uniform) {
            for (const s of [-1, 1]) {
                welt(
                    rim,
                    [
                        [-3 + s * 113, 1156, 35],
                        [s * 181, 1141, 41],
                        [s * 201, 1135, 39],
                        [s * 245, 1118, 19],
                    ],
                    7,
                );

                pose(
                    s * 185,
                    1137,
                    39,
                    0.047,
                    () => {
                        box(m, lapel, 0, 0, 0, 119, 9, 61);
                        box(m, edge, 0, 4, 26, 119, 3, 4);
                        box(m, polish, s * 22, 5, 2, 14, 3, 14, 0, 0, -0.37);
                    },
                    1,
                    0.26,
                    -s * 0.286,
                );

                at(131 * s, 1054, 16, () => {
                    box(m, edge, 0, 3, 0, 34, 20, 7);

                    for (let j = 0; j < 3; j++) {
                        box(m, rim, 0, 10 - j * 7, 4, 35, 3.3, 4);
                    }

                    if (s === 1) {
                        for (let j = 0; j < 5; j++) {
                            const a = PI * j * 0.4;

                            b.rod(
                                m,
                                polish,
                                [0, -29, 2],
                                [19 * sin(a), -29 + cos(a) * 19, 4],
                                7,
                                7,
                                5,
                            );
                        }
                    } else {
                        orb(m, rim, 0, -28, 3, 15.2, 17.1, 7, 8);
                        box(m, edge, -2, -59, 1, 56, 11.2, 6);
                        orb(m, rim, -2, -68, 4, 14.4, 16.9, 6.5, 9);

                        welt(
                            rim,
                            [
                                [-35, -46, 4],
                                [-14, -54, 8],
                                [0, -58, 11],
                                [17, -54, 7],
                                [31, -45, 3],
                            ],
                            4,
                        );
                    }
                });
            }
        } else {
            at(159, 955, 9, () => {
                box(m, edge, -3, -9, 4, 106, 19, 7, 0, 0, 0.088);
                box(m, rim, 9, 2, 2, 40, 17, 7, 0, 0, -0.192);
                box(m, lapel, -13, 4, 6, 38, 19, 5, 0, 0, 0.244);
            });
        }

        level(171);
    });
};

// the open hand hangs over the edge of the seat, the other pair interlock
const hands = b => {
    const {pose, tube, welt, level} = b;

    const hand = (x, y, z, a, tilt, roll, side, curled = 0, size = 1) => {
        pose(
            x,
            y,
            z,
            a,
            () => {
                tube(
                    alloy,
                    [
                        [0, -86, -11, 15, 12],
                        [0, -72, 1, 39, 19],
                        [0, -62, 3, 44, 22],
                        [0, -35, 1, 42, 23],
                        [0, -7, 0, 33, 24],
                        [0, 21, 0, 30, 26],
                    ],
                    14,
                );

                level(72);

                for (let j = 0; j < 4; j++) {
                    const dx = (j - 1.5) * side * 19.89,
                        h = [66, 84, 91, 78][j];

                    const d = 10.4 + j * 0.414,
                        fold = 14 + curled * 22;

                    tube(
                        j % 2 ? lapel : alloy,
                        [
                            [dx * 1.12, -67 - h * (1 - 0.39 * curled), -fold - 9, 1, 1],
                            [
                                dx * 1.15,
                                -61 - h * (1 - 0.379 * curled),
                                -fold - 4,
                                d * 0.738,
                                d * 0.682,
                            ],
                            [
                                dx * 1.136,
                                -64 - h * (0.795 - 0.241 * curled),
                                -fold * 0.72,
                                d * 0.789,
                                d * 0.853,
                            ],
                            [
                                dx * 1.158,
                                -62 - h * (0.549 - 0.11 * curled),
                                -fold * 0.293,
                                d * 0.941,
                                d * 0.943,
                            ],
                            [dx * 1.09, -61 - h * 0.277, 0, d, d],
                            [dx, -67, 6, d * 1.023, d],
                            [dx * 0.936, -53, 7, d, d],
                        ],
                        9,
                    );

                    welt(
                        lapel,
                        [
                            [dx, -65, 24],
                            [dx * 0.77, -41, 24],
                            [dx * 0.27, -15, 21],
                        ],
                        3.71,
                    );
                }

                tube(
                    alloy,
                    [
                        [51 * side, -91, -35, 3.8, 4],
                        [55 * side, -86, -28, 11, 11],
                        [54 * side, -68, -18, 14, 14],
                        [49 * side, -54, -6, 16, 16],
                        [39 * side, -36, -3, 19, 21],
                        [24 * side, -17, -5, 19, 21],
                        [14 * side, -6, -2, 16, 16],
                    ],
                    11,
                );

                level(171);
            },
            size,
            tilt,
            roll,
        );
    };

    hand(-458, 678, 445, -0.371, -0.794, 0.199, 1, 0.415, 1.048);
    hand(-38, 896, -94, -0.281, -0.545, 0.112, -1, 0.276, 0.953);
    hand(204, 774, 162, 0.237, -0.395, 1.387, -1, 0.63, 0.993);
    hand(373, 784, 179, -0.318, -0.038, -1.34, 1, 0.821, 1.087);
};

const armsShade = ([, h, z]) => 0.96 - 0.179 * wave((h - 732) / 46) - 0.116 * wave(z / 72);

const arms = b => {
    const {tube, bands, welt} = b;

    const sleeves = [
        [
            [-455, 669, 456, 44, 44],
            [-456, 679, 448, 65, 58],
            [-458, 687, 441, 66, 59],
            [-469, 708, 412, 62, 54, 4],
            [-489, 741, 364, 63, 59, 3],
            [-506, 769, 317, 67, 61, 6],
            [-521, 801, 264, 71, 68, 6],
            [-534, 834, 212, 73, 71, 8],
            [-539, 851, 180, 69, 67, 9],
            [-542, 872, 159, 70, 69, 11],
            [-543, 893, 134, 74, 68, 9],
            [-549, 928, 105, 73, 67, 10],
            [-554, 948, 97, 75, 72, 9],
            [-546, 993, 63, 82, 84, 7],
            [-540, 1033, 45, 84, 92],
            [-534, 1066, 41, 86, 98],
            [-531, 1072, 39, 58, 74],
        ],
        [
            [-44, 891, -87, 45, 38],
            [-46, 903, -94, 62, 56],
            [-47, 917, -102, 61, 56],
            [-47, 929, -113, 61, 56, 4],
            [-47, 937, -146, 67, 63, 5],
            [-52, 942, -185, 68, 61, 4],
            [-54, 945, -205, 71, 69, 4],
            [-57, 948, -225, 74, 72, 5],
            [-65, 954, -241, 73, 71, 7],
            [-78, 964, -243, 71, 66, 8],
            [-87, 987, -235, 71, 81, 8],
            [-99, 1038, -206, 74, 88, 4],
            [-115, 1073, -193, 77, 82, 3],
            [-119, 1083, -185, 60, 67],
        ],
        [
            [206, 777, 154, 47, 48],
            [189, 780, 150, 81, 73],
            [179, 779, 143, 81, 76],
            [153, 777, 117, 78, 79, 6],
            [133, 783, 76, 79, 85, 11],
            [114, 785, 29, 82, 84, 9],
            [99, 795, -32, 86, 87, 9],
            [102, 810, -75, 88, 84, 10],
            [102, 838, -119, 85, 84, 10],
            [106, 863, -134, 77, 81, 11],
            [107, 914, -152, 82, 84, 7],
            [112, 980, -169, 88, 93, 6],
            [116, 1022, -174, 94, 105],
            [121, 1036, -176, 84, 89],
        ],
        [
            [368, 782, 174, 49, 49],
            [379, 787, 170, 75, 69],
            [396, 791, 163, 75, 73],
            [434, 793, 149, 74, 76, 6],
            [483, 797, 125, 81, 83, 8],
            [523, 805, 88, 88, 91, 13],
            [565, 823, 44, 95, 96, 7],
            [596, 847, -11, 92, 85, 6],
            [609, 862, -54, 87, 84, 11],
            [611, 875, -78, 86, 86, 12],
            [610, 902, -104, 89, 87, 8],
            [609, 929, -123, 91, 89, 9],
            [603, 979, -157, 95, 101, 6],
            [596, 1022, -169, 94, 103],
            [587, 1041, -175, 77, 88],
        ],
    ];

    sleeves.forEach((s, i) => {
        const dir = i < 2 ? [1, 0, 0] : [0, 1, 0];
        tube(alloy, s, 20, dir, 0.4, armsShade);
        const [x, y, z] = s[0];
        const [u, h, v] = s[2];
        const cuff = unit([x - u, y - h, z - v]);

        tube(
            rim,
            [
                [x + 9 * cuff[0], y + 9 * cuff[1], z + 9 * cuff[2], 39, 39],
                [x, y, z, 45, 43],
                [u, h, v, 51, 46],
            ],
            16,
            dir,
        );

        tube(
            edge,
            s
                .slice(0, 3)
                .map((a, j) => [
                    ...a.slice(0, 3),
                    a[3] + (j === 1 ? 2 : 0),
                    a[4] + (j === 1 ? 2 : 0),
                ]),
            20,
            dir,
        );
    });

    // a shallow shoulder line continues the sleeve head under each epaulette
    for (const [x, z, s, y, r] of [
        [-528, 49, -1, 1127, 95],
        [-118, -179, 1, 1127, 93],
        [124, -172, -1, 1096, 101],
        [589, -166, 1, 1100, 105],
    ]) {
        bands(
            alloy,
            [
                [y - 143, x, z, 65, r * 0.626],
                [y - 108, x, z, 86, r],
                [y - 66, x, z, 94, r * 1.136],
                [y - 34, x - s * 12, z, 99, r * 1.095],
                [y - 9, x - s * 32, z, 97, r],
                [y + 7, x - s * 57, z, 84, r * 0.763],
                [y + 14, x - s * 92, z, 57, r * 0.427],
                [y + 12, x - s * 98, z, 12, 16],
            ],
            19,
            (u, h, v) => [u, h - 0.176 * s * (u - x), v],
            armsShade,
        );

        welt(
            lapel,
            [
                [x + s * 17, y - 75, z + 109],
                [x + s * 19, y - 31, z + 94],
                [x + s * 13, y - 13, z + 68],
                [x + s * 3, y, z + 22],
                [x - s * 2, y + 2, z - 22],
                [x - s * 3, y - 9, z - 61],
            ],
            2.914,
        );
    }

    hands(b);
};

// curved peak, rolled piping, chinstrap, badge and winged star
const peak = (v, d, h) => {
    const x = v * 180 - 90;
    const k = 1 - (x / 94) ** 2;
    return [x, 39 + h + 7 * k - 14 * d * k, 60 + Math.sqrt(5537 * k) + 57 * d * k];
};

const slope = (x, y, z) => [x, y + 0.133 * z + 0.044 * x, z];

const cap = b => {
    const {m, bands, sculpt, orb, welt, pose, box, level} = b;

    pose(-296, 1311, -49, -0.59, () => {
        bands(
            edge,
            [
                [31, 0, 1, 85, 114, 107],
                [35, 0, 1, 99, 117, 112],
                [44, 0, 1, 101, 118, 113],
                [74, 0, 0, 104, 121, 119],
                [83, 1, 2, 112, 126, 126],
            ],
            36,
            slope,
        );

        bands(
            alloy,
            [
                [61, 0, 0, 105, 117, 111],
                [72, 0, 1, 122, 134, 132],
                [88, 0, 4, 137, 144, 141],
                [107, 0, 5, 142, 146, 153],
                [123, 1, 6, 137, 142, 149],
                [127, 2, 6, 122, 132, 142],
                [129, 3, 5, 83, 102, 106],
                [132, 5, 6, 2, 2, 2],
            ],
            40,
            (x, y, z, s, c) => [
                x,
                y + 0.324 * z + 0.041 * x + 3 * sin(s * 9.618) * sin(c * 6.811),
                z,
            ],
        );

        sculpt(
            recess,
            [0, 0.357, 0.8, 1].map(d => sample(24, t => peak(t, d, -7))),
            false,
        );

        sculpt(
            lapel,
            [0, 0.357, 0.8, 1].map(d => sample(24, t => peak(t, d, 1))),
            true,
        );

        welt(
            edge,
            sample(24, t => peak(t, 1, -3)),
            4.27,
        );

        level(54);

        welt(
            rim,
            sample(18, v => {
                const a = v * 2.9 - 1.45;
                return slope(102 * sin(a), 43 + 4 * cos(a), 121 * cos(a));
            }),
            3.66,
        );

        for (const s of [-1, 1]) {
            orb(m, rim, s * 101, 43, 14, 3, 9, 10, 9);
        }

        pose(
            0,
            82,
            122,
            0,
            () => {
                orb(m, edge, 0, 1, 2, 21, 18, 4, 16);
                orb(m, lapel, 0, 1, 5, 16, 15, 4, 16);

                for (let j = 0; j < 5; j++) {
                    const a = j * PI * 0.4;
                    b.rod(m, rim, [0, 3, 9], [13 * sin(a), 3 + 12 * cos(a), 9], 5, 4, 4);
                }

                box(m, edge, 0, -13, 7, 43, 3.3, 4);
            },
            1,
            -0.114,
        );

        for (const s of [-1, 1]) {
            welt(
                edge,
                sample(11, t => [s * t * 63, 157 + 7 * t * t, 146 - 16 * t * t]),
                4,
            );
        }

        orb(m, rim, 1, 159, 146, 9, 12, 4, 8);
        level(171);
    });
};

export const buildGagarinAndKorolyovFigures = builder => {
    const toolkit = createBronzeCastingTools(builder, true);
    const b = foundry(builder, toolkit.metal);
    builder.level(171);

    builder.pose(
        0,
        0,
        0,
        0,
        () => {
            legs(b);
            jacket(b, true);
            jacket(b, false);
            arms(b);

            for (const young of [true, false]) {
                const [x, y, z, a, tilt, roll, r] = young
                    ? [-296, 1311, -49, -0.59, 0.047, -0.044, 1.747]
                    : [337, 1272, -146, 0.122, 0.069, 0.056, 1.904];

                builder.pose(
                    x,
                    y,
                    z,
                    a,
                    () => builder.pose(3, -931, -44, 0, () => buildBronzePortrait(toolkit, young)),
                    r,
                    tilt,
                    roll,
                );
            }

            cap(b);
        },
        0.001,
    );

    builder.level();
    return b.m;
};
