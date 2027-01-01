import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const cornerHouses = [2430, 2431, 2432, 2433];
export const porchOffset = 5.771;
export const sideOffset = -3.702;
export const porchDepth = 0.792;

export const cellarEntrances = [
    [-8.156, 0.716, 3.789, 1.516, 2.575],
    [4.765, 0.814, 3.306, 1.713, 1.889],
];

export const gardenTerraces = new Map([
    [2431, {edge: 4, x: -11.167, w: 7.813, d: 1.757, stair: -12.729, hasPosts: false}],
    [2432, {edge: 5, x: 13.002, w: 7.139, d: 1.914, stair: 12.668, hasPosts: true}],
]);

const approaches = new Map([
    [
        2483,
        [
            [735, 139.148],
            [735, 130.362],
            [735, 125.499],
        ],
    ],
    [
        2430,
        [
            [686, 129.966],
            [686, 120.917],
            [686, 115.184],
        ],
    ],
    [
        2431,
        [
            [688, 56.12],
            [688, 65.674],
            [688, 74.066],
        ],
    ],
    [
        2432,
        [
            [688, 8.982],
            [688, 19.743],
            [688, 27.226],
        ],
    ],
    [
        2433,
        [
            [684, 114.138],
            [684, 124.718],
            [684, 127.883],
        ],
    ],
]);

export const insideDoor = id =>
    id === 2430 || id === 2432 || id === 2483 ? [2, 8.536] : [1, -9.434];

const prepareDoor = (cityData, helpers, building, edge, x, i) => {
    const {block, frame, glow, path} = helpers;
    const f = getCourtyardEdgeFrame(frame, building, edge);
    const [road, d] = approaches.get(building.id)[i];
    const end = cityData.plan.roads[road].at(d);
    const [u, v] = f.local(end.x, end.z);
    const h = porchDepth;
    block(f, x, h * 0.5, 1.856, h, 0.135, 'stone');
    glow(f, x + 0.74, 0.379, 2.589);

    if (i === 1) {
        // в углу дома проход от порога поворачивает по диагонали к проезду
        path(f, x, h + 0.086, x, 1.893, 1.691, 'asphalt');
        path(f, x, 1.891, u, v, 1.691, 'asphalt');
    } else {
        path(f, x, h + 0.091, u, v, 1.756, 'asphalt');
    }
};

export const prepareCornerHouses = (cityData, helpers) => {
    const {frame, block, path} = helpers;

    for (const id of approaches.keys()) {
        const b = cityData.architecture[id];
        const [inner, x] = insideDoor(id);
        prepareDoor(cityData, helpers, b, 1, porchOffset, 0);
        prepareDoor(cityData, helpers, b, inner, x, 1);
        prepareDoor(cityData, helpers, b, 2, sideOffset, 2);

        if (id === 2431) {
            const f = getCourtyardEdgeFrame(frame, b, 2);

            for (const [u, v, w, d, h] of cellarEntrances) {
                block(f, u, v, w, d, h);
            }

            path(f, -10.193, 0.852, -13.496, 0.852, 1.331, 'asphalt');
        }

        const terrace = gardenTerraces.get(id);

        if (terrace) {
            const {edge, x: centre, w, d, stair, hasPosts} = terrace;
            const f = getCourtyardEdgeFrame(frame, b, edge);
            block(f, centre, d * 0.5, w, d, hasPosts ? 1.063 : 0.535, 'stone');
            block(f, stair, d + 0.419, 2.358, 0.872, 0.369, 'stone');
        }
    }
};
