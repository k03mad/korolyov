import * as T from 'three';

import {random, TAU} from '../../../../core/planar.js';

import {centralParkFlowerBeds} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const berries = [0xa6_10_3b, 0xcd_20_39, 0xb6_15_31, 0xcb_22_43, 0xba_10_2a, 0xd2_29_39];
const rim = [0xe7_42_62, 0x97_27_31, 0xe0_31_39, 0xc4_1c_61, 0xaf_23_40];
const silver = [0xaa_c0_9f, 0x9c_ad_85, 0xcf_d4_be, 0xab_b3_8a];
const leaf = [0x47_70_38, 0x30_53_32, 0x65_7e_35, 0x50_6c_2c, 0x49_61_32];

// flower clusters share a greyscale mask. Leaf colour is kept independent below it
const posy = builder => {
    const m = builder.graphic('клумбы · соцветия', 172, 127, (ctx, w, h) => {
        const r = random(641_947);

        const petal = (x, y, a, l, d, col) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.ellipse(x, y, l, d, a, 0, TAU);
            ctx.fill();
        };

        for (let i = 0; i < 42; i++) {
            const a = i / 42,
                x = w * (a * 0.827 + 0.079),
                y = h * (0.24 + 0.32 * (2 * a - 1) ** 2 + r() * 0.431);

            const n = 7 + r() * 8;
            const k = Math.trunc(108 + y * 0.35 + r() * 81);

            for (let j = 0; j < 5; j++) {
                const d = (TAU * (j + 0.317)) / 5;

                petal(
                    x + 0.54 * n * Math.cos(d),
                    y + 0.51 * n * Math.sin(d),
                    d,
                    n * 0.621,
                    n * 0.418,
                    `rgb(${k},${k},${k - 6})`,
                );

                petal(
                    x + n * 0.664 * Math.cos(d),
                    y + 0.586 * n * Math.sin(d) - 2,
                    d,
                    n * 0.497,
                    n * 0.289,
                    'rgba(255,255,255,.43)',
                );
            }

            petal(x, y, 0, 2.4, 2.4, '#ffe8b5');
        }
    });

    m.alphaTest = 0.409;
    m.emissiveIntensity = 0.01;
    m.side = T.DoubleSide;
    m.userData.shadow = false;
    return m;
};

const star = (builder, x, y, z, r, angle) => {
    const {rod, metal, matte} = builder;
    const starRim = 0xbe_14_23;
    const lip = 0xf0_3b_3b;

    const point = (i, d, k = 0) => {
        const a = i * PI * 0.2;
        const radius = r * (i % 2 ? 0.429 : 1) - k;
        return [radius * Math.sin(a), radius * Math.cos(a), d];
    };

    builder.pose(x, y, z, angle, () => {
        for (let j = 0; j < 10; j++) {
            const a = point(j, -0.106),
                b = point(j + 1, -0.106),
                u = point(j, 0.106),
                v = point(j + 1, 0.106);

            builder.skin(metal, 0x90_14_20, [
                [a, b],
                [u, v],
            ]);

            rod(matte, starRim, a, b, r * 0.085, 0.051);
            rod(matte, lip, u, v, r * 0.104, 0.048);
        }

        for (const s of sides) {
            rod(
                metal,
                0x50_36_30,
                [s * 0.319, -r * 0.693, 0],
                [s * 0.337, -r * 1.034, 0],
                0.042,
                0.042,
            );
        }
    });
};

const dove = (builder, x, y, z, a, h) => {
    const {matte} = builder;
    const white = 0xff_f9_ea;

    builder.pose(
        x,
        y,
        z,
        a,
        () => {
            builder.rod(builder.metal, 0x7d_82_67, [0, -0.911, 0], [0, 0.194, 0], 0.024);
            builder.orb(matte, white, 0, 0.065, 0, 0.274, 0.101, 0.112, 8);
            builder.orb(matte, white, 0.234, 0.156, 0.013, 0.095, 0.086, 0.093, 7);
            builder.rod(matte, 0xca_85_46, [0.293, 0.151, 0], [0.387, 0.136, 0], 0.044);

            builder.skin(matte, 0xf1_eb_da, [
                [
                    [-0.429, 0.019, 0.16],
                    [-0.456, 0.01, -0.16],
                ],
                [
                    [-0.176, 0.068, 0.04],
                    [-0.19, 0.062, -0.037],
                ],
            ]);

            for (const s of sides) {
                builder.skin(matte, white, [
                    [
                        [-0.159, 0.063, s * 0.073],
                        [0.123, 0.091, s * 0.094],
                    ],
                    [
                        [-0.204, 0.251, s * 0.173],
                        [0.061, 0.34, s * 0.194],
                    ],
                    [
                        [-0.347, 0.44, s * 0.338],
                        [0.064, 0.419, s * 0.317],
                    ],
                    [
                        [-0.489, 0.536, s * 0.463],
                        [-0.093, 0.509, s * 0.438],
                    ],
                ]);

                for (let j = 0; j < 4; j++) {
                    builder.rod(
                        matte,
                        white,
                        [-0.262 + j * 0.071, 0.397, 0.291 * s],
                        [-0.521 + j * 0.103, 0.584 - j * 0.015, 0.52 * s],
                        0.078,
                        0.034,
                    );
                }
            }
        },
        h,
        0,
        0.176,
    );
};

const lattice = (builder, x, z) => {
    const y = builder.ground(x, z);
    star(builder, x, y + 1.673, z, 1.512, -0.184);
    star(builder, x - 2.013, y + 0.941, z + 1.714, 0.875, 0.242);
    star(builder, x + 2.012, y + 0.891, z - 1.715, 0.814, -0.31);
    builder.level(151);

    for (const [u, v, h, a] of [
        [-1.254, 0.223, 0.97, 0.45],
        [-1.85, -1.471, 0.934, -1.06],
        [0.676, -1.775, 0.817, -3.04],
        [1.731, 0.621, 1.127, -0.19],
        [1.146, 1.932, 0.814, -2.61],
        [0.143, 1.548, 1.578, 0.328],
        [-0.816, -1.173, 1.414, 2.957],
    ]) {
        dove(builder, x + u, y + h, z + v, a, h * 0.679);
    }

    builder.level();
};

const palette = (u, v, k, edge) => {
    const d = Math.abs(u),
        s = Math.abs(v - Math.round(v));

    if (edge < 0.326) {
        return rim;
    }

    const diagonal = d + 1.967 * s;

    if (k === 1) {
        const t = Math.sin(6.283 * v);

        if (Math.abs(u + t * 0.502) < 0.245) {
            return berries;
        }

        if (Math.abs(u - t * 0.512) < 0.181) {
            return rim;
        }

        if (d > 0.629 && s < 0.233) {
            return silver;
        }

        return leaf;
    }

    if (k === 2) {
        if (d < 0.334 && s < 0.293) {
            return rim;
        }

        if (Math.abs(d - 0.413 - Math.cos(6.283 * v) * 0.193) < 0.173) {
            return berries;
        }

        return d > 0.642 ? silver : leaf;
    }

    if (diagonal < 0.283) {
        return silver;
    }

    if (diagonal < 0.679) {
        return berries;
    }

    if (diagonal > 1.625) {
        return rim;
    }

    return d < 0.714 ? silver : leaf;
};

const bank = (builder, x, a, b, w, k, mask) => {
    const {w: world, box, matte, level, ground} = builder;
    const rnd = random(714_713 + Math.floor(a));
    const l = a - b;
    const mid = (b + a) * 0.5;
    const tilt = Math.atan((ground(x, b) - ground(x, a)) / l);
    const base = (ground(x, b) + ground(x, a)) * 0.5;
    const y = (u, v) => base - (v - mid) * tilt + u * 0.0028;
    box(matte, 0x49_38_28, x, base - 0.023, mid, w + 0.061, 0.226, l, 0, tilt);

    for (const d of sides) {
        box(
            builder.concrete,
            0xa0_a0_92,
            x + d * (w * 0.5 + 0.047),
            base + 0.018,
            mid,
            0.137,
            0.17,
            l,
            0,
            tilt,
        );

        const z = mid + d * l * 0.5;
        box(builder.concrete, 0x9d_9c_97, x, y(0, z) + 0.021, z, w + 0.217, 0.186, 0.161);
    }

    box(matte, 0x39_4e_23, x, base + 0.105, mid, w - 0.038, 0.165, l - 0.078, 0, tilt);
    const dy = world.quality === 0 ? 0.504 : 0.349;
    const n = Math.floor(w / dy);
    const m = Math.floor(l / dy);
    const loops = Math.max(2, Math.round(l / 8.321));

    for (let j = 0; j < m; j++) {
        for (let i = 0; i < n; i++) {
            const u = ((i + 0.5 + rnd() * 0.463 - 0.2315) / n - 0.5) * w;
            const v = a - ((j + 0.377 + 0.246 * rnd()) * l) / m;
            const edge = Math.min(v - b, a - v, w * 0.5 - Math.abs(u));
            const group = palette((u / w) * 2, ((v - b) / l - 0.5) * loops, k, edge);
            const tint = group[Math.floor(rnd() * group.length)];
            const t = y(u, v) + 0.207 + rnd() * 0.083;
            const height = dy * (group === leaf ? 0.74 : 0.963) * (rnd() * 0.45 + 0.709);
            const rot = rnd() * PI * 2;
            const scale = dy * (1.448 + rnd() * 0.633);
            builder.panel(mask, tint, x + u, t, v, scale, scale * 0.917, rot, -1.129);

            if (world.quality && rnd() > 0.223) {
                level(157);

                builder.panel(
                    mask,
                    tint,
                    x + u,
                    t + 0.047,
                    v,
                    dy * 1.631,
                    height,
                    rot + 1.363,
                    -0.279,
                );

                if (group !== leaf) {
                    builder.panel(
                        mask,
                        leaf[i % 5],
                        x + u,
                        t - 0.025,
                        v,
                        dy * 1.787,
                        height * 0.719,
                        rot + 0.329,
                        0.196,
                    );
                }

                level();
            }
        }
    }
};

export const buildCentralParkFlowerBeds = builder => {
    const mask = posy(builder);

    for (const [x, a, b, w, k] of centralParkFlowerBeds) {
        bank(builder, x, a, b, w, k, mask);
    }

    lattice(builder, 0.133, -61.347);
};
