import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildCondenser,
    buildRainPipe,
    addAddressPlate,
    addNotices,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';

import {gorkogo45Entrances, kosmonavtov11Entrances} from './house-11-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const white = 0xe7_e6_df;
const cream = 0xe1_df_d4;
const sand = 0xc6_b7_9c;
const buff = 0xce_bd_a5;
const ash = 0x85_82_78;
const coal = 0x40_3f_3f;
const pipe = 0x66_64_64;
const steel = 0x9b_9e_9c;
const chalk = 0xed_ec_e6;

// the projecting vestibule encloses two separate doors under the same three courses of fascia
export const buildPanelBlockVestibule = (builder, x, y, index, accent = 0x19_9c_a9) => {
    const {box, metal, matte} = builder;

    builder.pose(x, y, 0, 0, () => {
        box(builder.concrete, ash, 0, 0.001, 2.017, 6.884, 0.43, 4.181);
        box(matte, 0x77_6b_5e, 0, 1.628, 1.465, 6.799, 3.126, 2.859);
        box(matte, cream, 0.98, 1.621, 3.409, 4.825, 3.202, 1.076);

        for (const s of sides) {
            const innerX = s * 3.332;
            box(matte, white, innerX, 1.592, 2.014, 0.197, 3.288, 4.069);

            builder.pose(innerX + s * 0.124, 0, 2.041, -s * PI * 0.5, () => {
                buildElevation(builder, {
                    w: 4.064,
                    base: 0.178,
                    h: 3.022,
                    width: 0,
                    tile: wallFinish.tile,
                    color: cream,
                });
            });
        }

        for (const [innerX, z, w] of [
            [-2.446, 2.916, 1.946],
            [0.958, 3.972, 4.779],
        ]) {
            buildElevation(builder, {
                x: innerX,
                z,
                w,
                base: 0.18,
                h: 3.147,
                width: 0,
                tile: wallFinish.tile,
                color: cream,
            });

            box(matte, ash, innerX, 0.119, z, w, 0.188, 0.19);
        }

        buildShopBay(builder, -0.321, 4.027, 1.179, 0.313, 2.64, {
            frame: white,
            n: 1,
            sill: 0.078,
            transom: 1.817,
            id: 7,
        });

        buildShopBay(builder, 2.355, 4.034, 1.527, 0.857, 2.203, {
            frame: white,
            n: 2,
            sill: 1.419,
            transom: 1.725,
            id: 7,
        });

        for (const [innerX, z, w, col] of [
            [-2.398, 2.958, 1.248, 0x68_4c_41],
            [2.358, 4.044, 1.605, 0x63_5f_59],
        ]) {
            box(metal, coal, innerX, 1.278, z, w + 0.096, 2.25, 0.126);
            box(metal, col, innerX - 0.047, 1.272, z + 0.078, w - 0.13, 2.161, 0.04);
            box(metal, steel, innerX + 0.245, 1.243, z + 0.121, 0.042, 0.334, 0.059, 0, 0, 0.558);
        }

        for (const [innerX, z] of [
            [-3.339, 4.057],
            [-1.4, 4.036],
            [3.32, 4.032],
        ]) {
            box(metal, accent, innerX, 1.718, z, 0.184, 3.21, 0.183);
        }

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                i === 1 ? 0xc2_c0_ba : 0xdb_db_d9,
                0,
                3.237 + i * 0.186,
                2.116,
                7.344,
                0.171,
                4.403,
            );
        }

        box(metal, pipe, 0, 3.72, 2.149, 7.39, 0.082, 4.419);

        box(
            builder.lamp,
            builder.light(0xff_e7_be, 1.216),
            2.374,
            3.139,
            4.137,
            0.811,
            0.045,
            0.147,
        );

        builder.level(159);
        builder.panel(addNotices(builder, index), white, 1.021, 1.531, 4.006, 0.751, 0.662);
        box(metal, 0x27_47_71, 0.867, 2.612, 4.025, 0.385, 0.243, 0.027);
        builder.panel(builder.letters(`№ ${index}`), white, 0.867, 2.619, 4.047, 0.298, 0.137);
        box(metal, coal, 1.483, 1.264, 4.107, 0.11, 0.264, 0.039);

        for (let i = 0; i < 3; i++) {
            box(metal, steel, 1.483, 1.289 - i * 0.037, 4.128, 0.074, 0.017, 0.007);
        }

        for (let i = 0; i < 4; i++) {
            box(metal, pipe, 2.352, 0.234, 4.061 + i * 0.06, 1.373, 0.042, 0.039);
        }

        builder.level();
    });
};

const roofDeck = (builder, x, y, seed) => {
    const {box, metal, matte} = builder;
    const lid = 0x72_77_75;
    box(matte, 0x99_97_8c, x, y + 0.843, -4.062, 6.839, 1.926, 5.851);
    box(metal, lid, x, y + 1.864, -4.062, 7.173, 0.169, 6.092);
    box(metal, coal, x + 1.772, y + 0.798, -1.099, 1.29, 1.735, 0.124);

    for (const s of sides) {
        const u = x + s * (6.651 + seed);
        box(matte, 0xbf_b8_ab, u, y + 0.576, -6.517, 2.212, 1.392, 1.392);
        box(metal, coal, u, y + 1.336, -6.517, 2.035, 0.162, 1.213);
        box(metal, lid, u, y + 1.477, -6.513, 2.453, 0.133, 1.637);
    }

    builder.level(321);
    box(metal, steel, x - 2.522, y + 3.839, -4.926, 0.076, 4.355, 0.076);

    for (let i = 0; i < 4; i++) {
        box(metal, pipe, x - 2.522, y + 5.798 - i * 0.254, -4.926, 1.041 + i * 0.259, 0.036, 0.042);
    }

    builder.level();
};

// a bent balcony follows all five facets, with the soffits closing its bottom and roof
export const buildCurvedLoggia = (builder, x, w, base, rows, h, seed, z = 0.071, color = cream) => {
    const {box, metal, matte} = builder;

    const path = [
        [-0.5, 0],
        [-0.5, 0.638],
        [-0.305, 0.638],
        [-0.209, 1.443],
        [0.206, 1.443],
        [0.301, 0.637],
        [0.5, 0.637],
        [0.5, 0],
    ];

    const top = base + h * rows;
    const lane = path.map(([u, v]) => [x + u * w, z + v]);

    for (let i = 1; i < lane.length; i++) {
        const [a, d] = lane[i - 1],
            [u, v] = lane[i];

        const len = Math.hypot(u - a, v - d);
        const n = i === 4 ? 2 : 1;
        const edge = i === 1 || i === lane.length - 1;

        builder.pose((a + u) * 0.5, 0, (d + v) * 0.5, Math.atan2(v - d, u - a), () => {
            buildElevation(builder, {
                z: 0.018,
                w: len + 0.029,
                h,
                rows,
                n,
                base,
                width: edge ? 0 : len / n - 0.078,
                height: h - 1.071,
                kind: edge ? wallStyle.return : wallStyle.balcony,
                color,
                tile: wallFinish.tile,
                seed: seed + i * 0.081,
            });

            box(metal, 0xb4_af_a3, -len * 0.5, (top + base) * 0.5, 0.019, 0.058, h * rows, 0.064);

            if (!edge) {
                for (const y of [base, top]) {
                    box(matte, ash, 0, y, 0.014, len + 0.121, 0.157, 0.211);
                }

                builder.level(219);

                for (let j = 1; j < rows; j++) {
                    box(
                        metal,
                        j % 3 ? 0xb7_b4_ab : white,
                        0,
                        base + j * h - 0.019,
                        0.053,
                        len + 0.103,
                        0.07,
                        0.111,
                    );
                }

                builder.level();
            }
        });
    }

    for (const y of [base, top]) {
        box(matte, 0xb2_b0_a7, x, y, z + 0.238, w, 0.156, 0.869);
        box(matte, 0xb2_b0_a7, x, y, z + 0.995, w * 0.429, 0.15, 0.907);

        for (const s of sides) {
            box(
                matte,
                0xb2_b0_a7,
                x + s * w * 0.191,
                y,
                z + 0.702,
                w * 0.166,
                0.147,
                0.922,
                s * 0.528,
            );
        }
    }
};

const coldAir = (builder, x, y, h, count, seed, z = 0.099) => {
    for (let i = 1; i < count; i++) {
        const r = Math.sin(i * 17.53 + seed * 3.126);

        if (r > 0.663) {
            buildCondenser(builder, x, y + i * h + 0.815, z, r > 0.82 ? 1 : -1);
        }
    }
};

// the courtyard elevations alternate broad porcelain fields, warm stair cores and narrow bathroom lights
const courtside = (builder, w, lo, h, rows, seed, doors, small) => {
    const {box, matte} = builder;
    const top = lo + h * rows;
    const L = w * 0.5;
    const step = w / doors.length;

    for (const [i, x] of doors.entries()) {
        const X = step * (i + 0.5) - L;

        const stripe = (a, b, n, col, width = 1.872, height = 1.564, z = 0.064) => {
            const dx = step * (b - a);

            buildElevation(builder, {
                x: X + step * (a + b) * 0.5,
                z,
                w: dx + 0.01,
                n,
                base: lo,
                h,
                rows,
                width,
                height,
                tile: wallFinish.tile,
                kind: wallStyle.panel,
                color: col,
                seed: seed + a * 11,
            });
        };

        stripe(-0.5, -0.35, 1, white, 2.096);
        stripe(-0.35, -0.18, 1, cream, 2.074, 1.613, 0.371);
        stripe(-0.18, -0.034, 1, buff, 1.387);
        stripe(-0.034, 0.112, 1, buff, 1.476, 0.57);
        stripe(0.112, 0.263, 1, cream, 2.122, 1.615, 0.37);
        stripe(0.263, 0.371, 1, sand, 1.973);
        stripe(0.371, 0.5, 1, white, 1.975);

        for (const u of [-0.35, -0.18, 0.112, 0.263]) {
            box(matte, 0xca_c7_bf, X + u * step, (lo + top) * 0.5, 0.17, 0.073, top - lo, 0.425);
        }

        for (const u of [X - step * 0.355, X + step * 0.351]) {
            coldAir(builder, u, lo, h, rows, seed + u);
        }

        buildElevation(builder, {
            w: step - 0.006,
            x: X,
            base: 0.523,
            z: 0.104,
            n: small ? 6 : 8,
            h: lo - 0.514,
            width: 1.85,
            height: 1.646,
            tile: wallFinish.tile,
            color: white,
            seed: seed + i * 0.076,
        });

        buildPanelBlockVestibule(builder, x, 0, 3 - i, small ? 0x23_8e_b9 : 0x38_94_87);
        roofDeck(builder, x, top + 0.773, i * 0.328);
    }

    for (const s of sides) {
        buildRainPipe(builder, s * (L - 0.428), top + 0.264, 0.132);
    }
};

const avenue = (builder, w, lo, h, rows, seed, small) => {
    const L = w * 0.5,
        step = w / 3;

    const y = small ? lo : lo + h;
    const count = small ? rows : rows - 1;
    const span = small ? 0.532 : 0.594;

    for (let i = 0; i < 3; i++) {
        const u = step * (i + 0.5) - L;
        buildCurvedLoggia(builder, u, step * span, y, count, h, seed + i * 0.817);

        for (const s of sides) {
            const side = step * (1 - span) * 0.5;
            const m = u + s * (step * 0.5 - side * 0.5);
            const width = small ? 1.672 : 1.958;

            for (const q of sides) {
                buildElevation(builder, {
                    x: m + s * q * side * 0.25,
                    w: side * 0.5,
                    z: 0.066,
                    h,
                    base: y,
                    rows: count,
                    n: 1,
                    width,
                    height: 1.596,
                    kind: wallStyle.panel,
                    tile: wallFinish.tile,
                    color: q < 0 ? white : sand,
                    seed: seed + i + 0.09 * s + q,
                });
            }

            coldAir(builder, m - s * 0.276, y, h, count, seed + m * 0.828);

            if (i < 2 && s > 0) {
                buildRainPipe(builder, u + step * 0.5, y + h * count + 0.312, 0.095);
            }
        }
    }
};

const notary = (builder, x, y) => {
    const {box, metal} = builder;
    buildStoop(builder, x, 0.083, 2.392, y + 1.174, 8, 0.146, 0.724, 'left');

    buildShopBay(builder, x, 0.167, 1.423, y + 1.174, 2.396, {
        frame: white,
        n: 2,
        id: 7,
        door: 0,
        sill: 0,
        transom: 2.178,
    });

    box(metal, pipe, x, y + 3.677, 0.741, 2.037, 0.252, 1.515);
    box(metal, 0xff_cb_45, x, y + 3.69, 1.522, 2.021, 0.44, 0.087);
    builder.panel(builder.letters('НОТАРИУС'), 0x22_20_20, x, y + 3.704, 1.581, 1.939, 0.298);
    buildEntryLights(builder, x, y + 3.475, 1.224, 1.022, 1);
    box(metal, 0x3c_47_4c, x - 0.657, y + 2.331, 0.278, 0.156, 0.259, 0.095);
};

const medical = (builder, w, y, lo, h) => {
    const {box, metal, matte, light, lamp} = builder;
    const tint = 0xca_c3_b5;
    const n = 28;
    const dx = w / n;

    for (const [j, l, height] of [
        [0, 0.619, lo - 0.621],
        [1, lo, h],
    ]) {
        buildElevation(builder, {
            base: l,
            w,
            n,
            h: height,
            width: 0,
            z: 0.085,
            tile: wallFinish.travertine,
            color: tint,
        });

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5) * dx - w * 0.5;

            if (
                !j &&
                Math.min(
                    Math.abs(x + 25.45) - 2.08,
                    Math.abs(x + 4.897) - 3.966,
                    Math.abs(x - 15.534) - 2.76,
                ) < 0
            ) {
                continue;
            }

            const width = i % 6 === 1 || i % 6 === 5 ? 2.447 : 1.938;

            buildShopBay(builder, x, 0.149, width, l + 0.781, j ? 1.586 : 1.76, {
                n: width > 2.1 ? 3 : 2,
                frame: white,
                sill: 0.04,
                transom: 2,
                id: j ? 7 : 4,
            });

            box(metal, 0xac_aa_a4, x, l + 0.813, 0.192, width + 0.198, 0.103, 0.288);
            builder.level(159);

            if (!j && i < 6) {
                for (let k = -4; k <= 4; k++) {
                    box(metal, pipe, x + k * width * 0.109, l + 1.667, 0.299, 0.028, 1.747, 0.031);
                }
            }

            builder.level();
        }
    }

    for (let i = 0; i < 13; i++) {
        box(matte, 0x9a_92_86, 0, 0.83 + i * 0.479, 0.096, w, 0.015, 0.039);
    }

    for (const [x, medicalWidth] of [
        [-25.45, 3.629],
        [-4.897, 6.884],
        [15.534, 3.911],
    ]) {
        buildStoop(builder, x, 0.091, medicalWidth, y + 0.902, 6, 0.15, 0.922);
        buildEntryLights(builder, x, 3.631, 0.523, medicalWidth - 0.869, 2);
    }

    const center = -4.897;

    for (const s of sides) {
        const x = center + s * 1.527;

        buildShopBay(builder, x, 0.223, 1.873, y + 0.914, 2.421, {
            n: 2,
            id: 7,
            frame: steel,
            sill: 0,
            door: 0,
            leaves: 2,
            transom: 2.179,
        });

        if (s < 0) {
            box(metal, 0x49_47_48, x, y + 1.973, 0.402, 1.683, 2.083, 0.076);
        }

        builder.level(183);

        for (const v of [1.029, 1.879, 2.609]) {
            box(
                metal,
                steel,
                center + s * 0.736,
                y + 1.4 - (v - 1.029) * 0.453,
                v,
                0.063,
                0.982,
                0.064,
            );
        }

        builder.rod(
            metal,
            steel,
            [center + s * 0.736, y + 1.87, 1.029],
            [center + s * 0.736, y + 1.103, 2.631],
            0.053,
            0.052,
        );

        builder.level();
    }

    box(metal, 0x92_54_35, center, y + 0.539, 1.772, 1.435, 0.093, 1.889, 0, 0.434);
    box(matte, 0x26_4f_67, center + 0.02, 2.287, 0.193, 0.933, 0.765, 0.087);
    builder.panel(builder.letters('ТО № 3'), white, center, 2.462, 0.248, 0.783, 0.21);
    builder.panel(builder.letters('ЖИЛКОМПЛЕКС'), white, center, 2.179, 0.248, 0.839, 0.081);
    const x = 15.534;

    buildShopBay(builder, x, 0.221, 3.179, y + 0.904, 2.503, {
        n: 3,
        id: 1,
        frame: chalk,
        sill: 0,
        door: 1,
        transom: 2.196,
    });

    box(metal, steel, x, 3.513, 0.789, 4.171, 0.144, 1.601);
    box(metal, 0x16_74_a9, x, 3.719, 1.573, 4.186, 0.622, 0.14);
    builder.panel(builder.letters('интердентос'), white, x, 3.797, 1.657, 3.619, 0.335);
    builder.panel(builder.letters('СТОМАТОЛОГИЯ'), 0xae_e3_bd, x, 3.533, 1.657, 2.443, 0.098);
    box(metal, 0x18_80_af, 2.81, 3.692, 0.207, 7.846, 0.798, 0.19);
    box(metal, 0x91_ce_49, -1.297, 3.692, 0.204, 0.432, 0.798, 0.183);
    builder.panel(builder.letters('интердентос'), white, 2.937, 3.704, 0.314, 5.834, 0.54);

    for (const [text, medicalX, medicalWidth] of [
        ['Центр экспертной стоматологии', 25.692, 13.681],
        ['детская стоматология', 8.667, 3.692],
    ]) {
        builder.panel(
            builder.letters(text),
            0x4c_49_46,
            medicalX + 0.027,
            3.616,
            0.186,
            medicalWidth,
            0.412,
        );

        builder.panel(builder.letters(text), chalk, medicalX, 3.669, 0.247, medicalWidth, 0.412);
    }

    const kids = ['и', 'н', 'т', 'е', 'р', 'д', 'е', 'н', 'т', 'о', 'с'];
    box(matte, white, 37.714, 3.733, 0.219, 6.897, 0.772, 0.213);

    for (const [i, t] of kids.entries()) {
        const col = [0xc8_42_24, 0xd7_8d_25, 0x67_a2_42, 0x23_74_b3, 0x75_53_9a][i % 5];
        builder.panel(builder.letters(t), col, 37.774 + (i - 5) * 0.546, 3.773, 0.336, 0.502, 0.45);
    }

    buildShopBay(builder, -25.45, 0.224, 2.739, y + 0.902, 2.553, {
        n: 2,
        id: 5,
        door: 1,
        frame: white,
        sill: 0.02,
    });

    box(matte, 0xaf_30_24, -20.061, 2.433, 0.317, 4.546, 1.261, 0.045);
    builder.panel(builder.letters('АРЕНДА'), white, -20.061, 2.438, 0.353, 3.861, 0.76);

    for (const [u, level] of [
        [-12.946, 1.743],
        [-0.521, 4.514],
        [31.026, 4.794],
        [-14.471, 4.531],
    ]) {
        buildCondenser(builder, u, level, 0.177);
    }

    box(lamp, light(0xff_e3_b2, 1.13), x, 3.431, 1.244, 3.094, 0.038, 0.079);
    addAddressPlate(builder, 'Космонавтов', '11', w * 0.5 - 1.946, 3.72, 0.277);
};

export const buildKosmonavtov11QuarterFlats = (builder, building) => {
    const small = building.id === 5400;
    const lo = small ? 3.762 : 4.175;
    const h = small ? 2.938 : 2.916;
    const rows = 15;
    const top = lo + rows * h;
    const loop = corners(building, builder.f);
    const {box, metal, matte} = builder;

    buildArcadeShell(builder, loop, top + 0.806, cream, (i, w, y) => {
        const seed = building.seed * 111 + i * 0.729;
        const col = i % 3 ? white : sand;
        box(matte, 0x65_5f_59, 0, 0.119, 0.052, w + 0.131, 0.967, 0.277);
        box(matte, 0xac_a2_94, 0, 0.632, 0.075, w + 0.172, 0.122, 0.346);

        if (i === 0) {
            courtside(
                builder,
                w,
                lo,
                h,
                rows,
                seed,
                small ? gorkogo45Entrances : kosmonavtov11Entrances,
                small,
            );
        } else if (i === (small ? 2 : 8)) {
            avenue(builder, w, lo, h, rows, seed, small);

            if (small) {
                buildElevation(builder, {
                    w,
                    h: lo - 0.634,
                    n: 20,
                    z: 0.071,
                    base: 0.634,
                    width: 1.715,
                    color: white,
                    tile: wallFinish.tile,
                    seed,
                });
            } else {
                medical(builder, w, y, lo, h);
            }
        } else {
            const blind = small || [3, 5, 7, 9, 11, 13].includes(i);
            const n = Math.max(1, Math.floor(w / 3.129));

            buildElevation(builder, {
                w,
                h: lo - 0.66,
                n,
                z: 0.048,
                base: 0.66,
                width: blind ? 0 : 1.721,
                color: white,
                tile: wallFinish.tile,
                seed,
            });

            buildElevation(builder, {
                w,
                h,
                rows,
                n,
                z: 0.048,
                base: lo,
                width: blind ? 0 : 1.81,
                color: col,
                kind: wallStyle.panel,
                tile: wallFinish.tile,
                seed,
            });

            if (w > 6) {
                buildRainPipe(builder, w * 0.5 - 0.416, top + 0.166, 0.162);
            }

            if (small && i === 1) {
                addAddressPlate(builder, 'Горького', '45', 1.596, 3.135, 0.257);
            }

            if (!small && i === 13) {
                addAddressPlate(builder, 'Космонавтов', '11', -0.876, 2.671, 0.159);
                notary(builder, 3.916, y);
            }
        }

        buildElevation(builder, {
            w,
            z: 0.089,
            base: top,
            h: 0.707,
            width: 0,
            tile: wallFinish.tile,
            color: white,
            seed,
        });

        box(metal, ash, 0, top + 0.731, 0.041, w + 0.126, 0.091, 0.261);

        if (w > 17) {
            for (let j = 1; j < 18; j++) {
                const x = (j / 18 - 0.5) * w;
                box(metal, coal, x, 0.393, 0.211, 0.926, 0.286, 0.041);
                builder.level(129);

                for (let k = -3; k <= 3; k++) {
                    box(metal, steel, x + 0.123 * k, 0.385, 0.236, 0.025, 0.303, 0.02);
                }

                builder.level();
            }
        }
    });
};
