import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
} from '../../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../../city/architecture/curtain-wall.js';
import {
    CLAY,
    LIMESTONE,
    TILE,
    fanlight,
    arcadeTop,
    rake,
    buildMansard,
} from '../../../../buildings/facades/mansard-roofs.js';
import {sheetWall, edgePose} from '../../../../buildings/facades/precast.js';

import {
    redResidenceFrontage,
    redResidenceRear,
    redResidenceCentre as m,
    RED_RESIDENCE_SHOP_TOP,
    RED_RESIDENCE_FLOOR_HEIGHT as h,
    RED_RESIDENCE_MAIN_ROOF,
    RED_RESIDENCE_SIDE_ROOF,
    RED_RESIDENCE_WING_ROOF,
    redResidenceYardEntries,
} from './block-plan.js';
import {buildRedResidenceShops} from './shops.js';

const {PI} = Math;
const red = 0x9b_49_31;
const stone = 0xb3_a9_9f;
const cap = 0x7d_2f_29;
const slate = 0x50_48_43;
const level = i => RED_RESIDENCE_SHOP_TOP + i * h;

const panels = (builder, w, n, rows, width, seed, options = {}) => {
    const {x = 0, z = 0, from = 0, brick = false, fan, sash = false} = options;
    const tile = brick ? wallFinish.silicate : wallFinish.render;
    const color = brick ? CLAY : LIMESTONE;

    buildElevation(builder, {
        w,
        n,
        x,
        z,
        width,
        base: level(from),
        rows,
        h,
        seed,
        tile,
        color,
        height: sash ? 1.831 : 1.591,
        kind: sash ? wallStyle.sash : wallStyle.flat,
    });

    if (fan) {
        for (const [column, y, flip = 1] of fan) {
            buildCondenser(
                builder,
                x + ((column + 0.5 - n * 0.5) * w) / n - 0.376 * flip,
                level(y) + 0.165,
                z + 0.028,
                flip,
                0.716,
            );
        }
    }
};

const overhang = (builder, w, y, roof, narrow = false) => {
    const {box, metal} = builder;
    sheetWall(builder, 0, w, y, roof, wallFinish.silicate, LIMESTONE);
    box(metal, cap, 0, roof + 0.017, 0, w + 0.124, 0.151, 0.323);

    if (narrow) {
        box(metal, stone, 0, y + 0.016, 0.041, w, 0.137, 0.157);
    }
};

const bow = (builder, w, key) => {
    const {box, metal} = builder;

    // a shallow four-faced bay follows the facet at the turn of each arcade
    const path = Array.from({length: 5}, (_, i) => [
        w * (i * 0.25 - 0.5),
        0.746 * (1 - (i * 0.5 - 1) ** 2),
    ]);

    for (let i = 0; i < 4; i++) {
        edgePose(builder, path[i], path[i + 1], d => {
            panels(builder, d, 1, 6, d - 0.091, key + 0.174 * i, {brick: true, sash: true});

            sheetWall(
                builder,
                0,
                d,
                level(6),
                RED_RESIDENCE_SIDE_ROOF + 0.036,
                wallFinish.silicate,
                CLAY,
            );

            for (let j = 0; j < 6; j++) {
                box(metal, 0xaa_95_7f, 0, level(j) + 0.748, 0.064, d + 0.019, 0.084, 0.162);
            }

            if (i === 2) {
                fanlight(builder, -d * 0.494, level(6) + 2.744, 0.029, 1.235, 0.999, 1);
            }
        });
    }

    const y = level(6) + 0.575;
    const center = path[2][1] + 0.024;
    panels(builder, 2.935, 1, 1, 2.358, key + 0.452, {from: 6, z: center, brick: true});
    box(metal, 0xe2_dd_d5, 0, y + 1.929, center + 0.061, 2.581, 0.129, 0.125);

    builder.pose(0, 0, center, 0, () => {
        rake(builder, w, RED_RESIDENCE_SIDE_ROOF - 0.011, 1.366, 0);
    });

    for (const s of [-1, 1]) {
        box(builder.matte, red, w * 0.495 * s, level(6) + 2.601, 0.381, 0.081, 5.232, 0.766);
    }

    buildGlassRoof(
        builder,
        [...path, [w * 0.5, 0.763], [-w * 0.5, 0.763]],
        RED_RESIDENCE_SIDE_ROOF - 0.031,
        0.133,
        cap,
    );
};

const top = (builder, w, {role, s}, seed) => {
    const last = role === 'pair' || role === 'angle' || role === 'end' ? 6 : 8;

    if (role === 'centre') {
        panels(builder, w, 2, 9, 1.724, seed, {
            fan: [
                [1, 3, -1],
                [0, 2],
                [0, 6, -1],
                [1, 8],
                [1, 5],
            ],
        });

        const y = level(9);
        sheetWall(builder, 0, w, y, RED_RESIDENCE_MAIN_ROOF, wallFinish.silicate, CLAY);
        buildMansard(builder, w, y - 0.374, y + 1.689, {depth: 0.65, extra: 0.039});
        fanlight(builder, 0, y + 1.716, 0.095, 1.147, 1.154, 1);
        rake(builder, w, RED_RESIDENCE_MAIN_ROOF, 1.365);
    } else if (role === 'gallery') {
        panels(builder, w, 1, 7, w - 0.818, seed, {
            brick: true,
            sash: true,
            fan:
                s === 1
                    ? [
                          [0, 5],
                          [0, 3, -1],
                      ]
                    : [
                          [0, 1, -1],
                          [0, 4],
                      ],
        });

        const a = 1.583;
        panels(builder, w - 2 * a, 1, 1, 2.351, seed - 0.16, {brick: true, from: 7});

        for (const k of [-1, 1]) {
            panels(builder, a, 1, 1, 0.812, seed - 0.7 * k, {
                x: k * (w - a) * 0.5,
                brick: true,
                from: 7,
            });
        }

        arcadeTop(builder, w, level(8), RED_RESIDENCE_MAIN_ROOF - 0.081, seed, {
            wide: true,
            slope: -s,
            sides: true,
        });
    } else if (role === 'blind') {
        panels(builder, w, 1, 9, 1.541, seed, {
            fan:
                s < 0
                    ? [
                          [0, 6],
                          [0, 4, -1],
                      ]
                    : [[0, 7]],
        });

        overhang(builder, w, level(9), RED_RESIDENCE_MAIN_ROOF);

        buildMansard(builder, w, level(8) + 0.616, RED_RESIDENCE_MAIN_ROOF + 0.012, {
            slot: 1.989,
            arch: 1.377,
            round: 0.62,
            extra: 0.131,
        });
    } else if (role === 'jamb') {
        const height = w > 1 ? RED_RESIDENCE_MAIN_ROOF : RED_RESIDENCE_SIDE_ROOF + 0.563;
        sheetWall(builder, 0, w, RED_RESIDENCE_SHOP_TOP, height, wallFinish.silicate, CLAY);
    } else if (role === 'stair' || role === 'peak') {
        panels(builder, w, 1, 7, 2.121, seed, {
            brick: true,
            fan:
                s < 0
                    ? [[0, 1]]
                    : [
                          [0, 5, -1],
                          [0, 2],
                      ],
        });

        arcadeTop(builder, w, level(7), RED_RESIDENCE_SIDE_ROOF, seed, {slope: s});
    } else if (role === 'bow') {
        bow(builder, w, seed);
    } else if (role === 'wing') {
        const left = s < 0;
        const a = left ? 6.616 : 7.015;
        const n = left ? 4 : 5;
        panels(builder, a, 1, 6, a - 0.622, seed, {brick: true, sash: true, x: s * (a - w) * 0.5});

        panels(builder, w - a, n, 6, 1.932, seed + 0.358, {
            x: s * a * 0.5,
            fan: [
                [0, 4],
                [1, 2, -1],
                [2, 1],
                [n - 1, 4],
                [3, 5],
            ],
        });

        overhang(builder, w, level(6), RED_RESIDENCE_WING_ROOF, 1);

        for (let i = 0; i < 3; i++) {
            const x = (i - 1) * 6.14;

            builder.pose(x, RED_RESIDENCE_WING_ROOF, -2.131, 0, () =>
                rake(builder, 3.719, 0.021, 0.991),
            );
        }
    } else {
        const n = role === 'end' ? 1 : 2;

        let selectedFan;

        if (n === 1) {
            selectedFan = [[0, 2]];
        } else {
            selectedFan =
                s > 0
                    ? [
                          [0, 5, -1],
                          [1, 3],
                      ]
                    : [
                          [1, 1],
                          [0, 4],
                      ];
        }

        panels(builder, w, n, last + 1, 1.449, seed, {
            fan: selectedFan,
        });

        overhang(builder, w, level(last + 1), RED_RESIDENCE_SIDE_ROOF);

        buildMansard(builder, w, level(last) + 0.531, RED_RESIDENCE_SIDE_ROOF, {
            slot: w * 0.717,
            arch: 1.399,
            round: 0.827,
            extra: 0.077,
        });
    }
};

const court = builder => {
    const {box, metal} = builder;

    for (let i = 0; i < redResidenceRear.length - 1; i++) {
        if (i === 5) {
            continue;
        }

        edgePose(builder, redResidenceRear[i], redResidenceRear[i + 1], w => {
            const brick = i === 0 || i === 10;
            const high = i === 3 || i === 4 || i === 6 || i === 7;
            const n = brick ? 0 : Math.max(1, Math.round(w / 3.312));
            const count = high ? 8 : 6;
            const roof = high ? RED_RESIDENCE_SIDE_ROOF : RED_RESIDENCE_WING_ROOF;
            sheetWall(builder, 0, w, -1.221, 0.94, wallFinish.terracotta, 0x96_4d_48);

            buildElevation(builder, {
                w,
                n: Math.max(1, n),
                width: n ? 1.735 : 0,
                base: 0.94,
                h: RED_RESIDENCE_SHOP_TOP - 0.94,
                tile: wallFinish.silicate,
                color: CLAY,
                seed: 0.178 * i,
            });

            panels(builder, w, Math.max(1, n), count, n ? 1.667 : 0, 0.373 * i, {
                brick,
                fan:
                    n > 2
                        ? [
                              [0, 3],
                              [2, 1],
                          ]
                        : [],
            });

            overhang(builder, w, level(count), roof);

            if (high) {
                buildMansard(builder, w, roof - 4.562, roof, {
                    depth: 1.059,
                    slot: w * 0.724,
                    arch: 2.472,
                });
            }

            for (const s of [-1, 1]) {
                box(
                    metal,
                    0x91_40_29,
                    s * (w * 0.5 - 0.066),
                    roof * 0.5,
                    0.077,
                    0.156,
                    roof,
                    0.153,
                );
            }
        });
    }

    builder.pose(0, 0, 8.501, PI, () => {
        for (const [x, u, high] of [
            [-17.863, -11.017, 0],
            [-11.017, -4.163, 1],
            [-4.163, 10.59, 1],
            [10.59, 17.405, 1],
            [17.405, 24.113, 0],
        ]) {
            const w = u - x;
            const centre = w > 9;
            const landing = high && !centre;
            const roof = high ? RED_RESIDENCE_MAIN_ROOF : RED_RESIDENCE_SIDE_ROOF;
            const count = high ? 9 : 7;

            builder.pose((x + u) * 0.5, 0, 0, 0, () => {
                sheetWall(builder, 0, w, -1.116, RED_RESIDENCE_SHOP_TOP, wallFinish.silicate, CLAY);
                const n = centre ? 4 : 2;

                panels(builder, w, n, count, 1.628, x * 0.031, {
                    brick: landing,
                    fan: [
                        [1, 1],
                        [0, 4],
                        [1, 6, -1],
                    ],
                });

                overhang(builder, w, level(count), roof);

                if (landing) {
                    for (let j = 0; j < 2; j++) {
                        box(
                            metal,
                            red,
                            (j - 0.5) * 4.388,
                            (roof + RED_RESIDENCE_SHOP_TOP) * 0.5,
                            0.147,
                            0.418,
                            roof - RED_RESIDENCE_SHOP_TOP,
                            0.33,
                        );
                    }
                } else {
                    buildMansard(builder, w, roof - 4.698, roof, {
                        depth: 0.739,
                        slot: w * 0.777,
                        arch: 1.993,
                    });
                }
            });
        }
    });

    for (const [i, [x, z, a]] of redResidenceYardEntries.entries()) {
        builder.pose(x, 0, z, a, () => {
            buildEntrance(builder, 0, 0.026, builder.ground(x, z), {
                index: i + 1,
                color: 0xbb_7c_56,
                door: 0x65_3a_2b,
            });

            addAddressPlate(builder, 'Космонавтов', '29/12к1', 3.76, 3.42);
        });
    }
};

const roofDeck = builder => {
    const {box, metal, matte} = builder;
    const right = redResidenceFrontage.filter(r => r.s > 0);
    const left = redResidenceFrontage.filter(r => r.s < 0);

    const core = redResidenceFrontage
        .filter(r => ['blind', 'gallery', 'centre'].includes(r.role))
        .flatMap(r => r.line);

    buildGlassRoof(
        builder,
        [...core, [m + 14.211, 8.501], [m - 14.211, 8.501]],
        RED_RESIDENCE_MAIN_ROOF,
        0.166,
        cap,
        0x78_41_38,
    );

    const wing = (arr, end, x, s) => {
        const seq = arr.filter(r =>
            ['stair', 'pair', 'bow', 'angle', 'peak', 'end'].includes(r.role),
        );

        const path = [seq[0].line[0], ...seq.map(r => r.line[1])];
        buildGlassRoof(builder, [...path, ...end], RED_RESIDENCE_SIDE_ROOF, 0.156, cap, 0x81_51_4a);
        const {line} = arr.find(r => r.role === 'wing');
        const seam = s > 0 ? [line[0], redResidenceRear[3]] : [redResidenceRear[8], line[1]];

        edgePose(builder, ...seam, w => {
            sheetWall(
                builder,
                0,
                w,
                RED_RESIDENCE_WING_ROOF - 0.131,
                RED_RESIDENCE_SIDE_ROOF,
                wallFinish.silicate,
                CLAY,
            );

            box(metal, 0x90_46_35, 0, RED_RESIDENCE_WING_ROOF + 0.076, 0, w, 0.194, 0.259);
        });

        const outline =
            s > 0
                ? [...line, ...redResidenceRear.slice(1, 4)]
                : [...line, ...redResidenceRear.slice(8, 11)];

        buildGlassRoof(builder, outline, RED_RESIDENCE_WING_ROOF, 0.135, cap, 0x9a_4c_46);

        for (let i = 0; i < 3; i++) {
            const u = x + i * s * 2.914;
            box(matte, 0x9f_82_75, u, RED_RESIDENCE_SIDE_ROOF + 0.445, 15.746, 1.592, 0.979, 1.616);

            box(
                metal,
                slate,
                u,
                RED_RESIDENCE_SIDE_ROOF + 1.036,
                15.746,
                1.889,
                0.157,
                1.816,
                0,
                0.147,
            );
        }
    };

    wing(
        right,
        [redResidenceRear[3], redResidenceRear[4], redResidenceRear[5], [m + 14.211, 8.501]],
        m + 19.151,
        1,
    );

    wing(
        left,
        [[m - 14.211, 8.501], redResidenceRear[6], redResidenceRear[7], redResidenceRear[8]],
        m - 18.543,
        -1,
    );

    const high = RED_RESIDENCE_MAIN_ROOF + 0.036;

    for (const s of [-1, 1]) {
        box(
            matte,
            0x9e_59_48,
            m + s * 14.19,
            (RED_RESIDENCE_MAIN_ROOF + RED_RESIDENCE_SIDE_ROOF) * 0.5,
            16.181,
            0.147,
            RED_RESIDENCE_MAIN_ROOF - RED_RESIDENCE_SIDE_ROOF,
            15.471,
        );

        box(
            metal,
            TILE,
            m + s * 14.243,
            RED_RESIDENCE_MAIN_ROOF - 0.259,
            16.157,
            0.081,
            0.529,
            15.572,
        );

        box(matte, red, m + s * 7.993, high + 0.651, 13.114, 4.461, 1.523, 4.256);
        box(metal, cap, m + s * 7.993, high + 1.421, 13.114, 4.687, 0.123, 4.315);
        box(metal, slate, m + s * 10, high + 1.648, 13.591, 0.04, 3.344, 0.042);
    }
};

export const buildRedResidence = builder => {
    for (const [i, q] of redResidenceFrontage.entries()) {
        edgePose(builder, ...q.line, w => top(builder, w, q, 0.2313 + i * 0.1861));
    }

    buildRedResidenceShops(builder);
    court(builder);
    roofDeck(builder);
};
