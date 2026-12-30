import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {buildConcreteFrame} from '../../../../city/architecture/concrete-frame.js';
import {buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildShuttleCourt, buildTimberSlides} from '../../../../city/furniture/timber-slides.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {
    buildTableTennisTable,
    buildGardenSwing,
} from '../../streets/kosmonavtov/public-spaces/table-tennis-gardens.js';

import {
    buildKinokvartalEastAndWestBlocks,
    buildKinokvartalDirectorHouses,
    buildKinokvartalSalesOffice,
} from './buildings.js';
import {
    kinokvartalOfficePosition,
    kinokvartalSite,
    kinokvartalLights,
    kinokvartalLowFrame,
    kinokvartalSeats,
    kinokvartalBadmintonCourt,
} from './site-plan.js';

const iron = 0x32_32_34;
const cream = 0xe6_e1_d6;
const edge = 0x9b_97_95;
const oak = 0x99_59_37;

const aboutToPour = builder => {
    const {box, metal, matte, level, ground} = builder;

    for (const [x, z, a, w, d, n] of kinokvartalLowFrame) {
        const y = ground(x, z);

        builder.pose(x, y, z, a, () => {
            buildConcreteFrame(builder, w, d, 1, {
                h: 3.98,
                base: 0.133,
                top: n === 1,
                screen: 0x9c_44_2a,
                trim: 0x31_52_41,
                works: n === 1 ? 1 : 0,
                exposed: n === 1,
            });

            if (n > 1) {
                buildConcreteFrame(builder, w, d, n, {
                    h: 3.113,
                    base: 1,
                    start: 1,
                    top: x < 0,
                    screen: 0x82_42_27,
                    trim: 0x54_71_6c,
                });
            }

            const m = Math.max(2, Math.round(w / 4.636));

            for (let j = 0; j < m; j++) {
                const u = ((j + 0.5 - m * 0.5) * (w - 2.013)) / m;
                const rise = 4.113 + 3.113 * (n - 1);

                if ((j + 2) % 3 === 0) {
                    box(
                        builder.concrete,
                        edge,
                        u,
                        (rise - 0.416) * 0.5,
                        -d * 0.22,
                        1.53,
                        rise + 0.512,
                        1.127,
                    );
                }

                level(294);

                if (n === 1 && j % 3 === 0) {
                    for (let k = 0; k < 8; k++) {
                        box(
                            metal,
                            0xb3_41_2d,
                            u,
                            -0.214 + 2.031,
                            -d * 0.431 + k * 1.942,
                            0.106,
                            4.286,
                            0.106,
                        );
                    }

                    box(matte, 0xe3_9c_21, u, 3.656, -0.148, 0.237, 0.217, d - 0.177);
                }

                for (const s of [-1, 1]) {
                    const innerX = u + s * 0.132;
                    box(metal, iron, innerX, rise + 0.521, -d * 0.167, 0.043, 1.217, 0.047);
                    box(metal, iron, innerX, rise + 0.691, -d * 0.196, 0.043, 1.526, 0.047);
                }

                level();
            }
        });
    }

    builder.pose(-3.771, ground(-3.771, 193.689), 193.689, 0, () => {
        box(builder.concrete, edge, 0, -0.268, 0, 25.617, 1.474, 17.584);
        level(192);

        for (let i = 0; i < 35; i++) {
            box(metal, iron, 0, 0.485, (i - 17) * 0.471, 25.53, 0.031, 0.067);
        }

        for (let i = 0; i < 56; i++) {
            box(metal, iron, (i - 27.5) * 0.454, 0.541, 0, 0.036, 0.053, 17.671);
        }

        level();
    });

    builder.pose(-11.798, ground(-11.798, 247.639), 247.639, -0.06, () => {
        buildConcreteFrame(builder, 23.878, 9.747, 1, {
            h: 3.638,
            garage: true,
            top: true,
            screen: 0xa8_61_29,
            trim: 0x44_94_83,
        });
    });
};

const court = builder => {
    const {box, metal, concrete, matte, pose, ground, level, light, lamp} = builder;
    const ticks = [];

    for (const [x, z, a] of kinokvartalLights) {
        pose(x, ground(x, z), z, a, () => {
            box(metal, iron, 0, 2.218, 0, 0.106, 5.222, 0.123);
            box(metal, iron, 0.773, 4.806, 0, 1.672, 0.113, 0.124);
            box(lamp, light(0xff_e6_c6, 1.453), 1.071, 4.734, 0, 1.061, 0.036, 0.113);
            level(172);
            box(metal, 0x43_40_44, 0, 0.269, 0, 0.158, 0.674, 0.169);
            box(metal, 0xa9_a8_9a, 0, 0.084, 0, 0.246, 0.171, 0.236);
            level();
        });
    }

    for (const [x, z, a] of kinokvartalSeats) {
        buildYardSeat(builder, x, z, a, 1, oak);
    }

    const [u, v, a, w, d] = kinokvartalBadmintonCourt;
    pose(u, ground(u, v), v, a, () => buildShuttleCourt(builder, w, d));

    const pad = (x, z, padWidth, padDepth, tint, angle = 0) => {
        pose(x, ground(x, z), z, angle, () => {
            box(concrete, edge, 0, -0.085, 0, padWidth + 0.269, 0.322, padDepth + 0.253);
            box(builder.gravel, tint, 0, 0.067, 0, padWidth, 0.104, padDepth);
        });
    };

    pad(-17.86, 13.633, 18.483, 8.231, 0xf4_ad_2d, 0.146);
    pose(-17.779, ground(-17.779, 13.447) + 0.136, 13.447, 0.165, () => buildTimberSlides(builder));
    pad(10.462, 22.367, 5.708, 8.067, 0xf2_a6_2c);
    pose(10.473, ground(10.473, 22.367) + 0.134, 22.367, 0, () => buildTableTennisTable(builder));
    pad(10.392, 32.092, 5.703, 8.169, 0x62_8d_4a);

    pose(10.467, ground(10.467, 32.386) + 0.122, 32.386, 0, () => {
        box(matte, 0x73_44_2c, 0, 0.481, 0, 3.958, 0.157, 1.754);

        for (let j = 0; j < 20; j++) {
            box(matte, j % 2 ? oak : 0xa0_5e_3f, (j - 9.5) * 0.194, 0.614, 0, 0.185, 0.131, 1.712);
        }

        for (const dir of [-1, 1]) {
            box(metal, iron, dir * 1.386, 0.191, 0, 0.414, 0.554, 1.424);
        }
    });

    pad(-25.251, 23.761, 10.126, 6.724, 0xdb_bc_8b);
    const x = -23.829;
    const z = 24.712;
    const y = ground(x, z) + 0.123;
    pose(x, y, z, 0.027, () => buildGardenSwing(builder, x, z, y, 0.027, 9, ticks));
    pad(-9.148, 48.453, 14.894, 11.694, 0xe3_c1_90);

    pose(-9.774, ground(-9.774, 48.446), 48.446, 0, () => {
        for (const s of [-1, 1]) {
            const innerX = 1.932 * s;

            for (const k of [-1, 1]) {
                box(metal, iron, innerX, 0.839, k * 1.351, 0.121, 1.831, 0.122);
            }

            for (let i = 0; i < 5; i++) {
                box(metal, 0xd9_90_35, innerX, 0.512 + 0.273 * i, 0, 0.086, 0.084, 2.691);
            }
        }

        for (const s of [-1, 1]) {
            box(metal, iron, 0, 1.627, s * 1.351, 3.827, 0.073, 0.075);
        }
    });

    for (const s of [-1, 1]) {
        const courtX = -12.222 + s * 4.582;
        box(concrete, 0xb7_af_9c, courtX, 0.165, 39.414, 3.698, 0.428, 0.792);
        box(concrete, cream, courtX, 0.357, 39.322, 3.783, 0.127, 0.777);

        for (let j = 0; j < 6; j++) {
            box(matte, oak, courtX, 0.453, 39.047 + j * 0.107, 3.832, 0.074, 0.097);
        }
    }

    const row = Array.from({length: 10}, (_, i) => [-60.817 + 3.561 * i, 61.424 - 0.117 * i]);
    buildStreetPoles(builder, row, 0.961, true);

    buildStreetPoles(
        builder,
        Array.from({length: 13}, (_, i) => [45.764 + 0.171 * i, 2.689 + i * 3.956]),
        0.88,
        true,
    );

    return t => {
        for (const tick of ticks) {
            tick(t);
        }
    };
};

export const registerKinokvartalSites = site => {
    const origin = createSiteFrame(...kinokvartalSite.origin);
    buildConstructionSite(site, origin, kinokvartalSite, 296);
    site(origin, buildKinokvartalEastAndWestBlocks, 1221, 79);
    site(createSiteFrame(...kinokvartalOfficePosition), buildKinokvartalSalesOffice, 587, 19);
    site(origin, court, 489, 76);

    site(
        origin,
        builder =>
            builder.pose(0, builder.ground(0, 104.671), 0, 0, () =>
                buildKinokvartalDirectorHouses(builder),
            ),
        1149,
        149,
    );

    site(origin, aboutToPour, 835, 307);
};
