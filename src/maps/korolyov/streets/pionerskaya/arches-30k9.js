import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {
    buildTowerWindows,
    buildTowerPier,
    buildTowerCurtainWall,
    buildRoofLedge,
} from '../../../../city/architecture/tower-cladding.js';

import {
    ARCHES_TOWER_WEST,
    ARCHES_TOWER_NORTH,
    ARCHES_TOWER_SOUTH,
    ARCHES_TOWER_EAST,
    ARCHES_YARD_WEST,
    ARCHES_YARD_NORTH,
    archesFrontBays,
    ARCHES_DECK_HEIGHT,
    ARCHES_FLOOR_HEIGHT,
    ARCHES_FLOOR_COUNT,
    ARCHES_PARAPET_HEIGHT,
    ARCHES_ROOF_HEIGHT,
} from './arches-30k9-plan.js';
import {buildPionerskaya30K9Shops} from './arches-30k9-shops.js';

const {PI} = Math,
    h = ARCHES_FLOOR_HEIGHT,
    roof = ARCHES_PARAPET_HEIGHT;

const gold = 0xc9_97_65;
const pale = 0xd6_ac_7d;
const coffee = 0x6f_48_44;
const joint = 0x39_3e_47;
const lime = 0xd1_cd_c3;
const grey = 0x92_89_81;
const window = 0xb2_b5_b4;

const tones = [
    [10, gold],
    [14, coffee],
    [15, pale],
];

const windows = [
    [10, window],
    [14, 0x93_90_90],
    [15, 0xca_c8_c0],
];

// the elliptical roof ribs are hollow through the middle and sit above the axis of each glazed bay
const vault = (builder, x, z, r = 6.152, height = 3.321) => {
    const n = 20;
    const d = 1.328;

    const row = (v, rise, radius) =>
        Array.from({length: n + 1}, (_, i) => {
            const t = PI * (1 - i / n);
            return [radius * Math.cos(t), height * rise * Math.sin(t), v];
        });

    builder.pose(x, ARCHES_ROOF_HEIGHT - 0.026, z, 0, () => {
        const outside = row(0.093, 1, r);
        const inside = row(0.106, 0.668, r - 0.794);
        const cap = row(0.087, 1.027, r + 0.071);
        const rear = row(-d, 1.027, r + 0.071);
        const inner = row(-d, 0.66, r - 0.794);
        builder.skin(builder.matte, lime, [inside, outside]);
        builder.skin(builder.matte, 0x8e_82_79, [inner, inside]);
        builder.skin(builder.matte, lime, [rear, inner]);
        builder.skin(builder.metal, 0xd7_d3_c7, [cap, rear]);
        builder.box(builder.matte, grey, 0, 0.961, -0.146, 0.529, 2.411, 1.265);

        for (const s of [-1, 1]) {
            builder.box(
                builder.matte,
                grey,
                s * (r - 0.417),
                0.246,
                -d * 0.5,
                1.047,
                0.511,
                d + 0.166,
            );
        }
    });
};

// the repeated projecting windows have a metal sill return between storeys
const curvedWindows = (builder, x, r, reach, seed, base = ARCHES_DECK_HEIGHT) => {
    const line = Array.from({length: 5}, (_, i) => [
        x + r * (i * 0.5 - 1),
        0.093 + reach * (1 - (i * 0.5 - 1) ** 2),
    ]);

    let level = 0;

    for (const [end, tint] of [
        [10, gold],
        [14, gold],
        [15, pale],
    ]) {
        const y = base + h * level;

        buildGlassRibbon(builder, line, y, base + h * end, {
            n: 4,
            rows: end - level,
            recess: 0.689,
            home: true,
            seed: seed + level * 0.178,
            tint,
        });

        level = end;
    }

    const cap = base + h * ARCHES_FLOOR_COUNT;
    buildGlassRoof(builder, line, cap + 0.077, 0.157, grey, lime);
    builder.level(332);

    for (const [u, z] of line) {
        builder.box(builder.metal, window, u, (base + cap) * 0.5, z, 0.051, cap - base, 0.063);
    }

    builder.level();
};

const landing = (builder, x, w, seed) => {
    const l = x - w * 0.5,
        r = x + w * 0.5;

    const y = ARCHES_DECK_HEIGHT + h * 10;

    // graphite recess behind the two small open balconies
    buildTowerWindows(
        builder,
        x,
        0.034,
        w,
        ARCHES_DECK_HEIGHT,
        h,
        ARCHES_FLOOR_COUNT,
        joint,
        1.411,
        1.993,
        2,
        seed,
    );

    builder.box(
        builder.matte,
        coffee,
        x,
        (ARCHES_DECK_HEIGHT + roof) * 0.5,
        0.143,
        0.499,
        roof - ARCHES_DECK_HEIGHT,
        0.713,
    );

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            gold,
            x + s * (w * 0.5 - 0.133),
            (ARCHES_DECK_HEIGHT + roof) * 0.5,
            0.119,
            0.324,
            roof - ARCHES_DECK_HEIGHT,
            0.781,
        );
    }

    for (let i = 0; i < ARCHES_FLOOR_COUNT; i++) {
        const a = ARCHES_DECK_HEIGHT + h * i;
        builder.level(i > 8 ? 347 : 484);
        builder.box(builder.matte, i < 10 ? gold : coffee, x, a + 0.282, 0.251, w, 0.629, 0.564);
        builder.box(builder.metal, 0x9d_8b_7b, x, a + 0.611, 0.497, w, 0.067, 0.117);
        builder.box(builder.metal, joint, x, a + 1.114, 0.516, w, 0.063, 0.071);

        for (const u of [l + 0.58, r - 0.58, x - 0.815, x + 0.815]) {
            builder.box(builder.metal, joint, u, a + 0.861, 0.511, 0.04, 0.504, 0.043);
        }

        builder.level();
    }

    builder.box(builder.matte, coffee, x, y + 2 * h, 0.274, 0.434, 4 * h, 0.627);
};

// bays repeat on the north and west wings, with a continuous chocolate belt near the skyline
const face = (builder, l, r, centres, seed, arches = true) => {
    const a = 2.911,
        b = 5.978;

    for (let i = 0; i < centres.length; i++) {
        const x = centres[i];
        const key = seed + 0.168 * i;

        const ll = i ? (x + centres[i - 1]) * 0.5 : l,
            rr = i === centres.length - 1 ? r : (x + centres[i + 1]) * 0.5;

        buildTowerCurtainWall(
            builder,
            x,
            0.443,
            a * 2,
            0.443,
            ARCHES_DECK_HEIGHT,
            h,
            ARCHES_FLOOR_COUNT,
            {n: 6, cut: 0.579, tones: windows, seed: key, rail: 0x73_67_66},
        );

        for (const s of [-1, 1]) {
            const outer = s < 0 ? x - ll : rr - x;
            const end = Math.min(b, outer - 0.233);
            const u = x + s * (a + end) * 0.5;
            const span = end - a;

            if (span > 0.252) {
                buildTowerPier(
                    builder,
                    u,
                    0,
                    span,
                    ARCHES_DECK_HEIGHT,
                    h,
                    ARCHES_FLOOR_COUNT,
                    [
                        [14, gold],
                        [15, pale],
                    ],
                    0,
                    1,
                    key,
                );

                curvedWindows(builder, u, span * 0.474, 0.797, key + s * 0.17);
            }

            const w = outer - end;

            buildTowerPier(
                builder,
                x + s * (end + w * 0.5),
                0,
                w,
                ARCHES_DECK_HEIGHT,
                h,
                ARCHES_FLOOR_COUNT,
                tones,
                w > 2.381 ? 1.778 : 0,
                1,
                key + s * 0.841,
            );

            if (w > 3.417) {
                const edge = x + s * (outer - 0.579);

                for (let j = 1 + ((i + (s > 0 ? 1 : 0)) % 3); j < ARCHES_FLOOR_COUNT - 1; j += 4) {
                    buildCondenser(
                        builder,
                        edge,
                        ARCHES_DECK_HEIGHT + j * h - 0.104,
                        0.026,
                        s,
                        0.763,
                    );
                }
            }

            builder.level(281);

            for (let j = i % 3; j < ARCHES_FLOOR_COUNT; j += 4) {
                const v = x + s * (a - 0.327);

                builder.box(
                    builder.matte,
                    j < 10 ? 0x99_62_4e : coffee,
                    v,
                    ARCHES_DECK_HEIGHT + (j + 0.386) * h,
                    0.498,
                    0.591,
                    1.488,
                    0.182,
                );

                builder.box(
                    builder.metal,
                    0x66_46_42,
                    v,
                    ARCHES_DECK_HEIGHT + (j + 0.623) * h,
                    0.527,
                    0.649,
                    0.047,
                    0.294,
                );
            }

            builder.level();
        }

        if (arches) {
            vault(builder, x, -0.388);
        }
    }

    builder.box(
        builder.metal,
        0xc2_b3_9f,
        (l + r) * 0.5,
        ARCHES_DECK_HEIGHT + h * 14,
        0.058,
        r - l,
        0.123,
        0.192,
    );

    builder.box(builder.matte, 0xcd_bb_af, (l + r) * 0.5, roof + 0.387, 0.011, r - l, 0.825, 0.312);

    builder.box(
        builder.metal,
        lime,
        (l + r) * 0.5,
        ARCHES_ROOF_HEIGHT - 0.272,
        0.078,
        r - l,
        0.541,
        0.657,
    );

    for (const u of centres) {
        builder.box(builder.metal, 0x69_70_74, u, roof + 0.937, 0.176, 4.217, 0.271, 0.131);
        builder.box(builder.metal, 0xae_a4_9b, u, roof + 0.881, 0.247, 4.911, 0.098, 0.063);
    }
};

const inside = (builder, l, r, centres, seed) => {
    for (let i = 0; i < centres.length; i++) {
        const x = centres[i];
        const key = seed + 0.319 * i;

        const a = i ? (centres[i - 1] + x) * 0.5 : l,
            b = i < centres.length - 1 ? (x + centres[i + 1]) * 0.5 : r;

        landing(builder, x, 3.911, key);

        for (const s of [-1, 1]) {
            const span = s < 0 ? x - a : b - x;
            const dx = span > 7.268 ? 5.034 : Math.min(4.558, span - 0.038);

            if (dx > 2.064) {
                buildTowerPier(
                    builder,
                    x + s * 3.518,
                    0,
                    3.143,
                    ARCHES_DECK_HEIGHT,
                    h,
                    ARCHES_FLOOR_COUNT,
                    tones,
                    0,
                    1,
                );

                curvedWindows(builder, x + s * 3.489, 1.537, 0.661, key + 0.267 * s);
            }

            const w = span - dx;

            if (w < 0.266) {
                continue;
            }

            const u = x + s * (dx + w * 0.5);

            buildTowerPier(
                builder,
                u,
                0,
                w,
                ARCHES_DECK_HEIGHT,
                h,
                ARCHES_FLOOR_COUNT,
                tones,
                1.574,
                w > 4.812 ? 2 : 1,
                key + s * 0.222,
            );

            if (s > 0 && w > 4.336) {
                buildTowerCurtainWall(
                    builder,
                    u + 1.117,
                    0.636,
                    2.945,
                    0.649,
                    ARCHES_DECK_HEIGHT,
                    h,
                    ARCHES_FLOOR_COUNT,
                    {n: 3, cut: 0.543, tones: windows, seed: key},
                );
            }

            if (s < 0) {
                for (let k = 1 + (i % 2); k < ARCHES_FLOOR_COUNT; k += 4) {
                    buildCondenser(builder, u, ARCHES_DECK_HEIGHT + h * k - 0.036, 0.217, s, 0.81);
                }
            }
        }

        buildRainPipe(builder, x + 2.007, roof, 0.512, ARCHES_DECK_HEIGHT);
    }
};

const endFace = (builder, l, r, x, seed) => {
    const left = x - l,
        right = r - x;

    for (const s of [-1, 1]) {
        const d = s < 0 ? left : right;
        const w = d - 1.727;

        buildTowerPier(
            builder,
            x + s * (1.727 + w * 0.5),
            0,
            w,
            ARCHES_DECK_HEIGHT,
            h,
            ARCHES_FLOOR_COUNT,
            tones,
            w > 4.428 ? 1.627 : 0,
            2,
            seed + s * 0.132,
        );
    }

    curvedWindows(builder, x, 1.742, 0.682, seed + 0.038);

    buildTowerCurtainWall(
        builder,
        l + 1.547,
        0.781,
        3.064,
        0.79,
        ARCHES_DECK_HEIGHT,
        h,
        ARCHES_FLOOR_COUNT,
        {n: 3, tones: windows, seed},
    );

    for (const side of [-1, 1]) {
        builder.box(
            builder.metal,
            lime,
            (l + r) * 0.5,
            side < 0 ? roof + 0.172 : ARCHES_DECK_HEIGHT - 0.087,
            0.014,
            r - l,
            0.328,
            0.277,
        );
    }
};

export const buildPionerskaya30K9 = builder => {
    buildPionerskaya30K9Shops(builder);
    const w = ARCHES_TOWER_EAST - ARCHES_TOWER_WEST;

    const main = (ARCHES_TOWER_WEST + ARCHES_TOWER_EAST) * 0.5,
        wing = (ARCHES_TOWER_WEST + ARCHES_YARD_WEST) * 0.5;

    const roofTop = (a, b, c, d) => {
        builder.box(
            builder.matte,
            0x57_43_39,
            (a + c) * 0.5,
            (ARCHES_DECK_HEIGHT + roof) * 0.5 - 0.029,
            (b + d) * 0.5,
            c - a - 0.101,
            roof - ARCHES_DECK_HEIGHT - 0.048,
            d - b - 0.098,
        );

        buildRoofLedge(builder, a, c, b, d, roof - 0.135, ARCHES_ROOF_HEIGHT - roof + 0.138, grey);
    };

    roofTop(ARCHES_TOWER_WEST, ARCHES_TOWER_NORTH, ARCHES_TOWER_EAST, ARCHES_YARD_NORTH);
    roofTop(ARCHES_TOWER_WEST, ARCHES_YARD_NORTH - 0.182, ARCHES_YARD_WEST, ARCHES_TOWER_SOUTH);

    builder.pose(ARCHES_TOWER_WEST, 0, 0, PI * 0.5, () =>
        face(builder, ARCHES_TOWER_NORTH, ARCHES_TOWER_SOUTH, [-32.254, ...archesFrontBays], 0.341),
    );

    builder.pose(0, 0, ARCHES_TOWER_NORTH, PI, () =>
        face(
            builder,
            -ARCHES_TOWER_EAST,
            -ARCHES_TOWER_WEST,
            [-43.438, -21.698, -0.062, 21.601, 43.972],
            0.812,
        ),
    );

    builder.pose(0, 0, ARCHES_YARD_NORTH, 0, () =>
        inside(
            builder,
            ARCHES_YARD_WEST,
            ARCHES_TOWER_EAST,
            [-21.423, -0.297, 21.348, 44.183],
            0.666,
        ),
    );

    builder.pose(ARCHES_YARD_WEST, 0, 0, -PI * 0.5, () =>
        inside(builder, -ARCHES_TOWER_SOUTH, -ARCHES_YARD_NORTH, [-36.512, -14.461, 7.477], 0.245),
    );

    builder.pose(ARCHES_TOWER_EAST, 0, 0, -PI * 0.5, () =>
        endFace(builder, -ARCHES_YARD_NORTH, -ARCHES_TOWER_NORTH, 31.247, 0.922),
    );

    builder.pose(0, 0, ARCHES_TOWER_SOUTH, 0, () =>
        endFace(builder, ARCHES_TOWER_WEST, ARCHES_YARD_WEST, -43.523, 0.567),
    );

    for (let i = 0; i < 4; i++) {
        const x = main + w * (i * 0.238 - 0.338);

        buildRoofLedge(
            builder,
            x - 3.881,
            x + 3.881,
            ARCHES_TOWER_NORTH + 6.812,
            ARCHES_YARD_NORTH - 4.467,
            ARCHES_ROOF_HEIGHT + 0.05,
            1.86,
            grey,
            false,
        );

        if (i === 3) {
            continue;
        }

        const z = archesFrontBays[i];

        buildRoofLedge(
            builder,
            wing - 3.431,
            wing + 3.431,
            z - 2.926,
            z + 2.882,
            ARCHES_ROOF_HEIGHT + 0.071,
            2.017,
            grey,
            false,
        );
    }
};
