import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {
    brickEntries,
    factoryMemorial,
    highRiseDoors,
    postDoors,
    serviceTower,
} from './service-plan.js';
import {annexDoors} from './street-offices.js';

export const prepareServiceGrounds = (
    cityData,
    {estate, frame, block, tileArea, apron, glow, pad, path},
) => {
    const {architecture} = cityData;
    const edge = (id, i) => getCourtyardEdgeFrame(frame, architecture[id], i);
    const garden = estate({x: 0, z: 0, a: 0});
    const {tree, bench, plantedBed, f} = garden;
    const monument = frame(...factoryMemorial);
    tileArea(monument, -6.134, -1.446, 6.125, 4.619, 1);
    block(monument, 0, 1.426, 11.548, 5.114, 0.325);
    block(monument, 0, 0, 2.073, 1.153, 1.246);
    block(monument, -0.5, -0.08, 0.984, 0.725, 4.436);

    for (const u of [-5.23, -3.18, -1.264, 1.853, 4.041, 6.743]) {
        tree(...monument.at(u, -2.636), u > 0 ? 3.395 : 2.344, 3);
    }

    bench(16.927, -3052.814, Math.PI + 0.084);
    bench(22.541, -3052.217, Math.PI + 0.084);
    plantedBed(25.012, -3039.381, 1.39, 3);

    for (let i = 0; i < 6; i++) {
        plantedBed(21.112 + i * 0.457, -3032.562 - i * 0.631, 0.974, i % 2);
    }

    const parking = frame(36.823, -3041.42, -1.459);
    apron(parking, -20.347, -4.251, 10.714, 3.911);

    pad(
        parking,
        0,
        0,
        0,
        [true, true, false, true, true, true, false, true, false, false, false, true],
        2.713,
    );

    pad(f, 1.243, -3017.517, Math.PI, [true, false, true, true, true, false, true], 2.614);
    const bank = edge(9215, 9);
    const documents = edge(9215, 10);
    apron(bank, 0.161, 0, 6.483, 8.243);
    tileArea(documents, -6.734, -0.095, 0.689, 7.596, 1);
    block(bank, 3.526, 1.758, 4.383, 3.663, 0.693);
    block(bank, 4.291, 4.463, 1.562, 5.268, 0.582);
    block(documents, -4.328, 1.907, 3.723, 3.748, 0.716);
    block(documents, -2.354, 3.575, 1.323, 7.109, 0.822);
    block(documents, 0.129, 4.81, 0.852, 0.235, 2.531, 'rail', -0.246);
    glow(documents, -4.259, 1.581, 3.424);
    glow(bank, 3.283, 1.232, 3.514);

    architecture[9215].volumes = [
        {...serviceTower, height: architecture[9215].height},
        {x: 6.754, z: -3066.33, width: 28.945, depth: 14.885, a: 0.0779, height: 4.534},
    ];

    const west = frame(19.901, -3085.09, 1.649);

    for (const [id, [i, u]] of highRiseDoors) {
        const door = id === 9215 ? west : edge(id, i);
        block(door, u, 1.095, 4.351, 2.197, 0.446);
        glow(door, u, 0.679, 2.672);
        apron(door, u - 2.405, 0, u + 2.406, id === 9215 ? 14.9 : 7.08);
    }

    apron(f, -11.043, -3092.009, 11.27, -3076.693);
    pad(f, 2.577, -3079.433, Math.PI, [true, false, false, true, true], 2.629);

    for (const [id, [i, doors]] of brickEntries) {
        const wall = edge(id, i);

        for (const [j, u] of doors.entries()) {
            const double = id === 9168 && j === 3;
            const width = double ? 5.106 : 2.798;
            block(wall, u, 1.422, width, 2.862, 0.712);
            apron(wall, u - width * 0.541, 0, u + width * 0.541, id === 8638 ? 7.637 : 6.394);
            glow(wall, u, 1.085, 2.718);
        }
    }

    const storage = edge(134, 3);
    block(storage, 0, 1.556, 48.476, 3.261, 3.841);
    apron(storage, -35.69, 0, 33.91, 12.09);

    for (const x of annexDoors) {
        block(storage, x, 4.264, 3.57, 2.671, 3.524);
        tileArea(storage, x - 2.016, 4.347, x + 2.227, 6.369, 1);
        glow(storage, x, 4.836, 2.845);
    }

    pad(storage, -9.817, 6.111, Math.PI, [true, false, false, true, true, false, true], 2.667);
    pad(storage, 9.481, 6.819, Math.PI, [true, true, false], 2.667);
    pad(storage, 24.417, 5.935, Math.PI, [true, true, false, true], 2.669);
    const watch = edge(132, 1);
    block(watch, 0.722, 1.596, 2.617, 3.219, 0.651);
    tileArea(watch, -0.976, 0, 2.371, 6.488, 2);
    glow(watch, 0.722, 1.837, 3.441);
    apron(watch, -8.142, 3.388, 14.517, 15.913);
    pad(watch, 4.788, 9.959, 0, [false, true, true, false, true, true, true], 2.73);

    const northYard = edge(8875, 1);
    pad(northYard, 1.547, 6.598, 0, [false, true, true, true], 2.766);
    apron(f, -103.323, -3206.369, -82.001, -3184.658);
    pad(f, -98.371, -3199.317, Math.PI * 0.5, [true, false, true, true, true], 2.733);
    pad(f, -66.37, -3345.254, 0.109, [true, false, true, true, true, true], 2.67);
    pad(f, -81, -3323.234, 1.647, [true, true, false, true], 2.705);

    for (const [u, v] of [
        [-56.515, -3348.266],
        [-64.617, -3365.279],
        [-67.431, -3332.282],
        [-62.714, -3348.463],
        [-72.834, -3190.075],
        [-76.397, -3186.572],
        [-91.633, -3186.005],
        [-85.905, -3203.952],
        [-85.812, -3216.103],
    ]) {
        tree(u, v, 8.231 + Math.cos(u) * 1.577, 0);
        plantedBed(u + 0.225, v + 0.993, 1.176, 2);
    }

    const post = edge(9168, 3);

    for (const u of postDoors) {
        tileArea(post, u - 1.446, 0, u + 1.481, 6.316, 1);
        block(post, u, 1.555, 2.207, 3.156, 0.733);
        glow(post, u, 1.376, 3.455);
    }

    for (const [i, d] of [
        [0, 0],
        [2, 2.215],
    ]) {
        const end = edge(9168, i);
        block(end, d, 1.279, 2.493, 2.681, 0.639);
        apron(end, d - 1.356, 0, d + 1.461, i ? 6.147 : 9.12);
    }

    pad(post, 2.831, 17.871, 0, [true, false, true, true], 2.719);
    pad(post, -14.031, 17.892, 0, [true, true, false, true], 2.616);
    path(f, 13.269, -3199.693, 15.575, -3170.138, 1.22);

    for (const [u, v, n, du, dv] of [
        [-67.382, -3354.614, 12, 0.596, -6.761],
        [-73.427, -3312.042, 10, -0.607, 7.199],
        [-46.756, -3422.692, 10, -0.785, 7.231],
        [-24.128, -3394.863, 8, 7.602, 0.484],
        [-31.387, -3412.272, 10, 6.773, 0.434],
        [65.927, -3375.477, 12, 0.521, -5.389],
        [49.324, -3451.551, 6, 3.915, 0.292],
        [-73.943, -3321.827, 10, 1.675, -0.199],
        [-66.822, -3304.062, 9, -0.627, 6.802],
        [-103.625, -3298.611, 17, -0.716, 6.467],
        [-81.416, -3223.031, 9, -0.165, 6.38],
        [-44.396, -3430.235, 9, -0.86, 7.58],
        [41.891, -3130, 10, 0.426, -5.725],
        [5.74, -3158, 9, 0.431, -4.894],
        [-29.351, -3196.353, 6, -0.235, 6.79],
        [-40.367, -3155.225, 8, 5.286, 0.356],
        [-26.927, -3046.39, 5, -0.768, 6.171],
        [-26.97, -3023.239, 5, 6.672, -0.096],
        [39.049, -3077.896, 5, 0.618, -5.302],
    ]) {
        for (let j = 0; j < n; j++) {
            const p = u + du * j + Math.sin(j * 1.35 + v) * 1.038,
                q = v + dv * j + Math.cos(u + j * 4.86) * 1.546;

            if (
                !cityData.street(p, q, 1.249) &&
                !cityData.houseAt(p, q, 1.596) &&
                !cityData.foot(p, q, 0.879) &&
                !cityData.courtSurface(p, q, 0.876)
            ) {
                tree(p, q, 10.491 + Math.cos(j * 2.589 + v) * 3.736, j % 3 ? 0 : 6);
            }
        }
    }
};
