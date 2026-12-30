import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {bolshevoFarmRow, bolshevoOrchardPosts} from './north-market-plan.js';

const brass = 0xe6_a4_29;
const bronze = 0x6a_46_2d;
const walnut = 0x4c_30_21;
const tile = 0xc2_bd_b2;
const iron = 0x63_5e_58;
const tin = 0xa7_ac_aa;
const glass = 0x7f_92_8d;

const gilt = builder => {
    const {panel, graphic, light} = builder;
    const glow = brass;

    const word = graphic(
        'cheese-factory',
        988,
        105,
        (ctx, width, h) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fffbea';
            ctx.font = '900 105px Georgia, serif';

            [...'СЫРОВАРНЯ'].forEach((ch, i) =>
                ctx.fillText(ch, ((i + 0.5) * width) / 9, h * 0.532, 99),
            );
        },
        true,
    );

    const script = graphic(
        'cheese-and-beer',
        732,
        183,
        ctx => {
            ctx.fillStyle = '#fffbe7';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'italic 900 194px Georgia,serif';
            ctx.fillText('С', 91, 93);
            ctx.fillText('B', 446, 103);
            ctx.font = 'italic 900 101px Georgia,serif';
            ctx.fillText('ыр', 199, 114, 126);
            ctx.fillText('eer', 582, 116, 149);
            ctx.font = 'italic bold 75px Georgia,serif';
            ctx.fillText('&', 310, 109);
            ctx.strokeStyle = '#fffbea';
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(359, 54);
            ctx.bezierCurveTo(450, 4, 363, 165, 455, 161);
            ctx.moveTo(615, 137);
            ctx.bezierCurveTo(719, 144, 699, 87, 661, 113);
            ctx.stroke();
        },
        true,
    );

    for (const [mat, x, y, z, width, height] of [
        [word, -4.786, 5.203, 0.629, 9.443, 0.946],
        [script, 4.274, 2.079, 0.242, 5.369, 1.311],
    ]) {
        panel(mat, walnut, x + 0.017, y - 0.036, z, width, height);
        panel(mat, light(glow, 1.234), x, y, z + 0.082, width, height);
    }
};

const display = builder => {
    const {box, metal, matte, lamp, light, drum, panel, level} = builder;
    const x = -6.472;
    const caseGlass = getPavilionGlass(builder.w);
    box(matte, 0x49_37_29, x, 2.051, -1.685, 4.456, 2.213, 0.131);

    for (const d of [-1, 1]) {
        box(matte, walnut, x + d * 2.186, 2.061, -0.798, 0.175, 2.265, 1.625);
        box(matte, 0x9a_78_50, x, 2.062 + d * 1.12, -0.773, 4.54, 0.192, 1.623);
    }

    panel(caseGlass, glass, x, 2.057, 0.042, 4.438, 2.148);

    for (let i = -2; i <= 2; i++) {
        box(metal, iron, x + i * 1.121, 2.058, 0.056, 0.075, 2.238, 0.135);
    }

    for (const d of [-1, 1]) {
        box(metal, iron, x, 2.058 + d * 1.065, 0.047, 4.534, 0.076, 0.133);
    }

    box(metal, iron, x, 2.527, 0.044, 4.498, 0.061, 0.116);
    box(metal, tin, x, 0.948, 0.121, 4.638, 0.064, 0.216);

    for (let k = 0; k < 3; k++) {
        const y = 1.032 + k * 0.517;
        box(matte, 0x6a_46_31, x, y, -0.719, 4.331, 0.069, 0.831);
        box(lamp, light(0xff_e6_ae, 0.602), x, y + 0.41, -0.321, 4.267, 0.034, 0.068);
    }

    level(78);

    for (let k = 0; k < 19; k++) {
        const u = x + ((k % 7) - 3) * 0.577,
            y = 1.068 + Math.floor(k / 7) * 0.517;

        const radius = 0.192 + 0.047 * Math.sin(k * 2);

        for (let j = 0; j < 1 + (k % 2); j++) {
            drum(
                matte,
                [0xd6_ac_53, 0xec_cf_8d, 0xc1_7b_3a, 0xe6_c9_83][(k + j) % 4],
                u,
                y + 0.087 + 0.176 * j,
                -0.657,
                radius,
                0.16,
                radius * 0.98,
                12,
            );

            drum(
                matte,
                0xf5_df_aa,
                u,
                y + 0.173 + 0.176 * j,
                -0.657,
                radius * 0.652,
                0.008,
                radius * 0.652,
                9,
            );
        }

        box(matte, 0xec_e7_db, u + 0.119, y + 0.056, -0.298, 0.139, 0.11, 0.015, 0, -0.196);
    }

    level();
};

export const buildBolshevoDairy = builder => {
    const {box, metal, matte, level, concrete, rod, light, lamp} = builder;
    const roof = tin;
    box(matte, tile, -4.424, 1.924, -11.578, 11.553, 5.24, 19.767);

    for (const [x, w] of [
        [-9.468, 1.478],
        [-1.484, 5.683],
    ]) {
        box(matte, tile, x, 2.051, -0.841, w, 5.026, 1.681);
    }

    for (const [y, h] of [
        [0.285, 1.406],
        [3.869, 1.562],
    ]) {
        box(matte, tile, -6.477, y, -0.798, 4.576, h, 1.601);
    }

    box(metal, roof, -4.424, 4.559, -10.711, 11.854, 0.168, 21.834);
    box(matte, bronze, -4.724, 5.184, -1.289, 11.693, 1.266, 3.681);
    box(metal, 0x74_50_3a, -4.724, 4.536, 0.548, 11.956, 0.081, 0.167);
    box(metal, roof, -4.724, 5.853, -1.31, 11.861, 0.113, 3.845);
    box(matte, tin, 5.778, 1.541, -3.123, 8.851, 4.182, 6.239);
    box(metal, roof, 5.773, 3.682, -2.885, 9.11, 0.107, 6.942);
    box(matte, walnut, 4.316, 1.587, -0.004, 6.548, 4.042, 0.144);
    box(concrete, 0xa6_9f_8e, -4.436, 0.128, 0.021, 11.526, 0.296, 0.132);
    level(182);

    for (let i = 0; i < 15; i++) {
        const x = -10.184 + i * 0.819;

        for (const [y, h] of x < -4.273 && x > -8.671
            ? [
                  [0.54, 0.877],
                  [3.861, 1.434],
              ]
            : [[2.302, 4.451]]) {
            box(metal, 0x84_7b_71, x, y, 0.007, 0.023, h, 0.018);
        }
    }

    for (const h of [0.953, 3.148, 3.893]) {
        box(metal, 0x97_8e_7e, -4.425, h, 0.016, 11.552, 0.023, 0.023);
    }

    for (let i = 0; i < 12; i++) {
        box(metal, 0x4b_37_2c, i * 0.958 - 9.969, 5.158, 0.557, 0.019, 1.226, 0.027);
    }

    for (let i = 0; i < 53; i++) {
        box(
            metal,
            i < 37 ? [0x61_3d_2a, 0x70_44_2a, 0x62_39_26, 0x52_35_22][i % 4] : tin,
            1.151 + 0.174 * i,
            1.78,
            0.094,
            i < 37 ? 0.145 : 0.054,
            3.619,
            0.073,
        );
    }

    level();
    display(builder);

    buildShopBay(builder, -1.408, 0.024, 1.833, 0.416, 2.61, {
        frame: walnut,
        id: 1,
        n: 2,
        door: 0,
        transom: 2.156,
        leaves: 2,
    });

    box(metal, tin, -1.819, 3.131, 1.072, 4.165, 0.187, 2.441);
    box(metal, 0xb6_b5_b1, -1.822, 3.626, 2.311, 4.194, 1.124, 0.137);

    for (const x of [-3.853, 0.197]) {
        box(metal, tin, x, 3.611, 1.125, 0.127, 1.112, 2.369);
        box(metal, iron, x, 1.547, 2.226, 0.087, 3.126, 0.091);
    }

    box(lamp, light(0xff_f4_d0, 1.528), -0.044, 3.008, 1.994, 0.439, 0.104, 0.211);

    for (let i = 0; i < 3; i++) {
        const d = 2.353 - 0.332 * i;
        box(concrete, 0x8c_82_72, -1.786, 0.031 + i * 0.176, d * 0.5, 4.096, 0.233, d);
        box(metal, 0x52_47_39, -1.786, 0.141 + i * 0.176, d, 4.112, 0.042, 0.054);
    }

    for (const x of [-3.783, 0.127]) {
        rod(metal, iron, [x, 0.161, 0.272], [x, 1.388, 0.272], 0.055);
        rod(metal, iron, [x, 0.189, 1.583], [x, 1.388, 1.583], 0.055);

        for (const y of [0.647, 0.976, 1.388]) {
            rod(metal, iron, [x, y, 0.196], [x, y, 1.589], 0.059);
        }
    }

    for (const x of [1.764, 3.551, 5.363, 7.103]) {
        builder.drum(matte, 0x3c_39_31, x, 0.228, 0.369, 0.31, 0.423, 0.433, 10);
        builder.orb(matte, 0x40_57_28, x, 0.415, 0.369, 0.38, 0.215, 0.329, 8);
    }

    const address = builder.graphic('square19', 244, 71, (ctx, w, h) => {
        ctx.fillStyle = '#21477c';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f1f3ed';
        ctx.font = 'bold 21px Arial';
        ctx.fillText('СТАНЦИОННАЯ', 10, 27);
        ctx.fillText('ПЛОЩАДЬ', 10, 52);
        ctx.font = 'bold 49px Arial';
        ctx.fillText('19', 178, 51);
    });

    builder.panel(address, 0xff_ff_ff, -9.438, 3.171, 0.082, 1.041, 0.329);
    gilt(builder);
};

export const buildBolshevoOrchardFencesAndMasts = builder => {
    const {box, metal, matte} = builder;

    for (const [tint, high, strip] of bolshevoFarmRow) {
        buildConstructionFence(builder, strip.toReversed(), {tint, high});
    }

    for (const [i, v] of bolshevoOrchardPosts.entries()) {
        buildCourtyardLightMast(builder, i, v);

        if (i > 0) {
            buildOverheadLightWire(
                builder,
                i - 1,
                i,
                2,
                i === 1 ? 0.598 : 1.027,
                bolshevoOrchardPosts,
            );
        }
    }

    for (const [x, z, a] of [
        [-77.701, 10.223, 0.022],
        [-173.289, 10.723, -0.065],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            box(metal, 0x35_42_39, 0, 2.282, 0, 5.234, 0.137, 0.237);
            box(metal, 0x2d_44_39, 0, 1.157, 0.033, 0.095, 2.223, 0.174);
            box(metal, 0x31_80_92, 1.442, 1.783, 0.121, 0.421, 0.297, 0.036);
            box(metal, 0x84_95_9a, 1.424, 1.122, 0.145, 0.356, 0.303, 0.087);
        });
    }

    builder.pose(-149.024, builder.ground(-149.024, 6.449), 6.449, 0, () => {
        box(matte, 0x1b_47_92, 0, 1.42, 0, 7.062, 3.453, 6.682);
        box(metal, 0x19_61_bd, 0, 3.296, 0, 7.469, 0.531, 7.006);
        box(metal, tin, 0, 3.606, 0, 7.437, 0.121, 7.048);
        box(metal, iron, 0, 1.312, 3.369, 6.377, 2.718, 0.122);

        for (let i = 0; i < 2; i++) {
            const d = (i - 0.5) * 3.016;
            box(metal, 0x93_99_9e, d, 1.298, 3.491, 2.928, 2.601, 0.132);

            for (let j = 0; j < 10; j++) {
                box(metal, 0x77_7e_81, d, 0.242 + 0.247 * j, 3.563, 2.89, 0.035, 0.021);
            }
        }

        box(metal, tin, 0, 2.713, 3.621, 6.318, 0.116, 0.637, 0, 0.067);
    });
};
