import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {accessiblePost, lowFence, wheelStops} from './migration-office-plan.js';

const iron = 0x34_36_32;
const sides = [-1, 1];

const buildGardenRail = (builder, w) => {
    const {box, metal, level, rod} = builder;

    for (const dir of sides) {
        box(metal, iron, dir * w * 0.5, 0.204, 0, 0.041, 0.506, 0.052);
        box(metal, iron, 0, 0.268 + dir * 0.146, 0, w, 0.031, 0.047);
    }

    level(102);

    const n = Math.max(1, Math.round(w / 0.429)),
        step = w / n;

    for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n * 0.5) * step;

        for (const dir of sides) {
            rod(
                metal,
                iron,
                [x - dir * step * 0.5, 0.113, 0],
                [x + dir * step * 0.5, 0.412, 0],
                0.024,
                0.024,
                4,
            );
        }

        builder.drum(metal, iron, x, 0.268, 0, 0.052, 0.086, 0.009, 4);
        box(metal, iron, x, 0.168, 0, 0.022, 0.108, 0.031);
        builder.drum(metal, iron, x, 0.124, 0, 0.011, 0.078, 0.054, 4);
    }

    level();
};

const buildWheelStop = (builder, w) => {
    const {box, matte, concrete, pose, level} = builder;
    box(concrete, 0xa0_9a_8e, 0, 0.251, 0, w, 0.618, 0.376);

    for (const dir of sides) {
        const a = dir * 0.119;
        box(concrete, 0xc0_ba_ac, 0, 0.263, dir * 0.182, w, 0.611, 0.063, 0, a);

        pose(
            0,
            0.27,
            dir * 0.212,
            dir < 0 ? Math.PI : 0,
            () => {
                level(152);

                for (let i = -3; i <= 3; i++) {
                    box(
                        matte,
                        0x44_44_42,
                        i * w * 0.128,
                        0,
                        0.011,
                        w * 0.061,
                        0.588,
                        0.019,
                        0,
                        0,
                        -0.339,
                    );
                }

                level();
            },
            1,
            a,
        );
    }
};

export const buildVisitorParking = builder => {
    buildRoadSignGroup(builder, [[...accessiblePost, 'access']]);

    for (const fence of lowFence) {
        buildFenceSections(builder, fence, 2.067, buildGardenRail);
    }

    for (const [x, z, a, w] of wheelStops) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildWheelStop(builder, w));
    }
};
