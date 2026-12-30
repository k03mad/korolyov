import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildMuseumWing} from '../culture/palace-museum.js';

const {PI} = Math;
const sand = 0xdf_b5_7b;
const white = 0xf5_f2_e8;
const ivory = 0xe6_e1_d4;
const granite = 0x5b_57_57;
const ink = 0x33_2f_2e;
const brass = 0xc6_aa_69;
const trim = 0xa7_9c_8a;
const lead = 0x68_65_63;
const front = -3.841;
const porch = 12.351;
const floor = 0.578;
const roof = 14.144;
const span = 4.912;
const gallery = -73.683;
const pitch = 3.678;
const bays = 17;
const end = gallery + bays * pitch;

// vertical reveals cut into the four sides rather than applied as a flat screen
const column = (builder, x, z, width, base, cap, ribs = false) => {
    const {box, porcelain, granite: stone, level} = builder;
    const y = (base + cap) * 0.5;
    const h = cap - base;
    box(porcelain, white, x, y, z, width, h, width);
    box(stone, granite, x, base + 0.058, z, width + 0.086, 0.139, width + 0.086);

    if (!ribs) {
        return;
    }

    box(porcelain, white, x, cap - 0.083, z, width + 0.093, 0.151, width + 0.093);
    level(159);

    for (const s of [-1, 1]) {
        for (let j = 0; j < 7; j++) {
            const a = width * (j - 3) * 0.131;
            box(porcelain, ivory, x + a, y, z + s * width * 0.497, 0.068, h - 0.148, 0.053);
            box(porcelain, ivory, x + s * width * 0.497, y, z + a, 0.053, h - 0.148, 0.068);
        }
    }

    level();
};

const glazing = (builder, w, lo, hi, n, m, seed, door = false) => {
    const {box, metal, level} = builder;
    const glazingSpan = w / n;
    const h = hi - lo;

    buildGlassRibbon(
        builder,
        [
            [-w * 0.5, 0],
            [w * 0.5, 0],
        ],
        lo,
        hi,
        {n, rows: m, seed, unit: 3, split: false, tint: 0x96_a6_b0},
    );

    for (const s of [-1, 1]) {
        box(metal, ink, w * 0.5 * s, (hi + lo) * 0.5, 0.034, 0.096, h + 0.071, 0.156);
    }

    for (const y of [lo, hi]) {
        box(metal, ink, 0, y, 0.034, w + 0.069, 0.096, 0.156);
    }

    level(286);

    for (let j = 1; j < n; j++) {
        box(metal, ink, j * glazingSpan - w * 0.5, (hi + lo) * 0.5, 0.058, 0.068, h, 0.097);
    }

    for (let j = 1; j < m; j++) {
        box(metal, ink, 0, lo + (h * j) / m, 0.071, w, 0.084, 0.093);
    }

    if (door) {
        box(metal, ink, 0, lo + 2.331, 0.091, w, 0.163, 0.133);
        box(metal, 0x45_37_31, 0, lo + 0.211, 0.086, w, 0.377, 0.119);

        for (const s of [-1, 1]) {
            box(metal, brass, s * 0.187, lo + 1.12, 0.249, 0.048, 0.783, 0.051);

            for (const y of [0.823, 1.45]) {
                box(metal, brass, s * 0.187, lo + y, 0.172, 0.051, 0.041, 0.163);
            }
        }
    }

    level();
};

const pediment = builder => {
    const {box, metal, cream, porcelain, skin, rod} = builder;

    const apex = 16.547,
        y = roof - 0.093;

    const crown = [
        [-9.217, y],
        [0, apex],
        [9.217, y],
    ];

    skin(cream, 0xe5_bd_8d, [
        crown.map(([x, h]) => [x, h, -1.082]),
        crown.map(([x]) => [x, y - 0.518, -1.082]),
    ]);

    for (const s of [-1, 1]) {
        const tilt = -s * 0.261;

        box(
            metal,
            0x83_83_7e,
            s * 4.628,
            (y + apex) * 0.5,
            15.658,
            9.724,
            0.26,
            33.639,
            0,
            0,
            tilt,
        );

        box(
            porcelain,
            ivory,
            s * 4.619,
            (y + apex) * 0.5 - 0.119,
            -1.146,
            9.677,
            0.231,
            0.561,
            0,
            0,
            tilt,
        );
    }

    for (const [h, z, d, k, color] of [
        [porch, -1.456, 6.248, 0.225, white],
        [porch + 0.268, -1.426, 6.622, 0.312, ivory],
        [porch + 0.491, -1.421, 6.486, 0.148, white],
        [13.252, -1.117, 6.371, 1.326, sand],
        [13.942, -1.115, 6.483, 0.193, ivory],
    ]) {
        box(cream, color, 0, h, z, d > 6.48 ? 27.691 : 27.219, k, d);
    }

    box(metal, lead, 0, roof, -1.15, 27.529, 0.176, 6.53);
    builder.level(504);

    builder.pose(0, 13.376, -4.32, PI, () => {
        const letters = [
            [-5.332, 'ЦДК', 2.021, 0.651],
            [-3.362, 'ИМ.', 1.184, 0.489],
            [-1.431, 'М.И.', 1.859, 0.656],
            [2.922, 'КАЛИНИНА', 6.192, 0.657],
        ];

        for (const [x, name, width, h] of letters) {
            buildChannelLetters(
                builder,
                name,
                x,
                0.5 * h - 0.314,
                0.012,
                width,
                h,
                0xff_fc_f4,
                ink,
                0.138,
                1.32,
                false,
            );
        }
    });

    for (const x of [-7.021, -2.337, 2.337, 7.021]) {
        rod(metal, lead, [x, roof, -4.281], [x, roof + 0.166, -4.789], 0.053);
        box(metal, ink, x, roof + 0.182, -4.846, 0.249, 0.158, 0.201, 0, 0.444);
    }

    builder.level();
};

const portico = builder => {
    const {box, cream, metal, granite: stone, level} = builder;
    box(cream, 0xc3_9f_78, 0, 6.389, 1.837, 26.341, 13.332, 0.622);
    box(stone, granite, 0, 0.122, -1.519, 27.401, 0.948, 6.631);

    for (let i = 0; i < 4; i++) {
        box(
            stone,
            granite,
            0,
            0.069 + i * 0.126,
            -5.921 + i * 0.327,
            27.715 - 0.105 * i,
            0.176,
            0.346,
        );
    }

    for (let j = 0; j < 6; j++) {
        const x = (j - 2.5) * span;
        column(builder, x, front, 1.052, floor, porch, true);

        if (j === 5) {
            continue;
        }

        builder.pose(x + span * 0.5, 0, 1.381, PI, () => {
            const center = j === 2;

            glazing(
                builder,
                center ? 4.219 : 3.638,
                0.612,
                center ? 4.177 : 3.865,
                4,
                1,
                j * 0.197,
                true,
            );

            glazing(builder, 3.719, 4.812, 9.613, 3, 2, j * 0.399);
            box(metal, ink, 0, 7.326, 0.083, 3.73, 0.269, 0.159);

            if (center) {
                box(metal, ink, 0, 4.298, 0.116, 4.392, 0.318, 0.633);
            }

            level(213);

            // the tall windows at the front of the auditorium have full-length curtains
            for (const s of [-1, 1]) {
                for (let i = 0; i < 4; i++) {
                    const a = s * (1.799 - i * 0.137);

                    box(
                        builder.matte,
                        i % 2 ? 0x65_59_4f : 0x7d_68_5b,
                        a,
                        7.194,
                        0.098,
                        0.148,
                        4.732,
                        0.061,
                        0,
                        0,
                        s * 0.029,
                    );
                }
            }

            level();
        });
    }

    pediment(builder);
};

const tallBays = (builder, n, tallBaysPitch, width, z, lo, hi) => {
    const half = n * tallBaysPitch * 0.5;
    const {box, cream, metal, porcelain} = builder;
    box(cream, sand, 0, 6.371, z - 0.352, n * tallBaysPitch + 0.853, 14.734, 0.637);
    box(builder.granite, granite, 0, 0.171, z - 0.112, n * tallBaysPitch + 0.868, 0.877, 0.381);

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * tallBaysPitch - half;

        builder.pose(x, 0, z + 0.022, 0, () => {
            glazing(builder, width, lo, hi, 2, 4, 0.335 + i * 0.293);
            box(metal, ink, 0, 5.312, 0.114, width + 0.028, 0.194, 0.151);
            box(metal, ink, 0, 7.253, 0.121, width + 0.029, 0.076, 0.157);
        });
    }

    for (let j = 0; j <= n; j++) {
        box(porcelain, white, j * tallBaysPitch - half, 6.605, z + 0.362, 0.952, 13.169, 0.927);
    }
};

const galleryWall = builder => {
    const {box, metal, granite: stone, cream, porcelain, level} = builder;
    const size = end - gallery;
    const center = 0.5 * (end + gallery);
    box(cream, sand, center, 6.787, 32.247, size + 0.925, 14.768, 0.623);
    box(stone, granite, center, 0.095, 31.942, size + 0.925, 0.871, 0.635);

    for (let j = 0; j <= bays; j++) {
        const x = gallery + j * pitch;
        column(builder, x, 31.261, 1.054, 0.108, 13.025);

        if (j === bays) {
            continue;
        }

        const u = x + pitch * 0.5;

        builder.pose(u, 0, 31.722, PI, () => {
            const entrance = j <= 2 || j >= 14;
            glazing(builder, 2.387, entrance ? 0.213 : 0.591, 4.131, 2, 1, 0.372 * j, entrance);
            glazing(builder, 2.388, 4.724, 11.685, 2, 3, 0.437 * j);
            box(metal, ink, 0, 7.283, 0.122, 2.42, 0.161, 0.156);
        });
    }

    for (const [x, d] of [
        [-67.243, 14.292],
        [-19.146, 9.854],
    ]) {
        box(stone, granite, x, 0.042, 30.461, d, 0.342, 2.411);
        box(metal, 0x42_2a_25, x, 4.177, 30.016, d, 0.341, 3.737);
        box(metal, 0x76_43_31, x, 4.182, 28.187, d + 0.066, 0.417, 0.093);
        level(246);

        for (let j = -1; j <= 1; j++) {
            const u = x + j * (d * 0.5 - 1.621);
            builder.rod(metal, ink, [u, 4.179, 28.632], [u, 5.861, 31.758], 0.037);
            box(builder.lamp, 0xff_f9_e3, u, 3.994, 29.921, 1.496, 0.07, 0.29);
        }

        level();
    }

    box(porcelain, ivory, center, 13.031, 31.371, size + 1.221, 0.362, 2.472);
    box(cream, 0xe4_be_85, center, 13.731, 31.447, size + 1.063, 1.14, 1.716);
    box(metal, trim, center, 14.356, 31.455, size + 1.287, 0.193, 2.185);
    box(metal, lead, center, 14.456, 31.432, size + 1.462, 0.117, 2.228);
    level(247);

    builder.panel(
        builder.letters('МУЗЕЙ НАУКОГРАДА'),
        0xff_ed_e1,
        -66.913,
        4.213,
        28.129,
        4.817,
        0.406,
        PI,
    );

    level();
};

// the ramp hides the lower part of the eastern windows when seen from the service court
const ramp = builder => {
    const {box, metal, granite: stone, cream} = builder;
    const side = 14.651;
    const start = 31.197;
    const rampEnd = 50.548;

    const row = [
        [side, 0.05, start],
        [side, 0.05, 46.13],
        [side, 0.05, rampEnd],
    ];

    const rim = [
        [side, 0.119, start],
        [side, 2.284, 46.13],
        [side, 2.284, rampEnd],
    ];

    builder.skin(cream, 0xe5_ae_6a, [row, rim]);
    builder.skin(stone, 0x95_93_88, [rim.map(([x, y, z]) => [x - 1.727, y, z]), rim]);
    builder.line(metal, lead, rim, 0.117, 0.103);
    box(stone, 0x82_76_6c, side, 0.135, 40.939, 0.113, 0.461, 19.491);
    box(cream, 0xd4_a8_77, 13.787, 1.116, rampEnd, 1.729, 2.359, 0.165);
    box(metal, ink, 13.957, 1.097, rampEnd + 0.109, 1.203, 2.206, 0.135);
    box(metal, lead, 13.321, 1.091, rampEnd + 0.642, 0.104, 2.16, 1.152);
};

const office = builder => {
    const {box, cream, granite: stone, metal, pose} = builder;

    const finishWall = (width, n, idx, rows = 3) => {
        const step = rows === 4 ? 4.119 : 4.371;

        buildElevation(builder, {
            w: width,
            n,
            rows,
            base: 0.759,
            width: 2.366,
            h: step,
            height: 2.227,
            seed: idx * 0.342,
            color: 0xed_bc_83,
            tile: wallFinish.render,
            kind: wallStyle.transom,
        });

        box(stone, 0x89_78_65, 0, 0.162, 0.021, width, 1.331, 0.153);
        box(metal, lead, 0, rows * step + 0.819, 0.089, width, 0.287, 0.196);

        for (const side of [-1, 1]) {
            buildRainPipe(builder, side * (width * 0.5 - 0.621), rows * step + 0.856, 0.093);
        }

        if (idx % 2) {
            buildCondenser(builder, -width * 0.241, 4.566, 0.139);
        }
    };

    const top = (x, z, a, b, h) => {
        box(cream, 0xd7_b1_81, x, h * 0.5 - 0.327, z, a, h + 0.612, b);
        box(metal, 0x77_75_72, x, h, z, a + 0.287, 0.213, b + 0.26);
    };

    top(0, 17.963, 25.477, 32.249, 13.933);
    top(-43.986, 40.93, 61.114, 17.359, 14.319);
    buildMuseumWing(builder);
    top(0.021, 50.503, 26.117, 34.058, 14.321);
    top(1.863, 62.459, 30.231, 21.202, 17.189);
    pose(-34.171, 0, 49.771, 0, () => finishWall(41.567, 10, 1));
    pose(-13.389, 0, 61.373, PI * 0.5, () => finishWall(23.689, 6, 4, 4));
    pose(1.893, 0, 73.293, 0, () => finishWall(30.523, 7, 5, 4));
    pose(17.221, 0, 62.417, -PI * 0.5, () => finishWall(21.564, 5, 6, 4));
    pose(15.292, 0, 51.708, PI, () => finishWall(4.202, 1, 7, 4));
    pose(13.294, 0, 41.488, -PI * 0.5, () => tallBays(builder, 5, 4.031, 2.653, 0, 1.719, 11.947));
    ramp(builder);
    pose(-74.752, 0, 40.977, PI * 0.5, () => finishWall(17.484, 4, 0));
    pose(-13.044, 0, 15.185, PI * 0.5, () => tallBays(builder, 8, 4.011, 2.569, 0, 0.446, 11.835));
    pose(13.062, 0, 16.928, -PI * 0.5, () => tallBays(builder, 8, 4.011, 2.562, 0, 0.461, 11.911));

    for (const s of [-1, 1]) {
        box(cream, white, 13.23 * s, 13.06, 14.082, 1.443, 0.593, 36.628);
        box(cream, sand, 13.15 * s, 13.686, 14.108, 1.184, 0.894, 36.212);
        box(metal, trim, 13.15 * s, 14.216, 14.151, 1.353, 0.22, 36.347);
    }
};

export const buildKalininCulturePalace = builder => {
    office(builder);
    galleryWall(builder);
    portico(builder);
};
