import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';

const green = 0x31_7e_67;

const buildGreenRail = (builder, w) => {
    const {box, metal, level} = builder;

    for (const s of [-1, 1]) {
        box(metal, green, w * s * 0.5, 0.223, 0, 0.043, 0.659, 0.045);
        box(metal, green, 0, 0.341 + s * 0.197, 0, w, 0.032, 0.049);
    }

    level(142);

    for (const s of [-1, 1]) {
        const x = s * w * 0.234;

        for (const t of [-1, 1]) {
            box(metal, green, x, 0.341 + t * 0.079, 0, w * 0.419, 0.023, 0.032);
            box(metal, green, x + t * w * 0.205, 0.341, 0, 0.029, 0.167, 0.031);
            box(metal, green, x, 0.341 + t * 0.144, 0, 0.029, 0.12, 0.031);
        }
    }

    level();
};

export const buildLawnFence = (builder, runs) => {
    for (const points of runs) {
        buildFenceSections(builder, points, 2.426, buildGreenRail);
    }
};
