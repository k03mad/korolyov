import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    ellipse,
    buildGlassRoof,
    buildGlassRibbon,
} from '../../../../../city/architecture/curtain-wall.js';
import {buildLowerGallery} from '../../../../../city/shops/chizhik.js';
import {random} from '../../../../../core/planar.js';

import {
    buildStatusPorch,
    buildStatusWestArcade,
    buildStatusClinicEntrance,
} from './status-entrances.js';

const {PI} = Math,
    half = PI * 0.5;

const steel = 0xa7_b0_b3;
const silver = 0xd6_d9_d8;
const dark = 0x46_50_59;
const white = 0xee_e9_e5;
const floor = 4.874;
const ceiling = 22.178;
const level = 3.111;
const cap = ceiling + 19 * level;

const rear = [
    [58.43, 12.33],
    [30.19, -19.24],
    [-38.41, -19.24],
    [-40.2, -17.63],
    [-39.88, -16.21],
    [-35.73, -11.48],
    [-57.96, 7.14],
    [-54.7, 9.82],
    [-58.43, 13.83],
];

const left = [
    [-58.43, 13.83],
    [-33.19, 13.89],
    [-28.16, 13.46],
];

const sweep = [
    [-28.16, 13.46],
    [-20.31, 6.52],
    [-18.7, 5.16],
    [-16.93, 4.089],
    [-14.982, 3.456],
    [-12.28, 3.1],
    [-3.37, 3.08],
    [-2.324, 3.218],
    [-1.222, 3.772],
    [-0.294, 4.457],
];

const bow = [
    sweep.at(-1),
    [0.881, 5.524],
    [2.248, 6.347],
    [4.218, 7.059],
    [6.758, 7.383],
    [9.062, 7.191],
    [11.238, 6.697],
    [13.162, 5.792],
    [14.901, 4.465],
    [16.452, 3.85],
    [18.371, 3.597],
];

const stairs = [
    [18.371, 3.597],
    [23.954, 3.597],
    [26.175, 3.88],
    [34.632, 5.932],
    [36.44, 5.93],
];

const east = [
    [36.44, 5.93],
    [45.16, 13.22],
    [47.85, 13.46],
    [50.53, 12.1],
    [58.43, 12.33],
];

const skyline = builder => {
    const first = [-18.353, -16.725];
    const end = [5.926, 5.611];
    const front = [first, end];

    const rearL = [-18.353, -19.174],
        rearR = [14.951, -19.174];

    const curve = [...ellipse(5.926, -6.483, 13.143, 12.094, half, -0.617, 21), rearR];
    const base = {seed: 0.276, h: level, home: true, recess: 0.678};

    buildGlassRibbon(builder, front, ceiling, cap, {
        ...base,
        n: 24,
        unit: 4,
        slope: 0.512,
        offset: 1.55,
    });

    buildGlassRibbon(builder, curve, ceiling, cap, {...base, n: 28, seed: 0.491});
    buildGlassRibbon(builder, [rearR, rearL], ceiling, cap, {...base, n: 25, seed: 0.798});

    buildGlassRibbon(builder, [rearL, first], ceiling, cap, {
        ...base,
        n: 2,
        seed: 0.578,
        recess: 0,
    });

    buildGlassRoof(builder, [first, ...curve, rearL], cap + 0.139, 0.331);
    // the glass continues above the roof as a triangular screen carrying the name
    const peak = cap + 6.318;
    buildGlassRibbon(builder, front, cap, [peak, cap + 1.91], {n: 24, pitch: level, seed: 0.427});
    buildGlassRibbon(builder, [rearL, first], cap, peak, {n: 2, pitch: level, seed: 0.225});

    buildGlassRibbon(builder, [rearR, rearL], cap, [cap + 2.318, peak], {
        n: 25,
        pitch: level,
        seed: 0.418,
    });

    const {rod, box, pose, metal, matte, lamp, light} = builder;
    const run = Math.hypot(end[0] - first[0], end[1] - first[1]);
    const a = Math.atan2(end[1] - first[1], end[0] - first[0]);

    const sign = builder.graphic(
        'business-status',
        920,
        263,
        (ctx, w, h) => {
            ctx.fillStyle = '#fffcf4';
            ctx.fillRect(8, 16, w - 16, 9);
            ctx.fillRect(8, h - 23, w - 16, 9);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '208px Georgia, serif';
            ctx.fillText('СТАТУС', 0.5 * w, 141, w - 16);
        },
        true,
    );

    pose(first[0], 0, first[1], a, () => {
        const edge = light(0xc0_ea_ff, 1.039);
        const last = cap + 1.956;
        rod(metal, white, [0, peak, 0.02], [run, last, 0.019], 0.179, 0.191);
        rod(metal, steel, [0, ceiling, 0], [0, peak, 0], 0.243, 0.244);
        const tip = 0.512 * (cap - ceiling - 1.55);
        rod(metal, silver, [0, ceiling + 1.55, 0.084], [tip, cap, 0.084], 0.463, 0.241);
        rod(lamp, edge, [0.327, ceiling + 1.55, 0.183], [tip + 0.32, cap, 0.183], 0.037, 0.039);
        rod(metal, white, [run, ceiling, 0.053], [run, last, 0.056], 0.126, 0.133);

        for (const y of [cap + 0.3, cap + 3.156]) {
            box(metal, dark, 6.978, y, 0.109, 11.971, 0.094, 0.27);
        }

        builder.panel(sign, light(0xff_ff_ff, 1.111), 6.978, cap + 1.731, 0.292, 11.911, 3.374);
    });

    const paths = [
        [
            [first[0], peak, first[1]],
            [rearL[0], peak, rearL[1]],
            [rearR[0], cap + 2.338, rearR[1]],
        ],
        [
            [first[0], cap + 0.166, first[1]],
            [end[0], cap + 0.166, end[1]],
        ],
    ];

    for (const path of paths) {
        builder.line(metal, steel, path, 0.179);
    }

    // stacked recessed service galleries with shallow concrete slab ends
    for (const i of [1, 13]) {
        const [x, z] = curve[i],
            [u, v] = curve[i + 1],
            skylineAngle = Math.atan2(v - z, u - x);

        pose((x + u) * 0.5, ceiling, (z + v) * 0.5, skylineAngle, () => {
            const h = cap - ceiling;
            box(matte, 0x54_5e_62, 0, h * 0.5, 0.087, 2.189, h, 0.257);

            for (const s of [-1, 1]) {
                box(metal, silver, s * 1.07, h * 0.5, 0.603, 0.181, h, 1.324);
            }

            for (let j = 0; j < 19; j++) {
                const y = j * level;
                box(matte, silver, 0, y + 0.016, 0.798, 2.304, 0.266, 1.328);
                box(metal, steel, 0, y + 1.079, 1.38, 2.167, 0.061, 0.071);
                box(metal, steel, 0, y + 0.673, 1.397, 2.167, 0.041, 0.046);

                for (const s of [-1, 1]) {
                    box(metal, steel, 0.627 * s, y + 0.592, 1.378, 0.04, 1.064, 0.04);
                }
            }

            box(matte, silver, 0, h, 0.798, 2.307, 0.303, 1.343);
        });
    }

    pose(-3.17, 0, -12.653, PI, () => {
        box(metal, 0xa7_ab_a7, 0, cap + 1.113, 0, 13.255, 2.317, 6.745);

        for (let i = 0; i < 5; i++) {
            box(metal, dark, -4.819 + 2.4 * i, cap + 1.198, 3.432, 2.057, 1.196, 0.148);
        }

        rod(metal, steel, [-0.6, cap + 2.091, -0.269], [-0.6, cap + 4.357, -0.269], 0.074);
    });
};

const backWalls = builder => {
    const {pose, box, metal, matte} = builder;

    for (let i = 1; i < rear.length; i++) {
        const [x, z] = rear[i - 1],
            [u, v] = rear[i];

        const len = Math.hypot(u - x, v - z);
        const a = Math.atan2(v - z, u - x);
        const plain = i === 1 || i === 2 || i === 6;

        pose((x + u) * 0.5, 0, (z + v) * 0.5, a, () => {
            if (plain) {
                const span = Math.round(len / 6.767);
                const s = len / span;

                for (let j = 0; j < span; j++) {
                    const mid = (j + 0.5 - span * 0.5) * s;

                    if ((i + j) % 3 === 1) {
                        box(
                            matte,
                            silver,
                            mid,
                            ceiling * 0.5 - 0.243,
                            -0.189,
                            s + 0.01,
                            ceiling + 0.468,
                            0.378,
                        );
                    } else {
                        buildGlassRibbon(
                            builder,
                            [
                                [mid - s * 0.5, 0],
                                [mid + s * 0.5, 0],
                            ],
                            floor,
                            ceiling,
                            {
                                rows: 5,
                                recess: i === 1 ? 0.841 : 0.918,
                                seed: 0.382 + i * 0.1941 + j * 0.1371,
                            },
                        );

                        box(
                            builder.granite,
                            0xb7_af_ab,
                            mid,
                            floor * 0.5 - 0.317,
                            -0.167,
                            s + 0.02,
                            floor + 0.685,
                            0.313,
                        );
                    }

                    box(metal, steel, mid - s * 0.5, ceiling * 0.5, -0.129, 0.151, ceiling, 0.482);

                    if (j === 0 || j % 4 === 2) {
                        box(metal, dark, mid, 1.413, 0.022, 3.133, 3.073, 0.164);
                        box(metal, 0x74_80_87, mid, 1.332, 0.079, 2.967, 2.861, 0.074);
                        box(metal, steel, mid, 2.961, 0.754, 3.41, 0.148, 1.658, 0, 0.129);

                        for (let k = 1; k < 11; k++) {
                            box(metal, dark, mid, k * 0.259, 0.118, 2.965, 0.031, 0.023);
                        }
                    }
                }
            } else {
                box(
                    matte,
                    0xd3_d4_d0,
                    0,
                    ceiling * 0.5 - 0.243,
                    -0.171,
                    len + 0.04,
                    ceiling + 0.498,
                    0.342,
                );
            }
        });
    }

    builder.level(503);
    const rnd = random(757);

    for (const [x, z, a, count] of [
        [-44, 5, -0.671, 6],
        [1.458, -14.722, 0, 8],
        [39.773, 0.106, 0.798, 7],
    ]) {
        pose(x, ceiling, z, a, () => {
            for (let j = 0; j < count; j++) {
                const u = (j + 0.5 - count * 0.5) * 2.477;
                const h = 1.09 + rnd() * 0.856;
                box(metal, silver, u, h * 0.5, 0, 2.044, h, 1.566);
                box(metal, dark, u, h * 0.565, 0.783, 1.816, 0.787, 0.083);
                builder.drum(metal, dark, u, h + 0.019, 0, 0.61, 0.047, 0.622, 12);
            }

            box(metal, steel, 0, 1.07, -1.301, count * 2.578, 0.621, 0.576);
        });
    }

    builder.level();
};

const elevator = (builder, x, z, r, seed) => {
    const {metal, box, pose, light, drum} = builder;
    const path = ellipse(x, z, r, r, PI * 1.5, -half, 32);
    buildGlassRibbon(builder, path, 0.712, ceiling + 0.328, {seed, rows: 6, n: 20, lift: true});
    drum(builder.granite, 0xb4_a6_9e, x, 0.062, z, r + 0.021, 1.3, r + 0.023, 32);
    drum(metal, silver, x, ceiling + 1.336, z, r + 0.103, 2.035, r + 0.102, 32);
    drum(metal, dark, x, ceiling + 2.357, z, r - 0.181, 0.092, r - 0.192, 32);

    for (const a of [-1.57, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.57]) {
        const u = x - Math.sin(a) * r,
            v = z + Math.cos(a) * r;

        box(metal, steel, u, ceiling + 1.313, v, 0.061, 2.046, 0.241, a);
    }

    pose(x, 0, z, 0, () => {
        const label = seed < 0.58 ? 'СКУЛЬПТОР ТЕЛА' : 'ЗДОРОВЬЕ';
        const tint = seed < 0.58 ? 0x35_82_4b : 0xab_21_31;

        for (let i = 0; i < 11; i++) {
            const a = (i - 5) * 0.1671;

            box(
                builder.matte,
                tint,
                -Math.sin(a) * (r + 0.101),
                4.576,
                Math.cos(a) * (r + 0.101),
                r * 0.178,
                0.894,
                0.197,
                a,
            );
        }

        const letters = builder.letters(label);
        box(metal, tint, 0, 4.596, r - 0.053, r * 1.349, 0.901, 0.649);
        builder.panel(letters, light(0xff_ff_ff), 0, 4.598, r + 0.325, r * 1.264, 0.521);
    });
};

const shopSteps = (builder, x, z, width, height, rails) => {
    const base = builder.ground(x, z + 3.26),
        n = Math.max(3, Math.round((height - base) / 0.164));

    const {box, metal, rod} = builder;
    const inc = (height - base) / n;
    const depth = 1.617;
    const colours = 0x94_8f_88;
    box(builder.granite, colours, x, height * 0.5 - 0.164, z + 0.8, width, height + 0.323, depth);
    builder.level(287);

    for (let i = 1; i <= n; i++) {
        const y = height - inc * (i - 1);
        const v = z + depth + (i - 0.5) * 0.368;

        box(
            builder.granite,
            colours,
            x,
            (y + base) * 0.5 - 0.162,
            v,
            width,
            y - base + 0.324,
            0.369,
        );

        box(metal, steel, x, y - 0.015, v + 0.16, width, 0.029, 0.048);
    }

    for (const u of rails) {
        const out = z + depth + n * 0.368;

        for (const [a, y] of [
            [z + 0.442, height],
            [z + depth - 0.079, height],
            [out - 0.13, base],
        ]) {
            rod(metal, silver, [u, y - 0.085, a], [u, y + 0.925, a], 0.078, 0.078, 8);
        }

        for (const lift of [0.336, 0.573, 0.931]) {
            builder.line(
                metal,
                silver,
                [
                    [u, height + lift, z + 0.427],
                    [u, height + lift, z + depth - 0.069],
                    [u, base + lift, out - 0.117],
                ],
                0.059,
                0.059,
                8,
            );
        }
    }

    builder.level();
};

export const buildStatusCentre = builder => {
    const {box, metal, matte, pose} = builder;

    const all = [
        ...left,
        ...sweep.slice(1),
        ...bow.slice(1),
        ...stairs.slice(1),
        ...east.slice(1),
        ...rear.slice(1, -1),
    ];

    const broad = {rows: 5, recess: 0.783, seed: 0.519, tint: silver};
    buildGlassRoof(builder, all, ceiling + 0.086, 0.263);
    backWalls(builder);
    buildGlassRibbon(builder, left, floor, ceiling, {rows: 5, seed: 0.918, step: 1.381});
    buildGlassRibbon(builder, sweep, 0.247, ceiling, {rows: 6, seed: 0.714});
    buildGlassRibbon(builder, bow, floor, ceiling, {...broad, n: 15});
    buildGlassRibbon(builder, stairs, floor, ceiling, {...broad, n: 14, seed: 0.316});

    for (let i = 0; i < east.length - 1; i++) {
        buildGlassRibbon(builder, east.slice(i, i + 2), floor, ceiling, {
            ...broad,
            seed: 0.235 + i * 0.2102,
        });
    }

    skyline(builder);

    for (let j = 0; j < 5; j++) {
        const v = floor + ((j + 0.5) * (ceiling - floor)) / 5;

        builder.line(
            metal,
            steel,
            bow.map(([x, z]) => [x, v - 1.026, z]),
            0.096,
            0.113,
        );
    }

    const tag = buildStatusPorch(builder, shopSteps);
    buildStatusWestArcade(builder, tag, shopSteps);
    buildStatusClinicEntrance(builder, tag);
    elevator(builder, -30.457, 15.178, 3.869, 0.418);
    buildLowerGallery(builder);
    elevator(builder, 47.65, 10.231, 3.297, 0.629);

    pose(54.371, 0, 12.257, 0.021, () => {
        box(matte, 0xc3_b7_a8, 0, 2.041, -0.201, 8.31, 5.83, 0.41);
        box(builder.granite, 0x8c_81_7b, 0, 0.407, 0.124, 8.224, 1.837, 0.258);

        buildGlassRibbon(
            builder,
            [
                [-4.02, 0.11],
                [3.912, 0.11],
            ],
            1.291,
            3.668,
            {rows: 1, n: 5, step: 1.479},
        );

        addAddressPlate(builder, 'проспект Королёва', '5Д', -3.157, 5.081, 0.167);
    });

    for (const [x, z] of [
        [-58.371, 13.878],
        [58.378, 12.291],
        [-38.401, -19.283],
        [30.214, -19.174],
    ]) {
        box(metal, white, x, ceiling * 0.5, z, 0.535, ceiling + 0.219, 0.518);
    }
};
