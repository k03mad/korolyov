import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop, buildEntryLights} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';

import {postDoors} from './service-plan.js';

const ink = 0x1d_46_94;
const cream = 0xf5_f2_ea;
const umber = 0x48_39_31;

export const buildPostOffice = (builder, w) => {
    const {box, metal, panel, letters, level} = builder;

    const sign = buildStoreStrips(builder, 'sovetskaya-post', [
        'post',
        ['ПОЧТА', '1e407e', 'f4f2e7', '', 'bold 110px Georgia'],
    ]);

    // the iron gutter continues over both shopfronts
    box(metal, 0x52_47_3b, -2.852, 3.546, 0.372, 36.98, 0.076, 0.773, 0, 0.131);
    box(metal, 0x37_33_2e, -2.852, 3.538, 0.722, 36.98, 0.101, 0.132);

    for (const [j, x] of postDoors.entries()) {
        const color = j ? umber : ink;
        box(metal, color, x, 2.073, 0.11, 1.839, 2.786, 0.122);

        buildShopBay(builder, x + 0.343, 0.196, 0.943, 0.698, 2.154, {
            n: 1,
            id: j ? 11 : 24,
            frame: color,
            door: 0,
            sill: 0.024,
        });

        buildStoop(builder, x, 0.097, 2.119, 0.711, 6, 0.152, 1.341, true);
        buildEntryLights(builder, x, 3.351, 0.761, 0.771, 1);

        buildArchedAwning(
            builder,
            x,
            3.51,
            2.528,
            1.894,
            j ? 0.773 : 0.178,
            j ? 0xbb_21_39 : 0x77_76_76,
        );

        if (j) {
            panel(letters('ПАРИКМАХЕРСКАЯ'), cream, x, 3.603, 1.919, 1.852, 0.174);
            level(182);

            for (const s of [-1, 1]) {
                box(metal, umber, x + s * 1.044, 2.109, 1.357, 0.055, 2.891, 0.055);
            }
        } else {
            sign(0, x - 3.889, 3.984, 0.133, 3.081, 0.476);
            sign(1, x, 3.997, 0.132, 2.044, 0.482);
            level(174);
            box(metal, ink, x - 1.727, 1.371, 0.262, 0.523, 0.631, 0.348);
            box(metal, 0x15_23_44, x - 1.727, 1.518, 0.439, 0.387, 0.071, 0.032);
            panel(letters('ПОЧТА'), cream, x - 1.727, 1.372, 0.449, 0.343, 0.104);
            box(metal, 0xfc_f9_f3, x - 1.258, 2.371, 0.141, 0.502, 0.481, 0.062);
            panel(letters('141069'), ink, x - 1.258, 2.463, 0.179, 0.425, 0.133);
        }

        level();
    }

    for (let i = 4; i < 19; i++) {
        const x = ((i + 0.5) / 24 - 0.5) * w;

        if (i < 10 || i >= 16) {
            builder.pose(0, 0, 0.081, 0, () =>
                buildWindowGuard(builder, x, 1.238, 1.599, 1.626, 3),
            );
        }
    }

    addAddressPlate(builder, 'Советская', '36', -14.51, 4.039, 0.153);
};

export const buildCornerAtelier = builder => {
    const {box, metal, panel, letters} = builder;
    box(metal, cream, 0, 1.486, 0.173, 1.859, 2.843, 0.292);
    buildShopBay(builder, 0, 0.318, 1.23, 0.323, 2.46, {n: 1, id: 11, frame: 0x68_67_62, door: 0});
    box(metal, cream, 0, 3.076, 0.943, 2.839, 0.512, 2.228);
    box(metal, 0x2d_62_44, 4.321, 3.21, 0.165, 1.707, 0.654, 0.107);
    panel(letters('АТЕЛЬЕ'), cream, 4.321, 3.21, 0.227, 1.507, 0.476);
    buildStoop(builder, 0, 0, 2.084, 0.334, 4, 0.142, 1.307, true);
};
