// начало координат на западном фасаде дома 8, ось z идёт вдоль подъездов к югу
export const polevoyOrigin = [-237.8, -702.05, 0.07457];

export const polevoyFlats = [
    [5675, Math.PI, 3],
    [5674, 0, 4],
    [5666, 0, 4],
];

export const zonePost = [46.319, 41.638];
export const accessBarrier = [-13.082, -36.966];
export const workshopBarrier = [47.914, -32.977];
export const shopFront = 8.678;
export const shopEnd = 20.241;
export const storeDoor = -10.922;
export const servicesDoor = 3.124;

const prepareApartments = (cityData, {estate, block, path, glow}, id, turn, sections) => {
    const {w, l} = cityData.architecture[id];
    const {f, bench, plantedBed, tree} = estate(id, turn);
    const front = l / 2;
    const six = id === 5675;
    const twelve = id === 5666;
    const setback = six ? 2.387 : 4.152;
    const foot = front + setback;
    const end = w / 2 + 1.608;

    path(f, -end, foot, end, foot, six ? 1.442 : 1.689, 'asphalt');

    for (let i = 0; i < sections; i++) {
        const x = ((i + 0.5 - sections / 2) * w) / sections;
        block(f, x, front + 0.657, 1.881, 1.265, 0.129);
        glow(f, x, front + 0.607, 2.339, 0xff_e8_bf);
        const drive = six ? front + 3.311 : front + 5.366 + 0.21 * (i - 1.5);
        path(f, x, front + 1.36, x, twelve ? 27.072 + 0.254 * i : drive, 1.618, 'asphalt');

        if (!six) {
            bench(x + 3.429, front + 2.214);
        }

        for (const s of [-1, 1]) {
            const u = x + s * (six ? 4.959 : 5.779);

            tree(
                u,
                front + (six ? 1.332 : 2.55),
                10.398 + Math.abs(Math.cos(u)) * 3.731,
                s > 0 ? 0 : 2,
                true,
            );

            plantedBed(x + 2.053 * s, front + 1.186, 1.616);
            plantedBed(u, front + 1.159, 1.334);

            tree(
                x + s * 4.692,
                -front - 3.13 - 0.962 * Math.cos(x),
                12.492 + 2.793 * Math.sin(u),
                0,
                true,
            );

            plantedBed(x + s * 2.15, -front - 1.538, 1.537);

            if (twelve) {
                tree(x + 4.191 * s, 15.424 + s, 13.646 + Math.sin(x + s) * 2.763, 0, true);
                tree(x + 5.737 * s, 21.072 + 2.124 * s, 12.129 + Math.cos(u) * 2.689, 2, true);
                plantedBed(x + 2.229 * s, front + 6.716, 1.734);
                plantedBed(x + 5.944 * s, 18.632, 1.548);
            }
        }

        if (six) {
            bench(x - 2.704, front + 0.971);
        }
    }

    for (const s of [-1, 1]) {
        const x = s * end;
        path(f, x, foot, x, -front - 0.937, 1.284, 'dirt');
        path(f, x, foot, x, twelve ? 28.443 : front + (six ? 3.463 : 5.439), 1.497, 'asphalt');
    }
};

const schoolBays = [
    [-17.062, -30.935, -9.438, -21.478],
    [-17.705, -11.712, -9.868, -2.671],
    [-17.835, 2.141, -10.015, 36.768],
    [-17.812, 37.924, -10.381, 44.639],
    [-16.581, -103.814, -9.256, -86.883],
    [-16.263, -80.451, -9.345, -63.25],
    [-16.114, -58.854, -9.358, -46.047],
];

const prepareParking = (cityData, {estate, apron, kerb, block, entry, path}, f) => {
    const {tree, plantedBed} = estate(f);
    const cover = cityData.plantingCover;
    const surface = (x, z, u, v) => apron(f, x, z, u, v, -0.027, cover);

    for (const [x, z, u, v] of schoolBays) {
        surface(x, z, u, v);

        kerb(
            f,
            [
                [u - 1.799, z],
                [x + 0.347, z],
                [x, z + 0.384],
                [x, v - 0.337],
                [x + 0.35, v],
                [u - 1.951, v],
            ],
            -0.174,
        );
    }

    entry(2196, -1, 4.157, 80.969);
    entry(2196, -1, 89.992, 151.023);
    surface(-18.966, -39.044, -9.584, -34.842);
    block(f, ...accessBarrier, 0.136, 3.664, 0.982, 'rail');
    path(f, -4.924, -33.655, 16.372, -33.655, 1.913, 'asphalt');
    path(f, -5.859, 32.163, -5.859, 36.271, 1.51, 'asphalt');
    path(f, -5.859, 36.271, 45.538, 36.252, 1.843, 'asphalt');
    surface(-5.119, 37.449, 43.829, 43.914);

    kerb(
        f,
        [
            [-4.936, 42.579],
            [-4.936, 37.814],
            [-4.591, 37.449],
            [43.222, 37.449],
            [43.756, 37.852],
            [43.756, 42.561],
        ],
        -0.18,
    );

    entry(2252, 1, 9.662, 58.951);

    // вдоль дома 12 машины стоят по ходу проезда, с разрывами напротив проходов
    surface(12.876, 47.237, 24.773, 51.123);
    surface(26.931, 47.237, 37.954, 51.123);
    surface(8.831, 56.491, 13.387, 73.823);
    surface(8.455, 78.654, 12.993, 88.198);
    surface(8.026, 94.494, 12.343, 103.594);
    surface(7.929, 109.989, 12.159, 120.218);
    surface(7.339, 126.101, 12.238, 134.64);
    entry(2252, -1, 15.971, 40.15);
    path(f, 25.841, 47.672, 25.791, 65.751, 1.539, 'asphalt');
    path(f, 25.726, 132.041, 25.717, 140.491, 1.684, 'asphalt');

    for (const z of [
        -100.737, -95.425, -89.163, -73.874, -67.296, -50.973, -24.532, -9.343, 4.871, 12.387,
        21.364, 31.196, 39.734,
    ]) {
        plantedBed(-18.437, z, 1.632);
        plantedBed(-18.216, z + 1.668, 1.43);
    }

    for (const [x, z, h] of [
        [-14.443, -107.433, 14.863],
        [-13.886, -82.931, 14.078],
        [-2.057, -109.597, 12.873],
        [4.131, -107.427, 10.626],
        [11.448, -109.302, 14.718],
        [13.827, -101.229, 14.114],
        [0.238, -40.647, 14.977],
        [6.541, -38.636, 11.882],
        [15.311, -43.597, 12.723],
        [18.453, -55.368, 14.976],
        [-16.212, -61.158, 13.987],
        [-14.733, -43.328, 11.331],
        [-15.315, -18.679, 12.911],
        [-14.462, -14.442, 14.747],
        [-16.489, -0.235, 13.941],
        [-0.713, 34.932, 12.806],
        [6.563, 34.378, 14.217],
        [14.336, 34.716, 14.337],
        [18.357, 31.839, 12.126],
        [23.417, 33.338, 13.217],
        [29.668, 34.748, 11.796],
        [35.336, 30.834, 13.983],
        [39.071, 34.636, 13.516],
        [16.438, 55.463, 13.013],
        [16.557, 61.078, 14.191],
        [21.122, 57.269, 11.956],
        [29.459, 53.736, 12.663],
        [41.793, 53.637, 13.433],
        [44.379, 60.162, 14.121],
        [17.204, 138.276, 14.281],
        [33.841, 136.246, 10.934],
        [40.847, 135.084, 14.844],
    ]) {
        tree(x, z, h, x < 0 ? 0 : 2, true);
    }

    for (let i = 0; i < 23; i++) {
        plantedBed(0.913 + i * 1.908, 34.711 + Math.sin(i) * 0.574, 1.531 + Math.cos(i) * 0.296);
    }
};

const prepareVersal = (cityData, {estate, block, glow, apron, entry, tiles, path}) => {
    const {f, tree, plantedBed} = estate(5690, Math.PI);
    const cover = cityData.plantingCover;
    const face = shopFront;
    const end = shopEnd;

    tiles(
        f,
        [
            [-end, face],
            [end, face],
            [end, 13.967],
            [-end, 13.463],
        ],
        4,
        -0.023,
        cover,
    );

    tiles(
        f,
        [
            [-end - 2.331, -1.561],
            [-end, -1.561],
            [-end, 13.463],
            [-end - 2.331, 13.512],
        ],
        4,
        -0.023,
        cover,
    );

    // крыльцо и пандус магазина, тамбур у северной витрины, вход под аркой сбоку
    block(f, -16.904, face + 1.074, 5.887, 2.025, 0.431);
    block(f, storeDoor, face + 1.228, 4.164, 2.434, 0.565);
    block(f, -6.079, face + 0.846, 5.616, 1.269, 1.167, 'rail');
    block(f, 6.531, face + 0.414, 11.38, 0.858, 0.458);
    block(f, 16.832, face + 0.862, 6.817, 1.789, 3.713);
    block(f, 19.442, face + 0.89, 0.474, 2.232, 3.622);
    block(f, end + 1.359, servicesDoor, 2.906, 4.346, 0.914, 'rail');
    block(f, end + 0.918, -3.402, 1.889, 5.119, 0.904);
    block(f, end + 0.653, 6.876, 1.376, 1.729, 2.218);
    block(f, -end - 0.724, 4.457, 1.584, 4.906, 0.477);
    glow(f, storeDoor, face + 0.983, 3.157, 0xff_e5_c1);
    glow(f, end + 0.794, servicesDoor, 2.416, 0xff_eb_d1);
    glow(f, -17.419, face + 0.652, 3.031, 0xff_ed_c9);
    apron(f, end, -8.818, 29.757, 15.913, -0.027, cover);
    entry(2185, -1, 199.782, 211.751);
    path(f, 31.883, -10.751, 31.883, -20.221, 1.877, 'asphalt');

    for (let i = 0; i < 6; i++) {
        const x = -17.946 + i * 6.837;
        tree(x, -12.631 + Math.sin(x) * 1.276, 12.76 + Math.cos(i) * 2.383, i % 2 ? 0 : 2, true);
        plantedBed(x, -10.478, 1.634);
        plantedBed(x + 1.841, -10.368, 1.513);
    }

    for (const [x, z] of [
        [-25.731, -3.645],
        [-23.994, 2.761],
        [-24.273, 6.706],
        [-25.047, 9.045],
    ]) {
        tree(x, z, 12.181 + 1.229 * Math.sin(z), 0, true);
        plantedBed(x + 1.237, z, 1.865);
        plantedBed(x + 0.473, z - 1.833, 1.532);
    }
};

export const visitPolevoyRails = (road, visit) => {
    for (const [side, start, finish] of [
        [1, 86.378, 137.343],
        [1, 141.839, 194.823],
        [-1, 136.123, 137.366],
        [-1, 141.724, 154.872],
    ]) {
        const count = Math.ceil((finish - start) / 11.277);

        const point = i =>
            road.at(start + ((finish - start) * i) / count, side * (road.half + 0.138));

        for (let i = 0; i < count; i++) {
            const p = point(i),
                q = point(i + 1);

            visit(
                (p.x + q.x) / 2,
                (p.z + q.z) / 2,
                Math.atan2(q.z - p.z, q.x - p.x),
                Math.hypot(q.x - p.x, q.z - p.z),
                i === count - 1,
            );
        }
    }
};

const prepareCrossing = (cityData, {frame, block, apron, path, estate, entry}, f) => {
    const road = cityData.plan.roads[2185];
    road.vergeCover = cityData.plantingCover;
    visitPolevoyRails(road, (x, z, a, w) => block(frame(x, z, a), 0, 0, w, 0.074, 0.987, 'rail'));
    block(f, ...zonePost, 0.108, 0.108, 3.299, 'rail');
    block(f, ...workshopBarrier, 0.117, 5.249, 1.086, 'rail');
    const cross = road.at(139.563);
    const axis = frame(cross.x, cross.z, cross.a);

    for (const side of [-1, 1]) {
        entry(2185, side, 137.592, 141.535);

        apron(
            axis,
            side * 4.181 - 0.821,
            -1.868,
            side * 4.181 + 0.821,
            1.868,
            -0.023,
            cityData.plantingCover,
        );
    }

    path(f, 45.538, 36.252, 48.818, 38.841, 1.773, 'asphalt');
    path(f, 46.533, 37.511, 46.539, 20.407, 1.639, 'asphalt');
    path(f, 58.138, 38.793, 64.298, 38.936, 1.387, 'dirt');
    const {tree, plantedBed} = estate(f);

    for (let i = 0; i < 24; i++) {
        const z = 91.964 - 4.799 * i;
        const x = 63.992 + 1.816 * Math.sin(z * 1.013);

        if (Math.abs(z - 39.012) < 2.141) {
            continue;
        }

        tree(x, z, 12.848 + Math.sin(i) * 2.955, i % 3 === 0 ? 2 : 0, true);

        // просвет напротив входа в магазин оставляет фасад видимым с улицы
        if (z < 4 || (z > 13 && z < 32) || z > 44) {
            tree(x - 2.529, z + 1.723, 12.284 + 1.781 * Math.cos(i), 0, true);
        }

        plantedBed(x - 1.428, z + 0.773, 1.858);
        plantedBed(x + 1.91, z, 1.874);
    }
};

export const preparePolevoy = (cityData, helpers) => {
    const f = helpers.frame(...polevoyOrigin);

    for (const row of polevoyFlats) {
        prepareApartments(cityData, helpers, ...row);
    }

    prepareParking(cityData, helpers, f);
    prepareVersal(cityData, helpers);
    prepareCrossing(cityData, helpers, f);
};

export const placePolevoyCars = (park, frame, roadId) => {
    const f = frame(...polevoyOrigin);
    const add = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.024, true);

    // сохраняем порядковые номера припаркованных машин на остальных улицах
    if (roadId === 2185) {
        add(34.218, -29.521, 1.552);
        return;
    }

    if (roadId === 2196) {
        add(-14.351, 5.067, -1.558);
        add(-13.92, -26.327, 1.593);
        add(-13.529, -65.774, 1.543);
        return;
    }

    if (roadId === 2252) {
        add(23.473, 40.337, 0.061);
        return;
    }

    for (const [x, z, count] of [
        [-13.427, -101.578, 5],
        [-13.441, -78.548, 4],
        [-13.384, -56.636, 4],
        [-13.959, -29.283, 1],
        [-13.92, -23.391, 1],
        [-14.115, -9.538, 3],
        [-14.385, 7.752, 11],
        [-14.513, 39.882, 2],
    ]) {
        for (let i = 0; i < count; i++) {
            const angle = i % 4 === 0 ? -1.563 : 1.591;
            add(x, z + i * 2.675, angle + Math.sin(z + i) * 0.039);
        }
    }

    for (const i of [-10, -9, -8, -7, -6, -5, -4, -3, -1, 1, 2, 4, 5, 6]) {
        add(23.473 + i * 2.724, 40.337 - i * 0.052, i % 4 === 0 ? 3.197 : 0.053);
    }

    for (const [x, z, a] of [
        [16.081, 49.806, 1.564],
        [21.806, 49.817, -1.554],
        [30.312, 49.671, -1.537],
        [35.578, 49.606, -1.561],
        [11.765, 59.742, 3.124],
        [11.674, 65.693, 0.031],
        [11.397, 71.092, 0.044],
        [11.102, 82.114, 3.133],
        [10.782, 98.265, 3.161],
        [10.426, 113.133, 3.155],
        [10.332, 118.306, 0.037],
        [9.963, 130.239, 0.024],
    ]) {
        add(x, z, a);
    }
};
