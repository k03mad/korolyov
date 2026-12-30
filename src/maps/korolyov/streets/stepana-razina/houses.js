import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    addAddressPlate,
    buildRainPipe,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRibbon,
    buildGlassRoof,
} from '../../../../city/architecture/curtain-wall.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildRaisedShopSteps} from '../../districts/yubileyny/shops.js';

const {PI} = Math;
const honey = 0xd4_b4_65;
const sand = 0xdf_c9_97;
const pale = 0xe6_d7_a8;
const bronze = 0x9e_86_55;
const brown = 0x87_4c_3b;
const cream = 0xe9_e6_d9;
const steel = 0x99_97_8c;
const coal = 0x45_43_45;
const plinth = 0x9f_71_5c;
const cornice = 8.011;

const rail = (builder, x, z, u, v, y, h = 0.936) => {
    const n = Math.max(2, Math.ceil(Math.hypot(u - x, z - v) / 1.726));

    for (let i = 0; i < 5; i++) {
        const a = y + h - i * 0.191;
        builder.rod(builder.metal, steel, [x, a, z], [u, a, v], i ? 0.034 : 0.064, 0.041, 6);
    }

    for (let j = 0; j <= n; j++) {
        builder.box(
            builder.metal,
            steel,
            x + ((u - x) * j) / n,
            y + h * 0.482,
            z + ((v - z) * j) / n,
            0.064,
            h,
            0.068,
        );
    }
};

// два выпуклых ряда стекла под общим диском над лестницей
const rotunda = builder => {
    const {box, metal, matte} = builder;
    const x = 0.279;
    const w = 3.401;
    const window = ellipse(x, 11.507, w, 2.38, PI, 0, 18);

    for (const [low, high, tint] of [
        [4.211, 4.603, honey],
        [7.229, 7.785, pale],
        [8.957, 9.288, cream],
    ]) {
        buildGlassRoof(builder, window, high, high - low, tint, tint);
    }

    for (const [base, top] of [
        [4.578, 7.226],
        [7.81, 8.981],
    ]) {
        buildGlassRibbon(builder, window, base, top, {
            n: 12,
            unit: 2,
            h: top - base,
            split: false,
            tint: 0xd9_d8_d1,
            silver: true,
        });

        for (let i = 0; i < 13; i++) {
            const a = (i / 12) * PI;

            box(
                metal,
                cream,
                x - w * Math.cos(a),
                (base + top) * 0.5,
                11.519 + Math.sin(a) * 2.399,
                0.122,
                top - base + 0.083,
                0.15,
            );
        }
    }

    builder.drum(matte, pale, x, 9.302, 11.459, 4.476, 0.304, 4.476, 32, 0, 0.891);
    builder.drum(metal, coal, x, 9.493, 11.459, 4.578, 0.105, 4.577, 32, 0, 0.89);
    builder.drum(metal, 0x77_59_44, x, 9.637, 11.459, 3.407, 0.663, 2.064, 26, 0, 0.923);
    box(matte, pale, x, 8.67, 10.451, 6.673, 1.231, 2.703);
};

const boxVertical = (builder, x, z, base, top, w) => {
    builder.box(builder.metal, cream, x, (base + top) * 0.5, z, w, top - base, 0.114);
};

const leafWindow = (builder, x, z) => {
    const n = 15;
    const path = Array.from({length: n + 1}, (_, i) => [x - 2.013 + (4.021 * i) / n, z]);
    const tops = path.map((_, i) => 5.91 + 1.123 * Math.sin((i * PI) / n + 0.15) - (0.241 * i) / n);

    buildGlassRibbon(builder, path, 4.366, tops, {
        n: 5,
        rows: 1,
        h: 2.294,
        pitch: 2.817,
        split: false,
        tint: 0xe9_df_bf,
        unit: 1,
    });

    builder.line(
        builder.matte,
        honey,
        path.map(([u, v], i) => [u, tops[i] + 0.031, v + 0.056]),
        0.117,
        0.23,
    );

    for (let i = 0; i <= n; i += 3) {
        boxVertical(builder, path[i][0], z + 0.021, 4.313, tops[i], 0.091);
    }

    builder.box(builder.metal, cream, x, 5.711, z + 0.065, 4.134, 0.085, 0.091);
};

const centre = builder => {
    const {box, matte} = builder;

    for (const s of [-1, 1]) {
        const x = s * 5.947;

        if (s === -1) {
            box(matte, pale, x, 3.912, 0.921, 4.546, 8.314, 1.961);
            box(matte, honey, x, 7.454, 1.988, 4.913, 0.212, 0.348);
            buildOfficeLights(builder, x + 0.774, 1.948, 2, 5.152, 0.559, 0.606);
        } else {
            box(matte, sand, 6.562, 2.028, 0.413, 3.334, 4.441, 1.231);
            box(matte, honey, 6.523, 3.931, 1.09, 3.394, 0.223, 0.384);
            leafWindow(builder, 5.755, 0.119);
        }
    }

    box(matte, pale, 0.439, 4.143, 1.674, 8.624, 0.519, 3.334);

    for (const [x, z, u, v] of [
        [-3.791, 3.3, 4.731, 3.3],
        [4.735, 3.298, 4.832, 1.081],
        [4.815, 1.082, 8.262, 1.092],
    ]) {
        rail(builder, x, z, u, v, 4.364, 1.051);
    }

    box(matte, honey, 0.489, 4.115, 3.327, 8.762, 0.125, 0.246);
    const level = buildRaisedShopSteps(builder, 0.125, 0.282, 4.403, 7, 0.161);
    buildShowcaseBay(builder, 0.126, 0.214, 5.34, level, 5, 6, 2, cream, 2.894, 2);

    buildChannelLetters(
        builder,
        'ДОМ БЫТА',
        0.085,
        4.263,
        3.493,
        3.618,
        0.392,
        0xb3_39_31,
        0x90_28_21,
        0.086,
        1.033,
    );

    buildEntryLights(builder, 0.008, 3.879, 1.334, 4.979, 4);

    for (const s of [-1, 1]) {
        const x = s * 3.513;
        box(matte, pale, x, 0.42, 1.013, 1.851, 1.368, 2.051);
        rail(builder, x - 0.936, 2.033, x + 0.942, 2.036, 1.086, 0.837);
    }

    for (const [x, y] of [
        [5.035, 2.441],
        [7.318, 2.36],
    ]) {
        buildOfficeLights(builder, x, 1.061, 1, 0.49, 0.977, y, cream);
    }
};

export const buildRazina8A = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(builder, corners(building, builder.f), cornice, pale, (i, w) => {
        buildElevation(builder, {
            w,
            z: 0.031,
            h: 1.074,
            n: 1,
            width: 0,
            base: -0.147,
            color: plinth,
            tile: wallFinish.stack,
        });

        box(matte, honey, 0, 7.546, 0.145, w + 0.135, 0.198, 0.315);
        box(matte, bronze, 0, 7.421, 0.187, w + 0.16, 0.088, 0.364);

        if (i === 0) {
            return centre(builder, w);
        }

        if (i === 1) {
            const x = -w * 0.5 + 3.031;
            box(matte, pale, x, 3.831, 0.738, 5.941, 8.434, 1.547);
            box(matte, honey, x, 7.466, 1.547, 6.172, 0.198, 0.321);
            leafWindow(builder, x, 1.571);
            buildOfficeLights(builder, x - 1.355, 1.62, 2, 3.062, 0.484, 1.484, cream);
            const curve = ellipse(x - 0.892, 1.376, 1.564, 1.159, PI, 0, 13);
            buildGlassRoof(builder, curve, 2.99, 0.613, pale, pale);
            buildGlassRoof(builder, curve, 2.391, 0.177, honey, sand);

            for (let j = 0; j < 4; j++) {
                const arcadeShellWidth = 2.017 - 0.422 * j,
                    x0 = x + 0.789;

                box(matte, honey, x0, 4.276 - j * 0.699, 1.681, arcadeShellWidth, 0.422, 0.279);

                box(
                    matte,
                    0x9e_7d_4d,
                    x0,
                    4.513 - j * 0.699,
                    1.741,
                    arcadeShellWidth + 0.119,
                    0.068,
                    0.37,
                );
            }
        }

        const l = i === 1 ? 4 : 5;

        for (let j = 0; j < l; j++) {
            let x;

            if (i === 1) {
                x = -4.315 + j * 4.596;
            } else {
                x = i === 2 ? (j - 2) * 3.188 : (j - 2) * 4.597;
            }

            if (i === 2 && j === 0) {
                buildShowcaseBay(builder, x, 0.178, 2.312, 0.135, 9, 2, 0, cream, 2.793);
            } else {
                buildOfficeLights(builder, x, 0.124, i === 2 ? 2 : 3, 1.073, 0.932, 2.537, cream);
            }

            if (i === 2) {
                buildOfficeLights(builder, x, 0.131, 2, 4.531, 1.055, 2.128);
            } else {
                leafWindow(builder, x, 0.174);
            }
        }

        if (i === 3) {
            for (const x of [-10.287, 10.436]) {
                buildAirConditioner(builder, x, 1.153, 0.275);
            }

            for (let j = 0; j < 5; j++) {
                box(metal, honey, 4.614 + j * 1.52, 2.497, 0.216, 0.373, 3.298, 0.313);
            }
        }
    });

    rotunda(builder);
};

const topGutters = (builder, w, storey) => {
    const {box, metal} = builder;
    box(metal, 0x78_48_3b, 0, storey, 0.281, w + 0.236, 0.128, 0.614);
    box(builder.matte, 0xb9_95_62, 0, storey - 0.174, 0.17, w + 0.135, 0.271, 0.339);

    for (const x of [-w * 0.5 + 0.7, w * 0.5 - 0.738]) {
        buildRainPipe(builder, x, storey, 0.18);
    }
};

const openPlatform = (builder, x, y) => {
    const {box, metal} = builder;
    box(builder.concrete, 0xa2_95_7f, x, y, 0.517, 3.049, 0.239, 1.195);
    box(metal, 0x4d_46_34, x, y + 0.976, 1.072, 2.811, 0.095, 0.102);
    box(metal, 0x4c_49_3f, x, y + 0.18, 1.054, 2.821, 0.059, 0.063);
    builder.level(139);

    for (let i = -9; i <= 9; i++) {
        box(metal, coal, x + i * 0.149, y + 0.568, 1.057, 0.036, 0.822, 0.04);
    }

    for (const s of [-1, 1]) {
        box(metal, steel, x + s * 1.356, y + 0.983, 0.574, 0.075, 0.068, 0.963);

        builder.rod(
            metal,
            0x58_42_34,
            [x + s * 1.046, y - 0.911, 0.123],
            [x + s * 1.046, y - 0.119, 0.97],
            0.065,
        );

        for (let j = 0; j < 5; j++) {
            box(metal, coal, x + s * 1.353, y + 0.537, 0.191 + j * 0.175, 0.033, 0.918, 0.038);
        }
    }

    builder.level();
};

export const buildRazina6 = (builder, building) => {
    const {box, metal, matte} = builder;
    const high = 10.382;

    buildArcadeShell(builder, corners(building, builder.f), high, 0xa5_84_5b, (i, w) => {
        const n = Math.max(1, Math.round(w / 3.715)),
            step = w / n;

        buildElevation(builder, {
            w,
            base: 0.345,
            rows: 3,
            h: 3.298,
            n,
            z: 0.03,
            width: w <= 3.859 ? 0 : 1.686,
            color: 0xbb_a4_7a,
            tile: wallFinish.stucco,
            height: 1.882,
            seed: building.seed + i * 0.38,
        });

        box(matte, 0x75_46_37, 0, -0.196, 0.021, w + 0.031, 1.027, 0.239);
        box(matte, 0x9c_76_58, 0, 0.273, 0.114, w + 0.103, 0.136, 0.147);
        box(metal, 0xeb_b5_2b, 0, 3.473, 0.245, w + 0.4, 0.07, 0.07);
        topGutters(builder, w, high);

        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < n; k++) {
                if (w <= 3.859) {
                    continue;
                }

                const x = (k + 0.5 - 0.5 * n) * step;
                box(matte, brown, x, 0.979 + j * 3.293, 0.155, 1.917, 0.077, 0.333);
            }
        }

        if (i === 0 || i === 8) {
            const x = i === 0 ? step : -step * 0.5;
            openPlatform(builder, x, 6.928);
            const u = i === 0 ? 2.311 : -1.813;

            builder.line(
                metal,
                0xe8_a9_26,
                [
                    [u, 3.451, 0.212],
                    [u, 1.291, 0.211],
                    [u + 0.436, 1.291, 0.231],
                    [u + 0.436, 2.047, 0.042],
                ],
                0.063,
                0.061,
                7,
            );

            if (i === 0) {
                addAddressPlate(builder, 'Степана Разина', '6', 5.876, 2.872, 0.249);
            }
        }

        if (i === 4 || i === 10) {
            for (const s of [-1, 1]) {
                const x = w * 0.29 * s;

                buildEntrance(builder, x, 0.108, 0.107, {
                    index: s === 1 ? 1 : 2,
                    door: 0x49_30_2c,
                    color: 0xbb_96_71,
                    posts: false,
                });

                openPlatform(builder, x + (s > 0 ? -step : step), 6.938);
            }
        }

        if (i === 9 || i === 11) {
            openPlatform(builder, w * 0.257, 6.942);
            buildAirConditioner(builder, -2.047, 4.236, 0.195);
        }
    });

    for (const [x, z, w, d, a] of [
        [0, 11.746, 54.27, 12.681, 0],
        [-21.812, -5.398, 24.53, 12.413, PI * 0.5],
        [21.718, -5.382, 24.684, 12.811, PI * 0.5],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildGabledRoof(builder, w, d, high, 12.293, 0x79_44_35, 0x79_51_41),
        );
    }

    for (const [x, z] of [
        [-19.922, -8.742],
        [-23.897, -1.784],
        [-8.462, 11.532],
        [8.083, 12.724],
        [20.665, -6.228],
    ]) {
        box(matte, 0x89_57_46, x, 11.824, z, 0.814, 1.855, 0.765);
        box(metal, coal, x, 12.834, z, 0.968, 0.163, 0.983);
    }
};
