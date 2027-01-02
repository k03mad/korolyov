import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

// ось X направлена вдоль Комитетской к лицею, въезд справа от бетонных блоков
export const parkingAxis = [-882.981, -1394.058, -0.162634];
export const doorBay = -7.502;
export const accessiblePost = [21.347, -27.058, -0.746];

export const wheelStops = [
    [6.821, -7.226, 0.085, 3.669],
    [10.954, -7.159, -0.014, 3.691],
    [16.323, -17.145, -0.311, 3.211],
];

export const lowFence = [
    [
        [10.86, -24.86],
        [10.51, -23.669],
        [10.713, -22.186],
        [11.523, -21.766],
    ],
    [
        [15.197, -24.433],
        [17.138, -25.938],
        [21.21, -25.388],
        [25.896, -27.583],
        [29.978, -31.873],
        [31.136, -37.254],
        [27.717, -40.413],
    ],
];

const visitorCars = [
    [7.235, -10.492, -1.558],
    [9.264, -13.572, -1.492],
    [12.802, -18.761, 0.676],
    [23.322, -21.314, -0.242],
    [26.446, -22.178, 3.051],
    [29.592, -22.617, 3.082],
    [30.166, -13.315, 1.467],
    [30.051, -9.843, -1.521],
    [43.981, -5.576, -1.549],
];

const plantApproaches = ({tree, plantedBed}) => {
    for (const [x, z, h, k] of [
        [8.44, -24.347, 15.913, 2],
        [9.153, -18.423, 14.871, 2],
        [13.336, -28.622, 8.363, 2],
        [16.863, -27.179, 12.436, 2],
        [19.514, -30.394, 13.815, 2],
        [24.49, -31.483, 15.182, 2],
        [29.871, -34.161, 12.414, 6],
        [24.852, -28.219, 11.551, 6],
        [31.086, -27.117, 13.717],
        [36.456, -17.314, 13.296],
        [38.482, -24.541, 12.035, 6],
        [42.113, -26.094, 10.451],
        [36.76, -13.879, 12.67, 6],
        [44.316, -12.289, 11.824],
        [41.738, -21.831, 14.643],
        [5.01, -16.19, 9.842],
        [2.143, -13.16, 12.963, 6],
        [1.764, -10.65, 13.841],
    ]) {
        tree(x, z, h, k, true, k === 2, true);
    }

    for (let i = 0; i < 32; i++) {
        const x = 36.171 + 4.784 * (i % 7) + 0.712 * Math.sin(i),
            z = -9.558 - 4.439 * Math.floor(i / 7) + 0.856 * Math.cos(i);

        if (i % 3 !== 0) {
            tree(x, z, 10.46 + Math.cos(i * 5.337) * 2.21, i % 4 === 0 ? 6 : 1, true, false, true);
        }

        plantedBed(x + 0.531, z - 1.11, 1.492 + 0.413 * Math.sin(i * 1.74), 2, 3.418);
    }

    for (let i = 0; i < 11; i++) {
        const x = -16.027 + i * 1.794,
            z = -7.862 + 0.303 * Math.cos(i);

        if (i % 3 === 0) {
            tree(x, z, 10.86 + 1.273 * Math.sin(i * 1.714), 6, true, false, true);
        }

        plantedBed(x, z + 0.908, 2.244 + 0.496 * Math.sin(i * 0.888), 2, 3.774);
    }
};

export const prepareMigrationOffice = (cityData, helpers, garage) => {
    const {frame, estate, block, entry, tiles, lot, glow} = helpers;
    const {f: office} = estate(3284, Math.PI);
    const f = frame(...parkingAxis);
    const road = cityData.plan.roads[1206];

    const edge = d => {
        const p = road.at(d, 4.019);
        return f.local(p.x, p.z);
    };

    entry(1206, 1, 474.011, 484.771);
    entry(1206, 1, 489.466, 518.793);
    road.vergeCover ??= new Map();
    const cover = road.vergeCover;

    tiles(
        f,
        [edge(484.831), edge(473.953), [48.297, -6.926], [38.795, -6.988]],
        'earth',
        -0.027,
        cover,
    );

    // площадка без сплошной разметки, два ряда оставляют проезд к воротам за домом
    tiles(
        f,
        [
            edge(518.895),
            edge(504.134),
            edge(489.399),
            [33.177, -8.024],
            [33.19, -21.817],
            [31.873, -30.01],
            [29.153, -31.584],
            [19.142, -25.585],
            [16.16, -25.073],
            [13.465, -26.014],
            [9.751, -22.254],
            [4.103, -14.879],
            [4.493, -10.228],
            [-3.035, -7.787],
            edge(525.467),
        ],
        'earth',
        -0.027,
        cover,
    );

    tiles(
        office,
        [
            [doorBay - 2.418, 6.886],
            [doorBay + 2.056, 6.886],
            [doorBay + 1.821, 11.937],
            [doorBay - 2.177, 12.012],
        ],
        'asphalt',
        -0.02,
        cover,
    );

    for (const [i, t] of cover) {
        if (!cityData.plantingCover.has(i)) {
            cityData.plantingCover.set(i, t);
        }
    }

    lot(f, 20.55, -21.81, null, park => {
        for (const [x, z, a] of visitorCars) {
            park(...f.at(x, z), f.a + a, false, -0.052, true);
        }

        // под навесом у первых синих ворот
        park(...garage.at(-4.974, 2.935), garage.a + Math.PI, false, -0.048, true);
    });

    block(office, doorBay, 7.99, 3.551, 2.238, 0.39);

    for (const dir of [-1, 1]) {
        block(office, doorBay + dir * 1.608, 8.49, 0.116, 0.116, 3.327, 'rail');
    }

    glow(office, doorBay, 8.462, 3.058);

    for (const run of lowFence) {
        addFenceColliders(f, block, run, 0.408);
    }

    for (const [x, z, a, w] of wheelStops) {
        block(f, x, z, w, 0.491, 0.579, 'rail', a);
    }

    block(f, accessiblePost[0], accessiblePost[1], 0.098, 0.098, 3.249, 'rail');
    plantApproaches(estate(f));
};
