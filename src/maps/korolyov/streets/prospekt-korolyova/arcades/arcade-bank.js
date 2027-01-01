import {buildShopInterior} from '../../../../../city/shops/interior-glass.js';
import {steppedBlockBankCurve} from '../residential/stepped-blocks-plan.js';

const {PI} = Math;
const white = 0xf5_f2_ee;
const alloy = 0x9b_9c_9b;

// individual curved panes and fascia sheets are tangent to a quarter-circle
export const buildArcadeBankCorner = builder => {
    const {box, metal, matte} = builder;
    const {x, z, r} = steppedBlockBankCurve;
    const depth = 20.253 - z;
    box(builder.concrete, 0xca_cb_c6, x - r * 0.5, 1.103, z + depth * 0.5, r, 6.968, depth + 0.093);
    box(matte, 0x55_55_53, x - r * 0.5, 4.612, z + depth * 0.5, r + 0.02, 0.172, depth + 0.016);
    builder.drum(matte, 0x53_53_50, x, 4.496, z, r, 0.465, r, 32);
    builder.drum(matte, 0xa7_a3_9a, x, 1.381, z, r - 0.191, 5.942, r - 0.191, 32);
    const n = 6;
    const angle = (PI * 0.5) / n;
    const span = 2 * r * Math.sin(angle * 0.5);

    const low = -0.101,
        top = 3.246;

    for (let i = 0; i < n; i++) {
        const a = PI - (i + 0.5) * angle;

        builder.pose(x - r * Math.sin(PI - a), 0, z - r * Math.cos(PI - a), a, () => {
            box(builder.concrete, alloy, 0, low - 0.805, 0.016, span + 0.103, 1.63, 0.163);
            box(metal, white, 0, top, 0.131, span + 0.112, 0.071, 0.213);

            buildShopInterior(
                builder,
                6,
                0,
                (low + top) * 0.5,
                0.052,
                span + 0.049,
                top - low,
                0,
                0,
                1.926,
                0xca_d3_d6,
            );

            box(
                metal,
                white,
                -span * 0.5,
                (low + top) * 0.5,
                0.101,
                0.117,
                top - low + 0.061,
                0.218,
            );

            box(metal, white, 0, top - 0.537, 0.108, span + 0.038, 0.073, 0.154);
            box(metal, white, 0, low, 0.103, span + 0.044, 0.071, 0.225);
            const tone = i % 2 === 0 ? 0xc2_23_2b : 0xc4_24_2b;
            box(metal, tone, 0, 3.892, 0.187, span + 0.09, 1.28, 0.552);
            box(metal, tone, 0, 3.887, 0.428, span + 0.138, 1.264, 0.106);
            box(metal, alloy, 0, 4.55, 0.18, span + 0.118, 0.071, 0.61);

            if (i % 2 === 1) {
                box(builder.lamp, builder.light(0xff_eb_ce), 0, 3.216, 0.268, 0.334, 0.051, 0.157);
            }
        });
    }
};
