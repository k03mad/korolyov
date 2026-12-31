import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    bruyFountain,
    bruyLamps,
    bruyPlaza,
    bruyTables,
    bruySigns,
    bruySwings,
    bruyPlayhouse,
    bruyFitness,
    bruyLanes,
} from './bruy-layout.js';

export const prepareBruyGrounds = (cityData, {estate, block, tiles, glow, frame, hedge}) => {
    const {f, bench, tree, plantedBed} = estate(bruyFountain);
    const walk = createPromenadeLayout(cityData, 825_152);
    const randomTree = random(597_032);

    for (let i = 1; i < bruyPlaza.length; i++) {
        const a = bruyPlaza[i - 1],
            b = bruyPlaza[i];

        tiles(f, [a.map(v => v * 0.31), a, b, b.map(v => v * 0.31)], false, -0.024);
    }

    for (const [x, z, a] of bruyTables) {
        block(f, x, z, 2.364, 2.364, 0.837, 'wall', a);
    }

    for (const [x, z, a] of bruySigns) {
        block(f, x, z, 0.882, 0.175, 2.03, 'rail', a);
    }

    for (const [x, z, a] of bruyLamps) {
        const lamp = block(f, x, z, 0.122, 0.122, 4.634, 'rail', a);

        if (lamp) {
            glow(f, x - Math.sin(a) * 0.63, z + Math.cos(a) * 0.63, 4.453, 0xff_e8_cb, lamp);
        }
    }

    for (const [x, z, a] of [
        [-9.81, -7.351, -0.929],
        [-6.323, -10.193, -0.534],
        [-2.156, -11.92, -0.165],
        [11.154, 4.582, 1.96],
        [-11.78, 1.27, -1.685],
        [-10.137, 5.682, -2.039],
        [-25.55, -13.94, 0.426],
        [-39.61, -47.47, 1.446],
        [-40.79, 18.55, 1.64],
        [25.31, -42.41, 0.819],
        [39.426, -15.86, -0.561],
    ]) {
        bench(x, z, a);
    }

    const pad = (x, z, a, w, l) => {
        tiles(
            frame(...f.at(x, z), a),
            [
                [-w, -l],
                [w, -l],
                [w, l],
                [-w, l],
            ],
            false,
            -0.04,
        );
    };

    pad(-15.582, -21.353, 0.411, 10.43, 4.79);
    pad(14.55, -19.05, 0.39, 5.231, 2.067);
    pad(...bruyFitness, 7.165, 5.322);
    const obstacle = ([x, z, a], w, l, h) => block(f, x, z, w, l, h, 'rail', a);
    obstacle(bruyPlayhouse, 3.891, 2.413, 3.151);
    obstacle(bruySwings, 7.079, 1.843, 2.93);
    obstacle(bruyFitness, 7.711, 1.175, 2.889);
    block(f, 57.292, -6.593, 3.761, 1.182, 1.218, 'rail', bruyFitness[2]);
    block(f, 54.135, -11.983, 3.237, 0.835, 1.136, 'rail', bruyFitness[2]);
    block(f, 13.52, -6.403, 2.161, 0.867, 0.754, 'rail', 0.17);

    for (const [x, z, u, v, count] of [
        [-71.76, -44.87, -43.1, -20.48, 3],
        [-29.86, -89.3, 2.894, -26.44, 2],
        [8.44, -22.57, 37.86, -50.268, 1],
        [21.487, -1.95, 69.681, -31.633, 2],
        [-40.91, -15.227, -44.29, 34.81, 2],
        [-35.61, 38.21, -10.411, 10.6, 1],
    ]) {
        walk(f, x, z, u, v, count);
    }

    for (const [x, z, u, v] of [
        [-73.4, 9.546, -47.5, 29.415],
        [-44.4, -71.8, -69.1, -39.2],
        [32.5, 3.1, 52.7, 17.4],
    ]) {
        hedge(f, x, z, u, v, 0.768, 4);
    }

    for (const [i, count] of [
        [0, 9],
        [3, 14],
        [4, 12],
        [6, 6],
        [8, 6],
        [10, 6],
    ]) {
        const points = bruyLanes[i][2];

        const [x, z] = points[0],
            [u, v] = points.at(-1);

        const angle = Math.atan2(v - z, u - x);

        for (let j = 0; j < count; j++) {
            const t = (j + 0.5) / count;

            for (const s of [-1, 1]) {
                const offset = s * (3.92 + randomTree() * 1.022);
                const a = x + t * (u - x) - offset * Math.sin(angle);
                const b = z + t * (v - z) + offset * Math.cos(angle);
                const [cx, cz] = f.at(a, b);

                if (
                    Math.hypot(a, b) < 14 ||
                    cityData.foot(cx, cz, 1.73) ||
                    cityData.courtSurface(cx, cz, 1.576)
                ) {
                    continue;
                }

                tree(a, b, 10.387 + randomTree() * 6.834, j % 4 === 1 ? 0 : 6);

                if (j % 5 === 3) {
                    plantedBed(a + 0.7, b - 0.64, 1.134, 3);
                }
            }
        }
    }
};
