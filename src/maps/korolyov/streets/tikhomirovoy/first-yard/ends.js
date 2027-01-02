import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../../city/architecture/apartments/walls.js';

import {buildNorthPlate} from './number-plates.js';
import {paintWallBase, panelFinish} from './painted-panels.js';

export const buildEnd = (builder, b, layout, s) => {
    const {l, height} = b;
    const {box, matte} = builder;
    const {isCorner, base, floor} = layout;
    const north = isCorner ? s > 0 : s < 0;
    paintWallBase(builder, layout, l, height);
    const w = l / 4;
    const end = panelFinish(layout, b.seed + s * 0.093);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * w;
        const window = i === (s === 1 ? 2 : 1);
        const face = {...end, x, w, width: window ? 1.591 : 0};
        buildElevation(builder, {...face, base: base + floor, rows: 4});

        buildElevation(builder, {
            ...face,
            rows: 1,
            width: north === isCorner ? face.width : 0,
            color:
                isCorner && north ? [0x70_93_96, 0xd4_cd_b1, 0xc8_c1_a5, 0xd8_cf_be][i] : end.color,
        });
    }

    if (north) {
        buildNorthPlate(builder, s * (l * 0.5 - 1.114), isCorner);
    }

    if (!isCorner) {
        box(matte, north ? 0x79_cf_b6 : 0x5c_d1_cf, 0, base + 0.281, 0.011, l, 0.567, 0.016);

        if (!north) {
            box(matte, 0xca_ce_c9, 4.318, base + 0.368, 0.023, 2.785, 0.737, 0.022);
        }

        return;
    }

    if (!north) {
        for (const [x, width, h] of [
            [-1.838, 1.813, 0.603],
            [1.367, 2.29, 0.87],
            [4.32, 2.173, 0.822],
        ]) {
            box(matte, 0xde_d5_c9, x, base + h * 0.5, 0.014, width, h, 0.021);
        }

        return;
    }

    buildCondenser(builder, 1.053, base + floor * 2 + 0.391, 0.074, 1, 0.729);
    box(matte, 0xcb_b2_7d, -1.469, base + 0.484, 0.013, w, 0.981, 0.023);
    box(matte, 0xdb_ad_61, 5.118, base + 0.327, 0.014, 1.435, 0.674, 0.022);

    for (const i of [1, 3, 4]) {
        box(matte, i === 1 ? 0x96_8d_76 : 0xdf_db_cc, 0, base + i * floor, 0.014, l, 0.161, 0.025);
    }

    for (const x of [-w, 0, w]) {
        box(matte, 0xe6_e1_d2, x, base + 4 * floor, 0.012, 0.146, 2 * floor, 0.019);
    }
};
