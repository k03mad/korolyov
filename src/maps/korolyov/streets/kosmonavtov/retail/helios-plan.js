import {buildCurvedFrontage} from '../../../../../city/architecture/shopfronts/curved-frontage.js';
import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

const perimeter = [
    [-65.53, 38.08],
    [-61.81, 32.29],
    [-56.91, 28],
    [-51.28, 26.21],
    [-36.82, 24.54],
    [-35.52, 19.82],
    [-32.45, 11.9],
    [-28.8, 6.6],
    [-23.61, 1.76],
    [-17.51, -2.43],
    [-7.12, -5.47],
    [5.16, -4.22],
    [12.62, -19.55],
    [17.84, -28.71],
    [25.08, -36.62],
    [30.84, -41.59],
    [36.07, -44.8],
    [40.65, -47.25],
    [47.06, -49.38],
    [53.28, -49.39],
    [59.18, -47.15],
    [63.27, -43.45],
    [66.21, -38.51],
    [67.5, -32.54],
    [67.49, -25.47],
    [66.56, -18.21],
    [64.63, -10.68],
    [61.3, -3.61],
    [54.31, 6.01],
    [46.92, 14.48],
    [39.55, 21.68],
    [28.85, 29.73],
    [19.82, 35.2],
    [12.1, 39.14],
    [3.04, 42.98],
    [-5.93, 45.62],
    [-16.44, 47.81],
    [-28.5, 49.39],
    [-28.82, 47.76],
    [-49.05, 47.76],
    [-67.5, 43.98],
];

// lengths on the red shop band run from the office entrance to the drive-up window
const front = perimeter.slice(0, 21);
const rear = perimeter.slice(20);
rear.push(perimeter[0]);
front.reverse();
rear.reverse();

export const heliosFrontFacade = buildCurvedFrontage(front, [9, 16]);
export const heliosRearFacade = buildCurvedFrontage(rear, [1, 2, 3, 4]);

export const heliosBuildingSpecs = [[5104, [5, 3, 14.18]]];

export const prepareHeliosSquare = (
    cityData,
    {estate, glow, pad, block, apron, tiles, entry, lot, path},
) => {
    const plaza = estate(5104),
        {f: frame} = plaza;

    const walk = createPromenadeLayout(cityData, 45_642);
    lot(frame, -12.23, -16.5);

    const stop = (d, z, w, depth, h) => {
        const [x, v, angle] = heliosFrontFacade.at(d, z);
        block(frame, x, v, w, depth, h, 'wall', angle);
    };

    const yard = (a, b, far, near) => {
        tiles(
            frame,
            [
                heliosFrontFacade.at(a, near),
                heliosFrontFacade.at(b, near),
                heliosFrontFacade.at(b, far),
                heliosFrontFacade.at(a, far),
            ].map(c => c.slice(0, 2)),
            2,
        );
    };

    for (const [a, b] of [
        [0, 18],
        [18, 33],
        [33, 51],
        [51, 62],
        [62, 76.54],
        [76.54, 89],
        [89, 101],
        [101, 116],
        [116, 134.03],
        [134.03, 148],
        [148, 161],
        [161, 167.88],
    ]) {
        yard(a, b, 4.117, -0.47);
    }

    const avenue = cityData.plan.roads[2134];

    const at = (d, k) => {
        const a = avenue.at(d, k);
        return frame.local(a.x, a.z);
    };

    const service = (a, b, k) =>
        tiles(frame, [at(a, 5.87), at(b, 5.87), at(b, k), at(a, k)], 'asphalt', -0.017);

    service(1.132, 22.941, 17.713);
    service(22.928, 42.959, 14.73);
    service(42.942, 81.036, 16.798);
    service(81.029, 104.874, 12.41);
    service(104.864, 112.748, 14.673);

    tiles(
        frame,
        [
            [-49.337, 9.119],
            [-46.293, 29.683],
            [-23.121, 23.737],
            [-30.332, 5.668],
        ],
        2,
    );

    tiles(
        frame,
        [
            [-7.857, -12.714],
            [5.562, -32.845],
            [15.737, -21.164],
            [4.471, 0.737],
        ],
        1,
    );

    entry(2134, 1, 1.18, 8.641);
    entry(2134, 1, 41.611, 48.331);
    entry(2134, 1, 60.365, 68.857);
    entry(2134, 1, 98.476, 109.842);
    const norm = -0.675;

    for (const [d, used] of [
        [15.912, '101110'],
        [34.281, '100101'],
        [79.562, '011101'],
        [92.437, '1101'],
    ]) {
        pad(
            frame,
            ...at(d, 9.783),
            norm,
            Array.from(used, v => v === '1'),
            2.674,
        );
    }

    for (const d of [8, 54.674, 104.181, 150.674, 159.281]) {
        const [x, z] = heliosFrontFacade.at(d, 2.447);
        glow(frame, x, z, 3.368, d > 134 ? 0xff_be_7d : 0xff_e6_c6);
        stop(d, 1.187, d === 104.181 ? 8.375 : 5.76, 2.717, 0.391);
    }

    for (const d of [18.127, 31.245, 63.843, 80.572, 92.714, 116.268, 133.02, 145.33, 166.34]) {
        const [x, z] = heliosFrontFacade.at(d, 1.573);
        glow(frame, x, z, 4.192, 0xf6_e6_c9);
    }

    for (const d of [79.463, 94.776, 115.647, 132.214]) {
        stop(d, 1.741, 0.223, 0.223, 4.44);
    }

    stop(70.786, 2.079, 13.651, 3.472, 3.232);
    stop(140.521, 4.045, 10.552, 4.178, 0.224);

    for (const [x, z] of [
        [-10.055, -10.475],
        [36.02, -53.384],
        [-50.724, 19.481],
    ]) {
        plaza.bench(x, z, norm);
    }

    walk(frame, 52.613, -53.313, 34.328, -47.543, 2);
    walk(frame, 31.787, -46.412, 9.118, -22.971, 4);
    walk(frame, 3.79, -13.216, -6.372, -9.538, 2);
    walk(frame, -6.183, -10.159, -20.214, -5.436, 3);
    walk(frame, -23.855, -4.329, -34.721, 8.981, 3);
    walk(frame, -37.186, 9.747, -38.788, 17.713, 2);
    walk(frame, -37.87, 17.916, -53.39, 19.029, 3);
    path(frame, 20.247, -37.15, 23.743, -38.72, 1.79, 1);
    path(frame, -26.314, -6.911, -22.821, -2.631, 1.824, 2);
    // the service side abuts the curving approach to the residential block
    apron(frame, 38.673, -56.223, 68.514, -41.214);
    apron(frame, -63.153, 42.959, -27.238, 55.913);
    pad(frame, -33.042, 50.757, -0.015, [true, true, false], 2.711);

    for (const [x, z] of [
        [-53.378, 51.72],
        [49.162, -50.901],
        [54.667, 9.697],
        [-8.623, 49.415],
    ]) {
        glow(frame, x, z, 4.618);
    }
};
