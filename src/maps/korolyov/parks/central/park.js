import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {TAU} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildCentralParkAmusements, buildCentralParkRinkPavilion} from './amusements.js';
import {buildCentralParkBoulevardFixtures} from './boulevard.js';
import {buildCentralParkConcertStage} from './concert-stage.js';
import {buildCentralParkCosmonautStatue} from './cosmonaut-statue.js';
import {buildCentralParkEastFixtures} from './east/fixtures.js';
import {buildCentralParkFlowerBeds} from './flower-beds.js';
import {buildKosmosPavilion} from './kosmos-pavilion.js';
import {
    centralParkPizzeriaPosition,
    kosmosPavilionPosition,
    centralParkLectureHallPosition,
    centralParkNoticeBoardPosition,
    centralParkRidesPosition,
    centralParkRinkPavilionPosition,
    centralParkCosmonautPosition,
    centralParkLampOffsets,
    centralParkBenchOffsets,
    centralParkStagePosition,
    createCentralParkFrame,
    centralParkFoodCartPosition,
    centralParkBoothPosition,
} from './layout.js';
import {buildCentralParkLectureHall, buildCentralParkNoticeBoard} from './lecture-hall.js';
import {buildCentralParkPizzeria} from './pizzeria.js';
import {buildCentralParkServiceBuilding} from './service-building.js';
import {buildCentralParkWestFixtures} from './west/fixtures.js';

const {PI} = Math,
    sides = [-1, 1];

const bronze = 0x5c_4a_36;
const dark = 0x30_2b_2a;
const timber = 0x92_54_34;
const wood = 0xb2_76_4c;
const shade = 0x6e_45_31;
const silver = 0xad_b2_ad;
const cream = 0xec_e7_db;
const iron = 0x30_38_37;

const gardenLamp = (builder, x, z, a = 0) => {
    const {metal, lamp, light, drum} = builder;
    const y = builder.ground(x, z);

    builder.pose(x, y, z, a, () => {
        drum(metal, 0x44_46_44, 0, 0.481, 0, 0.166, 1.121, 0.121, 9);
        drum(metal, 0x61_63_59, 0, 2.978, 0, 0.088, 4.632, 0.068, 8);
        drum(metal, silver, 0, 1.099, 0, 0.141, 0.217, 0.132, 8);

        builder.line(
            metal,
            silver,
            [
                [0, 4.173, 0],
                [0, 4.952, 0.107],
                [0, 5.208, 0.327],
                [0, 5.233, 0.741],
                [0, 5.109, 0.857],
                [0, 4.893, 0.862],
            ],
            0.064,
            0.066,
            7,
        );

        builder.rod(metal, 0x7d_80_79, [0, 4.271, 0.062], [0, 5.138, 0.433], 0.037);
        drum(metal, silver, 0, 4.931, 0.854, 0.291, 0.192, 0.094, 11);
        drum(metal, iron, 0, 4.779, 0.86, 0.317, 0.123, 0.295, 11);
        builder.orb(lamp, light(0xff_eb_c1, 1.392), 0, 4.706, 0.858, 0.263, 0.093, 0.267, 9);
    });
};

const waste = (builder, x, z, k = 0) => {
    const {box, metal} = builder;
    const y = builder.ground(x, z);

    builder.pose(x, y, z, 0, () => {
        builder.drum(metal, iron, 0, 0.329, 0, 0.238, 0.732, 0.244, 9);
        builder.drum(metal, 0x15_1a_19, 0, 0.728, 0, 0.254, 0.077, 0.254, 11);
        builder.drum(metal, 0x08_0a_0b, 0, 0.765, 0, 0.172, 0.037, 0.177, 9);
        builder.level(121);

        for (let i = 0; i < 13; i++) {
            const a = (i / 13) * TAU;

            let boxColor;

            if (k) {
                boxColor = 0x68_6a_61;
            } else {
                boxColor = i % 3 ? timber : wood;
            }

            box(
                metal,
                boxColor,
                0.233 * Math.sin(a),
                0.377,
                0.234 * Math.cos(a),
                0.094,
                0.561,
                0.044,
                -a,
            );
        }

        builder.level();
    });
};

const lights = builder => {
    for (const s of sides) {
        for (const z of centralParkLampOffsets) {
            gardenLamp(builder, s * 9.107, z, s * PI * 0.5);
        }

        for (const z of centralParkBenchOffsets) {
            waste(builder, s * 8.224, z + 1.768);
        }
    }

    for (const x of [-47.46, -18.54]) {
        for (const z of [-96.414, -125.218]) {
            gardenLamp(builder, x, z, z > -100 ? PI : 0);
        }
    }
};

const gardenCart = (builder, {refreshments = true, busy = false} = {}) => {
    const {box, metal, matte} = builder;
    const w = refreshments ? 5.647 : 4.117;
    const d = 3.24;
    const r = w * 0.5;
    const h = 2.724;
    const tint = refreshments ? cream : timber;
    box(builder.plaster, tint, 0, h * 0.5 - 0.118, 0, w, h + 0.346, d);
    box(matte, dark, 0, 0.142, 0, w + 0.09, 0.426, d + 0.093);

    const base = h + 0.054,
        lift = 1.317;

    const angle = Math.atan2(lift, r + 0.316);

    for (const s of sides) {
        const t = d * 0.5 * s;

        builder.skin(matte, tint, [
            [
                [-r, h - 0.014, t],
                [r, h - 0.014, t],
            ],
            [
                [0, base + lift, t],
                [0.011, base + lift, t],
            ],
        ]);

        const x = (r - 0.076) * s;
        box(metal, shade, x, 1.457, 0, 0.193, 2.87, d + 0.079);
        box(metal, bronze, r * s, 1.379, t, 0.157, 3.011, 0.169);

        box(
            matte,
            0x5a_3f_37,
            (r + 0.317) * s * 0.5,
            h + lift * 0.5,
            0,
            Math.hypot(r + 0.317, lift) + 0.069,
            0.161,
            d + 1.144,
            0,
            0,
            -s * angle,
        );

        box(metal, 0x41_3b_35, (r + 0.32) * s, h - 0.058, 0, 0.13, 0.177, d + 1.208);

        for (const k of sides) {
            box(
                metal,
                shade,
                (r + 0.346) * s * 0.5,
                h + lift * 0.5,
                k * (d * 0.5 + 0.562),
                Math.hypot(r + 0.361, lift),
                0.204,
                0.107,
                0,
                0,
                -s * angle,
            );
        }

        if (!refreshments) {
            buildShopBay(builder, s * 1.044, 1.717, 1.292, 1.133, 1.063, {
                n: 2,
                id: 7,
                frame: bronze,
            });
        }

        builder.level(151);

        for (let j = 0; j < 18; j++) {
            const z = d * (j / 18 - 0.471);
            box(metal, shade, s * (r + 0.006), 1.515, z, 0.034, 2.374, 0.021);
        }

        builder.level();
    }

    for (let i = 0; i < 11; i++) {
        box(
            metal,
            refreshments ? 0x9b_94_7f : 0x70_44_2d,
            0,
            0.345 + 0.206 * i,
            -1.639,
            w,
            0.019,
            0.032,
        );
    }

    if (refreshments) {
        buildShopBay(builder, 0, 1.751, 5.111, 0.864, 1.563, {
            n: 4,
            id: 11,
            frame: timber,
            sill: 0.179,
        });

        box(metal, shade, 0, 0.954, 1.871, 5.516, 0.127, 0.533);
        box(metal, 0x1e_55_41, 0, 0.56, 1.703, 5.374, 0.68, 0.113);

        builder.panel(
            builder.letters('КОФЕ    •    ВЫПЕЧКА'),
            0xff_eb_c7,
            0.142,
            0.556,
            1.78,
            4.466,
            0.362,
        );

        box(metal, 0x31_5e_4b, 0, 3.121, 1.65, 0.673, 0.632, 0.072);
        builder.panel(builder.letters('☕'), 0xff_f3_db, 0, 3.125, 1.709, 0.558, 0.486);

        for (const s of sides) {
            const u = s * 2.091;
            box(metal, 0xe0_cb_aa, u, 1.633, 1.792, 0.681, 1.134, 0.054);
            buildShowcase(builder, s < 0 ? 12 : 14, u, 1.646, 1.834, 0.618, 1.055);

            box(
                builder.lamp,
                builder.light(0xff_e7_ac),
                u * 0.519,
                2.396,
                1.951,
                1.472,
                0.064,
                0.125,
            );
        }

        if (busy) {
            builder.pose(-3.368, 0, 1.132, 0, () => {
                box(metal, 0x1b_47_74, 0, 1.047, 0, 0.938, 2.073, 0.747);
                buildShopBay(builder, 0, 0.418, 0.846, 0.248, 1.623, {n: 1, id: 16, sill: 0.02});
                box(metal, 0x12_24_31, 0.324, 1.346, 0.498, 0.164, 0.379, 0.052);
                box(builder.lamp, builder.light(0xff_f8_be), 0, 1.978, 0.383, 0.819, 0.136, 0.064);
                buildShowcase(builder, 14, 0, 0.513, 0.498, 0.515, 0.432);
            });
        }
    } else {
        box(metal, dark, 0, 1.306, 1.643, 0.877, 2.366, 0.169);
        box(metal, wood, 0, 1.268, 1.762, 0.776, 2.24, 0.105);
        box(metal, iron, 0.23, 1.187, 1.821, 0.073, 0.288, 0.097);

        buildChannelLetters(
            builder,
            'ПАРК',
            0,
            2.992,
            1.71,
            1.257,
            0.273,
            0xfd_f6_df,
            bronze,
            0.047,
        );
    }

    box(metal, 0x39_2c_25, 0, 2.535, 1.677, w + 0.058, 0.187, 0.178);
};

const summerTreat = builder => {
    gardenCart(builder, {refreshments: true});
};

const gardenAccess = builder => {
    gardenCart(builder, {refreshments: false});
};

const approach = builder => {
    builder.pose(0, 0, 91, 0, () => {
        const landscape = {...builder, ground: (x, z) => builder.ground(x, z + 91)};
        buildCentralParkFlowerBeds(landscape);
        lights(landscape);
    });
};

export const buildCentralPark = site => {
    buildCentralParkBoulevardFixtures(site, {gardenLamp, waste});
    buildCentralParkEastFixtures(site, {gardenLamp, waste, gardenCart});
    buildCentralParkWestFixtures(site, {gardenLamp, waste});
    site(createCentralParkFrame(createSiteFrame, 0, -91), approach, 439, 107);

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkRidesPosition),
        buildCentralParkAmusements,
        631,
        34,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkRinkPavilionPosition),
        buildCentralParkRinkPavilion,
        644,
        19,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkLectureHallPosition),
        buildCentralParkLectureHall,
        343,
        7,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkNoticeBoardPosition),
        buildCentralParkNoticeBoard,
        243,
        3,
    );

    site(
        createCentralParkFrame(createSiteFrame, 286.101, -10.751, 0.013),
        p => buildCentralParkServiceBuilding(p, true),
        467,
        16,
    );

    site(
        createCentralParkFrame(createSiteFrame, 126.519, -28.663, -PI * 0.5),
        buildCentralParkServiceBuilding,
        407,
        12,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...kosmosPavilionPosition),
        buildKosmosPavilion,
        487,
        25,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkPizzeriaPosition),
        buildCentralParkPizzeria,
        443,
        25,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkCosmonautPosition),
        buildCentralParkCosmonautStatue,
        214,
        3,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkStagePosition),
        buildCentralParkConcertStage,
        579,
        14,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkFoodCartPosition),
        summerTreat,
        326,
        5,
    );

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkBoothPosition),
        gardenAccess,
        344,
        5,
    );
};
