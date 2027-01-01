import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildConstructionFence,
    buildPalletStack,
} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildWheelLoader} from '../../../../city/infrastructure/wheel-loader.js';
import {paintAccessibleParkingSymbols} from '../../../../city/roads/restriction-signs.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildOverheadLightWire} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    bolshevoWarehouseDimensions,
    bolshevoWarehouseWall,
    bolshevoShopPosition,
    warehouseBoundary,
    warehouseBays,
    bolshevoPavingPallets,
    bolshevoConstructionPosts,
    bolshevoLoaderPosition,
} from './warehouse-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xd6_d9_d4;
const steel = 0xb1_b5_b2;
const slate = 0x5c_63_63;
const shadow = 0x43_4a_4b;
const tin = 0x7d_84_85;

const face = (builder, x, z, a, w, h) => {
    const {box, metal, matte, level, pose} = builder;

    pose(x, 0, z, a, () => {
        box(matte, chalk, 0, (h - 0.474) * 0.5, -0.102, w, h + 0.474, 0.196);
        box(metal, steel, 0, 0.162, 0.003, w, 0.54, 0.138);
        box(metal, steel, 0, h - 0.049, 0, w + 0.037, 0.112, 0.166);
        level(199);
        const n = Math.ceil(w / 5.218);

        for (let i = 0; i < n; i++) {
            const u = (i / n - 0.5) * w;
            box(metal, 0xbe_c5_c5, u, h * 0.5, 0.014, 0.067, h, 0.042);
        }

        for (let i = 1; i < 5; i++) {
            box(metal, 0xc0_c5_bf, 0, (h * i) / 5, 0.013, w, 0.021, 0.015);
        }

        level();
    });
};

const buildWarehouseWindow = (builder, x, w = 1.992, h = 1.157) => {
    const {box, metal, matte} = builder;
    box(metal, 0xe6_e4_dc, x, 3.535, 0.055, w + 0.161, h + 0.142, 0.112);
    box(matte, 0x33_3e_42, x, 3.535, 0.114, w, h, 0.027);

    if (w > 1.441) {
        box(metal, steel, x, 3.535, 0.154, 0.043, h, 0.045);
    }

    box(metal, steel, x, 3.535 - h * 0.5 - 0.035, 0.115, w + 0.183, 0.062, 0.157);
};

const buildCornerGlass = (builder, x, z, a, w, n, door = false) => {
    const {pose, box, metal} = builder;

    pose(x, 0, z, a, () => {
        buildGlassRibbon(
            builder,
            [
                [-w * 0.5, 0],
                [w * 0.5, 0],
            ],
            0.191,
            3.944,
            {n, rows: 1, silver: true, split: false, unit: n, tint: 0x90_99_9b},
        );

        for (let i = 0; i <= n; i++) {
            box(metal, tin, (i / n - 0.5) * w, 2.073, 0.04, 0.063, 3.756, 0.086);
        }

        for (const y of [0.222, 2.595, 3.902]) {
            box(metal, tin, 0, y, 0.045, w, 0.067, 0.084);
        }

        if (door) {
            for (const side of sides) {
                const u = -w * 0.5 + ((1.5 + side * 0.5) * w) / n;
                box(metal, slate, u, 1.36, 0.063, 0.078, 2.381, 0.066);
                box(metal, chalk, u - side * 0.136, 1.284, 0.132, 0.044, 0.535, 0.057);
            }

            box(metal, slate, -w * 0.5 + (1.5 * w) / n, 1.365, 0.068, 0.071, 2.412, 0.067);
        }
    });
};

const frameShop = builder => {
    const {box, matte, metal, pose, concrete, level} = builder;
    const {r, d, h, soffit} = bolshevoWarehouseDimensions;
    face(builder, 0, -d, PI, r * 2, h);
    face(builder, r, -d * 0.5, -PI * 0.5, d, h);
    face(builder, -r, -(d + 10.117) * 0.5, PI * 0.5, d - 10.117, h);
    face(builder, (r + 7.312) * 0.5, 0, 0, r - 7.312, h);
    box(matte, 0x9c_a5_a7, 0, h - 0.056, -d * 0.5, r * 2, 0.104, d);

    // сквозной угловой навес с одной колонной у стыка двух витражей
    box(metal, chalk, -3.958, (h + soffit) * 0.5, -4.791, 22.857, h - soffit, 10.842);
    box(metal, steel, -3.966, h + 0.016, -4.792, 22.912, 0.069, 10.878);
    box(concrete, 0xa9_a5_99, -4.106, -0.011, -3.104, 22.524, 0.438, 12.738);
    box(metal, steel, -11.896, 2.278, -2.337, 0.383, 4.418, 0.387);
    box(metal, chalk, -11.896, 2.322, -2.301, 0.402, 4.259, 0.373);
    box(matte, chalk, -13.521, 2.152, -10.115, 3.264, 4.612, 0.159);
    box(matte, chalk, 7.308, 2.137, -1.136, 0.186, 4.61, 2.428);
    box(matte, chalk, 4.123, 2.113, -2.38, 6.391, 4.773, 0.177);
    box(metal, steel, -4.103, 4.198, -2.377, 15.77, 0.525, 0.117);
    box(metal, steel, -11.906, 4.198, -6.199, 0.181, 0.52, 7.786);
    buildCornerGlass(builder, -5.475, -2.34, 0, 12.865, 12);
    buildCornerGlass(builder, -11.901, -6.226, PI * 0.5, 7.777, 7, true);

    for (const x of [10.421, 12.256]) {
        buildWarehouseWindow(builder, x, 1.375, 1.393);
    }

    pose(r, 0, 0, -PI * 0.5, () => {
        for (const x of [3.789, 8.514, 16.432]) {
            buildShutter(builder, x, 0.079, 1.146, 0.092, 2.615, slate);
        }

        buildWarehouseWindow(builder, 5.733, 1.182, 1.327);

        for (let i = 0; i < 7; i++) {
            buildWarehouseWindow(builder, 21.5 + i * 4.716, 2.663, 1.257);
        }

        box(concrete, 0x96_98_94, 10.72, -0.061, 0.506, 6.937, 0.457, 1.071);
    });

    pose(-r, 0, -d + 6.595, PI * 0.5, () => {
        buildShutter(builder, 0, 0.057, 1.286, 0.132, 2.558, slate);
        box(concrete, 0x91_8a_7f, 0, -0.013, 0.88, 2.766, 0.393, 1.796);
    });

    level(179);

    for (let i = 0; i < 17; i++) {
        box(metal, steel, -14.761 + i * 1.325, soffit - 0.012, -0.823, 0.032, 0.069, 2.832);
    }

    for (const x of [-10.012, -6.676, -3.324, 0.11]) {
        box(metal, 0x97_9e_99, x, soffit - 0.091, -0.861, 1.292, 0.068, 0.266);
        box(matte, 0xe5_e5_dd, x, soffit - 0.135, -0.862, 1.206, 0.026, 0.186);
    }

    level();
};

const buildParkingRows = builder => {
    const {pose, level, ground, matte, box} = builder;
    const accessible = [];
    level(184);

    for (const [x, z, a, n, step] of warehouseBays) {
        const row = createSiteFrame(x, z, a);

        for (let i = 0; i <= n; i++) {
            const [u, v] = row.at((i - n * 0.5) * step, 0);

            pose(u, ground(u, v) + 0.013, v, a, () => {
                box(matte, 0xe1_dc_ce, 0, 0, 0, 0.079, 0.021, 5.145);

                if (i < n) {
                    box(matte, 0xe1_dc_ce, step * 0.5, 0, -2.54, step, 0.019, 0.084);

                    for (const k of [0.23, 0.697]) {
                        box(matte, 0x59_91_b1, step * k, 0.001, 2.54, 0.781, 0.019, 0.119);
                    }
                }
            });

            if (step > 3 && i < n) {
                accessible.push([...row.at((i + 0.5 - n * 0.5) * step, 0), a]);
            }
        }
    }

    level();
    paintAccessibleParkingSymbols(builder, accessible);
};

const buildSidePanels = builder => {
    const {level, concrete, box, pose, ground, skin} = builder;
    const [from, join, end] = warehouseBoundary;
    const length = Math.hypot(from[0] - join[0], from[1] - join[1]);

    const n = Math.round(length / 3.99),
        step = length / n;

    const a = Math.atan2(join[1] - from[1], join[0] - from[0]);
    const row = createSiteFrame(...from, a);

    for (let i = 0; i < n; i++) {
        const [u, v] = row.at(step * (i + 0.5), 0);
        const tint = i < 6 ? 0x99_96_88 : 0xac_78_62;

        pose(u, ground(u, v), v, a, () => {
            box(concrete, tint, 0, 0.937, 0, step - 0.016, 2.231, 0.158);
            box(concrete, 0x8c_88_7e, 0, 1.999, 0, step, 0.134, 0.251);
            box(concrete, 0x81_7e_70, step * 0.5, 0.974, 0, 0.127, 2.14, 0.233);
            level(97);

            for (let j = 0; j < 7; j++) {
                const x = step * ((j + 0.5) / 7 - 0.5);

                for (const h of [0.499, 1.041, 1.585]) {
                    const strip = (y, r, z) => [
                        [x - r, h + y, z],
                        [x + r, h + y, z],
                    ];

                    skin(concrete, tint, [
                        strip(-0.255, 0.246, -0.076),
                        strip(-0.102, 0.089, -0.171),
                        strip(0.102, 0.089, -0.171),
                        strip(0.255, 0.246, -0.076),
                    ]);
                }
            }

            level();
        });
    }

    buildConstructionFence(builder, [join, end], {tint: 0x70_43_37, high: 2.075});
};

const yardLight = (builder, i) => {
    const {box, metal, rod, drum, pose, lamp, light} = builder;

    const [x, z, a] = bolshevoConstructionPosts[i],
        h = i === 0 ? 7.238 : 8.853;

    const tint = i === 0 ? 0x65_5b_51 : tin;

    pose(x, builder.ground(x, z), z, a, () => {
        drum(metal, tint, 0, h * 0.466, 0, 0.164, h * 1.082, 0.081, 9);
        drum(metal, slate, 0, 0.442, 0, 0.212, 0.993, 0.193, 9);

        for (const s of sides) {
            const end = [s * 1.382, h + 0.866, 0];
            rod(metal, tint, [0, h - 0.337, 0], end, 0.07, 0.07, 6);
            box(metal, shadow, s * 1.638, h + 0.921, 0, 0.784, 0.1, 0.354, 0, 0, s * 0.188);

            box(
                lamp,
                light(0xe4_f0_fe),
                s * 1.638,
                h + 0.871,
                0,
                0.712,
                0.058,
                0.318,
                0,
                0,
                s * 0.188,
            );
        }

        box(metal, 0x4c_49_45, 0, h - 0.371, 0, 0.331, 0.257, 0.293);
    });
};

export const buildBolshevoWarehouseSite = builder => {
    const [dx, dz] = builder.f.local(...bolshevoShopPosition);
    const turn = bolshevoShopPosition[2] - builder.f.a;
    builder.pose(dx, builder.ground(dx, dz), dz, turn, () => frameShop(builder));
    buildSidePanels(builder);
    buildParkingRows(builder);
    buildConstructionFence(builder, bolshevoWarehouseWall, {tint: 0xbe_c4_c1, high: 2.114});

    for (const [x, z, a, n] of bolshevoPavingPallets) {
        buildPalletStack(builder, x, z, a, n);
    }

    buildWheelLoader(builder, ...bolshevoLoaderPosition, 0xb0_8a_4a);

    for (let i = 0; i < bolshevoConstructionPosts.length; i++) {
        yardLight(builder, i);
    }

    const anchors = bolshevoConstructionPosts
        .slice(0, 2)
        .map(([x, z], i) => [x, builder.ground(x, z) + (i ? 7.416 : 6.455), z]);

    buildOverheadLightWire(builder, anchors[0], anchors[1], 1, 1.219);
    const {box, metal, level} = builder;

    for (const z of [-16.732, -18.485, -20.215]) {
        box(metal, 0x72_64_54, -17.876, 0.381, z, 2.284, 0.776, 1.461);

        for (let i = 0; i < 5; i++) {
            box(metal, steel, -18.994, 0.715 + i * 0.083, z, 5.515, 0.078, 1.417);
        }
    }

    level(171);

    for (let i = 0; i < 8; i++) {
        box(metal, 0x74_6e_64, -10.82 + i * 0.441, 0.113, 4.134, 0.41, 0.268, 0.127);
    }

    level();
};
