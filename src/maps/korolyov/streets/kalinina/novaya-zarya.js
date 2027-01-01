import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

import {
    home,
    service,
    shops,
    quarter,
    arcade,
    edge,
    arcadeShops,
    commissionDoor,
    entranceSteps,
    courtEntries,
} from './novaya-zarya-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x2a_34_38;
const red = 0x83_25_2a;
const cream = 0xe6_e1_d4;

const stone = 0xb4_a6_9b,
    wall = 0xd3_bd_a3;

const evergreen = 0x2c_50_4c;
const burgundy = 0x8c_29_35;

const slab = (builder, x, y, w, d, s) => {
    const {box, metal} = builder;
    const color = s > 1 ? 0x59_4a_44 : 0x68_4d_40;
    box(builder.concrete, stone, x, y, d * 0.5, w + 0.108, 0.183, d + 0.135);

    for (const height of [0.193, 0.391, 0.597, 0.786, 0.953]) {
        box(metal, color, x, y + height, d, w, 0.079, 0.077);
    }

    builder.level(221);
    const n = Math.max(2, Math.round(w / 0.92));

    for (let i = 0; i <= n; i++) {
        box(metal, color, x + w * (i / n - 0.5), y + 0.512, d, 0.048, 1.016, 0.052);
    }

    for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            box(metal, color, x + side * w * 0.5, y + 0.193 + 0.19 * i, d * 0.5, 0.053, 0.065, d);
        }
    }

    builder.level();
};

const lodge = (builder, x, width, base, h, seed, series, metal = 0xa7_9d_89) => {
    const {box} = builder;
    const n = width > 5.003 ? 4 : 2;

    for (let i = 0; i < 7; i++) {
        const y = base + i * h;
        const code = series.codePointAt(6 - i) - 48;

        if (code) {
            let tone;

            if (code === 1) {
                tone = 0xc1_ba_ad;
            } else if (code === 2) {
                tone = metal;
            } else {
                tone = code === 3 ? 0x62_4f_49 : 0x99_8e_7c;
            }

            const win = {
                base: y,
                h,
                width: width / n - 0.094,
                color: tone,
                tile: wallFinish.metal,
                kind: wallStyle.retrofit,
                height: h - 1.11,
                seed: seed + 0.412 * i,
            };

            buildElevation(builder, {...win, n, w: width, x, z: 1.161});
            box(builder.matte, stone, x, y, 0.551, width + 0.126, 0.159, 1.243);
            box(builder.metal, 0x53_50_4d, x, y + h - 0.056, 0.565, width + 0.172, 0.133, 1.337);

            for (const s of [-1, 1]) {
                builder.pose(x + s * width * 0.5, 0, 0.625, -s * half, () => {
                    buildElevation(builder, {
                        ...win,
                        w: 1.082,
                        width: 0.938,
                        kind: wallStyle.return,
                    });
                });
            }
        } else {
            slab(builder, x, y, width, 1.116, i % 4);

            if (i === 6) {
                box(builder.matte, stone, x, y + h, 0.554, width + 0.172, 0.14, 1.269);
            }
        }
    }
};

const buildCourtEntry = (builder, {x, y, side}) => {
    const {box, metal, matte} = builder;
    const h = y + 2.617;
    const nose = 2.486;
    const tone = side ? 0x6a_31_2a : 0x79_2c_32;
    const run = 1.537;
    const top = 0.954;
    const foot = y - 0.939;
    buildShutter(builder, x, 0.19, 1.437, y, 2.351, 0x53_27_29);
    box(metal, 0x4a_33_2b, x, y + 2.242, 0.313, 1.409, 0.294, 0.044);
    buildStoop(builder, x, 0.135, 2.271, y, 6, 0.1565, 0.773, false);
    box(metal, tone, x, h, 1.338, 3.396, 0.183, 2.351, 0, 0.048);
    box(metal, tone, x, h - 0.087, nose, 3.432, 0.309, 0.138);

    for (const s of [-1, 1]) {
        const u = x + s * 1.253;
        box(matte, red, u, y - 0.555, 1.333, 0.245, 1.284, 2.411);
        box(metal, 0x74_57_4d, u, y + 0.096, 1.327, 0.251, 0.084, 2.438);
        box(metal, tone, x + s * 1.37, h - 1.812, nose - 0.042, 0.105, 3.565, 0.105);
        buildSteelRail(builder, u, 0.984, u, 2.432, y, foot, 0.966, 1.543, tone);
        const length = Math.hypot(run, 0.938);

        box(
            metal,
            0x78_48_37,
            x + s * 0.326,
            y - 0.41,
            top + run * 0.5,
            0.169,
            0.057,
            length,
            0,
            Math.atan2(0.939, run),
        );
    }

    buildEntryLights(builder, x, y + 2.392, 0.754, 1.067, 1);
    const u = x + 3.474;
    box(matte, red, u, y - 0.372, 0.925, 4.114, 1.593, 1.731);
    box(metal, 0x72_64_5e, u, y + 0.454, 0.962, 4.217, 0.129, 1.773, 0, 0.171);
    builder.level(137);

    for (let i = 0; i < 19; i++) {
        box(
            metal,
            0x5c_4c_47,
            u + (i - 9) * 0.221,
            y + 0.527,
            0.962,
            0.035,
            0.031,
            1.755,
            0,
            0.171,
        );
    }

    builder.level();
};

const buildCourtWall = (builder, k, w) => {
    const {box, metal} = builder;
    const entry = courtEntries.find(item => item.side === k);
    const {x, y} = entry;

    buildElevation(builder, {
        w,
        base: y - 0.231,
        h: 4.418 - y,
        width: 0,
        z: 0.095,
        color: wall,
        tile: wallFinish.silicate,
    });

    box(metal, red, 0, y - 0.907, 0.078, w, 1.761, 0.192);
    box(metal, 0x9f_5c_54, 0, y, 0.112, w, 0.107, 0.197);
    box(metal, 0x64_50_41, 0, y + 2.707, 0.174, w, 0.057, 0.063);

    for (const u of k
        ? [-10.871, -8.132, -5.684, -3.814, 1.489, 4.298, 7.049, 10.671]
        : [-4.556, -1.786, 0.87, 2.791, 6.967, 9.054, 14.393, 17.093]) {
        const width = 1.427 + 0.339 * Math.sin(u * 1.258);

        buildElevation(builder, {
            x: u,
            w: width + 0.328,
            base: y + 0.489,
            h: 2.368,
            height: 1.524,
            width,
            z: 0.123,
            color: wall,
            tile: wallFinish.silicate,
        });

        if (Math.abs(x - u) < 1.803 && !k) {
            box(metal, red, u, y + 1.689, 0.153, width + 0.061, 1.548, 0.053);
        } else if (!k || u < 0) {
            lattice(builder, u, y + 1.667, 0.164, width, 1.484, 0x60_59_53, true);
        }
    }

    if (!k) {
        buildShutter(builder, 11.816, 0.148, 1.312, -0.041, 2.265, 0x5e_32_30);
        box(metal, 0x35_40_78, 11.816, 2.368, 0.688, 1.947, 0.163, 1.349, 0, 0.068);
        box(metal, 0xb7_81_22, 10.667, 1.716, 0.192, 0.081, 3.638, 0.075);
        box(metal, 0xb7_81_22, 7.497, 3.487, 0.192, 6.411, 0.082, 0.077);
    }

    buildCourtEntry(builder, entry);
};

const buildCommissionShop = (builder, sign) => {
    const {box, metal, matte} = builder;
    const x = commissionDoor;
    const y = 1.456;
    const rust = 0x94_4f_44;
    const paint = 0xba_26_24;
    const steel = 0x90_80_72;
    const peak = 3.913;

    buildCladding(builder, x, 0.154, 4.264, 0.442, 3.988, 0x82_1e_51, 0.772, 1.132, 0x6a_2a_3a);

    buildShopBay(builder, x + 1.47, 0.209, 1.089, y, 2.273, {
        n: 1,
        id: 7,
        frame: cream,
        sill: 0.266,
    });

    buildShopBay(builder, x - 0.18, 0.207, 1.751, y, 2.284, {
        n: 2,
        id: 7,
        frame: 0x47_31_2d,
        door: 0,
        leaves: 2,
        sill: 0.031,
    });

    box(metal, paint, x, peak, 0.861, 2.861, 0.518, 1.467);
    sign(5, x, peak, 1.621, 2.826, 0.509, 0.03);
    buildEntryLights(builder, x, 3.611, 1.36, 1.775, 1);

    for (const s of [-1, 1]) {
        box(metal, steel, x + s * 1.382, 2.515, 1.457, 0.061, 2.383, 0.061);
    }

    box(matte, paint, x + 0.403, 0.784, 0.752, 2.903, 1.342, 1.459);
    const step = 0.163;

    for (let i = 1; i <= 5; i++) {
        const z = 1.481 + i * 0.326;
        box(matte, paint, x - 0.1, y - i * step - 0.286, z - 0.164, 1.874, 0.571, 0.334);
        box(metal, cream, x - 0.1, y - i * step - 0.021, z - 0.016, 1.871, 0.035, 0.043);
    }

    const rampBase = y - 6 * step;
    const slope = Math.atan2(6 * step, 1.697);

    box(
        metal,
        rust,
        x + 1.376,
        (y + rampBase) * 0.5 - 0.041,
        2.325,
        0.94,
        0.087,
        Math.hypot(1.697, 6 * step),
        0,
        slope,
    );

    for (const offset of [-0.994, 0.857, 1.817]) {
        const u = x + offset;
        buildSteelRail(builder, u, 1.457, u, 3.171, y, rampBase, 0.934, 1.19, steel);

        if (offset !== 0.857) {
            buildSteelRail(builder, u, 0.318, u, 1.457, y, y, 0.934, 1.21, steel);
        }
    }

    const side = x - 3.237;
    buildShutter(builder, side, 0.189, 1.431, 0.483, 2.706, 0x76_39_35);
    box(metal, 0x34_32_30, side, 2.844, 0.299, 1.389, 0.54, 0.041);
    box(metal, rust, side, 2.844, 0.329, 0.048, 0.548, 0.033);
    box(metal, rust, side, 3.184, 0.833, 2.443, 0.109, 1.549, 0, 0.291);
};

const buildKalininaWindows = (builder, w, sign) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        w,
        z: 0.079,
        base: 0.42,
        h: 3.765,
        width: 0,
        tile: wallFinish.silicate,
        color: wall,
    });

    box(metal, 0x71_48_46, 0, 0.493, 0.131, w, 1.228, 0.171);

    for (const x of [-14.268, -10.776, -7.641]) {
        buildElevation(builder, {
            x,
            w: 2.72,
            base: 1.034,
            h: 3.149,
            width: 1.934,
            tile: wallFinish.silicate,
            color: wall,
            z: 0.102,
        });
    }

    buildCladding(builder, 4.403, 0.158, 7.396, 0.261, 4.083, 0x98_30_44, 0.863, 0.878, 0x6a_2a_3a);

    for (const x of [2.786, 6.019]) {
        buildShopBay(builder, x, 0.233, 2.152, 0.713, 2.625, {
            n: 2,
            id: 6,
            frame: cream,
            sill: 0.656,
            transom: 2.055,
        });
    }

    box(metal, 0x2d_29_30, 4.401, 3.727, 0.214, 7.393, 0.721, 0.433);
    buildCommissionShop(builder, sign);

    for (const x of [-7.246, 2.38, 6.09]) {
        buildAirConditioner(builder, x, 5.058, 0.114);
    }

    buildAirConditioner(builder, 4.417, 2.097, 0.268);
};

const flats = (builder, building, sign) => {
    const {metal, box} = builder;
    const h = 2.892;
    const base = 4.186;
    const top = base + 8 * h + 0.933;

    buildArcadeShell(builder, home, top, wall, (k, w) => {
        const main = k === 2;
        const end = k === 4 || k === 1;
        const n = end ? 2 : Math.round(w / 3.368);
        const seed = building.seed + 0.12137 * k;

        const options = {
            w,
            n,
            h,
            rows: 8,
            base,
            color: wall,
            z: 0.078,
            seed,
            tile: wallFinish.silicate,
            width: end ? 1.816 : 1.528,
        };

        buildElevation(builder, options);
        buildElevation(builder, {...options, h: 0.926, base: top - 0.932, width: 0, rows: 1});

        if (!end) {
            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                if (j % 2 === 0) {
                    box(metal, 0x76_50_40, x, top - 0.641, 0.091, 0.206, 0.151, 0.093);
                }

                if (j % 2 === 1 && k !== 0) {
                    buildAirConditioner(builder, x, base + ((j * 13) % 8) * h + 0.278, 0.092);
                }
            }
        }

        const start = base + h;

        if (main) {
            // группы балконов стоят парами, открытые пролёты сохранены поэтажно
            for (const [x, sequence] of [
                [-18.554, '1100000'],
                [-12.435, '0031210'],
                [-0.384, '0310030'],
                [3.196, '0101101'],
                [14.977, '0123401'],
            ]) {
                lodge(
                    builder,
                    x,
                    Math.abs(x) < 4 ? 3.493 : 6.095,
                    start,
                    h,
                    seed + x * 0.377,
                    sequence,
                );
            }

            buildRainPipe(builder, -7.765, top, 0.129);
        } else if (k === 3) {
            lodge(builder, -11.871, 7.602, start, h, seed + 0.314, '0000030');
            lodge(builder, 4.717, 5.044, start, h, seed + 0.616, '2310011');
            addAddressPlate(builder, 'Калинина', '2', 14.435, 4.911, 0.172);
        } else if (!end) {
            lodge(builder, w * 0.141, 5.849, start, h, seed + 0.733, '0001030');

            if (k === 0) {
                lodge(builder, -w * 0.272, 5.728, start, h, seed + 0.52, '2102010');
            }

            buildRainPipe(builder, w * 0.5 - 0.503, top, 0.126);
        }

        if (k === 3) {
            buildKalininaWindows(builder, w, sign);
        } else if (k === 0 || k === 5) {
            buildCourtWall(builder, k, w);
        }
    });

    for (const [x, z, a, count] of [
        [4.076, 12.987, -0.017, 5],
        [-13.942, -0.146, 0.986, 3],
    ]) {
        builder.pose(x, 0, z, a, () => {
            for (let i = 0; i < count; i++) {
                for (const side of [-1, 1]) {
                    const u = (i - (count - 1) * 0.5) * 6.541;
                    const v = side * 4.227;
                    box(builder.matte, 0x89_81_73, u, top + 0.364, v, 1.157, 0.793, 0.987);
                    box(metal, 0x3e_42_42, u, top + 0.796, v, 0.981, 0.154, 0.808);
                    box(metal, 0x75_74_70, u, top + 0.931, v, 1.458, 0.128, 1.123, 0, 0.129);
                }
            }
        });

        box(metal, 0x91_87_77, x, top + 0.854, z, 3.486, 1.858, 4.023, a);
        box(metal, 0x63_5d_56, x, top + 1.883, z, 3.973, 0.141, 4.49, a);
    }
};

const silverColor = 0xb8_b3_a5;

const buildLoadingBay = builder => {
    const {box, metal} = builder;

    for (const [x, width] of [
        [-5.721, 1.71],
        [-2.526, 1.739],
        [1.235, 1.703],
        [5.868, 1.928],
    ]) {
        buildElevation(builder, {
            x,
            w: width + 0.349,
            width,
            base: 3.536,
            h: 3.477,
            rows: 2,
            z: 0.132,
            tile: wallFinish.silicate,
            color: wall,
        });
    }

    for (const x of [-6.678, -3.427, 3.519]) {
        buildElevation(builder, {
            x,
            w: 2.236,
            width: 1.666,
            height: 1.732,
            base: 1.243,
            h: 1.824,
            z: 0.221,
            tile: wallFinish.silicate,
            color: wall,
        });

        lattice(builder, x, 2.156, 0.273, 1.693, 1.751, silverColor, true);

        for (const sign of [-1, 1]) {
            box(metal, 0xdf_d7_c9, x, 2.156 + sign * 0.926, 0.235, 2.011, 0.127, 0.153);
        }
    }

    for (const x of [-1.571, 0.012, 2.418]) {
        buildAirConditioner(builder, x, 3.938, 0.155);
    }

    buildAirConditioner(builder, 1.896, 2.581, 0.137);
    buildShutter(builder, 0.526, 0.177, 1.158, 0.156, 2.321, 0x52_3e_43);
    box(metal, 0x74_7d_86, 0.526, 2.921, 0.956, 4.922, 0.135, 1.903, 0, 0.137);
    buildStoop(builder, 0.526, 0.154, 2.334, 0.156, 2, 0.194, 0.975);
    buildEntryLights(builder, 0.526, 2.768, 0.817, 1.267, 1);
    buildShutter(builder, 7.043, 0.176, 2.165, 0.105, 2.428, 0x79_43_3b);
    buildStoop(builder, 7.043, 0.143, 2.168, 0.105, 1, 0.228, 0.713);
    box(metal, 0x6a_5c_54, 7.043, 2.733, 0.648, 2.867, 0.112, 1.425, 0, 0.159);
};

const buildRearWing = builder => {
    const {box, metal, matte} = builder;
    box(metal, 0x71_55_58, -5.588, 0.036, 0.067, 19.498, 1.596, 0.151);

    for (const x of [-13.754, -10.318, -6.947, -3.49, -0.139, 2.874]) {
        buildElevation(builder, {
            x,
            w: 2.873,
            z: 0.127,
            base: 4.021,
            h: 4.219,
            n: 1,
            width: 2.165,
            height: 1.665,
            color: wall,
            tile: wallFinish.silicate,
        });

        if (x > 0) {
            continue;
        }

        buildElevation(builder, {
            x,
            w: 2.826,
            z: 0.126,
            base: 0.718,
            h: 3.303,
            n: 1,
            width: 2.107,
            height: 1.839,
            color: wall,
            tile: wallFinish.silicate,
        });

        lattice(builder, x, 2.358, 0.18, 2.113, 1.855, silverColor, true);
    }

    buildAirConditioner(builder, 3.694, 5.014, 0.145);
    box(matte, 0x69_4e_51, 1.352, 0.307, 0.957, 4.133, 1.663, 1.761);
    const slope = -0.31;

    for (let i = 0; i < 16; i++) {
        const dx = (i - 7.5) * 0.256;

        box(
            matte,
            0x69_4e_51,
            1.352 + dx,
            1.131 - dx * 0.154,
            0.958,
            0.261,
            0.829 - dx * 0.31,
            1.738,
        );
    }

    box(metal, 0x73_6e_69, 1.352, 1.623, 0.975, 4.516, 0.171, 1.908, 0, 0, slope);
    buildShutter(builder, 0.369, 1.846, 1.239, -0.251, 1.991, 0x63_47_4c);
    const gold = 0xb9_93_42;
    builder.level(161);
    box(matte, 0x38_57_34, -2.047, 0.359, 1.109, 1.264, 1.05, 1.026);
    box(metal, 0x38_46_31, -2.047, 0.929, 1.107, 1.376, 0.134, 1.099);

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(metal, gold, -2.047 + s * 0.906, 0.717, 1.142 + t * 0.713, 0.056, 2.055, 0.056);
        }

        box(metal, gold, -2.047, 1.069 + s * 0.558, 1.852, 1.867, 0.056, 0.054);
    }

    for (let i = 0; i < 7; i++) {
        box(metal, gold, -2.047 + (i - 3) * 0.251, 1.038, 1.853, 0.024, 1.123, 0.024);
    }

    box(metal, 0x88_82_67, -2.047, 1.719, 1.141, 1.938, 0.089, 1.604, 0, 0.099);
    builder.level();
};

const office = builder => {
    const {metal, box} = builder;

    buildArcadeShell(builder, service, 10.971, wall, (k, w) => {
        buildElevation(builder, {
            w,
            h: 9.125,
            base: 1.764,
            width: 0,
            z: 0.059,
            tile: wallFinish.silicate,
            color: wall,
        });

        box(metal, 0x75_4f_53, 0, 0.677, 0.092, w, 2.144, 0.188);

        box(metal, 0xc8_bf_b3, 0, 1.391, 0.099, w, 1.137, 0.196);

        if (k === 3) {
            buildShutter(builder, -1.067, 0.163, 1.866, 0.076, 2.382, 0x56_3c_41);
            buildStoop(builder, -1.067, 0.177, 1.891, 0.076, 1, 0.203, 0.539);
        }

        if (k === 0) {
            buildLoadingBay(builder);
        }
    });

    buildArcadeShell(builder, shops, 9.061, wall, (k, w) => {
        if (k % 2 === 0) {
            return;
        }

        const l = w * 0.5;

        buildElevation(builder, {
            w,
            z: 0.077,
            h: k === 3 ? 8.413 : 4.832,
            base: k === 3 ? 0.497 : 4.078,
            width: 0,
            tile: wallFinish.silicate,
            color: wall,
        });

        if (k === 1) {
            for (let i = 0; i < 3; i++) {
                buildOfficeLights(
                    builder,
                    w * ((i + 0.5) / 3 - 0.5),
                    0.122,
                    7,
                    5.485,
                    1.426,
                    1.598,
                    cream,
                );
            }

            for (const x of [-l + 0.681, -5.867, 6.368, l - 0.422]) {
                buildAirConditioner(builder, x, 6.508, 0.197);
            }
        } else {
            buildRearWing(builder);
        }
    });

    buildCondensers(builder, 20.581, -5.384, 9.207, 5);
};

const ribbonSign = (builder, x, w, z = 0) => {
    const {box, metal} = builder;
    box(metal, evergreen, x, 3.821, z + 0.266, w, 1.411, 0.581);

    for (const y of [3.15, 4.447]) {
        box(metal, cream, x, y, z + 0.414, w + 0.201, 0.099, 0.465);
    }

    box(metal, 0x96_94_8d, x, 4.559, z + 0.158, w + 0.187, 0.141, 0.948);
    buildEntryLights(builder, x, 3.047, z + 0.377, w, Math.ceil(w / 4.29));
};

const zincTint = 0x8a_88_86;

const buildMainLanding = (builder, y) => {
    const {x, w, run} = entranceSteps;
    const steel = 0x9a_9e_9d;
    const right = x + w * 0.5;
    const left = x - w * 0.5;
    buildStoop(builder, x, 0.166, w, y, 4, 0.154, 1.139, false);
    buildSteelRail(builder, left, 0.201, left, 1.304, y, y, 0.924, 1.315, steel);

    for (const u of [left, right]) {
        buildSteelRail(builder, u, 1.304, u, 2.369, y, y - 0.588, 0.924, 1.315, steel);
    }

    builder.pose(0, -0.826, 0, 0, () => ramp(builder, right, 0.902, y + 0.826, run, 1, steel));
};

const buildArcadeBays = (builder, sign) => {
    const {box, metal} = builder;

    for (const bay of arcadeShops) {
        const {x, width, id, n, door, leaves, entry, w, steps} = bay;

        buildShopBay(builder, x, 0.168, width, 0.046, 3.102, {
            id,
            n,
            door,
            leaves,
            frame: evergreen,
            sill: door >= 0 ? 0.045 : 0.226,
            transom: 2.271,
        });

        if (door < 0) {
            continue;
        }

        const {rise} = bay;
        const height = rise * steps;
        buildStoop(builder, entry, 0.218, w, 0.046, steps, rise, 1.079, false);

        for (let i = 0; i < steps; i++) {
            const l = i ? 0.326 : 1.079;
            const v = i ? 1.297 + (i - 0.5) * l : 0.758;
            box(metal, 0x32_37_36, entry, 0.042 - i * rise, v, w + 0.013, 0.055, l + 0.017);
        }

        for (const s of [-1, 1]) {
            const u = entry + s * (w * 0.5 - 0.047);
            box(metal, iron, u, 0.406, 0.767, 0.062, 0.934, 0.056);
            box(metal, iron, u, 0.878, 0.806, 0.062, 0.056, 1.132);
            box(metal, iron, u, 0.445 - height, 1.286 + 0.326 * (steps - 1), 0.051, 0.887, 0.051);

            builder.rod(
                metal,
                iron,
                [u, 0.873, 1.367],
                [u, 0.88 - height, 1.286 + 0.326 * (steps - 1)],
                0.051,
            );
        }
    }

    for (const [x, idx, span] of [
        [-2.283, 1, 6.821],
        [3.139, 2, 3.629],
        [6.291, 3, 2.424],
        [9.682, 4, 4.049],
    ]) {
        sign(idx, x, 3.864, 0.581, span, 0.742);
    }

    sign(6, -9.202, 2.503, 0.382, 3.381, 1.034, 0.036);
};

const buildCornerShop = (builder, sign, k, w) => {
    const {box, metal} = builder;
    const shade = 0x30_29_2f;
    box(metal, shade, 0, 3.671, 0.193, w + 0.175, 1.125, 0.53);

    if (k === 4) {
        sign(0, 0.929, 3.712, 0.531, 7.353, 0.754);

        buildShopBay(builder, 0, 0.131, w - 0.046, 0.343, 2.821, {
            n: 10,
            id: 7,
            door: 8,
            frame: cream,
            sill: 0.066,
            transom: 2.063,
        });

        sign(12, 3.672, 2.776, 0.351, 1.583, 0.685, 0.05);
        buildStoop(builder, 3.664, 0.176, 2.014, 0.343, 1, 0.187, 1.086);

        for (let i = 0; i < 7; i++) {
            box(metal, 0xb6_b4_ae, -4.081, 0.387 + i * 0.111, 0.257, 2.264, 0.107, 0.056);
        }

        return;
    }

    sign(k === 3 ? 11 : 10, 0, 3.701, 0.53, w - 0.054, 0.746);
    const width = k === 2 ? w - 1.339 : w - 0.082;
    const x = k === 2 ? -0.635 : 0;

    buildShopBay(builder, x, 0.13, width, 0.211, 2.933, {
        n: k === 2 ? 3 : 4,
        id: 7,
        frame: cream,
        sill: 0.176,
        transom: 1.507,
    });

    if (k === 2) {
        buildCladding(
            builder,
            w * 0.5 - 0.644,
            0.153,
            1.27,
            0.081,
            3.222,
            0xb6_91_67,
            0.533,
            0.287,
            0x81_64_46,
        );
    }

    builder.level(108);

    for (const offset of [-1, 1]) {
        const u = x + offset * width * (k === 2 ? 0.171 : 0.249);
        sign(k === 2 || offset < 0 ? 10 : 13, u, 2.039, 0.286, width * 0.45, 0.249, 0.019);
        box(metal, 0x43_37_39, u, 2.413, 0.236, width * 0.451, 0.466, 0.046);
    }

    builder.level();
};

const zarya = (builder, sign) => {
    const {metal, box} = builder;

    const title = builder.graphic(
        'zarya-brass',
        1120,
        147,
        ctx => {
            ctx.fillStyle = '#edce79';
            ctx.font = '900 33px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Т О Р Г О В Ы Й   Ц Е Н Т Р', 677, 39, 467);
            ctx.font = 'bold 113px Georgia';
            ctx.fillText('ВАЯ ЗАРЯ', 708, 135, 754);
            ctx.font = 'italic 139px Times New Roman';
            ctx.fillText('Н', 107, 129, 161);
            ctx.beginPath();
            ctx.arc(249, 84, 38, 0, 2 * PI);
            ctx.fill();

            for (let i = 0; i < 24; i++) {
                ctx.save();
                ctx.translate(249, 84);
                ctx.rotate((i * PI) / 12);
                ctx.beginPath();
                ctx.moveTo(43, -3.48);
                ctx.lineTo(76, 0);
                ctx.lineTo(43, 3.48);
                ctx.fill();
                ctx.restore();
            }
        },
        true,
    );

    buildArcadeShell(builder, arcade, 4.564, evergreen, (k, w) => {
        if (k === 0 || k === 4 || k === 5) {
            return;
        }

        const y = k === 2 ? -0.157 : -0.383;
        ribbonSign(builder, 0, w + 0.164);
        box(metal, stone, 0, -0.483, 0.055, w, 0.944, 0.176);

        if (k === 1) {
            const n = 6;

            for (let j = 0; j < n; j++) {
                const dx = w / n,
                    x = (j + 0.5 - n * 0.5) * dx;

                buildShopBay(builder, x, 0.108, dx - 0.056, y, 3.556, {
                    n: 5,
                    id: [17, 17, 5, 16, 6, 7][j],
                    frame: evergreen,
                    sill: 0.23,
                    transom: 2.661,
                });

                box(metal, evergreen, x, 1.245, 0.203, dx, 0.078, 0.072);
            }
        } else if (k === 2) {
            const s = 6.911;
            box(metal, evergreen, -s, 1.057, 0.115, 3.388, 4.124, 0.186);

            for (const [x, arcadeShellY] of [
                [-6.123, 1.38],
                [-7.531, -0.03],
            ]) {
                box(metal, 0xb5_b6_b6, x, arcadeShellY, 0.245, 1.431, 1.422, 0.063);
                box(metal, 0xca_cd_d1, x, arcadeShellY, 0.284, 1.394, 1.389, 0.031);
            }

            buildShopBay(builder, -2.812, 0.125, 4.729, y, 3.319, {
                n: 4,
                id: 17,
                frame: evergreen,
                sill: 0.083,
                transom: 2.655,
            });

            buildShowcaseBay(builder, 1.774, 0.165, 4.308, y, 16, 4, 0, evergreen, 3.321, 2);

            buildShopBay(builder, 6.331, 0.14, 4.687, y, 3.318, {
                n: 4,
                id: 16,
                frame: evergreen,
                sill: 0.081,
                transom: 2.587,
            });

            sign(8, -5.23, 3.817, 0.579, 5.62, 1.001);
            sign(9, -0.406, 3.823, 0.581, 3.829, 0.78);
            builder.panel(title, 0x58_46_29, 4.962, 3.789, 0.615, 6.761, 1.066);

            builder.panel(
                title,
                builder.light(0xff_ec_c8, 0.96),
                4.936,
                3.833,
                0.712,
                6.761,
                1.066,
            );

            buildMainLanding(builder, y);
        } else {
            buildCladding(builder, 0, 0.136, w, -0.03, 4.086, evergreen, 1, 0.98, 0x40_5e_56);
            sign(7, 3.589, 3.864, 0.598, 2.858, 0.841);
        }
    });

    buildArcadeShell(builder, quarter, 4.468, iron, (k, w) => {
        if (k < 4) {
            return;
        }

        const y = k === 4 ? -0.154 : 0.057;
        ribbonSign(builder, 0, w + 0.164);
        box(metal, stone, 0, -0.314, 0.069, w, 0.815, 0.236);

        if (k === 4) {
            buildArcadeBays(builder, sign);
        } else {
            buildShowcaseBay(
                builder,
                0,
                0.136,
                w - 0.082,
                y,
                24,
                Math.round(w / 0.996),
                -1,
                zincTint,
                2.987,
            );
        }
    });

    buildArcadeShell(builder, edge, 4.247, cream, (k, w) => {
        if (k < 2) {
            return;
        }

        buildCornerShop(builder, sign, k, w);
    });

    builder.level(132);

    for (let i = 0; i < 3; i++) {
        builder.pose(
            -17.593 - i * 0.669,
            builder.ground(-17.593 - i * 0.669, 25.19 + i * 0.255) + 0.011,
            25.19 + i * 0.255,
            -0.492,
            () => {
                buildBicycle(builder, builder.matte, i ? 0x3e_3a_37 : burgundy, false, true);
            },
            1,
            0,
            0.098,
        );
    }

    builder.level();
};

export const buildNovayaZarya = (builder, building) => {
    const sign = buildStoreStrips(builder, 'new-dawn', [
        ['САЛОН КРАСОТЫ', '30272e', 'ff4d92'],
        [
            't2',
            '343342',
            'f9eaf4',
            '',
            '900 124px Arial',
            ctx => {
                ctx.save();
                ctx.fillStyle = '#b62b73';
                ctx.fillRect(61, 47, 197, 11);
                ctx.fillRect(497, 88, 209, 11);
                ctx.restore();
            },
        ],
        ['МЕГАФОН', '224040', '56c770'],
        [
            'Yota',
            '244342',
            '24b9ea',
            '',
            'bold 108px Arial',
            ctx => {
                ctx.save();
                ctx.fillStyle = '#1b9ed2';
                ctx.beginPath();
                ctx.arc(98, 36, 19, 0, PI * 2);
                ctx.fill();
                ctx.lineCap = 'round';
                ctx.lineWidth = 15;
                ctx.strokeStyle = '#1b9ed2';
                ctx.beginPath();
                ctx.moveTo(98, 71);
                ctx.lineTo(98, 87);
                ctx.lineTo(64, 115);
                ctx.moveTo(98, 87);
                ctx.lineTo(134, 115);
                ctx.moveTo(98, 71);
                ctx.lineTo(65, 55);
                ctx.lineTo(58, 26);
                ctx.moveTo(98, 71);
                ctx.lineTo(131, 55);
                ctx.lineTo(137, 26);
                ctx.stroke();
                ctx.restore();
            },
        ],
        ['БАЗА ЦВЕТОВ', '233e3b', 'ff3730'],
        ['КОМИССИОННЫЙ', 'ce2624', 'ffffff', 'МАГАЗИН   24 ЧАСА'],
        ['АРЕНДА', 'c32625', 'ffffff'],
        ['ЛОМБАРД', '253c30', 'f6e315'],
        [
            'ДИКСИ',
            '294342',
            'f6f7fa',
            '',
            '900 103px Arial',
            ctx => {
                ctx.save();
                ctx.fillStyle = '#e84021';
                ctx.beginPath();
                ctx.arc(105, 68, 61, 0, PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fff07c';
                ctx.font = '900 91px Arial';
                ctx.fillText('Д', 105, 74, 96);
                ctx.fillStyle = '#65a534';
                ctx.beginPath();
                ctx.arc(105, 68, 61, PI * 0.292, PI * 0.742);
                ctx.fill();
                ctx.restore();
            },
        ],
        ['МосТАБАК', '203632', 'fffffb', 'СЕТЬ МАГАЗИНОВ'],
        ['СКУПКА', '302830', 'fff2e4'],
        ['КУПИ • ПРОДАЙ', '312b33', 'fcefe9'],
        ['КАНТАТА', 'c6b8a0', '402c22', '', 'bold 98px Georgia'],
        ['ПОКУПАЕМ ВСЁ', '302830', 'fff2e4'],
    ]);

    flats(builder, building, sign);
    office(builder);
    zarya(builder, sign);
};
