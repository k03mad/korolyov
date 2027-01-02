import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {plantWorksGrove} from './grove-plan.js';

export const worksAxis = [-1000, -1400, 0];
export const shopAxis = [-1081.614, -1392.466, -1.60774];
export const timberHouse = [-1102.42, -1414.16, -1.10547];

export const addWorksPlots = add => {
    const rectangle = (origin, w, d, height, details = {}) => {
        const x = w * 0.5,
            z = d * 0.5;

        add({
            origin,
            loop: [
                [-x, -z],
                [x, -z],
                [x, z],
                [-x, z],
            ],
            kind: 1,
            height,
            ...details,
        });
    };

    rectangle(shopAxis, 17.376, 9.14, 3.456, {
        street: 'Малая Комитетская улица',
        number: '9/14',
        entry: [1231, 709.461],
    });

    rectangle([-1017.025, -1412.592, -0.0121], 13.694, 28.021, 6.617, {
        street: 'Комитетская улица',
        number: '21с1',
        entry: [1217, 77.868],
    });

    rectangle([-1047.81, -1402.707, -0.063], 10.7, 15.361, 3.831);
};

export const wireGate = [
    [-20.93, 13.131],
    [-5.428, 12.261],
];

export const meshRuns = [
    [[-29.039, 13.58], wireGate[0]],
    [
        wireGate[1],
        [7.571, 11.616],
        [24.284, 10.482],
        [38.227, 9.874],
        [52.266, 8.968],
        [54.89, 6.254],
        [53.284, -12.82],
        [51.157, -24.541],
        [50.391, -28.207],
        [38.248, -29.477],
        [23.658, -29.247],
        [5.602, -28.705],
        [-19.722, -28.724],
        [-30.966, -28.914],
    ],
];

export const sheetFence = [
    [-30.966, -28.914],
    [-61.068, -28.861],
    [-62.483, -26.387],
    [-60.895, 12.34],
    [-59.402, 15.318],
    [-29.039, 13.58],
    [-30.966, -28.914],
];

export const cottageGate = [
    [-77.039, -28.856],
    [-76.798, -23.153],
];

export const cottageRuns = [
    [[-77.269, -1.406], [-76.16, -5.511], [-76.544, -14.005], cottageGate[1]],
    [cottageGate[0], [-77.237, -33.857], [-86.59, -33.454]],
];

export const workCabin = [-22.136, 7.199, 5.994, 2.77, -0.079];
export const scrapBin = [1.239, 6.414, 5.753, 2.072, -0.065];

export const stock = [
    [-3.892, -22.413, 4.683, 3.213, 2.711],
    [1.579, -21.027, 4.296, 2.817, 1.843],
    [4.364, -11.484, 3.928, 4.441, 1.838],
    [-7.238, -11.813, 2.853, 4.722, 2.216],
    [-6.001, -5.472, 4.632, 2.711, 1.476],
    [1.694, 1.342, 4.247, 1.761, 2.372],
    [-26.424, 5.917, 2.175, 3.431, 1.901],
];

export const frontRoom = [4.292, 1.591, -Math.PI * 0.5];
export const annex = [1.719, 1.16, 3.743, 2.351];
export const worksTruck = [-4.681, -0.441, 0.053];

// автомобили с разобранным передком на обочине вдоль мастерской
export const repairs = [
    [-3.295, 7.304, 1.534, 1.951, 4.727, 'white'],
    [2.361, 7.383, 1.597, 1.799, 4.083, 'blue'],
    [7.651, 7.317, -1.662, 1.896, 4.624, 'grey'],
    [13.32, 7.171, 1.562, 1.851, 4.12, 'shell'],
];

const shopYard = (cityData, {tiles, frame, block, entry}) => {
    const f = frame(...shopAxis);
    const road = cityData.plan.roads[1231];
    const cover = road.vergeCover;

    const edge = d => {
        const p = road.at(d, road.half - 0.037);
        return f.local(p.x, p.z);
    };

    entry(1231, 1, 690.817, 719.174);
    entry(1231, 1, 671.013, 678.968);

    tiles(
        f,
        [
            [-9.172, 4.474],
            [8.982, 4.415],
            [10.033, 5.427],
            [10.487, 7.081],
            edge(697.918),
            edge(704.478),
            edge(717.896),
            [-9.339, 7.874],
        ],
        'earth',
        -0.025,
        cover,
    );

    for (const [x, z, a, w, l, type] of repairs) {
        block(f, x, z, w, l, type === 'white' ? 1.741 : 1.518, 'car', a);
    }
};

const paveWorks = (cityData, f, {entry, tiles}) => {
    const road = cityData.plan.roads[1217];
    const cover = road.vergeCover;

    const edge = d => {
        const p = road.at(d, road.half - 0.042);
        return f.local(p.x, p.z);
    };

    entry(1217, 1, 70.071, 86.393);

    tiles(
        f,
        [
            [-24.489, -26.666],
            [-7.117, -26.147],
            [2.931, -21.611],
            [7.976, -13.12],
            [7.622, -1.167],
            [5.733, 8.565],
            [-5.263, 12.391],
            edge(70.051),
            edge(86.435),
            [-21.191, 13.226],
            [-27.826, 11.782],
            [-28.677, -2.116],
        ],
        'clearing',
        -0.028,
        cover,
    );

    tiles(
        f,
        [[-46.891, 14.693], [-34.968, 13.953], edge(99.864), edge(111.86)],
        'earth',
        -0.027,
        cover,
    );

    tiles(f, [[39.816, 9.875], [53.047, 9.103], edge(10.98), edge(25.447)], 'earth', -0.027, cover);

    tiles(
        f,
        [
            [-76.977, -29.212],
            [-73.691, -30.659],
            [-73.472, -21.679],
            [-76.857, -23.097],
            [-95.161, -16.932],
            [-99.039, -17.869],
            [-96.823, -20.967],
        ],
        'clearing',
        -0.027,
        cover,
    );
};

export const prepareWorks = (cityData, helpers) => {
    const {estate, frame, block} = helpers;
    const {roads} = cityData.plan;
    const f = frame(...worksAxis);
    roads[1217].greenRight = [0, 156.467];
    roads[1231].greenLeft = [669.138, roads[1231].length];
    roads[1231].greenRight = [669.138, roads[1231].length];
    const cover = new Map();
    roads[1217].vergeCover ??= cover;
    roads[1231].vergeCover = cover;

    for (const pts of meshRuns) {
        addFenceColliders(f, block, pts, 1.604);
    }

    for (const pts of [wireGate, ...cottageRuns, cottageGate]) {
        addFenceColliders(f, block, pts, 1.815);
    }

    addFenceColliders(f, block, sheetFence, 1.578);
    const cottage = frame(...timberHouse);
    const porch = frame(...cottage.at(frontRoom[0], frontRoom[1]), cottage.a + frontRoom[2]);
    block(porch, ...annex, 3.114);
    block(porch, -1.108, 0.737, 1.891, 1.513, 2.381);
    block(porch, -1.116, 2.021, 1.438, 0.908, 0.399);

    for (const item of [workCabin, scrapBin]) {
        const [x, z, w, l, a] = item;
        block(f, x, z, w, l, item === workCabin ? 2.54 : 1.518, 'wall', a);
    }

    for (const [x, z, w, l, h] of stock) {
        block(f, x, z, w, l, h);
    }

    block(f, worksTruck[0], worksTruck[1], 2.23, 6.248, 2.695, 'car', worksTruck[2]);
    shopYard(cityData, helpers);
    paveWorks(cityData, f, helpers);
    plantWorksGrove(estate(f));

    for (const prev of [cover, roads[1217].vergeCover]) {
        for (const [i, t] of prev) {
            if (!cityData.plantingCover.has(i)) {
                cityData.plantingCover.set(i, t);
            }
        }
    }
};

export const parkWorksVisitors = (park, frame, first = false) => {
    const f = frame(...worksAxis);

    if (first) {
        park(...f.at(-41.35, 15.59), -1.611, false, -0.046, true);
        return;
    }

    for (const [x, z, a] of [
        [49.489, 10.596, -1.624],
        [43.136, 10.956, 1.518],
        [-95.239, 18.212, -1.617],
        [-101.417, 18.537, -1.605],
    ]) {
        park(...f.at(x, z), a, false, -0.049, true);
    }
};
