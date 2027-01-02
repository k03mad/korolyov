import {buildTowerRoof} from '../../../../../city/architecture/apartments/fixtures.js';

import {sillBase, storey} from './apartment-plots.js';
import {buildStreetWall, cream, roofEdge} from './glazed-balconies.js';
import {buildCourtWall} from './yellow-porch.js';

// локальный +z направлен на улицу, подъезд выходит в общий двор
export const buildPanelSection = (builder, w, d, levels, seed, options = {}) => {
    const {box, pose, matte, metal} = builder;
    const top = levels * storey + sillBase;
    const width = w - 0.015;
    box(matte, cream, 0, top * 0.5 - 0.327, -0.232, width, top + 0.773, d - 2.892);
    box(matte, 0x93_89_7c, 0, 0.117, -0.232, width + 0.012, 1.623, d - 2.893);
    box(metal, roofEdge, 0, top + 0.272, 0, width, 0.75, d - 2.572);
    buildTowerRoof(builder, width, d - 2.415, top + 0.61, seed % 1, levels > 5);
    pose(0, 0, -d * 0.5, Math.PI, () => buildCourtWall(builder, w, levels, seed, options));
    pose(0, 0, d * 0.5, 0, () => buildStreetWall(builder, w, levels, seed, options));
};
