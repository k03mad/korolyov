import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildGlassRoof,
    buildGlassRibbon,
    getCumulativeLengths,
} from '../../../../../city/architecture/curtain-wall.js';

import {radialTowerPosition, RADIAL_SLAB_TOP} from './house-28a-plan.js';

const {PI} = Math;
const butter = 0xee_df_b8;
const white = 0xf2_ee_e6;
const metal = 0xa7_9e_94;
const lip = 0xbe_b9_ae;
const r = 14.025;
const bay = 7.933;
const diagonal = (r + bay) * Math.SQRT1_2;
const corner = (r - bay) * Math.SQRT1_2;
const pane = {tile: wallFinish.painted, color: butter};
const h = 2.962;
const base = RADIAL_SLAB_TOP - 0.038;
const levels = 19;
const eaves = base + levels * h;
const row = i => base + h * i;

const arc = (x, w, depth, bow, step = 6) => {
    const u = w * 0.5;
    const rad = (u * u + bow * bow) / (2 * bow);
    const angle = Math.asin(u / rad);

    return Array.from({length: step + 1}, (_, i) => {
        const a = angle * ((i * 2) / step - 1);
        return [x + rad * Math.sin(a), depth + rad * (Math.cos(a) - 1) + bow];
    });
};

const edge = (builder, points, y, v, tint) => {
    const d = getCumulativeLengths(points);
    const path = pathHeight => points.map(([x, z], i) => [x, pathHeight, z, d[i], pathHeight]);
    builder.skin(builder.matte, tint, [path(y), path(v)]);
};

// a stack wraps in a single curve so that window reflections follow its sweep
const gallery = (builder, points, from, to, n, seed) => {
    const a = row(from),
        b = row(to),
        w = points.at(-1)[0] - points[0][0];

    const line = [[points[0][0], -0.018], ...points, [points.at(-1)[0], -0.018]];
    const deep = w > 6;

    buildGlassRibbon(builder, line, a, b, {
        rows: to - from,
        n,
        unit: deep ? 4 : n,
        recess: 0.672,
        tint: white,
        seed,
        home: true,
    });

    const strip = path => line.map(([x, z]) => [x, path, z]);
    const flat = path => line.map(([x]) => [x, path, -0.025]);

    builder.skin(builder.matte, deep ? 0xa6_97_83 : 0xbe_b7_a7, [
        flat(a - 0.098),
        strip(a - 0.098),
    ]);

    builder.skin(builder.metal, lip, [strip(b + 0.055), flat(b + 0.055)]);
    const sill = line.map(([x, z]) => [x, z + 0.047]);
    edge(builder, sill, a - 0.136, a + 0.079, deep ? lip : metal);
    edge(builder, sill, b - 0.141, b + 0.072, white);

    if (deep) {
        const v = line.map(([x, z]) => [x, z + 0.079]);
        edge(builder, v, a + 0.041, a + 0.177, white);
        edge(builder, v, b - 0.186, b - 0.097, metal);
    }

    builder.level(347);

    for (let i = from + 1; i < to; i++) {
        const y = row(i);
        edge(builder, sill, y - 0.034, y + 0.027, 0xb7_b5_b3);
    }

    builder.level();
};

const beds = (builder, start, count, k) => {
    const span = {...pane, base: row(start), h, rows: count, height: 1.518};

    for (const s of [-1, 1]) {
        buildElevation(builder, {
            ...span,
            x: s * 1.401,
            w: 2.814,
            width: 1.681,
            seed: k + start * 0.214 + s * 0.314,
        });

        const x = 3.963 * s;
        const seed = k + start * 0.173 + s * 0.343;
        buildElevation(builder, {...span, w: 2.336, x, width: 0});
        gallery(builder, arc(x, 2.296, 0.057, 0.612, 6), start, start + count, 5, seed);

        if (count < 5) {
            continue;
        }

        for (const i of [1, 6]) {
            if (Math.sin(k * 61 + s * 4.137 + i) > -0.341) {
                const y = row(start + i) + 0.336;
                buildCondenser(builder, s * 2.194, y, 0.044, -s, 0.783);
            }
        }
    }
};

const broadFace = (builder, k) => {
    for (const s of [-1, 1]) {
        const x = (bay + 5.106) * 0.5 * s;

        buildElevation(builder, {
            ...pane,
            x,
            w: bay - 5.096,
            base,
            h,
            rows: levels,
            width: 1.583,
            height: 1.559,
            seed: k + 0.108 * s,
        });

        builder.box(
            builder.matte,
            0xe5_d6_ad,
            bay * s,
            base + levels * h * 0.5,
            0.014,
            0.078,
            levels * h,
            0.06,
        );
    }

    beds(builder, 0, 3, k);
    beds(builder, 6, 10, k);

    for (const start of [3, 16]) {
        const points = arc(0, 10.231, 0.453, 1.022, 16);
        gallery(builder, points, start, start + 3, 17, k + 0.1661 * start);

        for (const s of [-1, 1]) {
            const x = 4.66 * s,
                z = 0.293;

            builder.box(
                builder.concrete,
                0xa6_9b_85,
                x,
                row(start) - 0.14,
                z,
                0.509,
                0.254,
                0.877,
                0,
                0.098,
            );
        }
    }

    for (const [x, i] of [
        [5.711, 8],
        [-5.734, 1],
        [-5.774, 12],
        [5.763, 4],
        [5.926, 13],
    ]) {
        if (Math.cos(i * 3.726 + k * 11) > -0.318) {
            buildCondenser(builder, x, row(i) + 0.341, 0.021, -1, 0.879);
        }
    }

    builder.box(builder.matte, butter, 0, eaves + 0.047, 0, bay * 2 + 0.071, 0.371, 0.181);
};

const cornerFace = (builder, k) => {
    const w = 2 * corner;
    buildElevation(builder, {...pane, base, h: eaves - base + 0.045, w: w + 0.021, width: 0});
    gallery(builder, arc(0, 4.323, 0.094, 0.355), 0, levels, 6, k);

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            butter,
            s * 2.168,
            base + levels * h * 0.5,
            0.052,
            0.123,
            levels * h,
            0.167,
        );

        builder.box(
            builder.matte,
            0xcb_bb_98,
            s * 2.283,
            base + levels * h * 0.5,
            0.033,
            0.081,
            levels * h,
            0.092,
        );
    }
};

const vent = (builder, z) => {
    const {box, metal: builderMetal} = builder;
    const sill = eaves + 0.831;
    const line = Array.from({length: 13}, (_, i) => (PI * i) / 12);

    const arch = (radius, d) =>
        line.map(a => [Math.cos(a) * radius, sill + Math.sin(a) * radius, z + d]);

    builder.skin(builderMetal, 0x77_29_27, [arch(0.618, -1.025), arch(0.618, 0.026)]);
    builder.skin(builderMetal, 0xeb_d2_b5, [arch(0.644, 0.047), arch(0.462, 0.047)]);

    builder.skin(builder.matte, 0x38_25_27, [
        arch(0.473, 0.033),
        line.map(() => [0, sill, z + 0.033]),
    ]);

    box(builderMetal, 0xc4_85_6c, 0, sill - 0.022, z, 1.396, 0.138, 0.093);

    for (let j = -1; j < 2; j++) {
        box(builderMetal, 0x80_59_4b, j * 0.247, sill + 0.212, z + 0.067, 0.052, 0.445, 0.069);
    }
};

const hip = 4.656;
const top = eaves + hip;
const red = 0xb7_4a_41;
const copper = 0x9b_37_2e;

const capRing = (c, d) => [
    [-d, c],
    [d, c],
    [c, d],
    [c, -d],
    [d, -c],
    [-d, -c],
    [-c, -d],
    [-c, d],
];

const attic = (builder, narrow) => {
    const half = narrow ? corner : bay;
    const low = narrow ? eaves + 2.367 : eaves + 0.012;
    const over = narrow ? 0.336 : 0.196;
    const width = half + (narrow ? 0.11 : 0.093);

    const outward = (x, y) =>
        (narrow ? 0 : 1.379 * Math.max(0, 1 - (x / 5.471) ** 2)) * (1 - y * 0.82);

    const a = (x, y) => [
        x * (1 - 0.0736 * y),
        low + (top - low) * y,
        over - (narrow ? 1.748 : 1.254) * y + outward(x, y),
    ];

    const ring = (y, delta = 0) =>
        Array.from({length: narrow ? 5 : 21}, (_, i) => {
            const x = ((i / (narrow ? 4 : 20)) * 2 - 1) * width;
            const [u, innerHeight, v] = a(x, y);
            return [u, innerHeight, v + delta, i, innerHeight];
        });

    const {box, metal: builderMetal} = builder;
    builder.skin(builderMetal, red, [ring(0), ring(0.827), ring(1)]);
    builder.skin(builderMetal, copper, [ring(0, 0.061), ring(0.044, 0.067)]);
    builder.skin(builderMetal, copper, [ring(0.973, 0.038), ring(1, 0.053)]);
    builder.skin(builder.matte, 0x61_32_31, [ring(0).map(([x, y]) => [x, y, -0.47]), ring(0)]);

    for (const s of [-1, 1]) {
        const x = s * width;

        builder.skin(
            builderMetal,
            copper,
            [
                [a(x, 0), a(x, 1)],
                [
                    [x, low, -1.63],
                    [x * 0.903, top, -2.496],
                ],
            ],
            s < 0,
        );

        if (narrow) {
            const u = x - 0.091 * s;
            const b = low - 2.54;

            builder.skin(
                builderMetal,
                red,
                [
                    [
                        [u, b, -2.763],
                        [u, b, 0.102],
                    ],
                    [
                        [u, low, -0.798],
                        [u, low, 0.102],
                    ],
                ],
                s > 0,
            );
        }
    }

    builder.level(613);
    const n = narrow ? 14 : 28;

    for (let j = 1; j < n; j++) {
        const x = ((j / n) * 2 - 1) * width;
        const v = [a(x, 0.028), a(x, 0.981)];

        for (const pt of v) {
            pt[2] += 0.041;
        }

        builder.line(builderMetal, copper, v, 0.043, 0.077);
    }

    builder.level();

    if (narrow) {
        buildElevation(builder, {
            ...pane,
            w: half * 2 + 0.052,
            base: eaves - 0.035,
            h: 2.433,
            width: 0,
        });

        buildGlassRibbon(
            builder,
            [
                [-1.954, 0.078],
                [1.954, 0.078],
            ],
            eaves + 0.17,
            low - 0.088,
            {n: 5, rows: 1, lift: true, tint: white},
        );

        for (const s of [-1, 1]) {
            box(builder.matte, white, 2.01 * s, eaves + 1.213, 0.094, 0.134, 2.419, 0.242);
            box(builder.matte, butter, 2.336 * s, eaves + 1.205, 0.072, 0.44, 2.345, 0.169);
        }

        box(builderMetal, white, 0, eaves + 0.113, 0.114, 4.287, 0.193, 0.227);
    } else {
        vent(builder, 1.591);
    }
};

export const buildRadialTower = builder => {
    builder.pose(radialTowerPosition.x, 0, radialTowerPosition.z, radialTowerPosition.a, () => {
        const ring = capRing(14.381, 8.107);
        const loop = [...ring, ring[0]];
        const underside = loop.map(([x, z]) => [x, base - 0.221, z]);
        const lower = loop.map(([x, z]) => [x, base + 0.051, z]);

        builder.skin(builder.concrete, 0xa2_97_8b, [
            underside.map(() => [0, base - 0.221, 0]),
            underside,
        ]);

        builder.skin(builder.concrete, lip, [underside, lower]);
        buildGlassRoof(builder, capRing(12.961, 7.27), top + 0.046, 0.172, 0xa9_49_3a, 0x9b_44_3c);

        for (let i = 0; i < 8; i++) {
            const a = (i * PI) / 4;
            const offset = i % 2 ? diagonal : r;
            const k = 0.731 + i * 0.2597;

            builder.pose(-Math.sin(a) * offset, 0, Math.cos(a) * offset, a, () => {
                if (i % 2) {
                    cornerFace(builder, k);
                } else {
                    broadFace(builder, k);
                }

                attic(builder, i % 2);
            });
        }

        builder.box(builder.metal, 0x99_46_38, 2.787, top + 0.248, -1.423, 4.923, 0.448, 2.911);
        builder.drum(builder.metal, 0x60_47_45, -3.44, top + 0.85, 1.192, 0.067, 1.882, 0.029, 7);
    });
};
