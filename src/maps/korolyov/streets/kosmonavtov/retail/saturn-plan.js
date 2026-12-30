import {buildCurvedFrontage} from '../../../../../city/architecture/shopfronts/curved-frontage.js';
import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

export const saturnCentreBuildings = [
    [5395, [5, 3, 12.875]],
    [5396, [2, 1, 6.655]],
];

export const saturnFrontage = buildCurvedFrontage([
    [-17.886, 15.855],
    [-10.62, 18.525],
    [-0.931, 20.278],
    [7.51, 19.23],
    [17.971, 17.2],
]);

export const saturnPillars = [0.517, 5.851, 11.418, 15.897, 20.886, 25.395, 30.834, 36.191];

export const prepareSaturnCourt = (cityData, {estate, tiles, apron, block, glow, pad, path}) => {
    const area = estate(5395, -Math.PI * 0.5),
        {f} = area;

    const walk = createPromenadeLayout(cityData, 8614);

    tiles(
        f,
        [
            [-24.343, 10.231],
            [-3.997, 12.611],
            [-3.981, 31.082],
            [-24.468, 31.043],
        ],
        3,
    );

    tiles(
        f,
        [
            [-4.115, 11.797],
            [26.005, 11.326],
            [19.851, 29.178],
            [-4.119, 31.088],
        ],
        3,
    );

    tiles(
        f,
        [
            [19.498, 9.197],
            [27.637, 9.344],
            [26.311, 20.133],
            [17.31, 26.232],
        ],
        3,
    );

    apron(f, -24.432, -23.074, -14.921, 12.318);
    apron(f, 13.119, -21.619, 26.776, 9.691);
    apron(f, -17.983, -24.483, 15.348, -17.029);
    apron(f, -25.926, 29.576, 19.293, 40.933);

    tiles(
        f,
        [
            [18.636, 26.538],
            [24.965, 23.333],
            [30.312, 31.851],
            [18.645, 40.917],
        ],
        'asphalt',
    );

    tiles(
        f,
        [
            [16.641, -16.148],
            [25.075, -16.53],
            [25.983, -5.987],
            [17.442, -6.113],
        ],
        2,
    );

    block(f, 0.039, 22.941, 7.011, 5.893, 1.763, 'wall', -0.029);
    block(f, 3.966, 23.007, 1.407, 5.963, 1.582, 'wall', -0.046);

    for (const d of saturnPillars) {
        if (d > 15 && d < 21) {
            continue;
        }

        const [x, z] = saturnFrontage.at(d, 1.119);
        block(f, x, z, 0.638, 0.631, 5.73, 'stone');
    }

    for (const d of [4.1, 8.05, 13.89, 17.963, 21.107, 28.893, 34.715]) {
        const [x, z] = saturnFrontage.at(d, 1.051);
        glow(f, x, z, 4.466, 0xff_db_a6);
    }

    for (const [x, z, w, d, a] of [
        [-13.959, 20.746, 1.363, 0.986, 0.147],
        [16.517, 21.417, 1.287, 0.799, -0.29],
        [19.827, -11.381, 3.339, 1.789, -Math.PI * 0.5],
        [19.836, -15.938, 2.887, 1.846, -Math.PI * 0.5],
    ]) {
        block(f, x, z, w, d, 2.512, 'metal', a);
    }

    const slots = (x, z, a, str, step = 2.813) =>
        pad(
            f,
            x,
            z,
            a,
            Array.from(str, i => i === '1'),
            step,
        );

    slots(-11.817, 37.138, Math.PI, '10110110');
    slots(14.176, 36.163, Math.PI - 0.097, '1001');
    slots(-11.689, 25.681, 0, '01101', 2.87);
    slots(11.512, 24.233, -0.212, '1010');
    slots(22.248, -1.741, -Math.PI * 0.5, '01101');

    for (let i = 0; i < 8; i++) {
        const x = -21.704 + 6.315 * i;

        if (Math.abs(x - 3.415) < 5.807) {
            continue;
        }

        area.plantedBed(x, 43.32, 0.741, 0, 3.512);

        if (i === 2 || i === 6) {
            area.tree(x, 43.616, 6.394, 0, true);
        }
    }

    walk(f, -17.76, 21.571, -6.481, 22.845, 2);
    walk(f, -18.302, 41.872, -0.194, 42.254, 2);
    walk(f, 6.657, 22.171, 14.093, 20.484, 1);
    path(f, 18.721, -13.688, 25.189, -13.998, 2.371, 0);

    const rear = estate(5396);
    apron(rear.f, -18.654, -11.804, 17.241, -6.335);

    for (let i = 0; i < 5; i++) {
        rear.tree(
            -11.616 + i * 5.696,
            8.729 + 0.173 * (i % 2),
            6.635 + 1.153 * (i % 3),
            i === 3 ? 6 : 0,
        );

        rear.plantedBed(-11.124 + i * 5.679, 9.571, 0.713, 2);
    }
};
