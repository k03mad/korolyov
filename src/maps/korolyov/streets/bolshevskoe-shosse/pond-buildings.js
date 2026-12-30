import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {
    buildGabledRoof,
    buildFramedGlazing,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const tan = 0xd6_82_48;
const cream = 0xe6_d8_bc;
const ochre = 0xc1_6c_3b;
const clay = 0x9b_47_2f;
const iron = 0x48_46_44;
const smoke = 0x21_23_24;
const green = 0x2a_51_3f;
const bark = 0x53_39_2b;

const steppedTrim = (builder, x, z, w, eave, peak) => {
    const {box, brick, rod, level} = builder;

    for (const s of sides) {
        rod(brick, clay, [x, peak, z], [x + s * w * 0.5, eave, z], 0.314, 0.379);
        level(153);
        const n = Math.ceil(w * 1.65);

        for (let i = 1; i <= n; i++) {
            const u = x + (w * 0.5 * s * i) / n,
                y = peak - ((peak - eave) * i) / n;

            box(brick, i % 2 ? clay : 0x76_37_29, u, y - 0.189, z, 0.188, 0.359, 0.244);
        }

        level();
    }
};

const milk = 0xe5_e6_da;

export const buildBolshevskoeSauna = builder => {
    const {box, matte, brick, level, light, lamp, pose, metal, skin, drum} = builder;
    box(matte, tan, 0, 1.399, 0, 14.427, 4.257, 11.947);
    box(brick, clay, 0, -0.116, 0, 14.544, 1.062, 12.075);
    buildSlateRoof(builder, 14.991, 12.676, 3.535, 1.094, green, 0);

    for (const [x, width, h] of [
        [-1.719, 5.237, 5.378],
        [5.043, 3.98, 4.873],
    ]) {
        pose(x, 0, 3.941, PI * 0.5, () =>
            buildGabledRoof(builder, 5.276, width, 3.551, h, green, green, false),
        );

        skin(matte, ochre, [
            [
                [x - width * 0.5, 3.427, 6.013],
                [x + width * 0.5, 3.427, 6.013],
            ],
            [
                [x - 0.005, h, 6.013],
                [x + 0.005, h, 6.013],
            ],
        ]);

        steppedTrim(builder, x, 6.117, width, 3.428, h - 0.126);
    }

    for (const x of [-3.046, -1.267, 0.782, 4.683, 6.251]) {
        const wide = x < 2 ? 0.888 : 0.801;
        box(brick, clay, x, 1.599, 6.048, wide + 0.197, 2.117, 0.337);
        box(matte, smoke, x, 1.578, 6.223, wide, 1.831, 0.094);
        buildFramedGlazing(builder, x, 6.32, wide, 0.736, 2.369, 2, 1, bark);
        steppedTrim(builder, x, 6.293, wide + 0.433, 2.436, 2.943);
        box(brick, clay, x, 0.615, 6.201, wide + 0.326, 0.164, 0.428);
        box(matte, iron, x, 2.651, 6.404, 0.281, 0.119, 0.201);
        box(lamp, light(0xff_c0_73, 0.538), x, 2.588, 6.414, 0.239, 0.045, 0.174);
    }

    for (const u of [-6.323, 2.331]) {
        box(brick, clay, u, 2.059, 5.657, 1.779, 4.798, 1.341);
        box(matte, tan, u, 2.003, 6.265, 1.113, 3.804, 0.283);
        box(metal, green, u, 4.483, 5.621, 2.054, 0.151, 1.774);

        for (let j = 0; j < 6; j++) {
            box(brick, 0x79_37_26, u + (j - 2.5) * 0.298, 4.041, 6.384, 0.179, 0.592, 0.238);
        }

        for (const s of sides) {
            box(brick, 0x80_35_25, u + s * 0.719, 2.113, 6.404, 0.174, 4.19, 0.224);
        }

        box(matte, bark, u, 2.323, 6.428, 0.499, 1.662, 0.074);
        drum(metal, iron, u, 4.737, 4.796, 0.143, 1.186, 0.143, 9);
        drum(metal, 0xd4_d3_cb, u, 5.333, 4.796, 0.221, 0.123, 0.23, 8);
    }

    pose(-7.247, 0, 0, PI * 0.5, () => {
        box(matte, tan, 0, 1.251, 0.261, 11.608, 3.511, 0.517);
        buildRecessedEntry(builder, -1.859, 0.105, 0.619, 1.535, 2.586, green, 2);
        box(metal, green, -1.843, 2.892, 1.005, 3.745, 0.165, 2.253, 0, 0.127);

        for (const s of sides) {
            box(brick, clay, -1.873 + 1.609 * s, 1.283, 1.652, 0.291, 3.065, 0.441);
        }

        box(builder.concrete, iron, -1.867, -0.053, 1.241, 3.261, 0.287, 2.068);
        box(lamp, light(0xff_e6_be, 0.896), -1.843, 2.731, 1.361, 1.535, 0.078, 0.115);
        buildWallMountedAcUnit(builder, 1.929, 2.66, 0.594);

        buildChannelLetters(
            builder,
            'САУНА',
            2.716,
            4.633,
            1.072,
            4.991,
            0.885,
            milk,
            iron,
            0.121,
            1.521,
        );

        for (const k of sides) {
            box(metal, iron, 2.721 + k * 1.453, 4.071, 1.047, 0.063, 1.786, 0.079);
        }
    });

    level(155);

    for (const x of [-4.736, -0.827, 3.951]) {
        box(metal, iron, x, 2.42, 5.751, 0.067, 4.835, 0.083);
    }

    for (const side of [0, 1]) {
        pose(side ? 7.216 : 0, 0, side ? 0 : -6.013, side ? -PI * 0.5 : PI, () => {
            buildElevation(builder, {
                w: side ? 11.819 : 14.19,
                x: 0,
                z: 0.059,
                base: 0.456,
                rows: 1,
                h: 2.793,
                kind: wallStyle.flat,
                color: 0xdf_92_58,
                tile: wallFinish.painted,
                n: 4,
                width: 0.84,
                seed: 0.451,
            });
        });
    }

    level();
};

// open steel sheds in front of the service stores
export const buildPondWorkshops = builder => {
    const {box, metal, matte, level, pose, rod} = builder;
    const w = 61.767;
    box(matte, bark, 0, 1.367, -1.518, w, 3.966, 8.739);
    box(metal, 0x9f_4f_3a, 0, 3.462, -1.609, w + 0.217, 0.159, 8.957);

    pose(0, 0, 4.382, 0, () =>
        buildGabledRoof(builder, w + 0.463, 4.991, 3.136, 4.368, 0x8e_39_24, 0xa0_3e_26, false),
    );

    for (let i = 0; i < 10; i++) {
        const u = w * ((i + 0.5) / 10 - 0.5);
        box(matte, i % 3 ? 0x62_62_60 : 0x76_51_3b, u, 1.651, 2.891, w * 0.1, 3.631, 0.114);
        buildShutter(builder, u, 2.954, 4.962, -0.184, 2.891, i % 3 ? 0x64_67_64 : bark, true);
        level(152);
        box(metal, 0x90_52_37, u, 3.383, 6.234, w * 0.1, 0.146, 0.131);

        for (const s of sides) {
            rod(metal, tan, [u, 3.937, 6.164], [u + 2.996 * s, 3.352, 6.164], 0.057);
        }

        if (i % 2 === 0) {
            box(
                builder.lamp,
                builder.light(0xff_df_ae, 0.791),
                u,
                3.023,
                4.411,
                1.533,
                0.066,
                0.226,
            );
        }

        level();
    }

    for (let i = 0; i <= 10; i++) {
        const x = w * (i / 10 - 0.5);
        box(metal, 0x98_4f_37, x, 1.587, 6.134, 0.148, 3.325, 0.157);
        box(builder.concrete, 0xa1_9d_90, x, 0.073, 6.134, 0.327, 0.352, 0.335);
        rod(metal, 0x90_44_2a, [x, 2.466, 6.178], [x, 3.383, 5.444], 0.112);
    }

    box(metal, clay, 0, 3.162, 6.841, w + 0.455, 0.151, 0.126);
};

export const buildPondsideHouse = (builder, building) => {
    const {w} = building;
    const d = building.l;
    const L = building.id === 3493;
    const Y = building.id === 3496;
    let roof;

    if (L) {
        roof = 7.528;
    } else {
        roof = Y ? 5.763 : 4.437;
    }

    const {box, matte, brick, metal, level, pose} = builder;
    const col = L ? 0xe9_d2_a4 : cream;
    box(matte, col, 0, roof * 0.5 - 0.393, L ? 1.26 : 0, w, roof + 0.711, d - (L ? 2.586 : 0));
    box(brick, 0x83_62_45, 0, 0.014, 0, w + 0.041, 0.922, d + 0.09);

    if (L) {
        box(matte, col, 5.681, roof * 0.5 - 0.294, -6.979, 6.553, roof + 0.534, 2.649);
    }

    for (const s of sides) {
        pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            if (L && s < 0) {
                return;
            }

            buildElevation(builder, {
                w: w - 0.13,
                x: 0,
                z: 0.084,
                base: 0.46,
                rows: L ? 2 : 1,
                h: L ? 3.546 : roof - 0.459,
                kind: wallStyle.flat,
                n: 5,
                width: 1.55,
                height: 1.989,
                color: col,
                tile: wallFinish.lime,
                seed: building.seed,
            });
        });
    }

    pose(0, 0, 0, building.id === 3494 ? PI : 0, () => {
        if (!L) {
            box(metal, 0x51_3b_33, 0, 3.881, d * 0.5 + 0.71, w + 0.59, 0.194, 2.042, 0, 0.177);

            for (let j = 0; j <= 4; j++) {
                box(metal, bark, w * (j / 4 - 0.5), 1.661, d * 0.5 + 1.546, 0.197, 4.206, 0.197);
            }

            buildRecessedEntry(builder, 0, 0.076, d * 0.5 + 0.162, 1.801, 2.797, bark, 2);
        }
    });

    const tone = Y ? bark : 0x4a_37_33;

    let roofHeight;

    if (L) {
        roofHeight = 2.208;
    } else {
        roofHeight = Y ? 4.387 : 2.952;
    }

    buildSlateRoof(builder, w + 1.053, d + 1.036, roof + 0.061, roofHeight, tone, 0);

    for (const s of sides) {
        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                x: 0,
                z: 0.12,
                w: d - (L ? 2.714 : 0),
                base: 0.366,
                rows: 1,
                h: 3.315,
                kind: wallStyle.flat,
                n: 3,
                width: 1.528,
                height: 1.924,
                color: col,
                tile: wallFinish.painted,
                seed: building.seed,
            });

            if (L) {
                box(matte, bark, 0, 5.42, 0.746, d, 3.957, 1.732);

                buildGlassRibbon(
                    builder,
                    [
                        [-d * 0.48, 1.632],
                        [d * 0.48, 1.632],
                    ],
                    4.025,
                    7.357,
                    {n: 10, tint: 0xb5_66_50, unit: 2, rows: 1},
                );

                box(metal, tone, 0, 7.451, 0.837, d + 0.269, 0.217, 1.922);
                level(172);

                for (let j = -2; j <= 2; j++) {
                    box(metal, iron, j * d * 0.21, 1.682, 1.385, 0.198, 3.871, 0.213);
                }

                level();
            }
        });
    }
};
