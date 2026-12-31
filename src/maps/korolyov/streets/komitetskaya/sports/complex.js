import {createSiteFrame} from '../../../landmarks/site-frames.js';

import {buildKomitetskayaArena} from './arena.js';
import {sandFrame} from './complex-plan.js';
import {rinkFrame} from './rink-plan.js';
import {buildSchoolRink} from './rink.js';
import {buildBoxingHall, buildOldSchool} from './school.js';

// only the pale base of the old hockey box remains behind the brick building
const oldPitch = builder => {
    const {skin, matte, ground} = builder;
    const surface = [];

    for (let i = 0; i <= 26; i++) {
        const row = [];
        const v = 1 - (2 * i) / 26;

        for (let j = 0; j <= 31; j++) {
            const u = (2 * j) / 31 - 1;
            const x = u * (24.215 - 1.566 * v ** 10 + 0.439 * Math.cos(2.119 * i));
            const z = v * (20.638 - 1.603 * u ** 12 + 0.508 * Math.sin(j));
            row.push([x, ground(x, z) + 0.044, z]);
        }

        surface.push(row);
    }

    skin(matte, 0xca_b8_99, surface);
};

const approachKerbs = (builder, road, frame) => {
    const {box, matte, ground, level} = builder;
    level(266);

    for (const [side, begin, end] of [
        [-1, 12.41, 70.358],
        [1, 12.45, 69.878],
        [-1, 80.535, 105.284],
        [1, 78.414, 106.918],
        [-1, 285.647, 308.542],
    ]) {
        const n = Math.round((end - begin) / 1.047);

        const point = i => {
            const p = road.at(begin + ((end - begin) * i) / n, side * (road.half + 0.117));
            return frame.local(p.x, p.z);
        };

        for (let i = 0; i < n; i++) {
            const [x, z] = point(i),
                [u, v] = point(i + 1);

            const h = ground(u, v),
                y = ground(x, z);

            const w = Math.hypot(u - x, v - z);

            box(
                matte,
                i % 2 ? 0x4c_4b_47 : 0xf2_f2_ea,
                (x + u) / 2,
                (h + y) / 2 + 0.051,
                (z + v) / 2,
                w + 0.017,
                0.213,
                0.194,
                Math.atan2(v - z, u - x),
                0,
                Math.atan2(h - y, w),
            );
        }
    }

    level();
};

export const registerKomitetskayaSports = (block, site, road) => {
    const approach = createSiteFrame(-2646.61, -1427.41);
    site(approach, builder => approachKerbs(builder, road, approach), 337, 83);
    block(2622, buildOldSchool);
    block(2631, buildBoxingHall, Math.PI);
    block(2633, buildKomitetskayaArena, Math.PI);
    site(createSiteFrame(...rinkFrame), buildSchoolRink, 796, 61);
    site(createSiteFrame(...sandFrame), oldPitch, 583, 39);
};
