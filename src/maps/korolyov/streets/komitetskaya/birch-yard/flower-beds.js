import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildLowPickets} from '../../../../../city/furniture/pickets.js';

export const picketLines = [
    [
        [26.795, -7.229],
        [24.063, -7.162],
        [24.126, -1.384],
        [25.431, -1.377],
    ],
    [
        [27.809, 6.278],
        [24.007, 6.364],
        [24.221, 18.733],
        [27.198, 18.622],
    ],
    [
        [24.767, 26.596],
        [24.911, 30.519],
        [26.809, 30.703],
        [28.058, 30.418],
    ],
];

export const lowRails = [
    [
        [-9.008, -5.942],
        [-7.239, -5.85],
        [-7.034, 2.911],
        [-8.932, 3.126],
    ],
    [
        [-9.179, -21.026],
        [-8.226, -20.873],
        [-7.981, -15.853],
        [-9.038, -15.632],
    ],
];

export const buildFlowerBeds = builder => {
    for (const [i, pts] of picketLines.entries()) {
        const hue = [0xca_5b_2a, 0xb4_4c_2b, 0xcd_89_44][i];

        buildLowPickets(builder, pts, hue, i);
    }

    const rust = 0x75_51_43;

    for (const pts of lowRails) {
        buildFenceSections(builder, pts, 1.938, ({box, metal, rod, level}, w) => {
            for (const s of [-1, 1]) {
                box(metal, rust, w * 0.5 * s, 0.201, 0, 0.028, 0.647, 0.029);
                box(metal, rust, 0, 0.274 + 0.189 * s, 0, w, 0.025, 0.025);
            }

            level(121);

            for (let i = 0; i < 6; i++) {
                rod(
                    metal,
                    rust,
                    [-w * 0.5 + (w * i) / 6, 0.081, 0],
                    [-w * 0.5 + (w * (i + 1)) / 6, 0.464, 0],
                    0.014,
                );
            }

            level();
        });
    }
};
