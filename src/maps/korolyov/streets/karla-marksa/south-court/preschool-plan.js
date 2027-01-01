import {stationYard} from '../station-yard-plan.js';

import {prepareCornerPlayground} from './corner-playground-plan.js';
import {prepareSchoolSite} from './school-site.js';

export const marksa12Steps = [
    [3, 1.796],
    [2, 1.416],
    [2, 1.429],
    [4, 2.117],
];

// въезд южнее дома 12 приводит на две тупиковые стоянки
export const alignPreschoolParking = links => {
    const main = links[638];
    const last = main[6].pop();
    const turn = [-29_979, -8124];
    main[5].splice(20, 0, ...turn);
    main[6].push(10, last + 1);
    const fork = [-30_358, -8175];

    links.push(
        [
            0,
            0,
            45,
            1,
            0,
            [...turn, -30_161, -8150, -30_289, -8165, ...fork, -30_513, -8193],
            [0, 3, 4],
        ],
        [0, 0, 45, 1, 0, [...fork, -30_385, -7985, -30_590, -8010], [0, 2]],
    );
};

export const placePreschoolCars = (park, frame) => {
    const f = frame(...stationYard);
    const car = (x, z, turn) => park(...f.at(x, z), f.a + turn, false, -0.017, true);

    for (const [x, z, angle] of [
        [104.41, 256.772, 0.015],
        [107.872, 256.699, 3.126],
        [110.889, 256.597, -0.041],
        [115.189, 256.782, 3.123],
        [118.104, 256.831, 0.036],
        [128.847, 257.388, -1.532],
        [135.041, 257.591, 1.593],
        [141.072, 257.757, -1.561],
        [121.604, 273.667, 3.111],
        [121.138, 279.527, 0.092],
        [103.789, 286.554, 0.004],
        [107.001, 286.655, 3.202],
        [111.726, 286.616, 3.138],
    ]) {
        car(x, z, angle);
    }
};

const prepareParking = (cityData, {entry, apron}, f) => {
    const road = cityData.plan.roads[638];
    const lane = cityData.plan.roads[3164];
    const turn = road.crosses.find(j => j.node.edges.some(e => e.road === lane));
    // сохраняем прежний шаг деревьев и стихийной парковки вдоль улицы
    road.vergeJunctions = road.vergeJunctions.filter(j => j.d !== turn.d);
    entry(638, 1, turn.d - 3.719, turn.d + 3.719);

    for (const bounds of [
        [101.211, 253.965, 121.899, 264.52],
        [124.905, 255.512, 145.271, 263.773],
        [111.113, 264.185, 126.298, 281.743],
        [96.005, 278.259, 122.882, 289.061],
    ]) {
        apron(f, ...bounds, -0.024, cityData.plantingCover);
    }
};

const prepareMarksaEntrances = (cityData, {estate, path, block, glow}) => {
    const {w, l} = cityData.architecture[2402];
    const {f, plantedBed, tree} = estate(2402);
    const face = l * 0.5;
    const walk = 17.043;
    path(f, -37.197, walk, 44.629, walk, 2.598, 'asphalt');

    for (const [i, [steps, end]] of marksa12Steps.entries()) {
        const x = ((i - 1.5) * w) / 4;
        block(f, x, face + end * 0.5, 1.946, end, steps * 0.143, 'stone');
        path(f, x, face + end + 0.086, x, walk, 1.961, 'asphalt');
        glow(f, x, face + 0.36, steps * 0.143 + 2.18);

        for (const dir of [-1, 1]) {
            for (let j = 0; j < 4; j++) {
                plantedBed(
                    x + dir * (1.862 + j * 1.628),
                    14.691 + 0.217 * Math.cos(j),
                    1.432 + 0.33 * Math.sin(j + dir),
                    2,
                );
            }

            tree(
                x + dir * 4.119,
                12.137 + 0.449 * Math.sin(x),
                10.272 + 2.607 * Math.sin(i + dir),
                0,
                true,
            );
        }
    }
};

export const preparePreschoolGrounds = (cityData, helpers) => {
    const {estate, frame} = helpers;
    const yard = estate(frame(...stationYard));
    prepareParking(cityData, helpers, yard.f);
    prepareMarksaEntrances(cityData, helpers);
    prepareSchoolSite(cityData, helpers, yard);
    prepareCornerPlayground(cityData, helpers);

    for (const [x, z, k = 0] of [
        [151.827, 190.7],
        [151.742, 196.884],
        [151.577, 205.533, 6],
        [151.303, 219.925],
        [150.882, 227.817],
        [150.413, 236.247],
        [150.292, 251.634],
        [146.724, 198.947],
        [146.643, 224.795],
        [146.504, 241.302],
        [135.513, 253.983, 6],
        [115.619, 193.216],
        [114.588, 200.802],
        [116.488, 209.807],
        [116.06, 217.816],
        [108.157, 264.917],
        [96.237, 259.511],
        [102.578, 270.799, 6],
    ]) {
        yard.tree(x, z, 12.109 + 3.038 * Math.sin(z), k, true);
    }

    for (let i = 0; i < 20; i++) {
        yard.plantedBed(
            146.824 + 0.072 * Math.cos(i),
            189.439 + 3.086 * i,
            1.301 + 0.427 * Math.cos(i * 0.683),
            2,
        );
    }
};
