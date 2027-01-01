import {buildBalconies, buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch, gabled} from '../../../../city/architecture/vaulted-porch.js';
import {masonryStairs} from '../../buildings/facades/civic-facades.js';

import {buildTowerLobby, buildWingEntrance} from './tower-lobby.js';
import {buildSplitEntrance, buildWestCellar} from './tower-stairs.js';

const {PI} = Math,
    sides = [-1, 1];

const honey = 0xd7_ae_76;
const wheat = 0xe0_bb_85;
const clay = 0xac_51_39;
const red = 0xac_39_25;
const brown = 0x5a_36_2b;
const milk = 0xe4_de_d3;
const zinc = 0xa9_a7_a4;
const iron = 0x40_35_37;
const slate = 0x3e_5e_49;
const step = 2.984;
const base = 1.309;
const low = base + 7 * step;
const top = base + 14 * step;

// curved parapets run over the projecting vertical strips of glazed balconies
const bridge = (builder, x, z, y, w, rise, d, col) => {
    const row = (v, h) =>
        Array.from({length: 15}, (_, j) => {
            const a = (PI * j) / 14;
            return [x - w * 0.5 * Math.cos(a), y + (h ? rise + 0.149 : rise * Math.sin(a)), v];
        });

    builder.skin(builder.matte, col, [row(z, 0), row(z, 1)]);
    builder.skin(builder.matte, honey, [row(z, 0), row(z - d, 0)], true);
    builder.skin(builder.matte, col, [row(z - d, 1), row(z - d, 0)]);
    builder.skin(builder.matte, col, [row(z, 1), row(z - d, 1)], true);
    builder.line(builder.matte, 0xbd_8b_60, row(z + 0.018, 0), 0.077, 0.091);
    builder.box(builder.metal, brown, x, y + rise + 0.149, z - d * 0.5, w + 0.08, 0.087, d + 0.065);
};

const flats = (builder, x, w, z, rows, seed, win = 2.02, n = 1, clad = honey, y = base) => {
    buildElevation(builder, {
        w,
        x,
        z,
        n,
        base: y,
        h: step,
        rows,
        seed,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.flat,
        color: clad,
        width: win,
        height: 1.524,
    });
};

const towerBay = (builder, x, w, rows, seed, span, z = 0.081, first = base) => {
    const n = span > 3.9 ? 2 : 1;
    const depth = w > 6 ? 1.066 : 0.643;
    const sill = w > 6 ? w : span;

    for (const [j, offset] of rows > 7
        ? [
              [8, 0],
              [rows - 8, 8],
          ]
        : [[rows, 0]]) {
        buildBalconies(builder, {
            x,
            z,
            w: sill,
            depth,
            n,
            base: first + offset * step,
            h: step,
            rows: j,
            seed: seed + 0.036 * offset,
            kind: wallStyle.veranda,
            tile: wallFinish.whiteBrick,
            color: offset || w < 6 ? clay : wheat,
            band: offset ? clay : honey,
        });
    }

    for (const s of sides) {
        const u = x + s * (sill * 0.5 + 0.321);

        builder.box(
            builder.matte,
            wheat,
            u,
            first + rows * step * 0.5,
            z + depth * 0.523,
            0.642,
            rows * step,
            depth * 1.206,
        );

        buildElevation(builder, {
            x: u,
            z: z + depth * 1.14,
            w: 0.641,
            base: first,
            h: rows * step,
            tile: wallFinish.whiteBrick,
            color: wheat,
            width: 0,
        });
    }
};

// both wings have a fourteen-storey corner and a seven-storey end with an arched loggia
const streetside = (builder, span, dir, seed) => {
    const {box, metal} = builder;
    const crown = 24.223;
    const bayWidth = 6.779;

    for (const [u, w, n] of [
        [4.114, 8.228, 2],
        [11.663, 6.879, 0],
        [19.647, 9.151, 2],
    ]) {
        let z;

        if (u < 5) {
            z = 0.233;
        } else {
            z = u > 17 ? 0.174 : 0.159;
        }

        box(
            builder.matte,
            wheat,
            u * dir,
            (top + base) * 0.5,
            z - 0.138,
            w + 0.013,
            top - base,
            0.326,
        );

        flats(builder, dir * u, w, z + 0.061, 8, seed + 0.27 * u, n ? 1.938 : 0, n || 1, wheat);

        flats(
            builder,
            dir * u,
            w,
            z + 0.063,
            6,
            seed + 0.52 * u,
            n ? 1.932 : 0,
            n || 1,
            clay,
            base + 8 * step,
        );

        if (u < 5 || u > 17) {
            for (const s of sides) {
                const x = dir * (u + s * (w * 0.5 - 0.512));

                box(
                    builder.matte,
                    honey,
                    x,
                    base + (top - base) * 0.5,
                    0.447,
                    1.072,
                    top - base,
                    0.583,
                );

                flats(builder, x, 1.077, 0.746, 14, seed, 0);
            }
        }
    }

    for (let i = 0; i < 5; i++) {
        const u = dir * (i === 0 ? 2.856 : 16.667 + 2.724 * (i % 3));

        buildCondenser(
            builder,
            u,
            3.876 + step * ((i * 3 + Math.floor(seed * 11)) % 11),
            0.349,
            i % 2 ? 1 : -1,
        );
    }

    towerBay(builder, dir * 11.663, bayWidth, 14, seed, 6.746, 0.23);
    const over = crown + (span - crown) * 0.5;
    const tip = (span - 3.277) * dir;
    const side = span - crown - 6.055;
    flats(builder, over * dir, span - crown, 0.152, 7, seed, 0);
    flats(builder, (crown + side * 0.5) * dir, side, 0.193, 7, seed + 0.114, 2.185);
    towerBay(builder, tip, 4.534, 5, seed + 0.18, 4.524, 0.182, base + step);
    bridge(builder, tip, 1.522, low - 2.923, 5.035, 2.846, 1.451, honey);

    for (const s of sides) {
        const x = tip + s * 2.664;

        box(
            builder.matte,
            honey,
            x,
            base + (low - base) * 0.5,
            0.779,
            0.581,
            low - base + 0.093,
            1.419,
        );

        flats(builder, x, 0.59, 1.492, 7, seed, 0);
    }

    box(metal, 0x76_51_3a, dir * over, low + 0.125, 0.75, span - crown + 0.047, 0.121, 1.52);
    box(metal, zinc, dir * 12.171, top + 0.168, 0.427, 24.506, 0.317, 0.998);
    // low basement vents and the white strip across each stepped wing
    box(builder.concrete, 0xd7_d2_ca, span * dir * 0.5, 0.014, 0.025, span + 0.066, 2.643, 0.333);

    for (let j = 0; j < 7; j++) {
        const x = dir * (1.986 + 4.878 * j);
        box(metal, 0x4b_44_42, x, 0.553, 0.203, 1.343, 0.571, 0.096);
        box(metal, zinc, x, 0.561, 0.261, 0.063, 0.583, 0.046);
    }
};

const insideWall = (builder, w, seed, dir) => {
    const {box, metal} = builder;

    const outer = Math.min(w - 6.2, 6.239),
        u = dir * (w - outer) * 0.5;

    const width = w - outer;

    flats(
        builder,
        -dir * outer * 0.5,
        width,
        0.162,
        7,
        seed,
        1.658,
        Math.ceil(width / 4.29),
        honey,
    );

    flats(builder, u, outer, 0.159, 7, seed, 0);
    const n = dir > 0 ? -1 : 1;
    towerBay(builder, u, 4.429, 5, seed + 0.049, 4.399, 0.224, base + step);

    for (const s of sides) {
        box(
            builder.matte,
            honey,
            u + 2.593 * s,
            (low + base) * 0.5,
            0.729,
            0.593,
            low - base,
            1.371,
        );
    }

    bridge(builder, u, 1.462, low - 2.828, 4.991, 2.709, 1.391, honey);
    const at = n * (w * 0.5 - 2.543);

    for (const [j, d] of [
        [6, step],
        [7, 7 * step],
    ]) {
        towerBay(builder, at, 4.119, j, seed, 4.106, 0.227, base + d);
    }

    for (const j of [2, 3, 7, 8, 10]) {
        buildCondenser(builder, n * (w * 0.5 - 6.819), base + step * j - 0.112, 0.181, n);
    }

    box(metal, brown, 0, low + 0.019, 0.233, w, 0.094, 0.538);
};

const endFace = (builder, w, seed, upper, hasPlate = false) => {
    const {box, metal} = builder;
    const floor = upper ? low : base;

    if (hasPlate) {
        flats(builder, 0, w, 0.178, 1, seed, 0, 1, honey, floor);
        flats(builder, -w / 3, w / 3, 0.183, 1, seed, 1.166, 1, honey, floor);
        flats(builder, 0, w, 0.178, 6, seed, 1.166, 3, honey, floor + step);
    } else {
        flats(builder, 0, w, 0.178, 7, seed, 1.166, 3, honey, floor);
    }

    flats(builder, 0.02, 3.15, 0.215, 7, seed, 1.487, 1, clay, floor);

    for (const s of sides) {
        box(metal, zinc, 1.751 * s, floor + step * 3.5, 0.246, 0.059, step * 7, 0.097);
    }

    if (upper) {
        bridge(builder, 0, 0.298, top - 0.24, w, 2.251, 0.394, honey);
    }
};

const porch = (builder, x, y, z, paint, canopy = true) => {
    const {box, metal} = builder;

    builder.pose(x, y, z, 0, () => {
        box(metal, 0x49_37_33, 0, 1.111, 0.079, 1.269, 2.366, 0.143);
        box(metal, paint, 0, 1.129, 0.181, 1.127, 2.222, 0.073);
        box(metal, zinc, 0.352, 1.047, 0.236, 0.048, 0.314, 0.07);
        masonryStairs(builder, 0, 0, 0.062, 9, 2.751);

        if (canopy) {
            box(metal, 0x72_3b_28, 0, 2.793, 1.111, 3.851, 0.533, 2.229);

            buildElevation(builder, {
                x: 0,
                z: 2.247,
                w: 3.849,
                base: 2.522,
                h: 0.539,
                width: 0,
                tile: wallFinish.brick,
                color: red,
            });

            for (const s of sides) {
                box(metal, iron, s * 1.494, 1.215, 1.999, 0.092, 2.759, 0.092);
            }
        }

        for (const s of sides) {
            const u = s * 1.373;

            builder.line(
                metal,
                iron,
                [
                    [u, 0.961, 0.537],
                    [u, 0.961, 1.691],
                    [u, -0.269, 4.156],
                ],
                0.062,
                0.062,
                6,
            );

            for (let j = 0; j <= 4; j++) {
                box(metal, iron, u, 0.433 - 0.304 * j, 1.649 + 0.631 * j, 0.037, 1.062, 0.038);
            }
        }
    });
};

const basement = (builder, x, z, w) => {
    const {box, metal} = builder;
    box(builder.matte, 0xcc_c6_b5, x, 0.629, z + 1.619, w, 2.684, 3.25);
    box(metal, 0x48_3a_32, x, 1.007, z + 3.257, w - 0.841, 2.046, 0.164);
    box(metal, zinc, x + 0.191, 1.041, z + 3.364, 0.071, 0.383, 0.061);
    gabled(builder, x, 1.933, z + 3.34, w + 0.129, 3.409, 0.584, milk, slate, zinc, 0.114);
};

const publicEntrances = (builder, id, x, z, u, v) => {
    const {box} = builder;

    const sign = buildStoreStrips(builder, 'sigma-towers', [
        ['СТОМАТОЛОГИЯ', 'f4f3ec', '0a8fb6'],
        ['НОТАРИУС', '701d26', 'f6f1e7', 'Нотариальная контора', 'bold 46px Arial'],
        ['САЛОН ЭПИЛЯЦИИ', 'c47699', 'fff8f8', '', 'bold 78px Arial'],
    ]);

    buildTowerLobby(builder, id, u, v, sign);

    builder.pose(-x, 0, z, 0, () => {
        const k = x * 2 - 3.277;

        if (id === 2273) {
            porch(builder, 4.487, base, 0.621, 0x4a_36_2c, false);

            builder.pose(4.487, base, 0.64, 0, () => {
                for (const s of sides) {
                    for (const depth of [0.291, 1.783]) {
                        box(builder.matte, clay, s * 1.465, 1.548, depth, 0.512, 3.155, 0.506);

                        buildElevation(builder, {
                            x: s * 1.465,
                            z: depth + 0.259,
                            w: 0.515,
                            base: 0,
                            h: 3.063,
                            width: 0,
                            tile: wallFinish.brick,
                            color: clay,
                        });
                    }
                }

                arch(builder, 0, 1.994, 2.063, 1.221, 2.142, {
                    rise: 1.071,
                    fill: null,
                    rim: red,
                    width: 0.286,
                    top: clay,
                    flashing: 0.142,
                });

                gabled(builder, 0, 3.155, 2.108, 3.474, 2.328, 0.381, clay, 0x77_52_41, milk);
            });

            box(builder.matte, wheat, 8.687, 2.618, 0.879, 3.922, 2.994, 0.994);

            buildElevation(builder, {
                x: 8.687,
                z: 1.381,
                w: 3.917,
                base,
                h: step,
                width: 1.835,
                height: 1.488,
                color: wheat,
                tile: wallFinish.whiteBrick,
                kind: wallStyle.flat,
            });

            sign(0, 8.711, 3.825, 1.528, 3.401, 0.461);

            for (const [acX, acY] of [
                [7.248, 3.081],
                [10.144, 2.469],
                [10.144, 3.153],
            ]) {
                buildCondenser(builder, acX, acY, 1.386, 1, 0.721);
            }

            basement(builder, 10.391, 0.883, 3.129);
            porch(builder, k, base, 0.322, brown, false);

            for (const side of sides) {
                sign(1, k + 1.432 + side * 0.398, 2.934, 0.263, 0.657, 0.545, 0.067);
            }
        } else if (id === 2272) {
            builder.pose(9.349, 0, 1.342, 0, () => buildSplitEntrance(builder, true));
            builder.pose(k - 1.144, 0, 0.818, 0, () => buildSplitEntrance(builder, false));
        }
    });

    if (id === 2393) {
        builder.pose(-x + 1.231, 2.727, -z - 0.216, Math.PI, () => {
            builder.box(builder.metal, 0xf2_f2_ea, 0, 0, 0, 1.916, 0.388, 0.071);
            builder.panel(builder.letters('Калинина  6'), 0x42_5b_81, 0, 0, 0.047, 1.769, 0.233);
        });
    }

    if (id === 2272) {
        builder.pose(-x, 0, -z + 3.267, PI * 0.5, () => {
            porch(builder, 0, base, 0.317, 0x24_3a_31);
            builder.box(builder.metal, 0xde_9f_24, 0, 3.682, 0.295, 0.498, 0.188, 0.139);
            builder.panel(builder.letters('Подъезд №3'), 0x4c_32_20, 0, 3.714, 0.372, 0.461, 0.083);
            builder.panel(builder.letters('кв. 52-60'), 0x4c_32_20, 0, 3.633, 0.372, 0.311, 0.051);
        });

        builder.pose(-x, 0, 4.173, PI * 0.5, () => buildWestCellar(builder));
    }
};

const courtDeck = builder => {
    const {box, metal} = builder;

    const ground = (x, z) =>
        builder.ground(24.44 + 0.99769 * x + 0.06795 * z, -24.06 - 0.06795 * x + 0.99769 * z);

    builder.pose(24.44, 0, -24.06, -0.068, () => {
        for (let j = 0; j < 8; j++) {
            const a = (j * PI) / 4 + 0.181,
                x = 7.744 * Math.cos(a),
                z = 7.744 * Math.sin(a);

            builder.pose(x, ground(x, z), z, 0, () => {
                box(builder.matte, honey, 0, 0.817, 0, 1.571, 2.457, 1.577);
                box(metal, zinc, 0, 2.087, 0, 1.668, 0.117, 1.666);
                builder.drum(metal, 0xac_a8_9d, 0, 2.267, 0, 1.217, 0.299, 0.046, 4, PI * 0.25);

                for (let i = 0; i < 4; i++) {
                    builder.pose(0, 0, 0, i * PI * 0.5, () => {
                        buildElevation(builder, {
                            w: 1.571,
                            z: 0.792,
                            base: -0.121,
                            h: 2.144,
                            width: 0,
                            tile: wallFinish.whiteBrick,
                            color: wheat,
                        });

                        if (i % 2 !== j % 2) {
                            return;
                        }

                        box(metal, 0x52_25_28, 0, 1.381, 0.821, 0.622, 0.893, 0.047);

                        for (let k = 0; k < 8; k++) {
                            box(
                                metal,
                                0x7d_3e_2e,
                                0,
                                1.058 + k * 0.096,
                                0.857,
                                0.611,
                                0.054,
                                0.072,
                            );
                        }
                    });
                }
            });
        }

        for (let i = 0; i < 24; i++) {
            if (i % 6 === 0 || i === 1 || i === 23) {
                continue;
            }

            const a = (i * PI) / 12;
            const x = 16.576 * Math.cos(a);
            const z = 16.576 * Math.sin(a);
            const innerBase = ground(x, z);

            builder.drum(
                builder.concrete,
                0xa6_9d_8d,
                x,
                innerBase + 0.181,
                z,
                0.502,
                0.59,
                0.731,
                9,
            );

            builder.drum(builder.concrete, milk, x, innerBase + 0.518, z, 0.751, 0.106, 0.75, 9);

            builder.drum(
                builder.matte,
                0x49_38_29,
                x,
                innerBase + 0.584,
                z,
                0.612,
                0.067,
                0.627,
                9,
            );

            builder.orb(builder.matte, 0x65_74_41, x, innerBase + 0.783, z, 0.432, 0.362, 0.412, 7);
        }
    });
};

// the three buildings share the same stepped profile around the circle
export const buildKalininaTower = (builder, building) => {
    const {box, matte} = builder;
    const ring = building.loops[0];
    const local = [];

    for (let i = 0; i < ring.length; i += 2) {
        local.push(builder.f.local(ring[i] * 0.1, ring[i + 1] * 0.1));
    }

    const c = local[4][1];
    const x = -local[0][0];
    const z = local[4][1];
    const u = local[1][0];
    const v = local[2][1];

    const upper = [
        [-x, -24.223 + c],
        [u, c - 24.223],
        [u, v],
        [24.223 - x, v],
        [24.223 - x, z],
        [-x, z],
    ];

    buildGlassRoof(builder, local, low, 0.214, honey, 0x73_6d_68);
    buildGlassRoof(builder, upper, top, 0.237, honey, 0x73_6d_68);

    for (let i = 0; i < 6; i++) {
        const [r, t] = local[i],
            [h, l] = local[(i + 1) % 6];

        const len = Math.hypot(r - h, t - l);
        const angle = Math.atan2(t - l, r - h);

        builder.pose((r + h) * 0.5, 0, (t + l) * 0.5, angle, () => {
            box(matte, honey, 0, low * 0.5 - 0.597, -0.139, len + 0.077, low + 1.194, 0.264);

            if (i === 4 || i === 5) {
                const dir = i === 4 ? 1 : -1;

                builder.pose(-len * 0.5 * dir, 0, 0, 0, () =>
                    streetside(builder, len, dir, building.seed + i * 0.182),
                );
            } else if (i === 0 || i === 3) {
                endFace(
                    builder,
                    len,
                    building.seed + i * 0.181,
                    false,
                    building.id === 2393 && i === 0,
                );
            } else {
                insideWall(builder, len, building.seed + i * 0.963, i === 1 ? 1 : -1);
                const loc = i === 1 ? len * 0.5 - 3.923 : -len * 0.5 + 3.923;

                builder.pose(loc, 0, 0, 0, () =>
                    buildWingEntrance(builder, building.id, i === 1 ? 1 : -1),
                );
            }
        });
    }

    for (let i = 0; i < 4; i++) {
        const [x0, z0] = upper[i],
            [x1, z1] = upper[i + 1];

        const len = Math.hypot(x1 - x0, z1 - z0);
        const angle = Math.atan2(z0 - z1, x0 - x1);

        builder.pose((x0 + x1) * 0.5, 0, (z0 + z1) * 0.5, angle, () => {
            box(matte, honey, 0, (low + top) * 0.5, -0.129, len + 0.038, top - low, 0.232);

            if (i === 0 || i === 3) {
                endFace(builder, len, building.seed + i * 0.587, true);
            } else {
                flats(builder, 0, len, 0.133, 7, building.seed * 0.159, 1.733, 3, honey, low);
            }
        });
    }

    for (const [r, t] of [
        [-x + 7, z - 6.772],
        [-x + 15, z - 5.276],
        [-x + 5.235, z - 15.089],
    ]) {
        box(matte, honey, r, top + 0.638, t, 3.891, 1.423, 3.445);
        box(builder.metal, 0x6a_48_3d, r, top + 1.396, t, 4.029, 0.089, 3.517);
    }

    publicEntrances(builder, building.id, x, z, u, v);

    if (building.id === 2272) {
        courtDeck(builder);
    }
};
