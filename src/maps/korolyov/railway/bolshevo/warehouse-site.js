import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildConstructionFence,
    buildPalletStack,
} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {buildWheelLoader} from '../../../../city/infrastructure/wheel-loader.js';
import {buildOverheadLightWire} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {
    bolshevoWarehouseDimensions,
    bolshevoWarehouseWall,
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

const frameShop = builder => {
    const {box, matte, metal, pose, concrete, letters, panel, level} = builder;
    const {r, d, h, soffit} = bolshevoWarehouseDimensions;
    const roof = 0x9c_a5_a7;
    face(builder, 0, -d, PI, r * 2, h);
    face(builder, r, -d * 0.5, -PI * 0.5, d, h);
    face(builder, -r, -(d + 10.233) * 0.5, PI * 0.5, d - 10.233, h);
    face(builder, (r + 1.539) * 0.5, 0, 0, r - 1.539, h);
    box(matte, roof, 0, h - 0.056, -d * 0.5, r * 2, 0.104, d);
    // folded canopy and the recessed two-sided glazing behind the solitary corner pier
    box(metal, chalk, -4.238, h - 0.547, -4.76, 11.878, 1.31, 11.256);
    box(metal, roof, -4.238, h + 0.11, -4.76, 11.916, 0.065, 11.301);
    box(metal, steel, -4.217, soffit, -4.632, 11.706, 0.127, 10.867);
    box(concrete, 0xa9_a5_99, -4.311, 0.018, -5.71, 11.572, 0.819, 14.55);
    box(matte, chalk, -9.767, 2.369, 0.451, 0.451, 4.323, 0.417);
    box(metal, steel, -9.767, 0.551, 0.451, 0.536, 0.269, 0.578);

    const dark = 0x3e_47_48,
        silver = 0x92_96_90;

    pose(-6.526, 0, -6.112, PI * 0.5, () => {
        buildShopBay(builder, 0, 0.023, 7.919, 0.428, soffit - 0.41, {
            id: 5,
            n: 7,
            frame: slate,
            depth: 2.989,
            tint: 0x4b_51_55,
            door: 1,
            leaves: 2,
            sill: 0.023,
        });

        for (const z of [-4.713, 4.724]) {
            box(metal, chalk, z, 2.249, 0.055, 1.48, 4.493, 0.19);
        }

        for (const x of [-2.195, 0.044, 2.306]) {
            box(metal, dark, x, 2.292, 0.176, 0.136, 3.669, 0.114);
        }
    });

    buildShopBay(builder, -2.564, -2.135, 8.031, 0.422, soffit - 0.407, {
        id: 5,
        n: 8,
        frame: slate,
        tint: 0x51_5e_60,
        sill: 0.043,
        transom: 2.267,
    });

    for (const s of sides) {
        box(metal, 0xa2_a8_a6, -2.523 + s * 4.011, 2.321, -2.079, 0.226, 3.841, 0.241);
    }

    box(matte, chalk, 1.507, 2.136, -0.824, 0.298, 4.569, 2.492);
    box(matte, chalk, -8.139, 2.136, -10.193, 3.457, 4.562, 0.233);
    box(metal, steel, -2.394, 4.109, -2.11, 8.426, 0.334, 0.27);

    pose(-r, 0, -d + 3.031, PI * 0.5, () => {
        box(metal, slate, 0, 1.226, 0.016, 1.32, 2.478, 0.174);
        box(metal, shadow, 0, 1.212, 0.123, 1.144, 2.324, 0.092);
        box(metal, silver, 0.425, 1.074, 0.167, 0.218, 0.048, 0.077);
        box(metal, 0x9d_a6_a5, 2.241, 0.823, 0.288, 0.625, 1.71, 0.542);
        box(concrete, 0x91_8a_7f, 0.297, 0.023, 0.953, 2.7, 0.331, 2.114);
    });

    const badge = builder.graphic('shopwork-fence', 420, 286, (ctx, w, canvasHeight) => {
        ctx.fillStyle = '#f9f8ef';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.fillStyle = '#72af4b';
        ctx.fillRect(0, 0, w, 64);
        ctx.fillStyle = '#fff';
        ctx.font = '900 33px Arial';
        ctx.fillText('СТРОИТЕЛЬСТВО', 28, 43, w - 56);
        ctx.fillStyle = '#a1191c';
        ctx.font = '900 89px Arial';
        ctx.fillText('ДА!', 17, 157);
        ctx.fillStyle = '#273842';
        ctx.font = 'bold 30px Arial';
        ctx.fillText('БОЛШЕВО', 208, 116, 188);
        ctx.fillText('МАГАЗИН', 208, 151, 188);

        for (let k = 0; k < 6; k++) {
            ctx.fillRect(22, 183 + k * 16, 348 + (k % 4) * 13, 3);
        }
    });

    panel(badge, 0xff_fc_f6, 7.449, 3.572, 0.101, 3.745, 2.556);

    for (const x of [6.628, 8.017]) {
        box(metal, shadow, x, 1.341, 0.091, 0.269, 2.313, 0.192);
    }

    box(metal, slate, 4.219, 1.462, 0.083, 1.531, 2.885, 0.151);
    box(metal, shadow, 4.219, 1.432, 0.193, 1.419, 2.739, 0.066);
    panel(letters('СЛУЖЕБНЫЙ ВХОД'), 0xe7_e7_d5, 4.219, 1.847, 0.242, 1.176, 0.156);
    level(216);

    for (const x of [-7.812, -4.654, -1.333]) {
        box(metal, 0x97_9e_99, x, soffit - 0.076, -0.073, 1.292, 0.068, 0.266);
        box(matte, 0xe5_e5_dd, x, soffit - 0.115, -0.074, 1.206, 0.026, 0.186);
    }

    for (const z of [-5.752, -8.16]) {
        box(metal, silver, -8.809, soffit - 0.119, z, 0.237, 0.066, 1.524);
    }

    level();

    for (let i = 0; i < 5; i++) {
        box(
            concrete,
            0xb2_b1_a7,
            -4.817,
            0.261 - 0.068 * i,
            1.546 + i * 0.379,
            10.391,
            0.304,
            0.398,
        );
    }

    for (const s of sides) {
        box(concrete, silver, -4.807 + s * 5.157, 0.183, 2.245, 0.114, 0.378, 2.264, 0, 0.183);
    }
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
    frameShop(builder);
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
        box(metal, 0x72_64_54, -12.177, 0.381, z, 2.284, 0.776, 1.461);

        for (let i = 0; i < 5; i++) {
            box(metal, steel, -13.568, 0.715 + i * 0.083, z, 5.515, 0.078, 1.417);
        }
    }

    level(171);

    for (let i = 0; i < 8; i++) {
        box(metal, 0x74_6e_64, -10.82 + i * 0.441, 0.113, 4.134, 0.41, 0.268, 0.127);
    }

    level();
};
