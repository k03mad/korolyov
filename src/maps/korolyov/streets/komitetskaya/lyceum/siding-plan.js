import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

export const sidingAxis = [-800, -1400, 0];

// замкнутый двор отделён от дорожки к настилу секциями бетонной ограды
export const shedFence = [
    [36.261, 8.643],
    [33.723, 6.117],
    [29.682, 6.399],
    [3.742, 8.901],
    [4.261, 23.658],
    [20.814, 22.657],
    [38.49, 19.688],
    [37.416, 13.191],
];

export const shedGate = [shedFence.at(-1), shedFence[0]];
export const stopBeam = [2.728, -6.722, 1.827, 4.007];

export const kerbBlocks = [
    [3.906, -10.984, -0.704, 3.376],
    [-5.122, -5.767, -0.476, 2.573],
];

export const prepareSiding = (cityData, {frame, estate, block, entry, tiles}) => {
    const f = frame(...sidingAxis);
    const road = cityData.plan.roads[1206];
    const {tree, plantedBed} = estate(f);

    const curb = d => {
        const p = road.at(d, -4.009);
        return f.local(p.x, p.z);
    };

    const surface = (points, kind = 'earth') => tiles(f, points, kind, -0.029, road.vergeCover);
    entry(1206, -1, 438.544, 443.419);

    surface([
        curb(438.471),
        curb(440.292),
        curb(443.493),
        [-3.179, -5.524],
        [2.251, -4.582],
        [11.672, -1.737],
        [29.454, 0.398],
        [35.121, 1.118],
        [41.208, 0.592],
        [42.698, -3.141],
        [35.861, -3.289],
        [30.628, -5.787],
        [24.155, -6.949],
        [11.699, -6.341],
        [3.162, -8.882],
    ]);

    surface([
        [-8.724, -2.548],
        [-6.283, -2.864],
        [-6.742, 8.119],
        [-8.902, 15.567],
        [-10.128, 19.48],
        [-12.913, 20.894],
        [-10.163, 14.803],
        [-8.947, 7.503],
    ]);

    surface([
        [-17.18, 21.413],
        [-12.481, 18.235],
        [-3.516, 18.691],
        [-0.098, 21.019],
        [0.36, 23.278],
        [-16.772, 23.694],
    ]);

    surface(
        [
            [38.021, 3.653],
            [41.937, 3.398],
            [41.209, 11.754],
            [37.228, 13.498],
            [36.128, 8.617],
        ],
        'asphalt',
    );

    surface(shedFence, 'asphalt');

    addFenceColliders(f, block, shedFence, 2.165);
    addFenceColliders(f, block, shedGate, 2.219);
    const [x, z, a, w] = stopBeam;
    block(f, x, z, w + 0.117, 0.139, 1.116, 'rail', a);

    for (const [u, v, angle, width] of kerbBlocks) {
        block(f, u, v, width, 0.541, 0.591, 'wall', angle);
    }

    for (const [u, v, h] of [
        [6.339, 7.021, 4.237],
        [10.183, 6.247, 3.754],
        [14.551, 6.079, 3.322],
        [18.734, 5.791, 3.878],
        [22.957, 5.476, 3.248],
        [27.171, 5.119, 3.713],
        [31.323, 4.93, 3.288],
    ]) {
        tree(u, v, h, 10, true, false, true);
    }

    for (const [u, v, h] of [
        [-16.397, 6.628, 9.725],
        [-12.792, 9.215, 12.842],
        [-13.157, 14.981, 11.326],
        [-13.758, 2.684, 12.513],
        [-4.104, 0.973, 11.985],
        [-1.894, 7.284, 10.899],
        [1.223, 9.632, 11.429],
        [1.037, 16.314, 11.156],
        [25.74, -8.967, 10.918],
        [36.388, -5.419, 8.738],
        [45.725, -3.204, 11.577],
    ]) {
        tree(u, v, h, 0, true, false, true);
    }

    for (const [u, v, n] of [
        [-19.298, 3.451, 8],
        [-17.219, 12.187, 4],
        [-5.186, 2.578, 5],
        [-5.168, 13.617, 6],
        [9.787, -8.894, 5],
        [42.474, -1.765, 5],
    ]) {
        for (let i = 0; i < n; i++) {
            plantedBed(
                u + 1.489 * i,
                v + 0.606 * Math.cos(i * 2.345),
                1.847 + 0.62 * Math.sin(i * 3.672),
                2,
                2.264,
            );
        }
    }
};

export const placeSidingCars = (park, frame) => {
    const f = frame(...sidingAxis);
    park(...f.at(15.215, -4.799), Math.PI - 1.397, false, -0.057, true);
    park(...f.at(25.611, -4.429), Math.PI - 1.479, false, -0.059, true, true);
};
