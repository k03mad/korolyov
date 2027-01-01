import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';

import {buildBolshevoDomByta} from './dom-byta.js';
import {buildRollShop} from './forecourt/roll-shop.js';
import {buildBolshevoTeahouse} from './forecourt/teahouse.js';
import {buildBolshevoWorkshops} from './forecourt/workshops.js';

const {PI} = Math;
const iron = 0x56_5a_5e;
const blue = 0x34_5f_89;

const outbuilding = (builder, building) => {
    const {box, metal, matte, level} = builder;

    const hut = building.id === 5809;

    const {w} = building;
    const d = building.l;
    const top = building.height;
    const h = hut ? 4.557 : 3.568;

    if (hut) {
        buildGabledRoof(builder, w + 0.442, d + 0.573, h, top - 0.153, 0x78_73_6b, 0x63_72_73);
    } else {
        box(metal, 0x82_90_92, 0, h - 0.031, 0, w + 0.494, 0.21, d + 0.582);
    }

    for (const x of [-1, 1]) {
        for (const end of [true, false]) {
            const len = end ? d : w;

            let rotation;

            if (end) {
                rotation = -PI * 0.5 * x;
            } else {
                rotation = x < 0 ? PI : 0;
            }

            builder.pose(end ? x * w * 0.5 : 0, 0, end ? 0 : x * d * 0.5, rotation, () => {
                if (hut) {
                    buildElevation(builder, {
                        w: len,
                        base: -0.537,
                        h: h + 0.588,
                        n: end ? 2 : 3,
                        width: end ? 1.573 : 1.817,
                        height: 2.182,
                        color: 0xb8_c3_bb,
                        kind: wallStyle.classical,
                        tile: wallFinish.painted,
                    });

                    box(matte, 0x99_a5_9c, 0, h - 0.217, 0.072, len + 0.151, 0.302, 0.233);
                    box(builder.concrete, iron, 0, 0.122, 0.034, len + 0.053, 0.351, 0.159);
                    box(metal, 0xb4_50_48, 0, 0.724, 0.045, len + 0.067, 0.102, 0.056);

                    if (end && x === -1) {
                        buildShutter(builder, 0.198, 0.064, 1.583, 0, 2.516, blue);
                        box(metal, blue, 0.198, 2.612, 0.313, 2.148, 0.111, 0.641, 0, 0.192);
                    }

                    level(119);

                    for (let j = 0; j < (end ? 2 : 3); j++) {
                        const mid = len * ((j + 0.5) / (end ? 2 : 3) - 0.5);

                        for (let k = -4; k <= 4; k++) {
                            box(
                                metal,
                                0x70_75_75,
                                mid + k * 0.174,
                                2.128,
                                0.087,
                                0.027,
                                2.216,
                                0.026,
                            );
                        }

                        box(metal, 0x80_86_89, mid, 2.072, 0.081, 1.681, 0.045, 0.052);
                    }

                    level();
                } else {
                    box(matte, 0xb5_b6_b1, 0, h * 0.5 - 0.168, -0.08, len, h + 0.367, 0.178);

                    box(metal, iron, 0, h - 0.137, 0.014, len + 0.224, 0.132, 0.093);
                    box(builder.concrete, 0x82_87_86, 0, 0.014, 0.017, len, 0.379, 0.066);

                    if (!end && x > 0) {
                        for (const s of [-1, 1]) {
                            buildShutter(
                                builder,
                                s * len * 0.213,
                                0.096,
                                1.378,
                                0.037,
                                2.424,
                                iron,
                            );
                        }

                        buildWallMountedAcUnit(builder, 0.482, 2.718, 0.173);
                    }
                }
            });
        }
    }
};

export const buildBolshevoEastOutbuildings = (builder, building) => {
    if (building.id === 5806) {
        return buildBolshevoDomByta(builder);
    }

    if (building.id === 5815) {
        return buildBolshevoTeahouse(builder, building);
    }

    if (building.id === 5802) {
        buildRollShop(builder);
        return buildBolshevoWorkshops(builder);
    }

    return outbuilding(builder, building);
};
