import {siteLamp} from '../../../../city/furniture/fixture-parts.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildDefenders} from './defenders.js';
import {
    pionerskayaFountain,
    pionerskayaLamps,
    tikhonravovBust,
    spaceStone,
    defendersColumn,
} from './pionerskaya-layout.js';
import {buildSpaceStone, buildTikhonravov} from './tikhonravov.js';

const globes = builder => {
    const {metal, rod, orb, drum} = builder;
    const dark = 0x30_32_35;

    for (const [x, z, a] of pionerskayaLamps) {
        siteLamp(builder, x, z, a, {reach: 0.682}, () =>
            builder.pose(x, builder.ground(x, z), z, a, () => {
                drum(metal, dark, 0, 1.69, 0, 0.079, 4.013, 0.064, 8);

                for (const s of [-1, 1]) {
                    const u = s * 0.652;
                    rod(metal, dark, [0, 3.393, 0], [u, 3.686, 0], 0.04, 0.043, 6);
                    drum(metal, dark, u, 3.743, 0, 0.058, 0.127, 0.089, 8);

                    orb(
                        builder.lamp,
                        builder.light(0xff_eb_cc, 1.4),
                        u,
                        3.962,
                        0,
                        0.182,
                        0.184,
                        0.182,
                        9,
                    );
                }

                builder.level(104);
                drum(metal, dark, 0, 0.269, 0, 0.139, 0.724, 0.093, 10);
                drum(metal, dark, 0, 3.654, 0, 0.086, 0.102, 0.069, 8);
                builder.level();
            }),
        );
    }
};

export const buildPionerskayaSquare = site => {
    const {x, z, a} = pionerskayaFountain;
    const f = createSiteFrame(x, z, a);
    site(f, globes, 396, 124);
    site(createSiteFrame(...f.at(0, tikhonravovBust), a + Math.PI), buildTikhonravov, 342, 4);
    site(createSiteFrame(...f.at(0, spaceStone), a + Math.PI), buildSpaceStone, 121, 1);
    site(createSiteFrame(...f.at(0, defendersColumn), a), buildDefenders, 411, 6);
};
