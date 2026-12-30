import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildGardenTable} from '../../../../city/shops/summer-terrace.js';

import {createDriveThroughSigns} from './drive-through.js';

const iron = 0x32_33_36,
    red = 0xb0_14_27;

// the third-floor food court sits behind the continuous band of windows
export const buildFoodCourt = (builder, x, low, top) => {
    const {box, metal, lamp, light, matte} = builder;
    const w = 17.012;
    const h = top - low;
    const sign = createDriveThroughSigns(builder);
    const y = (low + top) * 0.5;

    builder.pose(x, 0, -0.077, 0, () => {
        box(matte, 0x89_75_66, 0, y, -5.375, w, 5.641, 0.22);
        box(matte, iron, 0, top + 0.482, -2.682, w, 0.256, 5.338);
        box(matte, 0xba_9e_81, 0, low - 0.391, -2.649, w, 0.223, 5.222);

        for (const s of [-1, 1]) {
            box(matte, iron, s * w * 0.5, y, -2.72, 0.128, 3.717, 5.342);
        }

        box(matte, 0x45_35_31, 0, low + 0.427, -4.592, 12.797, 1.523, 1.298);
        box(metal, 0xf2_e5_d6, 0, low + 0.835, -4.593, 12.933, 0.123, 1.398);
        box(metal, red, 0, top - 0.562, -4.339, 8.589, 0.941, 0.631);
        sign(0.671, top - 0.546, -3.98, 5.815, 0.914, 1);
        sign(-3.247, top - 0.562, -3.973, 0.879, 0.878, 0);

        for (const s of [-1, 1]) {
            box(metal, 0x28_26_24, s * 5.648, y, -4.674, 2.526, 1.428, 0.421);

            for (let i = 0; i < 3; i++) {
                buildShowcase(
                    builder,
                    8 + ((i + (s > 0 ? 1 : 0)) % 4),
                    s * 5.648 + (i - 1) * 0.774,
                    y,
                    -4.442,
                    0.745,
                    1.202,
                );
            }

            box(lamp, light(0xff_e6_c6), s * 5.638, top - 0.211, -4.389, 2.364, 0.096, 0.073);
        }

        for (let i = 0; i <= 11; i++) {
            const u = w * (i / 11 - 0.5);
            box(metal, iron, u, y, -0.012, 0.081, h + 0.045, 0.14);

            if (i % 3 === 0) {
                box(metal, iron, u, y, -0.423, 0.121, h + 0.68, 0.908);
            }
        }

        for (const v of [low, top]) {
            box(metal, iron, 0, v, -0.014, w, 0.096, 0.106);
        }

        builder.panel(getPavilionGlass(builder.w), 0x6a_8c_9c, 0, y, 0.04, w, h);

        for (let i = 0; i < 5; i++) {
            const u = (i - 2) * 3.149;
            box(metal, iron, u, top + 0.016, -1.691, 0.049, 1.236, 0.049);

            builder.drum(
                metal,
                i % 2 ? red : iron,
                u,
                top - 0.639,
                -1.691,
                0.291,
                0.246,
                0.152,
                10,
            );

            builder.drum(
                lamp,
                light(0xff_e1_ad, 1.213),
                u,
                top - 0.771,
                -1.691,
                0.27,
                0.055,
                0.239,
                10,
            );

            buildGardenTable(builder, u, -1.693, low - 0.291, {
                tone: iron,
                seat: i % 2 ? 0xb7_37_33 : 0xd9_c2_98,
                oval: true,
            });
        }
    });
};
