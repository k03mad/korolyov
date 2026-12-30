import {
    buildDoubleSlideTower,
    buildToddlerPlayground,
    buildWoodenSwings,
} from '../../../../city/furniture/wooden-playground.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildDachaCafe} from '../papaninskaya-dacha/buildings.js';
import {buildTableTennisTable} from '../playgrounds/outdoor-fitness.js';

import {
    buildPapaninParkLamp,
    buildPapaninPergola,
    buildPapaninDogRun,
    buildPapaninChessBench,
    buildPapaninExerciseEquipment,
    buildPapaninParkGate,
    buildPapaninParkCabin,
} from './fixtures.js';
import {
    papaninParkOrigin,
    papaninParkLights,
    papaninTeaHousePosition,
    papaninBustPosition,
    papaninStagePosition,
    papaninMainGate,
    papaninParkingGate,
    papaninCabins,
    papaninRangerHut,
    papaninPlayTower,
    papaninToddlerArea,
    papaninTableTennisPositions,
    papaninFitnessArea,
    papaninSwingPositions,
    papaninChessArea,
    papaninDecks,
    papaninDogRun,
    papaninRestArea,
} from './layout.js';

const sides = [-1, 1];
const pine = 0xbd_75_42;
const walnut = 0x68_43_33;
const coal = 0x25_28_2c;
const white = 0xe6_e1_d5;

// a cast figure in a high collared polar coat, above a narrow stone inscription block
const explorer = builder => {
    const {box, metal, granite, orb, rod} = builder;
    const stone = 0xb3_a9_9b;
    const brown = 0x39_36_31;
    const edge = 0x55_4f_44;
    box(granite, 0x86_7a_6b, 0, 0.083, 0, 1.719, 0.269, 1.443);
    box(granite, stone, 0, 1.046, 0, 0.912, 1.732, 0.937);
    box(granite, 0xba_ae_a2, 0, 1.737, 0.36, 0.755, 0.943, 0.443);
    box(metal, 0x4c_49_42, 0, 2.127, 0, 0.927, 0.139, 0.854);

    buildChannelLetters(
        builder,
        'И. Д. ПАПАНИН',
        0,
        1.857,
        0.591,
        0.684,
        0.064,
        brown,
        brown,
        0.005,
        1.183,
        false,
    );

    buildChannelLetters(
        builder,
        '1894 – 1986',
        0,
        1.593,
        0.592,
        0.463,
        0.051,
        brown,
        brown,
        0.005,
        1.221,
        false,
    );

    orb(metal, brown, 0, 2.373, 0, 0.841, 0.282, 0.471, 14);

    for (const s of sides) {
        builder.pose(
            s * 0.553,
            2.382,
            0,
            0,
            () => {
                orb(metal, brown, 0, 0, 0, 0.465, 0.215, 0.409, 11);

                for (let j = 0; j < 4; j++) {
                    orb(metal, edge, 0.161, 0, 0.206 + j * 0.036, 0.177, 0.036, 0.048, 8);
                }
            },
            1,
            0,
            -s * 0.242,
        );

        orb(metal, edge, s * 0.326, 2.658, -0.039, 0.279, 0.316, 0.341, 10);
        rod(metal, brown, [s * 0.418, 2.77, 0.187], [s * 0.066, 2.191, 0.481], 0.167, 0.098, 7);
        rod(metal, edge, [s * 0.523, 2.727, 0.211], [s * 0.241, 2.413, 0.391], 0.097, 0.071);
    }

    builder.pose(0, 2.865, 0.143, 0.169, () => {
        orb(metal, brown, 0, -0.061, -0.121, 0.295, 0.401, 0.229, 13);
        orb(metal, edge, 0, -0.004, 0.012, 0.235, 0.292, 0.239, 14);
        orb(metal, edge, 0, -0.195, 0.089, 0.196, 0.137, 0.157, 9);

        for (const s of sides) {
            orb(metal, brown, 0.223 * s, -0.013, -0.092, 0.096, 0.117, 0.072, 8);
            orb(metal, brown, 0.092 * s, 0.042, 0.216, 0.114, 0.037, 0.039, 8);
            orb(metal, edge, 0.127 * s, -0.054, 0.155, 0.091, 0.087, 0.089, 8);
        }

        orb(metal, brown, 0, 0.028, 0.206, 0.051, 0.097, 0.061, 8);
        orb(metal, edge, 0, -0.059, 0.234, 0.068, 0.052, 0.059, 10);
        orb(metal, brown, 0, -0.144, 0.229, 0.109, 0.019, 0.035, 9);
        orb(metal, brown, 0, 0.234, -0.025, 0.339, 0.178, 0.317, 13);
        orb(metal, brown, 0, 0.153, 0.143, 0.314, 0.11, 0.178, 11);
        orb(metal, 0x77_67_47, 0, 0.201, 0.317, 0.033, 0.052, 0.026, 7);
    });

    for (const s of sides) {
        builder.drum(metal, coal, s * 0.812, 0.106, 1.239, 0.172, 0.161, 0.148, 7);

        builder.drum(
            builder.lamp,
            builder.light(0xff_e6_bd),
            s * 0.812,
            0.187,
            1.239,
            0.126,
            0.041,
            0.127,
            9,
        );
    }
};

const forestStage = builder => {
    const {matte, metal, box} = builder;
    box(matte, walnut, 0, 0.139, -1.082, 9.174, 0.899, 5.324);

    for (let i = 0; i < 21; i++) {
        box(matte, pine, 0, 0.578, 1.48 - i * 0.248, 9.233, 0.074, 0.236);
    }

    for (const s of sides) {
        const x = s * 4.426;

        for (const z of [-3.483, 1.347]) {
            box(metal, coal, x, 2.307, z, 0.18, 4.632, 0.181);
        }

        box(metal, coal, x, 4.347, -0.887, 0.191, 0.176, 6.239, 0, -0.087);
        box(matte, coal, s * 3.817, 1.198, 0.782, 0.598, 1.243, 0.654);

        for (const y of [0.863, 1.305]) {
            builder.orb(metal, 0x17_17_19, s * 3.817, y, 1.107, 0.203, 0.203, 0.049, 11);
        }

        for (let i = 0; i < 8; i++) {
            box(matte, pine, x, 2.348, -3.246 + 0.267 * i, 0.103, 3.54, 0.168);
        }
    }

    for (let i = 0; i < 49; i++) {
        box(matte, i % 4 ? pine : walnut, (i - 24) * 0.187, 2.298, -3.493, 0.158, 3.623, 0.121);
    }

    box(matte, 0x45_54_48, 0, 2.585, -3.378, 6.41, 2.187, 0.135);

    buildChannelLetters(
        builder,
        'ПАПАНИНСКАЯ ДАЧА',
        0,
        2.862,
        -3.213,
        5.361,
        0.421,
        white,
        coal,
        0.062,
    );

    buildChannelLetters(
        builder,
        'ПАРКИ КОРОЛЁВА',
        0,
        2.097,
        -3.209,
        3.073,
        0.226,
        white,
        coal,
        0.034,
    );

    box(metal, coal, 0, 4.396, -0.94, 9.858, 0.176, 6.171, 0, -0.087);

    for (let i = 0; i < 5; i++) {
        box(metal, coal, (i - 2) * 1.631, 4.246, 1.379, 0.339, 0.364, 0.326, 0, 0.527);

        box(
            builder.lamp,
            builder.light(0xff_e4_ad),
            (i - 2) * 1.631,
            4.102,
            1.491,
            0.279,
            0.268,
            0.127,
            0,
            0.527,
        );
    }

    for (let i = 0; i < 4; i++) {
        box(matte, walnut, -3.018, 0.477 - 0.158 * i, 1.749 + i * 0.338, 1.754, 0.163, 0.369);
    }
};

export const buildPapaninPark = site => {
    const f = createSiteFrame(papaninParkOrigin.x, papaninParkOrigin.z);

    const place = ([x, z, a], fn, far, extent) =>
        site(createSiteFrame(...f.at(x, z), a), fn, far, extent);

    place(papaninTeaHousePosition, buildDachaCafe, 512, 13);
    place(papaninBustPosition, explorer, 239, 3);
    place(papaninStagePosition, forestStage, 362, 7);
    place(papaninMainGate, p => buildPapaninParkGate(p, false), 221, 7);
    place(papaninParkingGate, p => buildPapaninParkGate(p, true), 296, 12);

    for (const q of papaninCabins) {
        place(q, p => buildPapaninParkCabin(p), 264, 5);
    }

    place(papaninRangerHut, p => buildPapaninParkCabin(p, true), 294, 3);
    place(papaninPlayTower, buildDoubleSlideTower, 398, 21);
    place(papaninToddlerArea, buildToddlerPlayground, 246, 14);

    for (const q of papaninTableTennisPositions) {
        place(q, buildTableTennisTable, 153, 3);
    }

    place(papaninFitnessArea, buildPapaninExerciseEquipment, 193, 7);

    for (const q of papaninSwingPositions) {
        place(q, buildWoodenSwings, 222, 6);
    }

    place(papaninChessArea, buildPapaninChessBench, 154, 5);

    for (const q of papaninDecks) {
        place(q, p => buildPapaninPergola(p), 274, 5);
    }

    place(papaninRestArea, p => buildPapaninPergola(p, true), 257, 5);
    place(papaninDogRun, buildPapaninDogRun, 194, 25);
    const groups = new Map();

    for (const [x, z, a] of papaninParkLights) {
        const u = Math.round(x / 85) * 85;
        const v = Math.round(z / 85) * 85;
        const key = u + v * 1000;

        if (!groups.has(key)) {
            groups.set(key, {u, v, rows: []});
        }

        groups.get(key).rows.push([x - u, z - v, a]);
    }

    for (const {u, v, rows} of groups.values()) {
        place(
            [u, v, 0],
            builder => {
                for (const [x, z, a] of rows) {
                    builder.pose(x, builder.ground(x, z), z, a, () =>
                        buildPapaninParkLamp(builder),
                    );
                }
            },
            247,
            62,
        );
    }
};
