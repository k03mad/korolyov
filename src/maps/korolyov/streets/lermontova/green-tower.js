import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerWindows,
    buildTowerPier,
    buildTowerCurtainWall,
    buildRoofLedge,
    buildZigzagFacade,
    ASH,
    WHITE,
    STEEL,
    buildStreetPoles,
} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

import {
    GREEN_TOWER_MIDDLE,
    GREEN_TOWER_SPAN,
    GREEN_TOWER_AXIS_OFFSET,
    greenTowerFront,
    greenTowerBack,
    greenTowerWindowZ,
    GREEN_TOWER_BEND,
    GREEN_TOWER_END,
    GREEN_TOWER_START,
    GREEN_TOWER_OUTER_WALL,
    GREEN_TOWER_BASE_HEIGHT,
    GREEN_TOWER_FLOOR_HEIGHT,
    GREEN_TOWER_ROOF_HEIGHT,
    GREEN_TOWER_CROWN_HEIGHT,
    GREEN_TOWER_WING_HEIGHT,
    GREEN_TOWER_PEDIMENT_HEIGHT,
    GREEN_TOWER_LEFT,
    GREEN_TOWER_RIGHT,
    greenTowerBollards,
    greenTowerLawns,
    GREEN_TOWER_TALL_AXIS,
    GREEN_TOWER_LOW_AXIS,
    GREEN_TOWER_GLASS_SPAN,
    greenTowerRailings,
} from './green-tower-plan.js';

const {PI} = Math;
const sea = 0x03_66_8e;
const mint = 0x67_95_4a;
const brown = 0x95_6f_60;
const orange = 0xe9_95_22;
const slate = 0x3e_49_4e;
const cloud = 0xa7_a2_9d;
const cream = 0xe1_db_d2;
const lemon = 0xd8_b3_3c;
const plates = 0xcc_c6_c1;
const glint = 0xe3_e6_e2;
const landing = 0.693;
const ground = GREEN_TOWER_BASE_HEIGHT - landing;
const top = 22;
const short = 16;

const hatch = [
    [3, sea],
    [5, mint],
    [9, WHITE],
    [10, sea],
    [14, WHITE],
    [16, mint],
    [18, sea],
    [22, WHITE],
];

const lemonGlass = [
    [1, brown],
    [3, lemon],
    [5, cream],
    [7, WHITE],
    [9, lemon],
    [13, cream],
    [15, lemon],
    [16, WHITE],
];

const doorway = (builder, x, z, w, border, panes = 1, h = 2.374) => {
    builder.box(builder.metal, slate, x, landing + h * 0.5, z, w + 0.14, h + 0.193, 0.161);
    builder.box(builder.glass, 0x24_3b_46, x, landing + h * 0.5, z + 0.091, w, h, 0.083);
    buildRecessedEntry(builder, x, landing + 0.024, z + 0.148, w, h, border, panes);
    builder.level(171);

    builder.box(
        builder.granite,
        0xb7_af_9d,
        x,
        landing - 0.028,
        z + 0.151,
        w + 0.168,
        0.118,
        0.433,
    );

    builder.box(builder.metal, 0x59_5c_5d, x, landing + 0.04, z + 0.518, w * 0.861, 0.025, 0.59);
    builder.level();
};

const shop = (builder, x, z, w, id, tint) => {
    buildShopInterior(builder, id, x, 1.976, z + 0.074, w, 2.218, 0, 0, 2.448, tint);
    const n = Math.max(2, Math.round(w / 1.055));

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            glint,
            x - w * 0.5 + (w * i) / n,
            1.979,
            z + 0.106,
            0.067,
            2.176,
            0.099,
        );
    }

    for (const y of [0.887, 1.528, 3.073]) {
        builder.box(builder.metal, glint, x, y, z + 0.131, w + 0.04, 0.05, 0.106);
    }
};

const marquee = (builder, title, x, z, w, y, tint, col, h = 0.521) => {
    builder.box(builder.metal, tint, x, y, z, w, h, 0.102);
    builder.box(builder.metal, slate, x, y + h * 0.51, z, w + 0.046, 0.052, 0.171);
    buildChannelLetters(builder, title, x, y, z + 0.091, w * 0.891, h * 0.519, col, slate, 0.066);
};

const canopy = (builder, x, z, w, y, shade = 0x41_6b_6c, d = 0.966) => {
    builder.box(builder.metal, slate, x, y, z + d * 0.52, w + 0.093, 0.118, d + 0.061);
    builder.box(builder.metal, shade, x, y + 0.226, z + d * 0.477, w, 0.064, d * 1.12, 0, 0.341);
    builder.level(173);

    for (const s of [-1, 1]) {
        builder.rod(
            builder.metal,
            STEEL,
            [x + s * w * 0.403, y - 0.611, z + 0.041],
            [x + s * w * 0.403, y, z + d * 0.797],
            0.043,
        );
    }

    for (let i = 0; i < w; i += 0.17) {
        builder.rod(
            builder.metal,
            shade,
            [x - w * 0.5 + i, y + 0.422, z],
            [x - w * 0.5 + i, y + 0.089, z + d],
            0.034,
        );
    }

    builder.level();
};

// repeated concrete landings, cladding joints, recessed lift doors and a narrow open return
const landings = (builder, x, w, z, projection, count, color, face, sign) => {
    const {matte, metal, box} = builder;

    buildTowerWindows(
        builder,
        x,
        z + 0.019,
        w,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        count,
        color,
        1.202,
        1.732,
        2,
        0.237 + sign,
    );

    const chine = z + projection;

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.073);

        box(
            matte,
            color,
            u,
            GREEN_TOWER_BASE_HEIGHT + count * GREEN_TOWER_FLOOR_HEIGHT * 0.5,
            z + projection * 0.238,
            0.196,
            count * GREEN_TOWER_FLOOR_HEIGHT,
            projection * 0.486,
        );

        box(
            metal,
            slate,
            u,
            GREEN_TOWER_BASE_HEIGHT + count * GREEN_TOWER_FLOOR_HEIGHT * 0.5,
            z + projection * 0.492,
            0.103,
            count * GREEN_TOWER_FLOOR_HEIGHT,
            0.137,
        );
    }

    for (let i = 0; i < count; i++) {
        const y = GREEN_TOWER_BASE_HEIGHT + GREEN_TOWER_FLOOR_HEIGHT * i;
        const front = i ? chine : chine + 0.612;
        const facade = i ? plates : face;
        const width = i ? w - 0.77 : w + 0.352;
        const middle = i ? x + sign * 0.338 : x;

        if (i > 10) {
            builder.level(412);
        }

        box(matte, 0x72_68_67, x, y, (front + z) * 0.5, w + 0.08, 0.217, front - z + 0.101);
        box(matte, facade, middle, y + 0.532, front, width, 1.283, 0.151);
        box(metal, i ? 0xb7_af_a6 : glint, middle, y + 1.178, front, width + 0.082, 0.078, 0.243);
        box(metal, 0x60_53_51, middle, y - 0.147, front - 0.022, width + 0.01, 0.064, 0.149);

        box(
            matte,
            facade,
            x + sign * (w * 0.5 - 0.086),
            y + 0.523,
            front - projection * 0.236,
            0.166,
            1.278,
            projection * 0.518,
        );

        if (i > 10) {
            builder.level();
        }

        if (i === 0) {
            box(
                matte,
                face,
                x - sign * (w * 0.5 + 0.106),
                y + 0.527,
                front - projection * 0.286,
                0.153,
                1.267,
                projection * 0.618,
            );
        } else {
            const lx = x - sign * (w * 0.5 - 0.019);
            builder.level(237);
            box(metal, slate, lx + sign * 0.357, y + 1.026, front - 0.033, 0.806, 0.071, 0.061);

            box(
                metal,
                slate,
                lx,
                y + 1.026,
                front - projection * 0.293,
                0.064,
                0.081,
                projection * 0.645,
            );

            for (let j = 0; j <= 4; j++) {
                box(
                    metal,
                    STEEL,
                    lx + sign * j * 0.155,
                    y + 0.51,
                    front - 0.019,
                    0.031,
                    1.036,
                    0.033,
                );
            }

            box(metal, STEEL, lx, y + 0.529, front - projection * 0.327, 0.048, 1.065, 0.047);
            builder.level();
        }

        builder.level(i > 8 ? 142 : 234);
        const n = Math.round(width / 0.609);

        for (let j = 1; j < n; j++) {
            const u = middle - width * 0.5 + (width * j) / n;
            box(metal, i ? 0xb3_a9_9e : color, u, y + 0.514, front + 0.078, 0.012, 1.246, 0.009);
        }

        box(metal, i ? 0xae_a4_9a : color, middle, y + 0.56, front + 0.078, width, 0.011, 0.013);

        box(
            builder.lamp,
            builder.light(0xff_ed_c9, 0.61),
            x,
            y + GREEN_TOWER_FLOOR_HEIGHT - 0.144,
            front - 1.159,
            0.363,
            0.087,
            0.344,
        );

        builder.level();
    }

    const main = GREEN_TOWER_BASE_HEIGHT + count * GREEN_TOWER_FLOOR_HEIGHT;
    box(matte, cream, x, main, z + projection * 0.5, w + 0.09, 0.267, projection + 0.166);
    buildRoofLedge(builder, x - w * 0.5, x + w * 0.5, z, chine + 0.048, main, 0.929, color, false);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.348);

        box(
            matte,
            sign > 0 ? mint : color,
            u,
            2.291,
            z + projection * 0.471,
            0.872,
            3.463,
            projection * 0.967,
        );

        box(matte, sign > 0 ? mint : color, u, 2.286, z + projection * 0.971, 0.909, 3.443, 0.105);
        const v = x + s * 0.989;
        box(matte, 0x98_8b_81, v, 2.249, z + projection * 0.701, 0.611, 3.391, projection * 0.427);
        box(metal, STEEL, v, 2.199, z + projection * 0.939, 0.647, 3.303, 0.179);
        doorway(builder, x + s * 2.28, z + projection * 0.629, 1.367, glint, 2, 2.562);
        box(metal, glint, x + s * 2.28, 3.517, z + projection * 0.667, 1.444, 0.063, 0.151);

        box(
            builder.lamp,
            builder.light(0xff_ed_cf),
            x + s * 2.263,
            GREEN_TOWER_BASE_HEIGHT - 0.117,
            chine - 0.197,
            0.427,
            0.081,
            0.283,
        );
    }

    box(matte, 0x95_8d_83, x, 2.19, z + projection * 0.371, w - 0.822, 3.218, projection * 0.371);
    box(matte, sign > 0 ? mint : color, x, 2.206, chine - 0.716, 1.441, 3.331, 0.286);

    box(
        builder.granite,
        0xbd_b6_ad,
        x,
        landing * 0.5 - 0.011,
        z + projection * 0.5,
        w + 0.461,
        landing,
        projection + 1.647,
    );

    box(builder.granite, 0xcb_c8_bf, x, landing - 0.041, chine + 1.011, w + 0.482, 0.116, 0.497);
    builder.level(121);

    for (const s of [-1, 1]) {
        const u = x + s * 3.121;
        box(metal, 0x3f_44_41, u, 1.802, z + projection * 0.704, 0.193, 0.362, 0.081);

        box(
            builder.lamp,
            builder.light(0x74_c1_69),
            u,
            1.918,
            z + projection * 0.73,
            0.132,
            0.066,
            0.037,
        );
    }

    builder.level();
};

// north elevation faces the bend of Pionerskaya
const avenue = builder => {
    const {box, metal} = builder;
    buildTowerWindows(builder, 0, 0, GREEN_TOWER_SPAN * 2, landing, ground, 1, sea);

    buildTowerWindows(
        builder,
        0,
        0,
        5.63,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        top,
        sea,
        1.732,
        1.613,
        2,
        0.723,
    );

    for (const s of [-1, 1]) {
        const x = s * GREEN_TOWER_AXIS_OFFSET;

        const tones = [
            [4, mint],
            [6, WHITE],
            [8, sea],
            [10, mint],
            [11, WHITE],
            [16, mint],
            [20, WHITE],
            [22, sea],
        ];

        buildTowerCurtainWall(
            builder,
            s * 4.344,
            1.016,
            3.174,
            1.013,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            {n: 3, cut: 0.671, tones, seed: 0.37 + s * 0.24},
        );

        landings(builder, x, 8.231, 0.407, 3.275, top, 0x12_66_83, sea, 1);

        buildTowerWindows(
            builder,
            s * 6.411,
            0,
            1.077,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            0x15_66_86,
        );

        buildTowerWindows(
            builder,
            s * 13.956,
            0,
            1.114,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            0x15_66_86,
        );

        buildTowerCurtainWall(
            builder,
            s * 15.817,
            1.129,
            3.074,
            1.128,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            {n: 3, cut: 0.658, tones, seed: 0.73 + s * 0.158},
        );

        buildTowerPier(
            builder,
            s * 18.731,
            0,
            2.87,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            [
                [2, sea],
                [4, WHITE],
                [7, cloud],
                [19, WHITE],
                [22, mint],
            ],
            1.788,
            1,
            0.862 + s,
        );

        buildTowerWindows(
            builder,
            s * 21.561,
            0,
            2.796,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            2,
            sea,
            1.564,
            1.591,
            1,
            0.961 + s,
        );

        buildTowerCurtainWall(
            builder,
            s * 21.627,
            1.173,
            2.812,
            1.179,
            GREEN_TOWER_BASE_HEIGHT + GREEN_TOWER_FLOOR_HEIGHT * 2,
            GREEN_TOWER_FLOOR_HEIGHT,
            top - 2,
            {n: 3, cut: 0.694, tones: hatch, seed: 0.494 + s},
        );

        builder.level(242);

        for (let i = s > 0 ? 2 : 0; i < top; i += 4) {
            buildCondenser(
                builder,
                s * 17.639,
                GREEN_TOWER_BASE_HEIGHT + GREEN_TOWER_FLOOR_HEIGHT * i + 0.122,
                0.121,
                s,
                0.805,
            );
        }

        box(
            metal,
            0x39_71_6a,
            s * 15.852,
            GREEN_TOWER_BASE_HEIGHT - 0.095,
            0.382,
            3.122,
            0.171,
            0.806,
        );

        builder.level();
        buildRainPipe(builder, s * 5.834, GREEN_TOWER_ROOF_HEIGHT, 0.927);
    }

    const blue = 0x29_58_66;
    shop(builder, -3.992, 0.038, 2.162, 3, 0x91_a4_8a);
    shop(builder, 3.961, 0.038, 2.082, 1, 0x9c_a6_a6);
    doorway(builder, 1.257, 0, 1.282, 0xe3_e2_d9);
    marquee(builder, 'Киндерика', -4.047, 0.139, 2.762, 3.463, blue, 0xfb_fb_f1);
    canopy(builder, 1.229, 0.028, 2.241, 3.433, 0x13_6b_77, 0.898);
    shop(builder, 15.812, 0.061, 2.052, 2, 0xa3_9e_86);
    doorway(builder, 18.783, 0.046, 1.426, 0x34_3e_41, 2);
    canopy(builder, 20.724, 0.12, 4.672, 3.48);
    doorway(builder, 21.591, 0.052, 1.219, 0x47_3d_36);
    marquee(builder, 'БЕЛОРУССКИЕ КУХНИ', 18.698, 0.136, 4.049, 3.367, blue, 0xff_fb_da);
    buildChannelLetters(builder, 'BARBER CUT', 21.514, 3.166, 0.218, 1.533, 0.242, glint);
    shop(builder, -16.04, 0.05, 1.824, 2, 0x89_9a_a3);
    doorway(builder, -18.865, 0.064, 1.417, glint);
    shop(builder, -21.466, 0.068, 1.781, 5, 0xa5_aa_a0);
    canopy(builder, -18.904, 0.112, 3.224, 3.411);
    addAddressPlate(builder, 'улица Лермонтова', '10к3', 16.008, 4.437, 1.311);
};

const pale = 0xc9_cd_cf;

// blue window piers and the offset entrance to the salon facing the courtyard
const salon = builder => {
    const {box, metal} = builder;
    const gap = 2 * GREEN_TOWER_AXIS_OFFSET - GREEN_TOWER_GLASS_SPAN;
    const opening = 0.933;
    const lowEdge = greenTowerWindowZ + 0.815;

    buildTowerWindows(
        builder,
        GREEN_TOWER_MIDDLE,
        greenTowerWindowZ - 0.027,
        33.606,
        landing,
        ground,
        1,
        sea,
        1.975,
        1.926,
        9,
        0.514,
    );

    box(
        builder.granite,
        0x59_60_6c,
        GREEN_TOWER_MIDDLE,
        0.042,
        greenTowerWindowZ - 0.215,
        33.386,
        1.494,
        0.424,
    );

    const pane = gap / 4;

    for (let i = 0; i < 4; i++) {
        const u = GREEN_TOWER_MIDDLE + (i - 1.5) * pane;
        const alt = i % 2;

        buildTowerWindows(
            builder,
            u,
            greenTowerWindowZ,
            pane,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            2,
            sea,
            1.716,
            1.604,
            1,
            0.641 + i * 0.232,
        );

        buildTowerWindows(
            builder,
            u,
            greenTowerWindowZ,
            pane,
            GREEN_TOWER_BASE_HEIGHT + 2 * GREEN_TOWER_FLOOR_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top - 2,
            WHITE,
            1.796,
            1.604,
            1,
            0.474 + i * 0.637,
        );

        const tones = alt
            ? [
                  [5, sea],
                  [7, mint],
                  [10, sea],
                  [12, WHITE],
                  [17, mint],
                  [19, sea],
                  [20, WHITE],
                  [22, sea],
              ]
            : [
                  [2, sea],
                  [4, mint],
                  [9, sea],
                  [12, mint],
                  [14, sea],
                  [16, WHITE],
                  [18, mint],
                  [22, WHITE],
              ];

        buildTowerPier(
            builder,
            u - pane * 0.5,
            greenTowerWindowZ + 0.018,
            opening,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            tones,
            0,
            1,
        );
    }

    buildTowerPier(
        builder,
        GREEN_TOWER_MIDDLE + gap * 0.5 - 0.312,
        greenTowerWindowZ + 0.019,
        0.604,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        top,
        [
            [2, sea],
            [8, mint],
            [12, sea],
            [17, mint],
            [22, WHITE],
        ],
        0,
        1,
    );

    for (const s of [-1, 1]) {
        const x = s < 0 ? GREEN_TOWER_TALL_AXIS : GREEN_TOWER_LOW_AXIS;
        const u = x + s * (GREEN_TOWER_GLASS_SPAN * 0.5 + 1.569);

        const tones = [
            [1, 0xac_ae_ad],
            [5, pale],
            [10, cream],
            [13, 0xca_cc_cd],
            [17, WHITE],
            [22, pale],
        ];

        buildTowerCurtainWall(
            builder,
            x,
            lowEdge,
            GREEN_TOWER_GLASS_SPAN,
            lowEdge - greenTowerBack,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            {n: 8, cut: 0.633, tones, seed: 0.614 + s * 0.472},
        );

        box(
            builder.matte,
            sea,
            u,
            GREEN_TOWER_BASE_HEIGHT * 0.5,
            greenTowerWindowZ - 0.895,
            3.257,
            GREEN_TOWER_BASE_HEIGHT - 0.037,
            1.665,
        );

        buildTowerPier(
            builder,
            u,
            greenTowerWindowZ,
            3.206,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            [
                [2, sea],
                [12, mint],
                [17, WHITE],
                [22, mint],
            ],
            1.867,
            1,
            0.848 + s * 0.177,
        );

        const ux = s > 0 ? 7.211 : -26.271;

        builder.pose(ux, 0, (greenTowerWindowZ + greenTowerBack) * 0.5, -s * PI * 0.5, () => {
            buildTowerPier(
                builder,
                0,
                0.027,
                greenTowerWindowZ - greenTowerBack,
                landing,
                GREEN_TOWER_FLOOR_HEIGHT,
                top + 1,
                [
                    [3, sea],
                    [13, mint],
                    [18, cream],
                    [23, mint],
                ],
                0,
                1,
            );
        });

        for (let k = 4; k <= top; k += 5) {
            buildTowerWindows(
                builder,
                u,
                greenTowerWindowZ + 0.038,
                3.133,
                GREEN_TOWER_BASE_HEIGHT + k * GREEN_TOWER_FLOOR_HEIGHT - 0.332,
                0.618,
                1,
                cream,
            );
        }

        const w = GREEN_TOWER_SPAN - GREEN_TOWER_AXIS_OFFSET - GREEN_TOWER_GLASS_SPAN * 0.5 - 3.18;

        buildTowerPier(
            builder,
            GREEN_TOWER_MIDDLE + s * (GREEN_TOWER_SPAN - w * 0.5),
            greenTowerBack,
            w,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            top,
            [
                [2, sea],
                [12, WHITE],
                [17, cream],
                [22, WHITE],
            ],
            1.488,
            2,
            0.741 + s * 0.377,
        );

        buildTowerWindows(
            builder,
            GREEN_TOWER_MIDDLE + s * (GREEN_TOWER_SPAN - w * 0.5),
            greenTowerBack,
            w,
            landing,
            ground,
            1,
            sea,
            1.534,
            1.913,
            2,
            0.672 + s * 0.324,
        );

        for (let i = s > 0 ? 0 : 1; i < top; i += 3) {
            buildCondenser(
                builder,
                u + s * 1.193,
                GREEN_TOWER_BASE_HEIGHT + i * GREEN_TOWER_FLOOR_HEIGHT + 0.354,
                greenTowerWindowZ + 0.031,
                s,
                0.768,
            );
        }

        buildRainPipe(
            builder,
            GREEN_TOWER_MIDDLE + s * 17.83,
            GREEN_TOWER_ROOF_HEIGHT,
            greenTowerBack + 0.16,
        );

        box(metal, ASH, x, 3.881, lowEdge - 0.977, GREEN_TOWER_GLASS_SPAN + 0.156, 0.129, 2.025);

        box(
            builder.lamp,
            builder.light(0xff_df_bc, 0.62),
            x,
            3.781,
            lowEdge - 0.439,
            1.163,
            0.057,
            0.142,
        );
    }

    box(builder.matte, sea, -6.589, 2.272, -1.534, 7.034, 3.318, 1.943);
    box(builder.granite, 0x76_70_6a, -6.589, 0.126, -1.392, 7.058, 1.207, 1.882);
    shop(builder, -6.618, -0.521, 6.855, 4, 0xa2_b4_b1);
    canopy(builder, -6.581, -0.439, 7.275, 3.625, 0x42_75_67, 1.318);
    marquee(builder, 'Империя красоты', -6.596, 0.981, 6.772, 3.227, 0x22_79_99, 0xd3_ef_a2, 0.623);
    doorway(builder, -18.663, greenTowerWindowZ + 0.048, 1.49, glint, 2);
    doorway(builder, -0.892, greenTowerWindowZ + 0.093, 1.29, glint);
    doorway(builder, 4.729, greenTowerWindowZ + 0.112, 1.447, glint);

    for (const [x, w] of [
        [-25.211, 1.37],
        [-22.186, 1.804],
        [-15.98, 2.211],
        [-12.882, 2.206],
        [2.109, 1.587],
    ]) {
        box(builder.matte, sea, x, 2.172, greenTowerWindowZ + 0.034, w + 0.737, 2.971, 0.078);
        shop(builder, x, greenTowerWindowZ + 0.091, w, 1, 0x88_a1_ab);
    }

    canopy(builder, 5.235, greenTowerWindowZ + 0.152, 3.119, 3.426, 0x33_82_98);
    addAddressPlate(builder, 'улица Лермонтова', '10к3', 0.314, 3.283, greenTowerWindowZ + 0.162);

    for (const s of [-1, 1]) {
        const x = -6.637 + s * 2.961;

        for (const z of [0.391, 1.73, 3.14]) {
            box(metal, STEEL, x, 1.037, z, 0.043, 0.996, 0.052);
        }

        for (const y of [0.942, 1.411]) {
            box(metal, STEEL, x, y, 1.77, 0.053, 0.058, 2.996);
        }

        for (let i = 0; i <= 3; i++) {
            box(metal, STEEL, x - s * i * 0.573, 1.049, 3.17, 0.048, 0.946, 0.05);
        }

        for (const y of [0.942, 1.411]) {
            box(metal, STEEL, x - s * 0.917, y, 3.175, 1.991, 0.053, 0.05);
        }

        for (let j = 0; j < 3; j++) {
            builder.drum(
                builder.matte,
                0x90_3b_37,
                x,
                3.121 - j * 0.169,
                0.148,
                0.096,
                0.199,
                0.158,
                11,
            );
        }
    }
};

const ochre = 0xc9_8d_36;

// enclosed stairs wrap the lower amber wing, open balconies on its courtyard face
const amberCourt = builder => {
    const x = 5.889;
    const wall = 0;

    buildTowerWindows(
        builder,
        1.384,
        wall,
        22.857,
        landing,
        ground,
        1,
        brown,
        1.547,
        1.818,
        6,
        0.968,
    );

    landings(builder, x, 7.091, 0.084, 1.983, short, brown, orange, -1);

    for (const s of [-1, 1]) {
        const u = x + s * 5.017;

        buildTowerCurtainWall(
            builder,
            u,
            1.071,
            3.094,
            1.078,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            short,
            {
                n: 3,
                cut: 0.683,
                tones: [
                    [2, brown],
                    [5, pale],
                    [9, lemon],
                    [11, pale],
                    [14, lemon],
                    [16, WHITE],
                ],
                seed: 0.443 + s * 0.311,
            },
        );

        buildTowerWindows(builder, u, wall + 0.017, 3.018, landing, ground, 1, brown);
        doorway(builder, x + s * 4.371, 0.079, 1.036, cream);

        if (s < 0) {
            continue;
        }

        canopy(builder, 13.191, wall + 0.071, 4.085, 3.244, 0x3e_74_6b, 0.88);
    }

    const tones = [
        [2, brown],
        [4, WHITE],
        [7, cream],
        [10, WHITE],
        [11, ochre],
        [16, cream],
    ];

    buildTowerPier(
        builder,
        -2.671,
        wall,
        4.269,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        tones,
        1.462,
        1,
        0.939,
    );

    buildTowerCurtainWall(
        builder,
        -6.331,
        0.987,
        3.171,
        1.006,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        {n: 4, cut: 0.661, tones: lemonGlass},
    );

    buildTowerPier(
        builder,
        13.828,
        wall,
        2.894,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        tones,
        1.598,
        1,
        0.441,
    );

    doorway(builder, 13.434, wall + 0.066, 1.241, glint);
    const inside = -1.372;

    buildTowerPier(
        builder,
        16.757,
        inside + 0.062,
        3.139,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        tones,
        1.658,
        1,
        0.763,
    );

    buildTowerWindows(
        builder,
        16.757,
        inside + 0.062,
        3.139,
        landing,
        ground,
        1,
        brown,
        1.696,
        1.891,
    );

    buildTowerCurtainWall(
        builder,
        16.762,
        0,
        3.131,
        1.408,
        GREEN_TOWER_BASE_HEIGHT + GREEN_TOWER_FLOOR_HEIGHT * 2,
        GREEN_TOWER_FLOOR_HEIGHT,
        short - 2,
        {n: 3, tones: lemonGlass},
    );

    builder.pose(15.246, 0, 0, -PI * 0.5, () =>
        buildTowerWindows(
            builder,
            -inside * 0.5,
            0.013,
            -inside,
            landing,
            GREEN_TOWER_FLOOR_HEIGHT,
            3,
            brown,
        ),
    );

    buildRainPipe(builder, 1.885, GREEN_TOWER_WING_HEIGHT, 0.178);

    for (let k = 2; k < short; k += 3) {
        buildCondenser(
            builder,
            12.761,
            GREEN_TOWER_BASE_HEIGHT + k * GREEN_TOWER_FLOOR_HEIGHT,
            0.063,
            1,
            0.667,
        );
    }
};

// east shops are reached from a raised pavement and two shallow ramps
const amberLane = builder => {
    const [a, b] = [-9.058, 4.278];
    const ends = [-GREEN_TOWER_END, -GREEN_TOWER_START];

    buildTowerWindows(
        builder,
        (ends[0] + ends[1]) * 0.5,
        0,
        GREEN_TOWER_END - GREEN_TOWER_START,
        landing,
        ground,
        1,
        brown,
    );

    const pane = [
        [2, brown],
        [4, cream],
        [8, WHITE],
        [9, ochre],
        [13, WHITE],
        [15, cream],
        [16, lemon],
    ];

    for (let i = 0; i < 2; i++) {
        const x = i ? b : a;

        buildTowerCurtainWall(
            builder,
            x,
            1.13,
            7.128,
            1.136,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            short,
            {
                n: 8,
                cut: 0.616,
                tones: [
                    [3, pale],
                    [6, WHITE],
                    [9, cream],
                    [14, pale],
                    [16, WHITE],
                ],
                seed: 0.638 + i * 0.449,
            },
        );

        buildCondenser(builder, x - 3.383, 3.438, 0.101, -1, 0.694);

        for (let j = i + 1; j < short; j += 4) {
            buildCondenser(
                builder,
                x + 3.931,
                GREEN_TOWER_BASE_HEIGHT + j * GREEN_TOWER_FLOOR_HEIGHT + 0.312,
                0.099,
                i ? 1 : -1,
                0.761,
            );
        }
    }

    const dim = 2.927;

    for (let i = 0; i < 3; i++) {
        const x = [a - 3.564 - dim, b - 3.564 - (b - a - 7.128) * 0.5, b + 3.564 + dim][i];
        const w = i === 1 ? b - a - 7.128 : dim * 2;

        buildTowerPier(
            builder,
            x,
            0,
            w,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            short,
            pane,
            1.627,
            2,
            0.411 + i * 0.473,
        );

        if (i === 1) {
            continue;
        }

        const u = x + (i ? 1 : -1) * dim * 0.513;

        buildTowerCurtainWall(
            builder,
            u,
            1.064,
            dim,
            1.073,
            GREEN_TOWER_BASE_HEIGHT + 2 * GREEN_TOWER_FLOOR_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            short - 2,
            {n: 3, cut: 0.673, tones: lemonGlass, seed: 0.311 + i * 0.518},
        );
    }

    for (const [x, w, id] of [
        [-16.682, 1.77, 3],
        [-7.421, 1.587, 6],
        [-4.055, 1.757, 5],
        [-0.642, 1.71, 2],
        [5.719, 1.856, 7],
        [10.911, 1.939, 5],
        [12.839, 1.042, 5],
    ]) {
        shop(builder, x, 0.056, w, id, 0x98_9d_9e);
    }

    doorway(builder, -13.751, 0.097, 1.601, 0x33_33_34, 2);
    canopy(builder, -12.969, 0, 4.695, 3.476);

    buildChannelLetters(
        builder,
        'BLACK',
        -13.721,
        3.131,
        0.219,
        2.612,
        0.432,
        0xff_fc_f0,
        0x24_25_2a,
        0.071,
    );

    buildChannelLetters(builder, 'BARBERSHOP', -13.687, 2.812, 0.204, 2.27, 0.152, WHITE);
    doorway(builder, -10.318, 0.16, 1.519, glint);
    marquee(builder, 'СЕРВИС', -10.344, 0.319, 3.218, 3.169, 0x16_41_80, glint, 0.552);
    canopy(builder, -2.423, 0.219, 8.177, 3.412, 0x3e_71_6b, 0.983);
    doorway(builder, 2.214, 0.197, 1.359, 0x3c_39_35);
    buildChannelLetters(builder, 'Бьюти студия', 2.228, 3.174, 0.396, 2.931, 0.292, WHITE);
    doorway(builder, 8.743, 0.124, 1.447, 0x79_48_83, 2);
    marquee(builder, 'Цветочная', 8.579, 0.244, 3.721, 3.131, 0x85_42_5f, 0xff_e6_e5, 0.641);

    for (const x of [-14.632, 11.844]) {
        buildRainPipe(builder, x, GREEN_TOWER_WING_HEIGHT, 0.159);
    }
};

const avenueReturn = builder => {
    const x = -24.62;
    const w = 13.552;
    buildTowerWindows(builder, x, 0, w, landing, ground, 1, brown);

    buildTowerPier(
        builder,
        x,
        0,
        w,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        [
            [2, brown],
            [4, cream],
            [6, WHITE],
            [9, lemon],
            [11, WHITE],
            [15, cream],
            [16, ochre],
        ],
        1.513,
        4,
    );

    for (const s of [-1, 1]) {
        const a = x + s * 4.886;

        buildTowerPier(
            builder,
            a,
            0.017,
            3.397,
            GREEN_TOWER_BASE_HEIGHT,
            GREEN_TOWER_FLOOR_HEIGHT,
            short,
            [
                [2, ochre],
                [5, cream],
                [8, WHITE],
                [14, ochre],
                [16, lemon],
            ],
            1.56,
            1,
            0.693 + s,
        );
    }

    builder.pose(-17.857, 0, -0.565, -PI * 0.5, () =>
        buildTowerWindows(
            builder,
            0,
            0,
            1.147,
            landing,
            GREEN_TOWER_FLOOR_HEIGHT,
            short + 1,
            brown,
        ),
    );

    buildTowerPier(
        builder,
        -15.689,
        -1.091,
        4.363,
        GREEN_TOWER_BASE_HEIGHT,
        GREEN_TOWER_FLOOR_HEIGHT,
        short,
        [
            [2, ochre],
            [6, cream],
            [9, WHITE],
            [11, ochre],
            [14, cream],
            [16, lemon],
        ],
        1.552,
        1,
    );

    buildTowerWindows(builder, -15.689, -1.091, 4.363, landing, ground, 1, brown, 1.511, 1.734);
    canopy(builder, -19.395, 0.05, 4.28, 3.367, 0x32_69_5f, 1.058);
    doorway(builder, -19.684, 0.106, 1.473, 0xb7_32_28, 2);
    shop(builder, -23.207, 0.085, 2.053, 5, 0x99_78_73);
    marquee(builder, 'Бристоль', -20.493, 0.253, 3.537, 3.112, 0xad_24_1c, WHITE, 0.541);
    doorway(builder, -16.848, -1.016, 1.446, glint);

    for (const [u, z] of [
        [-15.387, -1.141],
        [-25.812, 0],
        [-29.587, 0.011],
    ]) {
        shop(builder, u, z + 0.114, 1.596, 3, 0x9e_a5_94);
    }
};

const forecourt = builder => {
    const {box, metal, rod, granite} = builder;
    const iron = 0x34_39_36;
    const road = builder.data.plan.roads[455];
    const grass = builder.gravel;
    const green = 0x9e_ca_64;
    const turf = (x, h, z) => [x, builder.ground(x, z) + h, z, x * 0.298, z * 0.298];
    const points = [16.65, 25.66, 40.24, 49.59, 62.58, 68.53, 72.15, 78.48, 87.84];
    const bank = [[], [], []];

    for (let i = 1; i < points.length; i++) {
        const [x, z] = greenTowerLawns[i - 1],
            [u, v] = greenTowerLawns[i];

        const from = points[i - 1];
        const run = points[i] - from;
        const n = Math.ceil(run / 0.959);

        for (let j = i > 1 ? 1 : 0; j <= n; j++) {
            const curb = road.at(from + (run * j) / n, road.half + 0.204);
            const [a, b] = builder.f.local(curb.x, curb.z);

            const e = x + ((u - x) * j) / n,
                g = z + ((v - z) * j) / n;

            bank[0].push(turf(a, 0.016, b));

            bank[1].push(
                turf(a + (e - a) * 0.481, 0.273 + 0.042 * Math.sin(from + j), b + (g - b) * 0.481),
            );

            bank[2].push(turf(e, 0.541, g));
        }
    }

    builder.skin(grass, green, bank, true);

    const line = (x, z, u, v, h = 0.56, fence = false) => {
        const l = Math.hypot(u - x, v - z);
        const k = Math.max(1, Math.round(l / 2.664));

        const dx = (u - x) / k,
            dz = (v - z) / k;

        for (let i = 0; i < k; i++) {
            const a = x + dx * i,
                b = z + dz * i;

            const y = builder.ground(a, b) + h;
            const q = builder.ground(a + dx, b + dz) + h;
            const j = l / k;

            builder.pose(a, 0, b, Math.atan2(dz, dx), () => {
                box(
                    granite,
                    0x89_7d_77,
                    j * 0.5,
                    (y + q) * 0.5 - 0.398,
                    0,
                    j + 0.035,
                    0.776,
                    0.172,
                );

                box(granite, 0xb7_af_a2, j * 0.5, (y + q) * 0.5, 0.015, j + 0.029, 0.104, 0.216);

                if (!fence) {
                    return;
                }

                box(metal, iron, 0, y + 0.391, 0, 0.077, 0.788, 0.086);

                for (const t of [0.098, 0.671]) {
                    box(metal, iron, j * 0.5, y + t, 0, j + 0.021, 0.04, 0.046);
                }

                builder.level(152);

                for (let loopOffset = 1; loopOffset <= 5; loopOffset++) {
                    box(metal, iron, (j * loopOffset) / 6, y + 0.394, 0, 0.023, 0.536, 0.035);
                }

                for (const s of [-1, 1]) {
                    rod(
                        metal,
                        iron,
                        [j * 0.5 + s * j * 0.312, y + 0.379, 0.024],
                        [j * 0.5, y + 0.669, 0.024],
                        0.026,
                    );

                    rod(
                        metal,
                        iron,
                        [j * 0.5 + s * j * 0.312, y + 0.379, 0.024],
                        [j * 0.5, y + 0.098, 0.024],
                        0.026,
                    );
                }

                builder.level();
            });
        }
    };

    for (let i = 1; i < greenTowerLawns.length; i++) {
        line(...greenTowerLawns[i - 1], ...greenTowerLawns[i], 0.557, true);
    }

    line(-35.626, -25.274, -35.266, 2.21);
    line(28.068, -15.705, 34.9, -13.379);
    line(-35.263, 2.204, -10.03, 2.204);
    line(-3.507, 2.209, 9.786, 2.209);
    line(9.81, 2.201, 9.81, 20.828);
    line(9.81, 20.828, 34.906, 20.828, 0.589);
    line(34.894, -13.382, 34.903, 20.828, 0.573);

    const stairs = (x, z, a, w, h, n = 4) => {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            const depth = 0.338 * n;

            for (let j = 0; j < n; j++) {
                const d = depth * (1 - j / n),
                    y = ((j + 1) * h) / n;

                box(granite, 0x8c_7c_75, 0, y * 0.5 - 0.104, d * 0.5, w, y + 0.202, d);
                box(granite, 0xb3_ad_a4, 0, y - 0.027, d, w + 0.036, 0.055, 0.098);
            }

            for (const s of [-1, 1]) {
                const v = w * 0.5 * s;
                box(metal, STEEL, v, 0.463 + h, -0.914, 0.051, 0.907, 0.054);
                box(metal, STEEL, v, 0.463 + h, 0.021, 0.051, 0.934, 0.054);
                box(metal, STEEL, v, 0.464, depth - 0.041, 0.051, 0.972, 0.054);

                for (const y of [0.491, 0.922]) {
                    box(metal, STEEL, v, h + y, -0.469, 0.054, 0.054, 0.971);
                    rod(metal, STEEL, [v, h + y, 0], [v, y, depth], 0.055);
                }
            }
        });
    };

    stairs(-6.775, 3.664, 0, 6.682, 0.538);
    stairs(34.901, 13.403, -PI * 0.5, 4.264, 0.579);
    stairs(34.898, -6.499, -PI * 0.5, 4.256, 0.577);
    stairs(-18.86, 2.192, 0, 2.331, 0.563);
    stairs(9.799, 5.772, PI * 0.5, 4.213, 0.561);
    stairs(1.368, 2.194, 0, 4.794, 0.568);
    stairs(-35.574, -17.213, PI * 0.5, 5.079, 0.556);

    for (const s of [-1, 1]) {
        const x = GREEN_TOWER_MIDDLE + GREEN_TOWER_AXIS_OFFSET * s;
        box(granite, 0x9d_8b_7b, x, 0.405, greenTowerFront - 4.771, 8.981, 0.356, 0.493);
        box(granite, 0xc0_ad_9c, x, 0.493, greenTowerFront - 4.974, 9.122, 0.086, 0.422);
    }

    buildStreetPoles(builder, greenTowerBollards, 1.403, true);
    builder.level(161);
    const yellow = 0xf5_af_26;

    for (const [x, z, u, v, n] of greenTowerRailings) {
        const span = Math.hypot(u - x, v - z) / n;

        const base = builder.ground(x, z),
            grade = (builder.ground(u, v) - base) / n;

        builder.pose(x, base, z, Math.atan2(v - z, u - x), () => {
            box(metal, yellow, span * n * 0.5, 0.146 + grade * n * 0.5, 0, span * n, 0.054, 0.052);

            for (let j = 0; j <= n; j++) {
                const a = j * span,
                    y = 0.17 + j * grade;

                box(metal, yellow, a, y + 0.211, 0, 0.066, 0.788, 0.063);

                if (j === n) {
                    continue;
                }

                const point = (k, r) => [
                    a + span * (0.5 + r * 0.5 * Math.cos(k * PI)),
                    y + r * 0.917 * Math.sin(k * PI),
                    0,
                ];

                for (let i = 0; i < 10; i++) {
                    rod(metal, yellow, point(i * 0.1, 1), point((i + 1) * 0.1, 1), 0.052);
                }

                for (let i = 0; i < 5; i++) {
                    rod(metal, yellow, point(i * 0.2, 0.531), point((i + 1) * 0.2, 0.531), 0.044);

                    if (i) {
                        rod(metal, yellow, point(i * 0.2, 0.527), point(i * 0.2, 0.985), 0.043);
                    }
                }
            }
        });
    }

    builder.level();
};

export const buildLermontova10K3 = builder => {
    const d = greenTowerBack - greenTowerFront,
        z = (greenTowerFront + greenTowerBack) * 0.5;

    const x = (GREEN_TOWER_BEND + GREEN_TOWER_OUTER_WALL) * 0.5;

    builder.box(
        builder.matte,
        0x93_8c_84,
        GREEN_TOWER_MIDDLE,
        GREEN_TOWER_ROOF_HEIGHT * 0.5,
        z,
        GREEN_TOWER_SPAN * 2 - 0.147,
        GREEN_TOWER_ROOF_HEIGHT - 0.084,
        d - 0.136,
    );

    builder.box(
        builder.granite,
        0x5e_59_58,
        GREEN_TOWER_MIDDLE,
        0.026,
        z,
        GREEN_TOWER_SPAN * 2 - 0.021,
        1.386,
        d - 0.021,
    );

    buildRoofLedge(
        builder,
        GREEN_TOWER_LEFT,
        GREEN_TOWER_RIGHT,
        greenTowerFront,
        greenTowerBack,
        GREEN_TOWER_ROOF_HEIGHT - 0.134,
        GREEN_TOWER_CROWN_HEIGHT - GREEN_TOWER_ROOF_HEIGHT + 0.138,
        sea,
    );

    buildRoofLedge(
        builder,
        -25.986,
        7.218,
        greenTowerBack - 0.416,
        greenTowerWindowZ + 0.989,
        GREEN_TOWER_ROOF_HEIGHT - 0.039,
        1.096,
        WHITE,
    );

    for (const t of [GREEN_TOWER_TALL_AXIS, GREEN_TOWER_LOW_AXIS]) {
        buildRoofLedge(
            builder,
            t - 3.677,
            t + 3.677,
            greenTowerFront + 1.012,
            greenTowerBack - 2.117,
            GREEN_TOWER_CROWN_HEIGHT,
            1.969,
            STEEL,
            false,
        );

        builder.box(
            builder.metal,
            slate,
            t,
            GREEN_TOWER_CROWN_HEIGHT + 2.139,
            greenTowerFront + 3.263,
            2.676,
            0.391,
            2.653,
        );
    }

    const core = (l, r, b, f) => {
        const coreX = (l + r) * 0.5,
            coreZ = (b + f) * 0.5;

        builder.box(
            builder.matte,
            0x93_78_6a,
            coreX,
            GREEN_TOWER_WING_HEIGHT * 0.5,
            coreZ,
            r - l - 0.075,
            GREEN_TOWER_WING_HEIGHT - 0.088,
            f - b - 0.083,
        );

        builder.box(builder.granite, ASH, coreX, 0.031, coreZ, r - l - 0.018, 1.398, f - b - 0.025);
    };

    core(17.88, GREEN_TOWER_OUTER_WALL, GREEN_TOWER_START, GREEN_TOWER_END);
    core(GREEN_TOWER_BEND, 18.137, -12.59, 15.148);
    core(15.388, 18.158, 14.921, GREEN_TOWER_END);

    builder.box(
        builder.matte,
        0x8a_6c_58,
        GREEN_TOWER_RIGHT + 0.717,
        GREEN_TOWER_WING_HEIGHT * 0.5,
        -7.849,
        1.594,
        GREEN_TOWER_WING_HEIGHT - 0.081,
        9.546,
    );

    buildRoofLedge(
        builder,
        GREEN_TOWER_BEND,
        GREEN_TOWER_OUTER_WALL,
        GREEN_TOWER_START,
        GREEN_TOWER_END,
        GREEN_TOWER_WING_HEIGHT - 0.09,
        GREEN_TOWER_PEDIMENT_HEIGHT - GREEN_TOWER_WING_HEIGHT + 0.083,
        ochre,
    );

    buildRoofLedge(
        builder,
        GREEN_TOWER_BEND + 1.74,
        GREEN_TOWER_OUTER_WALL - 3.976,
        2.441,
        9.298,
        GREEN_TOWER_PEDIMENT_HEIGHT,
        1.872,
        brown,
        false,
    );

    for (const s of [-1, 1]) {
        builder.pose(GREEN_TOWER_MIDDLE + s * GREEN_TOWER_SPAN, 0, z, -s * PI * 0.5, () => {
            buildZigzagFacade(
                builder,
                0,
                d,
                0.012,
                landing,
                GREEN_TOWER_FLOOR_HEIGHT,
                top + 1,
                sea,
                0x76_a1_a0,
                mint,
                0.743,
            );

            if (s > 0) {
                return;
            }

            doorway(builder, 1.993, 0.09, 1.667, WHITE, 2);
            canopy(builder, 1.414, 0, 5.139, 3.486, 0x27_75_67, 1.019);
            shop(builder, -0.464, 0.071, 2.082, 1, 0x90_a0_a1);
        });
    }

    builder.pose(GREEN_TOWER_MIDDLE, 0, greenTowerFront, PI, () => avenue(builder));
    salon(builder);
    builder.pose(GREEN_TOWER_BEND, 0, 0, PI * 0.5, () => amberCourt(builder));
    builder.pose(GREEN_TOWER_OUTER_WALL, 0, 0, -PI * 0.5, () => amberLane(builder));
    builder.pose(0, 0, GREEN_TOWER_START, PI, () => avenueReturn(builder));

    buildZigzagFacade(
        builder,
        x,
        GREEN_TOWER_OUTER_WALL - GREEN_TOWER_BEND,
        GREEN_TOWER_END + 0.016,
        landing,
        GREEN_TOWER_FLOOR_HEIGHT,
        short + 1,
        brown,
        ochre,
        lemon,
        0.324,
    );

    forecourt(builder);
};
