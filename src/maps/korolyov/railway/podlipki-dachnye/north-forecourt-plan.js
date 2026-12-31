import {fixture} from '../../../../city/furniture/fixtures.js';
import {rect} from '../../../../core/planar.js';

import {podlipkiStationAxis} from './concourse-plan.js';

const [X, Z] = podlipkiStationAxis;

const world = ([x, z]) => [X + x, Z + z];

const corner = [
    [104.824, -42.313],
    [106.411, -42.686],
    [107.716, -43.614],
    [109.203, -46.063],
    [110.041, -48.135],
    [110.427, -50.102],
    [110.531, -52.166],
];

export const prepareNorthForecourt = (f, {tiles, kerb, entry}) => {
    // connect adjacent north and south edges in the shared station frame
    const surface = bands => {
        for (let i = 1; i < bands.length; i++) {
            const [x, north, south] = bands[i - 1],
                [u, start, end] = bands[i];

            tiles(
                f,
                [
                    [x, north],
                    [u, start],
                    [u, end],
                    [x, south],
                ],
                'asphalt',
                -0.024,
            );
        }
    };

    surface([
        [41.943, -58.476, -41.893],
        [69.811, -58.816, -42.084],
        [76.586, -65.209, -42.131],
        [79.116, -65.564, -42.148],
        [82.098, -65.986, -42.162],
        [82.342, -66.492, -42.165],
        [99.799, -67.261, -42.281],
        ...corner.map(([x, z]) => [x, -67.261, z]),
    ]);

    // leave the tip of the pavement under the crossing sign
    surface([
        [79.116, -86.921, -68.86],
        [82.342, -86.925, -66.492],
        [99.799, -87.028, -67.261],
        [110.531, -87.028, -67.261],
    ]);

    // the footway on the west side of Sadovaya ends at the painted island
    entry(762, 1, 550.01, 558);
    entry(786, 1, 0, 13);

    kerb(
        f,
        [
            [42.841, -41.893],
            [79.984, -42.154],
        ],
        1.063,
    );

    kerb(f, [[84.564, -42.177], ...corner, [110.387, -61.352]], 1.063);
};

export const addForecourtCrossing = (cityData, crossings) => {
    const {plan, add, registry, land} = cityData;
    // the footpath spans the whole forecourt, well beyond the edges of the service lane
    const road = plan.roads[763];
    crossings.push({...road.at(15.798), road});

    for (const [u, v, side] of [
        [79.69, -40.823, -1],
        [81.849, -66.767, 1],
    ]) {
        const x = X + u,
            z = Z + v;

        const y = land(x, z);
        const a = -Math.PI * 0.5 - 0.134;

        const b = rect(x, z, 0.154, 0.154, a);
        add(b, 3.8, 'rail');
        registry.add('zebra', {x, z, a, y, side, body: fixture(b, 'cross', y)});
    }
};

export const drawNorthForecourtMarkings = ({stroke}) => {
    // straight stripes across the bend, from the station canopy to the corner café
    for (let i = 0; i < 46; i++) {
        const x = X + 82.346 - 0.0673 * i,
            z = Z - 42.591 - 0.496 * i;

        stroke(
            [
                [x - 1.865, z + 0.253],
                [x + 1.865, z - 0.253],
            ],
            0.499,
            0.034,
            i % 2 ? [1.282, 0.847, 0.239] : [1.141, 1.116, 1.024],
        );
    }

    const ring = Array.from({length: 49}, (_, i) => {
        const angle = (i * Math.PI) / 24;
        return world([100.152 + 4.313 * Math.cos(angle), -66.805 + 4.313 * Math.sin(angle)]);
    });

    stroke(ring, 0.148, 0.039, [0.873, 0.844, 0.763]);

    const busBay = Array.from({length: 7}, (_, i) =>
        world([i % 2 ? 111.36 : 113.67, -71.721 - i * 2.172]),
    );

    stroke(busBay, 0.141, 0.035, [1.29, 0.784, 0.074]);

    const left = [98.37, -74.593],
        right = [105.875, -73.552],
        tip = [105.47, -87.064];

    stroke(
        [left, tip, right, [102.561, -74.572], [100.854, -74.694], left].map(point => world(point)),
        0.139,
    );

    for (let i = 1; i <= 5; i++) {
        const t = i * 0.184;

        const x = tip[0] + t * (left[0] - tip[0]),
            z = tip[1] + t * (left[1] - tip[1]);

        const end = z - 3.914 * t;

        stroke(
            [
                [x, z],
                [tip[0] + 0.03 * (end - tip[1]), end],
            ].map(point => world(point)),
            0.38,
        );
    }
};

export const placeNorthMinibuses = ({podlipki}, park) => {
    for (const [x, z, a, line] of [
        [84.473, -75.766, 3.129, 8],
        [87.811, -75.628, 3.131, 10],
        [71.593, -44.04, -1.597, 2],
    ]) {
        park(...podlipki.at(x, z), a, false, 0, true, true, line);
    }
};
