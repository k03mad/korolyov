import {
    buildTimberDeck,
    buildPicketRailing,
    buildWoodenPier,
    buildDuckHouse,
} from '../../../../city/furniture/boardwalk.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    cadetsPiers,
    pierWidth,
    pierDepth,
    deckEdge,
    pondLodges,
    pondTrailer,
    pondSteps,
    pondLoungers,
} from './city-pond-plan.js';
import {buildParkLamps} from './furniture.js';

const red = 0x9b_35_2b;
const steel = 0x8c_92_8d;

const west = (builder, length) => {
    buildTimberDeck(builder, length * 0.5, -0.493, length + 0.197, 3.813);
    let from = 0;

    for (const x of cadetsPiers) {
        buildPicketRailing(builder, from, deckEdge, x - pierWidth * 0.5, deckEdge);
        builder.pose(x, 0, deckEdge, 0, () => buildWoodenPier(builder, pierDepth, pierWidth));
        from = x + pierWidth * 0.5;
    }

    buildPicketRailing(builder, from, deckEdge, length, deckEdge);
};

const terrace = (builder, length) => {
    buildTimberDeck(builder, length * 0.5, -0.584, length, 3.967, 0.241);
    buildPicketRailing(builder, 0, deckEdge, length, deckEdge);

    for (const x of pondSteps) {
        for (let i = 0; i < 3; i++) {
            buildTimberDeck(builder, x, -2.962 - i * 0.68, 9.731, 0.672, 0.321 + 0.137 * i);
        }
    }

    for (const x of [24.836, 42.701, 61.708]) {
        for (let j = 0; j < 3; j++) {
            buildTimberDeck(builder, x, -2.831 - 0.541 * j, 4.647, 0.549, 0.213 - 0.061 * j);
        }
    }

    for (const [x, z] of pondLoungers) {
        builder.pose(x, 0, z, 0, () => {
            for (const s of [-1, 1]) {
                builder.box(builder.metal, 0x3e_36_34, s * 0.32, 0.287, 0, 0.062, 0.725, 1.635);
            }

            buildTimberDeck(builder, 0, 0.335, 0.893, 1.379, 0.667);

            builder.pose(0, 0.741, -0.31, 0, () => {
                builder.box(
                    builder.matte,
                    0x8b_5d_43,
                    0,
                    0.391,
                    -0.382,
                    0.896,
                    0.114,
                    1.136,
                    0,
                    0.786,
                );
            });
        });
    }
};

const redTrailer = builder => {
    const {box, metal, matte, drum} = builder;
    box(metal, red, 0, 1.377, 0, 3.244, 1.957, 2.1);

    for (let i = 0; i < 10; i++) {
        const a = (i / 9) * Math.PI;
        box(metal, red, 0, 2.345 + 0.431 * Math.sin(a), 1.054 * Math.cos(a), 3.249, 0.143, 0.411);
    }

    box(matte, 0x34_23_21, 0, 1.671, -1.082, 2.649, 1.067, 0.073);
    box(metal, 0xe2_dc_c7, 0, 1.121, -1.331, 2.744, 0.095, 0.758);
    box(metal, red, 0, 2.341, -1.404, 2.853, 0.083, 1.019, 0, -0.192);
    builder.panel(builder.letters('КОФЕ'), 0xfb_ea_d8, 0, 0.777, -1.083, 1.661, 0.256, Math.PI);

    for (const s of [-1, 1]) {
        drum(metal, steel, s * 0.927, 0.417, 0, 0.112, 0.728, 0.101, 8);

        builder.rod(
            matte,
            0x33_31_30,
            [0.173, 0.359, s * 0.868],
            [0.173, 0.359, s * 1.092],
            0.704,
            0.704,
            14,
        );
    }
};

const east = (builder, length) => {
    const {box, metal} = builder;
    const n = Math.ceil(length / 2.315);

    for (let i = 0; i <= n; i++) {
        box(metal, steel, (i * length) / n, 0.445, 0.551, 0.087, 1.291, 0.085);
    }

    for (const h of [0.196, 0.636, 1.092]) {
        box(metal, steel, length * 0.5, h, 0.551, length, 0.061, 0.063);
    }

    builder.pose(pondTrailer[0], 0, pondTrailer[1], 0, () => redTrailer(builder));
};

export const buildCityPond = (site, cityData) => {
    const banks = cityData.cadetsPond;

    for (const [index, {f, length}] of banks.entries()) {
        if (index === 2) {
            continue;
        }

        site(
            f,
            builder => {
                if (index === 0) {
                    west(builder, length);
                } else if (index === 1) {
                    buildPicketRailing(builder, 0, deckEdge, length, deckEdge, 0.064);
                } else if (index === 3) {
                    east(builder, length);
                } else {
                    terrace(builder, length);
                }
            },
            455,
            length + 10,
        );
    }

    for (const [x, z, a] of pondLodges) {
        site(createSiteFrame(x, z, a), buildDuckHouse, 284, 3);
    }

    const hub = createSiteFrame(-1888, -2966);
    const lamps = cityData.cadetsPondLamps.map(([x, z, a]) => [...hub.local(x, z), a]);
    site(hub, b => buildParkLamps(b, lamps), 326, 121);
};
