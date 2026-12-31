import {buildBrickPorches} from '../../../../city/architecture/apartments/brick-porches.js';
import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';

import {house11Doors} from './school-12-plan.js';

const burgundy = 0x82_2e_27;

export const buildHouse11 = (builder, b) => {
    const {box, metal, pose} = builder;

    buildCompactPanelBlock(builder, b, 0xca_bd_a6, burgundy, true, {
        buildPorches: () => buildBrickPorches(builder, b, house11Doors(b)),
        hasGrilles: (side, i) => side === 1 && i % 3 !== 0,
        endWindows: 2,
    });

    pose(b.w * 0.5, 0, 0, -Math.PI * 0.5, () => {
        const x = -5.217;
        const iron = 0x5f_3b_2a;

        for (const s of [-1, 1]) {
            box(metal, iron, x + s * 0.384, 9.394, 0.468, 0.044, 14.421, 0.067);

            for (let i = 0; i < 6; i++) {
                box(metal, iron, x + s * 0.389, 2.339 + i * 2.568, 0.258, 0.047, 0.049, 0.54);
            }
        }

        builder.level(196);

        for (let i = 0; i < 43; i++) {
            box(metal, iron, x, 2.468 + i * 0.326, 0.478, 0.797, 0.043, 0.049);
        }

        builder.level();
    });
};
