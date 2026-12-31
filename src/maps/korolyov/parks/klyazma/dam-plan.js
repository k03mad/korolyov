import {prepareConstructionSite} from '../../../../city/infrastructure/construction/site-plan.js';

export const rechnayaEarthworks = {
    origin: [1860.6, -2448, 0.332744],
    fences: [
        {
            tint: 0x29_54_49,
            high: 2.05,
            points: [
                [5.87, 89.93],
                [5.87, 15.23],
                [8.46, 13.04],
                [11.3, 12.58],
            ],
        },
        {
            tint: 0x23_57_47,
            high: 2.01,
            points: [
                [11.3, 12.58],
                [41.72, 16.2],
                [78.9, 30.5],
                [121.01, 46.6],
                [116.2, 110.81],
                [54.5, 102.7],
                [29.7, 99.21],
                [6.06, 99.99],
                [5.87, 96.56],
            ],
        },
    ],
    soil: [
        [
            [6, 17],
            [42, 17],
            [78.9, 30.5],
            [78.9, 103],
            [6, 99],
        ],
        [
            [78.9, 30.5],
            [120, 46.8],
            [116, 110.3],
            [78.9, 103],
        ],
    ],
    heaps: [
        [18.4, 28.17, 0.134, 14.84, 8.38, 1.53, true],
        [37.6, 36.04, 0.627, 27.14, 12.26, 3.911],
        [43.7, 66.1, 1.621, 34.4, 16.4, 3.01, true],
        [76.73, 44.78, 0.349, 22.64, 12.68, 2.597],
        [91.43, 86.11, 0.434, 41.82, 18.84, 3.615, true],
        [69.55, 63.53, 1.616, 17.41, 12.853, 2.41],
        [28.33, 91.13, 0.052, 19.71, 7.341, 1.46],
    ],
    pipes: [[52.21, 86.31, 0.207, 8.76, 3]],
};

export const prepareDamGrounds = (cityData, helpers) => {
    const {frame, glow, block} = helpers;
    const road = cityData.plan.roads[2851];
    const q = road.at(road.length * 0.5);
    const f = frame(q.x, q.z, q.a);
    block(f, -4.18, -0.98, 0.193, 0.193, 6.21, 'pole');
    glow(f, -3.18, -0.98, 6.37, 0xff_e6_bc);
    prepareConstructionSite(cityData, helpers, rechnayaEarthworks);
};
