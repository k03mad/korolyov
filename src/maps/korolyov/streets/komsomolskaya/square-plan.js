import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const squareOrigin = [-2917.16, -1531.12, -0.019];

export const squareBlocks = [
    {id: 2533, north: true, mirrored: true},
    {id: 2534, north: false, mirrored: false},
    {id: 2594, north: true, mirrored: false},
    {id: 2595, north: false, mirrored: true},
];

export const squareFace = (i, mirrored) => (mirrored ? (14 - i) % 8 : i);
export const pickupDoor = -4.482;
export const binPosition = [56.239, 6.535, Math.PI * 0.5];
export const playHouse = [48.731, 48.119, Math.PI * 0.952];
export const barsPosition = [49.58, 58.429, -0.006];

export const sheds = [
    {id: 15_163, x: 62.12, z: -19.94, w: 10.923, l: 26.363, h: 3.214},
    {id: 15_164, x: -44.819, z: -4.68, w: 5.883, l: 15.709, h: 2.735},
];

export const addKomsomolskayaSheds = add => {
    for (const {x, z, w, l, h} of sheds) {
        const a = w / 2,
            b = l / 2;

        add({
            origin: squareOrigin,
            loop: [
                [x - a, z - b],
                [x + a, z - b],
                [x + a, z + b],
                [x - a, z + b],
            ],
            kind: 7,
            height: h,
        });
    }
};

// spans of the curved window walls, measured from the centre of each outer face
export const baySegments = (width, rise) => {
    const radius = (width * width) / (8 * rise) + rise * 0.5;

    const points = Array.from({length: 5}, (_, i) => {
        const x = (i - 2) * width * 0.25;
        return [x, Math.sqrt(radius * radius - x * x) - radius + rise];
    });

    return points.slice(1).map(([x, z], i) => {
        const [u, v] = points[i];
        return [(u + x) * 0.5, (v + z) * 0.5, Math.hypot(u - x, v - z), Math.atan2(z - v, x - u)];
    });
};

const planFlats = (cityData, {frame, estate, block, glow, apron}) => {
    for (const {id, north, mirrored} of squareBlocks) {
        const wall = i =>
            getCourtyardEdgeFrame(frame, cityData.architecture[id], squareFace(i, mirrored));

        const f = wall(6);
        const {bench, plantedBed} = estate(f);
        const pave = (a, b, c, d) => apron(f, a, b, c, d, -0.024, cityData.plantingCover);
        pave(-6.07, -0.12, 6.07, north ? 8.89 : 9.249);

        if (north) {
            block(f, 0, 1.52, 10.43, 3.04, 1.094);
            block(f, 0, 1.718, 0.81, 0.81, 4.173);
            glow(f, -1.052, 0.586, 3.411);
        } else {
            block(f, 0, 0.634, 2.393, 1.249, 0.778);
        }

        for (const s of [-1, 1]) {
            if (!north) {
                const x = s * 5.017;
                block(f, x, 2.06, 0.603, 0.607, 3.39);
                glow(f, x, 0.386, 2.612);
            }

            if (!north) {
                bench(5.89 * s, 4.847, s * Math.PI * 0.5);
            }

            plantedBed(6.747 * s, 4.295, 0.898, 2, 2.149);

            if (!north) {
                plantedBed(s * 1.313, 1.966, 0.656, 2, 1.723);
                plantedBed(s * 0.53, 2.405, 0.752, 2, 1.246);
            }
        }

        for (const edge of [1, 2]) {
            if (north && edge === 1) {
                continue;
            }

            const rear = wall(edge);

            for (const [x, z, w, a] of baySegments(8.676, 1.281)) {
                block(rear, x, z, w + 0.095, 0.206, 22.857, 'wall', a);
            }

            block(rear, 0, 1.928, 3.727, 1.079, 1.026, 'rail');
        }

        if (id === 2533) {
            const shop = wall(0);

            apron(
                shop,
                pickupDoor - 2.084,
                -0.121,
                pickupDoor + 2.052,
                8.541,
                -0.024,
                cityData.plantingCover,
            );

            glow(shop, pickupDoor, 0.492, 2.263);

            for (const s of [-1, 1]) {
                block(shop, pickupDoor + s * 1.479, 0.617, 0.171, 1.212, 0.68, 'rail');
            }
        }
    }
};

export const prepareKomsomolskayaFlats = (cityData, helpers) => {
    const {estate, frame, path, apron, block, kerb, tileArea} = helpers;
    const f = frame(...squareOrigin);
    const {tree, plantedBed, bench} = estate(f);
    const pave = (a, b, c, d) => apron(f, a, b, c, d, -0.024, cityData.plantingCover);
    planFlats(cityData, helpers);

    const line = (w, ...points) => {
        for (let i = 1; i < points.length; i++) {
            path(f, ...points[i - 1], ...points[i], w);
        }
    };

    // footpaths around the blocks and the narrow passage towards Grabina
    line(
        1.69,
        [-38.997, -56.983],
        [-39.7, -9.984],
        [-39.715, 26.428],
        [-36.041, 37.438],
        [-19.42, 53.925],
    );

    line(1.539, [-39.624, 1.992], [-12.183, 2.316]);
    line(1.621, [12.386, 3.695], [43.758, 2.686], [53.556, 0.535], [57.084, -0.745]);

    line(
        1.57,
        [38.828, -3.591],
        [39.227, -23.062],
        [37.847, -27.693],
        [22.322, -43.743],
        [1.618, -44.027],
        [-21.812, -44.456],
        [-39.29, -26.441],
    );

    line(1.642, [39.401, 3.017], [40.002, 29.418], [38.125, 37.817], [23.177, 54.32]);
    line(1.532, [53.648, 1.058], [53.633, 21.742], [66.107, 24.688]);
    line(1.786, [40.019, 29.37], [52.831, 29.094], [64.57, 19.885]);
    line(1.572, [-4.689, 51.86], [-4.66, 54.66]);
    line(1.647, [3.83, 52.054], [3.859, 55.881]);
    pave(40.562, -39.374, 56.491, -6.827);
    pave(24.477, -50.332, 41.296, -44.739);
    pave(-35.814, -3.16, -24.709, 1.39);
    pave(7.92, -9.849, 11.774, -6.235);
    pave(15.393, -6.143, 23.671, -1.598);
    pave(-22.845, -8.746, -11.692, -3.818);
    pave(16.371, 2.163, 21.852, 8.432);
    pave(3.166, 23.545, 7.885, 34.853);
    pave(-7.661, 23.122, -3.454, 33.214);

    const verge = [];

    for (const side of [-1, 1]) {
        for (let j = 0; j <= 12; j++) {
            const t = (Math.PI * j) / 12;

            verge.push([
                -0.06 + side * 9.237 * Math.cos(t),
                3.615 + side * (7.571 + 9.062 * Math.sin(t)),
            ]);
        }
    }

    kerb(f, [...verge, verge[0]], 0.178);

    for (const [x, z] of [
        [-3.24, 2.8],
        [5.627, 8.614],
        [-1.733, 13.479],
        [4.041, -7.792],
        [-5.916, -4.329],
        [2.65, 0.085],
        [-5.557, 8.241],
    ]) {
        tree(x, z, 11.25 + 3.43 * Math.sin(x), z > 4 ? 6 : 0);

        for (let i = -1; i <= 1; i++) {
            plantedBed(x + i * 1.416, z + 0.442, 1.231 + i * 0.153, 2, 1.843);
        }
    }

    for (const s of [-1, 1]) {
        for (const [x, z] of [
            [6.238, 13.248],
            [3.598, 17.093],
            [7.325, 7.638],
            [7.061, 0.145],
            [2.935, -9.767],
            [6.434, -6.362],
        ]) {
            plantedBed(s * x, z, 1.51, 2, 2.369);
        }

        for (const [x, z] of [
            [4.983, -28.15],
            [2.814, -36.642],
            [4.279, -44.941],
            [8.143, -49.59],
            [27.128, -7.194],
            [31.044, -5.621],
            [24.326, 5.855],
            [28.67, 4.676],
            [32.769, 6.067],
            [36.83, 10.552],
            [37.59, 20.87],
            [37.24, 17.245],
            [36.873, -10.761],
            [36.901, -19.589],
            [25.9, -34.598],
            [31.813, -29.97],
            [20.269, 49.172],
            [10.296, 50.967],
            [6.184, 42.875],
            [6.275, 48.648],
            [27.732, 47.375],
        ]) {
            tree(s * x, z, 11.533 + 3.016 * Math.cos(z * 1.947), Math.cos(x) > 0 ? 0 : 6);
        }
    }

    const [bx, bz, ba] = binPosition;
    tileArea(f, 54.758, 3.021, 57.946, 10.112);
    block(f, bx, bz, 6.747, 2.38, 2.437, 'wall', ba);
    // the children's playhouse and exercise bars stand in separate clearings
    tileArea(f, 42.696, 42.118, 54.731, 52.721, 1);
    tileArea(f, 41.71, 54.939, 55.815, 62.511, 1);
    block(f, playHouse[0], playHouse[1], 3.626, 2.777, 2.612, 'wall', playHouse[2]);
    block(f, barsPosition[0], barsPosition[1], 5.754, 2.756, 2.3, 'rail');
    bench(44.225, 48.607, -Math.PI * 0.5);
    bench(44.046, 56.843, -Math.PI * 0.5);
    bench(51.536, 43.04);
    line(1.693, [37.555, 39.982], [42.866, 46.247]);
    line(1.518, [52.767, 52.313], [52.836, 55.533]);
    line(1.742, [55.594, 58.049], [59.843, 58.1]);

    for (const [x, z] of [
        [41.69, 33.87],
        [48.516, 39.232],
        [57.688, 41.788],
        [42.915, 41.018],
        [56.945, 55.481],
        [40.313, 51.693],
        [35.093, -45.274],
        [-30.819, -36.356],
        [-37.581, -27.421],
        [-36.949, -13.496],
        [-35.579, -3.814],
        [-38.059, 19.874],
        [-41.326, 29.54],
        [-33.533, 44.383],
    ]) {
        tree(x, z, 11.772 + 2.912 * Math.sin(x), x < 0 ? 6 : 0);
    }
};

export const placeKomsomolskayaCars = (park, frame) => {
    const f = frame(...squareOrigin);

    for (const [x, z, a] of [
        [42.046, -31.49, 1.54],
        [42.082, -25.874, 1.62],
        [42.131, -10.03, -1.57],
        [53.381, -16.82, 1.58],
        [53.331, -22.958, 1.56],
        [53.341, -26.027, 1.56],
        [25.971, -47.511, 3.164],
        [-17.711, -6.482, 1.64],
        [-16.498, 5.723, -0.019],
        [16.671, 6.937, 3.124],
        [18.34, -5.585, 1.543],
        [12.343, 23.296, 0.838],
        [-12.372, 23.815, 2.273],
        [6.821, 30.836, -0.009],
        [-6.591, 30.712, 0.02],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.024, true);
    }
};
