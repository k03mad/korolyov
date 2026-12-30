import {buildEntrance, buildPlinth} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';

import {
    megalitAxis,
    MEGALIT_FLOOR_HEIGHT,
    MEGALIT_TOWER_PITCH,
    MEGALIT_ROOF_HEIGHT,
    MEGALIT_TOWER_DEPTH,
    MEGALIT_TOWER_OFFSET,
    MEGALIT_PODIUM_HEIGHT,
    megalitEndTowers,
} from './megalit-plan.js';

const {PI} = Math;
const milk = 0xf2_f1_e9;
const silver = 0xd0_d5_d9;
const porcelain = 0xff_fb_f4;
const brass = 0xb9_9c_79;
const shadow = 0x5d_65_6d;
const grey = 0x9e_a5_ae;
const centre = 3.123;
const span = 9.514;
const cut = 3.476;

const row = (pts, y) => pts.map(([x, z]) => [x, y, z]);

// the wind screens have a sloping top rail. Thin bars carry the light through the crown
const screen = (builder, pts, y, rise, dir) => {
    const n = pts.length - 1;
    const bottom = row(pts, y);

    const crest = pts.map(([x, z], i) => [
        x,
        y + 0.27 + rise * (0.08 + 0.92 * (dir < 0 ? i / n : 1 - i / n)),
        z,
    ]);

    const inside = crest.map(([x, v, z]) => [x, v - 0.367, z]);
    const line = inside.map(([x, v, z]) => [x, v - 0.091, z + 0.067]);
    builder.skin(builder.matte, milk, [inside, crest]);
    builder.skin(builder.matte, silver, [inside, crest], true);
    builder.skin(builder.lamp, builder.light(0xff_e6_c6, 0.942), [line, inside]);
    const main = dir < 0 ? n : 0;
    builder.rod(builder.matte, porcelain, bottom[main], crest[main], 0.214, 0.196);
    builder.level(721);

    for (let i = 0; i < n; i++) {
        const [x, z] = pts[i],
            [u, v] = pts[i + 1],
            a = inside[i][1],
            b = inside[i + 1][1];

        const count = Math.ceil(Math.hypot(u - x, v - z) / 0.212);

        for (let j = 0; j < count; j++) {
            const d = j / count;
            const base = y - 0.03;
            const h = a + d * (b - a) - base;

            if (h > 0.115) {
                builder.box(
                    builder.metal,
                    0xd1_d5_d5,
                    x + (u - x) * d,
                    base + h * 0.5,
                    z + (v - z) * d,
                    0.063,
                    h,
                    0.083,
                );
            }
        }
    }

    builder.level();
};

const wing = (builder, dir, rows, seed, crown) => {
    const a = centre,
        b = span - cut;

    const arc = ellipse(b, -cut, cut, cut, PI * 0.5, 0, 9);
    const path = [[a, 0], ...arc, [span, -4.891]].map(([x, z]) => [dir * x, z]);

    if (dir < 0) {
        path.reverse();
    }

    const top = MEGALIT_PODIUM_HEIGHT + rows * MEGALIT_FLOOR_HEIGHT;

    buildGlassRibbon(builder, path, MEGALIT_PODIUM_HEIGHT, top, {
        loggia: true,
        recess: 0.53,
        rows,
        n: 12,
        unit: 3,
        tint: porcelain,
        seed,
    });

    const face = path.map(([x, z]) => [x, z + 0.018]);

    builder.skin(builder.matte, milk, [
        row(face, top - 0.021),
        row(face, top + MEGALIT_ROOF_HEIGHT + 0.031),
    ]);

    builder.skin(builder.matte, grey, [
        row(face, MEGALIT_PODIUM_HEIGHT - 0.146),
        row(face, MEGALIT_PODIUM_HEIGHT + 0.124),
    ]);

    const roof = top + MEGALIT_ROOF_HEIGHT + 0.026;
    buildGlassRoof(builder, [...path, [dir * a, -4.891]], roof, 0.193, milk, 0x83_89_91);

    builder.box(
        builder.matte,
        milk,
        dir * (a + 0.263),
        MEGALIT_PODIUM_HEIGHT + (roof - MEGALIT_PODIUM_HEIGHT) * 0.5,
        0.008,
        0.552,
        roof - MEGALIT_PODIUM_HEIGHT,
        0.216,
    );

    const vertical = path.map(([x, z]) => [x, z + 0.061]);
    screen(builder, vertical, roof, crown, dir);
    builder.level(476);

    builder.skin(builder.lamp, builder.light(0xff_df_b8, 0.893), [
        row(face, roof - 0.366),
        row(vertical, roof - 0.257),
    ]);

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            0xca_cd_d0,
            dir * (a + 0.256 + s * 0.21),
            top - rows * MEGALIT_FLOOR_HEIGHT * 0.5,
            0.135,
            0.031,
            rows * MEGALIT_FLOOR_HEIGHT,
            0.066,
        );
    }

    builder.level();
};

// each of the five front bays wraps a bank of bronze loggias in two white curved returns
const face = (builder, rows, index, seed) => {
    const roof = MEGALIT_PODIUM_HEIGHT + rows * MEGALIT_FLOOR_HEIGHT + MEGALIT_ROOF_HEIGHT;

    const path = Array.from({length: 9}, (_, i) => [
        ((i - 4) * centre) / 4,
        0.115 + 0.338 * (1 - ((i - 4) / 4) ** 2),
    ]);

    buildGlassRibbon(builder, path, MEGALIT_PODIUM_HEIGHT, roof - MEGALIT_ROOF_HEIGHT, {
        n: 8,
        unit: 4,
        loggia: true,
        rows,
        tint: brass,
        recess: 0.623,
        seed,
    });

    buildGlassRibbon(builder, path, roof - MEGALIT_ROOF_HEIGHT, roof, {
        n: 8,
        unit: 4,
        silver: true,
        rows: 1,
        tint: brass,
        recess: 0.59,
        seed: seed + 0.086,
    });

    for (const s of [-1, 1]) {
        const centreCrown = s < 0 ? 6.297 : 4.353;
        const sideCrown = s * index > 0 ? 2.447 : 4.83;
        const crown = index ? sideCrown : centreCrown;
        wing(builder, s, rows, seed + s * 0.312, crown);

        builder.box(
            builder.matte,
            milk,
            s * 9.36,
            (roof + MEGALIT_PODIUM_HEIGHT) * 0.5,
            -8.224,
            0.276,
            roof - MEGALIT_PODIUM_HEIGHT,
            9.149,
        );

        builder.box(
            builder.matte,
            silver,
            s * 3.149,
            (roof + MEGALIT_PODIUM_HEIGHT) * 0.5,
            -1.827,
            0.304,
            roof - MEGALIT_PODIUM_HEIGHT,
            3.988,
        );
    }

    buildGlassRoof(
        builder,
        [...path, [centre, -4.982], [-centre, -4.982]],
        roof + 0.046,
        0.113,
        grey,
        shadow,
    );

    builder.box(builder.matte, shadow, 0, roof - 0.372, -8.415, 18.792, 0.496, 9.326);
    builder.box(builder.matte, milk, 0, roof - 0.851, -7.314, 9.881, 2.339, 4.413);
    builder.box(builder.metal, 0x83_84_86, 0, roof + 0.298, -7.314, 10.051, 0.193, 4.59);
    builder.level(488);

    for (const dir of [-1, 1]) {
        const x = dir * 6.341;
        builder.box(builder.matte, silver, x, roof - 0.557, -8.43, 2.451, 1.272, 1.461);
        builder.box(builder.metal, shadow, x, roof + 0.074, -8.43, 2.548, 0.147, 1.557);
        builder.drum(builder.metal, silver, x, roof + 0.378, -8.43, 0.414, 0.718, 0.36, 9);
        builder.drum(builder.metal, shadow, x, roof + 0.728, -8.43, 0.498, 0.087, 0.498, 9);
    }

    builder.level();
};

const back = (builder, width, rows, x, index, seed) => {
    const h = MEGALIT_PODIUM_HEIGHT + MEGALIT_FLOOR_HEIGHT * rows + MEGALIT_ROOF_HEIGHT;
    const bay = width / 7;

    builder.pose(x, 0, 0, PI, () => {
        buildPlinth(builder, width, 0, 3.237, -1.918, 0xaa_9b_85);

        for (let i = 0; i < 7; i++) {
            const u = (i - 3) * bay;
            const key = seed + i * 0.117;

            if (i === 2 || i === 4) {
                const half = bay * 0.478;

                const line = [
                    [u - half, 0.013],
                    [u - half, 0.674],
                    [u + half, 0.674],
                    [u + half, 0.013],
                ];

                buildGlassRibbon(builder, line, 3.237, MEGALIT_PODIUM_HEIGHT, {
                    loggia: true,
                    unit: 3,
                    n: 5,
                    rows: 4,
                    recess: 0.658,
                    seed: key,
                    tint: 0xd9_c4_a0,
                });

                buildGlassRibbon(builder, line, MEGALIT_PODIUM_HEIGHT, h - MEGALIT_ROOF_HEIGHT, {
                    loggia: true,
                    unit: 3,
                    n: 5,
                    rows,
                    recess: 0.652,
                    seed: key + 0.155,
                    tint: milk,
                });

                builder.box(
                    builder.matte,
                    milk,
                    u,
                    h - MEGALIT_ROOF_HEIGHT * 0.5 - 0.034,
                    0.29,
                    bay,
                    MEGALIT_ROOF_HEIGHT + 0.108,
                    0.831,
                );

                builder.box(builder.metal, grey, u, 3.237, 0.343, bay, 0.187, 0.736);
            } else {
                buildTowerWindows(
                    builder,
                    u,
                    0,
                    bay + 0.006,
                    3.237,
                    (MEGALIT_PODIUM_HEIGHT - 3.237) / 4,
                    4,
                    0xcb_bb_a1,
                    i === 3 ? 0.851 : 1.415,
                    1.574,
                    1,
                    key,
                );

                buildTowerWindows(
                    builder,
                    u,
                    0,
                    bay + 0.006,
                    MEGALIT_PODIUM_HEIGHT,
                    MEGALIT_FLOOR_HEIGHT,
                    rows,
                    porcelain,
                    i === 3 ? 0.851 : 1.49,
                    1.734,
                    1,
                    key + 0.351,
                );

                buildTowerWindows(
                    builder,
                    u,
                    0,
                    bay + 0.006,
                    h - MEGALIT_ROOF_HEIGHT,
                    MEGALIT_ROOF_HEIGHT,
                    1,
                    milk,
                    0,
                );
            }
        }

        buildEntrance(builder, 0, 0.026, 0.067, {
            index: index + 3,
            color: 0xaf_a6_95,
            door: 0x4d_52_5a,
        });

        builder.box(builder.matte, shadow, 0, h - 0.427, -2.61, width, 0.614, 5.493);
        builder.box(builder.metal, silver, 0, h + 0.032, 0, width + 0.093, 0.151, 0.277);
    });
};

const arch = (builder, x, z, u, v, dir) => {
    const a = Math.atan2(v - z, u - x),
        l = Math.hypot(u - x, v - z);

    builder.pose((u + x) * 0.5, 0, (z + v) * 0.5, a, () => {
        const r = l * 0.5;

        const path = Array.from({length: 13}, (_, i) => [
            ((i - 6) * r) / 6,
            0.472 + 2.996 * (1 - ((i - 6) / 6) ** 2),
        ]);

        const from = MEGALIT_PODIUM_HEIGHT + 9 * MEGALIT_FLOOR_HEIGHT,
            to = from + 4 * MEGALIT_FLOOR_HEIGHT;

        buildTowerWindows(
            builder,
            0,
            -1.14,
            l + 0.693,
            MEGALIT_PODIUM_HEIGHT,
            MEGALIT_FLOOR_HEIGHT,
            9,
            0xc7_c8_c8,
            1.28,
            1.711,
            3,
            dir + 0.586,
        );

        builder.box(
            builder.matte,
            0xc0_c0_bf,
            0,
            from - 4.654 * MEGALIT_FLOOR_HEIGHT,
            -5.24,
            l + 0.935,
            MEGALIT_FLOOR_HEIGHT * 9.351,
            8.133,
        );

        buildGlassRibbon(builder, path, from, to, {
            rows: 4,
            loggia: true,
            step: 0.986,
            seed: dir * 0.592,
            tint: brass,
            recess: 0.434,
        });

        const loop = [...path, [r, -5], [-r, -5]];
        buildGlassRoof(builder, loop, to + 0.616, 0.812, milk, grey);
        buildGlassRoof(builder, loop, from + 0.084, 0.256, grey, shadow);
        const inner = row(path, from);
        const line = path.map(([pointX]) => [pointX, from, -1.162]);
        builder.skin(builder.matte, shadow, [line, inner]);

        builder.box(
            builder.matte,
            grey,
            0,
            to - 1.837 * MEGALIT_FLOOR_HEIGHT,
            -4.436,
            l + 0.13,
            MEGALIT_FLOOR_HEIGHT * 4,
            5.193,
        );
    });
};

export const buildMegalitTowers = builder => {
    builder.pose(megalitAxis[0], 0, megalitAxis[1], megalitAxis[2], () => {
        for (const i of [-1, 0, 1]) {
            const x = MEGALIT_TOWER_OFFSET + MEGALIT_TOWER_PITCH * i;
            const rows = 15 - Math.abs(i);
            const seed = 0.349 + 0.191 * i;
            const top = MEGALIT_PODIUM_HEIGHT + MEGALIT_FLOOR_HEIGHT * rows + MEGALIT_ROOF_HEIGHT;
            builder.pose(x, 0, MEGALIT_TOWER_DEPTH, 0, () => face(builder, rows, i, seed));

            builder.box(
                builder.matte,
                0xd6_d5_d1,
                x,
                top * 0.5,
                9.266,
                MEGALIT_TOWER_PITCH - 0.141,
                top - 0.453,
                18.097,
            );

            back(builder, MEGALIT_TOWER_PITCH, rows, x, i, seed);

            if (!i) {
                continue;
            }

            const u = MEGALIT_TOWER_OFFSET + MEGALIT_TOWER_PITCH * i * 0.5;
            const width = MEGALIT_TOWER_PITCH - 2 * span + 0.694;

            const path = [
                [u - width * 0.5, 18.241],
                [u + width * 0.5, 18.241],
            ];

            buildGlassRibbon(builder, path, MEGALIT_PODIUM_HEIGHT, top - MEGALIT_ROOF_HEIGHT, {
                loggia: true,
                n: 4,
                rows,
                unit: 4,
                recess: 0.761,
                tint: 0xb7_9c_82,
                seed,
            });

            builder.box(
                builder.matte,
                grey,
                u,
                (top + MEGALIT_PODIUM_HEIGHT) * 0.5,
                16.76,
                width + 0.139,
                top - MEGALIT_PODIUM_HEIGHT,
                2.833,
            );

            builder.box(builder.matte, milk, u, top - 1.113, 18.143, width, 0.463, 0.356);
        }
    });

    for (const [i, [x, z, a]] of megalitEndTowers.entries()) {
        const s = i ? 1 : -1,
            seed = 0.627 + i * 0.271,
            top = MEGALIT_PODIUM_HEIGHT + MEGALIT_FLOOR_HEIGHT * 13 + MEGALIT_ROOF_HEIGHT;

        builder.pose(x, 0, z, a, () => {
            face(builder, 13, s * 2, seed);

            builder.box(
                builder.matte,
                milk,
                s * 4.324,
                top * 0.5,
                -12.929,
                27.031,
                top - 0.206,
                16.447,
            );

            builder.box(
                builder.matte,
                milk,
                s * 13.679,
                (top + MEGALIT_PODIUM_HEIGHT) * 0.5,
                -9.821,
                9.739,
                top - MEGALIT_PODIUM_HEIGHT,
                11.526,
            );

            builder.pose(s * 18.633, 0, -11.259, -s * PI * 0.5, () => {
                buildTowerWindows(
                    builder,
                    0,
                    0,
                    17.989,
                    MEGALIT_PODIUM_HEIGHT,
                    MEGALIT_FLOOR_HEIGHT,
                    13,
                    milk,
                    1.643,
                    1.724,
                    6,
                    seed,
                );

                buildTowerWindows(
                    builder,
                    0,
                    0,
                    17.989,
                    3.102,
                    (MEGALIT_PODIUM_HEIGHT - 3.102) * 0.25,
                    4,
                    0xda_d7_ca,
                    1.681,
                    1.772,
                    6,
                    seed + 0.19,
                );

                builder.box(builder.matte, silver, 0, 1.11, 0, 18, 4.28, 0.091);

                builder.box(
                    builder.matte,
                    milk,
                    0,
                    top - MEGALIT_ROOF_HEIGHT * 0.5,
                    0,
                    18,
                    MEGALIT_ROOF_HEIGHT,
                    0.151,
                );
            });

            builder.pose(0, 0, -21.398, 0, () =>
                back(builder, 20.367, 13, s * 8.227, s * 2, seed + 0.11),
            );

            buildTowerWindows(
                builder,
                s * 13.452,
                -3.991,
                8.278,
                MEGALIT_PODIUM_HEIGHT,
                MEGALIT_FLOOR_HEIGHT,
                13,
                milk,
                1.519,
                1.776,
                3,
                seed + 0.562,
            );

            builder.box(
                builder.matte,
                milk,
                s * 13.55,
                top - MEGALIT_ROOF_HEIGHT * 0.5,
                -4.101,
                8.678,
                MEGALIT_ROOF_HEIGHT,
                0.471,
            );
        });
    }

    arch(builder, -22.961, 45.647, -12.758, 39.028, -1);
    arch(builder, 29.134, -4.106, 37.414, -14.851, 1);
};
