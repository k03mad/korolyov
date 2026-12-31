import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

import {prepareArcades} from './arcade-plan.js';
import {preparePlayground} from './playground-plan.js';
import {prepareTwins} from './twin-plan.js';

const prepareServiceLane = (cityData, {estate, frame, block, glow, apron}) => {
    const {f, tree, plantedBed} = estate(2587, Math.PI);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(42.617, -14.876, 50.571, 15.419);
    pave(41.211, 14.379, 50.303, 25.421);
    pave(49.788, -1.928, 58.009, 21.038);
    pave(57.914, -1.982, 77.637, 6.629);
    pave(52.269, 20.918, 63.192, 26.795);
    pave(32.194, 25.362, 48.904, 31.011);
    const west = getCourtyardEdgeFrame(frame, cityData.architecture[15_169], 2);
    block(west, 1.513, 0.741, 5.51, 1.488, 1.211);
    block(west, -2.634, 0.731, 2.972, 1.482, 0.956);
    glow(west, -0.228, 1.364, 3.603);

    for (const [x, z, h, k] of [
        [77.527, 12.123, 14.207, 2],
        [80.249, 10.718, 13.364, 2],
        [64.409, 20.288, 9.457, 0],
        [69.283, 24.414, 12.642, 0],
        [59.756, 19.412, 9.538, 2],
        [80.048, 19.038, 10.274, 2],
        [55.576, -8.179, 16.445, 2],
    ]) {
        tree(x, z, h, k);
        plantedBed(x + 0.823, z - 0.616, 1.293);
    }
};

const prepareGarden = (cityData, {estate, path}) => {
    const {f, tree, bench, plantedBed} = estate(2587, Math.PI);

    for (const [x, z, h, k] of [
        [-12.651, 12.589, 14.625, 2],
        [-7.175, 10.737, 14.612, 0],
        [-8.673, 16.126, 12.063, 2],
        [16.197, 6.978, 13.296, 0],
        [-20.11, 27.133, 11.592, 0],
        [-19.018, 32.335, 14.947, 2],
        [-13.155, 30.125, 10.192, 0],
        [-3.975, 22.603, 10.887, 2],
        [-6.711, 35.788, 15.147, 0],
        [5.017, 26.845, 9.591, 0],
        [8.418, 38.569, 12.356, 2],
        [13.392, 31.764, 15.516, 0],
        [22.184, 34.715, 13.056, 2],
        [20.165, 40.756, 15.422, 2],
        [18.132, 24.082, 14.512, 0],
        [-21.114, 45.273, 13.493, 2],
        [-10.913, 47.172, 14.684, 0],
        [14.932, 47.543, 10.899, 0],
        [8.073, 48.366, 9.123, 2],
    ]) {
        tree(x, z, h, k);

        if (k === 0) {
            plantedBed(x - 0.847, z + 0.941, 1.853);
        }
    }

    bench(-12.137, 18.103);
    path(f, 22.017, 19.635, 23.558, 32.574, 1.217, 2);
    path(f, 23.558, 32.574, 23.177, 52.213, 1.217, 2);
};

export const prepareColonnades = (cityData, helpers) => {
    prepareTwins(cityData, helpers);
    prepareArcades(cityData, helpers);
    prepareServiceLane(cityData, helpers);
    prepareGarden(cityData, helpers);
    preparePlayground(cityData, helpers);
};

export const placeColonnadeCars = ({architecture}, park, frame, roadId) => {
    const b = architecture[2587];
    const f = frame(b.x, b.z, b.a + Math.PI);

    const row = (x, z, dx, dz, pattern, turn = 0) => {
        for (let i = 0; i < pattern.length; i++) {
            if (pattern[i] === '0') {
                continue;
            }

            const a = turn + f.a + 0.043 * Math.sin(i + z) + (i % 3 === 0 ? Math.PI : 0);
            park(...f.at(x + i * dx, z + i * dz + 0.064 * Math.cos(x + i)), a, false, -0.024, true);
        }
    };

    const half = Math.PI * 0.5;

    if (roadId === 747) {
        row(60.147, 3.669, 0, 0, '1');
        return;
    }

    if (roadId === 777) {
        row(-90.981, 25.463, 0, 0, '1', half);
        return;
    }

    row(-20.018, 5.654, 2.78, 0, '1111011101111');
    row(-20.223, 9.617, 0, 2.707, '111', half);
    row(21.543, 6.712, 0, 2.695, '1011', half);
    row(45.276, -11.621, 3.124, 0, '11');
    row(55.343, 3.674, 0, 2.83, '11101', half);
    row(63.169, 3.684, 2.741, 0, '11011');
    row(36.753, 29.833, 5.624, 0, '11', half);
};
