import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildLowPickets} from '../../../../../city/furniture/pickets.js';

export const picketLines = [
    [
        [-14.126, 12.543],
        [-10.251, 12.347],
        [-10.486, 6.571],
        [-13.918, 6.643],
    ],
    [
        [22.586, 9.015],
        [20.811, 9.109],
        [20.622, 3.376],
        [22.379, 3.301],
    ],
];

export const lowRails = [
    [
        [21.036, -39.057],
        [18.777, -38.921],
        [18.424, -45.952],
        [21.897, -46.232],
    ],
    [
        [-11.978, -50.398],
        [-13.867, -50.407],
        [-13.737, -50.032],
    ],
    [
        [-11.861, -44.795],
        [-11.917, -47.065],
        [-14.429, -46.938],
    ],
];

export const buildFlowerBeds = builder => {
    for (const [i, pts] of picketLines.entries()) {
        buildLowPickets(builder, pts, i === 0 ? 0xb7_3d_27 : 0xd9_65_32, i);
    }

    for (const [i, pts] of lowRails.entries()) {
        const hue = i === 0 ? 0xd4_8a_35 : 0xc9_a1_36;

        buildFenceSections(builder, pts, 1.879, ({box, metal}, w) => {
            for (const s of [-1, 1]) {
                box(metal, hue, s * w * 0.5, 0.249, 0, 0.033, 0.692, 0.037);
            }

            for (const h of [0.112, 0.261, 0.421, 0.551]) {
                box(metal, hue, 0, h, 0, w, 0.024, 0.027);
            }
        });
    }
};
