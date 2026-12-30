import {
    buildCondenser,
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    tracedWalls,
    casements,
    masonryStairs,
    rampFlight,
    buildOuterLadder,
} from '../../buildings/facades/civic-facades.js';
import {buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xe6_df_cd;
const wine = 0x9d_3e_35;
const brick = 0xcf_58_3c;
const dark = 0x5c_42_3c;
const white = 0xe9_e8_e4;
const iron = 0x55_43_40;
const grey = 0x99_97_8c;
const steel = 0xc4_c0_bb;

const first = 4.588,
    h = 2.934,
    top = first + 8 * h;

const hall = (builder, x, z, tint) => {
    const {box, metal} = builder;
    box(metal, tint, x, 1.854, z + 0.165, 1.841, 2.369, 0.24);
    box(metal, 0x54_21_1d, x, 1.891, z + 0.297, 0.046, 2.296, 0.057);
    box(metal, grey, x - 0.091, 1.838, z + 0.357, 0.031, 0.391, 0.046);
    box(builder.matte, white, x + 0.513, 2.241, z + 0.301, 0.275, 0.205, 0.036);
};

// the recessed middle of the first three floors links two round-ended balconies
const balconyMiddle = (builder, x, z, seed) => {
    const {box, metal} = builder;

    buildBalconies(builder, {
        x,
        z,
        w: 16.573,
        n: 6,
        base: first + 3 * h,
        h,
        rows: 5,
        seed,
        kind: wallStyle.veranda,
        tile: wallFinish.whiteBrick,
        color: chalk,
        depth: 1.324,
    });

    buildElevation(builder, {
        w: 9.406,
        n: 2,
        x,
        z: z + 0.107,
        base: first,
        h,
        rows: 3,
        width: 1.518,
        tile: wallFinish.whiteBrick,
        color: brick,
        kind: wallStyle.flat,
        seed: seed + 0.036,
    });

    for (const s of sides) {
        const u = x + s * 6.568;

        buildBalconies(builder, {
            x: u,
            z,
            w: 3.774,
            n: 1,
            base: first,
            h,
            rows: 3,
            seed: seed + 0.32 * s,
            kind: wallStyle.veranda,
            tile: wallFinish.whiteBrick,
            color: chalk,
            depth: 1.346,
        });

        const t = u - s * 1.759;

        for (let i = 0; i < 3; i++) {
            const y = first + i * h;

            const row = (v, r) =>
                Array.from({length: 10}, (_, k) => {
                    const a = (k * PI) / 18;
                    return [t - s * r * Math.cos(a), v, z + 0.735 + r * Math.sin(a)];
                });

            builder.skin(builder.matte, chalk, [row(y, 0.695), row(y + 1.062, 0.695)], true);

            builder.skin(
                builder.glass,
                0x6a_80_8b,
                [row(y + 1.064, 0.671), row(y + h - 0.074, 0.671)],
                true,
            );

            builder.line(metal, white, row(y + 1.065, 0.704), 0.068, 0.071);
            builder.line(metal, white, row(y + h - 0.06, 0.697), 0.068, 0.071);
            box(metal, white, t - s * 0.679, y + h * 0.662, z + 0.708, 0.057, h * 0.628, 0.072);
        }

        buildCondenser(builder, x + s * 3.449, first + (s > 0 ? 4.387 : 7.424), z + 0.138, s);
    }
};

const clinicBay = (builder, w) => {
    const {box, metal} = builder;

    const signs = buildStoreStrips(builder, 'plastika-s', [
        ['Медицинский центр', '4b9fc2', 'ffffff'],
        ['Пластика С', '4a9abd', 'fcfdff', '', 'italic bold 109px Georgia'],
        ['Стоматология', '519abe', 'ffffff'],
        ['КОСМЕТОЛОГИЯ', '484849', 'ffffff'],
        ['EPIL HAUS', '49494a', 'ffffff', '', 'bold 70px Georgia'],
        ['ЭПИЛЯЦИЯ', '484849', 'ffffff'],
    ]);

    buildElevation(builder, {
        w,
        x: 0,
        z: 0.156,
        base: -0.376,
        h: first + 0.376,
        width: 0,
        tile: wallFinish.brick,
        color: dark,
    });

    box(builder.matte, chalk, 0, 4.223, 0.856, w + 0.079, 1.037, 1.861);

    buildElevation(builder, {
        w,
        x: 0,
        z: 1.811,
        base: 3.72,
        h: 1.066,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: chalk,
    });

    box(metal, 0xab_9d_80, 0, 4.821, 0.928, w + 0.167, 0.102, 2.039);

    for (const [k, x, width] of [
        [0, 6.037, 8.558],
        [1, 13.348, 6.066],
        [2, 21.221, 9.743],
        [3, -19.93, 8.051],
        [4, -14.631, 2.627],
        [5, -9.641, 7.452],
    ]) {
        signs(k, x, 4.241, 1.937, width, 1.044, 0.098);

        for (const s of sides) {
            const u = x + s * (width * 0.5 - 0.515);
            builder.rod(metal, iron, [u, 3.717, 1.878], [u, 3.731, 2.358], 0.043);
            box(builder.lamp, builder.light(0xff_ec_c8), u, 3.745, 2.428, 0.198, 0.107, 0.253);
        }
    }

    for (const [j, x] of [
        -27.91, -23.383, -19.173, -15.682, -11.411, -7.113, -3.184, 0.523, 4.629, 8.491, 12.631,
        16.861, 21.882, 26.687,
    ].entries()) {
        const door = j === 4 || j === 11;
        const blind = j === 6 || j === 7 || j === 10;

        if (blind) {
            box(metal, 0x51_3b_33, x, 2.176, 0.214, 2.127, 1.916, 0.183);

            for (let k = 0; k < 11; k++) {
                box(metal, 0x67_48_3d, x, 1.386 + k * 0.151, 0.319, 1.937, 0.078, 0.047);
            }
        } else {
            buildShopBay(
                builder,
                x,
                0.19,
                door ? 2.206 : 1.716,
                door ? 0.832 : 1.217,
                door ? 2.404 : 1.773,
                {
                    door: door ? 0 : -1,
                    id: 25,
                    n: 2,
                    frame: white,
                    sill: 0.032,
                    leaves: door ? 2 : 1,
                },
            );
        }

        if (j % 2 || j === 4 || j === 10) {
            buildCondenser(builder, x - 1.773, 3.091, 0.163, -1);
        }

        if (!door) {
            continue;
        }

        box(builder.concrete, grey, x, 0.037, 1.137, 3.388, 1.582, 2.275);

        for (let i = 0; i < 5; i++) {
            box(
                builder.concrete,
                steel,
                x,
                0.64 - 0.156 * i,
                2.261 + 0.274 * i,
                2.848,
                0.338,
                0.496,
            );
        }

        for (const s of sides) {
            const u = x + s * 1.323;

            builder.line(
                metal,
                iron,
                [
                    [u, 1.698, 0.561],
                    [u, 1.696, 2.017],
                    [u, 0.919, 3.659],
                ],
                0.05,
                0.049,
                7,
            );

            for (const v of [0.826, 1.953, 3.303]) {
                box(metal, iron, u, v > 3 ? 0.612 : 1.258, v, 0.053, 0.925, 0.058);
            }
        }

        if (x > 0) {
            rampFlight(builder, x - 1.625, 0.838, 1.374, 9.882, 0.924, 1.297, PI * 0.5);
        }
    }
};

export const buildKominterna12 = (builder, building) => {
    const {box, metal} = builder;

    tracedWalls(builder, building, top, chalk, (i, w) => {
        const main = i === 1;
        const long = i % 2 === 1;
        const n = long ? 18 : 5;

        for (const [j, count, tint] of [
            [0, 5, chalk],
            [5, 2, brick],
            [7, 1, chalk],
        ]) {
            buildElevation(builder, {
                w,
                n,
                x: 0,
                z: 0.11,
                base: first + j * h,
                h,
                rows: count,
                tile: wallFinish.whiteBrick,
                color: tint,
                width: 1.637,
                height: 1.508,
                seed: i * 0.451,
                kind: wallStyle.flat,
            });
        }

        if (main) {
            clinicBay(builder, w);
            balconyMiddle(builder, -1.521, 0.173, 0.329);
            addAddressPlate(builder, 'КОМИНТЕРНА', '12', -28.372, 3.293, 0.362);
        } else {
            buildElevation(builder, {
                w,
                x: 0,
                z: 0.127,
                base: -0.563,
                h: first + 0.563,
                width: 0,
                tile: wallFinish.brick,
                color: dark,
            });

            box(builder.concrete, grey, 0, -0.256, 0.112, w, 1.16, 0.116);

            for (let j = 0; j < Math.ceil(w / 4.051); j++) {
                const x = w * ((j + 0.5) / Math.ceil(w / 4.051) - 0.5);

                if (long && Math.abs(Math.abs(x) - 16.02) < 3.403) {
                    continue;
                }

                if (!long && j % 3) {
                    continue;
                }

                buildShopBay(builder, x, 0.151, 1.574, 1.381, 1.589, {
                    n: 2,
                    id: 1,
                    sill: 0.038,
                    frame: steel,
                });

                if (j % 3 === 0) {
                    buildCondenser(builder, x + 1.323, 3.294, 0.213);
                }
            }

            if (long) {
                buildBalconies(builder, {
                    x: 0.123,
                    z: 0.161,
                    w: 7.481,
                    base: first,
                    h,
                    rows: 8,
                    seed: 0.851,
                    n: 2,
                    depth: 1.181,
                    tile: wallFinish.whiteBrick,
                    color: brick,
                    kind: wallStyle.veranda,
                });

                for (const s of sides) {
                    const x = s * 15.927;
                    hall(builder, x, 0.241, 0x84_4a_38);
                    masonryStairs(builder, x, 0.779, 0.132, 5, 3.561);
                    box(builder.matte, dark, x, 3.663, 1.31, 5.434, 0.938, 2.72);
                    box(metal, iron, x, 4.186, 1.313, 5.557, 0.076, 2.816);

                    for (const d of sides) {
                        builder.rod(
                            metal,
                            steel,
                            [x + 2.041 * d, 2.112, 0.217],
                            [x + 2.041 * d, 3.245, 2.087],
                            0.058,
                        );
                    }

                    rampFlight(builder, x + 1.745, 0.742, 1.145, 9.219, 0.856, 1.124, -PI * 0.5);
                }
            }
        }

        for (const s of sides) {
            const x = s * (w * 0.5 - 5.727);

            if (long) {
                buildBalconies(builder, {
                    x,
                    z: 0.158,
                    w: 5.014,
                    n: 2,
                    base: first,
                    h,
                    rows: 8,
                    seed: i * 0.238 + s * 0.131,
                    depth: 0.886,
                    tile: wallFinish.whiteBrick,
                    color: brick,
                    kind: wallStyle.veranda,
                });

                for (let j = 0; j < 5; j++) {
                    buildCondenser(
                        builder,
                        x - s * 3.453,
                        first + 1.214 + h * (1 + ((j * 3 + i) % 7)),
                        0.136,
                        s,
                    );
                }
            }

            buildRainPipe(builder, s * (w * 0.5 - 0.298), top, 0.178, 0.173);
        }
    });

    buildTowerRoof(builder, building.w - 0.149, building.l - 0.252, top + 0.138, 0.768);
};

const playFrame = builder => {
    const {box, metal} = builder;
    const red = 0xc7_4a_39;
    const green = 0x69_a8_49;
    const amber = 0xf8_bf_47;

    builder.pose(6.058, builder.ground(6.058, -17.29), -17.29, 0.018, () => {
        box(metal, green, 0, 1.246, 0, 1.246, 0.143, 1.103);

        for (const s of sides) {
            const v = 0.527 * s;

            for (const u of [-0.576, 0.574]) {
                builder.drum(metal, amber, u, 1.091, v, 0.047, 2.566, 0.044, 8);
            }

            for (const y of [1.617, 2.079]) {
                box(metal, red, 0, y, v, 1.246, 0.048, 0.057);
            }

            builder.rod(metal, green, [0.583, 1.92, v], [2.242, 0.587, v], 0.059);
            builder.rod(metal, amber, [0.585, 1.267, v], [2.217, -0.113, v], 0.104);

            builder.line(
                metal,
                green,
                [
                    [-0.638, 1.384, v],
                    [-2.622, 0.383, v],
                    [-3.197, 0.346, v],
                ],
                0.171,
                0.071,
            );
        }

        box(metal, steel, -1.623, 0.685, 0, 2.297, 0.067, 1.066, 0, 0, 0.487);
        box(metal, steel, -2.899, 0.143, 0, 0.664, 0.076, 1.059);

        for (let j = 0; j < 6; j++) {
            box(
                metal,
                j % 2 ? red : amber,
                1.958 - 0.259 * j,
                0.139 + 0.214 * j,
                0,
                0.274,
                0.087,
                1.043,
            );
        }

        builder.pose(5.074, 0, 0, 0, () => buildSpringRider(builder, 0.092, 0));
    });
};

export const buildKominterna10 = (builder, building) => {
    const {box, metal} = builder;

    tracedWalls(builder, building, 12.93, white, (i, w) => {
        const long = i === 1 || i === 3;

        casements(builder, 0, 0.129, w, 4, {
            n: long ? 13 : 1,
            tint: 0xd9_d3_c7,
            tile: wallFinish.whitewash,
            width: long ? 1.762 : 0,
            h: 3.027,
            seed: i * 0.62,
            base: 0.668,
            height: 1.628,
            cap: 0.22,
            plinth: 0x9e_39_3a,
        });

        box(metal, 0x81_50_42, 0, 12.934, 0.177, w + 0.18, 0.115, 0.39);

        if (!long) {
            return;
        }

        for (const s of sides) {
            const x = s * 13.987;
            buildRainPipe(builder, x + 1.293, 12.853, 0.225, 0.124);
            buildCondenser(builder, x * 1.53, 7.218, 0.16);

            if (i === 1) {
                hall(builder, x, 0.18, 0x8a_30_26);
                masonryStairs(builder, x, 0.631, 0.168, 4, 2.122);
                box(metal, wine, x, 3.147, 0.957, 2.892, 0.091, 1.887, 0, 0.381);

                for (const q of sides) {
                    builder.rod(
                        metal,
                        iron,
                        [x + 1.284 * q, 2.142, 0.19],
                        [x + 1.284 * q, 2.845, 1.592],
                        0.056,
                    );
                }
            }
        }

        if (i === 1) {
            buildOuterLadder(builder, -7.666, 0.177, 13.039);
            addAddressPlate(builder, 'КОМИНТЕРНА', '10', -18.281, 3.546, 0.342);
        }
    });

    buildTowerRoof(builder, building.w - 0.141, building.l - 0.111, 13.116, 0.297, false);
    playFrame(builder);
};
