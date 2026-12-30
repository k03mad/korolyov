import {
    buildBalconies,
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {tracedWalls, casements, masonryStairs} from '../../buildings/facades/civic-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const honey = 0xd9_b4_81;
const sand = 0xe6_c6_98;
const terracotta = 0xaf_72_66;
const stone = 0x8e_67_60;
const basalt = 0x54_41_3c;
const white = 0xee_ea_e0;
const steel = 0x99_95_90;
const taupe = 0xb0_a5_99;
const ink = 0x39_34_35;
const first = 4.525;
const dy = 2.996;
const top = first + dy * 9;
const attic = top + 1.732;

const cornice = (builder, x, w, z, y, col = sand) => {
    buildElevation(builder, {
        w,
        x,
        z,
        base: y,
        h: 1.824,
        n: Math.max(1, Math.floor(w / 2.673)),
        width: 0.542,
        height: 0.612,
        tile: wallFinish.whiteBrick,
        color: col,
        seed: x * 0.017 + 0.733,
        kind: wallStyle.modern,
    });

    builder.box(builder.metal, basalt, x, y + 1.836, z - 0.051, w + 0.086, 0.131, 0.391);
};

// light stair towers separate the recessed red wings
const staircase = (builder, x, w, peaked, flags) => {
    const {box, metal, matte} = builder;
    const zz = 1.583;
    box(matte, sand, x, attic * 0.5, 0.752, w, attic, 1.595);

    for (const s of sides) {
        box(matte, honey, x + s * 0.395 * w, attic + 0.391, 0.099, w * 0.213, 0.895, 2.964);
    }

    const narrow = w * 0.551;
    const edge = (w - narrow) * 0.5;

    for (const s of sides) {
        buildElevation(builder, {
            w: edge,
            x: x + s * (w - edge) * 0.5,
            z: zz,
            base: 0,
            h: attic,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: honey,
        });
    }

    buildElevation(builder, {
        w: narrow,
        x,
        z: zz,
        base: 0.102,
        h: 5.483,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: honey,
    });

    buildElevation(builder, {
        w: narrow,
        x,
        z: zz,
        base: 5.562,
        h: 2.835,
        n: 3,
        rows: 2,
        width: 1.095,
        height: 2.627,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.transom,
        color: sand,
    });

    buildElevation(builder, {
        w: narrow,
        x,
        z: zz,
        base: 11.21,
        h: 1.354,
        n: 3,
        rows: 15,
        width: 1.047,
        height: 0.844,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.modern,
        color: honey,
        seed: 0.147 + x * 0.012,
    });

    cornice(builder, x, w, zz, top, honey);

    for (const [j, scale] of [1.035, 0.788, 0.574].entries()) {
        const y = attic + 0.476 + j * 0.602;
        box(matte, sand, x, y, 0.286, w * scale, 0.676, 2.632);
        box(metal, taupe, x, y + 0.347, 0.302, w * scale + 0.086, 0.076, 2.816);
    }

    // two metal doors and a shallow vaulted hood under the slot windows
    arch(builder, x, 4.631, 3.456, w * 0.384, 1.857, {
        rise: 0.876,
        fill: null,
        rim: basalt,
        width: 0.126,
        top: ink,
    });

    arch(builder, x, 3.682, 1.859, w * 0.317, 0.226, {
        rise: 0.813,
        fill: 0x35_36_39,
        rim: basalt,
        width: 0.143,
        top: null,
    });

    box(metal, basalt, x, 3.641, 1.772, w * 0.671, 0.148, 0.247);
    box(metal, steel, x, 3.84, 1.84, 0.086, 1.161, 0.098);

    for (const s of sides) {
        const u = x + s * w * 0.301;
        box(metal, basalt, u, 1.381, 1.67, 1.345, 2.55, 0.113);
        box(metal, s > 0 && peaked ? 0x2d_45_59 : 0x67_42_34, u, 1.376, 1.76, 1.107, 2.351, 0.079);
        box(metal, taupe, u - 0.473 * s, 1.283, 1.847, 0.058, 0.462, 0.056);
        box(builder.concrete, basalt, u, 0.026, 2.13, 1.587, 0.358, 1.159);
        box(metal, basalt, x + s * w * 0.409, 2.08, 1.47, 0.371, 4.323, 0.679);

        builder.rod(
            metal,
            basalt,
            [x + s * w * 0.397, 2.443, 1.776],
            [x + s * w * 0.34, 4.986, 1.765],
            0.236,
            0.274,
        );
    }

    box(metal, 0x80_63_3c, x, 3.024, 1.67, 2.264, 0.672, 0.093);

    if (flags) {
        for (const s of sides) {
            const u = x + s * 1.72;
            builder.rod(metal, steel, [u, 3.186, 1.861], [u + s * 0.67, 4.487, 3.063], 0.035);

            const palette =
                s < 0 ? [0xc7_2d_30, 0x22_4c_9a, white] : [0xe5_43_30, 0x88_42_37, 0xb3_21_20];

            for (let j = 0; j < 3; j++) {
                const a = [0, 0.312].map(v =>
                    Array.from({length: 6}, (_, i) => {
                        const d = j * 0.312 + v;

                        return [
                            u + s * (0.327 + d * 0.246 + 0.126 * Math.sin(i)),
                            3.79 + d * 0.683 - i * 0.185,
                            2.543 + d * 0.512 - 0.063 * i,
                        ];
                    }),
                );

                builder.skin(matte, palette[j], a);
                builder.skin(matte, palette[j], a.toReversed());
            }
        }
    }
};

const column = (builder, x, y) => {
    builder.drum(builder.matte, white, x, (y + 6.133) * 0.5, 1.647, 0.617, y - 9.342, 0.586, 14);
    builder.drum(builder.matte, 0xe0_ce_ba, x, y - 0.843, 1.647, 0.607, 1.689, 1.329, 4, PI * 0.25);
    builder.box(builder.concrete, taupe, x, y - 0.092, 1.586, 2.211, 0.181, 2.17);
    builder.box(builder.concrete, stone, x, 3.593, 1.231, 1.409, 8.046, 2.051);
    builder.box(builder.metal, basalt, x, 7.681, 1.367, 1.428, 0.181, 2.114);
    builder.drum(builder.matte, taupe, x, 7.872, 1.646, 0.717, 0.277, 0.653, 12);
};

const colonnade = (builder, x, w, seed, two) => {
    const {box, matte, metal} = builder;
    const n = Math.max(3, Math.round(w / 3.158));
    const rows = two ? 7 : 6;
    const y = first + rows * dy;

    casements(builder, x, 0.047, w, rows, {
        n,
        base: first,
        h: dy,
        width: 1.582,
        height: 1.725,
        tint: terracotta,
        kind: wallStyle.transom,
        tile: wallFinish.squares,
        cap: 0,
        plinth: 0,
        units: 0.097,
        seed,
    });

    for (const s of sides) {
        const u = x + s * (w * 0.5 - 0.134);
        box(matte, 0xcf_99_66, u, top * 0.5, 1.011, 0.396, top, 2.006);
        box(metal, basalt, u, 3.177, 1.196, 0.481, 6.273, 2.373);
    }

    const gap = 0.41,
        half = w * 0.5 - gap;

    for (const s of sides) {
        const u = x + s * w * 0.25;

        buildBalconies(builder, {
            x: u,
            z: 0.102,
            w: half,
            n: Math.ceil(n / 2),
            base: y,
            h: dy,
            rows: 9 - rows,
            depth: 1.925,
            seed: seed + s * 0.39,
            kind: wallStyle.loggia,
            tile: wallFinish.whiteBrick,
            color: sand,
            sides: false,
        });

        box(matte, stone, u, 3.091, 0.258, half + 0.151, 7.546, 0.388);

        buildElevation(builder, {
            x: u,
            z: 0.461,
            w: half + 0.192,
            base: -0.887,
            h: 5.279,
            width: 0,
            color: stone,
            tile: wallFinish.travertine,
        });

        for (let i = 0; i < Math.floor(n / 2); i++) {
            const v = u + ((i + 0.5) / Math.floor(n / 2) - 0.5) * (half - 0.359);

            buildShopBay(builder, v, 0.498, 1.815, 0.409, 3.102, {
                id: 5 + i,
                frame: taupe,
                sill: 0.647,
                n: 2,
                transom: 2.477,
            });
        }

        for (const h of [0.684, 0.951]) {
            box(matte, honey, u, h, 0.498, half, 0.077, 0.092);
        }

        box(builder.concrete, stone, u, 5.481, 1.051, half, 2.554, 2.175);

        buildShopBay(builder, u, 2.159, half - 0.757, 4.48, 2.112, {
            n: Math.floor(n * 0.703),
            id: 5,
            frame: white,
            sill: 0.33,
            transom: 1.753,
        });

        box(metal, basalt, u, 6.799, 1.81, half + 0.146, 0.099, 1.248);
    }

    box(matte, 0xc0_ad_8e, x, y - 0.044, 1.087, w - 0.104, 0.185, 2.114);
    box(matte, sand, x, (y + top) * 0.5, 1.984, 0.476, top - y, 0.658);
    column(builder, x, y);
    cornice(builder, x, w, 2.112, top);
    box(matte, sand, x, attic - 0.818, 1.024, w, 1.723, 2.133);
};

const corner = (builder, x, z, a) => {
    const {metal, matte, box} = builder;
    const r = 4.326;

    builder.pose(x, 0, z, a, () => {
        builder.drum(matte, honey, 0, 16.289, 0, r, 33.471, r, 12, PI / 12);
        builder.drum(metal, basalt, 0, 33.918, 0, r + 0.158, 0.116, r + 0.158, 16);
        builder.drum(matte, stone, 0, 2.181, 0, r + 0.11, 5.874, r + 0.11, 16);

        for (let j = -2; j <= 2; j++) {
            builder.pose(0, 0, 0, (j * PI) / 6, () => {
                const d = r + 0.052,
                    w = 2.352;

                const pane = (tint, base, n) => {
                    buildElevation(builder, {
                        w,
                        z: d,
                        base,
                        h: dy,
                        n: 1,
                        rows: n,
                        width: 1.586,
                        height: 1.74,
                        kind: wallStyle.transom,
                        tile: wallFinish.whiteBrick,
                        color: tint,
                        seed: 0.354 + j * 0.191,
                    });
                };

                pane(sand, first, 3);
                pane(honey, first + dy * 3, 6);

                for (const y of [first, first + dy * 3, top]) {
                    box(metal, basalt, 0, y, d, w + 0.046, 0.091, 0.192);
                }

                cornice(builder, 0, w, d, top);
                box(matte, stone, 0, 1.995, d - 0.05, w, 0.814 + first, 0.332);

                buildShopBay(builder, 0, d + 0.144, 1.649, 0.547, 3.124, {
                    n: 2,
                    id: 3,
                    sill: 0.428,
                    frame: taupe,
                });
            });
        }
    });
};

const kaskad = (builder, x) => {
    const {box, metal, drum} = builder;

    const sign = buildStoreStrips(builder, 'tsio2a', [
        ['КАСКАД', 'bfc2c3', '22457d', 'АБОНЕНТСКИЙ ОТДЕЛ', '900 92px Arial'],
    ]);

    builder.pose(x, 0, 0.041, 0, () => {
        for (const s of sides) {
            const u = s * 2.997;

            buildShopBay(builder, u, 0.233, 1.935, 0.908, 3.124, {
                frame: white,
                sill: 0.319,
                n: 2,
                id: 7,
            });

            drum(metal, 0xc3_bf_b6, s * 2.112, 2.678, 3.209, 0.271, 3.73, 0.266, 12);
            drum(metal, 0x5c_5b_5c, s * 2.112, 1.026, 3.209, 0.326, 0.247, 0.321, 12);

            for (const q of [-1, 1]) {
                box(metal, 0x82_69_46, u * 0.957 + q * 0.208, 2.714, 2.322, 0.066, 3.619, 0.064);
            }

            for (let i = 0; i < 7; i++) {
                builder.rod(
                    metal,
                    0x9d_79_51,
                    [u * 0.957 - 0.21, 1.189 + i * 0.432, 2.325],
                    [u * 0.957 + 0.21, 1.43 + i * 0.432, 2.325],
                    0.034,
                );

                builder.rod(
                    metal,
                    0x9d_79_51,
                    [u * 0.957 + 0.21, 1.43 + i * 0.432, 2.325],
                    [u * 0.957 - 0.21, 1.621 + i * 0.432, 2.325],
                    0.034,
                );
            }
        }

        drum(builder.concrete, stone, 0, 0.16, 0.096, 3.722, 1.524, 3.722, 24, 0, 1.136);
        drum(metal, 0x7d_77_74, 0, 4.446, 0.091, 4.311, 0.78, 4.311, 24, 0, 1.117);
        drum(metal, steel, 0, 4.873, 0.091, 4.346, 0.122, 4.346, 24, 0, 1.117);
        sign(0, 0, 4.555, 4.94, 3.729, 0.932);
        masonryStairs(builder, 0, 0.924, 2.967, 6, 3.996);

        buildShopBay(builder, 0.154, 0.302, 2.155, 0.939, 2.998, {
            leaves: 2,
            door: 0,
            n: 2,
            id: 5,
            frame: white,
        });

        box(metal, 0xb3_97_44, -1.653, 2.692, 0.319, 1.13, 0.584, 0.068);
    });
};

const street = (builder, i, w) => {
    const {box, matte, metal} = builder;
    const half = w * 0.5;
    box(matte, stone, 0, 1.949, 0.014, w, first + 1.025, 0.314);

    if (i === 2) {
        const span = (w - 31.57) * 0.5;

        for (const s of sides) {
            colonnade(builder, s * (span * 0.5 + 5.366), span, 0.414 + s * 0.173, true);
            staircase(builder, s * (half - 5.156), 10.332, s < 0, s < 0);
        }

        staircase(builder, 0, 10.793, true, false);
        addAddressPlate(builder, 'ЦИОЛКОВСКОГО', '2А', -half + 1.356, 3.798, 1.711);
    } else if (i === 1) {
        const left = -half + 9.486,
            right = half - 3.056;

        const streetWidth = right - left;

        for (const s of sides) {
            staircase(
                builder,
                s * (streetWidth * 0.5 - 4.183) + (right + left) * 0.5,
                8.441,
                false,
                false,
            );
        }

        colonnade(builder, (right + left) * 0.5, streetWidth - 16.71, 0.767, false);

        casements(builder, -half + 4.693, 0.25, 9.546, 9, {
            base: first,
            h: dy,
            width: 1.574,
            kind: wallStyle.transom,
            n: 3,
            tint: terracotta,
            tile: wallFinish.squares,
            units: 0.282,
            seed: 0.582,
            cap: 1.832,
            plinth: 0,
        });

        kaskad(builder, -half + 6.915);

        for (let j = 0; j < 6; j++) {
            const x = -half + 12.714 + 2.665 * j;
            builder.drum(metal, 0x65_76_8a, x, 2.019, 2.884, 0.267, 4.347, 0.258, 10);

            for (const y of [0.476, 1.253, 3.485, 4.054]) {
                builder.drum(metal, steel, x, y, 2.873, 0.342, 0.115, 0.353, 10);
            }
        }

        box(matte, stone, -half + 19.346, 4.657, 2.642, 14.772, 1.156, 1.083);
        box(metal, basalt, -half + 19.346, 5.274, 2.61, 14.845, 0.127, 1.186);
    } else {
        colonnade(builder, -3.112, w - 8.726, 0.119, true);
        staircase(builder, half - 3.913, 7.975, false, false);
        box(matte, basalt, half - 5.423, 2.118, 1.506, 3.965, 4.41, 1.306);
        buildShopBay(builder, half - 5.418, 2.197, 3.57, 0.189, 3.195, {n: 3, door: 1, id: 7});

        buildStoreStrips(builder, 'solo-tsio', [['СОЛО', '483737', 'fff2e1', 'салон красоты']])(
            0,
            half - 5.423,
            3.816,
            2.307,
            3.722,
            0.725,
        );
    }
};

const court = (builder, w, i) => {
    const {metal, matte, box} = builder;
    const end = i === 3 || i === 7;

    const n = Math.max(3, Math.round(w / 3.075)),
        pitch = w / n;

    casements(builder, 0, 0.075, w, 9, {
        width: 1.666,
        n,
        base: first,
        h: dy,
        seed: i * 0.868,
        cap: 1.82,
        tile: wallFinish.whiteBrick,
        tint: honey,
        kind: wallStyle.transom,
        units: 0.126,
        plinth: stone,
    });

    for (let j = 0; j < n; j++) {
        const u = (j + 0.5 - n * 0.5) * pitch;

        if (!end && j % 6 === 2) {
            const s = j % 12 === 2 ? 1 : -1;
            box(metal, 0x45_2a_24, u, 1.812, 0.134, 1.385, 2.251, 0.146);
            box(metal, steel, u + 0.517 * s, 1.63, 0.233, 0.061, 0.428, 0.079);

            arch(builder, u, 3.027, 1.984, 1.647, 1.859, {
                rim: basalt,
                fill: null,
                top: 0x96_88_74,
                width: 0.043,
                rise: 0.661,
            });

            masonryStairs(builder, u, 0.713, 0.152, 5, 2.262);
            buildRainPipe(builder, u - pitch * 0.46, top, 0.266, 0.319);
        } else {
            buildShopBay(builder, u, 0.146, 1.827, 0.681, 2.86, {
                n: 2,
                id: (j % 3) + 4,
                frame: white,
                sill: 0.513,
                transom: 2.325,
            });

            if (end || j % 3 === 0) {
                continue;
            }

            const d = j % 4 === 0 ? 1.342 : 0.841;

            buildBalconies(builder, {
                x: u,
                z: 0.166,
                w: pitch - 0.479,
                n: 2,
                base: first,
                h: dy,
                rows: 9,
                depth: d,
                seed: i * 0.33 + j * 0.366,
                tile: wallFinish.whiteBrick,
                color: honey,
                kind: wallStyle.loggia,
            });

            if (j % 2 !== 0) {
                box(matte, honey, u, 1.878, d * 0.483, 0.616, 4.736, d + 0.254);

                for (const y of [3.77, 3.992, 4.165]) {
                    box(matte, white, u, y, d * 0.54, 0.781, 0.118, d + 0.428);
                }
            }

            if (j % 5 === 1) {
                buildCondenser(builder, u, 4.147, d + 0.269, 1, 0.778);
            }
        }
    }
};

// the ten-floor bend follows the three original axes, with a round bay at both changes of direction
export const buildTsiolkovskogo2AKaskad = (builder, building) => {
    tracedWalls(builder, building, attic + 0.093, honey, (i, w) =>
        i < 3 ? street(builder, i, w) : court(builder, w, i),
    );

    corner(builder, 23.409, 32.497, -0.357);
    corner(builder, 60.123, -1.683, -1.189);

    for (const [x, z, a] of [
        [-50.58, 24.406, 0],
        [-18.441, 24.446, 0],
        [12.513, 24.498, 0],
        [41.679, 5.434, -0.745],
        [52.174, -24.313, -PI * 0.5],
    ]) {
        builder.pose(x, attic, z, a, () => {
            builder.box(builder.matte, sand, 0, 0.786, 0, 6.701, 1.639, 5.125);
            builder.box(builder.metal, steel, 0, 1.683, 0, 6.977, 0.147, 5.413);

            for (const k of sides) {
                builder.box(builder.metal, ink, k * 1.427, 0.909, 2.603, 1.244, 0.693, 0.172);
            }
        });
    }
};
