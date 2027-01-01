import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {yubileynyTurnVehicles} from './yubileyny-turn-plan.js';

const half = Math.PI * 0.5;

export const westApproachForecourts = [
    [2338, -half, 2, 2, 8.118],
    [2282, -half, 4, 1, 6.238],
    [2283, Math.PI, 5, 3, 10.589],
];

export const westApproachBillboards = [
    {x: -3393.254, z: -1890.071, a: 1.415, bottom: 5.346, kind: 'faith'},
    {x: -3286.025, z: -1896.132, a: 1.394, bottom: 5.134, kind: 'service', offset: 1.203},
    {x: -3521.821, z: -1852.497, a: 1.489, bottom: 5.178, kind: 'station', offset: 1.17},
    {x: -3380.615, z: -1868.024, a: 1.54, bottom: 4.744, kind: 'junction'},
];

export const prepareWestServiceRoad = (
    cityData,
    {estate, frame, block, glow, entry, apron, hedge, tiles, lot, pave},
) => {
    const walk = createPromenadeLayout(cityData, 45_634);

    for (const {x, z, a, bottom} of westApproachBillboards) {
        block(frame(x, z, a), 0, 0, 0.369, 0.369, bottom + 3.038, 'rail');
    }

    {
        const {f, tree, plantedBed} = estate(2338, -half);
        const r = cityData.plan.roads[636];

        const point = (d, k) => {
            const p = r.at(d, k);
            return f.local(p.x, p.z);
        };

        // keep the asphalt mask used for citywide planting when cutting the garden into the yard
        pave(f, 6.682, 14.971, 11.967, 28.003, 6);
        pave(f, 6.682, 14.971, 11.967, 28.003, 2, cityData.plantingCover);
        apron(f, -13.68, 14.971, 6.682, 23.658);

        tiles(
            f,
            [
                [-13.68, 23.642],
                [6.682, 23.642],
                [11.967, 28.003],
                [-13.68, 28.003],
            ],
            'asphalt',
        );

        apron(f, -13.68, 27.991, 11.967, 32.715);

        tree(8.573, 17.716, 10.521, 2, true);
        tree(7.866, 22.351, 8.514, 0, true);
        tree(11.315, 23.763, 11.412, 6, true);

        for (let i = 0; i < 11; i++) {
            const t = i * 0.976;

            plantedBed(
                7.66 + Math.max(0, t - 6.948) * 1.163,
                16.914 + t,
                1.87 + Math.sin(i) * 0.45,
                2,
                1.542,
            );

            plantedBed(
                10.016 + Math.max(0, t - 6.584) * 1.172,
                16.286 + t,
                2.184 + Math.cos(i) * 0.533,
                3,
                1.953,
            );
        }

        tiles(
            f,
            [[-13.68, 32.698], [11.967, 32.698], point(14.011, -3.937), point(1.113, -3.937)],
            'asphalt',
        );

        entry(636, -1, 1.113, 14.011);
        lot(f, -3.394, 23.054);
        block(f, -2.496, 16.062, 8.023, 1.872, 2.426);
        glow(f, 0.489, 16.366, 3.575);

        for (let i = 0; i < 19; i++) {
            const v = 4.681 + i * 2.445;
            const x = -17.574 + Math.sin(i) * 2.161;
            tree(x, v, 15.175 + 2.956 * Math.cos(i), i % 4 ? 2 : 0, true);

            tree(
                17.632 + Math.cos(i) * 2.315,
                v,
                14.439 + 4.007 * Math.cos(i * 2.313),
                i % 3 ? 0 : 6,
                true,
            );

            if (i < 11) {
                continue;
            }

            for (const s of [-1, 1]) {
                const u = (12.252 - (i - 11) * 0.693) * s;
                plantedBed(u + s * 1.472, v, 1.923 + Math.sin(i) * 0.512, 2, 1.788);
                plantedBed(u + s * 2.028, v + 0.784, 0.974 + Math.cos(i) * 0.274, 3, 1.898);
            }
        }

        block(f, 8.789, 48.756, 2.457, 0.119, 1.525, 'rail');
        block(f, 3.19, 15.753, 6.464, 1.093, 5.816);

        for (let i = 0; i < 24; i++) {
            plantedBed(
                12.248 + i * 1.752,
                49.172 + 0.932 * Math.cos(i),
                1.661 + 0.644 * Math.sin(i * 1.17),
                i % 6 ? 2 : 3,
                2.126,
            );
        }
    }

    {
        const {f, tree, plantedBed} = estate(2282, -half);
        // the forecourt opens onto the lane, with a triangular grass island by the crossing
        apron(f, -10.415, 7.877, 11.435, 24.27);

        tiles(
            f,
            [
                [-10.415, 24.252],
                [11.435, 24.252],
                [4.115, 30.476],
                [-10.463, 30.439],
            ],
            'asphalt',
        );

        tiles(
            f,
            [
                [-10.463, 30.419],
                [4.115, 30.435],
                [5.847, 34.074],
                [-10.475, 36.628],
            ],
            'asphalt',
        );

        apron(f, -11.401, -3.489, -6.84, 33.463);

        tiles(
            f,
            [
                [-13.139, 36.411],
                [-6.607, 35.631],
                [-7.283, 44.871],
                [-13.285, 45.017],
            ],
            'asphalt',
        );

        entry(581, -1, 391.461, 427.681);
        lot(f, 0, 14.191);

        for (const x of [-9.128, -4.12, -0.617, 3.174]) {
            block(f, x, 8.172, 0.38, 1.058, 4.922);
        }

        block(f, -8.179, 3.646, 1.782, 8.957, 5.437);
        block(f, 5.541, 8.136, 5.655, 0.694, 3.575);
        block(f, 10.221, 3.724, 3.291, 7.573, 2.767);
        glow(f, -5.66, 8.811, 4.869, 0xf5_eb_d7);
        glow(f, 5.589, 8.342, 4.566, 0xe7_ef_f8);

        for (let i = 0; i < 16; i++) {
            const x = -19.41 - 1.383 * Math.cos(i);
            const v = -12.181 + 2.624 * i;
            tree(x - 5.078, v, 12.623 + 4.411 * Math.cos(i * 7.339), i % 3 ? 0 : 6, true);
            plantedBed(x, v, 1.663 + 0.639 * Math.cos(i * 2.934), 2, 1.947);
            plantedBed(x - 0.89, v + 1.266, 0.833 + 0.396 * Math.sin(i * 1.527), 3, 1.692);

            if (i % 3 === 0) {
                tree(
                    15.665 + Math.sin(i * 1.459),
                    v - 10.828,
                    12.645 + Math.sin(i) * 3.581,
                    0,
                    true,
                );
            }
        }

        hedge(f, 11.612, 15.16, 11.252, 22.991, 0.718, 11);
        walk(f, -2.067, 10.192, 2.799, 10.2, 1, -0.04);
    }

    {
        const {f, tree, plantedBed} = estate(2283, Math.PI);
        apron(f, -22.767, 4.521, 22.851, 19.354);
        apron(f, -10.172, 18.963, 7.295, 26.143);
        entry(581, -1, 336.02, 351.266);
        lot(f, 5.773, 11.091);
        block(f, -3.396, 5.834, 4.361, 2.525, 3.496);
        glow(f, -3.351, 6.881, 2.972);
        walk(f, -15.217, 8.146, 18.881, 8.112, 2, -0.057);

        for (const side of [-1, 1]) {
            for (let i = 0; i < 9; i++) {
                const u = i * 3.436 - 8.91,
                    x = side * (24.346 + Math.sin(u));

                tree(x, u, 14.438 + 2.748 * Math.cos(i * 1.886), i % 5 ? 2 : 4, true);
                plantedBed(x * 0.981, u, 0.992 + 0.456 * Math.sin(i), 2, 1.824);
            }
        }
    }
};

export const placeWestApproachCars = (cityData, park) => {
    const rows = [
        ...yubileynyTurnVehicles.map(([id, spots]) => [id, 0, spots]),
        [
            2282,
            -half,
            [
                [-7.28, 18.718, 0.047],
                [-1.056, 16.877, -0.018],
                [7.072, 15.544, -1.374],
            ],
        ],
        [
            2283,
            Math.PI,
            [
                [-15.844, 10.381, -1.462],
                [-10.361, 10.777, 1.45],
                [5.556, 10.814, 1.617],
                [13.112, 10.887, -1.524],
                [19.032, 10.983, 1.656],
            ],
        ],
        [
            2338,
            -half,
            [
                [-10.116, 28.671, -1.253],
                [-7.846, 22.57, 0.084],
                [-3.763, 21.746, 0.038],
                [0.193, 21.21, 3.024],
                [4.829, 24.68, 2.964],
                [9.752, 30.678, -0.173],
            ],
        ],
    ];

    for (const [id, turn, cars] of rows) {
        const b = cityData.architecture[id];

        const a = b.a + turn,
            c = Math.cos(a),
            s = Math.sin(a);

        for (const [u, v, yaw] of cars) {
            park(b.x + c * u - s * v, b.z + s * u + c * v, a + yaw, false, -0.043, true);
        }
    }
};
