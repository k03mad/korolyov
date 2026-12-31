import {addVergeGuardrail} from '../../roads/guardrails.js';

export const prepareOverpassCourt = (
    cityData,
    {estate, frame, block, pad, apron, tiles, entry},
) => {
    const {roads} = cityData.plan;
    const drive = roads[2248];
    const f = frame(drive.rows[0].x, drive.rows[0].z, drive.rows[0].a);
    const {tree, plantedBed} = estate(f);

    // the outer row is on asphalt at the top of the bank, above the steel beam
    apron(f, -9.327, -43.1, 5.75, -0.175);
    apron(f, -8.705, -51.741, 5.76, -42.9);
    apron(f, -4.48, -4.51, 5.75, 4.173);
    apron(f, -2.61, -79.261, 5.73, -51.524);

    tiles(
        f,
        [
            [-4.94, -61.34],
            [-2.17, -61.34],
            [-2.17, -51.64],
            [-8.72, -51.64],
        ],
        'asphalt',
    );

    const cars = '01101011001101110';

    pad(
        f,
        -6.12,
        -26.244,
        -Math.PI / 2,
        Array.from(cars, k => k === '1'),
        2.801,
    );

    // short parallel bays follow the inside bend up to the arch on Dzerzhinskogo
    const base = frame(0, 0, 0);

    for (let i = 78; i < 153; i += 5) {
        const point = (d, side) => {
            const q = drive.at(d, side);
            return [q.x, q.z];
        };

        tiles(
            base,
            [point(i, 2.4), point(i + 5, 2.4), point(i + 5, 5.314), point(i, 5.314)],
            'asphalt',
            -0.024,
        );
    }

    for (const [x, z, height, kind] of [
        [-11.4, -5.7, 12.331, 2],
        [-13.43, -10.71, 10.744, 0],
        [-10.42, -16.31, 7.633, 1],
        [-10.54, -28.3, 4.11, 0],
        [-10.5, -31.51, 3.737, 0],
        [-10.18, -43.46, 3.086, 0],
        [-8.102, -53.4, 8.122, 1],
        [-6.44, -63.32, 12.647, 0],
        [-5.46, -67.841, 9.247, 0],
        [-4.25, -73.273, 12.535, 1],
        [-4.11, -78.38, 11.23, 1],
        [-0.174, -91.52, 10.99, 0],
        [7.749, -102.1, 11.21, 1],
        [10.977, -104.98, 9.846, 0],
        [18.243, -114.173, 11.041, 2],
        [24.32, -122.911, 11.67, 1],
        [32.034, -127.474, 10.722, 0],
        [39.24, -132.769, 9.747, 2],
    ]) {
        tree(x, z, height, kind, false, true);
    }

    for (const [x, z, h] of [
        [-13.28, -17, 1.412],
        [-12.84, -18.456, 1.192],
        [-10.05, -33.822, 0.681],
        [-11.53, -49.16, 1.924],
        [-11.47, -50.5, 1.68],
        [-9.12, -55.47, 1.161],
        [-6.344, -69.312, 1.24],
        [4.187, -99.12, 1.38],
        [23.25, -121, 1.25],
        [29, -126.09, 1.31],
        [31, -126.65, 1.28],
        [34, -130.21, 1.34],
    ]) {
        plantedBed(x, z, h, 0);
    }

    const arms = [
        [2156, 74.632, roads[2156].length, 8.136, 7.988],
        [2176, 0, roads[2176].length, 7.988, 6.531],
        [2144, 0, 19.1, 6.674, 3.112],
        [2144, 19.1, 161.43, 3.112],
        [2143, 0, 69.884, -4.775],
        [2147, 0, 32.557, 6.321, 2.806],
        [2147, 32.557, 38.73, 2.806],
    ];

    for (const run of arms) {
        addVergeGuardrail(cityData, ...run);
    }

    const signs = [];

    for (const [id, d, u, type] of [
        [2176, 11.44, 8.407, 'tow'],
        [2144, 28.167, 4.23, 'stop'],
    ]) {
        const p = roads[id].at(d, u);
        const [x, z] = f.local(p.x, p.z);
        signs.push([x, z, p.a - f.a, type]);
        block(f, x, z, 0.082, 0.082, 3.116, 'rail');
    }

    cityData.overpassCourt = {f, signs};
    entry(2248, -1, 0, 51.58);
};

export const placeOverpassCourtCars = (cityData, park) => {
    const drive = cityData.plan.roads[2248];

    for (const d of [
        16.532, 23.193, 29.574, 42.834, 48.932, 55.212, 68.71, 74.843, 86.682, 93.683, 99.871,
        113.472, 119.862, 133.723, 140.151,
    ]) {
        const p = drive.at(d, d < 78 ? 4.324 : 4.119);
        park(p.x, p.z, p.a + (d % 3 > 1 ? 0 : Math.PI), false, -0.012, true);
    }
};
