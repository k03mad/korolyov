const {PI} = Math;
const moss = 0x44_71_57;

export const youthCourtSheds = [
    [-4.213, 152.298, 0.122],
    [-0.985, 152.716, 0.121],
    [2.265, 153.09, 0.121],
];

export const youthPlaygroundPosition = [8.03, 42.958, -0.152];

export const youthCourtSpringRiders = [
    [-1.968, 38.715, 0.067],
    [3.874, 69.178, -0.422],
    [5.449, 65.811, 0.394],
];

export const youthCourtPiers = [
    [-11.967, 76.166],
    [17.114, 32.96],
    [20.487, 125.129],
    [-62.41, 80.738],
    [61.778, 107.74],
];

export const prepareVlksmYouthCourt = (
    cityData,
    {frame, estate, block, pad, glow, pave, apron, path},
) => {
    for (const id of [3121, 3122, 3123]) {
        const b = cityData.architecture[id];
        const {f, porch, tree, plantedBed, bench, railing} = estate(id, id === 3121 ? PI : 0);
        const w = b.w * 0.5;
        const d = b.l * 0.5;
        const front = id === 3123 ? 20.529 : 18.37;
        let rear;

        if (id === 3121) {
            rear = 20.72;
        } else {
            rear = id === 3122 ? 14.417 : 17.67;
        }

        path(f, 0, d + 3.542, 0, front - 1.727, 5.431);
        const wall = b.w * 0.1 + 0.882;

        for (const s of [-1, 1]) {
            path(f, -s * w, d + 2.622, -s * (wall + 1.674), d + 2.622, 2.073);
            path(f, -s * (wall + 1.674), d + 2.622, -s * wall, d + 4.411, 2.073);
        }

        path(f, -wall, d + 4.411, wall, d + 4.411, 2.073);
        path(f, -w, -d - 2.897, w, -d - 2.897, 2.311);
        path(f, 0, -d - 2.966, 0, -rear + 1.643, 3.966);
        block(f, 0, d + 1.476, b.w * 0.2 - 0.131, 3.069, 3.611);
        glow(f, 0, d + 2.846, 3.033);
        porch(0, -d, PI);

        for (const s of [-1, 1]) {
            const close = id === 3122 && s > 0;
            const narrow = s < 0 && id !== 3123;
            const x = s * (w + (narrow ? 1.062 : 1.602));
            path(f, x, -d - 2.82, x, d + 2.606, narrow ? 1.427 : 2.142, 1);

            if (!close) {
                path(f, s * (w + 1.637), d + 0.196, s * (w + 5.491), d + 0.16, 2.047, 1);
            }

            // tubular rails and mixed plantings in the two narrow front gardens
            const end = (w - 0.241) * s;
            railing(s * 3.377, d + 1.344, end, d + 1.344, moss, 0.576);
            railing(end, d + 1.344, end, d - 0.022, moss, 0.576);

            for (let j = 0; j < 10; j++) {
                const innerX = (3.91 + ((w - 4.754) * j) / 9) * s;

                plantedBed(
                    innerX,
                    d + 0.842,
                    0.842 + 0.347 * Math.sin(j * 194),
                    j % 3 === 0 ? 1 : 2,
                );
            }

            const clear = id === 3123;

            if (clear) {
                pad(
                    f,
                    10.36 * s,
                    14.156,
                    0,
                    s < 0 ? [true, false, true, false] : [false, true, false, true],
                    2.804,
                );
            } else {
                tree(s * 9.408, d + 5.421, 7.956 + 1.68 * s, 3);
                let treeType;

                if (s < 0) {
                    treeType = 6;
                } else {
                    treeType = id === 3122 ? 2 : 0;
                }

                tree(s * 14.615, d + 4.919, 10.531, treeType);

                for (let i = 0; i < 4; i++) {
                    plantedBed(s * (8.337 + i * 0.933), d + 5.073, 1.023, i % 2);
                }

                bench(5.301 * s, d + 6.258, PI);
            }

            if (id === 3121) {
                pad(
                    f,
                    10.179 * s,
                    -14.016,
                    PI,
                    s < 0 ? [true, true, true, true] : [false, true, true, true],
                    2.731,
                );
            } else if (id === 3123) {
                tree(8.13 * s, -13.343, 10.148, 2);
                tree(14.532 * s, -13.161, 16.128, 6);
            }
        }

        const turn = (s, edge, tilt, used) =>
            pad(f, s * edge, 0.612, s > 0 ? tilt : -tilt, used, 2.734);

        if (id === 3121) {
            turn(1, 21.36, -PI * 0.5, [true, true, false, true, true]);
            turn(-1, 20.821, -1.687, [true, true, true, false, true]);
        } else if (id === 3122) {
            turn(-1, 22.079, -PI * 0.5, [true, false, true, true, true]);
        } else {
            turn(1, 23.618, -PI * 0.5, [false, true, true, true, true]);
        }
    }

    const {f, tree, plantedBed, bench} = estate(3128);
    const point = ([x, z, a]) => frame(...f.at(x, z), f.a + a);
    const court = point(youthPlaygroundPosition);
    const plaza = [0.516, 63.281];
    const play2 = point([6.364, 66.94, 0.166]);
    pave(court, -6.544, -4.421, 6.544, 4.421, 9);
    pave(play2, -3.381, -4.064, 3.381, 4.186, 9);

    for (const x of [-2.114, 2.114]) {
        block(court, x, -0.36, 1.261, 2.584, 2.647, 'rail');
    }

    block(court, 0, 0.037, 2.997, 0.841, 2.372, 'rail');
    block(court, 2.114, 1.921, 0.841, 2.989, 1.176, 'rail');
    block(court, -2.114, -2.187, 0.881, 2.239, 1.357, 'rail');
    block(court, -4.427, 1.173, 1.613, 1.498, 1.436, 'rail');

    for (const item of youthCourtSpringRiders) {
        block(point(item), 0, 0, 2.982, 0.516, 0.882, 'rail');
    }

    for (const item of youthCourtSheds) {
        block(point(item), 0, 0, 3.181, 5.531, 2.432);
    }

    for (const [x, z] of youthCourtPiers) {
        block(f, x, z, 0.176, 0.175, 6.672, 'rail');
        glow(f, x, z, 6.314, 0xff_db_9e);
    }

    const arc = a => [plaza[0] + 12.758 * Math.cos(a), plaza[1] + 11.493 * Math.sin(a)];

    for (let i = 0; i < 20; i++) {
        const a = (2 * PI * i) / 20,
            b = (2 * PI * (i + 1)) / 20;

        const [x, z] = arc(a),
            [u, v] = arc(b);

        path(f, x, z, u, v, 1.203, 2);
    }

    for (const [u, v] of [
        [-16.078, 58.901],
        [20.695, 60.998],
        [-15.552, 84.428],
    ]) {
        path(f, ...plaza, u, v, 1.25, 2);
    }

    path(f, 3.791, 24.616, 3.56, 36.681, 2.31);
    path(f, 3.56, 36.681, 1.472, 40.252, 1.49, 2);
    path(f, 1.472, 40.252, 1.752, 52.191, 1.51, 2);
    path(f, -56.993, 32.639, -39.919, 20.681, 1.134, 2);
    path(f, -45.572, 35.567, -62.527, 16.788, 1.328, 2);
    path(f, 55.966, 63.796, 88.435, 57.623, 1.673, 2);
    path(f, 51.561, 34.644, 89.927, 49.017, 1.547, 2);
    path(f, 27.338, 141.355, 71.662, 136.701, 1.25, 2);
    path(f, 53.174, 76.732, 68.667, 111.009, 1.383, 2);
    path(f, 23.508, 87.883, 65.316, 110.729, 1.611, 2);
    path(f, -16.112, 88.873, -22.364, 92.153, 3.879);
    apron(f, -51.381, 91.284, -45.254, 98.353);

    for (const [x, z, h, k] of [
        [-34.881, 28.542, 10.346, 2],
        [-29.174, 27.733, 13.835, 6],
        [-10.017, 31.482, 10.338, 3],
        [1.681, 31.123, 13.517, 2],
        [6.212, 32.911, 11.668, 6],
        [14.683, 30.872, 11.323, 0],
        [24.139, 27.581, 8.474, 6],
        [-19.863, 29.071, 10.711, 3],
        [-10.721, 48.091, 10.761, 2],
        [-3.701, 46.368, 13.328, 0],
        [-8.756, 44.343, 9.183, 2],
        [-10.327, 70.373, 8.731, 0],
        [12.414, 56.783, 10.128, 3],
        [15.434, 82.891, 10.986, 6],
        [-59.185, 79.576, 11.918, 3],
        [-66.309, 73.143, 13.873, 2],
        [-63.751, 30.768, 14.227, 2],
        [-5.347, 76.63, 9.18, 2],
        [8.332, 79.337, 14.96, 2],
        [48.291, 92.049, 10.031, 0],
        [63.476, 93.356, 9.537, 0],
        [75.631, 102.173, 12.129, 3],
        [38.615, 99.443, 12.156, 2],
        [49.809, 127.378, 12.08, 0],
        [57.633, 124.448, 8.137, 6],
        [37.493, 118.446, 9.824, 0],
        [42.341, 125.039, 11.775, 6],
        [54.916, 132.266, 8.647, 0],
        [60.265, 121.556, 12.021, 2],
        [55.76, 119.761, 9.683, 3],
        [35.817, 129.375, 13.118, 2],
        [65.224, 132.909, 10.879, 0],
        [74.351, 124.081, 9.231, 6],
        [72.921, 119.379, 12.613, 6],
        [63.519, 126.024, 14.381, 6],
        [60.127, 78.068, 9.896, 2],
        [71.672, 82.553, 8.008, 3],
        [62.251, 88.195, 11.024, 2],
        [59.872, 41.983, 12.533, 0],
        [63.427, 34.066, 10.715, 6],
        [78.894, 37.454, 10.83, 6],
        [14.374, 157.386, 11.564, 3],
        [-8.273, 166.419, 8.64, 6],
        [39.382, 160.019, 15.46, 2],
        [-31.321, 156.467, 14.187, 2],
        [-54.52, 159.135, 11.65, 0],
        [-28.238, 164.575, 11.738, 6],
        [-38.199, 174.873, 11.121, 0],
        [-15.457, 152.318, 10.183, 2],
        [-49.878, 153.735, 8.183, 6],
    ]) {
        tree(x, z, h, k);

        if (k === 6 || k === 0) {
            for (let i = -1; i <= 1; i++) {
                plantedBed(x + 0.849 * i, z + 0.874, 0.861 + i * 0.134, i % 2 ? 2 : 0);
            }
        }
    }

    for (const [x, z, a] of [
        [-0.822, 41.347, -0.187],
        [16.849, 41.552, 1.572],
        [10.23, 66.758, 1.717],
        [-7.62, 67.962, -1.896],
    ]) {
        bench(x, z, a);
    }
};
