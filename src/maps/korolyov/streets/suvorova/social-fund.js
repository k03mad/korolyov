import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';

import {suvorovaGardenLights} from './block-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const sienna = 0xc7_66_4e;
const dark = 0x9c_46_35;
const grey = 0x96_94_8d;
const pale = 0xde_d7_c7;
const bronze = 0x9c_90_78;
const steel = 0x54_4e_49;
const lime = 0xd6_cb_b6;
const sky = 0x16_4f_94;
const gun = 0x37_3d_40;

const wing = [
    [-2.709, 2.48],
    [1.41, 2.45],
    [1.41, -3.882],
    [-13.891, -3.882],
    [-13.891, 1.688],
    [-26.555, 1.688],
    [-26.555, -27.233],
    [-0.303, -27.233],
    [-0.303, -14.203],
    [14.201, -14.203],
    [14.201, 1.574],
    [26.554, 1.574],
    [26.554, 27.28],
    [-2.709, 27.28],
];

// the brass mullions of the two glazed entrances meet in a semicircular fan
const foyer = (builder, x, z, width, landing, main) => {
    const {pose, box, metal, matte, rod, line, level} = builder;

    pose(x, landing, z, 0, () => {
        const r = width * 0.387;

        buildShopBay(builder, 0, 0.06, width, 0, 7.238, {
            n: 6,
            id: 1,
            sill: 0,
            door: 2,
            leaves: 2,
            frame: bronze,
            doorFrame: pale,
            transom: 2.331,
            depth: 3.109,
        });

        const bar = (barX, y, w, h, tint = bronze) => box(metal, tint, barX, y, 0.177, w, h, 0.073);
        bar(0, 3.027, width, 0.091);
        bar(0, 5.189, width, 0.11);
        const arc = [];

        for (let i = 0; i <= 26; i++) {
            arc.push([Math.cos((PI * i) / 26) * r, 5.189 + Math.sin((PI * i) / 26) * 1.753, 0.192]);
        }

        line(metal, pale, arc, 0.076, 0.073, 5);
        level(153);

        for (const s of [-1, 1]) {
            rod(metal, pale, [0, 5.188, 0.192], [s * r * 0.706, 6.432, 0.19], 0.061, 0.05);

            for (let j = 0; j < 4; j++) {
                bar(s * (0.313 + 0.498 * j), 4.09, 0.025, 2.021, pale);
            }

            box(matte, 0xf5_c6_2c, s * 0.5, 1.36, 0.231, 0.146, 0.159, 0.017);
        }

        level();

        if (!main) {
            return;
        }

        const sign = builder.graphic(
            'СФР · Суворова, 19А',
            1024,
            180,
            ctx => {
                ctx.fillStyle = '#19488b';
                ctx.fillRect(0, 0, 1024, 180);
                ctx.strokeStyle = '#e2d4a9';
                ctx.lineWidth = 3;
                ctx.strokeRect(4, 4, 1016, 172);

                const wave = (a, b, color) => {
                    ctx.beginPath();
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 16;
                    ctx.arc(a, b, 24, 0.25 * PI, 2.04 * PI);
                    ctx.stroke();
                };

                wave(65, 90, '#fffaf1');
                wave(102, 90, '#49afeb');
                wave(139, 90, '#e85058');
                ctx.textAlign = 'center';
                ctx.fillStyle = '#fff9da';
                ctx.font = 'bold 54px Arial';
                ctx.fillText('СОЦИАЛЬНЫЙ ФОНД РОССИИ', 585, 84, 790);
                ctx.font = 'bold 27px Arial';
                ctx.fillText('КЛИЕНТСКАЯ СЛУЖБА В Г. КОРОЛЁВЕ', 585, 131, 761);
            },
            true,
        );

        box(metal, sky, 0, 7.932, 1.397, 5.274, 0.988, 0.108);
        builder.panel(sign, 0xff_ff_ff, 0, 7.93, 1.459, 5.197, 0.923);
        box(matte, sky, 2.586, 1.721, 1.39, 0.528, 0.932, 0.081);

        for (let i = 0; i < 5; i++) {
            box(metal, pale, 2.586, 1.94 - 0.096 * i, 1.447, i ? 0.338 : 0.201, 0.026, 0.015);
        }

        for (const s of [-1, 1]) {
            box(metal, steel, s * 2.113, 8.612, 1.719, 0.08, 0.081, 0.67);
            box(metal, gun, s * 2.113, 8.59, 2.006, 0.348, 0.151, 0.221, 0, -0.394);
        }
    });
};

const grilles = (builder, x, z, count, spacing, w = 1.394) => {
    const {box, metal, level} = builder;
    level(140);

    for (let i = 0; i < count; i++) {
        const u = x + (i - (count - 1) * 0.5) * spacing;

        for (let j = 0; j <= 7; j++) {
            box(metal, pale, u + ((j - 3.5) * w) / 7, 3.08, z, 0.024, 1.859, 0.033);
        }

        for (const h of [2.242, 3.396, 3.888]) {
            box(metal, grey, u, h, z + 0.002, w + 0.137, 0.038, 0.045);
        }
    }

    level();
};

const wingWall = (builder, i, w) => {
    const {box, matte, metal, brick, level} = builder;

    const leaf = (x, len, n, seed, pair = false) => {
        buildElevation(builder, {
            w: len,
            x,
            base: 1.168,
            h: 3.768,
            rows: 2,
            z: 0.011,
            n,
            seed,
            tile: wallFinish.brick,
            color: sienna,
            kind: wallStyle.flat,
            width: n ? 1.412 : 0,
            height: 1.776,
        });

        if (!n) {
            return;
        }

        grilles(builder, x, 0.107, n, len / n);

        if (pair) {
            for (const y of [3.616, 7.384]) {
                buildElevation(builder, {
                    w: 1.007,
                    x,
                    base: y - 1.239,
                    h: 2.367,
                    z: 0.117,
                    n: 1,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: lime,
                });

                box(metal, pale, x, y + 1.179, 0.092, 1.063, 0.054, 0.148);
            }
        }
    };

    box(matte, 0x78_77_77, 0, 0.453, 0.024, w + 0.012, 1.41, 0.174);
    box(brick, dark, 0, 1.194, 0.012, w + 0.021, 0.102, 0.164);
    box(metal, steel, 0, 9.209, 0.027, w + 0.209, 0.105, 0.211);

    buildElevation(builder, {
        w,
        base: 8.7,
        h: 0.477,
        z: 0.038,
        width: 0,
        tile: wallFinish.brick,
        color: sienna,
    });

    if (i === 2) {
        leaf(-5.557, 4.113, 1, 0.43);
        leaf(4.898, 3.267, 1, 0.51);

        for (const x of [-3.139, 2.309]) {
            box(brick, sienna, x, 5.386, 0.719, 0.656, 8.483, 1.347);
            box(metal, steel, x, 9.643, 0.761, 0.727, 0.092, 1.467);
        }

        box(brick, sienna, -0.415, 9.082, 0.718, 5.823, 1.126, 1.273);
        box(metal, steel, -0.415, 9.645, 0.762, 5.836, 0.103, 1.423);
        foyer(builder, -0.415, 0, 4.792, 1.237, true);
        return;
    }

    if (i === 1) {
        foyer(builder, 0.235, 0, 4.353, 1.237, false);

        for (const s of [-1, 1]) {
            box(brick, sienna, 0.235 + s * 2.472, 5.23, 0.186, 0.545, 8.364, 0.426);
        }

        return;
    }

    if (i === 0 || i === 3 || i === 8) {
        leaf(0, w, Math.floor(w / 4.051), 0.636);
        return;
    }

    const count = Math.max(2, Math.round(w / 6.307)),
        pitch = w / count;

    for (let j = 0; j < count; j++) {
        const x = (j - (count - 1) * 0.5) * pitch;
        leaf(x, pitch - 0.019, 2, 0.351 + i * 0.118 + j * 0.031, true);
        box(brick, dark, x, 9.356, 0.087, 1.814, 0.612, 0.428);
        box(metal, steel, x, 9.688, 0.073, 1.885, 0.066, 0.519);
    }

    for (const s of [-1, 1]) {
        const x = s * (w * 0.5 - 0.492);
        box(brick, lime, x, 7.643, 0.041, 0.833, 3.108, 0.178);
        box(brick, lime, x, 8.443, 0.044, 1.045, 1.528, 0.177);
        level(211);

        builder.rod(
            metal,
            0x92_51_41,
            [x - s * 0.603, 0.231, 0.19],
            [x - s * 0.603, 9.18, 0.19],
            0.103,
            0.103,
            7,
        );

        level();
    }
};

const approach = builder => {
    const {box, brick, concrete, metal, lamp, light, rod, level, ground, matte} = builder;
    const y = 1.237;
    const low = ground(-8.66, 4.279) - 0.061;
    const dy = (y - low) / 7;
    box(concrete, grey, -6.236, 0.393, -0.939, 15.28, 1.661, 6.215);
    box(builder.granite, 0xb5_b0_a8, -6.231, y - 0.072, -0.865, 15.188, 0.144, 6.321);

    for (let i = 0; i < 7; i++) {
        const h = y - i * dy,
            z = 2.432 + 0.337 * i;

        box(concrete, grey, -8.792, h * 0.5 - 0.324, z, 6.922, h + 0.648, 0.347);
        box(builder.granite, 0xc0_be_ba, -8.792, h - 0.041, z + 0.009, 6.98, 0.089, 0.37);
    }

    for (const s of [-1, 1]) {
        const u = -8.792 + s * 3.679;
        box(concrete, grey, u, 0.274, 3.316, 0.381, 1.929, 2.661);
        box(metal, pale, u, 1.277, 3.3, 0.416, 0.063, 2.698);
    }

    level(201);

    for (const u of [-12.141, -9.084, -6.643, -5.451]) {
        for (const v of [0.684, 2.537, 4.199]) {
            const h = y + Math.min(0, ((2.432 - v) / 0.337) * dy);
            rod(metal, pale, [u, h - 0.236, v], [u, h + 0.921, v], 0.056, 0.056, 6);
        }

        for (const h of [0.484, 0.916]) {
            builder.line(
                metal,
                pale,
                [
                    [u, y + h, 0.681],
                    [u, y + h, 2.523],
                    [u, low + dy + h, 4.21],
                    [u, low + dy + h, 4.62],
                ],
                0.055,
                0.052,
                6,
            );
        }
    }

    level();
    // the access ramp follows the inside face of the south wing
    const up = -4.089;
    const end = 17.59;
    const bottom = ground(up, end) - 0.076;
    const ramp = t => y + (bottom - y) * t;
    const rise = (u, v) => [u, ramp(v), 2.235 + v * (end - 2.235)];
    const slope = Math.atan2(y - bottom, end - 2.235);
    box(concrete, grey, up, ramp(0.5) - 0.383, 9.912, 1.823, 0.722, 15.487, 0, slope);
    box(matte, 0xa6_68_55, up, ramp(0.5) - 0.023, 9.912, 1.676, 0.028, 15.467, 0, slope);

    for (const s of [-1, 1]) {
        const u = up + 0.851 * s;
        box(concrete, grey, u, ramp(0.5) + 0.284, 9.914, 0.196, 0.609, 15.489, 0, slope);
        box(brick, 0xb5_75_5c, u, ramp(0.5) + 0.633, 9.928, 0.213, 0.178, 15.522, 0, slope);

        for (const h of [0.737, 0.991]) {
            const a = rise(u, 0),
                b = rise(u, 1);

            a[1] += h;
            b[1] += h;
            rod(metal, pale, a, b, 0.052, 0.054, 7);
        }

        level(195);

        for (let j = 0; j <= 9; j++) {
            const [x, t, z] = rise(u, j / 9);
            rod(metal, pale, [x, t + 0.58, z], [x, t + 0.98, z], 0.05, 0.05, 6);
        }

        level();
    }

    box(concrete, grey, -19.297, 0.483, 2.057, 13.269, 1.469, 0.912);

    for (let i = 0; i <= 8; i++) {
        box(metal, steel, -12.768 - i * 1.606, y + 0.435, 2.351, 0.052, 0.889, 0.052);
    }

    box(metal, steel, -19.192, y + 0.913, 2.351, 13.037, 0.086, 0.07);
    box(metal, steel, -19.192, y + 0.643, 2.351, 13.037, 0.045, 0.047);

    for (const u of [-11.912, -4.841]) {
        builder.drum(metal, 0x5b_57_50, u, y + 1.365, 1.774, 0.074, 2.731, 0.052, 9);
        builder.drum(metal, steel, u, y + 2.688, 1.774, 0.11, 0.342, 0.135, 9);
        builder.orb(lamp, light(0xff_ed_c9, 0.962), u, y + 3.038, 1.774, 0.239, 0.242, 0.239, 9, 6);
    }
};

const streetCorner = builder => {
    const {box, matte, metal, pose, level} = builder;

    pose(-2.708, 0, 15.682, half, () => {
        const sign = builder.graphic('Суворова · 19А', 640, 171, ctx => {
            ctx.fillStyle = '#f6f4eb';
            ctx.fillRect(0, 0, 640, 171);
            ctx.fillStyle = '#164986';
            ctx.textAlign = 'center';
            ctx.font = 'bold 39px Arial';
            ctx.fillText('улица', 203, 55);
            ctx.font = 'bold 66px Arial';
            ctx.fillText('СУВОРОВА', 207, 128, 387);
            ctx.font = 'bold 111px Arial';
            ctx.fillText('19А', 527, 126, 185);
        });

        box(metal, 0x40_59_87, 9.821, 4.674, 0.179, 2.813, 0.816, 0.098);
        builder.panel(sign, 0xff_ff_ff, 9.821, 4.677, 0.231, 2.74, 0.728);
        box(matte, grey, 6.027, 0.239, 1.127, 3.353, 0.618, 1.974);

        for (const u of [4.579, 7.497]) {
            builder.rod(metal, gun, [u, 2.68, 0.016], [u, 0.995, 2.276], 0.093, 0.073);
            box(metal, gun, u, 0.584, 2.277, 0.081, 1.006, 0.081);
        }

        box(metal, gun, 6.042, 1.842, 1.182, 3.182, 0.087, 2.907, 0, 0.644);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                0x56_55_58,
                6.042,
                1.078 + i * 0.317,
                2.214 - i * 0.413,
                3.195,
                0.078,
                0.073,
            );
        }

        level(160);
        box(metal, grey, 9.734, 5.302, 0.316, 0.044, 0.048, 0.571);
        box(metal, pale, 9.727, 5.359, 0.596, 0.219, 0.236, 0.465, 0.511, 0.263);
        level();
    });
};

export const buildSuvorovaSocialFund = builder => {
    for (const [x, z] of suvorovaGardenLights) {
        const y = builder.ground(x, z);
        builder.drum(builder.concrete, grey, x, y + 0.418, z, 0.169, 1.334, 0.134, 8);
        builder.drum(builder.metal, 0xb6_b8_b2, x, y + 2.139, z, 0.069, 2.286, 0.062, 8);
        builder.drum(builder.metal, gun, x, y + 3.3, z, 0.144, 0.281, 0.146, 8);

        builder.orb(
            builder.lamp,
            builder.light(0xff_ec_c4, 0.815),
            x,
            y + 3.659,
            z,
            0.263,
            0.263,
            0.263,
            10,
            7,
        );

        builder.drum(builder.metal, steel, x, y + 3.842, z, 0.201, 0.137, 0.063, 10);
    }

    buildArcadeShell(builder, wing, 9.217, sienna, (i, w) => wingWall(builder, i, w), 0x6a_65_61);
    approach(builder);
    streetCorner(builder);
    const {box, metal, brick, matte} = builder;
    box(brick, 0xb5_63_4c, -5.414, 9.716, -8.885, 13.994, 1.576, 7.876);
    box(metal, steel, -5.419, 10.527, -8.885, 14.197, 0.096, 8.135);

    for (const [x, z, r] of [
        [0.658, -3.04, 0.547],
        [3.77, -9.524, 0.353],
        [-17.42, -20, 0.449],
        [6.523, 17.92, 0.449],
        [9.235, 17.92, 0.49],
    ]) {
        builder.drum(brick, dark, x, 10.729, z, r, 3.188, r, 8);
        builder.drum(metal, steel, x, 12.328, z, r * 1.124, 0.195, r * 1.124, 8);
        builder.drum(matte, 0x58_45_3a, x, 12.864, z, r * 0.825, 1.016, r * 0.825, 8);

        for (let i = 0; i < 8; i++) {
            const a = (i * PI) / 4;

            box(
                metal,
                bronze,
                x + Math.cos(a) * r * 0.959,
                12.88,
                z + Math.sin(a) * r * 0.959,
                0.087,
                0.991,
                0.087,
            );
        }

        builder.drum(metal, steel, x, 13.51, z, r * 1.287, 0.351, r * 0.659, 8);
    }
};

export const buildSuvorovaYardGarages = (builder, building) => {
    const south = building.id === 2888;

    const loop = south
        ? [
              [36.1, -2.8],
              [-30.02, -2.85],
              [-30.12, 9.25],
              [-36.12, 9.3],
              [-36.16, -9.3],
              [36.16, -9.3],
          ]
        : [
              [-31.281, -3.95],
              [31.319, -3.95],
              [31.281, 3.95],
              [-31.319, 3.95],
          ];

    const paint = [
        0x67_59_55, 0x85_49_38, 0x62_6e_73, 0x5c_73_5c, 0x5e_49_3e, 0x75_50_49, 0x3c_47_4e,
    ];

    const top = south ? 3.248 : 3.116;

    buildArcadeShell(
        builder,
        loop,
        top,
        grey,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                h: top - 0.087 - y,
                base: y,
                z: 0.053,
                width: 0,
                tile: south ? wallFinish.whiteBrick : wallFinish.brick,
                color: south ? lime : sienna,
            });

            builder.box(builder.metal, gun, 0, top - 0.116, 0.017, w + 0.115, 0.232, 0.357);

            if (south ? i > 1 : i !== 2) {
                return;
            }

            const n = Math.max(2, Math.round(w / 3.577));

            const [u, v] = loop[i],
                [x, z] = loop[(i + 1) % loop.length];

            for (let j = 0; j < n; j++) {
                const d = (j + 0.5) / n;
                const at = w * (0.5 - d);
                const g = builder.ground(u + (x - u) * d, v + (z - v) * d);
                const tint = paint[(j * 5 + i) % paint.length];
                buildShutter(builder, at, 0.072, w / n - 0.381, g, 2.453, tint);
                builder.box(builder.metal, gun, at, g + 1.246, 0.188, 0.027, 2.397, 0.017);

                builder.box(
                    builder.metal,
                    steel,
                    at + 0.139,
                    g + 1.065,
                    0.205,
                    0.317,
                    0.063,
                    0.071,
                );

                builder.box(
                    builder.metal,
                    steel,
                    at,
                    g + 2.549,
                    0.236,
                    w / n - 0.173,
                    0.059,
                    0.464,
                    0,
                    0.104,
                );

                builder.level(138);
                builder.box(builder.matte, pale, at - 0.727, g + 1.967, 0.176, 0.294, 0.136, 0.021);
                builder.level();

                if (j % 4 === 2) {
                    builder.drum(
                        builder.metal,
                        grey,
                        at,
                        top + 0.292,
                        -1.06,
                        0.165,
                        0.761,
                        0.164,
                        7,
                    );
                }
            }
        },
        steel,
    );
};
