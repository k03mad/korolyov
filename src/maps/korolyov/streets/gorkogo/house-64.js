import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const PEACH = 0xe7_b8_98;
const TILE = 0x72_43_39;

export const buildGorkogo64 = (builder, building) => {
    tracedWalls(
        builder,
        building,
        3.88,
        PEACH,
        (i, w, base) => {
            if (i === 5) {
                buildShopBay(builder, 0, 0.08, 3.88, base + 0.34, 2.68, {
                    door: 1,
                    leaves: 2,
                    id: 7,
                });

                buildStoop(builder, 0, 0.19, 4.32, base + 0.34);
                addAddressPlate(builder, 'улица Горького', '64', 3.42, 2.45, 0.13);
            } else if (w > 6) {
                casements(builder, 0, 0.06, w, 1, {
                    base: base + 0.51,
                    h: 3.15,
                    width: 1.26,
                    height: 1.56,
                    tint: PEACH,
                    n: Math.max(1, Math.round(w / 6.84)),
                    cap: 0.23,
                    seed: i,
                });
            }
        },
        TILE,
    );

    buildSlateRoof(builder, building.w + 0.84, building.l + 0.68, 3.99, 2.46, TILE, 2);
};
