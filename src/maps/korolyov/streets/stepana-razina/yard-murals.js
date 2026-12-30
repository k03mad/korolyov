import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';

const {PI} = Math;
const ochre = 0xc4_92_5e;
const steel = 0x5d_56_53;
const umber = 0x82_5a_40;
const dark = 0x27_2f_39;

const brick = 0xab_5e_4d,
    ink = 0x29_43_75;

const pen = ctx => {
    let seed = 4441;
    const rand = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647;

    const shape = (tone, vertices, edge, w = 0.9) => {
        ctx.beginPath();

        for (const [x, y] of vertices) {
            ctx.lineTo(x, y);
        }

        if (tone) {
            ctx.closePath();
            ctx.fillStyle = tone;
            ctx.fill();
        }

        if (edge) {
            ctx.lineWidth = w;
            ctx.strokeStyle = edge;
            ctx.stroke();
        }
    };

    const dot = (tone, x, y, r, b = r, tilt = 0) => {
        ctx.beginPath();
        ctx.ellipse(x, y, r, b, tilt, 0, PI * 2);
        ctx.fillStyle = tone;
        ctx.fill();
    };

    const star = (x, y, r, tone) => {
        const a = Array.from({length: 10}, (_, i) => {
            const d = i % 2 ? r * 0.438 : r,
                t = i * PI * 0.2;

            return [x + Math.sin(t) * d, y - Math.cos(t) * d];
        });

        shape(tone, a, '#f9d1c5', 1.142);
    };

    const flower = (x, y, k = 5) => {
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * PI * 2;

            dot(
                i % 2 ? '#6da4d1' : '#5595c2',
                x + k * Math.cos(a),
                y + k * Math.sin(a),
                k * 0.778,
                k * 0.616,
                a,
            );
        }

        dot('#f6d982', x, y, k * 0.575);
    };

    return {rand, shape, dot, star, flower};
};

const flight = (ctx, {shape, dot, star}) => {
    const pale = '#bbe2ce';
    const inkBlue = '#284342';
    const sky = '#a2d9d4';
    const wing = '#427e4c';
    ctx.save();
    ctx.translate(116, 28);

    shape(
        wing,
        [
            [171, 99],
            [22, 53],
            [107, 120],
            [169, 130],
        ],
        inkBlue,
        2,
    );

    shape(
        '#488d6a',
        [
            [191, 102],
            [251, 77],
            [267, 78],
            [240, 102],
        ],
        inkBlue,
        1.5,
    );

    shape(
        '#34865f',
        [
            [235, 112],
            [255, 61],
            [269, 58],
            [273, 69],
            [264, 117],
        ],
        inkBlue,
        2,
    );

    star(259, 82, 12, '#eff0dc');
    const fill = ctx.createLinearGradient(0, 89, 0, 145);

    for (const [a, b] of [
        [0, '#2b633c'],
        [0.259, '#68a24f'],
        [0.567, '#214637'],
        [0.648, '#669988'],
        [1, '#b3d2c8'],
    ]) {
        fill.addColorStop(a, b);
    }

    shape(
        fill,
        [
            [74, 98],
            [122, 91],
            [174, 94],
            [244, 104],
            [284, 117],
            [264, 124],
            [150, 142],
            [93, 136],
            [75, 125],
        ],
        inkBlue,
        1.85,
    );

    shape(
        '#76bccc',
        [
            [103, 92],
            [123, 79],
            [148, 79],
            [165, 85],
            [169, 94],
        ],
        inkBlue,
        2.4,
    );

    for (const x of [119, 133, 145, 155]) {
        shape(
            null,
            [
                [x + 2, 79],
                [x, 93],
            ],
            inkBlue,
            2,
        );
    }

    shape(
        null,
        [
            [106, 93],
            [121, 79],
            [152, 79],
        ],
        pale,
        1.415,
    );

    shape(
        wing,
        [
            [225, 110],
            [273, 114],
            [294, 131],
            [249, 126],
        ],
        inkBlue,
        1.664,
    );

    shape(
        wing,
        [
            [117, 121],
            [159, 110],
            [288, 166],
            [284, 176],
            [154, 150],
        ],
        inkBlue,
        2,
    );

    shape(
        '#33594b',
        [
            [134, 124],
            [249, 163],
            [272, 169],
            [161, 148],
        ],
        '#779e64',
    );

    shape(
        null,
        [
            [159, 111],
            [254, 154],
            [285, 167],
        ],
        '#a5c579',
        2.181,
    );

    shape(
        null,
        [
            [104, 115],
            [148, 111],
            [205, 112],
        ],
        '#92c489',
        1.134,
    );

    star(218, 114, 10, '#eedfd0');

    for (let i = 0; i < 6; i++) {
        dot(pale, 89 + i * 3.664, 106, 1.481, 0.873);
    }

    dot('#792f24', 74, 111, 12, 16);
    dot('#d46132', 68, 108, 8, 11);
    dot('#f6af74', 66, 104, 4, 3);

    for (const a of [-0.56, 1.596, 3.682]) {
        const x = 67 + Math.cos(a) * 22,
            y = 110 + Math.sin(a) * 22;

        dot('rgba(42,56,52,.56)', x, y, 25, 2.582, a);
        dot('rgba(254,218,162,.68)', x + Math.cos(a) * 19, y + Math.sin(a) * 19, 4, 2.49, a);
    }

    dot(sky, 66, 110, 4.496, 5.396);
    ctx.restore();
};

const fronts = (ctx, side, kit) => {
    const {rand, shape, dot, flower, star} = kit;
    ctx.fillStyle = '#be7051';
    ctx.fillRect(0, 0, 480, 264);

    for (let i = 0; i < 19; i++) {
        const x = rand() * 515 - 15,
            y = rand() * 246;

        const tone = ['#bf784e', '#cf9a58', '#c79453', '#ac533f', '#af5341'][i % 5];

        for (let j = 0; j < 21; j++) {
            dot(tone, x + j * 6, y + rand() * 12, 12 + rand() * 19, 6 + rand() * 17);
        }
    }

    const cream = '#eae2c8';

    if (side === 0) {
        for (let i = 0; i < 41; i++) {
            dot('#5baba3', 276 + rand() * 173, 117 + rand() * 89, rand() * 19, rand() * 18);
        }

        for (const [x, y, s] of [
            [115, 36, 1.33],
            [169, 66, 0.77],
            [185, 42, 0.599],
            [202, 32, 0.66],
        ]) {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(s, s);

            shape(cream, [
                [-27, -8],
                [-15, -7],
                [-2, 1],
                [9, -7],
                [27, -10],
                [17, -2],
                [3, 9],
                [-8, 4],
            ]);

            ctx.restore();
        }

        flight(ctx, kit);

        for (let j = 0; j < 9; j++) {
            flower(120 + rand() * 48, 189 + rand() * 34, 4.71);
        }
    } else if (side === 1) {
        const fill = ctx.createLinearGradient(0, 0, 0, 218);
        fill.addColorStop(0, '#b64c43');
        fill.addColorStop(0.58, '#b02e41');
        fill.addColorStop(1, '#dd8b68');
        ctx.fillStyle = fill;
        ctx.fillRect(0, 0, 480, 39);
        ctx.textAlign = 'center';
        ctx.fillStyle = cream;
        ctx.font = 'bold 23px Arial';
        ctx.fillText('С ПРАЗДНИКОМ ПОБЕДЫ!', 240, 30, 431);

        for (const x of [136, 345]) {
            dot(fill, x, 139, 92, 94);
            dot('#dba481', x, 133, 72, 72);
            dot('#b62f40', x, 131, 69, 69);
        }

        ctx.fillStyle = '#e99e89';
        ctx.font = '900 144px Georgia';
        ctx.fillText('9', 135, 172);
        ctx.font = 'italic 700 57px Georgia';
        ctx.fillText('Мая', 342, 148);

        for (let i = 0; i < 16; i++) {
            flower(139 + rand() * 204, 168 + rand() * 58, 6 + rand() * 4);
        }
    } else {
        dot('#bd4946', 188, 124, 111, 93);
        dot('#932d36', 173, 120, 85, 72);
        star(177, 113, 74, '#9b2936');

        shape('#c24b46', [
            [177, 42],
            [194, 91],
            [175, 112],
        ]);

        shape('#e46f66', [
            [177, 112],
            [238, 94],
            [203, 120],
        ]);

        for (let i = 0; i < 31; i++) {
            flower(231 + rand() * 143, 104 + rand() * 105, 5 + rand() * 7);
        }
    }
};

const skyline = (ctx, side, {rand, shape, dot}) => {
    const fill = ctx.createLinearGradient(0, 0, 0, 264);
    fill.addColorStop(0, '#9acbdf');
    fill.addColorStop(0.638, '#608db5');
    fill.addColorStop(1, '#457dab');
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 480, 264);

    for (let j = 0; j < 3; j++) {
        const col = ['#478dbb', '#245b97', '#162e67'][j];
        ctx.fillStyle = col;

        for (let x = -3; x < 481;) {
            const w = 19 + rand() * 55,
                y = 58 + j * 54 + rand() * 67;

            ctx.fillRect(x, y, w, 263 - y);

            if (rand() < 0.21) {
                ctx.fillRect(x + w * 0.257, y - 12, w * 0.481, 23);
            }

            x += w - 0.496;
        }

        if (j === 0) {
            const x = side === 3 ? 126 : 305;

            shape(col, [
                [x - 9, 189],
                [x - 8, 103],
                [x - 17, 87],
                [x - 14, 58],
                [x - 6, 43],
                [x - 4, 38],
                [x, 5],
                [x + 5, 37],
                [x + 16, 53],
                [x + 17, 86],
                [x + 9, 105],
                [x + 6, 194],
            ]);
        } else if (j === 1) {
            for (const x of [72, 202, 376]) {
                const v = side === 3 ? 0 : 26;

                shape(col, [
                    [x - 8, 155],
                    [x - 6, 78 + v],
                    [x - 13, 74 + v],
                    [x, 33 + v],
                    [x + 13, 74 + v],
                    [x + 7, 81 + v],
                    [x + 8, 177],
                ]);

                dot(col, x, 28 + v, 2.845);
                ctx.fillRect(x - 16, 101 + v, 32, 93);
            }
        } else {
            const x = side === 3 ? 282 : 152;

            for (const s of [-1, 1]) {
                ctx.fillRect(x + s * 44 - 12, 112, 24, 71);
                dot(col, x + s * 44, 109, 14);

                shape(col, [
                    [x + s * 44 - 7, 107],
                    [x + s * 44, 78],
                    [x + s * 44 + 7, 107],
                ]);
            }

            ctx.fillRect(x - 31, 92, 61, 101);
            dot(col, x, 82, 26, 32);

            shape(col, [
                [x - 16, 72],
                [x, 28],
                [x + 16, 72],
            ]);

            for (let i = 0; i < 49; i++) {
                ctx.fillRect(10 * i, 191, 6, 16);
            }

            ctx.fillRect(0, 199, 480, 40);
        }
    }
};

// на едином листе кирпичная кладка остаётся видимой в выгоревшем слое краски
const paints = builder => {
    const mat = builder.graphic('razin-walls', 1024, 1024, ctx => {
        const kit = pen(ctx);

        for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.translate((i % 2) * 512, Math.floor(i * 0.5) * 340);
            ctx.scale(512 / 480, 340 / 264);
            ctx.beginPath();
            ctx.rect(0, 0, 480, 264);
            ctx.clip();

            if (i < 3) {
                fronts(ctx, i, kit);
            } else {
                skyline(ctx, i, kit);
            }

            const n = i >= 3 ? 33 : 23,
                step = 480 / n;

            for (let j = 0; j < 43; j++) {
                for (let k = -1; k <= n; k++) {
                    const x = step * (k + 0.5 * (j % 2)),
                        y = j * 6.452;

                    ctx.fillStyle =
                        kit.rand() < 0.5 ? 'rgba(246,227,204,.065)' : 'rgba(24,22,13,.065)';

                    ctx.fillRect(x, y, step, 6.45);
                    ctx.strokeStyle = 'rgba(12,21,32,.31)';
                    ctx.lineWidth = 0.431;
                    ctx.strokeRect(x, y, step, 6.36);

                    if (kit.rand() < 0.18) {
                        ctx.fillStyle = 'rgba(221,215,193,.17)';
                        ctx.fillRect(x + step * kit.rand(), y + kit.rand() * 4, step * 0.426, 0.81);
                    }
                }
            }

            ctx.restore();
        }
    });

    return (i, w, h, z = 0.061) => {
        const x = -w * 0.5;
        const a = ((i % 2) * 512 + 1.348) / 1024;
        const v = (Math.floor(i * 0.5) * 340 + 1.78) / 1024;

        builder.skin(mat, 0xff_ff_ff, [
            [
                [x, 0.11, z, a, 1 - v - 0.328],
                [-x, 0.11, z, a + 0.496, 1 - v - 0.328],
            ],
            [
                [x, h, z, a, 1 - v],
                [-x, h, z, a + 0.496, 1 - v],
            ],
        ]);
    };
};

export const buildRazinaMuralBuildings = (builder, building) => {
    const red = building.id === 3136;
    const draw = paints(builder);
    const {box, metal} = builder;
    const h = red ? 3.684 : 4.311;

    buildArcadeShell(builder, corners(building, builder.f), h, red ? ochre : ink, (i, w) => {
        const index = red ? [0, 1, 2, 2][i] : [4, 5, 3, 4][i];
        draw(index, w + 0.042, h - 0.068);
        const cap = red ? umber : steel;
        box(metal, cap, 0, h, 0.122, w + 0.226, 0.137, 0.397);
        const door = red ? i === 1 : i === 1 || i === 3;

        if (door) {
            for (let j = 0; j < 3; j++) {
                box(
                    metal,
                    red ? umber : ink,
                    w * (j - 1) * 0.453,
                    1.418,
                    0.102,
                    0.056,
                    2.637,
                    0.097,
                );
            }

            box(metal, red ? umber : ink, 0, 2.745, 0.106, w, 0.076, 0.121);

            if (red) {
                for (const x of [-0.942, 1.075]) {
                    buildShutter(builder, x, 0.123, 1.231, 0.224, 0.593, 0x85_46_39);
                    box(metal, brick, x, 2.677, 0.313, 1.541, 0.826, 0.072, 0, -0.517);
                }
            }
        }

        if (!red && i === 1) {
            buildShutter(builder, 0, 0.137, w * 0.407, 2.085, 0.847, 0x24_3b_52);
            builder.panel(builder.letters('ТП 83'), 0xb7_c4_c3, 0.718, 1.725, 0.207, 1.154, 0.287);
        }

        if (red && i === 0) {
            box(metal, 0xb5_77_4a, -1.7, 3.064, 0.232, 1.123, 0.615, 0.277);

            builder.line(
                metal,
                0x2d_27_26,
                [
                    [-w * 0.5, 3.663, 0.25],
                    [-1.533, 3.511, 0.241],
                    [1.692, 3.476, 0.312],
                    [w * 0.5, 3.738, 0.259],
                ],
                0.067,
            );
        }

        if (i === 2) {
            const z = red ? 2.667 : 3.24;

            builder.line(
                metal,
                0x2e_30_37,
                [
                    [-w * 0.5, z, 0.174],
                    [-0.512, z - 0.241, 0.241],
                    [w * 0.5, z + 0.075, 0.215],
                ],
                0.058,
            );
        }
    });
};

export const buildRazinaYardUtilityBuilding = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 3.12, 0x91_82_75, (i, w) => {
        box(metal, dark, 0, 3.079, 0.077, w + 0.265, 0.189, 0.298);

        if (i === 2) {
            for (const x of [-1.824, 1.814]) {
                buildShutter(builder, x, 0.073, 3.376, -0.047, 2.756, 0x58_59_56);
            }
        }

        if (i === 0 || i === 1) {
            buildShutter(builder, 0.406, 0.078, 2.464, 1.517, 0.825, 0x48_44_41);
        }

        if (i === 3) {
            for (let k = -2; k <= 2; k++) {
                box(metal, steel, k * 1.867, 1.466, 0.047, 0.105, 3.193, 0.064);
            }
        }
    });
};
