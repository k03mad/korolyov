import {
    buildPlinth,
    addAddressPlate,
    buildTowerRoof,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildTowerCurtainWall,
    buildStreetPoles,
} from '../../../../city/architecture/tower-cladding.js';

const {PI} = Math,
    sides = [-1, 1];

const honey = 0xda_bc_82;
const clay = 0xbc_77_51;
const coffee = 0x87_57_41;
const ivory = 0xed_ec_e3;
const steel = 0xa9_ad_a9;
const ebony = 0x40_3d_39;
const h = 2.997;
const start = 0.812;
const first = start + h;
const top = start + 17 * h;

// the projecting curved bays start one storey above the entrance court
const bay = (builder, x, z, seed) => {
    const front = Array.from({length: 9}, (_, i) => [
        x + 1.092 * (i - 4),
        z + 1.837 - 0.055 * (i - 4) ** 2,
    ]);

    const curve = [[x - 4.368, z], ...front, [x + 4.368, z]];
    const outline = curve.toReversed();
    buildGlassRoof(builder, outline, first, 0.274, ivory, honey);
    buildGlassRoof(builder, outline, top, 0.289, ivory, steel);

    builder.skin(
        builder.matte,
        0xb5_af_9c,
        [curve.map(([u]) => [u, first - 0.211, z]), curve.map(([u, v]) => [u, first - 0.211, v])],
        true,
    );

    buildGlassRibbon(builder, curve, first, top, {
        n: 14,
        rows: 16,
        unit: 4,
        home: true,
        tint: 0xeb_eb_e8,
        recess: 0.614,
        seed,
    });

    for (let i = 1; i < curve.length; i++) {
        const [xa, za] = curve[i - 1],
            [xb, zb] = curve[i];

        const len = Math.hypot(xb - xa, zb - za);

        builder.pose((xa + xb) * 0.5, 0, (za + zb) * 0.5, Math.atan2(zb - za, xb - xa), () => {
            for (let j = 0; j <= 16; j++) {
                const y = first + h * j;
                const base = j ? y - 0.621 : y;

                buildElevation(builder, {
                    w: len + 0.028,
                    base,
                    z: 0.035,
                    width: 0,
                    h: j && j !== 16 ? 1.224 : 0.618,
                    color: honey,
                    tile: wallFinish.silicate,
                    course: i * 1.092,
                    seed,
                });

                builder.box(
                    builder.metal,
                    ivory,
                    0,
                    base + 0.029,
                    0.058,
                    len + 0.056,
                    0.086,
                    0.091,
                );
            }
        });
    }
};

const centre = builder => {
    const {box, metal, matte} = builder;

    for (let i = 1; i <= 17; i++) {
        const y = start + i * h;
        box(matte, ivory, 0, y - 0.103, 0.983, 7.311, 0.199, 2.025);

        if (i === 17) {
            break;
        }

        box(builder.brick, honey, 0, y + 0.275, 1.882, 7.289, 0.557, 0.184);

        for (const s of sides) {
            box(builder.brick, honey, s * 3.554, y + 0.275, 0.937, 0.153, 0.553, 1.914);
        }

        builder.level(499);

        for (const d of [0.61, 0.851, 1.123]) {
            box(metal, steel, 0, y + d, 1.947, 7.214, 0.052, 0.054);

            for (const s of sides) {
                box(metal, steel, s * 3.551, y + d, 0.95, 0.055, 0.05, 1.978);
            }
        }

        for (let k = -3; k <= 3; k++) {
            box(metal, steel, 1.18 * k, y + 0.847, 1.948, 0.046, 0.591, 0.049);
        }

        builder.level();
    }

    const b = 0.646;
    box(builder.granite, 0xb0_a5_95, 0, b * 0.5 - 0.246, 1.178, 6.819, b + 0.496, 2.468);

    for (const s of sides) {
        const u = s * 1.731;

        buildShopBay(builder, u, 0.061, 1.541, b, 2.257, {
            n: 2,
            id: 24,
            door: 0,
            frame: ivory,
            doorFrame: ivory,
            sill: 0,
            transom: 2.271,
        });

        box(builder.lamp, builder.light(0xff_e6_bc), u, 3.126, 0.238, 0.461, 0.154, 0.147);

        for (let i = 0; i < 4; i++) {
            box(
                builder.granite,
                0x92_88_79,
                u,
                b - 0.103 - i * 0.18,
                2.603 + i * 0.354,
                2.877 + i * 0.042,
                0.194,
                0.37,
            );
        }

        for (const k of [-1, 1]) {
            const x = u + 1.388 * k;

            builder.line(
                metal,
                ivory,
                [
                    [x, 0.019, 3.797],
                    [x, 0.908, 3.797],
                    [x, 1.587, 2.293],
                    [x, 1.586, 1.869],
                    [x, b, 1.869],
                ],
                0.058,
                0.061,
                6,
            );
        }
    }

    box(matte, 0xe5_d3_ad, 0, 1.968, 1.159, 0.318, 3.482, 2.363);
    addAddressPlate(builder, 'улица Дзержинского', '30А', -4.725, 2.981, 0.198);
    ramp(builder, -3.308, 1.132, b, 9.039, -1, ivory);

    for (const s of sides) {
        box(metal, steel, s * 15.717, 0.703, 0.577, 3.691, 0.117, 1.501, 0, 0.427);
        box(matte, ebony, s * 15.717, 0.366, 0.458, 3.476, 0.817, 0.988);
    }
};

export const buildDzerzhinskogo30a = (builder, building) => {
    const {box, pose, metal, matte} = builder;

    const {w} = building,
        d = building.l;

    const brick = {tile: wallFinish.silicate, kind: wallStyle.flat, h, height: 1.524, color: honey};

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, PI * 0.5 * i, () => {
            const W = i % 2 ? d : w;
            const D = i % 2 ? w : d;

            pose(0, 0, D * 0.5, 0, () => {
                buildPlinth(builder, W, 0, start, -0.962, coffee);
                box(matte, honey, 0, (top + start) * 0.5, -0.227, W - 0.061, top - start, 0.231);
                box(metal, ivory, 0, top + 0.136, -0.05, W + 0.161, 0.382, 0.394);

                if (!i) {
                    for (const s of sides) {
                        const at = (l, r, width, n, tint = clay) => {
                            buildElevation(builder, {
                                ...brick,
                                x: s * (l + r) * 0.5,
                                w: r - l,
                                n,
                                width,
                                base: start,
                                rows: 17,
                                color: tint,
                                seed: 0.143 * l + s * 0.712,
                            });
                        };

                        at(3.622, 7.791, 1.94, 1);
                        at(7.791, 16.527, 1.388, 2, honey);
                        at(16.527, W * 0.5, 1.534, 1, honey);
                        bay(builder, s * 12.159, 0.033, 0.246 + s * 0.263);

                        for (const j of [4, 7, 9, 13, 16]) {
                            buildCondenser(
                                builder,
                                s * 19.906,
                                start + h * j + 0.294,
                                0.069,
                                s,
                                0.843,
                            );
                        }

                        for (let j = 1; j <= 16; j++) {
                            box(matte, ivory, s * 5.73, start + h * j, 0.024, 4.228, 0.159, 0.074);
                            box(matte, ivory, s * 18.813, start + h * j, 0.024, 4.75, 0.129, 0.074);
                        }
                    }

                    buildElevation(builder, {
                        ...brick,
                        w: 7.244,
                        n: 2,
                        width: 1.461,
                        base: first,
                        rows: 16,
                        seed: 0.789,
                    });

                    buildElevation(builder, {
                        ...brick,
                        w: 7.244,
                        width: 0,
                        base: start,
                        color: clay,
                    });

                    centre(builder);
                } else if (i === 2) {
                    buildElevation(builder, {
                        ...brick,
                        w: W,
                        n: 13,
                        width: 1.605,
                        base: start,
                        rows: 17,
                        seed: 0.278,
                        color: clay,
                    });

                    for (const x of [-14.632, 0, 14.632]) {
                        buildTowerCurtainWall(
                            builder,
                            x,
                            1.025,
                            x === 0 ? 4.887 : 6.115,
                            1.022,
                            first,
                            h,
                            16,
                            {
                                cut: 0.697,
                                n: x === 0 ? 6 : 8,
                                rail: ivory,
                                tones: [[16, honey]],
                                seed: 0.734 + x * 0.221,
                            },
                        );
                    }
                } else {
                    buildElevation(builder, {
                        ...brick,
                        w: W,
                        n: 4,
                        width: 1.812,
                        base: start,
                        rows: 4,
                        color: clay,
                        seed: i * 0.451,
                    });

                    buildElevation(builder, {
                        ...brick,
                        w: W,
                        n: 4,
                        width: 1.776,
                        base: start + 4 * h,
                        rows: 13,
                        seed: i * 0.153,
                    });

                    for (let j = 1; j <= 16; j++) {
                        box(matte, ivory, 0, start + h * j, 0.022, W, 0.174, 0.071);
                    }

                    for (let j = i; j < 17; j += 4) {
                        buildCondenser(builder, 2.831, start + h * j + 0.431, 0.053, 1, 0.833);
                    }
                }
            });
        });
    }

    buildTowerRoof(builder, w, d, top + 0.191, building.seed);

    buildStreetPoles(
        builder,
        [-17.492, -15.483, -13.471, 4.291, 6.56, 8.52].map(x => [x, 13.858]),
        0.688,
    );
};

export const buildKostinoSwitchgearBuilding = (builder, building) => {
    const {box, pose, matte, metal} = builder;

    const {w} = building,
        d = building.l;

    box(builder.brick, honey, 0, 1.394, 0, w, 3.648, d);
    box(metal, 0x68_65_66, 0, 3.227, 0, w + 0.163, 0.186, d + 0.164);
    box(matte, steel, 0, 3.328, 0, w - 0.242, 0.11, d - 0.249);

    for (const s of sides) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            const depth = d * 0.5;

            for (let i = -1; i <= 1; i++) {
                const x = i * w * 0.301;
                box(metal, 0x4c_49_46, x, 1.359, depth + 0.025, 2.767, 2.858, 0.154);
                box(metal, 0x77_73_6a, x, 1.376, depth + 0.111, 0.035, 2.831, 0.038);

                for (let j = 0; j < 7; j++) {
                    box(metal, 0x39_3c_3e, x, 2.201 + j * 0.073, depth + 0.101, 2.359, 0.041, 0.09);
                }

                builder.panel(
                    builder.letters('⚡'),
                    0xff_df_62,
                    x - 0.541,
                    1.785,
                    depth + 0.118,
                    0.427,
                    0.527,
                );
            }
        });
    }
};
