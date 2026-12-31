import {buildPlinth, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const straw = 0xeb_d2_a0;
const brown = 0x57_3f_39;

export const buildVetClinic = (builder, b) => {
    const {metal, box} = builder;

    const sign = buildStoreStrips(builder, 'zag-vet', [
        ['ВЕТЕРИНАРНАЯ КЛИНИКА', '0b81bc', 'ffffff'],
        ['ВЕТ ПРАЙМ', 'ffffff', '076595'],
    ]);

    tracedWalls(builder, b, b.height, straw, (i, w) => {
        buildPlinth(builder, w, 0.052, 0.243, -0.844, 0x74_67_5b);
        box(metal, brown, 0, 3.923, 0.135, w, 1.04, 0.332);
        builder.level(168);

        for (let j = 1; j < 20; j++) {
            box(metal, 0xb9_9f_79, 0, 0.216 + j * 0.164, 0.035, w, 0.025, 0.051);
        }

        builder.level();

        if (i === 4) {
            for (const x of [-5.721, 3.194]) {
                box(metal, x > 0 ? brown : 0xb1_b1_a2, x, 1.106, 0.084, 1.081, 2.246, 0.092);
                box(metal, 0xc0_c1_bf, x + 0.401, 1.188, 0.167, 0.178, 0.064, 0.113);
            }

            buildShopBay(builder, -4.191, 0.12, 1.204, 0.315, 1.954, {
                frame: brown,
                n: 1,
                id: 2,
                sill: 0,
            });

            for (const x of [1.764, 7.344]) {
                buildShopBay(builder, x, 0.109, 1.204, 1.103, 0.864, {
                    n: 2,
                    id: 2,
                    frame: brown,
                    sill: 0.01,
                });
            }

            box(metal, 0xfe_f5_e7, -1.318, 1.641, 0.136, 3.727, 2.523, 0.062);
            sign(0, -1.318, 1.599, 0.209, 3.702, 0.734);
            sign(1, -1.318, 2.386, 0.205, 2.916, 0.525);
        } else if (i === 5) {
            buildShopBay(builder, 3.89, 0.093, 1.847, 0.039, 2.264, {
                n: 2,
                door: 1,
                id: 2,
                frame: brown,
            });

            addAddressPlate(builder, 'Дзержинского', '1', 5.827, 2.368, 0.118);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.149, {
        hip: 3.127,
        lift: 1.45,
        tint: brown,
        flues: 1,
        guards: false,
    });
};
