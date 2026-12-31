import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {school12Origin} from './school-12-plan.js';

export const gymnasiumEntrance = -2.347;
export const gymnasiumGate = 77.45;
export const gymnasiumPosts = [-3.608, -2.323, 2.273, 3.664];
export const gymnasiumFlags = [39.126, 41.331, 43.536];
export const gymnasiumExits = [-22.874, -10.644, 27.18];

export const gymnasiumStairs = {
    landing: 4.371,
    upper: 9,
    lower: 4,
    rise: 0.146,
    landingStep: 1.824,
    tread: 0.361,
};

const {landing, upper, lower, landingStep, tread} = gymnasiumStairs;
export const gymnasiumRun = landing + (upper + lower - 2) * tread + landingStep;
export const gymnasiumFront = 27.138;
export const gymnasiumRear = -27.121;

const prepareGymnasiumStreet = (cityData, {estate, apron, frame, entry, path, kerb}) => {
    const f = frame(...school12Origin);
    const {plantedBed, tree} = estate(f);
    const walk = createPromenadeLayout(cityData, 97_198);
    const lane = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    entry(771, 1, 206.286, 216.047);
    entry(771, 1, 258.326, 280.394);
    lane(3.802, -111.552, 12.541, -101.802);
    lane(4.057, -175.92, 10.104, -153.875);

    kerb(
        f,
        [
            [4.151, -153.918],
            [10.136, -153.898],
            [10.136, -175.943],
            [4.29, -175.989],
        ],
        0.124,
    );

    path(f, 7.284, -54.196, 8.568, -86.721, 1.874);
    path(f, 8.568, -86.721, 8.819, -132.534, 1.931);
    path(f, 8.819, -132.534, 8.641, -147.15, 1.946);
    path(f, 8.641, -147.15, 5.15, -150.953, 1.864);
    walk(f, 8.612, -88.185, 8.819, -132.163, 2);

    for (let i = 0; i < 17; i++) {
        const z = -70.313 - i * 4.881;
        plantedBed(-9.313, z, 1.114 + 0.383 * Math.cos(i), 2, 3.364);

        if (z < -111.17 || z > -101.323) {
            plantedBed(10.506, z, 1.099 + 0.211 * Math.cos(i), 2, 2.797);

            if (i % 4 === 0) {
                tree(5.862, z, 14.861 + 1.543 * Math.cos(i), 0);
            }
        }
    }
};

export const placeGymnasiumCars = (park, frame) => {
    const f = frame(...school12Origin);

    for (let i = 0; i < 8; i++) {
        const a = i === 4 ? -1.533 : 1.56;

        park(
            ...f.at(7.16 + 0.143 * Math.cos(i), -155.424 - i * 2.7),
            f.a + a + 0.036 * Math.sin(i),
            false,
            -0.02,
            true,
        );
    }
};

export const gymnasiumPitch = [-2793.85, -1864, -0.01412335];
const goalLine = 17.76;
const touchLine = 8.877;

export const gymnasiumBoards = [
    [0, -touchLine, goalLine * 2, 0],
    [goalLine, 0, touchLine * 2, Math.PI * 0.5],
    [-goalLine, 0, touchLine * 2, Math.PI * 0.5],
    [-16.59, touchLine, 2.34, 0],
    [2.508, touchLine, 30.504, 0],
];

const plantGymnasiumYard = ({plantedBed, tree, bench}) => {
    const x = gymnasiumEntrance;

    for (const [u, z, h] of [
        [-11.717, 35.181, 9.78],
        [6.911, 35.661, 11.474],
        [9.682, 41.113, 8.012],
        [-9.849, 52.513, 6.879],
    ]) {
        tree(u, z, h, 4);
    }

    for (let i = 0; i < 12; i++) {
        const z = 40.823 + 2.983 * i;
        plantedBed(x + 5.947, z, 0.733 + 0.216 * Math.cos(1.331 * i), 2, 2.242);

        if (i > 2) {
            plantedBed(x - 5.927, z, 1.061 + 0.382 * Math.cos(i), 2, 3.128);
        }
    }

    for (let i = 0; i < 10; i++) {
        const u = 10.444 + 3.213 * i;
        plantedBed(u, 29.011, 0.817 + 0.217 * Math.cos(i), 2, 2.176);

        if (i % 3 === 0) {
            bench(u, 33.853, Math.PI);
        }
    }

    for (let i = 0; i < 9; i++) {
        const u = -14.711 - i * 3.039;
        plantedBed(u, 37.437, 1.266 + 0.349 * Math.cos(i), 2, 2.147);

        if (i % 2 === 0) {
            tree(u, 34.806, 14.124 + 4.53 * Math.cos(i), i % 4 ? 6 : 0);
        }
    }

    for (let i = 0; i < 12; i++) {
        const u = -57.938 + i * 8.796;
        const h = 13.021 + Math.sin(i * 1.214) * 4.317;
        const k = i % 3 === 0 ? 6 : 0;

        if (u > -44.3) {
            tree(u, -40.325 + Math.sin(i) * 2.662, h, k);
            tree(u + 1.937, -55.746 + Math.cos(i) * 3.519, h + 1.24, k);
            tree(u, -64.119 + Math.sin(i * 1.774) * 2.604, h + 1.35, 0);
            tree(u + 4.19, -49.274 + 2.513 * Math.sin(i), h + 2.363, i % 2 ? 0 : 6);

            plantedBed(u, -48.171, 1.824 + 0.251 * Math.sin(i), 2, 4.136);
        }

        if (u > x + 8.8 || u < x - 9.719) {
            tree(u, 68.179 + 3.363 * Math.cos(i), h + 2.835, k);
            tree(u + 2.748, 56.766 + Math.sin(i) * 4.156, h, 0);
            tree(u, 74.106 + Math.cos(i) * 1.349, h + 4.186, i % 3 ? 6 : 0);
        }

        if (u > 12) {
            tree(u + 1.24, 44.484 + Math.sin(i) * 5.427, h + 1.416, k);
        }
    }

    for (let i = 0; i < 12; i++) {
        const z = -29.463 + 6.713 * i;
        tree(-53.794 + 2.344 * Math.cos(i), z, 13.889 + 4.874 * Math.sin(i), i % 3 === 0 ? 6 : 0);
        plantedBed(-56.733, z + 2.962, 1.376, 2, 2.714);
    }

    for (const [u, z] of [
        [23.369, 1.692],
        [31.778, -3.873],
        [13.487, -4.136],
        [-31.142, -2.995],
    ]) {
        tree(u, z, 11.368 + Math.sin(u) * 2.325, 0);
        plantedBed(u - 1.482, z + 0.722, 1.542, 2, 3.018);
    }
};

export const prepareGymnasium11 = (cityData, helpers) => {
    const {estate, block, glow, apron, path, kerb} = helpers;
    const {f, railing, plantedBed, tree, bench} = estate(2625);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    const walk = createPromenadeLayout(cityData, 97_237);

    const gate = gymnasiumGate,
        wall = gymnasiumFront,
        x = gymnasiumEntrance;

    prepareGymnasiumStreet(cityData, helpers);
    pave(x - 3.828, wall + 4.062, x + 3.831, gate + 3.586);
    pave(x - 7.334, wall - 0.186, x + 7.328, wall + 5.036);
    pave(x - 4.697, wall + 3.765, x + 4.832, wall + gymnasiumRun + 0.484);
    pave(-45.139, wall + 15.427, x - 2.85, wall + 19.811);
    pave(-45.139, 11.021, -40.961, wall + 18.241);
    pave(-44.793, 8.118, -41.643, 13.114);
    pave(-42.316, 7.832, -8.41, 12.687);
    pave(-17.829, 3.285, -8.41, 13.751);
    pave(-16.369, 5.714, -4.221, 11.47);
    block(f, x, wall + landing * 0.5, 13.73, landing, 1.898);
    block(f, x, wall + (gymnasiumRun + landing) * 0.5, 8.213, gymnasiumRun - landing, 1.577);

    for (const z of gymnasiumFlags) {
        block(f, x + 4.924, z, 0.128, 0.137, 11.683, 'rail');
    }

    for (const dx of [-1.184, 1.184]) {
        glow(f, x + dx, wall + 1.437, 4.418);
    }

    for (const side of [-1, 1]) {
        const y = x + side * 3.871;

        if (side < 0) {
            kerb(
                f,
                [
                    [y, 38.47],
                    [y, 41.233],
                    [y - 0.588, 42.014],
                    [y - 2.882, 42.516],
                    [-40.066, 42.516],
                ],
                0.134,
            );

            kerb(
                f,
                [
                    [-43.308, 47.002],
                    [y - 2.578, 47.002],
                    [y - 0.673, 47.596],
                    [y, 49.17],
                    [y, 77.215],
                ],
                0.13,
            );
        } else {
            kerb(
                f,
                [
                    [y, 38.421],
                    [y, 77.143],
                ],
                0.131,
            );
        }
    }

    walk(f, x + 2.936, 39.61, x + 2.936, 70.488, 2);
    walk(f, x - 5.892, 44.569, -41.114, 44.569, 1);
    const pitch = helpers.frame(...gymnasiumPitch);

    for (const [u, v, w, a] of gymnasiumBoards) {
        block(pitch, u, v, w, 0.149, 3.519, 'rail', a);
    }

    path(f, -44.663, 9.738, -42.438, -29.581, 1.927);
    path(f, -42.438, -29.581, -42.34, -35.261, 1.966);
    path(f, -42.34, -35.261, -45.671, -35.31, 1.914);
    path(f, -42.34, -32.873, 40.092, -32.873, 1.992);
    path(f, 40.092, -32.873, 40.092, 9.414, 1.793);
    path(f, 40.092, 9.414, 44.192, 13.245, 1.779);
    path(f, 44.192, 13.245, 44.192, 32.276, 1.882);
    path(f, 44.192, 32.276, 5.261, 32.276, 1.836);

    for (const u of gymnasiumExits) {
        block(f, u, gymnasiumRear - 1.026, 2.494, 2.137, 0.753);
        pave(u - 1.561, -33.655, u + 1.56, gymnasiumRear + 0.182);
        glow(f, u, gymnasiumRear - 0.611, 2.935);
    }

    walk(f, -17.35, -32.842, 30.454, -32.842, 1);
    cityData.replacedFences.add(292);
    const edge = (a, b, u, v) => railing(a, b, u, v, 0x52_3e_32, 1.821, 13);
    edge(50.4, -83.23, 50.34, 77.41);
    edge(50.34, 77.41, x + gymnasiumPosts.at(-1), gate);
    edge(x + gymnasiumPosts[0], gate, -62.1, 77.72);
    edge(-62.1, 77.72, -65.29, -69.46);
    edge(-65.29, -69.46, 50.4, -83.23);

    for (const u of gymnasiumPosts) {
        block(f, x + u, gate, 0.171, 0.187, 2.259, 'rail');
    }

    block(f, x - 0.025, gate, 4.581, 0.097, 1.909, 'rail');
    plantGymnasiumYard({plantedBed, tree, bench});
};
