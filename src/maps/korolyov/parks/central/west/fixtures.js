import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {
    buildGymnasticRingStation,
    buildTableTennisTable,
} from '../../playgrounds/outdoor-fitness.js';
import {
    createCentralParkFrame,
    podlipkiChoirSchoolPosition,
    sulikoRestaurantPosition,
    centralParkVerandaPosition,
    centralParkRearHousePosition,
    centralParkPergolas,
    centralParkTableTennisPosition,
    centralParkChessPosition,
    centralParkBoxingPosition,
    centralParkSportsNets,
    centralParkBasketballHoop,
    centralParkFairyGladePosition,
} from '../layout.js';

import {buildCentralParkArtVeranda, buildCentralParkPergola} from './art-veranda.js';
import {buildPodlipkiChoirSchool} from './choir-school.js';
import {buildCentralParkFairyTaleGlade} from './fairy-tale-glade.js';
import {centralParkWestLights} from './grounds-plan.js';
import {buildSulikoRestaurant, buildSulikoRearHouse} from './suliko-restaurant.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x45_68_73;
const scarlet = 0xe3_41_2a;
const white = 0xe2_e4_df;
const black = 0x25_23_27;

const pt = (j, y, r) => [r * Math.sin((j * PI) / 8), y, 1.431 + r * Math.cos((j * PI) / 8)];

const backboard = builder => {
    const {box, metal, rod} = builder;
    const post = 0x44_54_62;
    box(metal, post, 0, 1.623, 0, 0.127, 3.713, 0.127);
    box(metal, post, 0, 3.369, 0.468, 0.121, 0.137, 0.972);
    rod(metal, post, [0, 2.553, 0], [0, 3.323, 0.813], 0.07);
    box(metal, white, 0, 3.416, 0.976, 1.826, 1.067, 0.099);

    for (const s of sides) {
        box(metal, blue, s * 0.31, 3.313, 1.03, 0.053, 0.462, 0.02);
        box(metal, blue, 0, 3.313 + s * 0.218, 1.03, 0.661, 0.041, 0.02);
    }

    box(metal, scarlet, 0, 3.064, 1.12, 0.148, 0.082, 0.211);

    builder.line(
        metal,
        scarlet,
        Array.from({length: 17}, (_, j) => pt(j, 3.064, 0.226)),
        0.032,
        0.032,
        6,
    );

    builder.level(102);

    for (let i = 0; i < 16; i++) {
        rod(metal, white, pt(i, 3.068, 0.217), pt(i + 3, 2.701, 0.147), 0.009);
        rod(metal, white, pt(i, 3.068, 0.217), pt(i - 3, 2.701, 0.147), 0.009);
    }

    builder.level();
};

const net = (builder, w, h) => {
    const {metal, rod} = builder;
    const volley = h > 2;

    for (const s of sides) {
        builder.drum(metal, blue, s * w, h * 0.5, 0, 0.065, h + 0.431, 0.061, 9);
        builder.drum(metal, white, s * w, h + 0.203, 0, 0.068, 0.181, 0.065, 7);
    }

    const knot = (t, dy) => [w * t, h + dy - 0.103 * (1 - t * t), 0.021 * t * t];
    const n = volley ? 70 : 63;
    const rise = volley ? 0.931 : 0.676;

    for (const dy of [0, -rise]) {
        builder.line(
            metal,
            white,
            Array.from({length: 11}, (_, i) => knot(i * 0.2 - 1, dy)),
            0.063,
            0.038,
        );
    }

    builder.level(109);

    for (let i = 0; i < n; i++) {
        const t = (i * 2) / n - 1;
        rod(metal, black, knot(t, -rise), knot(t, 0), 0.011);
    }

    for (let i = 1; i < 9; i++) {
        builder.line(
            metal,
            black,
            Array.from({length: 9}, (_, j) => knot(j * 0.25 - 1, (-rise * i) / 9)),
            0.013,
            0.011,
        );
    }

    builder.level();
};

const chess = builder => {
    const {box, metal, drum, orb} = builder;
    const size = 0.592;

    const piece = (x, z, c, type, sign) => {
        const pawn = type === 0;
        let h;

        if (pawn) {
            h = 0.401;
        } else {
            h = type === 4 || type === 5 ? 0.751 : 0.576;
        }

        const band = (y, r, d, r2 = r) => drum(metal, c, x, y, z, r, d, r2, 10);
        band(0.141, 0.149, 0.136, 0.152);
        band(0.224, 0.164, 0.083, 0.082);
        band(0.247 + h * 0.335, 0.083, h * 0.67, 0.061);
        band(0.252 + h * 0.669, 0.108, 0.053, 0.117);
        const y = 0.273 + h * 0.69;

        if (pawn) {
            orb(metal, c, x, y + 0.081, z, 0.094, 0.093, 0.094, 8);
        } else if (type === 1) {
            band(y + 0.088, 0.092, 0.147, 0.147);

            for (let j = 0; j < 4; j++) {
                box(
                    metal,
                    c,
                    x + 0.104 * Math.cos(j * PI * 0.5),
                    y + 0.187,
                    z + 0.104 * Math.sin(j * PI * 0.5),
                    0.091,
                    0.081,
                    0.088,
                );
            }
        } else if (type === 2) {
            orb(metal, c, x, y + 0.105, z, 0.087, 0.155, 0.091, 8);
            orb(metal, c, x, y + 0.212, z + sign * 0.058, 0.093, 0.074, 0.171, 8);

            const bandEar = u => {
                drum(metal, c, u, y + 0.283, z, 0.032, 0.093, 0.007, 6);
            };

            for (const s of sides) {
                bandEar(x + s * 0.055);
            }
        } else {
            band(y + 0.076, 0.081, 0.135, type === 3 ? 0.055 : 0.126);
            orb(metal, c, x, y + 0.122, z, 0.102, 0.127, 0.102, 9);

            if (type === 5) {
                box(metal, c, x, y + 0.262, z, 0.031, 0.153, 0.038);
                box(metal, c, x, y + 0.283, z, 0.104, 0.032, 0.041);
            } else {
                orb(metal, c, x, y + 0.263, z, 0.036, 0.039, 0.037, 7);
            }
        }
    };

    box(builder.concrete, 0xa7_95_84, 0, -0.071, 0, 5.317, 0.225, 5.317);

    for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * size;

        for (let j = 0; j < 8; j++) {
            box(
                builder.matte,
                (j + i) % 2 ? 0x7f_7b_76 : 0xef_de_c7,
                x,
                0.046,
                (j - 3.5) * size,
                size - 0.006,
                0.048,
                size - 0.006,
            );
        }

        for (const s of sides) {
            const c = s === 1 ? white : black;
            let rank;

            if (i === 3 || (i === 4 && s < 0)) {
                rank = 0.5;
            } else {
                rank = i === 5 && s > 0 ? 1.5 : 2.5;
            }

            piece(x, -rank * size * s, c, 0, s);
            const knight = (i === 1 && s < 0) || (i === 6 && s > 0);

            piece(
                x + (knight ? size * s : 0),
                -(knight ? 1.5 : 3.5) * size * s,
                c,
                [1, 2, 3, 4, 5, 3, 2, 1][i],
                s,
            );
        }
    }
};

const select = ([u, v]) => {
    if (v < -96) {
        return 0;
    }

    return u < -124 ? 1 : 2;
};

export const buildCentralParkWestFixtures = (site, {gardenLamp, waste}) => {
    const place = (point, fn, radius = 333, reach = 11) =>
        site(createCentralParkFrame(createSiteFrame, ...point), fn, radius, reach);

    place(centralParkFairyGladePosition, buildCentralParkFairyTaleGlade, 189, 15);
    place(podlipkiChoirSchoolPosition, buildPodlipkiChoirSchool, 833, 38);
    place(sulikoRestaurantPosition, buildSulikoRestaurant, 466, 23);
    place(centralParkRearHousePosition, buildSulikoRearHouse, 513, 10);
    place(centralParkVerandaPosition, buildCentralParkArtVeranda, 487, 22);

    for (const point of centralParkPergolas) {
        place(point, buildCentralParkPergola, 258, 5);
    }

    place(centralParkChessPosition, chess, 172, 4);
    place(centralParkTableTennisPosition, buildTableTennisTable, 207, 3);
    place(centralParkBoxingPosition, buildGymnasticRingStation, 225, 5);

    for (const [x, z, a, w, h] of centralParkSportsNets) {
        place([x, z, a], p => net(p, w, h), 216, 6);
    }

    place(centralParkBasketballHoop, backboard, 211, 4);

    for (const [x, z, r, area] of [
        [-111, -112, 71, 0],
        [-182, -53, 73, 1],
        [-64, -68, 97, 2],
    ]) {
        place(
            [x, z],
            p => {
                for (const [i, [u, v, a]] of centralParkWestLights.entries()) {
                    if (select([u, v]) !== area) {
                        continue;
                    }

                    gardenLamp(p, u - x, v - z, a);

                    if (i % 4 === 0) {
                        waste(p, u - x + 0.53, v - z + 0.344, 1);
                    }
                }
            },
            311,
            r,
        );
    }
};
