import {
    buildCondenser,
    addAddressPlate,
    addNotices,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildIronBays} from '../../buildings/facades/balcony-panels.js';
import {edgePose, sheetWall, skirting} from '../../buildings/facades/precast.js';
import {buildSecurityDoor} from '../../buildings/facades/stairwell-entrances.js';

import {
    PASSAGE_FRONT_EDGE,
    PASSAGE_BACK_EDGE,
    PASSAGE_OFFSET,
    PASSAGE_LENGTH as end,
    passageLandings,
    PASSAGE_CANTILEVER,
    PASSAGE4_BASE as base,
    PASSAGE4_FLOOR_HEIGHT as h,
    getPassage4FloorLevel as floor,
    PASSAGE4_RIDGE as high,
} from './passage-plan.js';

const {PI} = Math;
const paint = 0xe6_ed_f2;
const cement = 0xd7_da_da;
const stone = 0x8c_82_7d;
const steel = 0x51_4b_44;
const width = 2.863;
const towerTop = high + 2.797;
const top = floor(10);
const outside = 21.954;
const outer = passageLandings[1] + width;
const inner = passageLandings[1] - width;

// long vertical patches follow the joints where the plaster was repaired
const pier = (builder, x, w, z = 0, n = 1, blind = false, tint = paint) => {
    buildElevation(builder, {
        x,
        z,
        w,
        n,
        h,
        rows: 10,
        base,
        color: tint,
        tile: wallFinish.weathered,
        kind: wallStyle.flat,
        width: blind ? 0 : 1.415,
        height: 1.562,
        seed: 1.26 + x * 0.357,
    });

    skirting(builder, x, w, z, stone, base);
    sheetWall(builder, x, w, top, high, wallFinish.tar, tint, 0.733 + x * 0.183, z, n);
    builder.box(builder.metal, steel, x, high + 0.022, z + 0.027, w, 0.11, 0.136);
};

const red = (builder, a, b, seed, options = {}) => {
    const {
        start = 0,
        stop = 10,
        z = 0,
        open = [],
        pvc = [],
        reach = PASSAGE_CANTILEVER,
        wrap = true,
    } = options;

    buildIronBays(builder, {
        x: (a + b) * 0.5,
        w: b - a,
        z,
        floor,
        from: start,
        to: stop,
        seed,
        warm: true,
        open,
        pvc,
        depth: reach,
        wrap,
        first: !start,
        last: stop === 10,
    });

    if (!start) {
        skirting(builder, (a + b) * 0.5, b - a, z, stone, base);
    }
};

const landing = (builder, num) => {
    const {box, metal, matte} = builder;
    box(matte, 0x93_8f_86, 0, 1.736, -1.249, 5.073, 4.462, 2.434);
    box(matte, 0xc5_c1_b6, 0, 0.076, 0.148, 5.17, 0.392, 0.682);
    box(matte, 0xa9_a3_97, 0, 0.042, 0.502, 2.822, 0.151, 0.325);
    sheetWall(builder, 0, 5.067, -0.395, 3.98, wallFinish.squares, 0xd4_d3_cd, 0.352, -0.011);

    for (const s of [-1, 1]) {
        builder.pose(s * 2.554, 0, -1.187, -s * PI * 0.5, () => {
            sheetWall(builder, 0, 2.439, -0.612, 3.91, wallFinish.squares, 0xcd_c6_bd, 0.371);
            sheetWall(builder, 0, 2.451, -0.366, 1.29, wallFinish.render, 0xb7_af_ac, 0.281, 0.026);
        });
    }

    buildSecurityDoor(builder, 0, 0.023, 0.264, 0x42_24_1d, 1.516, 2.272, true);
    box(metal, steel, 0, 2.999, 0.011, 1.678, 0.843, 0.112);
    box(builder.glass, 0x42_3e_34, 0, 2.99, 0.081, 1.511, 0.733, 0.051);

    for (let i = -1; i < 2; i++) {
        box(metal, 0x7d_77_72, i * 0.427, 2.992, 0.131, 0.035, 0.775, 0.043);
    }

    box(metal, 0xb0_a5_8e, 0, 2.995, 0.158, 1.657, 0.045, 0.049);
    box(metal, 0x55_59_5a, 0, 4.044, -1.056, 5.512, 0.857, 2.944);
    box(metal, 0x38_3c_3c, 0, 4.509, -1.056, 5.692, 0.094, 3.058);
    box(metal, 0x45_40_42, 0, 3.611, 0.281, 5.562, 0.151, 0.37);
    sheetWall(builder, 0, 5.525, 3.649, 4.427, wallFinish.fluted, 0x86_85_85, 0.321, 0.428);
    box(builder.lamp, builder.light(0xff_ed_cd, 0.741), 0, 3.471, 0.22, 0.486, 0.157, 0.187);
    box(metal, 0x30_36_36, -1.787, 1.896, 0.047, 1.038, 1.184, 0.114);
    builder.level(136);
    builder.panel(addNotices(builder, num), 0xff_ff_ff, -1.785, 1.883, 0.118, 0.982, 1.123);
    box(metal, 0x17_32_57, 1.349, 2.228, 0.073, 0.928, 0.279, 0.049);
    builder.panel(builder.letters(`ПОДЪЕЗД ${num}`), 0xf8_f8_ee, 1.349, 2.231, 0.104, 0.819, 0.143);

    for (const x of [-2.504, 2.504]) {
        for (const d of [0, 0.357]) {
            box(metal, 0xbd_b9_af, x, 0.609, d, 0.05, 0.916, 0.05);
        }

        box(metal, 0xac_ab_a6, x, 1.101, 0.186, 0.061, 0.056, 0.592);
    }

    builder.level();
};

// both short rows of windows run at half-storey intervals inside one pale stairwell
const riser = (builder, x) => {
    builder.pose(x, 0, 0, 0, () => {
        const {box, metal, matte} = builder;
        const w = 2 * width;
        skirting(builder, 0, w, 0, stone, base);
        sheetWall(builder, 0, w, base, top, wallFinish.render, cement, 0.627, 0, 2, wallStyle.flat);
        sheetWall(builder, 0, w, top, towerTop, wallFinish.tar, 0xf6_f5_ee, 0.73, 0.01, 2);
        box(matte, cement, 0, top * 0.5 + 0.486, 0.019, 0.183, top - 0.867, 0.049);

        for (const s of [-1, 1]) {
            const u = s * 1.829;

            for (let i = 0; i < 17; i++) {
                const y = floor(1) + 0.741 + i * h * 0.5;
                const frame = i === 4 || i === 11 ? 0x9a_8b_7b : 0x9a_95_8e;
                box(matte, 0x64_5f_56, u, y, 0.044, 0.968, 0.691, 0.059);
                box(metal, frame, u, y, 0.097, 0.865, 0.631, 0.047);

                box(
                    builder.glass,
                    i % 5 === 1 ? 0x5c_52_46 : 0x35_33_30,
                    u,
                    y,
                    0.122,
                    0.791,
                    0.518,
                    0.033,
                );

                box(metal, steel, u, y - 0.334, 0.136, 0.93, 0.068, 0.168);

                if (i % 4 === 0) {
                    box(metal, 0x73_6e_68, u + 0.127, y, 0.148, 0.037, 0.521, 0.048);
                }
            }
        }

        builder.level(251);

        for (let i = 0; i < 51; i++) {
            const y = base + 0.338 + (i * h) / 5.117;

            for (const s of [-1, 1]) {
                box(matte, 0x78_6e_62, width * s * 0.52, y, 0.028, width * 0.938, 0.047, 0.023);
            }
        }

        builder.level();
        box(matte, 0xca_cb_c6, 0, high + 1.246, -2.16, w - 0.029, 2.994, 4.291);
        box(metal, steel, 0, towerTop, -2.116, w + 0.12, 0.109, 4.422);
        box(metal, stone, -2.914, towerTop + 0.903, -1.616, 0.318, 2.041, 0.318);
        box(matte, 0x88_43_31, -2.159, high + 0.902, -4.839, 1.779, 2.038, 1.261);
        box(metal, 0x50_3b_32, -2.159, high + 1.914, -4.839, 1.971, 0.144, 1.443);
        builder.pose(0, 0, 2.373, 0, () => landing(builder, x < 0 ? 1 : 2));
    });
};

const street = builder => {
    for (const s of [-1, 1]) {
        const x = (outside + end) * 0.5 * s;
        pier(builder, x, end - outside);
        buildCondenser(builder, x, floor(s < 0 ? 6 : 8) + 0.464, 0.122, s, 0.974);

        if (s < 0) {
            buildCondenser(builder, x + 0.251, floor(4) + 0.631, 0.114, s, 0.943);
        }

        const a = s < 0 ? -outside : outer,
            b = s < 0 ? -outer : outside;

        pier(builder, (a + b) * 0.5, b - a, 0, 2, true);
        red(builder, a, b, 0.141 + s * 0.237, {pvc: [0]});
        buildCondenser(builder, (a + b) * 0.5 + 0.878, floor(8) + 0.441, 1.208, s, 0.882);
        riser(builder, s * passageLandings[1]);
    }

    // a narrow bay of windows separates the two lower stacks
    buildElevation(builder, {
        x: 0,
        w: inner * 2,
        base,
        h,
        rows: 10,
        n: 6,
        color: paint,
        kind: wallStyle.flat,
        tile: wallFinish.weathered,
        seed: 0.547,
        height: 1.57,
        width: 1.404,
    });

    sheetWall(builder, 0, 2 * inner, top, high, wallFinish.weathered, paint);
    const gap = 1.473;
    skirting(builder, 0, 2 * gap, 0, stone, base);
    red(builder, -inner, -gap, 0.812, {stop: 4, pvc: [1]});
    red(builder, gap, inner, 0.652, {stop: 4});
    red(builder, -inner, 0, 0.512, {start: 4, open: [7]});
    red(builder, 0, inner, 0.799, {start: 4});

    for (const [x, i] of [
        [-5.839, 6],
        [1.277, 5],
        [5.991, 8],
    ]) {
        buildCondenser(builder, x, floor(i) + 0.178, 1.21, x < 0 ? 1 : -1, 0.889);
    }

    addAddressPlate(builder, 'Калининградская', '17/4', end - 1.715, 3.618, 0.172);
};

const rear = builder => {
    const wall = (a, b, n = 1) => pier(builder, (a + b) * 0.5, b - a, 0, n);
    wall(-end, -21.786);
    wall(-6.026, -0.283, 2);
    wall(4.527, 7.785);
    wall(15.439, 18.022);
    wall(22.177, end);

    for (const [a, b, x] of [
        [-21.786, -6.026, -13.912],
        [7.785, 15.439, 12.436],
    ]) {
        pier(builder, (a + b) * 0.5, b - a, 0, 2, true);

        red(builder, a, x, 0.251 + a * 0.034, {
            pvc: a < 0 ? [2, 3, 9] : [],
            open: a > 0 ? [2] : [],
        });

        red(builder, x, b, 0.876 + b * 0.021, {open: a > 0 ? [1, 5, 8, 9] : []});
    }

    for (const [a, b] of [
        [-0.283, 4.527],
        [18.022, 22.177],
    ]) {
        pier(builder, (a + b) * 0.5, b - a, -0.171, 1, true);

        red(builder, a, b, 1.83 + a * 0.417, {
            z: -0.163,
            reach: 0.153,
            open: a > 1 ? [0, 5, 9] : [],
            wrap: false,
        });
    }

    buildCondenser(builder, -23.058, floor(8) + 0.451, 0.071, 1, 0.846);
    buildCondenser(builder, -2.311, floor(6) + 0.351, 0.084, 1, 0.859);
    buildCondenser(builder, -10.126, floor(9) + 0.352, 1.259, 1, 0.944);
    buildCondenser(builder, 5.528, floor(4) + 0.539, 0.1, -1, 0.826);
    addAddressPlate(builder, 'Калининградская', '17/4', -23.578, 3.578, 0.147);
};

// the unpainted strip below the coping is visible from the taller houses across the yard
const coping = builder => {
    const {box, metal} = builder;

    box(
        builder.matte,
        0xa5_9c_8d,
        0,
        high - 0.199,
        0,
        end * 2 - 0.037,
        0.348,
        PASSAGE_FRONT_EDGE - PASSAGE_BACK_EDGE - 0.018,
    );

    for (const s of [-1, 1]) {
        const z = s * ((PASSAGE_FRONT_EDGE - PASSAGE_BACK_EDGE) * 0.5 - 0.216);
        box(metal, steel, 0, high + 0.062, z, 2 * end - 0.071, 0.062, 0.092);
        box(metal, steel, 0, high + 0.55, z, 2 * end - 0.188, 0.045, 0.044);

        for (let i = -14; i <= 14; i++) {
            box(metal, steel, i * 1.794, high + 0.27, z, 0.042, 0.56, 0.042);
        }
    }
};

const points = s => [
    [PASSAGE_OFFSET + s * end, PASSAGE_FRONT_EDGE],
    [PASSAGE_OFFSET + s * end, PASSAGE_BACK_EDGE],
];

export const buildKaliningradskaya17Block4 = builder => {
    builder.pose(PASSAGE_OFFSET, 0, PASSAGE_FRONT_EDGE, 0, () => street(builder));
    builder.pose(PASSAGE_OFFSET, 0, PASSAGE_BACK_EDGE, PI, () => rear(builder));

    for (const s of [-1, 1]) {
        const [a, b] = points(s);

        edgePose(builder, s === 1 ? a : b, s === 1 ? b : a, w => {
            skirting(builder, 0, w, 0, stone, base);

            sheetWall(
                builder,
                0,
                w,
                base,
                high,
                wallFinish.weathered,
                s > 0 ? 0xee_ee_e8 : paint,
                s * 0.446,
            );

            builder.box(builder.metal, steel, 0, high, 0.038, w + 0.064, 0.132, 0.11);
            builder.box(builder.matte, cement, w * 0.476, 14.967, 0.023, 0.077, 30.502, 0.056);
            builder.box(builder.matte, cement, -w * 0.476, 14.966, 0.023, 0.062, 30.501, 0.061);
        });
    }

    builder.pose(PASSAGE_OFFSET, 0, (PASSAGE_BACK_EDGE + PASSAGE_FRONT_EDGE) * 0.5, 0, () =>
        coping(builder),
    );
};
