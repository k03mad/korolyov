import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

export const lunokhodBuildingSpecs = [
    [5427, [5, 2, 10.741]],
    ...[5420, 5399, 5409].map(id => [id, [3, 14, 40.44]]),
];

export const prepareLunokhodSquare = (
    cityData,
    {estate, glow, pad, block, apron, tiles, path, entry},
) => {
    const plaza = estate(5427),
        {f} = plaza;

    const walk = createPromenadeLayout(cityData, 49_052);

    tiles(
        f,
        [
            [-37.427, -34.642],
            [26.242, -35.899],
            [24.181, -7.627],
            [-37.038, 17.963],
        ],
        1,
    );

    tiles(
        f,
        [
            [-37.038, 17.913],
            [-38.563, -23.401],
            [-13.673, -22.101],
            [-13.629, 17.916],
        ],
        2,
    );

    tiles(
        f,
        [
            [-37.012, 17.984],
            [-10.469, 17.881],
            [-22.283, 31.521],
            [-36.126, 24.38],
        ],
        1,
    );

    apron(f, -37.651, -29.974, -13.751, -18.761);
    apron(f, -38.153, -18.863, -28.143, 16.572);
    apron(f, -39.969, 1.197, -22.684, 12.743);
    entry(2059, 1, 1.937, 23.446);
    entry(2059, 1, 40.039, 48.91);

    pad(
        f,
        -24.242,
        -26.934,
        0,
        Array.from('1011110', a => a === '1'),
        2.841,
    );

    pad(f, -31.681, -10.761, -1.571, [true, false, true, false], 2.922);
    pad(f, -33.219, 13.511, 3.124, [false, true, false, true], 2.75);
    block(f, 16.651, -26.097, 18.424, 4.31, 3.137);

    for (const x of [9.671, 15.731, 21.775]) {
        glow(f, x, -28.564, 2.327, 0xff_ed_d4);
    }

    for (const x of [7.481, 16.784, 23.662]) {
        plaza.tree(x, -30.631, 7.143, 0, true);
        plaza.plantedBed(x, -31.767, 0.871, 2);
    }

    block(f, -9.116, -16.251, 7.384, 2.994, 0.512);
    block(f, 4.676, -15.357, 12.673, 2.574, 0.432);
    block(f, -20.777, 6.897, 2.756, 4.101, 0.371, 'wall', 0.465);

    for (const [x, z] of [
        [-8.67, -15.438],
        [-19.132, -8.712],
        [-19.781, 6.754],
        [-10.417, 13.013],
        [5.913, -15.386],
        [12.784, -14.932],
    ]) {
        glow(f, x, z, 3.78, 0xff_e6_c6);
    }

    for (const [x, z] of [
        [-11.514, 20.648],
        [-10.329, 17.832],
        [-13.078, 22.847],
        [22.432, -10.133],
    ]) {
        plaza.tree(x, z, 10.186, 0, true);

        for (let i = 0; i < 5; i++) {
            plaza.plantedBed(x + Math.cos(i * 1.259) * 1.088, z + Math.sin(i * 1.259), 0.901, 2);
        }
    }

    for (const [x, z] of [
        [-15.604, 17.528],
        [13.967, -23.548],
        [-1.758, -28.464],
    ]) {
        plaza.bench(x, z, x < -10 ? -1.379 : 3.14);
    }

    plaza.railing(-34.127, -32.881, -10.21, -33.867, 0x89_91_90, 0.884, 10);
    plaza.railing(-38.297, -14.13, -38.83, -5.911, 0x8c_91_91, 0.817, 10);
    walk(f, -17.964, -16.753, -8.849, -18.235, 3);
    walk(f, -10.398, -22.624, -0.584, -30.274, 3);
    walk(f, 2.239, -19.102, 12.291, -18.489, 3);
    walk(f, 7.619, -29.761, 24.619, -29.814, 3);
    walk(f, -26.521, 2.795, -24.857, 13.406, 2);
    path(f, 22.626, -19.834, 29.073, -25.947, 2.104, 1);

    const court = estate(5420),
        frame = court.f;

    for (const x of [6.953, -15.856]) {
        const s = x > 0 ? 1 : -1;
        block(frame, x, -7.919, 4.694, 3.627, 4.229);
        block(frame, x + s * 3.377, -7.891, 1.976, 2.217, 0.439);
        apron(frame, x - 4.911, -13.882, x + 4.839, -5.963);
        glow(frame, x + s * 3.66, -7.871, 3.396);
        path(frame, x + s * 4.841, -8.227, x + s * 5.257, -17.32, 2.527, 1);
    }

    for (const v of [-2.681, 2.683]) {
        glow(frame, -4.056 + 0.054 * v, v, 4.135, 0xff_ed_c3);
    }

    apron(frame, -7.474, -18.883, -0.651, 12.711);

    for (const x of [-21.08, 4.143, 10.394, 19.372, 24.392]) {
        if (x > 15) {
            court.tree(x, 8.49, 8.476 + Math.sin(x) * 1.488, 6, true);
        }

        for (let j = 0; j < 4; j++) {
            court.plantedBed(x + j * 0.812, 8.09 + 0.227 * Math.sin(j), 1.037, 2);
        }
    }

    for (const x of [1.617, 9.791, -13.677, -23.871]) {
        if (x !== -13.677) {
            court.tree(x, -12.616, 11.377 + 2.335 * Math.cos(x), 0, true);
        }

        for (const z of [-11.241, -9.783]) {
            court.plantedBed(x + 0.342, z, 0.761, 0);
        }
    }

    pad(frame, -8.554, -25.861, 0.108, [true, true], 2.827);
    pad(frame, 5.227, -24.648, 0.044, [true, false, true, true], 2.827);

    for (const [id, turn] of [
        [5399, 0],
        [5409, Math.PI],
    ]) {
        const row = estate(id, turn);
        const facade = row.f;
        apron(facade, -26.512, -14.365, 26.576, -5.982);

        for (const x of [6.953, -15.856]) {
            block(facade, x, -7.919, 4.694, 3.627, 4.229);
            block(facade, x + Math.sign(x) * 3.377, -7.891, 1.998, 2.217, 0.439);
            glow(facade, x + Math.sign(x) * 3.66, -7.871, 3.343);
        }

        if (id === 5399) {
            for (const z of [-2.793, 2.773]) {
                glow(facade, -2.002 + 0.046 * z, z, 4.131, 0xff_ef_d7);
            }
        }

        for (const [x, z] of [
            [-21.072, -10.141],
            [3.933, -12.125],
            [14.5, -10.46],
            [21.253, -10.366],
        ]) {
            if (id === 5399 && (x < -15 || x > 10)) {
                continue;
            }

            row.tree(x, z, 10.252 + 3.173 * Math.sin(x), 6, true);
            row.plantedBed(x - 0.819, z + 0.733, 0.775, 0);
        }

        for (let j = 0; j < 7; j++) {
            const x = -23.418 + j * 7.77,
                z = id === 5399 ? 24.267 + 1.853 * Math.sin(x) : 26.921 + 1.622 * Math.sin(j);

            let treeType;

            if (id === 5399) {
                treeType = 4;
            } else {
                treeType = j % 3 === 0 ? 6 : 1;
            }

            row.tree(x, z, 10.143 + 2.945 * Math.cos(j * 2.347), treeType, true);

            row.plantedBed(x, z - 2.617, 1.083, 2);

            if (id === 5409) {
                row.tree(x + 1.904, z - 6.187, 10.33 + 1.774 * Math.sin(x), 0, true);

                for (let i = 0; i < 5; i++) {
                    row.plantedBed(x + i * 1.028, z + 2.672, 0.929, 0);
                }
            }
        }

        if (id === 5399) {
            pad(
                facade,
                14.864,
                -16.613,
                Math.PI,
                [true, false, true, false, true, true, true],
                2.842,
            );

            pad(facade, -14.127, -16.279, Math.PI + 0.146, [true, true, false, true, true], 2.813);
            pad(facade, 16.827, 19.373, Math.PI + 0.028, [true, true, false, true], 2.842);
        } else {
            pad(facade, 12.129, -23.719, -0.022, [true, false, true, true, true, true], 2.824);
        }
    }
};
