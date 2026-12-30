import {
    wallStyle,
    wallFinish,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {drawClinicSymbol, buildClinicDoor} from '../../buildings/facades/hospital.js';

import {hospitalMainWings, hospitalWalkLights} from './hospital-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const black = 0x2a_30_36,
    graphite = 0x41_40_44,
    zinc = 0x92_9b_a5;

const cap = 19.927;
const step = 3.68;
const cream = 0xe6_e5_e2;
const ochre = 0xc3_8f_44;
const first = 4.376;
const base = first - step;
const outer = 1.382;
const height = 2.088;

const trim = (builder, x, y, z, w = outer, h = height, gold = true) => {
    const {box, metal} = builder;
    const shade = gold ? ochre : graphite;
    box(metal, shade, x, y, z + 0.158, w + 0.167, 0.102, 0.308);
    box(metal, shade, x, y + h, z + 0.158, w + 0.167, 0.102, 0.308);

    for (const s of [-1, 1]) {
        box(metal, shade, x + s * (w * 0.5 + 0.039), y + h * 0.5, z + 0.155, 0.09, h, 0.294);
    }
};

const face = (builder, x, y, z, w, width = 0, n = 1, rows = 1, h = step, seed = 0.341) => {
    buildElevation(builder, {
        w,
        n,
        base: y,
        h,
        rows,
        width,
        height,
        z,
        x,
        tile: wallFinish.render,
        kind: wallStyle.anthracite,
        color: cream,
        seed,
    });

    if (width > 0) {
        builder.level(232);
        const sill = (h - height) * 0.527;

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < rows; j++) {
                trim(builder, x + ((i + 0.5) / n - 0.5) * w, y + sill + j * h, z, width);
            }
        }

        builder.level();
    }
};

const pairedWall = (builder, x, w, pairs, storeys = 5, span = 1.213) => {
    const dx = w / pairs,
        y = first + (4 - storeys) * step;

    const gap = Math.min(2.282, dx * 0.446);

    for (let i = 0; i < pairs; i++) {
        const u = x + dx * (i + 0.5 - pairs * 0.5);
        face(builder, u, y, 0.043, 2 * gap, span, 2, storeys, step, 0.851 + u * 0.432);

        for (const s of [-1, 1]) {
            face(
                builder,
                u + s * (dx + gap * 2) * 0.25,
                y,
                0.043,
                (dx - gap * 2) * 0.5 + 0.003,
                0,
                1,
                storeys,
            );
        }
    }
};

const lattice = (builder, x, w, seed, high = 2.577, edge = 0.137) => {
    const {box, metal, rod} = builder;

    const bottom = cap + 0.035,
        top = bottom + high;

    for (const y of [bottom, top]) {
        box(metal, zinc, x, y, -0.089, w + 0.045, 0.246, 0.253);
    }

    const n = Math.max(Math.round(w / 4.712), 2);
    const dx = w / n;

    for (let j = 0; j <= n; j++) {
        const u = x - w * 0.5 + j * dx;
        box(metal, zinc, u, cap + high * 0.5, -0.081, 0.169, high, 0.176);

        if (j === n) {
            continue;
        }

        const a = dx * (0.263 + 0.218 * Math.sin(seed + 4.193 * j)),
            b = dx * (0.722 + 0.237 * Math.cos(seed + 4.181 * j));

        const y = j % 2 ? top : bottom;
        const v = j % 2 ? bottom : top;
        rod(metal, zinc, [u, y, -0.081], [u + a, v, -0.081], 0.213, 0.167);
        rod(metal, zinc, [u + a, v, -0.081], [u + b, y, -0.081], 0.241, 0.164);
        rod(metal, zinc, [u + b, y, -0.081], [u + dx, v, -0.081], 0.223, 0.188);
        builder.level(340);
        rod(metal, zinc, [u + 0.331, v, -0.104], [u + dx - 0.329, y, -0.104], edge, 0.13);
        builder.level();
    }
};

const side = (builder, x, z, a, w, options = {}) => {
    const {pairs = 0, single = 0, parapet = false, bottom = false, seed = x * 0.367} = options;

    builder.pose(x, 0, z, a, () => {
        builder.box(builder.concrete, 0x64_5c_56, 0, -0.335, -0.104, w, 2.02, 0.315);

        if (pairs) {
            pairedWall(builder, 0, w, pairs, bottom ? 4 : 5);
        } else {
            face(
                builder,
                0,
                bottom ? first : base,
                0.048,
                w,
                single ? outer : 0,
                single || 1,
                bottom ? 4 : 5,
                step,
                seed,
            );
        }

        if (bottom) {
            face(builder, 0, base, 0.051, w, 0, 1, 1);
        }

        face(builder, 0, first + step * 4, 0.051, w, 0, 1, 1, cap - (first + step * 4) + 0.006);
        builder.box(builder.metal, 0xbe_bf_c2, 0, cap, -0.013, w + 0.063, 0.115, 0.319);

        if (parapet) {
            lattice(builder, 0, w, seed);
        }
    });
};

const stairLight = (builder, x, z, a, w = 3.835) => {
    builder.pose(x, 0, z, a, () => {
        builder.box(builder.metal, cream, 0, 10.321, 0.28, w, 23.343, 0.767);

        buildGlassRibbon(
            builder,
            [
                [-w * 0.408, 0.688],
                [w * 0.408, 0.688],
            ],
            0.113,
            cap - 0.762,
            {n: 4, rows: 5, recess: 0.274, tint: 0x28_2e_37, split: true, seed: 0.768},
        );

        for (const s of [-1, 1]) {
            const u = w * 0.479 * s;
            builder.box(builder.metal, cream, u, 10.574, 0.722, w * 0.106, 22.731, 0.129);
            builder.box(builder.metal, 0xcb_cd_d1, u, 21.896, 0.744, w * 0.131, 0.096, 0.159);
        }

        builder.box(builder.metal, cream, 0, 20.555, 0.762, w, 2.733, 0.152);
    });
};

const identity = (builder, line, sub, x, z, w) => {
    const sign = builder.graphic(
        `игровая ККБ ${line}`,
        832,
        170,
        ctx => {
            drawClinicSymbol(ctx, 104, 89, 158);
            ctx.font = '900 57px Arial';
            ctx.fillStyle = '#192e53';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(line, 208, 60, 604);
            ctx.fillText(sub, 208, 116, 604);
        },
        true,
    );

    builder.panel(sign, builder.light(0xff_ff_ff, 0.861), x, 5.376, z, w, 1.141);
};

const entrance = builder => {
    const {box, matte, metal} = builder;
    // two banks of paired gold returns stop at the dark central stairwell
    const centre = -1.047;

    builder.pose(centre, 0, 18.866, 0, () => {
        box(builder.concrete, 0x61_5e_55, 0, -0.697, -0.144, 45.112, 2.044, 0.326);

        for (const s of [-1, 1]) {
            pairedWall(builder, s * 10.708, 16.597, 4, 4, 1.31);
            const u = s * 20.743;
            face(builder, u, first, 0.043, 3.519, outer, 1, 4, step, 0.682);
            face(builder, s * 1.961, first, 0.043, 0.997, 0, 1, 4);
            face(builder, s * 22.021, first, 0.052, 0.937, 0, 1, 4);

            for (let j = 0; j <= 8; j++) {
                box(
                    metal,
                    0xe0_de_d8,
                    s * (2.086 + 2.249 * j),
                    11.818,
                    0.082,
                    0.026,
                    14.437,
                    0.042,
                );
            }
        }

        face(
            builder,
            0,
            first + 4 * step,
            0.045,
            45.151,
            0,
            1,
            1,
            cap - (first + step * 4) + 0.036,
        );

        buildGlassRibbon(
            builder,
            [
                [-1.485, 0.091],
                [1.485, 0.091],
            ],
            4.134,
            cap - 0.997,
            {n: 3, rows: 4, recess: 0.498, tint: 0x28_2e_37, seed: 0.718, split: true},
        );

        box(metal, cream, 0, 20.396, 0.026, 13.114, 2.684, 0.27);

        for (const s of [-1, 1]) {
            box(metal, 0xca_cd_d2, s * 3.812, 20.977, 0.24, 5.272, 2.279, 0.638);
            box(metal, 0x89_90_97, s * 3.812, 22.153, 0.14, 5.391, 0.099, 0.875);
            lattice(builder, s * 14.427, 15.954, s * 7.7);
        }

        const sill = 0.203;
        box(builder.concrete, 0x74_70_6b, 0, 0.115, -0.027, 45.047, 0.298, 0.23);

        for (const s of [-1, 1]) {
            buildShopBay(builder, s * 14.866, 0.083, 10.876, sill, 3.326, {
                n: 8,
                transom: 2.592,
                frame: black,
                sill: 0.234,
                id: s > 0 ? 3 : 5,
                tint: 0x81_94_9d,
            });

            buildShopBay(builder, s * 21.345, 0.089, 2.447, sill, 3.326, {
                n: 2,
                transom: 2.592,
                frame: black,
                sill: 0.234,
                id: 5,
                tint: 0x9c_a9_aa,
            });
        }

        for (const [j, label] of [
            [-1, 'ДЕТСКАЯ'],
            [1, 'ВЗРОСЛАЯ'],
            [0, 'НАША'],
        ]) {
            const x = j * 6.176;

            buildShopBay(builder, x, 0.125, 5.399, sill, 3.333, {
                n: 6,
                door: 2,
                leaves: 2,
                transom: 2.414,
                sill: 0.038,
                frame: black,
                doorFrame: 0x28_2c_33,
                id: 5,
                tint: 0xab_b9_c5,
            });

            const v = j ? 1.748 : 0.874;
            box(metal, cream, x, 4.889, 0.5 * v, 6.138, 2.59, v + 0.061);
            box(metal, 0x8e_8f_91, x, 6.196, 0.5 * v, 6.189, 0.071, v + 0.133);
            box(metal, 0xc3_c4_c6, x, 3.614, 0.5 * v, 6.185, 0.127, v + 0.143);

            for (const s of [-1, 1]) {
                box(
                    builder.lamp,
                    builder.light(0xff_e6_c6),
                    x + s * 1.263,
                    3.509,
                    0.532 * v,
                    0.266,
                    0.063,
                    0.198,
                );

                box(matte, 0xe4_e2_dd, x + s * 2.868, 1.707, 0.417, 0.439, 4.142, 0.972);

                for (let l = 0; l <= 2; l++) {
                    box(
                        metal,
                        0xa7_a2_9c,
                        x + s * 2.868,
                        1.133 * l + 0.683,
                        0.914,
                        0.443,
                        0.021,
                        0.015,
                    );
                }
            }

            identity(builder, label, 'ПОЛИКЛИНИКА', x, v + 0.073, 5.398);
            box(matte, 0x32_47_60, x + 2.875, 1.642, 0.932, 0.354, 0.211, 0.031);
            box(metal, 0xd1_ae_38, x + 2.874, 0.986, 0.932, 0.138, 0.145, 0.081);
        }

        for (const s of [-1, 1]) {
            box(metal, cream, s * 15.929, 4.903, 0.441, 13.588, 2.602, 1.033);
            box(metal, 0x8e_8e_8b, s * 15.929, 6.211, 0.448, 13.627, 0.084, 1.121);
            box(metal, 0xc4_94_56, s * 15.722, 3.593, 0.712, 12.701, 0.081, 0.485);

            for (const u of [9.165, 20.187]) {
                box(matte, cream, s * u, 1.779, 0.127, 0.522, 4.194, 0.655);
                box(metal, ochre, s * u - s * 0.246, 1.816, 0.287, 0.083, 3.56, 0.419);
            }
        }

        const y = builder.ground(centre, 21.827);
        const d = 2.929;

        box(
            builder.granite,
            0xbf_b9_ad,
            0,
            (y + sill) * 0.5 - 0.078,
            d * 0.5,
            19.351,
            0.145,
            d + 0.108,
            0,
            Math.atan2(sill - y, d),
        );
    });
};

const endFace = (builder, x, z, w, s) => {
    builder.pose(x, 0, z, 0, () => {
        builder.box(builder.concrete, 0x68_66_65, 0, -0.585, -0.146, w, 2.025, 0.348);
        face(builder, 0, first, 0.063, 4.244, 1.224, 2, 4, step, 0.49 + s * 0.171);

        for (const k of [-1, 1]) {
            const flank = (w - 4.244) * 0.5;
            face(builder, k * (2.122 + flank * 0.5), first, 0.063, flank, 0, 1, 4);
        }

        face(builder, 0, first + step * 4, 0.051, w, 0, 1, 1, cap - (first + step * 4) + 0.011);
        lattice(builder, 0, w, 9.12 + x);
        builder.box(builder.metal, 0xde_df_dc, 0, 3.994, 0.043, w + 0.043, 0.943, 0.378);
        builder.box(builder.metal, 0xb0_b2_b1, 0, 3.482, 0.099, w + 0.073, 0.117, 0.473);

        if (s === 1) {
            for (const k of [-1, 0, 1]) {
                const u = ((w - 1.998) * k) / 3;

                buildShopBay(builder, u, 0.073, 4.614, 0.577, 2.91, {
                    id: 5,
                    n: 4,
                    transom: 2.189,
                    frame: graphite,
                    sill: 0.105,
                    door: k === 0 ? 1 : -1,
                });
            }

            for (const k of [-1, 1]) {
                for (const innerX of [3.012, 8.562]) {
                    builder.box(
                        builder.metal,
                        cream,
                        k * innerX,
                        1.743,
                        0.043,
                        1.638,
                        3.543,
                        0.366,
                    );
                }
            }
        } else {
            builder.box(builder.metal, cream, 0, 1.736, 0.052, w, 3.741, 0.337);

            for (const k of [-1, 1]) {
                const innerX = k * 1.092;

                buildShopBay(builder, innerX, 0.238, 1.582, 0.144, 3.099, {
                    id: 5,
                    n: 2,
                    transom: 2.403,
                    frame: black,
                    sill: 0.431,
                });

                trim(builder, innerX, 0.576, 0.367, 1.581, 2.59);
            }
        }
    });
};

const roof = builder => {
    for (const [x, z, u, v, y, n] of hospitalMainWings) {
        buildSchoolRoof(builder, (x + u) * 0.5, (z + v) * 0.5, u - x, v - z, y, n);
    }

    const {box, metal} = builder;

    for (const x of [-25.375, 22.764]) {
        box(metal, 0xca_cd_d1, x, 20.889, 16.445, 4.182, 2.233, 5.156);
        box(metal, 0xa3_a5_ab, x, 21.999, 16.445, 4.357, 0.123, 5.324);
    }

    for (const [x, z, n] of [
        [-13.658, 9.374, 6],
        [9.939, 8.347, 5],
        [-31.328, 19.293, 2],
        [5.187, -37.318, 7],
    ]) {
        box(metal, 0x91_95_92, x, 20.053, z, n * 1.927, 0.47, 3.897);

        for (let i = 0; i < n; i++) {
            const u = x + (i - (n - 1) * 0.5) * 1.927;
            box(metal, 0xba_c0_c6, u, 20.742, z, 1.92, 1.071, 3.519);
            box(metal, 0x68_71_7d, u, 20.799, z + 1.768, 1.625, 0.671, 0.113);
            box(metal, 0xde_de_da, u, 21.289, z, 1.912, 0.13, 3.591);

            for (const k of [-1, 1]) {
                builder.drum(metal, 0x46_49_4a, u, 21.382, z + k * 0.882, 0.688, 0.113, 0.651, 12);
                builder.drum(metal, zinc, u, 21.461, z + k * 0.882, 0.586, 0.071, 0.569, 12);
                builder.level(182);

                for (let l = -3; l <= 3; l++) {
                    box(
                        metal,
                        0x56_54_5a,
                        u + l * 0.124,
                        21.507,
                        z + k * 0.882,
                        0.058,
                        0.021,
                        0.84,
                    );
                }

                builder.level();
            }
        }
    }
};

const forecourt = builder => {
    const {metal, box} = builder;
    const iron = 0x32_36_40;
    const bollards = [];

    for (const s of [-1, 1]) {
        for (const z of [
            27.23, 29.692, 32.274, 40.579, 43.211, 47.129, 49.368, 51.908, 61.029, 63.255, 66.127,
            68.542,
        ]) {
            bollards.push([-1.076 + 2.196 * s - Math.max(0, z - 60) * 0.096, z]);
        }
    }

    buildStreetPoles(builder, bollards, 0.793, true);

    for (const [x, z] of hospitalWalkLights) {
        const y = builder.ground(x, z);
        builder.drum(metal, iron, x, y + 2.843, z, 0.091, 6.042, 0.059, 10);
        builder.drum(metal, 0x51_54_5b, x, y + 0.226, z, 0.136, 0.566, 0.117, 10);

        for (const s of [-1, 1]) {
            const h = y + 5.733;

            builder.line(
                metal,
                iron,
                [
                    [x, h - 0.09, z],
                    [x + 0.142 * s, h + 0.221, z],
                    [x + 0.383 * s, h + 0.421, z],
                    [x + 0.907 * s, h + 0.552, z],
                ],
                0.052,
                0.064,
                6,
            );

            box(metal, iron, x + 1.192 * s, h + 0.572, z, 0.665, 0.079, 0.208, 0, 0, 0.112 * s);

            box(
                builder.lamp,
                builder.light(0xff_df_b1),
                x + 1.22 * s,
                h + 0.519,
                z,
                0.54,
                0.035,
                0.163,
                0,
                0,
                0.112 * s,
            );
        }
    }

    for (const z of [36.41, 56.387]) {
        for (let i = -3; i <= 3; i++) {
            const v = z + i * 1.03;

            const l = -3.055,
                r = 0.964;

            const row = t => [l, r].map(x => [x, builder.ground(x, t) + 0.012, t]);
            builder.skin(builder.matte, 0xd9_d8_d1, [row(v - 0.254), row(v + 0.254)], true);
        }
    }
};

export const buildTsiolkovskogoNewPolyclinic = builder => {
    // the three entrances share a glazed lobby between the two wings
    entrance(builder);
    endFace(builder, -32.626, 44.433, 18.19, -1);
    endFace(builder, 31.578, 45.339, 20.284, 1);
    side(builder, -23.556, 31.65, -half, 25.607, {pairs: 4, parapet: true});
    side(builder, 21.441, 32.086, half, 26.518, {pairs: 4, parapet: true});
    stairLight(builder, -23.57, 21.048, -half, 3.889);
    stairLight(builder, 21.485, 21.072, half, 4.016);
    side(builder, -41.706, 20.119, half, 48.69, {pairs: 7, parapet: true});
    side(builder, 41.718, 20.786, -half, 49.113, {pairs: 7, parapet: true});
    side(builder, -26.769, -4.191, PI, 29.856, {pairs: 4});
    side(builder, 25.705, -3.773, PI, 32.146, {pairs: 5});
    side(builder, -11.874, -15.848, half, 23.338, {single: 7});
    side(builder, 9.666, -15.589, -half, 23.672, {single: 7});
    side(builder, -25.621, -27.562, 0, 27.508, {pairs: 4});
    side(builder, 24.957, -27.367, 0, 30.618, {pairs: 4});
    side(builder, -39.352, -36.456, half, 17.832, {pairs: 2, bottom: true});
    side(builder, 40.245, -36.349, -half, 18.05, {pairs: 3, bottom: true});
    side(builder, 0.428, -45.347, PI, 79.627, {pairs: 13, bottom: true, parapet: true});

    for (const [x, z, a, caption] of [
        [-39.35, -36.796, half, 'ТРАВМПУНКТ'],
        [40.245, -36.117, -half, 'ТРАВМПУНКТ'],
        [-1.416, -45.35, PI, ''],
        [20.194, -45.35, PI, ''],
        [-25.138, -45.35, PI, ''],
    ]) {
        buildClinicDoor(builder, x, z, a, caption, {
            rise: 0.155,
            n: 1,
            width: 5.991,
            depth: 2.479,
            posts: false,
            roof: 3.85,
        });
    }

    roof(builder);
    forecourt(builder);
};
