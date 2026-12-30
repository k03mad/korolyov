import {createBronzeCastingTools} from '../../../../city/architecture/bronze-sculpture.js';
import {createAtlasTile} from '../../../../engine/geometry/assembly.js';
import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

import {buildLeninPortrait} from './lenin-portrait.js';
import {LENIN_BASE_SIZE} from './pond-west-plan.js';

const {PI, sin, cos} = Math;
const SIDES = [-1, 1];
const PATINA = 0xac_ce_d6;
const FOLD = 0x91_b1_ba;
const RECESS = 0x62_84_8a;
const RIDGE = 0xcd_e2_e5;

const BODY_RANGE = 326;
const DETAIL_RANGE = 185;

const buildInscription = builder => {
    const sign = builder.graphic('kostino-lenin', 640, 240, (ctx, w) => {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffdd86';
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 2;

        const line = (text, size, spacing, y) => {
            ctx.font = `${size}px "Times New Roman",serif`;
            const start = (w - (text.length - 1) * spacing) / 2;

            for (let i = 0; i < text.length; i++) {
                const x = start + i * spacing;
                // у буквы Л на граните две прямые ножки
                const glyph = text[i] === 'Л' ? 'Λ' : text[i];
                ctx.strokeText(glyph, x, y);
                ctx.fillText(glyph, x, y);
            }
        };

        line('ЛЕНИН', 133, 124, 114);
        line('1870-1924', 78, 50, 215);
    });

    sign.alphaTest = 0.17;
    builder.panel(sign, 0xff_ff_ff, 0, 1.874, 0.628, 0.773, 0.296);
};

const buildPedestal = builder => {
    const {box, metal, level} = builder;
    const map = createAtlasTile(builder.w.pediment, 0, 1);

    const granite = applyCityLighting(
        builder.w,
        standard(0xff_ff_ff, 0.1, 0.473, {
            vertexColors: true,
            map,
            bumpMap: map,
            bumpScale: 0.007,
        }),
        'kostino-granite',
    );

    granite.userData.repeat = 0.514;
    const stone = 0x94_66_5b;
    const shadow = 0x56_3d_39;
    box(granite, shadow, 0, 0.05, 0, LENIN_BASE_SIZE, 0.35, LENIN_BASE_SIZE);
    box(granite, stone, 0, 0.257, 0, LENIN_BASE_SIZE, 0.083, LENIN_BASE_SIZE);
    box(granite, stone, 0, 0.345, 0, 1.514, 0.098, 1.514);
    box(granite, shadow, 0, 0.425, 0, 1.166, 0.069, 1.166);
    // два ряда плит с узким тёмным швом и скошенной верхней кромкой
    box(granite, stone, 0, 0.96, 0, 1.248, 1.006, 1.248);
    box(granite, shadow, 0, 1.466, 0, 1.241, 0.012, 1.241);
    box(granite, 0x9f_71_67, 0, 1.97, 0, 1.248, 0.996, 1.248);
    box(granite, stone, 0, 2.485, 0, 1.14, 0.034, 1.14);
    box(metal, 0x42_50_4c, 0, 2.551, 0, 0.89, 0.11, 0.94);
    level(DETAIL_RANGE);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, (i * PI) / 2, () => {
            builder.skin(granite, stone, [
                [
                    [-0.624, 2.468, 0.624],
                    [0.624, 2.468, 0.624],
                ],
                [
                    [-0.57, 2.502, 0.57],
                    [0.57, 2.502, 0.57],
                ],
            ]);

            for (const x of [-0.618, 0.618]) {
                box(granite, 0xb6_87_7d, x, 1.46, 0.622, 0.01, 2.006, 0.009);
            }

            for (const x of [-0.61, 0.61]) {
                box(granite, shadow, x, 0.261, LENIN_BASE_SIZE * 0.5, 0.009, 0.08, 0.006);
            }
        });
    }

    buildInscription(builder);
    level();
};

// правая нога выставлена вперёд, под коленом пальто отходит от брюк
const buildStride = (builder, {section, fillet}) => {
    for (const s of SIDES) {
        const x = s < 0 ? -84 : 112;
        const z = s < 0 ? 61 : -63;

        builder.pose(x, 0, z, -s * 0.198, () => {
            section(
                RECESS,
                [
                    [0, 0, 27, 34, 88, 77, 0.67],
                    [9, 0, 27, 34, 88, 77, 0.67],
                    [12, 0, 27, 33, 86, 75, 0.67],
                ],
                14,
            );

            section(
                FOLD,
                [
                    [9, 0, 26, 34, 87, 75, 0.75],
                    [21, 0, 29, 33, 84, 76],
                    [29, 0, 22, 32, 74, 67],
                    [38, 0, 9, 31, 64, 52],
                    [55, 0, 2, 31, 49, 44],
                    [75, 0, 0, 31, 40, 40],
                ],
                14,
            );

            fillet(
                PATINA,
                [
                    [-29, 33, 42],
                    [-12, 41, 59],
                    [13, 41, 59],
                    [30, 31, 42],
                ],
                3.8,
            );
        });

        const knee = s < 0 ? -71 : 84;
        const forward = s < 0 ? 75 : -21;

        section(
            PATINA,
            [
                [38, x, z, 39, 53, 51],
                [52, x - 2 * s, z + 1, 45, 57, 51],
                [61, x + 2 * s, z - 6, 43, 49, 43],
                [76, x, z, 46, 57, 54],
                [96, x - 4 * s, z + 4, 43, 48, 53],
                [182, (x + knee) / 2, z * 0.5 + forward * 0.5, 49, 48, 60],
                [249, knee, forward, 49, 53, 63],
                [278, knee - s * 6, forward + 5, 53, 57, 56],
                [305, knee - s * 4, forward - 1, 54, 49, 66],
                [354, knee - s * 6, forward * 0.76, 59, 61, 72],
                [442, 59 * s, 23 - s * 22, 63, 77, 92],
                [524, 56 * s, 11, 65, 84, 104],
                [576, 56 * s, 4, 62, 81, 91],
            ],
            16,
            ([u, y, v], sn, c, a, i) => [
                u + 2.7 * sin(a * 5 + i) * sn,
                y + (i < 5 ? sn * 6 + c * 8 * sin(a * 2 + i) : 0),
                v + 4 * cos(a * 6 + 0.14 * i) + (c > 0.96 ? 3 : 0),
            ],
        );

        fillet(
            RIDGE,
            [
                [x, 83, z + 55],
                [knee, 249, forward + 60],
                [knee - s * 6, 282, forward + 68],
                [knee - s * 6, 352, forward * 0.76 + 68],
                [59 * s, 438, 110 - s * 22],
                [s * 55, 540, 101],
            ],
            2.2,
        );
    }
};

const buildVest = ({section, relief, ellipsoid, fillet}) => {
    section(
        FOLD,
        [
            [491, 0, 3, 86, 74, 73],
            [502, 0, 3, 111, 85, 96],
            [553, 0, 8, 121, 94, 105],
            [625, -5, 9, 118, 99, 106],
            [685, -6, 9, 113, 102, 107],
            [753, -9, 12, 126, 107, 114],
            [798, -8, 13, 135, 108, 116],
            [832, -7, 11, 132, 88, 103],
            [850, -5, 15, 99, 76, 89],
            [869, -4, 20, 61, 58, 68],
            [879, -4, 25, 41, 47, 43],
            [885, -4, 27, 31, 32, 38],
        ],
        18,
    );

    section(
        PATINA,
        [
            [836, -5, 23, 56, 62, 62],
            [865, -4, 29, 43, 48, 50],
            [885, -4, 31, 32, 38, 43],
            [916, -3, 33, 32, 38, 38],
        ],
        14,
    );

    for (const s of SIDES) {
        const rows = [
            [548, 0, 115, 106],
            [585, 0, 116, 112],
            [606, 0, 117, 114],
            [617, 0, 120, 115],
            [627, 0, 116, 115],
            [647, 0, 121, 117],
            [665, 0, 119, 119],
            [681, 0, 123, 120],
            [712, 0, 124, 121],
            [727, 0, 130, 121],
            [750, 0, 134, 126],
            [808, 30, 123, 128],
            [844, 53, 111, 88],
        ].map(([y, gap, z, w], i) =>
            Array.from({length: 8}, (_, j) => {
                const t = j / 7;
                const x = gap + (w - gap) * t;
                const hem = i === 0 ? Math.max(0, 22 - 1.42 * x) + t * t * 18 : 0;
                const pleat = sin(PI * t) * sin(1.7 * i + 0.6 * s + t * 1.5);
                return [x * s - 6, y + hem + 7 * pleat, z - 0.00414 * x * x + 2.8 * pleat];
            }),
        );

        relief(PATINA, rows, s < 0);
        fillet(RIDGE, rows[0], 2.65);

        fillet(
            FOLD,
            [
                [-5, 745, 133],
                [s * 29 - 5, 810, 121],
                [s * 42 - 5, 833, 100],
            ],
            5,
        );

        relief(
            RIDGE,
            [
                [
                    [-6, 820, 122],
                    [s * 34 - 6, 782, 122],
                    [s * 46 - 6, 821, 92],
                ],
                [
                    [-6, 844, 101],
                    [s * 27 - 6, 858, 84],
                    [s * 46 - 6, 862, 69],
                ],
            ],
            s < 0,
        );
    }

    for (const [y, z] of [
        [594, 119],
        [637, 120],
        [680, 124],
        [722, 132],
    ]) {
        ellipsoid(FOLD, -4, y, z, 6.1, 6.2, 3.8, 7);
    }

    fillet(
        FOLD,
        [
            [-9, 568, 118],
            [-9, 638, 119],
            [-9, 723, 131],
            [-9, 751, 134],
        ],
        2.7,
    );

    relief(RECESS, [
        [
            [-14, 747, 132],
            [-5, 742, 135],
            [5, 747, 132],
        ],
        [
            [-18, 785, 125],
            [-5, 786, 131],
            [9, 785, 125],
        ],
        [
            [-10, 825, 117],
            [-5, 825, 119],
            [1, 825, 117],
        ],
    ]);

    ellipsoid(PATINA, -5, 821, 119, 12, 15, 10, 8);
};

const buildOvercoat = ({relief, ellipsoid, fillet}) => {
    // разрез сзади и открытые полы образуют одну оболочку с отворотами
    for (const s of SIDES) {
        const panels = [
            [163, 167, 136, -76, 1.14],
            [181, 168, 137, -76, 1.138],
            [301, 171, 142, -60, 1.09],
            [431, 156, 132, -33, 0.956],
            [553, 148, 128, -12, 0.868],
            [639, 145, 128, -4, 0.805],
            [703, 147, 134, 3, 0.764],
            [772, 154, 129, 8, 0.646],
            [821, 151, 108, 7, 0.601],
            [842, 130, 96, 7, 0.58],
            [872, 58, 66, 21, 0.794],
        ].map(([y, w, d, z, start], i) =>
            Array.from({length: 16}, (_, k) => {
                const t = k / 15;
                const a = start + (PI - start) * t;
                const tail = Math.max(0, 1 - i * 0.22);
                const ripple = 6 * sin(11 * a + i * 0.14) + 4 * sin(18 * a - 0.27 * i);
                const dx = tail * (3 + 11 * t + sin(a * 4) * 10);
                const hem = tail * (21 * sin(2 * a + 0.41) + s * 9);

                return [
                    s * (w + ripple) * sin(a) - dx - 5,
                    y + hem,
                    z + (d + ripple) * cos(a) + s * tail * 7,
                ];
            }),
        );

        relief(PATINA, panels, s < 0);
        const edge = panels.map(row => row[0]);
        const inner = edge.map(([x, y, z]) => [x - s * 12, y, z - 11]);
        relief(FOLD, [inner, edge], s < 0);
        fillet(RIDGE, edge, 4.7);
        fillet(FOLD, panels[0], 5);

        fillet(
            FOLD,
            panels.map(row => row[11]),
            3.3,
        );

        // отогнутый борт у запястья шире полы под ним
        const lapel = [
            [
                [92, 580, 80],
                [100, 587, 84],
                [110, 591, 73],
            ],
            [
                [76, 635, 101],
                [98, 638, 99],
                [114, 655, 84],
            ],
            [
                [67, 707, 121],
                [91, 715, 126],
                [125, 718, 87],
            ],
            [
                [57, 772, 132],
                [82, 770, 131],
                [120, 804, 86],
            ],
            [
                [44, 842, 104],
                [75, 809, 117],
                [106, 831, 91],
            ],
            [
                [43, 870, 74],
                [57, 860, 89],
                [81, 845, 85],
            ],
        ].map(row => row.map(([x, y, z]) => [s * x - 6, y, z]));

        relief(PATINA, lapel, s < 0);

        fillet(
            RIDGE,
            lapel.map(row => row[0]),
            4,
        );

        fillet(
            FOLD,
            lapel.map(row => row[2]),
            3.3,
        );

        fillet(RIDGE, lapel[4], 3.2);

        if (s < 0) {
            for (const [x, y, z] of [
                [120, 523, 70],
                [114, 609, 84],
                [107, 685, 105],
            ]) {
                ellipsoid(FOLD, -x, y, z, 8, 8, 5, 7);
            }
        }

        relief(
            FOLD,
            [
                [
                    [s * 141, 520, 21],
                    [s * 152, 528, -14],
                    [s * 145, 529, -57],
                ],
                [
                    [s * 139, 545, 21],
                    [s * 151, 551, -14],
                    [s * 146, 552, -57],
                ],
            ],
            s < 0,
        );
    }
};

const buildSleeves = (builder, {section, fillet, ellipsoid}) => {
    section(
        PATINA,
        [
            [493, -177, 38, 38, 44, 43],
            [503, -177, 38, 40, 44, 43],
            [527, -180, 36, 39, 42, 41],
            [613, -181, 22, 44, 47, 45],
            [638, -185, 17, 45, 46, 49],
            [651, -182, 11, 45, 45, 49],
            [714, -169, 4, 43, 51, 55],
            [778, -152, 8, 46, 57, 65],
            [812, -143, 10, 46, 60, 55],
            [832, -130, 7, 34, 46, 48],
            [839, -119, 9, 11, 21, 30],
        ],
        14,
        ([x, y, z], s, c, a, i) => [x, y + sin(a * 2 + i) * 6, z + 3 * cos(a * 4 - 0.48 * i)],
    );

    section(
        PATINA,
        [
            [624, 159, 68, 31, 34, 35],
            [641, 166, 63, 45, 43, 54],
            [657, 165, 58, 49, 44, 62],
            [684, 159, 47, 46, 49, 57],
            [698, 156, 29, 39, 50, 53],
            [710, 155, 27, 42, 48, 54],
            [784, 141, 12, 39, 57, 62],
            [814, 134, 9, 41, 61, 52],
            [833, 114, 4, 34, 46, 43],
            [839, 106, 6, 12, 30, 26],
        ],
        14,
    );

    // поперечные сечения от локтя к отвороту согнутого рукава
    builder.pose(
        166,
        657,
        65,
        0.66,
        () => {
            section(
                PATINA,
                [
                    [-31, 0, 0, 15, 20],
                    [-17, 0, 0, 39, 38],
                    [3, 0, 1, 47, 44],
                    [35, 0, 5, 43, 42],
                    [55, 0, 2, 47, 44],
                    [68, 0, 0, 41, 42],
                    [89, 0, -1, 42, 44],
                    [101, 0, -1, 45, 47],
                    [106, 0, -2, 44, 46],
                ],
                14,
                ([x, y, z], s, c, a, i) => [
                    x,
                    y + 3 * sin(a * 3 + i),
                    z + sin(5 * a + 0.2 * i) * 3,
                ],
            );

            section(
                RECESS,
                [
                    [105, 0, -2, 43, 45],
                    [107, 0, -2, 44, 46],
                    [109, 0, -2, 12, 15],
                ],
                14,
            );
        },
        1,
        1.029,
    );

    // кисть захватывает лацкан, под пальцами остаётся просвет
    ellipsoid(PATINA, 93, 720, 148, 33, 31, 29);

    builder.level(DETAIL_RANGE);

    for (let i = 0; i < 4; i++) {
        const y = 697 + 12 * i;

        fillet(
            RIDGE,
            [
                [98, y + 3, 166],
                [80, y, 175],
                [67 - i * 2, y + 3, 170],
                [62 - i * 2, y + 7, 155],
            ],
            7.3,
        );
    }

    fillet(
        PATINA,
        [
            [110, 728, 133],
            [94, 746, 143],
            [70, 752, 152],
            [54, 748, 153],
        ],
        10,
    );

    builder.level(BODY_RANGE);
    // опущенная кисть удерживает головной убор у правого бедра
    ellipsoid(FOLD, -173, 473, 44, 29, 42, 27);

    builder.pose(
        -154,
        436,
        44,
        0.32,
        () => {
            section(
                FOLD,
                [
                    [-33, 0, 0, 10, 28],
                    [-26, 0, 0, 24, 46],
                    [-3, 1, 1, 35, 61],
                    [11, 3, 3, 33, 69],
                    [17, 3, 4, 24, 57],
                    [24, 1, 3, 13, 48],
                ],
                12,
            );

            ellipsoid(PATINA, 0, 0, 52, 29, 8, 31, 9);
        },
        1,
        0.22,
        -0.27,
    );

    builder.level(DETAIL_RANGE);

    for (let i = 0; i < 4; i++) {
        const z = 24 + i * 12;

        fillet(
            PATINA,
            [
                [-190, 483, z],
                [-199, 464, z],
                [-193, 449, z],
                [-171, 446, z],
            ],
            7.4,
        );
    }

    fillet(
        RIDGE,
        [
            [-161, 485, 62],
            [-151, 465, 73],
            [-157, 450, 78],
        ],
        10,
    );
};

export const buildLeninMonument = builder => {
    buildPedestal(builder);
    const casting = createBronzeCastingTools(builder);

    builder.pose(
        0,
        2.605,
        0,
        0,
        () => {
            builder.level(BODY_RANGE);
            buildStride(builder, casting);
            buildVest(casting);
            buildOvercoat(casting);
            buildSleeves(builder, casting);
            builder.level(BODY_RANGE);
            builder.pose(-3, 0, 1, 0.21, () => buildLeninPortrait(builder, casting, DETAIL_RANGE));
        },
        0.00254,
    );

    builder.level();
};
