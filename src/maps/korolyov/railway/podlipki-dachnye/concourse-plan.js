// the two trusses meet over the platform, with three independent accessible landings
export const PODLIPKI_CONCOURSE_HEIGHT = 9.541;
export const PODLIPKI_PLATFORM_END = 26.784;
export const podlipkiStationAxis = [-3244.4, -1261];

export const podlipkiVestibules = [
    {x: 0.373, z: -36.85, width: 9.487, depth: 12.3, turn: Math.PI},
    {x: 0.373, z: 35.15, width: 9.487, depth: 9.7, turn: 0},
];

export const podlipkiCladding = [
    [
        [-10.2, 27.8],
        [42.6, 27.8],
        [42.7, 40.2],
        [32.42, 40.2],
        [32.42, 38.93],
        [27.73, 38.93],
        [27.73, 40.2],
        [14, 40.987],
        [-5.66, 41.149],
        [-10.6, 32],
        [-10.2, 27.8],
    ],
    [
        [-6.9, -27.8],
        [8.8, -28],
        [8.8, -37.4],
        [8.6, -47.2],
        [-7.3, -47],
        [-6.9, -27.8],
    ],
    [
        [-5.67, 4.412],
        [22.432, 3.54],
        [26.711, 3.16],
        [28.476, 1.99],
        [28.477, -3.739],
        [23.386, -3.664],
        [23.356, -2.681],
    ],
    [
        [-5.67, 4.412],
        [-5.916, -3.067],
    ],
];

// post centres at the front of the shopping arcade and on the track side
export const podlipkiSouthShed = {
    from: 43.672,
    to: 102.466,
    back: 24.79,
    front: 41.141,
    eave: 5.623,
    rise: 1.382,
    color: 0xd4_8a_35,
    columns: [45.921, 56.723, 67.489, 78.963, 90.23, 99.151],
    aisles: [28.514, 40.076],
};

export const podlipkiNorthShed = {
    from: 47.353,
    to: 109.361,
    back: -42.463,
    front: -26.978,
    eave: 5.134,
    rise: 0.571,
    columns: [48.161, 58.084, 68.251, 78.194, 88.15, 98.372, 106.411],
    aisles: [-40.376, -28.307],
};

const shedPlan = (frame, {block, glow, pave}, s, cityData) => {
    const {columns, aisles, from, to, back, front, eave} = s;

    for (const x of columns) {
        for (const z of aisles) {
            block(frame, x, z, 0.306, 0.306, eave, 'rail');
        }
    }

    const u = (from + to) * 0.5,
        v = (back + front) * 0.5;

    const [x, z] = frame.at(u, v),
        r = (to - from) * 0.5;

    const cap = cityData.land(x, z) + eave - 0.924;

    cityData.roofs.add(
        {
            x,
            z,
            s: frame.s,
            c: frame.c,
            a: frame.a,
            left: -r,
            right: r,
            half: (front - back) * 0.5,
            cap,
            overpass: true,
        },
        x,
        z,
        r + 3,
        r + 3,
    );

    for (let i = 1; i < columns.length; i += 2) {
        glow(frame, (columns[i - 1] + columns[i]) * 0.5, aisles[1], eave - 0.9, 0xff_e4_c4);
    }

    pave(frame, from, back, to, front);
};

export const preparePodlipkiConstructionSite = (cityData, frame, {block, pave, glow}) => {
    cityData.podlipki = frame;

    for (const shed of [podlipkiSouthShed, podlipkiNorthShed]) {
        shedPlan(frame, {block, glow, pave}, shed, cityData);
    }

    for (const id of [279, 280, 319, 321, 322]) {
        cityData.replacedFences.add(id);
    }

    const [x, z] = frame.at(0, -0.2);
    const cap = cityData.land(frame.x, frame.z) + PODLIPKI_CONCOURSE_HEIGHT - 1.026;

    cityData.roofs.add(
        {
            x,
            z,
            s: frame.s,
            c: frame.c,
            a: frame.a,
            left: -2.861,
            right: 2.861,
            half: 30.54,
            cap,
            overpass: true,
        },
        x,
        z,
        40,
        40,
    );

    for (const b of podlipkiVestibules) {
        block(frame, b.x, b.z, b.width, b.depth, PODLIPKI_CONCOURSE_HEIGHT + 3.83);

        pave(
            frame,
            b.x - b.width * 0.5 - 2,
            b.z - b.depth * 0.5 - 0.3,
            b.x + b.width * 0.5 + 3,
            b.z + b.depth * 0.5 + 0.32,
        );

        glow(frame, b.x, b.z, 4.53, 0xff_ef_d7);
    }

    for (const line of podlipkiCladding) {
        for (let i = 1; i < line.length; i++) {
            const [u, v] = line[i - 1],
                [innerX, innerZ] = line[i];

            block(
                frame,
                (u + innerX) * 0.5,
                (v + innerZ) * 0.5,
                Math.hypot(u - innerX, v - innerZ) + 0.046,
                0.151,
                line === podlipkiCladding[0] || line === podlipkiCladding[1] ? 2.078 : 2.552,
                'rail',
                Math.atan2(innerZ - v, innerX - u),
            );
        }
    }

    block(frame, 10.471, -0.489, 31.72, 4.433, 5.97, 'wall', -0.028);
    block(frame, 25.99, -1.84, 4.219, 5.585, 2.1, 'wall', -0.028);
    block(frame, 5.769, 34.861, 2.932, 3.168, 13.43);
    block(frame, -5.491, -36.687, 2.934, 3.123, 13.43);
    block(frame, 36.614, 35.448, 5.992, 2.574, 3.005);
    pave(frame, -4.41, -3.666, 27.06, 2.074, 17);
    pave(frame, 7.36, 28.14, 42.33, 40.214);
    glow(frame, 19.711, -0.792, 5.837, 0xff_e6_c6);
    glow(frame, 30.523, 36.362, 5.4, 0xff_ef_d7);
};

// dispatch queue beside the covered entrance, with the marked platform kept free
export const placePodlipkiMinibuses = (cityData, park) => {
    const stops = [
        [51.159, 42.982, -1.582, 17],
        [64.151, 43.156, -1.551, 1, true],
        [82.312, 42.808, -1.563, 5],
        [90.516, 42.762, -1.592, 12],
    ];

    for (const [x, z, a, line, coach] of stops) {
        park(...cityData.podlipki.at(x, z), a, false, 0, true, true, line, coach);
    }
};
