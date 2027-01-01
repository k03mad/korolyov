import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {TERRAIN_SURFACE_OFFSET} from '../../terrain/local-relief.js';

const iron = 0x5d_55_49;
const cream = 0xcc_c6_b9;
const zinc = 0x93_92_90;
const stone = 0x85_82_7f;
const ash = 0xaa_a7_a2;
const white = 0xe7_e6_da;
const dark = 0x36_38_3b;
const floor = 0.008;
const depth = 3.4;

// the trim bridges the 1.25 m terrain cells cut away around the top of the flight
const surround = (builder, half, radius) => {
    const {box, concrete, metal} = builder;

    const ring = (margin, edge) => {
        const points = [];

        const side = (x, z, u, v, n) => {
            for (let j = 0; j < n; j++) {
                const a = x + ((u - x) * j) / n;
                const b = z + ((v - z) * j) / n;

                const h =
                    edge === null ? floor : builder.ground(a, b) + TERRAIN_SURFACE_OFFSET + edge;

                points.push([a, h, b, a / 3, b / 3]);
            }
        };

        const x = half + margin;
        const z = radius + margin;
        side(-x, -z, x, -z, 14);
        side(x, -z, x, z, 8);
        side(x, z, -x, z, 14);
        side(-x, z, -x, -z, 8);
        points.push(points[0]);
        return points;
    };

    builder.skin(concrete, ash, [
        ring(0, null),
        ring(0.657, null),
        ring(2.49, 0.017),
        ring(2.631, 0.006),
        ring(2.64, -0.063),
    ]);

    // close the first riser beneath the flush threshold
    box(concrete, stone, -half - 0.037, floor - 0.11, 0, 0.074, 0.22, 2 * radius);

    for (const dir of [-1, 1]) {
        box(concrete, stone, 0, -1.815, dir * radius, 2 * half + 0.112, 3.813, 0.255);
        box(concrete, cream, 0, -1.621, dir * (radius - 0.099), 2 * half - 0.021, 3.478, 0.089);
        box(metal, zinc, 0, floor, dir * (radius + 0.342), 2 * half, 0.043, 0.663);
        builder.level(117);

        for (let x = 0.431 - half; x < half; x += 0.594) {
            box(concrete, stone, x, floor + 0.022, dir * (radius + 0.333), 0.018, 0.009, 0.638);
        }

        builder.level();
    }

    box(concrete, ash, half, -1.708, 0, 0.251, 3.582, radius * 2);
    box(concrete, stone, 0, floor - depth - 0.112, 0, half * 2 + 0.03, 0.211, 2 * radius);
};

const stairFlight = (builder, left, radius, base) => {
    const {box, concrete, metal, rod} = builder;
    const tread = 0.32;
    const drop = depth / 20;
    const run = tread * 10;
    const width = radius * 2 - 0.207;

    for (let i = 0; i < 10; i++) {
        const x = left + (i + 0.5) * tread;
        const h = base - (i + 1) * drop;
        box(concrete, i % 2 ? stone : 0x79_75_73, x, h - 0.214, 0, tread + 0.007, 0.428, width);

        box(
            metal,
            i === 0 || i === 9 ? 0xd4_b6_5c : zinc,
            x - 0.144,
            h - 0.016,
            0,
            0.11,
            0.052,
            width,
        );
    }

    for (const sign of [-1, 1]) {
        const v = sign * (radius - 0.23);
        const y = base + 0.821;
        rod(metal, iron, [left, y, v], [left + run, y - depth * 0.5, v], 0.058, 0.058, 7);

        for (let k = 0; k < 4; k++) {
            const t = k / 3;
            const x = left + t * run;
            const at = y - t * depth * 0.5;
            rod(metal, zinc, [x, at, v], [x, at, sign * (radius - 0.095)], 0.042);
        }
    }

    for (const z of [0.463 - radius, 1.076 - radius]) {
        rod(
            metal,
            zinc,
            [left, base + 0.042, z],
            [left + run, base - depth * 0.5 + 0.042, z],
            0.063,
            0.161,
        );
    }
};

const staircase = (builder, half, radius) => {
    const {box, metal, concrete} = builder;
    const start = -half;
    stairFlight(builder, start, radius, floor);
    const mid = start + 3.2;
    const height = floor - depth * 0.5;

    box(concrete, ash, mid + 0.552, height - 0.168, 0, 1.116, 0.336, 2 * radius - 0.211);

    for (const dir of [-1, 1]) {
        box(metal, iron, mid + 0.552, height + 0.821, dir * (radius - 0.23), 1.146, 0.058, 0.062);
    }

    stairFlight(builder, mid + 1.104, radius, height);

    const span = 2 * half - 7.504;
    const end = half - span * 0.5;
    box(concrete, 0x68_67_64, end, floor - 0.24, 0, span + 0.017, 0.48, radius * 2);
    box(metal, 0x45_44_42, half - 0.151, -1.829, 0, 0.094, 2.788, radius * 2 - 0.18);
    box(builder.lamp, builder.light(0xff_f8_de, 0.642), end, -0.508, 0, 0.262, 0.101, 1.387);
};

const grille = (builder, span, top, base, rails = 2) => {
    const {rod, box, metal, level} = builder;
    const h = top - base;
    const n = Math.max(2, Math.round(span / 1.82));
    const dx = span / n;

    for (let i = 0; i <= n; i++) {
        const x = dx * (i - n * 0.5);
        box(metal, cream, x, (top + base) * 0.5, 0, 0.089, h, 0.103);
    }

    for (let j = 0; j <= rails; j++) {
        box(metal, iron, 0, base + (h * j) / rails, 0, span + 0.088, 0.061, 0.068);
    }

    level(138);

    for (let i = 0; i < n; i++) {
        const x = dx * (i - n * 0.5);

        for (let j = 0; j < rails; j++) {
            const y = base + (h * j) / rails;
            const d = h / rails;

            for (let k = 0; k < 4; k++) {
                const u = x + (dx * k) / 4;

                for (const dir of [0, 1]) {
                    rod(
                        metal,
                        iron,
                        [u, y + d * dir, 0],
                        [u + dx / 4, y + d * (1 - dir), 0],
                        0.036,
                        0.041,
                    );
                }
            }
        }
    }

    level();
};

const brickWall = (builder, span, h) => {
    const {box, concrete, metal} = builder;
    box(concrete, cream, 0, floor + h * 0.5 - 0.103, 0, span + 0.061, h + 0.206, 0.279);
    box(metal, zinc, 0, floor + h, 0, span + 0.092, 0.067, 0.322);
    builder.level(98);
    const rows = Math.round(h / 0.089);

    for (let j = 0; j < rows; j++) {
        const y = floor + (h * (j + 0.5)) / rows;
        box(concrete, ash, 0, y - (h * 0.5) / rows, 0.141, span, 0.01, 0.009);

        for (let x = 0.137 + (j % 2) * 0.138 - span * 0.5; x < span * 0.5; x += 0.276) {
            box(concrete, ash, x, y, 0.141, 0.009, h / rows, 0.011);
        }
    }

    builder.level();
};

const canopy = (builder, half, radius) => {
    const {box, metal, concrete, pose} = builder;
    const l = 2 * half + 1.071;
    const w = 2 * radius + 0.793;
    const y = 3.086;
    box(concrete, 0xb5_b1_a7, 0, y, 0, l, 0.584, w);
    box(metal, zinc, 0, y + 0.313, 0, l + 0.144, 0.105, w + 0.122);
    box(metal, cream, 0, y - 0.294, 0, l - 0.183, 0.097, w - 0.146);

    for (const dir of [-1, 1]) {
        for (const [x, z, a, span] of [
            [0, dir * w * 0.5, dir === 1 ? 0 : Math.PI, l],
            [dir * l * 0.5, 0, -dir * Math.PI * 0.5, w],
        ]) {
            pose(x, 0, z, a, () => {
                box(metal, ash, 0, y, 0, span + 0.09, 0.671, 0.092);
                builder.level(205);

                for (let j = -4; j <= 4; j++) {
                    box(metal, cream, 0, y + j * 0.073, 0.055, span + 0.137, 0.041, 0.052);
                }

                builder.level();
            });
        }

        box(metal, zinc, dir * half, 2.625, 0, 0.29, 0.343, 2 * radius + 0.19);

        box(
            builder.lamp,
            builder.light(0xff_f0_d3, 0.987),
            dir * (half - 0.147),
            2.454,
            0,
            0.287,
            0.074,
            1.172,
        );
    }

    for (const z of [-0.776, 0.776]) {
        box(metal, dark, -half - 0.58, 3.736, z, 0.035, 0.825, 0.035);
        box(metal, dark, -half - 0.58, 3.328, z, 0.123, 0.052, 0.122);
    }
};

export const buildStationStairs = (builder, {half, radius}) => {
    const {box, metal, pose} = builder;
    surround(builder, half, radius);
    staircase(builder, half, radius);
    canopy(builder, half, radius);

    for (const dir of [-1, 1]) {
        pose(0, 0, radius * dir, dir === 1 ? 0 : Math.PI, () => {
            brickWall(builder, 2 * half, 0.441);
            grille(builder, 2 * half, 2.813, 0.522);
        });

        for (const x of [-half, half]) {
            box(metal, cream, x, 1.493, radius * dir, 0.151, 2.786, 0.168);
        }
    }

    pose(half, 0, 0, -Math.PI * 0.5, () => {
        brickWall(builder, 2 * radius, 0.634);
        grille(builder, 2 * radius, 2.577, 0.729, 2);
    });
};

const bench = builder => {
    const {box, metal, matte, drum} = builder;
    const wood = 0xb3_73_3b;

    for (let i = 0; i < 2; i++) {
        const x = i === 0 ? -1.337 : 1.337;
        box(metal, dark, x, 0.319, 0, 2.526, 0.172, 0.476);

        for (const dir of [-1, 1]) {
            box(metal, iron, x + dir * 1.038, 0.177, 0, 0.108, 0.443, 0.381);
        }

        for (let k = 0; k < 8; k++) {
            const z = (k - 3.5) * 0.073;
            box(matte, k % 2 ? wood : 0xcb_8d_51, x, 0.43, z, 2.61, 0.069, 0.068);
        }
    }

    for (const dir of [-1, 1]) {
        const x = dir * 2.844;
        drum(metal, dark, x, 0.283, 0, 0.219, 0.726);
        drum(metal, zinc, x, 0.654, 0, 0.239, 0.042);
        drum(matte, 0x24_25_21, x, 0.68, 0, 0.177, 0.017);
        builder.level(99);

        for (let j = 0; j < 20; j++) {
            const a = (j * Math.PI) / 10;

            box(
                matte,
                j % 2 ? wood : 0xc2_81_47,
                x - 0.218 * Math.sin(a),
                0.293,
                0.218 * Math.cos(a),
                0.06,
                0.695,
                0.042,
                a,
            );
        }

        builder.level();
    }
};

export const buildStationSeats = (builder, seats) => {
    builder.level(165);

    for (const [x, z, a] of seats) {
        builder.pose(x, builder.ground(x, z), z, a, () => bench(builder));
        builder.level(165);
    }

    builder.level();
};

// the name is on both ends, the long panel above the counter is blank
export const buildStationBooth = (builder, i, w, y, top) => {
    const {box, metal, glass} = builder;
    buildCladdingSheets(builder, white, 0, 0.062, w, y, top - y, 1.083, 1.729, zinc);

    box(metal, zinc, 0, top - 0.071, 0.093, w + 0.162, 0.148, 0.199);
    box(metal, dark, 0, y + 0.065, 0.098, w + 0.091, 0.473, 0.181);

    if (i === 1) {
        return;
    }

    if (i !== 3) {
        box(metal, dark, 0, top - 0.383, 0.145, w + 0.121, 0.696, 0.154);
        builder.level(141);

        buildChannelLetters(
            builder,
            'ТАБАКЕРКА',
            0.027,
            top - 0.481,
            0.227,
            w - 0.117,
            0.296,
            white,
            dark,
            0.061,
            1.741,
            false,
        );

        for (const x of [-0.641, 0.641]) {
            box(metal, iron, x, top + 0.036, 0.272, 0.038, 0.071, 0.572);
            box(metal, dark, x, top - 0.035, 0.548, 0.224, 0.117, 0.127, 0, 0.391);
        }

        builder.level();

        if (i === 2) {
            box(metal, cream, 0, y + 1.111, 0.131, 1.014, 2.117, 0.151);
            box(glass, 0x36_40_43, 0, y + 1.177, 0.229, 0.839, 1.912, 0.043);
            box(metal, white, 0, y + 1.584, 0.259, 0.917, 0.084, 0.085);
        } else {
            for (let j = 0; j < 30; j++) {
                box(metal, cream, 0, y + 0.213 + j * 0.061, 0.143, w - 0.121, 0.057, 0.044);
            }
        }

        return;
    }

    box(metal, dark, 0, top - 0.36, 0.216, w + 0.298, 0.724, 0.532);
    box(metal, zinc, 0, top - 0.775, 0.143, w + 0.252, 0.123, 0.437);
    box(glass, 0x42_58_61, 0, y + 1.153, 0.171, w - 0.142, 1.824, 0.107);

    for (const x of [-0.877, -0.407, 0.131, 0.868]) {
        box(metal, cream, x, y + 1.179, 0.256, 0.073, 1.831, 0.135);
    }

    for (const x of [-0.864, -0.012, 0.864]) {
        box(metal, 0x50_54_59, x, top - 0.361, 0.485, 0.029, 0.741, 0.037);
    }

    box(metal, white, 0.495, y + 1.026, 0.298, 0.745, 0.088, 0.27);
    box(metal, zinc, 0.496, y + 0.593, 0.222, 0.665, 0.787, 0.049);
};
