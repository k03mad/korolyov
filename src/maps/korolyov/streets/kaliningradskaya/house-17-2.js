import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {
    panels,
    oriel,
    blindEnd,
    skirting,
    edgePose,
    OCHRE,
    LEMON,
    MINT,
    IRON,
    PLINTH,
} from '../../buildings/facades/precast.js';
import {
    buildStairTower,
    buildStairwellLobby,
    buildSecurityDoor,
} from '../../buildings/facades/stairwell-entrances.js';

import {
    getHouse17FloorLevel,
    HOUSE17_BASE_HEIGHT,
    HOUSE17_FLOOR_HEIGHT as h,
    HOUSE17_EAVES,
    HOUSE17_LANDING_HALF_WIDTH,
    HOUSE17_ORIEL_SHOULDER,
    block17TwoShortWingStairs,
    block17TwoLongWingStairs,
    block17TwoWindowAxes,
    BLOCK17_TWO_WEST,
    BLOCK17_TWO_SOUTH,
    BLOCK17_TWO_BACK,
    BLOCK17_TWO_SIDE,
    BLOCK17_TWO_END,
    BLOCK17_TWO_END_CAP,
    BLOCK17_TWO_CORNER,
    block17TwoRearCorners,
    BLOCK17_TWO_DEPTH,
    BLOCK17_TWO_EXTENDED_DEPTH,
} from './house-17-2-plan.js';
import {
    buildGlazedBalconyStack,
    buildPairedGlazedBalconies,
    TERRACOTTA_RED,
    TERRACOTTA_BRICK,
} from './house-17-balconies.js';
import {buildHouse17Annexes} from './house-17-entrances.js';

const {PI} = Math;
const height = HOUSE17_EAVES + 3.374;
const face = (p, l, r, n, w, seed, options) => panels(p, (l + r) * 0.5, r - l, n, w, seed, options);

export const buildHouse17StairHead = (builder, x, d, col = LEMON) => {
    const {box, metal, matte} = builder;

    const w = 12.621,
        z = 0.689;

    const top = HOUSE17_EAVES + 5.291;
    const stock = top - height + 0.621;
    box(matte, col, x, top - stock * 0.5, z - 2.837, w, stock, 5.691);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.459);
        box(matte, col, u, HOUSE17_EAVES + 1.6, z * 0.5, 0.922, 3.966, z + 0.141);
        box(matte, 0x76_5d_49, u, HOUSE17_EAVES + 2.617, z + 0.089, 0.086, 5.192, 0.048);
    }

    box(matte, 0x79_3f_2c, x, top - 0.209, z - 2.819, w + 0.075, 0.337, 5.789);
    box(metal, 0x58_54_4b, x, top, z - 2.824, w + 0.186, 0.129, 5.917);
    builder.level(468);

    for (const s of [-1, 1]) {
        box(matte, 0x6d_52_44, x + 4.745 * s, top - 0.933, z + 0.038, 0.096, 1.293, 0.045);
        box(metal, IRON, x + 3.831 * s, top - 0.775, z - 5.708, 2.117, 0.594, 0.087);
        box(metal, 0x79_73_74, x + 4.015 * s, top + 0.094, z - 4.556, 0.138, 0.251, 0.149);
        box(metal, 0x79_6f_67, x + 4.015 * s, top + 0.759, z - 4.556, 0.045, 1.381, 0.045);
    }

    builder.level();

    box(
        matte,
        0xc7_99_53,
        x,
        top - 1.064,
        (d - 2) * 0.5,
        HOUSE17_LANDING_HALF_WIDTH * 2 - 0.033,
        2.031,
        d + 1.975,
    );
};

export const buildHouse17FlatRoof = (builder, l, b, r, f, n, top = height) => {
    const {box, matte, metal} = builder;
    const w = r - l;
    const d = f - b;
    const z = (f + b) * 0.5;
    const x = (l + r) * 0.5;
    box(matte, 0x6d_67_5f, x, top - 0.41, z, w - 0.003, 0.489, d - 0.003);
    box(metal, 0x65_5b_52, x, top - 0.15, z, w - 0.121, 0.091, d - 0.124);

    for (let i = 0; i < n; i++) {
        const u = l + (w * (i + 0.517)) / n;
        const v = z + (i % 2 ? 0.211 : -0.176) * d;
        box(matte, 0x8e_84_77, u, top + 0.267, v, 1.254, 0.848, 0.873);
        box(metal, 0x42_3e_3d, u, top + 0.715, v, 1.388, 0.115, 1.047);
        builder.level(352);

        for (const s of [-1, 1]) {
            box(metal, 0x52_48_41, u, top + 0.43, v + s * 0.434, 0.699, 0.241, 0.041);
        }

        builder.level();
    }
};

const westCourt = builder => {
    const {box, matte} = builder;

    builder.pose(0, 0, BLOCK17_TWO_WEST, 0, () => {
        const [a, b, c, d] = block17TwoWindowAxes;
        face(builder, BLOCK17_TWO_SOUTH, -19.149, 1, 2.591, 0.113, {barred: true});
        face(builder, -19.149, a - HOUSE17_ORIEL_SHOULDER, 1, 1.413, 0.886);

        for (let i = 0; i < 4; i++) {
            oriel(builder, block17TwoWindowAxes[i], 0.308 + i * 0.143, {barred: i !== 3});
        }

        for (const [i, x] of block17TwoLongWingStairs.entries()) {
            const l = block17TwoWindowAxes[i * 2] + HOUSE17_ORIEL_SHOULDER,
                r = block17TwoWindowAxes[i * 2 + 1] - HOUSE17_ORIEL_SHOULDER;

            face(builder, l, x - HOUSE17_LANDING_HALF_WIDTH, 1, 1.413, 0.166 + i * 0.417, {
                hide: true,
            });

            face(builder, x + HOUSE17_LANDING_HALF_WIDTH, r, 1, 1.397, 0.641 + i * 0.231, {
                barred: true,
            });

            buildStairwellLobby(
                builder,
                (l + x - HOUSE17_LANDING_HALF_WIDTH) * 0.5,
                0,
                x - HOUSE17_LANDING_HALF_WIDTH - l,
                i + 3,
            );

            buildHouse17StairHead(builder, x, BLOCK17_TWO_DEPTH);
            buildStairTower(builder, x, BLOCK17_TWO_DEPTH, {stone: i ? 0xff_dd_a7 : 0xd9_c7_bc});

            buildCondenser(
                builder,
                x + 4.388,
                getHouse17FloorLevel(i ? 7 : 4) + 0.424,
                0.019,
                i ? -1 : 1,
            );

            buildCondenser(builder, x - 4.491, getHouse17FloorLevel(i ? 12 : 9) + 0.271, 0.017, -1);
        }

        face(builder, b + HOUSE17_ORIEL_SHOULDER, c - HOUSE17_ORIEL_SHOULDER, 2, 2.602, 0.783, {
            barred: true,
        });

        face(builder, d + HOUSE17_ORIEL_SHOULDER, BLOCK17_TWO_END, 1, 0, 0.382);

        for (const [x, n] of [
            [-21.571, 5],
            [-18.912, 8],
            [-17.399, 2],
            [5.782, 3],
            [7.525, 5],
            [13.112, 14],
            [12.041, 9],
        ]) {
            buildCondenser(
                builder,
                x,
                getHouse17FloorLevel(n) + 0.484,
                0.012,
                n % 2 ? 1 : -1,
                0.793,
            );
        }

        // outlets from the basement run below the outer two windows
        for (const x of [-23.146, 8.71, 10.48, 36.909]) {
            box(matte, 0x56_4f_45, x, 0.566, 0.033, 0.571, 0.29, 0.097);
            box(matte, 0x9d_8b_73, x, 0.566, 0.083, 0.061, 0.274, 0.026);
        }
    });
};

const faceGround = (builder, x, w, z = 0) => {
    skirting(builder, x, w, z, PLINTH);

    buildElevation(builder, {
        x,
        z,
        w,
        base: HOUSE17_BASE_HEIGHT,
        h,
        n: 2,
        width: 2.488,
        height: 1.481,
        tile: wallFinish.weathered,
        kind: wallStyle.precast,
        color: LEMON,
        seed: 0.457,
    });

    builder.pose(0, 0, z, 0, () => {
        for (const s of [-1, 1]) {
            buildWindowGuard(builder, x + s * w * 0.25, 1.713, 2.473, 1.5, 3);
        }
    });
};

const southCourt = builder => {
    builder.pose(BLOCK17_TWO_SOUTH, 0, 0, -PI * 0.5, () => {
        const [a, b] = block17TwoShortWingStairs,
            w = 4.476;

        const l = -BLOCK17_TWO_END_CAP,
            r = l + w;

        const common = {from: 1, open: [3, 4, 8], reach: 1.027, wrap: -1};
        buildGlazedBalconyStack(builder, l + 1.074, 2.148, 0.238, common);

        buildGlazedBalconyStack(builder, r - 1.164, 2.328, 0.491, {
            from: 1,
            reach: 0.763,
            round: false,
        });

        builder.box(builder.matte, 0x9a_c4_b2, l + 1.074, 1.529, 0.243, 2.163, 4.582, 0.496);
        buildSecurityDoor(builder, l + 1.093, 0.509, 0.767, 0x2f_29_27, 0.966, 1.936);

        buildElevation(builder, {
            x: r - 1.165,
            z: 0.724,
            w: 2.33,
            base: HOUSE17_BASE_HEIGHT,
            h,
            width: 1.923,
            height: 1.743,
            tile: wallFinish.terracotta,
            color: 0xee_a6_81,
            kind: wallStyle.precast,
            seed: 0.491,
        });

        builder.pose(0, 0, 0.724, 0, () =>
            buildWindowGuard(builder, r - 1.162, HOUSE17_BASE_HEIGHT + 0.693, 1.901, 1.738, 3),
        );

        skirting(builder, r - 1.166, 2.334, 0.727, 0xd1_8c_73);
        const middle = (a + b) * 0.5;

        for (const [i, x] of block17TwoShortWingStairs.entries()) {
            const start = i ? middle + 4.481 : r;

            face(builder, start, x - HOUSE17_LANDING_HALF_WIDTH, 1, 1.427, 0.184 + i * 0.647, {
                hide: true,
            });

            buildStairwellLobby(
                builder,
                (start + x - HOUSE17_LANDING_HALF_WIDTH) * 0.5,
                0,
                x - HOUSE17_LANDING_HALF_WIDTH - start,
                1 + i,
            );

            buildStairTower(builder, x, BLOCK17_TWO_EXTENDED_DEPTH);
            buildHouse17StairHead(builder, x, BLOCK17_TWO_EXTENDED_DEPTH);

            buildCondenser(
                builder,
                x - 4.584,
                getHouse17FloorLevel(i ? 6 : 11) + 0.461,
                0.023,
                i ? -1 : 1,
            );
        }

        face(builder, a + HOUSE17_LANDING_HALF_WIDTH, middle - 4.481, 1, 1.436, 0.283, {
            barred: true,
        });

        buildPairedGlazedBalconies(builder, middle, 8.962, 0.344, {
            reach: 1.166,
            round: false,
            from: 1,
        });

        face(
            builder,
            b + HOUSE17_LANDING_HALF_WIDTH,
            b + HOUSE17_LANDING_HALF_WIDTH + 3.116,
            1,
            1.551,
            0.174,
            {hide: true},
        );

        buildSecurityDoor(
            builder,
            b + HOUSE17_LANDING_HALF_WIDTH + 1.549,
            0.017,
            0.127,
            0x4f_32_2d,
            1.24,
            2.148,
            true,
        );

        builder.box(
            builder.matte,
            0xe5_b6_80,
            b + HOUSE17_LANDING_HALF_WIDTH + 1.557,
            1.513,
            -0.163,
            3.126,
            4.849,
            0.352,
        );

        builder.box(
            builder.metal,
            0x85_2d_2c,
            b + HOUSE17_LANDING_HALF_WIDTH + 1.557,
            3.372,
            0.732,
            3.151,
            0.319,
            1.633,
        );

        const x = b + HOUSE17_LANDING_HALF_WIDTH + 3.116;
        buildGlazedBalconyStack(builder, x + 1.311, 2.622, 0.772, {reach: 1.016, open: [8, 14]});
        face(builder, x + 2.622, -BLOCK17_TWO_WEST, 1, 2.568, 0.497, {barred: true});
        faceGround(builder, middle, 8.962);
    });
};

const rear = builder => {
    const {box, matte} = builder;

    for (const i of [0, 1, 3, 5]) {
        edgePose(builder, block17TwoRearCorners[i + 1], block17TwoRearCorners[i], w => {
            panels(builder, 0, w, 1, i < 2 ? 0 : 1.544, 0.733 + i * 0.142, {
                color: i < 2 ? OCHRE : 0xf5_ed_dc,
                barred: i === 3,
            });
        });
    }

    builder.pose(0, 0, BLOCK17_TWO_BACK, PI, () => {
        const width = BLOCK17_TWO_END - 33.847;

        buildGlazedBalconyStack(builder, -BLOCK17_TWO_END + width * 0.5, width, 0.354, {
            reach: 1.017,
            round: false,
            tint: 0xd6_90_70,
            from: 1,
        });

        box(
            matte,
            0xee_e7_d9,
            -BLOCK17_TWO_END + width * 0.5,
            1.484,
            -0.097,
            width + 0.048,
            4.788,
            0.197,
        );

        let u = -17.904;

        for (let j = 0; j < 2; j++) {
            const v = u + 25.958;
            face(builder, u, u + 3.127, 1, 1.563, 0.31 + j * 0.298, {barred: true});

            buildPairedGlazedBalconies(builder, u + 7.136, 8.018, 0.753 + j * 0.18, {
                round: true,
                reach: 1.161,
                tint: j ? TERRACOTTA_RED : TERRACOTTA_BRICK,
            });

            face(builder, u + 11.145, u + 18.041, 2, 1.629, 0.193 + j * 0.132, {barred: true});

            buildGlazedBalconyStack(builder, u + 20.197, 4.312, 0.372 + j * 0.379, {
                open: [12 - j, 15 - j],
                reach: 1.276,
                round: false,
            });

            face(builder, u + 22.353, v, 1, 1.532, 0.443 + j * 0.411, {barred: true});

            for (const [x, i] of [
                [1.314, 8],
                [12.722, 2],
                [16.271, 11],
                [24.211, 3],
            ]) {
                buildCondenser(builder, u + x, getHouse17FloorLevel(i + j * 3) + 0.511, 0.045);
            }

            u = v;
        }
    });

    edgePose(builder, block17TwoRearCorners[5], block17TwoRearCorners[4], w => {
        const span = w * 0.5;
        const shared = {color: 0xf6_e2_bb, barred: true};
        face(builder, -span, -2.681, 1, 1.499, 0.652, shared);
        oriel(builder, 0, 0.163, {color: OCHRE, barred: true});
        face(builder, 2.681, span, 1, 1.499, 0.537, shared);
    });

    builder.pose(BLOCK17_TWO_SIDE, 0, 0, PI * 0.5, () => {
        const span = (BLOCK17_TWO_END_CAP - BLOCK17_TWO_CORNER) / 3;

        for (let i = 0; i < 3; i++) {
            const u = BLOCK17_TWO_CORNER + span * i;
            const color = i === 1 ? LEMON : OCHRE;
            const stock = {color, barred: true};
            face(builder, u, u + 3.615, 1, 1.433, 0.198 + i * 0.257, stock);

            buildPairedGlazedBalconies(builder, u + 7.741, 8.252, 0.217 + i * 0.273, {
                round: i !== 1,
                reach: 1.085,
                tint: i === 0 ? TERRACOTTA_BRICK : TERRACOTTA_RED,
                wall: color,
                from: 1,
            });

            faceGround(builder, u + 7.741, 8.252);
            face(builder, u + 11.867, u + span, 2, 1.463, 0.812 + i * 0.224, stock);

            for (const [x, j] of [
                [1.556, 3],
                [13.402, 7],
                [16.785, 8],
                [16.897, 12],
            ]) {
                buildCondenser(
                    builder,
                    u + x,
                    getHouse17FloorLevel(j + i) + 0.418,
                    0.013,
                    j === 7 ? 1 : -1,
                );
            }
        }
    });

    builder.pose((BLOCK17_TWO_SIDE + BLOCK17_TWO_SOUTH) * 0.5, 0, BLOCK17_TWO_END_CAP, 0, () =>
        blindEnd(builder, BLOCK17_TWO_SOUTH - BLOCK17_TWO_SIDE, OCHRE, MINT, true),
    );

    builder.pose(BLOCK17_TWO_END, 0, (BLOCK17_TWO_WEST + BLOCK17_TWO_BACK) * 0.5, -PI * 0.5, () =>
        blindEnd(builder, BLOCK17_TWO_WEST - BLOCK17_TWO_BACK, LEMON, PLINTH, false, true),
    );
};

export const buildKaliningradskaya17Block2 = builder => {
    westCourt(builder);
    southCourt(builder);
    rear(builder);

    buildHouse17FlatRoof(
        builder,
        BLOCK17_TWO_SIDE,
        BLOCK17_TWO_CORNER,
        BLOCK17_TWO_SOUTH,
        BLOCK17_TWO_END_CAP,
        7,
    );

    buildHouse17FlatRoof(builder, -34.012, BLOCK17_TWO_BACK, BLOCK17_TWO_END, BLOCK17_TWO_WEST, 10);
    builder.box(builder.matte, 0x74_6e_63, 26.091, height - 0.211, -28.973, 12.974, 0.214, 3.341);
    buildHouse17Annexes(builder);
};
