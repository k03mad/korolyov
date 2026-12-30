import {
    buildEntrance,
    buildTowerRoof,
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {buildMallWall, buildSteelRail} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {
    buildTowerWindows,
    buildTowerCurtainWall,
} from '../../../../../city/architecture/tower-cladding.js';

import {staggeredHouseLandings} from './staggered-houses-plan.js';

const {PI} = Math;
const silver = 0x9a_99_97;
const cherry = 0xcc_27_20;
const ink = 0x30_2a_2b;
const slate = 0x50_4b_4a;
const cream = 0xe6_e5_dc;
const white = 0xf5_f2_ea;
const plinth = 0x73_70_6b;
const sand = 0xc9_9c_89;

const base = 0.711,
    h = 2.862,
    roof = base + 14 * h;

const ceramic = (
    builder,
    x,
    z,
    w,
    n,
    color,
    width = 1.583,
    height = 1.515,
    start = base,
    count = 14,
) => {
    buildElevation(builder, {
        w,
        x,
        z,
        n,
        width,
        base: start,
        h,
        rows: count,
        color,
        kind: wallStyle.flat,
        tile: wallFinish.tile,
        height,
        seed: 0.512 + x * 0.074 + z * 0.057,
    });
};

const lobby = (builder, x, d, i, col) => {
    builder.pose(x, 0, d, 0, () => {
        builder.box(builder.matte, col, 0, 1.559, 1.246, 6.821, 4.087, 2.526);
        builder.box(builder.metal, slate, 0, 3.682, 1.384, 6.981, 0.255, 2.902);
        builder.box(builder.metal, 0x93_95_94, 0, 3.984, 1.451, 7.088, 0.574, 2.939);

        buildShopBay(builder, 0.822, 2.551, 4.522, 0.386, 3.077, {
            id: 5,
            n: 5,
            frame: slate,
            sill: 1.961,
        });

        buildShopBay(builder, -2.131, 2.554, 1.455, 0.387, 3.052, {
            id: 6,
            n: 1,
            door: 0,
            frame: slate,
        });

        builder.box(builder.metal, 0x59_4a_44, -2.096, 1.475, 2.643, 1.383, 2.113, 0.092);
        builder.box(builder.metal, 0xbf_b9_af, -1.621, 1.586, 2.721, 0.053, 0.329, 0.096);
        builder.box(builder.matte, ink, -2.596, 1.783, 2.733, 0.161, 0.319, 0.113);
        builder.panel(builder.letters(String(i + 1)), white, -2.116, 2.217, 2.713, 0.318, 0.266);

        builder.box(
            builder.lamp,
            builder.light(0xff_de_c6),
            -1.955,
            3.501,
            2.802,
            0.539,
            0.095,
            0.119,
        );

        buildStoop(builder, -2.103, 2.516, 2.378, 0.419, 3, 0.161, 0.559, false);
        builder.level(168);

        for (let j = 0; j < 39; j++) {
            builder.box(builder.metal, slate, (j - 19) * 0.181, 3.994, 2.938, 0.026, 0.566, 0.028);
        }

        builder.level(0);

        for (const s of [-1, 1]) {
            builder.pose(3.451 * s, 0, 1.379, -s * PI * 0.5, () => {
                buildShopBay(builder, 0, 0.014, 2.093, 0.383, 3.102, {
                    id: 6,
                    n: 2,
                    frame: silver,
                    sill: 1.119,
                });
            });
        }
    });
};

// each entrance is framed by two narrow stacks of glazed balconies and double-height stair landings
export const buildStaggeredApartments = (builder, building) => {
    const caramel = building.id === 5201;

    const tile = caramel ? 0xe0_b6_8f : 0xce_c6_b8,
        wall = caramel ? 0xab_5f_50 : 0xcf_aa_97;

    const edge = building.w * 0.5;
    const d = building.l * 0.5;
    const centres = staggeredHouseLandings[building.id];
    const pitch = building.w / centres.length;
    const shade = caramel ? 0xbd_9a_76 : 0x87_63_5b;

    builder.box(
        builder.concrete,
        plinth,
        0,
        0.136,
        0,
        building.w + 0.027,
        1.299,
        building.l + 0.017,
    );

    for (const s of [-1, 1]) {
        builder.pose(edge * s, 0, 0, -s * PI * 0.5, () => {
            ceramic(builder, 0, 0, 2 * d, 3, cream, 0);

            for (let i = 0; i < 14; i++) {
                builder.box(builder.matte, silver, 0, base + i * h, 0.041, 2 * d, 0.061, 0.077);
            }
        });
    }

    for (const [i, x] of centres.entries()) {
        const width = pitch * 0.5;
        const a = (i - centres.length * 0.5 + 0.5) * pitch;

        for (const s of [-1, 1]) {
            const u = a + s * width * 0.75;
            ceramic(builder, a + s * width * 0.369, d, width * 0.262, 1, wall, 1.691);

            buildTowerCurtainWall(
                builder,
                a + s * width * 0.369,
                d + 0.711,
                width * 0.256,
                0.733,
                base + h,
                h,
                13,
                {
                    n: 4,
                    cut: 0.567,
                    tones: [[13, shade]],
                    rail: slate,
                    seed: 0.113 + a * 0.041 + s * 0.306,
                },
            );

            ceramic(builder, a + s * width * 0.124, d, width * 0.251, 1, wall, 1.224, 0.956);
            ceramic(builder, a + s * width * 0.75, d, width * 0.5, 2, tile, 2.113, 1.533);

            for (let j = 0; j < 14; j++) {
                builder.box(
                    builder.matte,
                    silver,
                    u,
                    base + j * h,
                    d + 0.012,
                    width * 0.5,
                    0.048,
                    0.041,
                );

                builder.box(
                    builder.matte,
                    silver,
                    a + s * width * 0.126,
                    base + j * h,
                    d + 0.012,
                    width * 0.251,
                    0.048,
                    0.041,
                );
            }

            buildCondenser(builder, u + 0.481, base + h * (5 + i + s) + 0.481, d + 0.116);
        }

        lobby(builder, x, d, i, caramel ? 0x73_59_44 : 0xc2_b7_ae);

        builder.pose(a, 0, 0, PI, () => {
            ceramic(builder, 0, d, width, 4, sand, 1.368);

            buildTowerCurtainWall(builder, 0, d + 1.069, width - 0.194, 1.097, base + h, h, 13, {
                n: 14,
                cut: 0.55,
                tones: [[13, shade]],
                rail: slate,
                seed: building.seed + i * 0.387,
            });

            for (const s of [-1, 1]) {
                const v = width * 0.75 * s;
                ceramic(builder, v, d, width * 0.5, 2, tile, s < 0 ? 1.617 : 1.979);

                builder.box(
                    builder.matte,
                    tile,
                    s * (width * 0.5 - 0.043),
                    base + h * 7.54,
                    d + 0.551,
                    0.237,
                    13.124 * h,
                    1.227,
                );

                for (let j = 0; j < 14; j++) {
                    builder.box(
                        builder.matte,
                        silver,
                        v,
                        base + j * h,
                        d + 0.011,
                        width * 0.5,
                        0.052,
                        0.04,
                    );
                }

                for (let j = 1; j < 5; j++) {
                    buildCondenser(
                        builder,
                        v + 0.561 * s,
                        base + h * (j * 2 + 2 - (i % 2)) + 0.415,
                        d + 0.124,
                    );
                }

                if ((i + s) % 2) {
                    buildRainPipe(builder, v + s * 1.697, roof, d + 0.097);
                }
            }
        });
    }

    addAddressPlate(builder, building.street, building.number, edge - 2.214, 3.147, d + 0.159);
    builder.box(builder.matte, silver, 0, roof + 0.52, 0, building.w, 1.109, building.l);

    for (let i = 0; i < (caramel ? 2 : 1); i++) {
        const w = caramel ? building.w * 0.5 : building.w;

        builder.pose(caramel ? w * (i - 0.5) : 0, 0, 0, 0, () =>
            buildTowerRoof(builder, w, building.l, roof + 1.052, building.seed + i * 0.021),
        );
    }
};

const salon = builder => {
    const bus = builder.graphic(
        'strizh-side',
        1412,
        554,
        (ctx, w, canvasHeight) => {
            ctx.fillStyle = '#bd231d';
            ctx.fillRect(0, 0, w, canvasHeight);
            ctx.fillStyle = '#412526';
            ctx.fillRect(104, 161, 1202, 231);

            for (let i = 0; i < 8; i++) {
                const left = 21 + 173 * i;
                ctx.fillStyle = '#f6efdb';
                ctx.fillRect(left, 14, 163, 111);
                ctx.fillStyle = '#251f20';
                ctx.beginPath();
                ctx.arc(left + 82, 76, 25, 0, 2 * PI);
                ctx.ellipse(left + 71, 129, 53, 33, 0.136, 0, 2 * PI);
                ctx.fill();
            }

            for (let i = 0; i < 5; i++) {
                const x = 276 + i * 209;
                ctx.fillStyle = '#eff0ed';
                ctx.fillRect(x, 316, 196, 219);
                ctx.fillStyle = '#242123';
                ctx.beginPath();
                ctx.arc(x + 92, 395, 39, 0, 2 * PI);
                ctx.ellipse(x + 86, 517, 68, 99, i % 2 ? -0.232 : 0.151, PI, 2 * PI);
                ctx.lineTo(x + 155, 535);
                ctx.lineTo(x + 21, 534);
                ctx.fill();
                ctx.strokeStyle = '#242123';
                ctx.lineWidth = 7;
                ctx.beginPath();
                ctx.moveTo(x + 93, 506);
                ctx.lineTo(x + 174, 438);
                ctx.lineTo(x + 167, 399);
                ctx.stroke();
            }

            ctx.fillStyle = '#d82520';
            ctx.fillRect(0, 125, w, 181);
            ctx.fillStyle = '#faf4ec';
            ctx.textBaseline = 'middle';
            ctx.font = '900 130px Georgia';
            ctx.fillText('СТРИЖ', 71, 216, 564);
            ctx.font = 'bold 92px Arial';
            ctx.fillText('САЛОН КРАСОТЫ', 673, 221, 681);
            ctx.strokeStyle = '#e7e1d3';
            ctx.lineWidth = 6;
            ctx.strokeRect(4, 4, w - 8, canvasHeight - 8);
        },
        false,
    );

    builder.pose(-41.074, 0, 6.235, PI * 0.5, () => {
        builder.box(builder.metal, cherry, 1.121, 2.426, 0.174, 10.447, 4.718, 0.344);
        builder.panel(bus, white, 1.117, 2.729, 0.391, 10.287, 3.994);

        for (const x of [-2.526, 4.877]) {
            builder.orb(builder.matte, ink, x, 0.359, 0.433, 0.652, 0.667, 0.064, 14);
            builder.orb(builder.metal, silver, x, 0.359, 0.501, 0.389, 0.39, 0.066, 14);
        }

        for (const x of [-4.117, 6.396]) {
            for (let i = 0; i < 12; i++) {
                builder.orb(
                    builder.lamp,
                    builder.light(0xff_da_ae),
                    x,
                    0.637 + i * 0.347,
                    0.449,
                    0.062,
                    0.063,
                    0.078,
                    6,
                );
            }
        }
    });

    buildShopBay(builder, -39.789, 12.681, 2.319, 1.054, 2.899, {
        id: 5,
        n: 2,
        door: 0,
        frame: cream,
        sill: 0.178,
    });

    builder.box(builder.metal, cherry, -39.881, 3.979, 12.936, 2.698, 0.077, 1.017);
    builder.box(builder.metal, cherry, -41.089, 2.274, 12.776, 0.489, 3.634, 0.518);
    builder.box(builder.matte, cherry, -38.378, 0.889, 13.308, 0.308, 1.828, 1.989);
    buildStoop(builder, -39.756, 12.391, 2.477, 1.062, 6, 0.171, 0.828, false);

    for (const s of [-1, 1]) {
        buildSteelRail(
            builder,
            -39.746 + s * 1.188,
            13.418,
            -39.746 + s * 1.188,
            15.224,
            1.021,
            0.001,
            0.838,
            1.05,
            cherry,
        );
    }

    addAddressPlate(builder, 'проспект Космонавтов', '13', -36.767, 3.317, 12.744);
};

const quiet = 0xe2_df_d5;
const mustard = 0xb7_a6_75;

const floor = 2.942,
    sill = 0.887,
    top = sill + floor * 14;

const bay = (builder, x, z, width, seed) => {
    const cut = Math.min(0.812, width * 0.216);

    const path = [
        [x - width * 0.5, z],
        [x - width * 0.5 + cut, z + 0.958],
        [x + width * 0.5 - cut, z + 0.958],
        [x + width * 0.5, z],
    ];

    buildGlassRibbon(builder, path, sill + floor, top, {
        n: Math.round(width / 0.773) + 1,
        rows: 13,
        pitch: floor,
        unit: 5,
        recess: 0.638,
        tint: quiet,
        loggia: true,
        seed,
    });

    for (const [u, v] of path) {
        builder.box(builder.metal, silver, u, sill + 7.5 * floor, v, 0.107, 13 * floor, 0.114);
    }

    for (let i = 1; i <= 14; i++) {
        const y = sill + floor * i;

        for (let j = 1; j < 4; j++) {
            buildMallWall(builder, path[j - 1], path[j], w => {
                builder.box(builder.matte, quiet, 0, y + 0.151, 0.054, w + 0.077, 0.961, 0.148);
                builder.box(builder.metal, slate, 0, y - 0.346, 0.099, w + 0.087, 0.103, 0.106);
            });
        }
    }
};

// the south wall steps back at the corner and folds into a short side wing
export const buildKosmonavtov13 = builder => {
    builder.box(builder.concrete, plinth, -7.241, 0.061, 5.813, 67.609, 1.692, 13.562);
    builder.box(builder.concrete, plinth, 33.011, 0.061, -2.974, 16.065, 1.692, 19.156);

    const facade = (a, b, z, panes, rev = 0) =>
        buildMallWall(builder, a, b, w => {
            let u = -w * 0.5;

            for (const [ratio, n, color, width, balcony = false] of panes) {
                const size = w * ratio,
                    x = u + size * 0.5;

                buildTowerWindows(
                    builder,
                    x,
                    z,
                    size + 0.009,
                    sill,
                    floor,
                    14,
                    color,
                    width,
                    1.563,
                    n,
                    0.627 + 0.213 * x,
                );

                if (balcony) {
                    bay(builder, x, z + 0.003, size - 0.036, 0.256 + x * 0.184);
                } else {
                    for (let i = 1; i < 15; i++) {
                        builder.box(
                            builder.matte,
                            0xb7_b5_af,
                            x,
                            sill + floor * i,
                            z + 0.019,
                            size,
                            0.041,
                            0.046,
                        );
                    }

                    if (width && rev !== 2) {
                        for (const mallWallHeight of [2, 6, 9, 13]) {
                            if (Math.floor(Math.abs(31 * x) + mallWallHeight) % 3 !== 1) {
                                continue;
                            }

                            buildCondenser(
                                builder,
                                x + (mallWallHeight % 2 ? 1 : -1) * 0.551,
                                sill + mallWallHeight * floor + 0.084,
                                z + 0.124,
                            );
                        }
                    }
                }

                u += size;
            }

            builder.box(builder.matte, quiet, 0, top + 0.444, z - 0.078, w + 0.018, 0.953, 0.167);
            builder.box(builder.metal, silver, 0, top + 0.966, z, w + 0.096, 0.126, 0.231);
        });

    const a = [-41.048, -0.893],
        b = [24.951, -0.936],
        c = [24.957, -12.534],
        d = [41.046, -12.534];

    const e = [41.041, 6.615],
        f = [26.511, 6.596],
        g = [26.521, 12.556],
        l = [-41.048, 12.556];

    const plain = [[1, 3, quiet, 0]];

    const blocks = [
        [0.243, 2, quiet, 1.763, true],
        [0.218, 1, quiet, 1.641, true],
        [0.287, 2, quiet, 1.453],
        [0.252, 2, mustard, 1.455],
    ];

    facade(
        l,
        g,
        0,
        Array.from({length: 3}, () => blocks.map(q => [q[0] / 3, ...q.slice(1)])).flat(),
    );

    facade(g, f, 0, [[1, 2, quiet, 1.322, true]]);

    facade(f, e, 0, [
        [0.281, 1, quiet, 1.509],
        [0.419, 2, quiet, 1.551, true],
        [0.3, 1, mustard, 1.272],
    ]);

    facade(e, d, 0, [
        [0.327, 2, mustard, 1.531],
        [0.377, 2, quiet, 1.589, true],
        [0.296, 2, quiet, 1.557],
    ]);

    facade(d, c, 0, [
        [0.321, 2, quiet, 1.512],
        [0.409, 2, mustard, 1.312],
        [0.27, 1, quiet, 1.613],
    ]);

    facade(c, b, 0, [
        [0.39, 1, quiet, 1.45],
        [0.61, 2, quiet, 1.583, true],
    ]);

    facade(
        b,
        a,
        0,
        Array.from({length: 3}, () => [
            [0.124, 2, quiet, 1.597],
            [0.095, 2, mustard, 1.157],
            [1 / 3 - 0.219, 2, quiet, 1.484],
        ]).flat(),
        1,
    );

    facade(a, l, 0, plain, 2);

    builder.pose(-7.262, 0, 5.788, 0, () =>
        buildTowerRoof(builder, 67.537, 13.473, top + 0.939, 0.613),
    );

    builder.pose(33.036, 0, -2.979, PI * 0.5, () =>
        buildTowerRoof(builder, 19.11, 15.996, top + 0.937, 0.166),
    );

    for (const [j, x] of [-24.782, -5.298, 17.412].entries()) {
        builder.pose(x, 0, -1.097, PI, () => {
            buildEntrance(builder, 0, 0, 0.108, {color: quiet, index: j + 1, door: slate});
        });
    }

    salon(builder);
};
