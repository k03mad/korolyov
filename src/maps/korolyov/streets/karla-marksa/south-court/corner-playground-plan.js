import {addFenceColliders} from '../../../buildings/courtyard-layout.js';
import {stationYard} from '../station-yard-plan.js';

export const playOrigin = [114, 244];

export const playBounds = [
    [-3.081, -19.416, 4.629, 2.994],
    [-15.942, 2.994, 4.629, 9.331],
];

export const playEdges = draw => {
    const [west, north, east, elbow] = playBounds[0];
    const [end] = playBounds[1];
    const south = playBounds[1][3];
    draw(west, north, east, north);
    draw(west, north, west, elbow);
    draw(east, north, east, -16.256);
    draw(east, -14.365, east, -2.083);
    draw(east, -0.113, east, south);
    draw(end, elbow, west, elbow);
    draw(end, elbow, end, south);
    draw(end, south, -3.417, south);
    draw(-1.782, south, east, south);
};

export const parkingSigns = [
    [4.263, 9.701, 0, 'access'],
    [0.733, 9.701, 0, 'access'],
];

export const playTowers = [2.19, 3.994];
export const wheel = [0.746, -5.627];
export const swings = [-9.608, 6.108];
export const seat = [-4.481, 6.142];
export const playHouse = [-13.964, 5.973];
export const sandpit = [0.538, -11.456];

export const prepareCornerPlayground = (cityData, {estate, frame, block, path, apron}) => {
    const yard = frame(...stationYard);
    const {f, bench} = estate(frame(...yard.at(...playOrigin), yard.a));

    for (const bounds of playBounds) {
        apron(f, ...bounds, -0.024, cityData.plantingCover);
    }

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.796,
        ),
    );

    for (const [x, z] of parkingSigns) {
        block(f, x, z, 0.112, 0.112, 3.188, 'rail');
    }

    block(f, ...playTowers, 1.687, 3.621, 3.071, 'rail');
    block(f, playTowers[0], playTowers[1] - 3.067, 0.796, 2.638, 1.28, 'rail');
    block(f, playTowers[0] - 1.653, playTowers[1] + 1.058, 1.856, 0.93, 1.629, 'rail');
    block(f, ...wheel, 1.903, 1.903, 0.922, 'rail');
    block(f, ...swings, 3.629, 1.838, 2.657, 'rail');
    block(f, ...seat, 2.783, 1.776, 2.573, 'rail');
    block(f, ...playHouse, 1.867, 1.49, 2.013);
    block(f, ...sandpit, 3.122, 3.126, 0.428, 'rail');
    bench(-2.39, -1.329, -Math.PI * 0.5);
    block(f, -2.345, 0.277, 0.443, 0.434, 0.799, 'metal');

    for (const z of [-15.31, -1.097]) {
        path(f, 4.46, z, 7.435, z, 1.463, 'asphalt');
    }
};
