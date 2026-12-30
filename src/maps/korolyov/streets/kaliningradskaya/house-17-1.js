import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {
    panels,
    oriel,
    blindEnd,
    skirting,
    edgePose,
    OCHRE,
    LEMON,
    MINT,
} from '../../buildings/facades/precast.js';
import {
    buildStairTower,
    buildStairwellLobby,
    buildSecurityDoor,
} from '../../buildings/facades/stairwell-entrances.js';

import {
    BLOCK17_ONE_STREET_SIDE,
    BLOCK17_ONE_BLIND_WALL,
    BLOCK17_ONE_EAST,
    BLOCK17_ONE_WEST,
    BLOCK17_ONE_LEFT_EDGE,
    BLOCK17_ONE_PORTICO,
    BLOCK17_ONE_NORTH,
    BLOCK17_ONE_INNER_DEPTH,
    BLOCK17_ONE_FRONT_DEPTH,
    BLOCK17_ONE_FIRST_DEPTH,
    block17OneCentralAxes,
    block17OnePorches,
    BLOCK17_ONE_FIRST_AXIS,
    block17OneBays,
    block17OneInnerCorner,
    block17OneWallJoint,
    block17OnePanelBays,
} from './house-17-1-plan.js';
import {
    getHouse17FloorLevel,
    HOUSE17_BASE_HEIGHT,
    HOUSE17_FLOOR_HEIGHT as h,
    HOUSE17_LANDING_HALF_WIDTH,
    HOUSE17_ORIEL_SHOULDER,
} from './house-17-2-plan.js';
import {buildHouse17StairHead, buildHouse17FlatRoof} from './house-17-2.js';
import {
    buildGlazedBalconyStack,
    buildPairedGlazedBalconies,
    TERRACOTTA_RED,
    TERRACOTTA_BRICK,
    TERRACOTTA_ROSE,
} from './house-17-balconies.js';
import {buildKaliningradskaya17Shops} from './house-17-shops.js';

const {PI} = Math;
const blush = 0xff_ee_d3;
const limestone = 0xff_ef_b4;
const plaster = 0xe6_ea_c0;
const glaze = 0x9e_db_da;
const face = (p, l, r, n, w, seed, options) => panels(p, (l + r) * 0.5, r - l, n, w, seed, options);

const grade = (builder, l, r, n, width, seed, stone = MINT, color = 0xe2_eb_ca) => {
    const w = r - l,
        x = 0.5 * (l + r);

    skirting(builder, x, w, 0, stone);

    buildElevation(builder, {
        w,
        x,
        n,
        width,
        base: HOUSE17_BASE_HEIGHT,
        h,
        seed,
        height: 1.524,
        color,
        tile: wallFinish.painted,
        kind: wallStyle.precast,
    });

    if (width > 0) {
        for (let i = 0; i < n; i++) {
            buildWindowGuard(
                builder,
                x + w * ((i + 0.5) / n - 0.5),
                HOUSE17_BASE_HEIGHT + 0.684,
                width,
                1.514,
                2,
            );
        }
    }
};

// a red bow at each end of the orange bay. Two of the four have open loggias above the entrance
const rearRed = builder => {
    const {box, metal, matte} = builder;

    for (const [i, z] of block17OnePanelBays.entries()) {
        builder.pose(22.716, 0, z, PI * 0.5, () => {
            const k = i === 0;
            const x = 0.001;

            const colors = {
                tint: k ? TERRACOTTA_RED : TERRACOTTA_BRICK,
                reach: 1.026,
                from: 1,
                open: k ? [5, 9, 10] : [3, 12],
                round: true,
            };

            buildPairedGlazedBalconies(builder, x, 7.615, 0.434 + i * 0.412, colors);
            const normal = {color: LEMON, stone: plaster, barred: true};
            face(builder, -6.365, -3.808, 1, 1.408, 0.174 + i * 0.162, normal);
            face(builder, 3.808, 6.369, 1, 1.384, 0.754 + i * 0.123, normal);

            for (const s of [-1, 1]) {
                buildCondenser(
                    builder,
                    s * 5.117,
                    getHouse17FloorLevel(s < 0 ? 6 + i * 5 : 9 + i * 3) + 0.324,
                    0.015,
                    1,
                    0.75,
                );
            }

            const u = k ? -1.902 : 1.902;
            const a = k ? 1 : -1;

            builder.pose(0, 0, 0.872, 0, () =>
                grade(
                    builder,
                    -u - 1.902,
                    -u + 1.902,
                    1,
                    1.897,
                    0.638 + i * 0.12,
                    plaster,
                    0xe8_c3_9c,
                ),
            );

            box(matte, 0xe7_db_a4, -u, 1.273, 0.431, 3.724, 4.163, 0.851);
            box(matte, glaze, u, 1.414, -0.14, 3.849, 4.922, 0.334);
            buildSecurityDoor(builder, u, 0.061, 0.477, 0x56_35_2f, 1.124);

            for (let j = 0; j < 4; j++) {
                box(
                    builder.concrete,
                    0xa9_a5_9b,
                    u,
                    -0.197 + 0.159 * j,
                    1.819 - 0.466 * j,
                    3.436,
                    0.671,
                    0.944,
                );
            }

            for (const s of [-1, 1]) {
                builder.rod(
                    metal,
                    0x79_44_35,
                    [u + a * 0.714 + s * 0.572, 0.5, 0.023],
                    [u + a * 0.714 + s * 0.572, -0.012, 2.411],
                    0.092,
                    0.075,
                );
            }

            box(matte, 0xe1_e0_c3, 0, 1.357, 0.397, 0.223, 5.02, 0.919);
        });

        for (const j of [1, 2, 4, 5]) {
            const k = i === 0 ? j + 6 : j;

            edgePose(builder, block17OneInnerCorner[k + 1], block17OneInnerCorner[k], w => {
                panels(builder, 0, w, 1, w > 1.853 && j % 2 === 0 ? 0.955 : 0, 0.364 + k * 0.116, {
                    stone: plaster,
                    color: OCHRE,
                    barred: true,
                });
            });
        }

        buildHouse17FlatRoof(builder, 22.72, z - 6.368, BLOCK17_ONE_NORTH + 0.069, z + 6.368, 1);
    }

    builder.pose(BLOCK17_ONE_NORTH, 0, 0, PI * 0.5, () => {
        const hi = BLOCK17_ONE_WEST + 5.78;

        buildGlazedBalconyStack(builder, BLOCK17_ONE_WEST + 2.008, 4.016, 0.456, {
            from: 1,
            tint: TERRACOTTA_RED,
            open: [6, 12],
        });

        grade(builder, BLOCK17_ONE_WEST, BLOCK17_ONE_WEST + 4.016, 1, 1.72, 0.298);
        face(builder, BLOCK17_ONE_WEST + 4.016, hi, 1, 1.038, 0.496, {stone: plaster});
        const start = -16.346;
        const end = -2.163;
        const x = (start + end) * 0.5;

        buildPairedGlazedBalconies(builder, x, 9.731, 0.177, {
            from: 1,
            round: true,
            reach: 1.579,
            tint: 0xbf_68_4e,
            shadow: true,
        });

        grade(builder, x - 4.866, x + 4.866, 2, 2.213, 0.366);

        for (const s of [-1, 1]) {
            const u = x + s * 5.978;
            panels(builder, u, 2.231, 1, 1.409, 0.424 - s * 0.234, {color: OCHRE, hide: s < 0});

            if (s < 0) {
                buildStairwellLobby(builder, u, 0, 2.23, 5, {stone: plaster});
            }
        }

        face(builder, 14.18, 16.381, 1, 1.301, 0.763);

        buildGlazedBalconyStack(builder, 18.121, 3.483, 0.546, {
            from: 1,
            tint: TERRACOTTA_RED,
            reach: 1.22,
            open: [7],
        });

        buildStairwellLobby(builder, 18.121, 0, 3.483, 4, {stone: plaster});
        face(builder, 19.86, BLOCK17_ONE_PORTICO, 1, 2.314, 0.752, {color: LEMON, barred: true});
        addAddressPlate(builder, 'Калининградская ул.', '17/1', 22.16, 3.621);
    });
};

const rearPink = builder => {
    const {box, matte} = builder;

    builder.pose(0, 0, BLOCK17_ONE_PORTICO, PI, () => {
        const [a, , c] = block17OnePorches;

        face(builder, -BLOCK17_ONE_NORTH, a - HOUSE17_LANDING_HALF_WIDTH - 9.219, 1, 2.161, 0.454, {
            color: OCHRE,
            barred: true,
            stone: plaster,
        });

        const start = a - HOUSE17_LANDING_HALF_WIDTH - 9.219;

        buildGlazedBalconyStack(builder, start + 1.416, 2.832, 0.761, {
            from: 1,
            tint: TERRACOTTA_ROSE,
            round: false,
        });

        grade(builder, start, start + 2.832, 1, 1.667, 0.142);

        face(builder, start + 2.832, a - HOUSE17_LANDING_HALF_WIDTH - 3.163, 1, 1.361, 0.138, {
            barred: true,
        });

        for (const [i, x] of block17OnePorches.entries()) {
            buildStairTower(builder, x, BLOCK17_ONE_INNER_DEPTH, {warm: true, stone: glaze});
            buildHouse17StairHead(builder, x, BLOCK17_ONE_INNER_DEPTH);
            const spacing = i === 0 ? 3.163 : 2.983;

            face(
                builder,
                x - HOUSE17_LANDING_HALF_WIDTH - spacing,
                x - HOUSE17_LANDING_HALF_WIDTH,
                1,
                1.427,
                0.264 + i * 0.139,
                {hide: true, color: blush},
            );

            buildStairwellLobby(
                builder,
                x - HOUSE17_LANDING_HALF_WIDTH - spacing * 0.5,
                0,
                spacing,
                3 - i,
                {color: blush, stone: glaze},
            );

            face(
                builder,
                x + HOUSE17_LANDING_HALF_WIDTH,
                x + HOUSE17_LANDING_HALF_WIDTH + 3.073,
                1,
                1.431,
                0.526 + i * 0.154,
                {color: blush, stone: MINT, barred: true},
            );

            if (i < 2) {
                const l = x + HOUSE17_LANDING_HALF_WIDTH + 3.073,
                    r = block17OnePorches[i + 1] - HOUSE17_LANDING_HALF_WIDTH - 2.983;

                buildPairedGlazedBalconies(builder, (l + r) * 0.5, r - l, 0.221 + i * 0.241, {
                    reach: 1.285,
                    tint: TERRACOTTA_ROSE,
                    from: 0,
                });
            }

            for (const [s, j] of [
                [-1, 4 + i * 3],
                [1, 1],
                [-1, 11 + i],
                [1, 6 + i * 4],
            ]) {
                buildCondenser(
                    builder,
                    x + s * 4.599,
                    getHouse17FloorLevel(j) + 0.438,
                    0.02,
                    s,
                    0.723,
                );
            }
        }

        const l = c + HOUSE17_LANDING_HALF_WIDTH + 3.073,
            r = -BLOCK17_ONE_LEFT_EDGE;

        buildGlazedBalconyStack(builder, l + (r - l) * 0.25, (r - l) * 0.5, 0.138, {
            round: false,
            tint: TERRACOTTA_ROSE,
            reach: 1.077,
        });

        buildGlazedBalconyStack(builder, l + 0.75 * (r - l), (r - l) * 0.5, 0.828, {
            round: true,
            tint: TERRACOTTA_ROSE,
            reach: 1.182,
            open: [3, 7, 10],
            wrap: 1,
        });

        box(matte, 0xe6_d6_c7, l + (r - l) * 0.5, 26.036, 1.124, 0.186, 47.891, 0.177);
    });
};

const pinkWall = builder => {
    const span = (BLOCK17_ONE_BLIND_WALL - BLOCK17_ONE_LEFT_EDGE) / 5,
        w = 4.442;

    const interiors = [
        [2, 6, 13],
        [4, 9],
        [7, 10, 14],
        [1, 5, 12],
        [2, 8],
        [5, 7, 9, 13],
    ];

    builder.pose(0, 0, BLOCK17_ONE_EAST, 0, () => {
        for (let i = 0; i <= 5; i++) {
            const u = BLOCK17_ONE_LEFT_EDGE + span * i;

            for (const s of [-1, 1]) {
                if ((!i && s < 0) || (i === 5 && s > 0)) {
                    continue;
                }

                const options = {
                    from: 1,
                    wall: blush,
                    tint: i === 2 ? 0xc3_86_7e : TERRACOTTA_ROSE,
                    reach: 1.105,
                    open: interiors[i],
                    wrap: -s,
                };

                buildGlazedBalconyStack(
                    builder,
                    u + s * w * 0.25,
                    w * 0.5,
                    0.159 + i * 0.112 + 0.033 * s,
                    options,
                );

                buildGlazedBalconyStack(
                    builder,
                    u + s * w * 0.75,
                    w * 0.5,
                    0.716 + i * 0.237 + 0.04 * s,
                    {...options, open: [], round: false, wrap: 0, reach: 0.87},
                );

                grade(
                    builder,
                    s < 0 ? u - w : u,
                    s < 0 ? u : u + w,
                    1,
                    2.374,
                    0.173 * i + 0.263 * s,
                    0x9e_c9_be,
                    blush,
                );
            }

            if (i === 5) {
                break;
            }

            const x = u + span * 0.5;

            panels(builder, x, span - w * 2, 2, 1.58, 0.266 + i * 0.231, {
                barred: true,
                stone: MINT,
                color: blush,
            });

            for (const s of [-1, 1]) {
                buildCondenser(
                    builder,
                    x + 1.733 * s,
                    getHouse17FloorLevel(((i * 3 + s * 3 + 12) % 15) + 1) + 0.451,
                    0.029,
                    -s,
                    0.813,
                );
            }
        }
    });
};

const front = builder => {
    const common = {barred: true, color: limestone, stone: glaze, bordered: true};

    builder.pose(BLOCK17_ONE_STREET_SIDE, 0, 0, -PI * 0.5, () => {
        const [a, b, c, d] = block17OneBays;

        for (const [i, x] of block17OneBays.entries()) {
            oriel(builder, x, 0.339 + i * 0.189, common);
        }

        face(
            builder,
            -block17OneWallJoint.at(-1)[1],
            a - HOUSE17_ORIEL_SHOULDER,
            1,
            0,
            0.472,
            common,
        );

        for (const [i, x] of block17OneCentralAxes.entries()) {
            const l = block17OneBays[i * 2] + HOUSE17_ORIEL_SHOULDER,
                r = block17OneBays[i * 2 + 1] - HOUSE17_ORIEL_SHOULDER;

            face(builder, l, x - HOUSE17_LANDING_HALF_WIDTH, 1, 1.311, 0.123 + i * 0.31, {
                ...common,
                hide: true,
            });

            face(builder, x + HOUSE17_LANDING_HALF_WIDTH, r, 1, 1.407, 0.717 + i * 0.131, {
                ...common,
                hide: true,
            });

            buildStairTower(builder, x, BLOCK17_ONE_FRONT_DEPTH, {warm: true, stone: glaze});
            buildHouse17StairHead(builder, x, BLOCK17_ONE_FRONT_DEPTH);

            for (const [s, j] of [
                [1, 5],
                [1, 13],
                [-1, 8],
            ]) {
                buildCondenser(
                    builder,
                    x + 4.392 * s,
                    getHouse17FloorLevel(j + i) + 0.387,
                    0.04,
                    -s,
                    0.79,
                );
            }
        }

        face(
            builder,
            b + HOUSE17_ORIEL_SHOULDER,
            c - HOUSE17_ORIEL_SHOULDER,
            2,
            2.594,
            0.516,
            common,
        );

        face(builder, d + HOUSE17_ORIEL_SHOULDER, -BLOCK17_ONE_WEST, 1, 0, 0.338, common);
        addAddressPlate(builder, 'Калининградская ул.', '17/1', 36.844, 4.834);
    });

    builder.pose(BLOCK17_ONE_BLIND_WALL, 0, 0, -PI * 0.5, () => {
        face(
            builder,
            -BLOCK17_ONE_EAST,
            BLOCK17_ONE_FIRST_AXIS - HOUSE17_LANDING_HALF_WIDTH,
            2,
            0,
            0.662,
            {...common, color: blush},
        );

        buildStairTower(builder, BLOCK17_ONE_FIRST_AXIS, BLOCK17_ONE_FIRST_DEPTH, {
            warm: true,
            stone: glaze,
        });

        buildHouse17StairHead(builder, BLOCK17_ONE_FIRST_AXIS, BLOCK17_ONE_FIRST_DEPTH);

        const l = BLOCK17_ONE_FIRST_AXIS + HOUSE17_LANDING_HALF_WIDTH,
            r = -block17OneWallJoint[0][1];

        buildPairedGlazedBalconies(builder, (l + r) * 0.5, r - l, 0.661, {
            from: 1,
            round: false,
            tint: TERRACOTTA_ROSE,
        });

        grade(builder, l, r, 2, 2.041, 0.513, glaze);
    });

    for (let i = 1; i < block17OneWallJoint.length; i++) {
        edgePose(builder, block17OneWallJoint[i - 1], block17OneWallJoint[i], w => {
            panels(builder, 0, w, 1, i === 2 ? 1.427 : 0, 0.717 + i * 0.11, {
                ...common,
                stone: MINT,
            });

            if (i === 2) {
                for (const edgePoseHeight of [3, 5, 12, 16]) {
                    buildCondenser(builder, 0, getHouse17FloorLevel(edgePoseHeight) + 0.477);
                }
            }
        });
    }

    builder.pose((BLOCK17_ONE_NORTH + BLOCK17_ONE_STREET_SIDE) * 0.5, 0, BLOCK17_ONE_WEST, PI, () =>
        blindEnd(builder, BLOCK17_ONE_STREET_SIDE - BLOCK17_ONE_NORTH, OCHRE, plaster, false, true),
    );

    builder.pose(
        BLOCK17_ONE_LEFT_EDGE,
        0,
        (BLOCK17_ONE_EAST + BLOCK17_ONE_PORTICO) * 0.5,
        PI * 0.5,
        () => blindEnd(builder, BLOCK17_ONE_EAST - BLOCK17_ONE_PORTICO, OCHRE, MINT),
    );
};

export const buildKaliningradskaya17Block1 = builder => {
    rearRed(builder);
    rearPink(builder);
    front(builder);
    pinkWall(builder);

    buildHouse17FlatRoof(
        builder,
        BLOCK17_ONE_LEFT_EDGE,
        BLOCK17_ONE_PORTICO,
        BLOCK17_ONE_BLIND_WALL,
        BLOCK17_ONE_EAST,
        13,
    );

    buildHouse17FlatRoof(
        builder,
        BLOCK17_ONE_NORTH,
        BLOCK17_ONE_WEST,
        BLOCK17_ONE_STREET_SIDE,
        16.833,
        8,
    );

    buildHouse17FlatRoof(
        builder,
        BLOCK17_ONE_NORTH,
        16.817,
        BLOCK17_ONE_BLIND_WALL,
        BLOCK17_ONE_PORTICO,
        1,
    );

    buildKaliningradskaya17Shops(builder);
};
