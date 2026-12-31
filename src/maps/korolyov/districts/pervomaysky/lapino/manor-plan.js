import {setSquarePaths} from '../../../parks/paths.js';

export const manor = [304.936, -3771.685, 0.294];
export const greatTerrace = [329.494, -3766.161, 0.282];
export const smallTerrace = [354.314, -3813.81, -0.421];
export const zenker = [212.452, -3690.687, 0.127];
export const veteranOak = [299.1, -3817.605];

export const addManorPaths = sides => {
    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            null,
            1.63,
            [
                [242.406, -3782.64],
                [274.274, -3776.481],
                [284.321, -3773.116],
                [287.321, -3771.27],
                [286.118, -3768.426],
                [284.53, -3765.28],
                [285.315, -3763.681],
                [291.716, -3761.788],
                [302.844, -3758.238],
                [314.781, -3755.934],
                [322.251, -3756.889],
                [328.641, -3760.231],
            ],
            2,
        ],
        [
            null,
            1.464,
            [
                [282.438, -3824.827],
                [280.491, -3801.665],
                [278.849, -3787.42],
                [274.274, -3776.481],
                [272.345, -3754.341],
            ],
            2,
        ],
        [
            null,
            1.406,
            [
                [286.132, -3768.437],
                [289.178, -3785.141],
                [299.016, -3791.24],
                [313.443, -3793.397],
                [321.061, -3791.492],
                [326.551, -3781.431],
                [330.937, -3772.537],
            ],
            2,
        ],
        [
            null,
            1.44,
            [
                [313.443, -3793.397],
                [328.463, -3793.072],
                [340.562, -3799.556],
                [348.936, -3812.688],
                [348.266, -3822.11],
                [348.148, -3845.642],
                [347.622, -3853.891],
            ],
            2,
        ],
        [
            null,
            1.293,
            [
                [347.616, -3810.675],
                [351.841, -3812.964],
            ],
            2,
        ],
        [
            null,
            1.472,
            [
                [313.443, -3793.397],
                [303.017, -3809.951],
                [295.173, -3813.657],
                [289.957, -3817.687],
                [289.083, -3824.054],
            ],
            2,
        ],
        [
            null,
            1.327,
            [
                [302.844, -3758.238],
                [303.768, -3761.663],
            ],
            2,
        ],
        [
            null,
            1.247,
            [
                [310.119, -3792.699],
                [309.108, -3786.117],
            ],
            2,
        ],
    ]);
};

// the blind arches face the river, and the level terrace runs behind the masonry
export const terraceSpans = small => {
    const count = small ? 5 : 11;
    const r = small ? 3.873 : 14.119;
    const step = (small ? 2.611 : 2.516) / count;
    const spans = [];

    for (let i = 0; i < count; i++) {
        const a = step * (i - (count - 1) * 0.5);

        spans.push([
            r * Math.cos(a),
            r * Math.sin(a),
            a - Math.PI * 0.5,
            2 * r * Math.tan(step * 0.5),
        ]);
    }

    return spans;
};

export const prepareManor = (cityData, {estate, frame, block, path}) => {
    const {tree, plantedBed} = estate({x: 0, z: 0, a: 0});
    const house = frame(...manor);
    block(house, 14.445, -0.252, 5.074, 14.029, 6.551);
    block(house, -14.125, 0.054, 4.652, 13.696, 2.77);
    block(frame(...zenker), 0, 0, 9.493, 11.878, 0.511);
    tree(...veteranOak, 19.812, 0);

    for (const [index, origin] of [greatTerrace, smallTerrace].entries()) {
        const deck = frame(...origin);

        for (const [x, z, a, w] of terraceSpans(index === 1)) {
            block(deck, x, z, w + 0.079, 0.66, 1.176, 'rail', a);
        }

        const radius = index === 1 ? 1.011 : 4.162;

        for (let i = 0; i < 16; i++) {
            const t = (i * Math.PI) / 8;

            block(
                deck,
                radius * Math.cos(t),
                radius * Math.sin(t),
                radius * 0.407,
                0.43,
                0.411,
                'rail',
                t + Math.PI * 0.5,
            );
        }

        if (!index) {
            for (const s of [-1, 1]) {
                path(deck, -0.396, 5.82 * s, 4.119, 4.622 * s, 1.663, 2);
                path(deck, 4.119, 4.622 * s, 6.278, 1.229 * s, 1.712, 2);
            }

            path(deck, 6.266, -1.272, 6.266, 1.276, 1.719, 2);
        }
    }

    for (const [x, z, n, dx, dz] of [
        [247.727, -3819.427, 6, 6.391, 0.404],
        [248.126, -3809.262, 5, 4.583, 0.674],
        [250.311, -3798.545, 7, 6.328, 0.839],
        [248.041, -3790.347, 5, 6.346, 0.331],
        [256.384, -3772.981, 6, 5.613, 1.211],
        [277.837, -3768.719, 6, 4.417, 3.717],
        [287.761, -3807.873, 4, 0.378, 5.376],
        [321.876, -3809.718, 3, 7.143, 1.677],
        [319.847, -3785.382, 3, 7.938, 0.716],
        [325.653, -3750.78, 4, 3.752, 1.598],
        [348.981, -3791.514, 4, -1.236, 6.472],
        [345.157, -3825.379, 4, 0.381, -6.588],
        [313.992, -3751.972, 4, -0.93, 6.692],
        [319.867, -3751.674, 6, -0.362, 5.21],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + i * dx + 1.573 * Math.sin(z + i * 2.174);
            const v = z + i * dz + 1.972 * Math.sin(x + i * 1.711);

            if (
                cityData.foot(u, v, 1.126) ||
                cityData.street(u, v, 1.642) ||
                cityData.houseAt(u, v, 2.23) ||
                cityData.courtSurface(u, v, 1.216)
            ) {
                continue;
            }

            tree(u, v, 14.854 + Math.sin(u) * 3.317, i % 4 ? 2 : 0);

            if (i % 3) {
                plantedBed(u + 0.651, v - 0.932, 1.63, 2);
            }
        }
    }
};
