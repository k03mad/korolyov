import {buildFenceSections} from './panel-fence.js';

export const buildLowPickets = (builder, pts, hue, seed = 0) => {
    buildFenceSections(builder, pts, 1.839, ({box, matte, level}, w) => {
        for (const h of [0.121, 0.346]) {
            box(matte, hue, 0, h, 0, w, 0.043, 0.039);
        }

        level(129);
        const n = Math.max(Math.round(w / 0.134), 1);

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);
            const h = 0.471 + 0.017 * Math.cos(8 * j + seed);
            box(matte, hue, x, h * 0.5, 0.027, 0.063, h, 0.033);
            box(matte, hue, x, h - 0.013, 0.027, 0.044, 0.044, 0.032, 0, 0, 0.785);
        }

        level();
    });
};
