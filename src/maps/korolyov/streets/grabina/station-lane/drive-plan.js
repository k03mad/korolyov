import {prepareConstructionSite} from '../../../../../city/infrastructure/construction/site-plan.js';
import {rect} from '../../../../../core/planar.js';

export const gateAxis = [-3301.2, -1393.4, 0];
export const carParkAxis = [-3300, -1320, 0];
export const logHouseDoors = [-9.884, 9.884];

// the new concourse occupies the south-east corner of the original car park
export const concourseYard = {
    origin: carParkAxis,
    soil: [
        [0.214, 10.582, 41.883, 30.839],
        [24.792, 2.669, 42.279, 10.641],
    ],
    cabins: [
        [5.312, 12.433, 0, 0x80_93_9d],
        [11.799, 12.496, 0, 0xb6_b8_bf],
        [2.209, 19.812, -Math.PI / 2, 0x81_97_a1],
        [2.294, 26.187, -Math.PI / 2, 0x90_98_97],
    ],
    stocks: [
        [18.619, 14.4, 0.079, 2],
        [20.376, 14.446, 0.057, 1],
        [28.039, 6.237, 0.067, 2],
        [29.824, 6.184, 0.015, 2],
    ],
    pipes: [
        [34.928, 7.898, -0.02, 6.993, 3],
        [8.95, 27.295, -0.147, 5.668, 2],
    ],
};

export const addStationLane = (links, sides) => {
    const fork = [-32_996, -13_358];
    const merge = [-32_994, -13_208];
    const stops = links[574][6];
    stops.splice(stops.indexOf(21), 0, 20);

    links.push(
        [
            0,
            0,
            72,
            2,
            256,
            [
                -33_028,
                -14_068,
                -33_012,
                -14_018,
                -33_012,
                -13_873,
                -33_003,
                -13_549,
                ...fork,
                ...merge,
            ],
            [0, 4, 5],
        ],

        // return aisle along the timber house, continuing east towards the north concourse
        [
            0,
            0,
            54,
            1,
            0,
            [
                ...fork,
                -33_262,
                -13_356,
                -33_290,
                -13_351,
                -33_316,
                -13_334,
                -33_330,
                -13_309,
                -33_332,
                -13_276,
                -33_326,
                -13_247,
                -33_306,
                -13_223,
                -33_276,
                -13_211,
                -33_250,
                -13_208,
                ...merge,
                -32_613,
                -13_216,
            ],
            [0, 10, 11],
        ],
    );

    sides[740][2] = 0.745;
    sides[2655][2] = 0.713;
    sides[2663][2] = 1.069;
    sides[740][1] = [-32_951, -13_400, -32_816, -13_398, -32_798, -13_382, -32_760, -13_412];

    sides[2655][1] = [
        -32_960, -13_481, -32_951, -13_400, -32_968, -13_312, -32_966, -13_246, -32_758, -13_248,
    ];

    sides[2663][1] = [-33_049, -13_206, -33_049, -13_123, -33_056, -13_089, -33_055, -12_892];

    sides[918][1] = [
        -32_409, -13_193, -32_502, -13_188, -32_554, -13_188, -32_578, -13_198, -32_603, -13_208,
    ];
};

export const stationBays = [
    [-16.886, -21.243, 2.748, [1, 0, 1, 1, 0, 1, 0, 1]],
    [-17.572, -8.079, 2.714, [0, 1, 0, 1, 0, 1, 1, 1]],
    [-21.072, 4.717, 2.768, [1, 0, 1, 0, 1, 1, 0, 1, 2]],
    [10.929, -16.617, 2.711, [1, 1, 0, 1, 0]],
    [12.057, -10.724, 2.678, [0, 1, 1, 0, 1, 1]],
    [9.978, 4.779, 3.682, [0, 1, 0, 0, 1, 0, 1]],
];

export const placeStationLaneCars = (cityData, park, frame) => {
    const f = frame(...carParkAxis);

    for (const [x, z, step, row] of stationBays) {
        for (const [i, type] of row.entries()) {
            if (!type) {
                continue;
            }

            const u = x + (i + 0.5 - row.length * 0.5) * step;

            park(
                ...f.at(u, z + 0.071 * Math.sin(u)),
                (i % 2 ? Math.PI : 0) + Math.cos(u) * 0.031,
                false,
                -0.024,
                true,
                type === 2,
            );
        }
    }
};

export const prepareStationLane = (cityData, helpers) => {
    const {estate, apron, kerb, block, path, glow, entry} = helpers;
    const [x, z, a] = carParkAxis;
    const {f, railing, tree, plantedBed} = estate({x, z, a});

    for (const bounds of concourseYard.soil) {
        helpers.pave(f, ...bounds, 7, cityData.plantingCover);
    }

    prepareConstructionSite(cityData, helpers, concourseYard);

    const surface = (l, b, r, t) => apron(f, l, b, r, t, -0.024, cityData.plantingCover);
    entry(574, -1, 604.616, 616.701);
    // keep the original sampling sequence for trees further down Grabina
    const grabina = cityData.plan.roads[574];

    grabina.vergeJunctions = grabina.crosses.filter(
        cross => !cross.node.edges.some(edge => edge.road.id === 3157 || edge.road.id === 3159),
    );

    surface(-5.238, -83.681, 3.668, -24.268);
    surface(-36.221, -24.433, 5.138, 7.919);
    surface(4.973, -20.202, 20.312, 7.948);
    surface(20.202, -6.812, 42.435, 1.666);
    surface(42.35, -1.571, 45.737, 1.619);
    surface(20.301, 1.551, 23.826, 7.946);
    surface(-5.955, 7.879, -0.674, 24.402);
    surface(-5.941, 7.862, 24.079, 9.934);
    surface(-8.098, 4.013, -5.911, 17.392);
    const gate = estate({x: gateAxis[0], z: gateAxis[1], a: gateAxis[2]}).f;
    // this island sits between the two traffic lanes, inside the road surface
    const island = rect(gate.x, gate.z, 0.924, 7.054, gate.a);
    island.site = true;
    cityData.add(island, 1.296, 'rail');
    glow(gate, 0, -1.882, 1.538);
    glow(gate, 0, 1.882, 1.538);

    kerb(
        f,
        [
            [3.771, -22.432],
            [3.188, -42.187],
            [2.671, -65.18],
            [2.613, -81.12],
        ],
        2.064,
    );

    path(f, 4.812, -22.43, 4.892, -20.159, 1.652, 3);

    // the old outline enclosed the new western loop and cut across the parking aisles
    for (const id of [258, 270, 309, 313, 314]) {
        cityData.replacedFences.add(id);
    }

    const line = (u, v, r, t) => railing(u, v, r, t, 0x21_49_9e, 1.938, 17);
    railing(5.5, -80.8, 21, -81.1, 0x29_63_4d, 1.721, 12);
    railing(21, -81.1, 21.5, -61.7, 0x29_63_4d, 1.721, 12);
    line(5.5, -80.8, 6.4, -21.347);
    line(6.4, -21.347, 18.64, -21.562);
    line(20.2, -16.7, 20.307, -7.244);
    line(20.307, -7.244, 27.522, -7.287);
    line(27.522, -7.287, 39.717, -8.943);
    line(39.717, -8.943, 40.641, -15.091);
    line(39.717, -8.943, 42.42, -8.964);
    line(-0.48, 10.063, 24.292, 10.062);
    line(24.292, 10.062, 24.291, 2.106);
    line(24.291, 2.106, 42.751, 1.959);
    line(42.751, 1.959, 42.914, 12.038);
    line(42.914, 12.038, 48.301, 12);
    line(-0.48, 10.063, -0.479, 32.689);
    railing(-36.195, 8.314, -9.984, 8.314, 0xe3_dd_d6, 0.985, 9);
    railing(-9.984, 8.314, -9.973, 14.578, 0xe3_dd_d6, 0.985, 9);
    railing(-9.973, 17.103, -9.973, 31.128, 0xe3_dd_d6, 0.985, 9);
    railing(-9.973, 31.128, -0.479, 32.689, 0xb7_b9_b6, 2.011, 12);
    railing(-0.479, 32.689, 48.7, 31.2, 0xb7_b9_b6, 2.011, 12);

    const house = estate(2332).f;

    for (const u of logHouseDoors) {
        block(house, u, 5.676, 2.171, 1.112, 0.276);
        glow(house, u, 6.113, 2.51);
        path(house, u, 6.435, u, 8.442, 1.228, 2);
    }

    path(house, -18.751, 8.442, 16.801, 8.442, 1.393, 2);
    path(house, -18.751, 8.442, -9.193, 19.696, 1.518, 2);
    path(house, -18.751, 8.442, -22.647, 5.118, 1.413, 2);
    path(house, 16.801, 8.442, 24.981, 13.661, 1.141, 2);
    path(house, 24.981, 13.661, 34.949, 12.987, 1.123, 2);
    const office = estate(2331).f;
    block(office, -0.893, -10.492, 1.627, 0.894, 1.677);
    block(office, -6.524, -10.528, 0.29, 0.315, 8.314, 'pole');
    block(office, 12.845, 8.071, 0.93, 0.924, 26.418, 'pole');
    block(office, 1.333, -7.713, 1.895, 1.107, 0.388);
    block(office, 8.571, -3.775, 1.111, 2.322, 0.476);
    apron(office, 0.619, -10.878, 10.61, -8.139, -0.024, cityData.plantingCover);
    apron(office, 9.331, -8.16, 10.571, -4.197, -0.024, cityData.plantingCover);
    apron(office, 9.298, -5.392, 14.383, -4.131, -0.024, cityData.plantingCover);
    path(office, 1.333, -8.474, 1.333, -10.131, 1.377, 3);
    path(office, 1.333, -10.131, 10.029, -10.131, 1.198, 3);
    path(office, 10.029, -10.131, 10.029, -4.767, 1.083, 3);
    path(office, 10.029, -4.767, 14.178, -4.767, 1.154, 3);
    glow(office, 1.333, -7.966, 2.722);
    glow(office, 8.748, -3.775, 2.82);

    for (const [u, v, h, k] of [
        [-32.718, -28.723, 12.665, 0],
        [-36.051, -25.893, 9.747, 2],
        [-29.593, -26.886, 11.488, 6],
        [-39.255, -25.967, 12.082, 3],
        [-44.659, -23.529, 11.818, 6],
        [-49.788, -20.424, 8.992, 0],
        [-60.733, -24.523, 8.824, 2],
        [-70.451, -26.972, 11.712, 0],
        [-77.18, -16.305, 12.256, 3],
        [-81.283, -7.634, 14.036, 0],
        [-70.69, 0.105, 16.418, 0],
        [-58.482, 0.764, 10.874, 6],
        [-50.276, -0.798, 15.675, 0],
        [-46.854, 4.776, 15.429, 2],
        [-38.145, 1.953, 10.778, 3],
        [-34.529, 11.957, 11.217, 0],
        [-36.104, 19.027, 12.091, 3],
        [-31.912, 24.373, 14.337, 4],
        [-28.881, 32.808, 10.546, 6],
        [-17.872, 31.491, 10.978, 0],
        [9.21, -71.444, 13.589, 2],
        [13.521, -77.485, 12.187, 0],
        [9.037, -62.412, 13.185, 3],
        [16.578, -60.451, 13.045, 0],
        [11.143, -49.772, 11.388, 4],
        [12.723, -42.577, 13.391, 3],
        [9.313, -35.893, 11.986, 6],
        [15.021, -29.616, 10.133, 2],
        [17.893, -25.994, 10.817, 0],
    ]) {
        tree(u, v, h, k);
    }

    for (let i = 0; i < 11; i++) {
        plantedBed(
            -69.585 + 1.958 * i,
            -21.545 + 0.538 * Math.sin(i),
            1.264 + 0.133 * Math.cos(i),
            3,
        );
    }

    for (let i = 0; i < 9; i++) {
        plantedBed(
            -47.328 + i * 0.984,
            1.721 + Math.sin(i) * 1.656,
            1.367 + 0.209 * Math.cos(i),
            0,
        );
    }

    for (let i = 0; i < 17; i++) {
        plantedBed(8.381 + Math.sin(i) * 0.66, -78.38 + i * 3.017, 1.289 + 0.16 * Math.cos(i), 0);
    }
};
