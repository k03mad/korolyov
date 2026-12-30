import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../../streets/prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const kostinoCouncilWings = [
    [-45.96, -33.818, -30.738, 4.676, 14.23],
    [-7.193, -33.841, 7.138, -0.842, 14.321],
    [29.71, -33.869, 45.961, 4.72, 14.366],
    [-30.738, -0.842, 29.71, 10.368, 13.728],
    [-37.296, 4.676, -22.033, 33.856, 13.97],
    [20.967, 4.72, 37.772, 33.856, 13.923],
];

export const kostinoLongBlocks = [
    [-77.184, -1.233, 0.7831, 51.984, 12.445, 2],
    [-0.059, 18.573, 0, 108.836, 14.063, 4],
    [77.021, -2.066, -0.7939, 52.008, 14.839, 2],
];

export const kostinoParkFacingBlocks = [
    [2863, PI, 4],
    [2865, PI, 4],
    [2866, 0, 3],
    [5125, PI, 4],
];

export const prepareKostinoPalaceQuarter = (cityData, helpers) => {
    const {estate, frame, block, glow, pad, entry, tiles, path, apron, hedge} = helpers;
    const stroll = createPromenadeLayout(cityData, 867_322);
    const rnd = random(545_137);

    {
        const {f, tree, plantedBed, railing} = estate(5132);
        addBuildingVolumes(cityData.architecture[5132], f, kostinoCouncilWings);

        // проход со стороны Дворцового и тротуар у скошенного входа со стороны Дзержинского
        tiles(
            f,
            [
                [37.34, 4.15],
                [50.18, 4.15],
                [50.985, 39.321],
                [37.24, 39.321],
            ],
            'asphalt',
        );

        tiles(
            f,
            [
                [45.69, -36.309],
                [51.067, -36.369],
                [50.193, 4.217],
                [45.695, 4.243],
            ],
            2,
        );

        tiles(
            f,
            [
                [16.539, 33.51],
                [37.69, 33.51],
                [37.89, 40.698],
                [16.503, 40.664],
            ],
            2,
        );

        path(f, 29.341, 35.829, 30.264, 46.468, 2.411);
        path(f, 42.781, 29.277, 52.434, 28.873, 1.81);
        path(f, 48.779, -13.68, 54.611, -13.536, 2.293);
        path(f, 48.779, -25.976, 54.901, -25.967, 2.232);
        block(f, 29.084, 34.614, 3.713, 1.527, 0.646, 'wall');
        block(f, 39.335, 29.77, 3.281, 2.747, 2.922);
        block(f, 46.44, -24.101, 1.242, 4.021, 3.109);
        glow(f, 29.433, 34.948, 2.852);
        glow(f, 39.124, 29.863, 2.811);
        glow(f, 47.432, -23.862, 3.176);
        glow(f, -27.982, 34.879, 3.411);
        // отдельные ограждения у розового крыла и деревья перед ним
        railing(-49.81, -36.279, -49.831, 39.726, 0x59_74_74, 2.347, 16);
        railing(-49.821, -36.273, -29.211, -36.269, 0x5c_63_67, 2.109, 16);
        railing(-49.806, 39.739, -33.36, 39.783, 0x35_39_42, 1.856, 12);
        railing(-27.79, 39.783, -16.313, 39.827, 0x34_3b_47, 1.856, 12);
        railing(-16.313, 39.826, -16.288, 11.02, 0x34_3b_47, 1.856, 12);
        path(f, -30.562, 35.449, -30.586, 46.647, 3.157);

        tiles(
            f,
            [
                [-37.944, 33.729],
                [-21.279, 33.759],
                [-21.215, 39.691],
                [-37.979, 39.695],
            ],
            2,
        );

        block(f, -30.451, 34.372, 3.413, 1.266, 0.436);
        path(f, 1.121, 11.047, 1.2, 46.129, 1.854);

        for (const [x, z] of [
            [-45, 24],
            [-42, 12],
            [-42, 34],
            [-50.21, 18.33],
            [-45.505, 3.818],
            [-44.21, 37.108],
            [-38.966, 42.929],
            [-24.421, 42.779],
            [-13.851, 35.911],
            [-8.37, 30.212],
            [-9.121, 41.59],
            [6.418, 32.581],
            [11.711, 36.902],
            [12.105, 18.967],
            [11.283, 41.227],
            [18.88, 38.44],
            [23.779, 41.155],
            [35.047, 42.374],
            [39.691, 41.836],
            [52.274, 26.228],
            [52.162, 18.311],
            [52.225, 9.221],
            [52.412, -1.306],
            [52.118, -30.821],
            [50.999, -35.917],
            [22.622, -12.941],
            [16.979, -21.981],
            [-13.623, -25.114],
            [-18.223, -18.518],
        ]) {
            tree(x, z, 10.992 + 6.164 * rnd(), rnd() < 0.311 ? 6 : 0);
        }

        for (let i = 0; i <= 6; i++) {
            plantedBed(-19.558 - i * 1.092, 41, 0.93, 2);
            plantedBed(2.73 + i * 1.251, 39.348, 0.788, 1);
        }

        hedge(f, 19.617, 35.971, 19.647, 21.892, 0.683, 11);
        stroll(f, 48.968, -32.344, 49.19, 7.904, 3);
        stroll(f, 42.344, 10.152, 42.562, 38.827, 2);
    }

    {
        const {f, tree} = estate(2818);
        const b = cityData.architecture[2818];
        b.volumes = [];

        for (const [x, z, a, w, d, n] of kostinoLongBlocks) {
            const q = frame(...f.at(x, z), f.a + a);
            b.volumes.push({x: q.x, z: q.z, width: w, depth: d, a: q.a, height: b.height});
            const {tree: estateTree, plantedBed, porch} = estate(q);
            const front = -d * 0.5;
            const step = w / n;
            path(q, -w * 0.5 + 0.057, front - 3.548, w * 0.5 - 0.024, front - 3.559, 1.237);

            for (let j = 0; j < n; j++) {
                const u = (j + 0.5 - 0.5 * n) * step;
                porch(u, front, PI);
                path(q, u, front - 3.071, u, front - 7.481, 2.066);

                hedge(
                    q,
                    u - step * 0.392,
                    d * 0.5 + 2.663,
                    u + step * 0.392,
                    d * 0.5 + 2.671,
                    0.649,
                    11,
                );

                for (const s of [-1, 1]) {
                    estateTree(
                        u + 6.118 * s,
                        d * 0.5 + 5.235,
                        13.582 + 3.474 * rnd(),
                        s > 0 ? 6 : 3,
                    );

                    plantedBed(u + 4.704 * s, front - 1.752, 0.683, 1, 1.311);
                    plantedBed(u + 5.946 * s, front - 1.704, 0.916, 2, 1.332);
                    estateTree(u + s * 10.216, front - 2.067, 5.673 + 3.543 * rnd(), s > 0 ? 6 : 0);
                }
            }
        }

        for (const [x, z] of [
            [-55.6, 26.186],
            [-64.522, 28.492],
            [49.131, 32.154],
            [61.143, 23.116],
            [-45.368, 3.631],
        ]) {
            tree(x, z, 13.782, 0);
        }
    }

    for (const [id, turn, n] of kostinoParkFacingBlocks) {
        const {f, tree, bench, plantedBed, porch} = estate(id, turn);
        const b = cityData.architecture[id];
        const d = b.l * 0.5;
        const w = b.w * 0.5;
        const step = b.w / n;
        const east = id === 5125;
        path(f, -w + 0.224, d + 3.404, w - 0.182, d + 3.398, 1.31);

        for (let i = 0; i < n; i++) {
            const u = (i + 0.5 - 0.5 * n) * step;
            porch(u, d);
            path(f, u, d + 3.156, u, east ? 14.211 : d + 4.086, 2.773);

            if (east || i % 2 === 0) {
                bench(u + 4.137, d + 2.147, PI);
            }

            for (const s of [-1, 1]) {
                tree(u + s * 6.568, d + 1.958, 8.209 + 4.901 * rnd(), s === -1 ? 6 : 3);

                if (!east || i < 2 || (i === 3 && s === 1)) {
                    tree(
                        u + s * 5.067,
                        -d - 4.491,
                        13.374 + 3.216 * rnd(),
                        i % 2 ? 0 : 6,
                        false,
                        true,
                    );
                }

                for (let j = 0; j < 3; j++) {
                    plantedBed(
                        u + (3.37 + 1.41 * j) * s,
                        d + 1.271,
                        0.925,
                        rnd() < 0.48 ? 2 : 1,
                        1.092,
                    );
                }

                if (!east || i < 2) {
                    plantedBed(u + 5.013 * s, -d - 1.374, 0.883 + rnd() * 0.417, 2);
                }
            }

            if (!east || i < 2) {
                hedge(
                    f,
                    u - step * 0.411,
                    -d - 1.899,
                    u + step * 0.411,
                    -d - 1.913,
                    0.672 + i * 0.031,
                    11,
                );
            }
        }

        if (!east) {
            continue;
        }

        tiles(
            f,
            [
                [-0.309, -10.984],
                [31.323, -11.027],
                [31.263, -7.016],
                [-0.194, -7.012],
            ],
            2,
        );

        block(f, 19.384, -7.878, 3.072, 1.526, 0.49);
        glow(f, 19.29, -8.493, 2.886);
        path(f, 19.294, -9.484, 19.311, -19.336, 2.105);
        path(f, 1.284, -9.419, 1.254, -19.43, 1.854);
        stroll(f, 30.117, -9.842, 1.312, -9.818, 2);
    }

    {
        const {f, tree, railing, plantedBed} = estate(2860);
        apron(f, -18.119, 8.265, 16.523, 20.938);
        apron(f, -18.119, 18.835, -10.828, 38.799);
        pad(f, 1.677, 12.868, 0, [true, false, true, false, false, true, true, true], 2.766);
        railing(-23.73, -14.513, -23.779, 24.77, 0x59_66_68, 1.959, 12);
        railing(17.88, -14.613, 17.933, 26.111, 0x50_5c_52, 2.103, 12);
        path(f, 12.986, 10.365, 13.221, 38.958, 1.647);

        for (let j = 0; j < 7; j++) {
            plantedBed(-7.23 + j * 2.85, 23.46, 0.864, 2, 2.071);
            tree(-5.938 + j * 3.279, 26.78 + 6.946 * rnd(), 10.775 + rnd() * 3.368, j % 3 ? 0 : 6);
        }

        entry(922, 1, 267.89, 275.13);
    }
};
