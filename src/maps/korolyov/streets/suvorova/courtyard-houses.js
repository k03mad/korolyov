import {
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse, buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

const {PI} = Math;
const soot = 0x5c_54_4f;
const maroon = 0x90_45_37;
const sill = 0xbc_b0_9e;
const brick = 0xd6_bc_93;
const brass = 0xc3_93_47;
const ochre = 0xe5_bd_73;
const corn = 0xe6_c2_80;
const cream = 0xe8_de_ca;
const doorRed = 0x69_35_2a;
const doorBrown = 0x65_41_30;
const doorOld = 0x64_41_38;

// shallow entrances keep the carriageway clear in the narrow courts
const door = (builder, x, y, i, tint) => {
    const {box, metal, lamp} = builder;
    box(builder.concrete, 0xb7_af_9c, x, y + 1.228, 0.089, 1.816, 2.638, 0.218);
    box(metal, 0x45_37_31, x, y + 1.189, 0.216, 1.616, 2.502, 0.11);
    box(metal, tint, x, y + 1.176, 0.287, 1.47, 2.273, 0.069);
    box(metal, soot, x + 0.364, y + 1.198, 0.319, 0.032, 2.265, 0.046);
    box(metal, 0xd3_c5_a7, x + 0.244, y + 1.18, 0.356, 0.032, 0.347, 0.074);
    box(builder.concrete, 0x94_89_7b, x, y + 2.622, 0.53, 2.727, 0.211, 1.177);
    box(metal, 0x66_59_54, x, y + 2.753, 0.561, 2.803, 0.091, 1.313, 0, 0.056);
    box(lamp, builder.light(0xff_ec_c4, 0.942), x, y + 2.517, 0.56, 0.317, 0.087, 0.114);
    box(builder.concrete, sill, x, y + 0.006, 0.518, 1.961, 0.286, 1.066);
    builder.level(166);
    box(metal, 0x46_46_46, x + 0.844, y + 1.241, 0.254, 0.097, 0.275, 0.093);
    box(metal, 0xef_d3_9a, x - 0.141, y + 1.966, 0.347, 0.315, 0.176, 0.022);
    box(metal, i % 2 ? 0xa9_a3_94 : 0xd9_bf_82, x - 1.163, y + 1.666, 0.072, 0.426, 0.571, 0.091);

    for (let j = 0; j < 3; j++) {
        box(
            metal,
            j === 0 ? 0xef_f4_e5 : 0xbd_b9_ad,
            x - 1.233 + (j % 2) * 0.154,
            y + 1.801 - Math.floor(j / 2) * 0.223,
            0.131,
            0.131,
            0.205,
            0.034,
        );
    }

    builder.level();
};

export const buildSuvorovaTwoStoreyHouse = (builder, building) => {
    const first = building.id === 3175;

    const palette = first
        ? [0x63_8d_95, 0x3c_7b_aa, 0xbf_c4_c1, 0x97_81_5a, 0xad_a1_6b, 0x47_77_a3]
        : [0x6a_8c_82, 0x92_ad_8e, 0x44_9a_66, 0x73_56_40, 0xa3_89_58, 0xb0_ac_92];

    buildLowRiseHouse(builder, building, {
        sections: 2,
        h: 2.913,
        base: 0.486,
        color: first ? 0xd4_b6_89 : 0xd7_bc_99,
        brick: wallFinish.silicate,
        liner: maroon,
        fronts: [1, 4],
        backs: [1, 5],
        portal: door,
        door: doorRed,
        shutters: first ? [[1], [0]] : [[0], [1]],
        paintedRails: palette,
        roof: {
            hip: 5.314,
            lift: 1.518,
            guards: false,
            tint: first ? 0x75_55_4d : 0x7d_75_6b,
            flues: 5,
        },
    });

    if (first) {
        return;
    }

    builder.pose(0, 0, building.l * 0.5, 0, () => {
        buildElevation(builder, {
            w: 9.628,
            x: -2.471,
            z: 0.054,
            h: 2.991,
            base: 0.493,
            tile: wallFinish.whitewash,
            color: 0xdf_db_de,
            n: 3,
            width: 1.38,
        });
    });
};

const profiles = {
    3171: [36.235, -6.665, 6.665, 0, 0, ochre],
    3172: [30.715, -4.442, 9.724, 3.226, 15.352, corn],
    3173: [31.151, -1.923, 9.774, -15.575, -3.767, cream],
    3174: [18.295, -6.536, 6.536, 0, 0, 0xde_af_65],
};

// shoulders and bay returns of the rendered buildings south of the street
export const buildSuvorovaPostwarHouse = (builder, building) => {
    const [w, rear, front, l, r, color] = profiles[building.id];
    const {box, matte} = builder;
    const small = building.id === 3174;
    const sections = small ? 1 : 2;
    const west = building.id === 3173;
    const span = w * 0.5;
    const mid = (front + rear) * 0.5;
    const low = 0.579;
    const h = 3.118;
    const top = low + h * 2 + 0.562;
    const rim = west ? 0xb7_a5_8b : 0xc3_91_5a;

    builder.pose(0, 0, mid, 0, () =>
        buildHippedRoof(builder, w, front - rear, top, {
            hip: small ? 3.781 : 4.916,
            lift: 1.803,
            guards: false,
            tint: west ? 0x88_7b_6c : 0x74_63_52,
            flues: small ? 2 : 4,
            flue: 0x9b_62_49,
        }),
    );

    if (l !== r) {
        const len = rear + 9.734;

        builder.pose((l + r) * 0.5, 0, rear - len * 0.5, PI * 0.5, () =>
            buildHippedRoof(builder, len, r - l, top - 0.119, {
                hip: len * 0.391,
                lift: 1.371,
                tint: 0x74_66_55,
                flues: 1,
                guards: false,
            }),
        );
    }

    const wall = (x, z, wallWidth, a, n, entry = false, sign = false) => {
        builder.pose(x, 0, z, a, () => {
            const dx = wallWidth / n;
            buildPlinth(builder, wallWidth, 0, low, -0.98, maroon);

            for (let j = 0; j < n; j++) {
                const u = (j + 0.5 - n * 0.5) * dx;
                const hasDoor = entry && j % 5 === 2;

                const innerWall = {
                    x: u,
                    w: dx + 0.014,
                    h,
                    base: low,
                    rows: 2,
                    width: 1.387,
                    height: 1.576,
                    color,
                    tile: wallFinish.render,
                    kind: wallStyle.classical,
                    seed: building.seed + 0.036 * (x * 0.053 + z * 0.316 + j * 3.792),
                };

                if (hasDoor) {
                    buildElevation(builder, {...innerWall, width: 0, rows: 1});

                    buildElevation(builder, {
                        ...innerWall,
                        rows: 1,
                        base: h + low,
                        width: 1.188,
                        height: 1.461,
                    });

                    door(builder, u, builder.ground(u, front), j, doorOld);
                } else {
                    buildElevation(builder, innerWall);
                }
            }

            buildElevation(builder, {
                w: wallWidth,
                base: low + h * 2,
                h: 0.57,
                width: 0,
                tile: wallFinish.render,
                color,
            });

            for (const [y, height, d] of [
                [low + h - 0.09, 0.213, 0.129],
                [low + h + 0.078, 0.057, 0.127],
                [top - 0.086, 0.196, 0.219],
                [top - 0.264, 0.099, 0.098],
            ]) {
                box(matte, rim, 0, y, 0.041, wallWidth + 0.143, height, d);
            }

            if (wallWidth > 7.5) {
                buildRainPipe(builder, wallWidth * 0.5 - 0.426, top, 0.168);
            }

            if (sign) {
                addAddressPlate(
                    builder,
                    'улица Суворова',
                    building.number,
                    wallWidth * 0.5 - 1.783,
                    3.125,
                    0.154,
                );
            }
        });
    };

    wall(0, front, w, 0, sections * 5, true);

    if (l === r) {
        wall(0, rear, w, PI, sections * 5, false, building.id !== 3171);
    } else {
        const x0 = west ? r : -span,
            x1 = west ? span : l;

        wall((x0 + x1) * 0.5, rear, x1 - x0, PI, 6);
        wall((l + r) * 0.5, -9.736, r - l, PI, 3);
        wall(west ? r : l, (rear - 9.736) * 0.5, rear + 9.736, west ? -PI * 0.5 : PI * 0.5, 2);
    }

    for (const s of [-1, 1]) {
        const ext = s > 0 ? building.id === 3172 : west;
        const v = ext ? -9.736 : rear;

        wall(
            s * span,
            (front + v) * 0.5,
            front - v,
            -s * PI * 0.5,
            ext ? 3 : 2,
            false,
            ext || (building.id === 3171 && s === 1),
        );
    }
};

export const buildSuvorovaFiveStoreyHouse = (builder, building) => {
    const small = building.id === 3162 || building.id === 3164;
    const yellow = building.id === 3167;
    const sections = small ? 4 : 5;

    let color;

    if (small) {
        color = building.id === 3162 ? 0xcf_b6_95 : 0xda_c2_9f;
    } else if (yellow) {
        color = 0xef_d0_5b;
    } else {
        color = building.id === 2823 ? 0xf0_df_bb : 0xe6_c1_9a;
    }

    const base = small ? 0.798 : 0.758;

    buildLowRiseHouse(builder, building, {
        sections,
        panel: !small,
        color,
        brick: wallFinish.silicate,
        h: 2.812,
        base,
        backs: [1, 5],
        shutters: small
            ? [
                  [0, 0, 1, 0],
                  [0, 0, 0, 0],
                  [1, 0, 0, 2],
                  [0, 0, 1, 0],
              ]
            : undefined,
        fronts: yellow ? [0, 5] : [1, 4],
        liner: maroon,
        door: small ? doorRed : doorBrown,
        portal: door,
        roof: {
            hip: small ? 1.946 : 2.86,
            lift: small ? 0.487 : 0.729,
            guards: true,
            flues: sections * 2,
            tint: 0x79_72_68,
            flue: brick,
        },
    });

    if (!small) {
        return;
    }

    const {box, metal} = builder;
    const z = building.l * 0.5 + 0.193;
    box(metal, brass, 0, 3.147, z, building.w - 0.631, 0.093, 0.092);

    for (let i = 0; i < sections; i++) {
        const u = building.w * ((i + 0.5) / sections - 0.5);
        box(metal, brass, u + 0.962, 2.358, z, 0.082, 1.603, 0.087);
        box(metal, brass, u + 1.241, 1.614, z, 0.631, 0.09, 0.092);
        box(metal, 0x43_3d_38, u + 1.411, 1.625, z + 0.017, 0.149, 0.158, 0.121);
    }
};

export const buildSuvorova7APickupPoint = (builder, building) => {
    const {box, metal} = builder;

    const a = building.w * 0.5,
        d = building.l * 0.5;

    const blue = 0x11_42_8e;
    const grey = 0xaa_a7_9a;
    const white = 0xe2_e1_da;
    const steel = 0x3e_4a_5a;

    const sign = buildStoreStrips(builder, 'suvorova-parcels', [
        ['OZON', '11418c', 'fff9f9', '', 'italic 900 106px Arial'],
        ['wildberries', '135199', 'fa40ac', '', 'bold 98px Arial'],
        ['WB', 'c735af', 'fff5fb'],
        ['OZON', '124cbe', 'f3f6ff'],
    ]);

    buildArcadeShell(
        builder,
        [
            [-a, -d],
            [a, -d],
            [a, d],
            [-a, d],
        ],
        4.15,
        grey,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                z: 0.07,
                base: y - 0.384,
                h: 4.421,
                width: 0,
                tile: wallFinish.squares,
                color: 0xc9_c5_b6,
            });

            box(metal, 0xad_ad_a5, 0, y + 0.254, 0.087, w, 0.575, 0.151);

            if (i === 0) {
                buildShutter(builder, 3.641, 0.178, 1.167, y + 0.151, 2.22, 0x8c_8a_83);
            }

            if (i !== 2) {
                return;
            }

            for (const s of [-1, 1]) {
                const x = s * 3.841;
                box(metal, blue, x, 3.516, 0.349, 6.188, 1.606, 0.744, 0, -0.418);

                buildShopBay(builder, x, 0.167, 4.647, y + 0.491, 1.986, {
                    n: 4,
                    id: 5,
                    tint: 0x87_93_94,
                    frame: white,
                    sill: 0.032,
                    transom: 1.661,
                });

                box(metal, 0xb5_b7_b3, x, y + 0.971, 0.244, 4.613, 0.926, 0.096);
                box(metal, grey, x, y + 1.459, 0.348, 4.733, 0.077, 0.35);
                sign(s > 0 ? 1 : 0, x, 3.534, 0.989, s > 0 ? 4.591 : 2.678, s > 0 ? 0.572 : 0.644);
                box(metal, steel, x, 2.754, 0.883, 6.153, 0.117, 0.127);
                builder.level(192);

                for (let j = -10; j <= 10; j++) {
                    box(
                        metal,
                        0x0e_34_71,
                        x + j * 0.288,
                        3.53,
                        0.712,
                        0.032,
                        1.689,
                        0.071,
                        0,
                        -0.418,
                    );
                }

                for (let j = 1; j <= 4; j++) {
                    box(
                        metal,
                        0x16_47_8c,
                        x,
                        2.802 + j * 0.314,
                        1.112 - j * 0.139,
                        6.178,
                        0.067,
                        0.079,
                        0,
                        -0.427,
                    );
                }

                builder.level();
            }

            buildShopBay(builder, 0, 0.195, 1.763, y + 0.166, 2.352, {
                n: 2,
                id: 5,
                door: 0,
                leaves: 2,
                frame: white,
                sill: 0.027,
            });

            for (const s of [-1, 1]) {
                box(metal, white, s * 1.094, 1.414, 0.387, 0.197, 3.444, 0.731);
                sign(s > 0 ? 2 : 3, s * 1.331, y + 1.759, 0.563, 0.494, 0.339, 0.08);

                builder.rod(
                    metal,
                    steel,
                    [0, 4.471, 1.194],
                    [s * 1.739, 3.13, 1.194],
                    0.197,
                    0.242,
                );

                box(metal, blue, s * 0.846, 3.819, 0.57, 2.223, 0.122, 1.579, 0, 0, -s * 0.668);
            }

            box(metal, white, 0, 2.814, 0.629, 2.782, 0.67, 0.851);

            builder.skin(builder.matte, white, [
                [
                    [-1.631, 3.136, 1.133],
                    [1.631, 3.136, 1.133],
                ],
                [
                    [0, 4.393, 1.133],
                    [0, 4.393, 1.133],
                ],
            ]);

            box(builder.lamp, builder.light(0xff_ed_d8), 0, 2.557, 0.591, 0.84, 0.069, 0.118);
            box(builder.concrete, sill, 0, y + 0.011, 0.678, 2.314, 0.298, 1.535);
            box(builder.concrete, grey, 0, y + 0.005, 1.638, 2.342, 0.112, 0.482);
        },
        sill,
    );
};
