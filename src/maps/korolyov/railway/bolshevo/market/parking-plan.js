import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {forEachSection} from '../forecourt/viaduct-parking-plan.js';

import {stepRails, terraceEdge} from './terrace-plan.js';

export const powerPoles = [
    [-575.191, -1412.121],
    [-575.517, -1405.102],
];

export const marketBarriers = [
    // точка вращения стрелы на островке, направление, длина
    [-581.153, -1389.027, -1.709, 5.971],
    [-548.975, -1617.694, 1.661, 5.692],
];

export const marketSigns = [
    [-562.869, -1395.491, 1.005, 'noEntry'],
    [-561.647, -1396.194, -1.937, 'tow'],
    [-582.973, -1396.663, -1.779, 'parkingCross'],
    [-590.139, -1399.278, -1.754, 'oneWay'],
    [-588.323, -1388.586, -1.667, 'access'],
    [-642.155, -1404.16, -1.521, 'oneWayEnd'],
    [-644.136, -1415.859, 0.621, 'oneWay'],
    [-629.7, -1449.73, 0.624, 'tow'],
    [-584.153, -1542.71, 0.223, 'tow'],
    [-578.564, -1562.337, 0.254, 'tow'],
    [-570.563, -1600.366, 0.197, 'noStop'],
    [-567.684, -1612.764, -1.821, 'noEntry'],
];

export const marketGuard = [
    [-572.653, -1398.981],
    [-578.897, -1397.222],
    [-582.584, -1396.661],
];

export const islandRail = [
    [-572.653, -1398.981],
    [-570.578, -1399.871],
    [-569.116, -1401.376],
    [-568.683, -1403.68],
    [-569.432, -1409.711],
    [-570.783, -1416.097],
    [-571.331, -1422.267],
    [-571.664, -1427.733],
    [-570.893, -1436.36],
    [-568.147, -1454.26],
    [-565.137, -1475.199],
    [-563.864, -1484.432],
];

export const rampFence = [
    [-587.436, -1389.248],
    [-587.037, -1387.244],
    [-586.934, -1384.367],
];

export const scooterRail = [
    [-583.371, -1389.661],
    [-577.793, -1390.214],
    [-573.242, -1390.965],
    [-568.137, -1392.019],
];

export const parkingCabins = [
    [-690.991, -1389.802, 3.128, 5.744, -0.379],
    [-686.621, -1391.521, 3.143, 5.689, -0.377],
];

export const yardTractor = [-695.348, -1388.576, 2.218, 5.183, -0.391];

export const yardScreen = [
    [-709.367, -1386.146],
    [-709.218, -1372.84],
];

const prepareScooters = cityData => {
    for (const [start, count, seed] of [
        [0, 1, 0.26],
        [1, 2, 0.77],
        [3, 4, 0.32],
    ]) {
        const pair = Array.from({length: count}, (_, i) => {
            const k = i + start;

            return [
                -581.589 + k * 0.796,
                -1385.144 - k * 0.049 + 0.074 * Math.sin(k * 2),
                0.177 + 0.133 * Math.cos(k * 5.762),
            ];
        });

        const stand = {x: pair[0][0], z: pair[0][1], a: 0, code: 'rental', k: start, seed, pair};
        cityData.rentals.push(stand);
        cityData.registry.add('street', stand);
    }
};

export const prepareMarketParking = (cityData, {frame, block, tiles, entry}) => {
    const f = frame(0, 0);
    const cover = cityData.plantingCover;

    const surface = (points, kind = 'asphalt', level = -0.029) =>
        tiles(f, points, kind, level, cover);

    // прежняя тропа вдоль платформы заменена сплошным тротуаром с двумя переходами
    for (const id of [2225, 2742]) {
        cityData.yardPaths.add(id);
    }

    const drive = cityData.plan.roads[2273];
    entry(2268, 1, 374.357, cityData.plan.roads[2268].length);

    for (const side of [-1, 1]) {
        entry(2285, side, 0, cityData.plan.roads[2285].length);
        entry(2273, side, 0, drive.length);
    }

    surface([
        [-711.748, -1384.675],
        [-676.063, -1399.835],
        [-652.168, -1418.263],
        [-640.838, -1403.31],
        [-641.117, -1378.991],
        [-710.75, -1372.595],
    ]);

    surface([
        [-649.652, -1389.668],
        [-584.22, -1394.688],
        [-584.109, -1383.39],
        [-649.729, -1378.31],
    ]);

    surface([
        [-582.965, -1397.217],
        [-557.131, -1406.65],
        [-555.163, -1394.38],
        [-583.891, -1387.391],
    ]);

    surface(
        [
            [-587.614, -1389.117],
            [-581.559, -1389.26],
            [-566.787, -1392.221],
            [-561.82, -1385.56],
            [-587.261, -1383.199],
        ],
        3,
        -0.011,
    );

    surface(
        [
            [-594.067, -1414.84],
            [-576.172, -1409.431],
            [-570.277, -1399.104],
            [-584.063, -1396.174],
            [-597.11, -1398.53],
        ],
        3,
        -0.009,
    );

    // верхняя площадка, бетонная дорожка за отбойником и выезд у северных ворот
    surface([[-640.728, -1414.233], [-590.946, -1410.634], ...terraceEdge.toReversed()], 3, -0.004);

    surface([
        [-574, -1420],
        [-568.785, -1417.41],
        [-565.353, -1408.321],
        [-564.733, -1404.266],
        [-570.8, -1400.311],
        [-574.902, -1405.897],
    ]);

    surface(
        [
            [-576.322, -1422.415],
            [-569.62, -1420.003],
            [-568.041, -1400.324],
            [-576.866, -1402.941],
        ],
        2,
        -0.006,
    );

    surface(
        [
            [-576.558, -1421.772],
            [-571.492, -1456.617],
            [-567.582, -1455.401],
            [-570.695, -1420.241],
        ],
        2,
        -0.017,
    );

    surface([
        [-566.971, -1619.376],
        [-538.299, -1619.074],
        [-538.956, -1603.174],
        [-565.678, -1604.891],
    ]);

    surface([
        [-570.472, -1596.761],
        [-565.478, -1616.832],
        [-557.173, -1616.307],
        [-558.655, -1595.413],
    ]);

    // выступ кирпичной подстанции и сложенные у неё жёлтые секции
    block(f, -578.482, -1404.772, 2.946, 1.343, 3.051);
    block(f, -578.472, -1403.68, 2.232, 0.784, 1.092, 'rail');

    for (const [x, z] of powerPoles) {
        block(f, x, z, 0.297, 0.297, 8.438, 'pole');
    }

    const fence = (path, w, h) => {
        forEachSection(path, (x, z, u, v) => {
            block(
                f,
                (x + u) * 0.5,
                (z + v) * 0.5,
                Math.hypot(u - x, v - z) + 0.023,
                w,
                h,
                'rail',
                Math.atan2(v - z, u - x),
            );
        });
    };

    fence(yardScreen, 0.137, 2.813);
    const guard = [...marketGuard.toReversed(), ...islandRail.slice(1)];
    fence(guard, 0.293, 0.791);
    const posts = [];

    forEachSection(guard, (x, z, u, v) => {
        const n = Math.ceil(Math.hypot(u - x, v - z) / 2.143);
        const a = Math.atan2(u - x, z - v);

        for (let i = posts.length > 0 ? 1 : 0; i <= n; i++) {
            posts.push({
                x: x + ((u - x) * i) / n,
                z: z + ((v - z) * i) / n,
                a,
                c: Math.cos(a),
                s: Math.sin(a),
            });
        }
    });

    (cityData.dividers ??= []).push(posts);
    fence(scooterRail, 0.088, 0.926);
    fence(rampFence, 0.088, 0.926);

    for (const [x, z, angle] of stepRails) {
        block(
            f,
            x + 0.644 * Math.cos(angle),
            z + 0.644 * Math.sin(angle),
            1.691,
            0.086,
            1.257,
            'rail',
            angle,
        );
    }

    for (const [x, z, a] of marketBarriers) {
        block(f, x - 0.941 * Math.sin(a), z + 0.941 * Math.cos(a), 0.894, 3.436, 1.435, 'rail', a);
    }

    for (const [x, z] of marketSigns) {
        block(f, x, z, 0.103, 0.103, 3.369, 'rail');
    }

    for (const [x, z, w, l, a] of parkingCabins) {
        block(f, x, z, w, l, 2.84, 'wall', a);
    }

    const [x, z, w, l, a] = yardTractor;
    block(f, x, z, w, l, 2.731, 'car', a);

    prepareScooters(cityData);
    const stroll = createPromenadeLayout(cityData, 5760);
    stroll(f, -640.622, -1406.338, -596.841, -1403.927, 6, 0.007);
    stroll(f, -584.71, -1401.274, -574.961, -1401.916, 3, 0.021);
    stroll(f, -583.187, -1387.466, -569.73, -1388.391, 3, 0.012);
};
