import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';
import {
    buildRecessedEntry,
    buildStoreStrips,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerWindows, buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {drawPyaterochkaLogo, drawMagnitLogo} from '../../../../city/shops/retail-logos.js';

import {
    ARCHES_WEST,
    ARCHES_NORTH,
    ARCHES_SOUTH,
    ARCHES_EAST,
    ARCHES_RED_WING_X,
    ARCHES_BAY_X,
    ARCHES_INNER_WALL,
    ARCHES_BACK_WALL,
    ARCHES_DECK_HEIGHT,
    ARCHES_SILL_HEIGHT,
    archesEntrances,
    archesTwinLights,
    archesBollards,
    archesLobbies,
    archesOuterLoop,
} from './arches-30k9-plan.js';

const {PI} = Math;
const cream = 0xd6_c3_b0;
const stone = 0xb6_a2_8e;
const grey = 0x9b_95_90;
const roof = 0xde_db_d2;
const iron = 0x39_3e_47;
const cherry = 0x79_3d_31;
const coffee = 0x64_49_43;
const lead = 0x74_6e_6c;
const glass = 0x53_6d_78;
const white = 0xf5_f2_e8;

const green = 0x1c_94_47,
    purple = 0xb7_35_93,
    steel = 0x9c_9b_9b;

const face = 6.918;

const wall = (
    builder,
    x,
    z,
    w,
    tint = cream,
    bottom = ARCHES_SILL_HEIGHT,
    cap = face,
    deep = 0.277,
) => {
    if (w < 0.033) {
        return;
    }

    const h = cap - bottom;

    builder.box(
        builder.matte,
        tint,
        x,
        bottom + h * 0.5,
        z - deep * 0.5 - 0.061,
        w,
        h,
        deep + 0.033,
    );

    buildTowerWindows(builder, x, z, w, bottom, h, 1, tint);
};

const sign = (builder, text, x, y, z, w, h, color, back = iron, shine = true) => {
    buildChannelLetters(builder, text, x, y, z, w, h, color, back, 0.081, 1.492, shine);
};

const door = (builder, x, y, z, w, tint = steel, h = 2.485, leaves = 2) => {
    builder.box(builder.metal, iron, x, y + h * 0.5, z, w + 0.15, h + 0.069, 0.119);
    builder.box(builder.glass, glass, x, y + h * 0.5, z + 0.091, w, h, 0.066);
    buildRecessedEntry(builder, x, y + 0.017, z + 0.151, w, h, tint, leaves);
};

const front = (builder, x, z, w, n, id = 1, band = 0, base = ARCHES_SILL_HEIGHT) => {
    const y = 3.841;

    if (id) {
        buildShopInterior(
            builder,
            id,
            x,
            (base + y) * 0.5,
            z,
            w,
            y - base,
            0,
            0,
            2.079,
            0xba_bc_be,
        );

        buildGlassRibbon(
            builder,
            [
                [x - w * 0.5, z],
                [x + w * 0.5, z],
            ],
            y,
            face,
            {n, rows: 1, seed: 0.133 + x * 0.762},
        );
    } else {
        buildGlassRibbon(
            builder,
            [
                [x - w * 0.5, z],
                [x + w * 0.5, z],
            ],
            base,
            face,
            {n, rows: 2, seed: 0.458 + x * 0.471, recess: band ? 0.581 : 0, tint: band || roof},
        );
    }

    const span = face - base;

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            lead,
            x + (i / n - 0.5) * w,
            base + span * 0.5,
            z + 0.034,
            0.06,
            span,
            0.102,
        );
    }

    for (const height of [base, 2.933, 3.813, 5.174, face]) {
        builder.box(builder.metal, steel, x, height, z + 0.06, w + 0.074, 0.076, 0.085);
    }

    if (band) {
        builder.box(builder.metal, band, x, 4.32, z + 0.025, w, 1.289, 0.112);
    }
};

const handrail = (builder, x, z, length, drop = 0, color = steel) => {
    const {box, metal, rod} = builder;
    const n = Math.max(2, Math.round(length / 0.887));

    for (let i = 0; i <= n; i++) {
        box(
            metal,
            color,
            x,
            ARCHES_SILL_HEIGHT + 0.451 - (drop * i) / n,
            z + (length * i) / n,
            0.041,
            0.948,
            0.044,
        );
    }

    for (const y of [0.253, 0.579, 0.936]) {
        rod(
            metal,
            color,
            [x, ARCHES_SILL_HEIGHT + y, z],
            [x, ARCHES_SILL_HEIGHT + y - drop, z + length],
            0.052,
        );
    }
};

const approach = (builder, x, z, w, n = 5, landing = 0.92, tint = 0xd8_c6_b5, tactile = false) => {
    const {box, granite} = builder;

    box(
        granite,
        tint,
        x,
        ARCHES_SILL_HEIGHT * 0.5 - 0.081,
        z + landing * 0.5,
        w,
        ARCHES_SILL_HEIGHT + 0.172,
        landing,
    );

    for (let i = 0; i < n; i++) {
        const y = ARCHES_SILL_HEIGHT - (i * (ARCHES_SILL_HEIGHT - 0.041)) / n;
        const d = z + landing + 0.33 * i;
        box(granite, tint, x, y * 0.5 - 0.088, d + 0.173, w, y + 0.176, 0.348);
        box(granite, tactile ? 0xdd_ac_37 : 0xb6_a4_8e, x, y - 0.048, d + 0.345, w, 0.071, 0.036);
    }

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.127);
        handrail(builder, u, z, landing);
        handrail(builder, u, z + landing, 0.33 * n, ARCHES_SILL_HEIGHT - 0.041);
    }
};

const ramp = (builder, x, z, width, length, turn = 0) => {
    builder.pose(x, 0, z, turn, () => {
        builder.box(
            builder.granite,
            0xb6_a6_9e,
            0,
            0.391,
            length * 0.5,
            width,
            0.138,
            length,
            0,
            Math.atan(0.778 / length),
        );

        for (const s of [-1, 1]) {
            const u = s * (width * 0.5 - 0.053);
            handrail(builder, u, 0, length, 0.774);

            builder.rod(
                builder.granite,
                stone,
                [u, ARCHES_SILL_HEIGHT - 0.021, 0],
                [u, 0.018, length],
                0.088,
                0.125,
            );
        }
    });
};

const cap = (builder, left, right, z, reach = 0.406, y = face) => {
    const x = (left + right) * 0.5;
    const w = right - left;

    builder.box(
        builder.matte,
        roof,
        x,
        (ARCHES_DECK_HEIGHT + y) * 0.5,
        z + reach * 0.5 - 0.536,
        w,
        ARCHES_DECK_HEIGHT - y,
        reach + 1.062,
    );

    builder.box(
        builder.metal,
        0xb2_ab_a4,
        x,
        y - 0.044,
        z + reach * 0.5 - 0.324,
        w,
        0.124,
        reach + 0.928,
    );

    buildTowerWindows(builder, x, z + reach + 0.013, w, y, ARCHES_DECK_HEIGHT - y, 1, roof);

    builder.box(
        builder.metal,
        0xdf_dc_d1,
        x,
        ARCHES_DECK_HEIGHT - 0.081,
        z + reach,
        w,
        0.217,
        0.22,
    );
};

const bow = (builder, x, w, z, reach = 0.691) => {
    const path = Array.from({length: 11}, (_, i) => [
        x + w * (i * 0.1 - 0.5),
        z + reach * Math.sin((PI * i) / 10),
    ]);

    buildGlassRoof(builder, path, ARCHES_DECK_HEIGHT, ARCHES_DECK_HEIGHT - face, roof, grey);

    builder.skin(
        builder.matte,
        0x64_56_53,
        [
            path.map(([u, v]) => [u, face - 0.018, v]),
            path.map(([u]) => [u, face - 0.018, z - 0.121]),
        ],
        true,
    );
};

const clinic = builder => {
    const {box, metal, matte} = builder,
        r = 3.972;

    const curve = ellipse(0, -0.139, r, 2.626, PI, 0, 19);

    const base = 3.611,
        frieze = 4.968;

    const eaves = 11.082;
    buildGlassRoof(builder, curve, frieze, frieze - base, coffee, grey);

    buildGlassRibbon(builder, curve, frieze, eaves, {
        n: 10,
        rows: 2,
        split: false,
        seed: 0.731,
        recess: 0,
        tint: cream,
    });

    buildGlassRoof(builder, curve, eaves + 0.86, 0.912, roof, grey);

    for (const s of [-1, 1]) {
        const u = s * 3.114;

        box(
            matte,
            cream,
            u,
            (base + ARCHES_SILL_HEIGHT) * 0.5,
            0.524,
            0.762,
            base - ARCHES_SILL_HEIGHT + 0.17,
            0.852,
        );

        box(metal, 0x57_46_44, u, ARCHES_SILL_HEIGHT + 0.116, 0.524, 0.807, 0.278, 0.906);
        box(matte, cream, u + s * 0.469, 3.984, -0.748, 0.451, 6.693, 1.571);
        box(metal, 0x6d_6a_64, u + s * 0.391, 4.891, -0.313, 0.099, 7.44, 0.093);

        box(
            builder.lamp,
            builder.light(0xff_e6_bc, 0.916),
            s * 1.683,
            base - 0.052,
            0.603,
            0.273,
            0.074,
            0.261,
        );
    }

    box(matte, iron, 0, 2.169, -0.487, 7.106, 3.39, 0.692);

    buildGlassRibbon(
        builder,
        [
            [-3.319, -0.065],
            [3.319, -0.065],
        ],
        ARCHES_SILL_HEIGHT,
        base,
        {n: 9, rows: 1, seed: 0.671, split: false},
    );

    for (const s of [-1, 1]) {
        door(builder, s * 0.998, ARCHES_SILL_HEIGHT, 0.023, 1.811, 0x81_7e_75, 2.092);
    }

    sign(builder, 'медицинский центр', 0, 3.137, 0.135, 3.567, 0.275, white);

    for (let i = 0; i < 4; i++) {
        const y = ARCHES_SILL_HEIGHT - i * (ARCHES_SILL_HEIGHT - 0.045) * 0.25;
        const tread = ellipse(0, -0.611, 3.806 + i * 0.118, 2.446 + i * 0.288, PI, 0, 16);
        buildGlassRoof(builder, tread, y, 0.307, 0xc3_b3_aa, i % 2 ? 0xe1_d1_bb : 0xd9_cb_b7);

        if (i === 3) {
            buildGlassRoof(builder, tread, 0.14, 0.369, 0x93_87_76, 0xbe_ab_a1);
        }
    }

    for (const s of [-1, 1]) {
        const x = s * 2.965;
        handrail(builder, x, 0.421, 0.874, 0, iron);
        handrail(builder, x, 1.271, 1.201, 0.761, iron);

        for (let i = 0; i < 4; i++) {
            box(
                matte,
                0x44_38_32,
                s * 3.152,
                ARCHES_SILL_HEIGHT - i * 0.202 + 0.009,
                1.282 + i * 0.302,
                0.562,
                0.028,
                0.157,
            );
        }
    }

    // enamel letters follow the rounded canopy instead of a flat billboard
    const lettering = (title, y, start, end, h, col) => {
        const ts = [...title];

        for (let i = 0; i < ts.length; i++) {
            if (ts[i] === ' ') {
                continue;
            }

            const t = start + ((end - start) * (i + 0.5)) / ts.length;

            const u = r * Math.sin(t),
                v = -0.139 + 2.626 * Math.cos(t);

            const g = Math.atan2(-2.626 * Math.sin(t), r * Math.cos(t));

            builder.pose(u, y, v, g, () =>
                sign(builder, ts[i], 0, 0, 0.149, ((end - start) * r * 0.838) / ts.length, h, col),
            );
        }
    };

    lettering('АНДРЕЕВСКИЕ БОЛЬНИЦЫ', 4.564, -1.018, 0.205, 0.28, 0xff_7f_69);
    lettering('НЕ+БОЛИТ', 4.564, 0.248, 0.973, 0.344, white);
    lettering('ВЗРОСЛОЕ ОТДЕЛЕНИЕ', 4.017, -0.544, 0.728, 0.272, white);

    builder.pose(-3.52, 4.464, 1.234, 0.819, () => {
        box(metal, 0x24_88_b2, 0, 0, 0, 0.611, 0.561, 0.148);
        box(builder.lamp, builder.light(white), 0, 0, 0.092, 0.433, 0.116, 0.082);
        box(builder.lamp, builder.light(white), 0, 0, 0.094, 0.114, 0.436, 0.083);
    });

    builder.level(141);

    for (let i = 0; i < 35; i++) {
        const t = (PI * i) / 34;

        box(
            builder.lamp,
            builder.light(0xff_ed_c4, 0.687),
            3.849 * Math.cos(t),
            base - 0.024,
            -0.064 + 2.423 * Math.sin(t),
            0.037,
            0.039,
            0.037,
        );
    }

    builder.level();
};

const chains = [
    ['Пятёрочка', '15853c', 'fff9ef', '', '900 105px Arial', drawPyaterochkaLogo],
    ['МАГНИТ', 'cf0f53', 'ffffff', 'КОСМЕТИК', '900 88px Arial', drawMagnitLogo],
    ['МАГНИТ', 'c51654', 'ffffff', 'АПТЕКА', '900 89px Arial', drawMagnitLogo],
    ['Яндекс Маркет', '534a45', 'ffefef', '', 'bold 83px Arial'],
    ['OZON', '1154c8', 'ffffff', 'пункт выдачи заказов'],
    ['GROOM', '6a4757', 'ffffff', 'стрижка собак и кошек'],
];

const canopies = (builder, signs) => {
    const {box, metal} = builder;

    buildTowerWindows(
        builder,
        13.264,
        0.007,
        56.108,
        ARCHES_SILL_HEIGHT,
        face - ARCHES_SILL_HEIGHT,
        1,
        cream,
    );

    box(builder.granite, 0x51_46_42, 13.24, 0.304, -0.041, 56.112, 1.121, 0.122);
    cap(builder, ARCHES_BAY_X, 41.242, 0);

    for (const [i, x] of archesEntrances.entries()) {
        bow(builder, x, 6.608, 0.437);
        // the two flat bays and the two short windows at the seam repeat between entrances
        front(builder, x, 0.119, 3.988, 4, i === 1 ? 8 : 2);

        for (const s of [-1, 1]) {
            wall(builder, x + s * 2.206, 0.353, 0.609);

            if (i === 2 && s > 0) {
                continue;
            }

            const u = x + s * 4.415;
            const tint = i === 1 && s < 0 ? 0x69_8a_68 : 0;
            front(builder, u, 0.051, 3.771, 3, i === 1 && s < 0 ? 4 : i + 1);

            if (tint) {
                for (let j = 0; j < 3; j++) {
                    box(
                        builder.glass,
                        0x63_83_65,
                        u + (j - 1) * 1.227,
                        2.117,
                        0.152,
                        1.161,
                        2.526,
                        0.051,
                    );
                }
            }
        }

        if (i < 2) {
            const u = x + 9.517;

            for (const s of [-1, 1]) {
                front(builder, u + s * 0.971, 0.048, 1.238, 1, 0, 0x94_54_42);
            }

            wall(builder, u, 0.28, 0.553);
        }

        door(builder, x - 0.516, ARCHES_SILL_HEIGHT, 0.277, 1.567);
        approach(builder, x, 0.339, 3.927);

        if (i !== 0) {
            ramp(builder, x + 2.047, 2.251, 1.354, 6.714, -PI * 0.5);
        }

        box(
            builder.lamp,
            builder.light(0xff_ec_c8, 0.687),
            x,
            face - 0.137,
            0.738,
            0.613,
            0.061,
            0.272,
        );
    }

    for (const xp of [32.345, 30.612, 24.441, 36.73]) {
        builder.box(builder.metal, 0x58_53_50, xp, 0.311, 0.518, 0.782, 0.141, 0.931);
    }

    const [grocer, berries, parcel] = archesEntrances;
    const cosmetics = grocer - 4.537;

    for (const [x, w] of [
        [ARCHES_BAY_X + 1.689, 3.314],
        [grocer - 5.341, 5.816],
        [grocer - 9.875, 3.363],
    ]) {
        box(metal, 0xba_16_49, x, 4.846, 0.29, w + 0.126, 0.813, 0.206);
    }

    signs(1, cosmetics - 0.432, 4.849, 0.467, 3.571, 0.805, 0.094);

    for (const x of [grocer - 8.51, grocer - 10.353]) {
        front(builder, x, 0.072, 1.198, 1, 0, 0x7f_66_5b);
    }

    sign(builder, 'гастроном', grocer, 3.618, 0.307, 3.928, 0.371, white);
    sign(builder, 'аптека', grocer, 3.077, 0.327, 2.936, 0.281, 0x28_c9_54);
    sign(builder, 'парикмахерская', grocer, 4.049, 0.239, 3.852, 0.221, 0xf2_98_97);
    sign(builder, 'автошкола', grocer, 5.198, 0.237, 2.836, 0.292, 0xff_cf_57);
    signs(3, grocer + 4.297, 4.573, 0.234, 3.812, 0.472);
    sign(builder, 'ВкусВилл', berries - 4.421, 4.217, 0.226, 3.083, 0.419, 0x57_c5_3e);
    sign(builder, 'WILDBERRIES', berries, 4.199, 0.263, 3.957, 0.39, purple);

    builder.pose(
        berries - 2.117,
        4.561,
        0.717,
        -PI * 0.5,
        () => {
            builder.pose(
                0,
                0,
                0,
                0,
                () => builder.drum(metal, green, 0, 0, 0, 0.412, 0.162, 0.412, 22, 0),
                1,
                PI * 0.5,
            );

            for (const s of [-1, 1]) {
                builder.pose(0, 0, 0, s === 1 ? 0 : PI, () =>
                    sign(builder, 'ВВ', 0, 0, 0.14, 0.488, 0.313, white),
                );
            }
        },
        1,
        0,
    );

    signs(4, parcel, 4.228, 0.294, 3.786, 0.718);
    sign(builder, 'Пункт выдачи', parcel + 4.36, 4.249, 0.217, 3.747, 0.332, 0xff_f0_cc);
    front(builder, parcel + 4.327, 0.071, 3.738, 3, 7);
    const x = berries - 7.698;

    builder.pose(x, 0, 0.951, 0, () => {
        const r = 0.846;

        for (const z of [-0.351, 0.58]) {
            for (const s of [-1, 1]) {
                box(metal, lead, s * r, 0.549, z, 0.047, 0.984, 0.046);
            }

            box(metal, steel, 0, 0.771, z, 1.724, 0.063, 0.071);

            for (const s of [-1, 1]) {
                builder.rod(metal, steel, [0, 0.218, z], [s * r, 0.824, z], 0.033);
            }
        }

        for (let i = 0; i < 10; i++) {
            const a = (i * PI) / 10,
                b = ((i + 1) * PI) / 10;

            const u = r * Math.cos(a);
            const v = r * Math.cos(b);
            const y = 0.934 + r * Math.sin(a);
            const q = 0.934 + r * Math.sin(b);

            builder.skin(builder.metal, 0x39_33_36, [
                [
                    [u, y, 0.609],
                    [v, q, 0.609],
                ],
                [
                    [u, y, -0.379],
                    [v, q, -0.379],
                ],
            ]);

            builder.rod(metal, lead, [u, y, 0.607], [v, q, 0.606], 0.037);
        }
    });
};

const pharmacy = (builder, signs) => {
    const x = -27.739;
    const w = 22.744;
    cap(builder, -39.101, -16.781, 0);

    buildTowerWindows(
        builder,
        x,
        0.013,
        w,
        ARCHES_SILL_HEIGHT,
        face - ARCHES_SILL_HEIGHT,
        1,
        cream,
    );

    front(builder, -35.28, 0.071, 3.626, 3, 4);
    front(builder, -31.121, 0.071, 3.886, 4, 0);
    front(builder, -26.801, 0.071, 3.537, 3, 3);
    front(builder, -22.002, 0.063, 3.212, 3, 8);

    for (const pharmacyX of [-37.439, -33.114, -29.112, -24.801, -19.879, -17.103]) {
        wall(builder, pharmacyX, 0.22, 0.511);
    }

    builder.box(builder.metal, 0xbc_15_4e, -21.324, 4.871, 0.342, 9.163, 0.849, 0.238);
    signs(2, -20.218, 4.861, 0.527, 4.776, 0.853, 0.098);
    door(builder, -24.178, ARCHES_SILL_HEIGHT, 0.281, 1.662, 0xe6_e1_d7);
    approach(builder, -24.131, 0.369, 3.792);
    sign(builder, 'АПТЕКА', -31.266, 4.651, 0.332, 3.312, 0.417, 0x4e_a9_48);

    builder.pose(-33.136, 4.653, 0.994, PI * 0.5, () => {
        builder.box(builder.lamp, builder.light(0x24_b6_48), 0, 0, 0, 1.102, 0.369, 0.239);
        builder.box(builder.lamp, builder.light(0x24_b6_48), 0, 0, 0, 0.394, 1.109, 0.241);
    });

    for (let i = 0; i < 3; i++) {
        buildCondenser(
            builder,
            -37.755 - i * 0.441,
            5.137 + i * 0.776,
            0.163,
            i === 2 ? -1 : 1,
            1.016,
        );
    }
};

const fiveShop = (builder, signs) => {
    // north wall, positive abscissa runs towards the clinic
    const {metal, box} = builder;
    const x = -44.713;
    cap(builder, -54.691, 53.102, 0.067);

    buildTowerWindows(
        builder,
        -0.828,
        0.032,
        107.748,
        ARCHES_SILL_HEIGHT,
        face - ARCHES_SILL_HEIGHT,
        1,
        cream,
    );

    for (const [center, w, n, id] of [
        [-51.112, 6.511, 5, 0],
        [-45.936, 2.226, 2, 4],
        [-39.911, 4.166, 4, 8],
        [-35.246, 3.618, 3, 2],
        [-29.843, 4.049, 3, 1],
        [-24.153, 3.512, 3, 6],
        [-18.519, 4.381, 4, 0],
        [-13.474, 4.838, 3, 3],
        [-9.013, 3.357, 3, 6],
        [-3.453, 3.484, 3, 7],
        [1.815, 4.381, 4, 0],
        [8.49, 5.231, 3, 0],
        [15.051, 4.362, 2, 0],
        [20.677, 4.129, 3, 0],
        [24.591, 1.517, 1, 0],
        [27.344, 1.523, 1, 0],
        [33.441, 5.417, 4, 0],
        [39.191, 1.446, 1, 0],
        [41.468, 1.461, 1, 0],
        [46.726, 5.179, 3, 0],
        [51.781, 2.624, 2, 0],
    ]) {
        front(builder, center, 0.092, w, n, id, n === 1 ? 0x86_51_3e : 0);
    }

    builder.level(212);

    for (let i = 0; i < 14; i++) {
        const u = -54.002 + i * 0.444;
        box(metal, 0xa8_ab_a3, u, 1.433, 0.224, 0.042, 0.847, 0.051, 0, 0, i % 2 ? 0.799 : -0.799);
    }

    builder.level();
    const plinth = ellipse(x, 0, 3.682, 2.019, PI, 0, 12);
    buildGlassRoof(builder, plinth, 4.523, 1.204, 0x1b_84_39, 0x36_61_46);

    for (let j = 0; j <= 4; j++) {
        const s = 1 - j * 0.2;
        const arc = ellipse(x, 0, 3.821 + s * 0.91, 1.916 + s * 1.382, PI, 0, 16);
        const y = 0.051 + s * (ARCHES_SILL_HEIGHT - 0.05);
        buildGlassRoof(builder, arc, y, 0.218, 0x82_79_74, 0xa9_a1_98);
        buildGlassRoof(builder, arc, y + 0.021, 0.046, 0xe7_ae_35, 0x95_89_87);
    }

    for (const s of [-1, 1]) {
        box(builder.matte, cream, x + s * 1.756, 2.044, 1.112, 0.369, 2.654, 0.418);
    }

    door(builder, x, ARCHES_SILL_HEIGHT, 0.426, 2.936, 0xb7_b5_af);
    signs(0, x, 3.946, 2.193, 3.494, 0.767, 0.143);
    ramp(builder, x + 2.343, 1.232, 1.312, 7.228, -PI * 0.5);

    for (const fiveShopX of [-14.443, 13.166]) {
        const width = fiveShopX < 0 ? 15.944 : 13.878;
        box(builder.matte, cream, fiveShopX, 5.476, 0.863, width, 2.917, 1.746);
        box(builder.metal, coffee, fiveShopX, 4.087, 1.181, width, 0.161, 1.203);

        for (const s of [-1, 0, 1]) {
            box(
                builder.matte,
                cream,
                fiveShopX + s * (width * 0.5 - 0.618),
                2.193,
                1.588,
                0.731,
                4.64,
                0.742,
            );

            wall(builder, fiveShopX + s * (width * 0.5 - 0.618), 1.978, 0.736, cream, 0.041, 4.238);
        }

        buildGlassRibbon(
            builder,
            [
                [fiveShopX - width * 0.5, 1.76],
                [fiveShopX + width * 0.5, 1.76],
            ],
            5.237,
            face,
            {n: 12, rows: 1, seed: fiveShopX},
        );

        const u = fiveShopX + width * 0.232;
        front(builder, u, 0.251, 5.201, 5, 7, 0, 0.493);
        door(builder, u, 0.334, 0.354, 1.766, lead);
        box(builder.granite, 0xd4_c4_ae, u, 0.159, 0.701, 2.742, 0.34, 0.765);
        box(builder.granite, 0xd1_c1_ae, u, 0.045, 1.197, 3.145, 0.223, 0.43);

        if (fiveShopX < 0) {
            sign(
                builder,
                'АНДРЕЕВСКИЕ БОЛЬНИЦЫ',
                fiveShopX - 3.328,
                4.635,
                1.859,
                5.661,
                0.282,
                0xea_69_65,
            );

            sign(builder, 'НЕБОЛИТ', fiveShopX - 3.26, 4.313, 1.857, 3.462, 0.225, white);
        }
    }

    box(metal, 0x76_4f_41, 33.422, 0.741, 0.283, 5.132, 0.874, 0.652, 0, 0.23);

    for (const fiveShopX of [31.014, 32.671, 34.371, 35.917]) {
        box(metal, 0x75_76_75, fiveShopX, 0.24, 0.714, 0.095, 0.574, 0.092);
    }
};

const rear = builder => {
    const base = (x, z, w, a) => {
        builder.pose(x, 0, z, a, () => {
            buildTowerWindows(
                builder,
                0,
                0.026,
                w,
                ARCHES_SILL_HEIGHT,
                3.407,
                2,
                cherry,
                1.591,
                2.053,
                Math.round(w / 3.882),
                0.381 + x,
            );

            builder.box(builder.metal, roof, 0, ARCHES_DECK_HEIGHT - 0.461, 0.119, w, 0.973, 0.461);
            builder.box(builder.metal, 0xb7_b4_af, 0, 3.755, 0.424, w, 0.838, 1.046);
        });
    };

    base(5.534, ARCHES_BACK_WALL, 74.067, 0);
    base(ARCHES_INNER_WALL, 12.984, 66.205, -PI * 0.5);
    base(49.428, -17.269, 13.631, 0);
    base(56.168, -21.136, 7.806, -PI * 0.5);
    const {box, metal} = builder;

    for (const [x, z, a] of archesLobbies) {
        builder.pose(x, 0, z, a, () => {
            const wide = x > 55 ? 2.667 : 4.176;
            box(builder.matte, coffee, 0, 2.022, 1.218, wide * 2, 4.117, 2.457);

            buildTowerWindows(
                builder,
                0,
                2.483,
                2 * wide,
                0.026,
                3.42,
                1,
                cherry,
                1.197,
                2.311,
                2,
                0.623 + x,
            );

            for (const s of [-1, 1]) {
                buildTowerWindows(
                    builder,
                    s * (wide - 0.363),
                    2.564,
                    0.729,
                    0.102,
                    3.467,
                    1,
                    cherry,
                );

                box(builder.matte, cherry, s * (wide - 0.377), 1.724, 2.299, 0.727, 3.391, 0.87);
            }

            box(builder.metal, roof, 0, 3.782, 1.381, wide * 2 + 0.169, 1.052, 2.731);
            box(builder.metal, 0x77_6b_64, 0, 3.215, 2.698, wide * 2 + 0.178, 0.076, 0.193);
            door(builder, 0, 0.679, 2.566, 1.249, 0x74_64_5b, 2.303, 1);

            for (let i = 0; i < 4; i++) {
                box(
                    builder.granite,
                    0xbb_a9_96,
                    0,
                    0.317 - i * 0.081,
                    2.746 + i * 0.344,
                    2.119,
                    0.714 - i * 0.16,
                    0.381,
                );
            }

            for (const s of [-1, 1]) {
                handrail(builder, s * 0.977, 2.657, 1.314, 0.621);
            }

            box(metal, 0xdb_d6_c6, 0.946, 2.715, 2.645, 0.446, 0.173, 0.033);
            box(metal, iron, 0.979, 1.718, 2.648, 0.17, 0.286, 0.106);
            box(builder.lamp, builder.light(0xff_df_b8), 0, 3.131, 2.835, 0.591, 0.093, 0.111);
        });
    }

    for (const x of [-14.038, 6.481, 30.083]) {
        box(metal, 0x92_36_26, x, 1.503, ARCHES_BACK_WALL + 0.867, 2.153, 2.431, 1.426);

        for (const y of [0.953, 2.04]) {
            box(metal, iron, x, y, ARCHES_BACK_WALL + 1.616, 1.186, 0.938, 0.083);
            builder.orb(metal, 0x42_44_43, x, y, ARCHES_BACK_WALL + 1.66, 0.47, 0.453, 0.062);
            builder.level(91);

            for (let i = 0; i < 13; i++) {
                box(
                    metal,
                    0x82_78_75,
                    x,
                    y - 0.439 + i * 0.071,
                    ARCHES_BACK_WALL + 1.725,
                    1.093,
                    0.021,
                    0.037,
                );
            }

            builder.level();
        }
    }
};

const lampStreet = builder => {
    const {metal, box} = builder;

    for (const [x, z] of archesTwinLights) {
        const y = builder.ground(x, z);

        builder.pose(x, y, z, PI * 0.5, () => {
            builder.drum(metal, iron, 0, 0.344, 0, 0.147, 0.792, 0.094, 8);
            builder.drum(metal, 0x3c_39_34, 0, 2.143, 0, 0.087, 3.843, 0.052, 8);

            for (const s of [-1, 1]) {
                builder.line(
                    metal,
                    iron,
                    [
                        [0, 3.606, 0],
                        [0.419 * s, 3.819, 0],
                        [0.691 * s, 4.1, 0],
                        [0.691 * s, 4.308, 0],
                    ],
                    0.069,
                );

                builder.orb(
                    builder.matte,
                    0xc8_c8_bc,
                    s * 0.691,
                    4.553,
                    0,
                    0.273,
                    0.295,
                    0.273,
                    10,
                );

                box(metal, iron, s * 0.691, 4.295, 0, 0.234, 0.099, 0.237);
            }
        });
    }

    buildStreetPoles(builder, archesBollards, 0.837, true);
};

export const buildPionerskaya30K9Shops = builder => {
    const {box, matte} = builder;
    const signs = buildStoreStrips(builder, 'arch-shops', chains);

    const core = (l, r, b, f, c = 0x8e_80_73) => {
        const x = (l + r) * 0.5,
            z = (b + f) * 0.5;

        box(matte, c, x, 3.978, z, r - l - 0.075, 7.918, f - b - 0.077);
        box(builder.granite, 0x56_4f_4b, x, 0.025, z, r - l - 0.026, 1.519, f - b - 0.027);
    };

    core(ARCHES_RED_WING_X + 0.031, ARCHES_INNER_WALL, -39.176, -16.914);
    core(ARCHES_WEST, ARCHES_INNER_WALL, -17.011, 42.354);
    core(-50.041, ARCHES_INNER_WALL, 42.215, ARCHES_SOUTH);
    core(-53.092, 54.684, ARCHES_NORTH, ARCHES_BACK_WALL);
    core(54.61, ARCHES_EAST, -39.977, -24.998);
    core(42.535, 56.149, -25.186, -17.24);
    buildGlassRoof(builder, archesOuterLoop, ARCHES_DECK_HEIGHT - 0.068, 0.154, 0xcc_c6_c0, grey);
    builder.pose(ARCHES_WEST, 0, 0, PI * 0.5, () => canopies(builder, signs));
    builder.pose(ARCHES_RED_WING_X, 0, 0, PI * 0.5, () => pharmacy(builder, signs));
    builder.pose(0, 0, ARCHES_NORTH, PI, () => fiveShop(builder, signs));

    const corner = (list, y, finish = 0) => {
        for (let i = 1; i < list.length; i++) {
            const [x, z] = list[i],
                [u, v] = list[i - 1];

            const w = Math.hypot(u - x, v - z);

            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
                const portico = finish === 2 && i > 1 && i < list.length - 1;

                if (!portico) {
                    box(builder.granite, 0x54_4d_4e, 0, 0.064, -0.236, w + 0.088, 1.491, 0.655);
                }

                if (finish === 1 || (finish === 3 && i !== 1)) {
                    front(builder, 0, 0.058, w, w > 2.077 ? 2 : 1, 0);
                } else {
                    wall(builder, 0, 0.036, w + 0.078, cream, portico ? 4.493 : 0.712, y, 0.865);
                }

                cap(builder, -w * 0.5 - 0.096, w * 0.5 + 0.096, 0, 0.214, y);

                if (finish === 1) {
                    box(builder.metal, 0xc9_16_4e, 0, 4.876, 0.245, w + 0.189, 0.834, 0.214);
                }
            });
        }
    };

    corner(archesOuterLoop.slice(0, 6), face, 2);
    corner(archesOuterLoop.slice(6, 12), face, 3);
    corner(archesOuterLoop.slice(19, 24), face);
    corner(archesOuterLoop.slice(24), face, 1);
    wall(builder, -40.749, ARCHES_SOUTH + 0.028, 18.558, cherry);
    front(builder, -43.258, ARCHES_SOUTH + 0.11, 2.214, 2, 6);
    cap(builder, -45.123, -39.09, ARCHES_SOUTH, 0.758, 3.349);
    door(builder, -42.928, ARCHES_SILL_HEIGHT, ARCHES_SOUTH + 0.171, 1.399);
    cap(builder, -49.967, -45.123, ARCHES_SOUTH, 0.192);
    box(matte, cream, -48.282, 4.571, ARCHES_SOUTH - 0.22, 6.77, 7.682, 0.46);

    buildTowerWindows(
        builder,
        -48.165,
        ARCHES_SOUTH + 0.067,
        6.926,
        0.724,
        3.132,
        2,
        cream,
        1.762,
        2.1,
        1,
        0.791,
    );

    addAddressPlate(builder, 'Пионерская улица', '30к9', -50.164, 3.591, ARCHES_SOUTH + 0.172);

    builder.pose(ARCHES_EAST, 0, 0, -PI * 0.5, () => {
        buildTowerWindows(
            builder,
            32.484,
            0.025,
            15.151,
            0.716,
            3.044,
            2,
            cream,
            1.197,
            2.059,
            5,
            0.149,
        );

        cap(builder, 24.968, 39.981, 0, 0.194);
        signs(5, 26.136, 3.939, 0.158, 2.116, 0.481);
        door(builder, 27.28, ARCHES_SILL_HEIGHT, 0.139, 1.598);
        approach(builder, 27.263, 0.188, 2.366);

        for (const u of [36.783, 38.341]) {
            for (const y of [2.468, 4.323]) {
                buildCondenser(builder, u, y, 0.141, 1, 1.253);
            }
        }
    });

    builder.pose(0, 0, -24.968, 0, () => {
        front(builder, 58.449, 0.067, 3.873, 3, 7);
        signs(5, 58.42, 4.426, 0.217, 2.324, 0.558);
        door(builder, 58.418, ARCHES_SILL_HEIGHT, 0.181, 1.423);
        approach(builder, 58.411, 0.193, 2.326);
    });

    builder.pose(-57.476, 0, -43.117, PI * 0.75, () => clinic(builder));
    rear(builder);
    lampStreet(builder);
};
