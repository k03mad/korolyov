import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {prepareSchoolCrossings} from './school-crossings.js';

export const gardenOrigin = [-2927.415, -1674.84, -0.026];

export const panelHouses = [
    {
        id: 2580,
        turn: Math.PI,
        tint: 0xe9_ce_87,
        base: 0x9e_49_45,
        doors: [6, 5, 4, 4],
        reach: 14.81,
    },
    {
        id: 2578,
        turn: Math.PI,
        tint: 0xe4_c8_83,
        base: 0x90_45_37,
        doors: [2, 2, 2, 2],
        reach: 11.92,
    },
    {id: 2579, turn: 0, tint: 0xe7_dc_b9, base: 0xbe_8e_79, doors: [2, 2, 1, 1], reach: 14.72},
    {
        id: 2577,
        turn: Math.PI,
        tint: 0xdf_c6_78,
        base: 0x9c_5e_40,
        doors: [2, 2, 1, 1],
        reach: 12.74,
    },
];

export const gardenDoors = (house, b) =>
    house.doors.map((count, i) => [(i - 1.5) * b.w * 0.25, count, 1.148 + 0.326 * (count - 1)]);

export const officeDoor = 3.615;
export const officeRear = 14.665;
export const officeSide = -2.271;

export const addRitmWorkshop = add => {
    add({
        origin: gardenOrigin,
        loop: [
            [60.995, 69.134],
            [47.552, 69.134],
            [47.552, 59.918],
            [60.995, 59.918],
        ],
        kind: 7,
        height: 3.734,
    });
};

const planPanelCourts = (cityData, {estate, block, glow, apron, path}) => {
    const stroll = createPromenadeLayout(cityData, 6374);

    for (const house of panelHouses) {
        const {id, turn, reach} = house;
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, turn);
        const v = b.l * 0.5;
        const edge = v + reach;
        const aisle = v + 3.839;
        const west = id === 2578 || id === 2577;
        const pave = (x, z, u, d) => apron(f, x, z, u, d, -0.024, cityData.plantingCover);
        path(f, -b.w / 2 - 7.386, aisle, b.w / 2 + 6.076, aisle, 1.719);

        if (id === 2580 || id === 2577) {
            stroll(f, -31.068, aisle, 30.246, aisle, 2);
        }

        for (const [i, [x, count, run]] of gardenDoors(house, b).entries()) {
            block(f, x, v + 0.555, 2.079, 1.123, 2.496 + count * 0.157);

            if (count > 1) {
                block(f, x, v + (run + 1.092) * 0.5, 2.094, run - 1.087, 0.147 * (count - 1));
            }

            glow(f, x, v + 0.649, 2.376 + count * 0.157);
            pave(x - 1.181, v - 0.13, x + 1.181, aisle + 0.118);
            path(f, x, aisle, x + (i === 0 ? -0.63 : 0.223), edge, 1.616);

            if ((i + id) % 2 !== 1) {
                bench(x - 3.927, aisle - 1.58);
            }

            for (const s of [-1, 1]) {
                plantedBed(x + s * 2.235, v + 1.279, 1.172, 2, 1.946);
                plantedBed(x + s * 5.221, v + 1.647, 1.544, 2, 2.582);

                if (!west || s === -1) {
                    tree(
                        x + s * 5.108,
                        aisle + 2.921,
                        12.282 + 3.61 * Math.cos(i + s + id),
                        i === 1 ? 6 : 0,
                    );
                }

                if (!west) {
                    tree(x + s * 3.017, edge - 4.1, 14.92 + Math.cos(i + id), s > 0 ? 6 : 2);
                }
            }

            if (i !== 3) {
                const m = x + b.w * 0.125;

                if ((i + id) % 2) {
                    pave(m - 3.227, edge - 6.327, m + 3.227, edge - 0.461);
                } else {
                    tree(m, edge - 5.775, 14.837, 2);
                    plantedBed(m, edge - 4.371, 1.632, 2, 2.793);
                }
            }
        }

        for (let i = 0; i < 16; i++) {
            const x = ((i - 7.5) * b.w) / 16;
            plantedBed(x, -v - 1.384, 1.92 + 0.323 * Math.cos(i), 2, 3.187);

            if (i % 2 !== 0) {
                tree(
                    x,
                    -v - 3.278 + Math.cos(i + id),
                    13.1 + 3.118 * Math.sin(i + id),
                    i % 3 === 0 ? 6 : 0,
                );
            }

            if (west) {
                tree(
                    x + Math.sin(i),
                    -v - 8.74 + 0.875 * Math.sin(i * 1.61),
                    13.86 + 3.516 * Math.cos(i * 2.7),
                    i % 3 === 0 ? 6 : 0,
                );

                tree(
                    x - 0.645,
                    -v - 16.343 + Math.cos(i * 0.667) * 2.262,
                    11.326 + 3.347 * Math.sin(i * 1.7),
                    i % 2 === 0 ? 0 : 2,
                );

                plantedBed(x, -v - 9.418, 1.241, 2, 1.578);
            }
        }

        for (const s of [-1, 1]) {
            for (const x of [-4.732, 1.14, 4.876]) {
                tree(
                    s * (b.w * 0.5 + 2.937),
                    x,
                    12.805 + 2.834 * Math.cos(x * 3.076),
                    x < 0 ? 6 : 0,
                );

                plantedBed(s * (b.w * 0.5 + 2.004), x + 0.635, 1.323, 2, 1.768);
            }
        }
    }
};

const planOffice = (cityData, {estate, block, glow, path, apron}) => {
    const {f, tree, plantedBed, railing} = estate(2531);
    const v = cityData.architecture[2531].l * 0.5;
    const r = cityData.architecture[2531].w * 0.5;
    const pave = (x, z, u, d) => apron(f, x, z, u, d, -0.024, cityData.plantingCover);

    for (const [s, z] of [
        [-1, officeDoor],
        [1, officeSide],
    ]) {
        block(f, s * (r + 1.075), z, 2.152, 2.739, 3.349);
        glow(f, s * (r + 0.795), z, 2.961);
    }

    block(f, officeRear, -v - 1.075, 2.757, 2.152, 3.164);
    glow(f, officeRear, -v - 0.839, 2.785);
    pave(-r - 4.794, officeDoor - 2.162, -r + 0.052, v + 3.228);
    pave(officeRear - 1.66, -v - 6.688, officeRear + 1.78, -v + 0.139);
    path(f, -r - 3.171, v + 2.811, r + 4.074, v + 2.811, 1.988);
    path(f, -r - 3.171, v + 2.811, -r - 3.171, v + 9.665, 2.523);
    path(f, r + 4.074, v + 2.811, r + 4.162, 21.849, 2.478);
    pave(r - 0.031, -v - 7.742, r + 5.183, v + 3.286);
    pave(officeRear - 4.323, -v - 9.469, r + 4.571, -v - 4.183);
    pave(16.221, -v - 17.211, 27.522, -v - 6.411);
    // low white ironwork and a pair of white gateposts at the southern end
    const rail = (x, z, u, d) => railing(x, z, u, d, 0xd4_d5_cc, 1.031);
    rail(-r - 1.413, v + 1.511, r + 0.421, v + 1.511);
    rail(-r - 4.912, v + 1.511, -r - 4.912, -v - 1.138);
    rail(-r - 4.912, -v - 1.138, officeRear - 6.527, -v - 1.138);

    for (const x of [-r - 4.942, -r - 1.323]) {
        block(f, x, v + 1.507, 0.29, 0.298, 1.733);
    }

    rail(r + 0.421, v + 1.511, r + 1.107, v + 1.511);

    for (const x of [r + 1.169, r + 4.694]) {
        block(f, x, v + 1.548, 0.354, 0.338, 1.879);
    }

    for (let i = 0; i < 17; i++) {
        const x = (i - 8) * 3.687;

        if (i !== 0) {
            plantedBed(x, v + 1.336, 1.733 + 0.478 * Math.cos(i), 2, 3.638);

            if (i % 3 === 1) {
                tree(x, v + 1.958, 11.13 + 3.83 * Math.cos(i * 3.039), 0);
            }
        }

        if (i % 2 === 0 && Math.abs(x - officeRear) > 2.913) {
            tree(x, -v - 2.633, 12.336 + 1.957 * Math.sin(i), i % 3 === 0 ? 6 : 0);
            plantedBed(x, -v - 2.537, 1.686, 2, 3.83);
        }
    }
};

export const prepareKomsomolskayaYards = (cityData, helpers) => {
    const {estate, frame, apron, entry, path, kerb} = helpers;
    const f = frame(...gardenOrigin);
    const {tree, plantedBed} = estate(f);
    planPanelCourts(cityData, helpers);
    planOffice(cityData, helpers);
    prepareSchoolCrossings(cityData, helpers);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    // the pocket by the school extends to the corner of the birch walk
    pave(-9.958, -14.921, -2.678, -2.749);
    entry(771, -1, 80.896, 93.226);

    kerb(
        f,
        [
            [-3.549, -2.708],
            [-8.964, -2.708],
            [-9.897, -3.636],
            [-9.989, -14.041],
            [-8.822, -14.992],
            [-3.526, -14.992],
        ],
        0.166,
    );

    pave(2.893, 4.224, 9.282, 17.392);
    entry(771, 1, 60.679, 74.113);
    pave(3.097, 56.605, 6.382, 77.316);
    entry(771, 1, 1.042, 21.072);
    path(f, -8.067, 78.33, -8.392, 2.036, 1.647);
    path(f, -8.392, 2.036, -4.562, 1.74, 1.644);
    path(f, -10.984, -1.669, -10.862, -58.158, 1.683);
    path(f, -10.862, -58.158, -9.769, -84.23, 1.552);

    for (let i = 0; i < 32; i++) {
        const z = 5.386 + i * 2.182;
        plantedBed(-5.726, z, 1.815 + 0.17 * Math.sin(i), 2, 2.814);

        if (i % 4 === 0) {
            tree(-6.112, z, 12.429 + 2.687 * Math.cos(i), 0);
        }

        plantedBed(-45.891, z, 1.134, 2, 2.257);
    }

    for (let i = 0; i < 26; i++) {
        const z = -18.253 - i * 2.225;

        if (Math.abs(z + 25.696) > 3.313) {
            plantedBed(-6.453, z, 1.741 + 0.28 * Math.sin(i), 2, 2.49);

            if (i % 4 === 0) {
                tree(-7.594, z, 11.268 + 3.736 * Math.sin(i), i % 3 ? 0 : 6);
            }
        }
    }

    for (let i = 0; i < 8; i++) {
        const z = 19.497 + 4.533 * i;
        plantedBed(6.817, z, 1.66, 2, 3.826);
        tree(6.547, z + 1.386, 11.832 + 3.632 * Math.sin(i), i % 3 ? 0 : 6);
    }

    for (let i = 0; i < 11; i++) {
        for (let j = 0; j < 8; j++) {
            const x = 42.337 + i * 5.622 + 1.774 * Math.cos(1.37 * j);
            const z = 2.914 + j * 9.471 + 1.639 * Math.sin(1.46 * i);

            if (x < 62.332 && z > 57.932 && z < 70.679) {
                continue;
            }

            tree(x, z, 11.752 + 4.845 * Math.sin(i + j * 2.718), j % 4 === 0 ? 6 : 0);

            if ((i + j) % 3 === 0) {
                plantedBed(x - 0.627, z + 0.899, 1.833, 2, 2.811);
            }
        }
    }
};

export const placeKomsomolskayaYardCars = (park, frame) => {
    const f = frame(...gardenOrigin);

    for (const [x, z, a] of [
        [-6.659, -5, 1.591],
        [-6.659, -7.739, -1.54],
        [-6.659, -10.933, 1.537],
        [6.231, 11.493, -1.562],
        [6.205, 14.843, 1.593],
        [5.53, 61.887, 0.012],
        [5.641, 69.148, 3.129],
        [5.463, 75.041, 0.098],
        [-38.318, 61.562, 0.067],
        [-38.561, 44.521, 3.205],
        [-38.312, -60.26, -0.026],
        [-38.236, -40.862, 0.027],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.024, true);
    }
};
