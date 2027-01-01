import {buildEntrancePlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

const ivory = 0xe7_e5_d6;
const iron = 0x4a_3e_36;
const red = 0x7b_38_30;

const buildCanopy = ({box, metal, concrete, rod}, y, isFlat) => {
    if (isFlat) {
        box(concrete, 0xa9_a7_9e, 0, y, 0.598, 2.638, 0.156, 1.256);
        box(metal, 0x88_88_84, 0, y + 0.12, 0.627, 2.727, 0.065, 1.349, 0, 0.038);
        return;
    }

    const crown = y + 0.692;
    box(metal, 0x81_4d_46, 0, crown - 0.263, 0.674, 2.632, 0.064, 1.478, 0, 0.384);

    for (const s of [-1, 1]) {
        const x = s * 1.194;
        rod(metal, red, [x, y - 0.199, 0.134], [x, crown, 0.071], 0.044);
        rod(metal, red, [x, y - 0.165, 0.147], [x, y + 0.206, 1.224], 0.043);
        rod(metal, red, [x, crown - 0.045, 0.066], [x, y + 0.131, 1.342], 0.044);
    }
};

export const buildMarksaPorch = (
    builder,
    x,
    y,
    {size, isFlat = true, color = 0x58_41_39, plate, isBluePlate = false, hasPipe, sideSteps},
) => {
    const {box, metal, concrete, glass, rod, level} = builder;
    const [n, end] = size;
    const rise = 0.143;
    const h = n * rise;
    const top = h + 2.234;

    builder.pose(x, y, 0, 0, () => {
        if (sideSteps) {
            sideSteps(builder, h);
        } else {
            for (let i = 0; i < n; i++) {
                const l = end - i * 0.306;
                box(concrete, 0x9c_96_91, 0, (i + 1) * rise - 0.154, l / 2, 1.932, 0.308, l);

                box(
                    concrete,
                    0xbc_b6_ad,
                    0,
                    (i + 1) * rise - 0.024,
                    l - 0.015,
                    1.946,
                    0.047,
                    0.103,
                );
            }
        }

        for (const s of [-1, 1]) {
            buildElevation(builder, {
                x: s * 0.918,
                z: 0.111,
                w: 0.602,
                base: h,
                h: top - h,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: ivory,
            });
        }

        box(metal, iron, 0, h + 1.102, 0.137, 1.291, 2.213, 0.105);
        box(metal, color, 0, h + 1.091, 0.198, 1.204, 2.143, 0.027);
        box(concrete, 0xbc_b6_a7, 0, top, 0.063, 2.852, 0.223, 0.172);
        box(metal, ivory, 0, top + 0.408, 0.078, 1.269, 0.633, 0.11);
        box(glass, 0x50_5a_5b, 0, top + 0.408, 0.145, 1.186, 0.538, 0.037);
        buildCanopy(builder, top + 0.057, isFlat);
        level(158);
        box(metal, 0x77_76_70, -0.472, h + 1.334, 0.224, 0.124, 0.229, 0.045);
        box(metal, iron, -0.314, h + 1.09, 0.256, 0.039, 0.316, 0.08);

        if (!sideSteps && n > 1) {
            rod(metal, iron, [-0.878, 0.026, end - 0.19], [-0.878, 0.917, end - 0.19], 0.041);
            rod(metal, iron, [-0.878, 0.917, end - 0.19], [-0.878, h + 0.949, 0.216], 0.041);
        }

        if (plate !== undefined) {
            buildEntrancePlate(builder, plate, 0.835, h + 1.925, !isBluePlate);
        }

        if (hasPipe) {
            builder.drum(metal, 0xc0_94_28, 1.09, 0.713, 0.519, 0.063, 1.684, 0.061, 8);
            box(metal, 0xb5_84_25, 1.09, 0.539, 0.289, 0.101, 0.102, 0.472);
        }

        box(builder.lamp, builder.light(0xff_f0_d8), 0.92, top - 0.151, 0.179, 0.3, 0.104, 0.111);
        level();
    });
};
