import {courtOrigin} from './apartment-plots.js';
import {buildArchedPorch, buildIvy} from './arched-porch.js';
import {buildBallCourts} from './ball-court.js';
import {buildCornerOffice} from './corner-office.js';
import {buildNorthFurniture} from './north-furniture.js';
import {
    forEachSection,
    westHouse,
    eastHouse,
    northHouse,
    pickupEntrance,
    deliveryVan,
} from './north-plots.js';
import {buildSubstations} from './painted-substation.js';
import {buildPanelEnd} from './panel-end.js';
import {buildPanelSection} from './panel-section.js';
import {buildPickupEntrance, buildDeliveryVan} from './pickup.js';
import {buildSandCourt} from './sand-court.js';

const buildDishes = (builder, d) => {
    const {metal, pose, rod, drum, level} = builder;
    const steel = 0x76_79_75;
    level(196);

    for (const [x, y, a] of [
        [-3.338, 7.503, 0.74],
        [-3.339, 11.675, 0.943],
        [3.344, 18.617, 0.448],
        [3.371, 23.881, 0.72],
    ]) {
        const z = d * 0.5;
        rod(metal, steel, [x, y - 0.387, z], [x, y, z + 0.367], 0.041);

        pose(
            x,
            y,
            z + 0.387,
            a,
            () => {
                drum(metal, 0xd1_d4_d0, 0, 0, 0, 0.219, 0.091, 0.314, 16);
                rod(metal, steel, [0, -0.071, 0.248], [0, 0.346, 0.119], 0.03);
                drum(metal, steel, 0, 0.359, 0.113, 0.048, 0.095, 0.044, 9);
            },
            1,
            1.234,
        );
    }

    level();
};

const buildCourtHouses = builder => {
    const {pose, ground} = builder;

    forEachSection(({house, i, x, z, a, w, d, levels, door}) => {
        const west = house === westHouse;
        const east = house === eastHouse;

        const white = house === northHouse;
        const pickup = east && i === 2;
        const [u, v, b] = door;
        const y = ground(u, v);

        pose(x, y, z, a, () => {
            buildPanelSection(builder, w, d, levels, 3.519 + 0.453 * i + a, {
                compact: !white,
                white,
                patterned: west,
                plain: east,
                tinted: !white,
                hatch: west && i === 2,
                pickup,
                pale: east || i !== 2,
            });

            if (west && i === 1) {
                buildDishes(builder, d);
            }

            for (const s of [-1, 1]) {
                if (i === (s < 0 ? 0 : house[5] - 1)) {
                    // северный торец дома 15 выходит к футбольной площадке
                    pose(s * w * 0.5, 0, 0, (-s * Math.PI) / 2, () =>
                        buildPanelEnd(builder, d, levels, {
                            white,
                            glazed: west && s < 0,
                            ochre: east,
                        }),
                    );
                }
            }
        });

        if (white) {
            pose(u, y, v, b, () => buildArchedPorch(builder, i === 0));
        }

        if (west && i === 0) {
            pose(u, y, v, b, () => buildIvy(builder, 2.526, 1.032, 5.344));
        }

        if (pickup) {
            const [px, pz, pa] = pickupEntrance();
            pose(px, y, pz, pa, () => buildPickupEntrance(builder));
        }
    });
};

const buildDelivery = builder => {
    const [x, z, a] = deliveryVan;
    builder.pose(x, builder.ground(x, z) - 0.025, z, a, () => buildDeliveryVan(builder));
};

export const registerCourtHouses = (site, frame) => {
    const f = frame(...courtOrigin);
    site(f, buildCourtHouses, 1516, 117);
    site(f, buildCornerOffice, 731, 121);
    site(f, buildDelivery, 289, 95);
    site(f, buildSandCourt, 371, 81);
    site(f, buildNorthFurniture, 354, 143);
    site(f, buildBallCourts, 415, 152);
    site(f, buildSubstations, 709, 142);
};
