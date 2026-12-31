import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {buildSeesaw, buildRoundabout} from '../../../../city/furniture/slide-tower.js';
import {buildSandbox} from '../../../../city/furniture/small-playground.js';

import {buildSadovaya3} from './house-3.js';
import {buildSadovaya4} from './house-4.js';
import {cornerBins, playItems, playLawn} from './trudovaya-corner-plan.js';

const buildBlueTower = builder => {
    const {box, metal, matte, drum, rod} = builder;
    const steel = 0x9c_a8_ac;
    const blue = 0x29_65_9b;
    const boards = 0x99_53_32;
    drum(metal, blue, 0, 3.126, 0, 1.097, 0.691, 0.08, 8);
    drum(metal, steel, 0, 3.502, 0, 0.082, 0.201, 0.038, 7);
    box(matte, boards, 0, 1.336, 0, 1.423, 0.141, 1.286);
    box(metal, steel, -1.739, 0.791, 0, 2.671, 0.093, 0.691, 0, 0, 0.464);

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(matte, blue, s * 0.626, 1.34, t * 0.553, 0.109, 2.976, 0.105);
        }

        box(matte, boards, 0, 1.682, s * 0.553, 1.216, 0.638, 0.095);
        box(metal, steel, 0, 2.186, s * 0.549, 1.319, 0.069, 0.062);
        rod(metal, blue, [-0.617, 1.595, s * 0.396], [-2.975, 0.411, s * 0.396], 0.073, 0.272);
        rod(metal, steel, [0.539, 1.328, s * 0.483], [2.942, -0.04, s * 0.483], 0.07);
        rod(metal, blue, [0.597, 2.147, s * 0.478], [2.911, 0.701, s * 0.478], 0.058);

        for (let i = 1; i <= 5; i++) {
            box(metal, blue, 0.59 + i * 0.441, 1.814 - i * 0.271, s * 0.478, 0.045, 0.749, 0.048);
        }
    }

    for (let i = 1; i <= 8; i++) {
        box(matte, boards, 0.574 + i * 0.275, 1.423 - i * 0.162, 0, 0.277, 0.081, 0.906);
    }

    for (let i = 0; i < 4; i++) {
        box(matte, boards, 0, 0.294 + i * 0.282, -0.545, 1.274, 0.082, 0.087);
    }
};

const equipment = {
    tower: buildBlueTower,
    sandbox: buildSandbox,
    seesaw: buildSeesaw,
    roundabout: buildRoundabout,
};

const buildPlayLawn = builder => {
    for (const [key, x, z] of playItems) {
        builder.pose(
            x,
            builder.ground(x, z),
            z,
            0,
            () => equipment[key](builder),
            key === 'sandbox' ? 0.756 : 1,
        );
    }
};

export const registerTrudovayaCorner = (block, site, frame) => {
    block(2572, buildSadovaya3, Math.PI, 1107);
    block(2586, buildSadovaya4, 0, 949);
    site(frame(...cornerBins), buildYardBins, 271, 6);
    site(frame(...playLawn), buildPlayLawn, 354, 11);
};
