import {getOrAddStreetNameIndex} from '../data/street-details.js';
import {setSquarePaths} from '../parks/paths.js';

// the bus road runs along the north bank, then turns away from the canal
export const addOboldinoRoads = (links, names, sides, furniture) => {
    const bank = getOrAddStreetNameIndex(names, 'Дорога на Оболдино');
    const street = getOrAddStreetNameIndex(names, 'Центральная улица');
    const first = links[149];
    first[0] = bank;
    first[2] = 58;
    first[5].push(-5756, 15_354, ...links[74][5].slice(-2));
    first[6].push(7);

    const north = sides[2564][1];
    const towpath = [...first[5].slice(0, 2), 4543, 18_356];

    for (let i = north.length - 2; i >= 0; i -= 2) {
        towpath.push(north[i], north[i + 1]);
    }

    const village = [...sides[2576][1], ...sides[2612][1].slice(2, -2)];
    const fork = village.slice(-2);
    const bend = [28_831, 22_511];

    links.push(
        [bank, 1, 58, 2, 256, towpath, [0, 2, 10, 16]],
        [street, 1, 58, 2, 256, village, [0, 3, 7, 13, 17, 24]],
        [
            street,
            1,
            45,
            1,
            1,
            [...fork, ...bend, 28_851, 22_457, 28_848, 22_422, 28_817, 22_391, 28_784, 22_388],
            [0, 1, 5],
        ],
        [
            street,
            1,
            46,
            1,
            1,
            [
                28_784,
                22_388,
                28_737,
                22_401,
                28_691,
                22_438,
                28_675,
                22_487,
                28_668,
                22_546,
                28_675,
                22_628,
                ...fork,
            ],
            [0, 6],
        ],
    );

    // retain the short paths to the dachas after moving the long asphalt traces into the road graph
    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            2564,
            1.42,
            [
                [1840.1, 2250.2],
                [1843, 2256.1],
                [1871.8, 2271.8],
                [1895.6, 2290.1],
                [1906.1, 2301.5],
            ],
            0,
        ],
        [
            2576,
            1.32,
            [
                [2439, 2735.9],
                [2455, 2732.8],
                [2472.3, 2730.8],
                [2464.8, 2684.6],
            ],
            0,
        ],
        [
            2612,
            1.874,
            [
                [2862.54, 2265.3],
                [2861.85, 2253.7],
                [2865.4, 2242.1],
                [2873.6, 2235.4],
                [2880.6, 2235.8],
                [2886.2, 2241.4],
                [2889.1, 2248.6],
            ],
            0,
        ],
    ]);

    furniture[7][3] = 'Поворот на Оболдино';
    furniture[10][3] = 'Оболдино';

    furniture.push(
        [3, 24_527, 27_405, furniture[7][3]],
        [3, 18_371, 22_501, 'Красный Хутор'],
        [3, 19_053, 23_117, 'Красный Хутор'],
    );

    furniture[2][3] = 'Магнит';
    furniture[3][3] = 'ДРСУ';
};

export const addOboldinoCourt = (links, sides, names) => {
    const north = sides[2592][1];
    const split = getOrAddStreetNameIndex(names, '2-й Центральный тупик');
    const street = getOrAddStreetNameIndex(names, 'Центральная улица');

    links.push(
        [
            street,
            1,
            47,
            1,
            0,
            [...north.slice(0, 2), 28_928, 22_333, 29_039, 22_114, ...north.slice(2, 8)],
            [0, 2, 4, 5],
        ],
        [
            split,
            0,
            38,
            1,
            4,
            [
                28_831, 22_511, 28_825, 22_448, 28_756, 22_370, 28_806, 22_133, 28_948, 21_993,
                29_279, 21_678,
            ],
            [0, 2, 3, 5],
        ],
        [0, 0, 36, 1, 4, [28_806, 22_133, 28_372, 21_672], [0, 1]],
    );

    sides[2592][1] = north.slice(6);

    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            2617,
            1.392,
            [
                [2885.7, 2241.2],
                [2894.1, 2228.1],
                [2902.4, 2211.7],
                [2906.6, 2203.3],
                [2916.99, 2183.4],
            ],
            0,
        ],
        [
            null,
            1.839,
            [
                [2894.4, 2230.2],
                [2902.6, 2225.7],
                [2908.93, 2222.16],
            ],
            0,
        ],
        [
            null,
            1.494,
            [
                [2875.6, 2237],
                [2877.04, 2229.6],
                [2884.49, 2227.72],
            ],
            0,
        ],
    ]);
};

export const isOboldinoRoad = id =>
    id === 149 || (id >= 3089 && id <= 3092) || (id >= 3095 && id <= 3097);

export const prepareOboldinoTerminus = ({frame, tiles}) => {
    const f = frame(0, 0);

    tiles(
        f,
        [
            [2863.77, 2257.57],
            [2870.31, 2239.62],
            [2879.53, 2234.32],
            [2891.42, 2241.73],
            [2870.97, 2272.06],
        ],
        'asphalt',
        -0.026,
    );

    tiles(
        f,
        [
            [2864.42, 2265.35],
            [2863.77, 2257.57],
            [2870.97, 2272.06],
            [2860.26, 2291.54],
        ],
        'asphalt',
        -0.026,
    );
};
