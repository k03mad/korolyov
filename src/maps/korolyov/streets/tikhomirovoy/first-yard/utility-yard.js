import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';

import {panelBox, powerHouse, shelters} from './yard-objects.js';

const buildTransformer = builder => {
    const {box, metal, matte, pose, level} = builder;

    for (const s of [-1, 1]) {
        const face = {h: 3.093, color: 0xa2_cf_c8, tile: wallFinish.whiteBrick, width: 0};

        pose(0, 0, s * 2.881, s > 0 ? 0 : Math.PI, () =>
            buildElevation(builder, {...face, w: 8.12}),
        );

        pose(4.059 * s, 0, 0, -s * Math.PI * 0.5, () =>
            buildElevation(builder, {...face, w: 5.764}),
        );
    }

    box(matte, 0x67_67_62, 0, 0.131, 0, 8.158, 0.469, 5.818);
    box(metal, 0x67_74_70, 0, 3.147, 0, 8.441, 0.183, 6.118, 0, 0.014);

    pose(0, 0, -2.889, Math.PI, () => {
        for (const [x, w] of [
            [-2.633, 1.914],
            [-0.275, 1.115],
            [2.373, 1.875],
        ]) {
            box(matte, 0x4f_4c_44, x, 1.356, 0.034, w + 0.115, 2.582, 0.086);
            box(metal, 0x84_41_38, x, 1.338, 0.093, w, 2.526, 0.061);

            if (w < 1.6) {
                continue;
            }

            box(metal, 0x5a_34_2f, x, 1.336, 0.143, 0.029, 2.501, 0.027);
            level(138);

            for (const s of [-1, 1]) {
                const a = x + s * w * 0.25;
                box(matte, 0x33_2b_26, a, 0.669, 0.148, 0.627, 0.541, 0.026);

                for (let i = 0; i < 6; i++) {
                    box(
                        metal,
                        0x73_42_36,
                        a,
                        0.449 + 0.083 * i,
                        0.172,
                        0.618,
                        0.044,
                        0.036,
                        0,
                        -0.157,
                    );
                }
            }

            level();
        }
    });

    for (const s of [-1, 1]) {
        box(matte, 0x3c_3c_39, 4.069 * s, 2.412, 0, 0.054, 0.808, 1.561);

        for (let i = 0; i < 8; i++) {
            box(metal, 0x63_56_50, 4.118 * s, 2.075 + 0.097 * i, 0, 0.081, 0.05, 1.56);
        }
    }
};

const buildCabinet = ({box, metal, matte}) => {
    box(metal, 0xf2_b7_21, 0, 0.755, 0, 1.591, 1.702, 0.748);
    box(matte, 0x64_50_2e, 0, 0.772, 0.384, 0.017, 1.593, 0.018);
    box(metal, 0x8e_82_64, 0, 1.621, 0, 1.746, 0.11, 0.867, 0, -0.04);
};

export const buildUtilityYard = builder => {
    for (const [[x, z, a], build] of [
        [powerHouse, buildTransformer],
        [panelBox, buildCabinet],
        [shelters, buildYardBins],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () => build(builder));
    }
};
