import {stationYard} from '../station-yard-plan.js';

const {PI} = Math;
const [cx, cz, angle] = stationYard;
const c = Math.cos(angle);
const s = Math.sin(angle);
const gateZ = 142.616;
const gateX = 146.212;
const span = 6.94;

export const gardenGate = [gateX, gateZ, -PI * 0.5];

export const zoneSigns = [
    [152.182, 137.612],
    [151.548, 176.305],
];

export const gasCabinet = [117.087, 124.897, -0.886];
export const wing = [84.685, 144.926];

export const addGardenWing = add => {
    const [x, z] = wing;

    add({
        origin: [cx + x * c - z * s, cz + x * s + z * c, angle],
        loop: [
            [-6.099, -4.081],
            [6.099, -4.081],
            [6.099, 4.081],
            [-6.099, 4.081],
        ],
        kind: 2,
        height: 5.09,
        street: 'улица Карла Маркса',
        number: '10Б',
        focus: [5.782, 0],
        entry: [3163, 26.091],
    });
};

// короткий подъезд заканчивается у калитки со стороны детского сада
export const alignGardenGate = links => {
    const lane = links[667];
    lane[2] = 42;

    lane[5].splice(
        2,
        4,
        -29_950,
        -8944,
        -30_049,
        -8963,
        -30_140,
        -8976,
        -30_202,
        -8982,
        -30_237,
        -8983,
    );

    lane[6] = [0, 5];
};

const prepareGardenWall = ({railing}) => {
    const north = gateZ - span * 0.5;
    const south = gateZ + span * 0.5;

    const outline = [
        [gateX, north],
        [gateX, 136.82],
        [128.642, 136.751],
        [96.134, 136.098],
        [93.981, 137.664],
        [91.696, 139.105],
        [76.318, 139.641],
        [76.034, 152.678],
        [96.124, 152.944],
        [96.028, 175.429],
        [128.746, 175.82],
        [145.629, 175.92],
        [gateX, south],
    ];

    for (let i = 1; i < outline.length; i++) {
        railing(
            ...outline[i - 1],
            ...outline[i],
            i < 9 ? 0x58_32_36 : 0x78_3c_34,
            i < 9 ? 2.871 : 2.732,
            17,
        );
    }

    railing(gateX, north + 1.11, gateX, south, 0x71_38_30, 2.064, 17);
    railing(gateX, north, gateX, north + 1.11, 0x71_38_30, 2.846, 17);
};

export const prepareGardenHouses = (cityData, {estate, frame, block, apron, entry, path}) => {
    // сохраняем прежний шаг парковки на остальных улицах после продления проезда
    const lane = cityData.plan.roads[667];
    lane.kerbLength = 27.793884;
    lane.vergeCover = cityData.plantingCover;
    lane.vergeHalf = 2.55;
    cityData.replacedFences.add(276);
    const yard = estate(frame(...stationYard));
    const {f, tree, plantedBed} = yard;
    prepareGardenWall(yard);
    const cover = cityData.plantingCover;

    for (const bounds of [
        [129.185, 137.68, 145.818, 172.506],
        [120.351, 166.212, 136.188, 170.542],
        [145.416, 139.21, 155.076, 146.112],
        [115.601, 177.949, 127.622, 182.511],
    ]) {
        apron(f, ...bounds, -0.024, cover);
    }

    entry(638, 1, 247.521, 255.028);
    path(f, 91.675, 143.83, 96.027, 141.224, 1.116, 2);

    for (const [x, z] of zoneSigns) {
        block(f, x, z, 0.141, 0.141, 3.218, 'rail');
    }

    const [x, z, a] = gasCabinet;
    block(f, x, z, 2.351, 0.867, 1.557, 'metal', a);

    for (const [u, v, k = 0] of [
        [30.236, 137.416, 6],
        [38.567, 142.667],
        [44.523, 137.465, 6],
        [53.72, 140.396],
        [59.627, 147.698],
        [65.798, 139.136],
        [75.41, 136.975],
        [78.342, 150.789],
        [86.621, 137.334],
        [94.896, 148.435],
        [99.443, 139.269, 6],
        [107.964, 137.894],
        [112.808, 142.142, 6],
        [118.915, 137.697],
        [127.245, 139.644, 6],
        [136.715, 137.717],
        [147.91, 158.997],
        [151.531, 164.689],
        [147.428, 169.936, 6],
        [139.136, 173.504],
        [126.129, 171.889],
        [114.557, 171.181, 6],
        [98.466, 156.577],
        [103.238, 145.634, 6],
        [33.779, 151.613],
    ]) {
        tree(u, v, 13.651 + 3.031 * Math.cos(v * 0.628), k, true);
    }

    for (const [u, v] of [
        [84.925, 150.914],
        [94.821, 146.706],
        [71.887, 147.699],
        [102.553, 151.221],
        [118.371, 139.138],
        [147.58, 154.451],
        [147.491, 162.01],
        [142.994, 174.451],
        [115.419, 173.863],
        [106.663, 171.195],
        [98.897, 168.115],
    ]) {
        plantedBed(u, v, 1.993 + 0.539 * Math.cos(v), 2);
    }
};
