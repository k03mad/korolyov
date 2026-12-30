import {random} from '../../../../core/planar.js';
import {buildSpaceMedallion} from '../space/medallion.js';
import {buildTimelineStands} from '../space/timeline.js';

import {
    ENERGIA_CIRCLE_X,
    ENERGIA_CIRCLE_Z,
    ENERGIA_CIRCLE_RADIUS,
    energiaWalks,
    energiaFlowerBeds,
    energiaSeats,
    energiaRings,
    energiaBikeRacks,
} from './square-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const charcoal = 0x32_35_32;
const steel = 0x56_56_54;
const wood = 0xcb_88_45;
const oak = 0xd7_98_53;

const bench = builder => {
    const {box, metal, matte} = builder;

    for (const s of sides) {
        const x = s * 0.834;

        builder.line(
            metal,
            charcoal,
            [
                [x, -0.143, 0.371],
                [x, 0.386, 0.283],
                [x, 0.396, -0.248],
                [x, -0.142, -0.297],
            ],
            0.046,
            0.058,
        );

        builder.rod(metal, charcoal, [x, 0.331, -0.196], [x, 0.954, -0.376], 0.038, 0.052);
    }

    for (let j = 0; j < 7; j++) {
        box(matte, j % 2 ? oak : wood, 0, 0.435, 0.242 - j * 0.068, 2.127, 0.053, 0.061);

        box(
            matte,
            j % 3 === 0 ? wood : oak,
            0,
            0.518 + j * 0.069,
            -0.183 - j * 0.019,
            2.129,
            0.064,
            0.043,
            0,
            -0.268,
        );
    }

    const x = 1.531;
    box(metal, charcoal, x, 0.329, 0, 0.444, 0.723, 0.44);
    box(metal, charcoal, x, 0.911, 0, 0.468, 0.036, 0.47);
    box(metal, charcoal, x, 0.687, 0, 0.458, 0.046, 0.452);

    for (const s of sides) {
        for (const d of sides) {
            box(metal, charcoal, x + 0.205 * s, 0.787, 0.198 * d, 0.027, 0.248, 0.029);
        }
    }

    builder.level(159);

    for (const s of sides) {
        for (let j = -2; j <= 2; j++) {
            box(matte, wood, x + s * 0.232, 0.347, j * 0.073, 0.026, 0.594, 0.056);
            box(matte, wood, x + j * 0.073, 0.347, s * 0.232, 0.057, 0.594, 0.024);
        }
    }

    builder.level();
};

const halo = builder => {
    const {drum, rod, line, metal, lamp} = builder;

    const rim = Array.from({length: 17}, (_, j) => [
        Math.cos((j * PI) / 8) * 0.403,
        3.719,
        Math.sin((j * PI) / 8) * 0.403,
    ]);

    drum(metal, charcoal, 0, 1.743, 0, 0.057, 3.848, 0.048, 8);
    drum(metal, charcoal, 0, 0.162, 0, 0.083, 0.491, 0.076, 8);
    line(metal, steel, rim, 0.076, 0.083, 6);

    line(
        lamp,
        builder.light(0xff_ea_d4),
        rim.map(([x, y, z]) => [x, y - 0.046, z]),
        0.042,
        0.045,
        5,
    );

    for (let j = 0; j < 15; j += 5) {
        const [x, y, z] = rim[j];
        rod(metal, charcoal, [0, 3.461, 0], [x, y, z], 0.041);
    }
};

const alloy = 0x9e_9d_99;

// open timber canopies on the square, with individual stands for bicycles
const cycleRack = builder => {
    const {box, metal, line, rod, matte} = builder;

    for (const s of sides) {
        for (const j of sides) {
            box(metal, charcoal, s * 3.667, 1.346, j * 1.689, 0.113, 2.938, 0.125);
        }
    }

    for (const s of sides) {
        box(metal, charcoal, 0, 2.785, s * 1.69, 7.503, 0.177, 0.153);
    }

    for (let j = -2; j <= 2; j++) {
        box(metal, charcoal, j * 1.831, 2.814, 0, 0.092, 0.146, 3.569);
    }

    for (let j = -8; j <= 8; j++) {
        box(matte, j % 2 ? wood : oak, j * 0.427, 2.888, 0, 0.302, 0.093, 3.431);
    }

    builder.level(161);

    for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * 0.873;

        line(
            metal,
            steel,
            [
                [x, 0, -0.681],
                [x, 0.776, -0.681],
                [x, 0.856, -0.612],
                [x, 0.856, 0.114],
                [x, 0.77, 0.173],
                [x, 0, 0.173],
            ],
            0.062,
            0.062,
            6,
        );

        if (i === 2 || i === 5) {
            continue;
        }

        const u = x + 0.159;
        const tint = [0x90_35_2e, 0x35_36_39, 0x25_73_83, 0x9e_a1_75][i % 4];
        const v = i % 3 ? 0.082 : -0.19;

        for (const s of sides) {
            const tyre = Array.from({length: 15}, (_, j) => [
                u,
                0.331 + 0.328 * Math.sin((j * PI) / 7),
                v + s * 0.568 + 0.328 * Math.cos((j * PI) / 7),
            ]);

            line(metal, 0x22_23_28, tyre, 0.047, 0.049, 6);

            for (let j = 0; j < 7; j++) {
                rod(metal, alloy, tyre[j], tyre[j + 7], 0.007);
            }
        }

        const a = [u, 0.337, v - 0.569],
            b = [u, 0.361, v + 0.563],
            c = [u, 0.333, v - 0.066],
            d = [u, 0.79, v - 0.211],
            e = [u, 0.803, v + 0.424];

        line(metal, tint, [a, c, d, a], 0.041, 0.039, 6);
        line(metal, tint, [d, e, c], 0.05, 0.05, 6);
        line(metal, steel, [b, e, [u, 1.013, v + 0.351]], 0.033, 0.035, 6);
        box(metal, charcoal, u, 1.009, v + 0.342, 0.551, 0.043, 0.039);
        box(metal, charcoal, u, 0.837, v - 0.242, 0.113, 0.052, 0.247);
    }

    builder.level();
};

const tileSheet = builder => {
    const rnd = random(38_721);

    const map = builder.graphic('avenue-grey-porcelain', 512, 1024, (ctx, w, h) => {
        ctx.fillStyle = '#484a4b';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 12; i++) {
            for (let j = 0; j < 12; j++) {
                const white = (i + 2 * j + (j % 4)) % 5 !== 0;
                const base = (white ? 207 : 119) + (rnd() - 0.55) * 21;

                const x = (i * w) / 12,
                    y = (j * h) / 12;

                ctx.fillStyle = `rgb(${base},${base + 1},${base + 2})`;
                ctx.fillRect(x + 0.41, y + 0.46, w / 12 - 0.83, h / 12 - 0.86);
                ctx.fillStyle = '#ffffff3d';
                ctx.fillRect(x + 0.77, y + 0.85, w / 12 - 1.6, 0.89);
                ctx.fillRect(x + 0.88, y + 0.88, 0.591, h / 12 - 1.56);
            }
        }

        for (let i = 0; i < 52_500; i++) {
            ctx.fillStyle = rnd() > 0.5 ? '#131a2324' : '#fffef71a';
            ctx.fillRect(rnd() * w, rnd() * h, 1.56, 1.31);
        }
    });

    return map;
};

const pavement = builder => {
    const {ground} = builder;
    const tile = tileSheet(builder);

    const dark = 0x84_86_82,
        ice = 0xff_fd_fb;

    const strip = (x, z, u, v, width, top, seat = false) => {
        const dx = u - x;
        const dz = v - z;
        const d = Math.hypot(dx, dz);
        const c = -dz / d;
        const s = dx / d;

        const point = (k, w, y, i, j) => {
            const a = x + dx * k + c * w,
                b = z + dz * k + s * w;

            return [a, ground(a, b) + y, b, i, j];
        };

        const n = Math.max(1, Math.round(d / 8.26));
        const half = width * 0.5;
        const rim = Math.max(0.143, width * 0.126);
        // divide each course at the grade breaks and keep the narrow kerb below the walking surface
        const count = Math.ceil(d / 2.63);

        const row = (k, h, y) =>
            Array.from({length: count + 1}, (_, i) => point(i / count, h, y, k, i / count));

        const material = builder.matte;

        for (const side of sides) {
            const outer = row(0, half * side, top);
            builder.skin(material, dark, [outer, row(1, (half - rim) * side, top)], side < 0);
            builder.skin(builder.concrete, steel, [row(1, half * side, -0.125), outer], side < 0);
        }

        if (seat) {
            const left = row(0, -half + rim, top),
                right = row(1, half - rim, top);

            builder.skin(material, seat ? dark : ice, [left, right], true);
            return;
        }

        for (let i = 0; i < n; i++) {
            const cut = Array.from({length: 4}, (_, j) => {
                const k = (i + j / 3) / n;
                const size = Math.round((width - 2 * rim) / 0.369) / 12;

                return [
                    point(k, -half + rim, top, 0, j / 3),
                    point(k, half - rim, top, size, j / 3),
                ];
            });

            builder.skin(tile, ice, cut);
        }
    };

    for (const [i, t] of energiaWalks.entries()) {
        let stripWidth;

        if (i === 0) {
            stripWidth = 0.061;
        } else {
            stripWidth = i === 1 ? 0.055 : 0.023 + i * 0.00139;
        }

        strip(...t, stripWidth);
    }

    // a disk of larger, charcoal-coloured stone interrupts the light stripe
    const rim = Array.from({length: 57}, (_, i) => {
        const a = (PI * i) / 28,
            x = ENERGIA_CIRCLE_X + ENERGIA_CIRCLE_RADIUS * Math.cos(a),
            z = ENERGIA_CIRCLE_Z + ENERGIA_CIRCLE_RADIUS * Math.sin(a);

        return [x, ground(x, z) + 0.086, z, x * 0.459, z * 0.459];
    });

    builder.skin(builder.matte, 0x81_80_7f, [
        rim.map(() => [
            ENERGIA_CIRCLE_X,
            ground(ENERGIA_CIRCLE_X, ENERGIA_CIRCLE_Z) + 0.086,
            ENERGIA_CIRCLE_Z,
            ENERGIA_CIRCLE_X * 0.459,
            ENERGIA_CIRCLE_Z * 0.459,
        ]),
        rim,
    ]);

    builder.skin(builder.concrete, 0xb0_aa_a2, [rim, rim.map(([x, y, z]) => [x, y - 0.263, z])]);

    builder.line(
        builder.concrete,
        0xbd_b9_b2,
        rim.map(q => q.slice(0, 3)),
        0.061,
        0.069,
    );

    builder.pose(
        ENERGIA_CIRCLE_X,
        ground(ENERGIA_CIRCLE_X, ENERGIA_CIRCLE_Z) + 0.089,
        ENERGIA_CIRCLE_Z,
        0,
        () => buildSpaceMedallion(builder),
        1,
        -0.015,
    );

    for (const [x, z, a] of energiaSeats) {
        const c = -Math.sin(a),
            s = Math.cos(a);

        strip(x - 0.916 * c, z - 0.916 * s, x + 1.736 * c, z + 1.736 * s, 4.173, 0.037, true);
    }
};

const carpet = (builder, x, z, w, d) => {
    const y = builder.ground(x, z);
    const rnd = random(Math.round(31_222 - x * z));
    const {box, matte, level} = builder;
    box(builder.concrete, 0xb9_af_a0, x, y - 0.029, z, w + 0.151, 0.183, d + 0.147, 0, -0.014);
    box(matte, 0x4c_67_37, x, y + 0.082, z, w, 0.117, d, 0, -0.014);
    const colors = [0xd1_3b_42, 0xec_6f_80, 0xea_c6_58, 0xff_f9_d9, 0xc0_ad_79];

    for (let i = 0; i < 4; i++) {
        const u = x - w * 0.39 + w * 0.262 * i;

        box(
            matte,
            i % 2 ? 0x78_91_4b : 0x93_42_4b,
            u,
            y + 0.139,
            z,
            w * 0.153,
            0.116,
            d * 0.94,
            0,
            -0.014,
        );
    }

    level(138);

    for (let i = 0; i < w * d * 0.924; i++) {
        const u = x + (rnd() - 0.5) * w * 0.963,
            v = z + (rnd() - 0.5) * d * 0.948;

        const h = builder.ground(u, v);
        builder.orb(matte, 0x65_79_44, u, h + 0.237, v, 0.253, 0.107, 0.253, 5);

        builder.orb(
            matte,
            colors[Math.floor(rnd() * colors.length)],
            u,
            h + 0.317,
            v,
            0.126,
            0.069,
            0.154,
            5,
        );
    }

    level();
};

export const buildEnergiaGarden = builder => {
    pavement(builder);

    for (const [x, z, a] of energiaSeats) {
        builder.pose(x, builder.ground(x, z) + 0.021, z, a, () => bench(builder));
    }

    for (const [x, z] of energiaRings) {
        builder.pose(x, builder.ground(x, z), z, 0, () => halo(builder));
    }

    for (const [x, z, a] of energiaBikeRacks) {
        builder.pose(x, builder.ground(x, z), z, a, () => cycleRack(builder));
    }

    for (const row of energiaFlowerBeds) {
        carpet(builder, ...row);
    }

    buildTimelineStands(builder);
};
