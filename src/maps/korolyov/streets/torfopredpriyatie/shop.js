import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';

const buildVillageShop = (builder, b) => {
    const {box, matte, metal, glass, letters, panel, pose} = builder;
    const trim = 0xe0_dd_cf;
    const green = 0x44_65_54;
    const {w, l} = b;
    box(matte, 0xca_c2_a5, 0, 1.211, 0, w, 4.775, l);
    box(matte, 0x77_73_65, 0, -0.15, 0, w + 0.14, 1.159, l + 0.125);
    buildSlateRoof(builder, w + 0.772, l + 0.853, 3.535, 2.822, 0x99_99_94, 1);

    pose(w * 0.5, 0, 0, -Math.PI * 0.5, () => {
        buildShopBay(builder, -1.621, 0.154, 5.826, 0.453, 2.163, {
            n: 5,
            door: 2,
            id: 4,
            frame: trim,
        });

        box(metal, green, -1.621, 3.058, 0.122, 5.93, 0.696, 0.203);
        panel(letters('ПРОДУКТЫ'), trim, -1.621, 3.054, 0.24, 4.667, 0.419);
        box(metal, green, -1.621, 2.687, 0.788, 3.411, 0.113, 1.697, 0, 0.116);
        buildStoop(builder, -1.621, 0.176, 3.29, 0.446, 3);
        addAddressPlate(builder, 'Торфопредприятие', '21', 3.508, 2.481, 0.093);
    });

    builder.level(165);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const x = -8.595 + i * 4.25;
            const z = l * 0.5;
            box(matte, trim, x, 1.779, s * (z + 0.077), 1.781, 1.912, 0.183);

            for (const t of [-1, 1]) {
                box(glass, 0x64_73_72, x + t * 0.407, 1.785, s * (z + 0.151), 0.738, 1.655, 0.087);
                box(metal, green, x + t * 0.908, 1.775, s * (z + 0.171), 0.157, 2.133, 0.16);
            }

            box(metal, trim, x, 2.785, s * (z + 0.17), 2.112, 0.162, 0.266);
        }
    }

    builder.level();
};

export const registerTorfShop = block => block(691, buildVillageShop, 0, 418);
