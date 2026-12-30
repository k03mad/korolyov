import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildBalconies,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const sides = [-1, 1];
const chalk = 0xe6_e1_d7;
const cement = 0xc6_c5_c0;
const lead = 0x5d_61_62;
const maroon = 0x88_44_3c;
const cream = 0xf0_d4_ae;
const clay = 0xc6_68_4c;
const silver = 0xd2_d4_d1;
const navy = 0x23_50_98;

const h = 2.854,
    plinth = 0.734,
    top = plinth + h * 9;

const machinery = (builder, x, z, w = 4.217) => {
    builder.box(builder.concrete, cement, x, top + 0.87, z, w, 1.888, 3.567);
    builder.box(builder.metal, lead, x, top + 1.806, z, w + 0.261, 0.208, 3.826);
    builder.box(builder.metal, 0x53_56_58, x, top + 1.051, z + 1.79, w * 0.558, 0.419, 0.068);

    for (const s of sides) {
        builder.drum(
            builder.metal,
            lead,
            x + s * w * 0.324,
            top + 2.013,
            z,
            0.119,
            0.586,
            0.154,
            7,
        );
    }
};

const deck = (builder, w, y, plaster) => {
    builder.box(
        builder.concrete,
        plaster,
        0,
        (y + plinth) * 0.5 - 0.398,
        0.062,
        w + 0.021,
        plinth - y + 0.813,
        0.127,
    );

    builder.box(builder.concrete, cement, 0, top + 0.163, 0, w, 0.614, 0.211);
    builder.box(builder.metal, lead, 0, top + 0.47, 0.064, w + 0.161, 0.147, 0.311);
};

const frontage = (
    builder,
    k,
    building,
    i,
    x,
    w,
    z,
    window = 1.646,
    kind = wallStyle.panel,
    color = 0xdd_dc_d6,
) => {
    const n = Math.max(1, Math.round(w / 3.37));

    buildElevation(builder, {
        w,
        n,
        x,
        z,
        base: plinth,
        h,
        rows: 9,
        width: window,
        height: kind === wallStyle.stairwell ? 1.078 : 1.591,
        color,
        kind,
        tile: wallFinish.chip,
        seed: building.seed + 0.036 * i + k,
    });
};

const stack = (builder, building, x, w, base, seed, curved) => {
    let selectedColor;

    if (curved) {
        selectedColor = 0xe0_df_da;
    } else {
        selectedColor = seed % 5 === 1 ? 0xc0_ad_9a : 0xc2_c3_bd;
    }

    const options = {
        w: w - 0.081,
        x,
        z: 0.067,
        base,
        h,
        n: Math.max(3, Math.round(w / 1.704)),
        depth: curved ? 1.159 : 1.018,
        color: selectedColor,
        tile: curved ? wallFinish.tile : wallFinish.rib,
        kind: wallStyle.balcony,
        seed: building.seed * 38 + 0.128 * seed,
    };

    buildBalconies(builder, {...options, rows: Math.round((top - base) / h)});
    builder.box(builder.concrete, 0xa7_a5_9f, x, base - 0.057, 0.624, w, 0.163, 1.198);
};

const fascia = (builder, loop, k, u) => {
    const [x, z] = loop[k],
        [a, b] = loop[(k + 1) % loop.length];

    const d = 0.5 - u / Math.hypot(a - x, b - z);
    return builder.ground(x + d * (a - x), z + d * (b - z));
};

// the arc is four straight panel blocks joined by narrow bevels
export const buildKomitetskyLes15 = (builder, building) => {
    const loop = corners(building, builder.f);

    buildArcadeShell(builder, loop, top, chalk, (k, w, base) => {
        deck(builder, w, base, navy);
        const inner = k < 6;
        const end = k === 6 || k === 14;

        if (end) {
            frontage(builder, k, building, k, 0, w, 0.063, 0, wallStyle.grout);
            addAddressPlate(builder, 'Комитетский Лес', '15', 0, 4.418, 0.121);
            return;
        }

        let units;

        if (w < 14) {
            units = 3;
        } else {
            units = w < 30 ? 7 : 13;
        }

        const unit = w / units;

        for (let i = 0; i < units; i++) {
            const x = (i + 0.5 - 0.5 * units) * unit;
            const rel = i % 7;

            const loggia = inner
                ? false
                : units > 4 && (rel === 0 || rel === 1 || rel === 5 || rel === 6);

            const width = inner && (rel === 3 || rel === 6) ? 2.441 : 1.623;

            frontage(
                builder,
                k,
                building,
                i,
                x,
                unit,
                0.056,
                width,
                width > 2 ? wallStyle.stairwell : wallStyle.panel,
                0xe2_e1_de,
            );

            if (loggia) {
                stack(builder, building, x, unit, plinth, k + i, true);
            } else if ((i + k) % 3 === 1) {
                builder.level(186);
                buildCondenser(builder, x + 0.787, plinth + h * ((i * 7 + k) % 7) + 0.568, 0.137);
                builder.level();
            }
        }

        if (inner && w > 14) {
            const cuts = w > 35 ? [-0.236, 0.238] : [0];

            for (const [j, t] of cuts.entries()) {
                const x = t * w;

                buildEntrance(builder, x, 0.081, fascia(builder, loop, k, x), {
                    door: 0xad_3f_37,
                    color: 0xdf_db_cf,
                    index: k * 2 + j + 1,
                    posts: false,
                });

                builder.box(builder.concrete, 0xbc_bc_bc, x, 3.133, 1.21, 4.892, 0.263, 2.638);

                if (!k && !j) {
                    addAddressPlate(builder, 'Комитетский Лес', '15', x + 2.993, 2.708, 0.121);
                }
            }
        }
    });

    for (const [x, z] of [
        [-48.812, -15.218],
        [-36.58, -30.792],
        [-16.932, -41.559],
        [12.713, -41.398],
        [31.99, -34.362],
        [45.54, -16.861],
        [56.899, 9.742],
        [52.58, 31.364],
    ]) {
        machinery(builder, x, z);
    }

    builder.box(builder.metal, lead, -16.376, top + 3.377, -39.991, 0.089, 7.526, 0.089);
};

export const buildKomitetskyLesPanelHouse = (builder, building) => {
    const loop = corners(building, builder.f);
    const long = building.w > 90;
    const red = long || building.id === 3006;
    let shade;

    if (building.id === 3008) {
        shade = 0xca_c9_c4;
    } else {
        shade = long ? 0xde_db_d4 : 0xd9_cd_be;
    }

    buildArcadeShell(builder, loop, top, shade, (k, w, base) => {
        deck(builder, w, base, red ? maroon : 0x78_63_57);

        if (w < 20) {
            frontage(builder, k, building, k, 0, w, 0.055, 0, wallStyle.grout, shade);

            if (k === 1 || k === 3) {
                addAddressPlate(builder, 'Комитетский Лес', building.number, 0, 4.117, 0.108);
            }

            return;
        }

        const doors = k === 2 || (!long && k === 1),
            n = long ? 6 : 1,
            span = w / n,
            unit = span / 7;

        for (let j = 0; j < n; j++) {
            const center = (j + 0.5 - 0.5 * n) * span;

            for (let i = 0; i < 7; i++) {
                const x = center + unit * (i - 3);
                const landing = doors && i === 3;
                let pane;

                if (landing) {
                    pane = unit - 0.113;
                } else {
                    pane = i % 3 === 0 ? 2.151 : 1.641;
                }

                frontage(
                    builder,
                    k,
                    building,
                    i,
                    x,
                    unit,
                    0.061,
                    pane,
                    landing ? wallStyle.stairwell : wallStyle.panel,
                    shade,
                );

                if ((i === 0 || i === 5) && (!doors || i === 0)) {
                    stack(
                        builder,
                        building,
                        x + unit * 0.5,
                        unit * 2,
                        plinth + h * (1 + ((j + i) % 2)),
                        i + j,
                        false,
                    );
                } else if (i === 4 && j % 2) {
                    buildCondenser(
                        builder,
                        x - 0.9,
                        plinth + h * (1 + ((j + i) % 6)) + 0.599,
                        0.131,
                    );
                }
            }

            if (doors) {
                const y = fascia(builder, loop, k, center);

                buildEntrance(builder, center, 0.068, y, {
                    door: building.id === 3008 ? 0x4d_68_59 : 0x75_3a_2f,
                    color: 0xb8_ad_9e,
                    index: j + 1,
                    posts: false,
                });

                builder.box(
                    builder.concrete,
                    0x92_89_81,
                    center,
                    y + 2.937,
                    0.866,
                    4.814,
                    0.229,
                    2.395,
                );
            }
        }
    });

    const n = long ? 6 : 1;

    for (let j = 0; j < n; j++) {
        machinery(builder, building.w * ((j + 0.5) / n - 0.5), -0.248);
    }
};

const bay = (builder, lo, width, unit, seed, tint, glazed = false) => {
    const count = Math.max(1, Math.round(width / unit)),
        window = glazed ? width / count - 0.221 : Math.min(1.929, width / count - 0.538);

    buildElevation(builder, {
        x: lo + width * 0.5,
        w: width,
        n: count,
        rows: 17,
        h: 2.955,
        base: 0.938,
        z: 0.064,
        color: tint,
        width: Math.max(0, window),
        height: 1.609,
        kind: glazed ? wallStyle.ribbon : wallStyle.flat,
        tile: wallFinish.whiteBrick,
        seed,
    });
};

// the projecting bays and the corners with the single windows follow the original footprint
export const buildMayakovskogoTower = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);

    const spa =
        building.id === 3039
            ? buildStoreStrips(builder, 'mayakovskogo18b', [
                  ['SPA  SIAM', '35291f', 'fbd495', 'ТАЙСКИЙ МАССАЖ', 'bold 92px Georgia'],
              ])
            : null;

    const innerTop = 0.938 + 2.955 * 17;
    let longest = 0;
    let front = 0;

    for (const [i, [x, z]] of loop.entries()) {
        const [u, v] = loop[(i + 1) % loop.length];
        const len = Math.hypot(x - u, z - v);

        if (z > 6 && v > 6 && len > longest) {
            longest = len;
            front = i;
        }
    }

    buildArcadeShell(builder, loop, innerTop, clay, (k, w, base) => {
        const [x, z] = loop[k],
            [u, v] = loop[(k + 1) % loop.length];

        const across = (x + u) * 0.5;
        const seed = building.seed * 148.1 + k * 0.11;
        const tone = Math.abs(across) > 15 || (w > 3.676 && Math.abs(z - v) > 3) ? cream : clay;

        if (w > 10) {
            const unit = w * 0.213;
            bay(builder, -w * 0.5, unit, 3.12, seed, cream);
            bay(builder, unit - w * 0.5, w - 2 * unit, 4.182, seed + 0.8, clay, true);
            bay(builder, w * 0.5 - unit, unit, 3.12, seed + 0.717, cream);

            for (const s of sides) {
                box(
                    builder.matte,
                    0xe2_be_a0,
                    (w * 0.5 - unit) * s,
                    25.872,
                    0.068,
                    0.128,
                    50.363,
                    0.143,
                );
            }
        } else {
            bay(
                builder,
                -w * 0.5,
                w,
                Math.abs(across) > 9 ? 2.981 : 3.913,
                seed,
                tone,
                w > 4.621 && tone === clay,
            );
        }

        box(
            builder.concrete,
            silver,
            0,
            (base + 0.94) * 0.5 - 0.352,
            0.064,
            w + 0.033,
            0.941 - base + 0.912,
            0.137,
        );

        box(metal, 0xb6_ab_a1, 0, 0.941, 0.116, w + 0.027, 0.073, 0.198);
        box(builder.matte, tone, 0, innerTop + 0.147, 0.014, w + 0.023, 0.573, 0.163);
        box(metal, 0x79_5b_54, 0, innerTop + 0.421, 0.085, w + 0.09, 0.121, 0.268);

        if (k === front) {
            const y = fascia(builder, loop, k, 0);
            buildEntrance(builder, 0, 0.117, y, {index: 1, color: clay, door: 0x67_3d_2c});
            addAddressPlate(builder, 'Маяковского', building.number, 2.661, 3.045, 0.158);

            if (spa) {
                spa(0, -3.744, 3.329, 0.318, 4.183, 0.742);
            }
        }

        builder.level(195);

        if (w > 3 && k % 3 !== 0) {
            const side = k % 2 ? -1 : 1;

            for (let j = 1; j < 16; j++) {
                if ((j * 37 + k + building.id) % 11 === 0) {
                    buildCondenser(builder, w * 0.204 * side, 1.39 + 2.955 * j, 0.136, side);
                }
            }
        }

        builder.level();
    });

    buildTowerRoof(builder, 29.52, 13.152, innerTop + 0.013, building.seed);
};
