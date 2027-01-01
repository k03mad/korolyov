import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';
import {setSquarePaths} from '../../../parks/paths.js';

const {PI} = Math;

// local to the station square, with both counters facing Grabina
export const iceCreamStand = {x: 303.068, z: -68.62, w: 3.067, l: 1.916, a: PI - 0.045, h: 2.754};
export const mobileShop = {x: 298.922, z: -68.577, w: 4.262, l: 1.814, a: PI - 0.036, h: 2.657};
export const laneBarrier = {x: 305.37, z: -68.62, w: 4.08, a: -0.035};

export const platformStores = [
    {x: 312.604, z: -37.663, w: 3.156, l: 4.693, a: -0.026, h: 2.584},
    {x: 351.621, z: -51.362, w: 2.783, l: 5.754, a: PI * 0.5 - 0.042, h: 2.655},
];

// local to the east wall, positive x towards the road
export const framePorch = {
    left: -3.619,
    right: 11.926,
    top: 0.594,
    depth: 1.524,
    step: 0.294,
    count: 3,
    ramp: -9.937,
    width: 1.527,
};

export const pickupDoor = -2.41;
export const frameDoor = 9.473;

const frameLaneFork = [307.7, -42.1];

// use the opening between the tip of the barrier and the corner column
export const frameLaneWalk = [
    frameLaneFork,
    [308.597, -56.353],
    [309.214, -65.611],
    [310.258, -67.627],
    [310.294, -70.358],
];

export const addFrameLanePaths = (sides, origin) => {
    const east = sides[936][1].slice(-2);

    setSquarePaths(sides, origin, [
        [
            936,
            1.393,
            [
                frameLaneFork,
                [316.825, -41.622],
                [329.427, -40.192],
                [342.585, -40.267],
                [346.013, -42.035],
                [347.762, -45.031],
                [347.548, -52.862],
                [348.893, -56.457],
                [349.133, -67.864],
                [348.846, -72.376],
                [east[0] * 0.1 - origin.x, east[1] * 0.1 - origin.z],
            ],
        ],
    ]);
};

export const prepareFrameLane = (
    cityData,
    {f},
    {frame, block, glow, apron, tiles, entry, pave},
) => {
    const wall = getCourtyardEdgeFrame(frame, cityData.architecture[2610], 1);
    const {left, right, top, depth, step, count, ramp, width} = framePorch;

    block(
        wall,
        (left + right) * 0.5,
        (depth + count * step) * 0.5,
        right - left,
        depth + count * step,
        top,
    );

    block(wall, (left + ramp) * 0.5, width * 0.5, left - ramp, width, top);
    glow(wall, pickupDoor, 0.781, 3.126, 0xff_e8_c4);
    glow(wall, frameDoor, 0.457, 2.875, 0xff_e7_de);

    for (const {x, z, w, l, a, h} of [iceCreamStand, mobileShop, ...platformStores]) {
        block(f, x, z, w, l, h, 'wall', a);
    }

    const {x, z, w, a} = laneBarrier;
    block(f, x, z, 0.418, 0.417, 1.041, 'rail', a);
    block(f, x + w * 0.5 * Math.cos(a), z + w * 0.5 * Math.sin(a), w, 0.097, 0.879, 'rail', a);
    glow(f, 303.055, -69.615, 2.29, 0xff_f6_e7);

    entry(743, 1, 195.154, 201.205);
    // the parking strip behind the shopping centre extends past the old paving
    pave(f, 295.677, -43.173, 352.931, -34.541, 6, cityData.plantingCover);
    apron(f, 304.02, -71.914, 312.259, -41.216, -0.024);
    apron(f, 295.71, -43.563, 314.146, -34.541, -0.024);
    apron(f, 312.192, -45.274, 347.838, -39.422, -0.024);
    apron(f, 345.731, -72.193, 352.747, -41.632, -0.024);

    tiles(
        f,
        [
            [294.753, -70.962],
            [304.987, -71.543],
            [305.031, -67.343],
            [294.838, -67.232],
        ],
        2,
    );
};

export const placeFrameCars = ({podlipki}, park) => {
    for (const [x, z, a] of [
        [304.731, -37.072, 0.021],
        [307.818, -37.064, -0.058],
    ]) {
        park(...podlipki.at(x, z), a, false, -0.024, true);
    }
};
