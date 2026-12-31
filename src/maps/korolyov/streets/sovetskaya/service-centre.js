import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildClinicRamp} from '../../buildings/facades/hospital.js';

import {towerCorners} from './service-plan.js';

const porcelain = 0xf6_f4_ec;
const sand = 0xe7_cd_a8;
const brown = 0x65_36_2b;
const steel = 0x84_82_79;

const bank = builder => {
    const {box, metal, matte} = builder;
    const sign = buildStoreStrips(builder, 'sber-first-may', ['sber']);

    buildShopBay(builder, -2.085, 0.12, 6.525, 0.518, 2.833, {
        n: 5,
        id: 6,
        frame: steel,
        sill: 0.146,
    });

    sign(0, -2.313, 3.718, 0.273, 5.817, 0.829);

    for (const [x, w] of [
        [1.398, 0.673],
        [5.324, 0.511],
    ]) {
        box(matte, sand, x, 2.174, 0.825, w, 4.52, 1.763);
        box(matte, 0x86_62_55, x, 0.224, 0.826, w + 0.037, 0.956, 1.796);
    }

    box(matte, sand, 3.311, 4.298, 0.861, 4.501, 1.136, 1.834);
    box(metal, brown, 3.311, 4.897, 0.87, 4.654, 0.13, 1.966);

    buildShopBay(builder, 2.917, 0.17, 2.37, 0.694, 2.722, {
        n: 2,
        door: 0,
        id: 6,
        frame: steel,
        sill: 0.085,
    });

    buildStoop(builder, 2.581, 0, 1.827, 0.681, 6, 0.141, 1.966, 'left');
    box(builder.granite, steel, 4.281, 0.202, 0.988, 1.556, 0.969, 1.977);
    buildClinicRamp(builder, 4.281, 1.967, 1.502, -0.062, 0.748, 5.13);
    buildEntryLights(builder, 3.34, 3.632, 1.389, 1.789, 1);
    box(metal, 0xff_d8_38, 4.519, 1.824, 0.133, 0.236, 0.39, 0.059);
};

const office = builder => {
    const {box, metal, matte, panel, letters} = builder;

    buildShopBay(builder, 2.947, 0.121, 6.475, 0.547, 2.822, {
        n: 5,
        id: 6,
        sill: 0.132,
        frame: steel,
    });

    buildShopBay(builder, -4.433, 0.151, 2.627, 0.685, 2.664, {
        n: 3,
        id: 25,
        door: 0,
        leaves: 2,
        frame: brown,
        sill: 0.071,
    });

    box(matte, porcelain, -4.419, 3.812, 1.286, 4.106, 0.786, 2.697);
    panel(letters('МОИ'), brown, -5.385, 3.946, 2.65, 0.646, 0.18);
    panel(letters('документы'), brown, -4.515, 3.71, 2.662, 2.661, 0.262);
    box(metal, 0xc0_39_31, -2.977, 3.828, 2.645, 0.415, 0.42, 0.047, -0.086);
    box(metal, porcelain, -2.977, 3.828, 2.677, 0.203, 0.212, 0.028);
    box(metal, brown, -2.063, 2.558, 1.269, 0.22, 5.8, 2.812);
    buildStoop(builder, -4.496, 0.083, 3.269, 0.671, 6, 0.144, 2.048, 'left');
    box(builder.concrete, steel, -2.373, 0.175, 1.037, 1.276, 0.998, 2.149);
    buildClinicRamp(builder, -2.355, 2.08, 1.325, -0.096, 0.766, 5.198);
    buildEntryLights(builder, -4.511, 3.373, 1.681, 1.957, 2);
    box(matte, brown, 0.129, 1.139, 4.81, 0.827, 2.787, 0.233, -0.246);

    builder.pose(0.129, 0, 4.81, -0.246, () => {
        box(matte, porcelain, 0, 1.543, 0.025, 0.839, 2.021, 0.221);
        panel(letters('МОИ ДОКУМЕНТЫ'), brown, 0, 2.401, 0.149, 0.745, 0.104);
        panel(letters('←'), brown, 0, 1.767, 0.148, 0.427, 0.341);
    });
};

export const buildServiceCentre = (builder, b, decorateTower) => {
    const {box, metal, matte} = builder;

    tracedWalls(
        builder,
        b,
        4.536,
        sand,
        (i, w, y) => {
            if ([3, 5, 6, 7, 8].includes(i)) {
                return;
            }

            buildCladding(builder, 0, 0.073, w, 0.622, 4.529, sand, 1.434, 0.621, 0xb7_95_7f);
            box(matte, 0x8c_66_51, 0, 0.064, 0.043, w + 0.025, 1.183, 0.16);
            box(metal, brown, 0, 4.55, 0, w + 0.086, 0.16, 0.297);

            if (i === 9) {
                bank(builder);
            }

            if (i === 10) {
                office(builder);
            }

            if (i === 12 || i === 0 || i === 13) {
                const n = Math.floor(w / 4.27);

                for (let j = 0; j < n; j++) {
                    buildShopBay(
                        builder,
                        w * ((j + 0.5) / n - 0.5),
                        0.156,
                        1.594,
                        y + 1.238,
                        1.933,
                        {n: 2, id: 25, frame: brown},
                    );
                }
            }

            if (i === 1) {
                buildShopBay(builder, 0, 0.196, 1.496, 0.571, 2.25, {
                    n: 1,
                    id: 25,
                    frame: steel,
                    door: 0,
                });

                buildStoop(builder, 0, 0, 2.118, 0.571, 4);
            }
        },
        brown,
    );

    // only the northeastern section rises above the service wing
    const loop = towerCorners.map(([x, z]) => builder.f.local(x, z));
    buildArcadeShell(builder, loop, b.height, 0xb7_b4_ac, decorateTower);
};
