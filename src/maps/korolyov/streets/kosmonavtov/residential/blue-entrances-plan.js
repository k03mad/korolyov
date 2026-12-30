import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';

// door centres in the entrance-side frame, including the perpendicular wings of number 30
export const blueEntrancePositions = {
    93: [-35.01, -7.51, 19.04],
    94: [-28.71, -1.52, 21.22],
    95: [-15.16, 8.5],
    5022: [-31.59, -11.66, 16.12],
    5180: [-52.273, -26.021, 0.151, 26.236, 52.529],
    5016: [-39.412, -13.156, 13.156, 39.412],
    5038: [-52.431, -26.223, 0.012, 26.178, 52.485],
    5023: [-52.931, -26.317, -0.005, 26.326, 52.748],
};

export const blueEntranceBuildings = Object.keys(blueEntrancePositions).map(id => [
    Number(id),
    Number(id) === 5016 ? [3, 14, 42.773] : [3, 12, 36.933],
]);

export const getBlueEntranceRotation = id =>
    id === 5022 || id === 5038 || id === 5016 ? Math.PI : 0;

export const prepareBlueEntranceYards = (
    cityData,
    {estate, glow, pave, apron, block, pad, hedge, path},
) => {
    const walk = createPromenadeLayout(cityData, 12_531);

    for (const [id] of blueEntranceBuildings) {
        const area = estate(id, getBlueEntranceRotation(id)),
            {f} = area;

        const b = cityData.architecture[id],
            v = b.l * 0.5;

        let k;

        if (id === 93) {
            k = 18.481;
        } else if (id === 94) {
            k = 13.692;
        } else if (id === 95) {
            k = 12.872;
        } else if (id === 5022) {
            k = 18.66;
        } else if (id === 5016 || id === 5038) {
            k = 14.034;
        } else {
            k = id === 5180 ? 21.187 : 17.697;
        }

        for (const [i, x] of blueEntrancePositions[id].entries()) {
            const door = x - 1.773;
            pave(f, x - 3.764, v - 0.131, x + 3.515, v + 5.681);
            block(f, x, v + 1.414, 5.817, 2.638, 4.282);
            block(f, door, v + 3.547, 1.936, 1.718, 0.509);
            glow(f, door, v + 2.921, 3.126);
            area.bench(x + 1.079, v + 3.313);
            path(f, door, v + 4.866, door, k, 2.525, 2);
            const spaces = id === 5022 && i === 0 ? 1 : 3;

            for (const s of [-1, 1]) {
                const u = x + 4.639 * s;
                const t = 3.265 + v;

                if (Math.abs(u) > b.w * 0.5 - 0.34) {
                    continue;
                }

                area.tree(u, t, 7.877 + ((i + id) % 4), s === 1 ? 0 : 6, true);

                for (let j = 0; j < spaces; j++) {
                    area.plantedBed(
                        u + 0.472 * s,
                        t + (j - 2) * 0.73,
                        1.083 + (j % 2) * 0.42,
                        j === 0 ? 1 : 2,
                    );
                }
            }
        }

        const a = blueEntrancePositions[id];
        const end = a.at(-1) + 5.267;
        const z = v + 5.913;
        walk(f, a[0] - 1.758, z, end, z, a.length + 1);
        path(f, a[0] - 1.976, z, end, z, 1.97, 1);
    }

    const north = estate(5016, getBlueEntranceRotation(5016)),
        south = estate(5038, getBlueEntranceRotation(5038));

    for (const [area, left, right] of [
        [north, -51.224, 49.459],
        [south, -62.887, 61.436],
    ]) {
        const {f} = area;

        for (const s of [-1, 1]) {
            for (let i = 0, x = left; x < right; x += 5.417, i++) {
                const v = (s > 0 ? 7.413 : 9.081) + 0.914 * (i % 3);

                if (
                    blueEntrancePositions[area === north ? 5016 : 5038].some(
                        t => Math.abs(x - t) < 5.4,
                    ) &&
                    s > 0
                ) {
                    continue;
                }

                let selectedTreeType;

                if (i % 5 === 1) {
                    selectedTreeType = 6;
                } else {
                    selectedTreeType = i % 6 ? 0 : 4;
                }

                area.tree(x, s * v, 8.231 + Math.sin(i * 1.391) * 2.141, selectedTreeType, true);

                if (i % 3 === 0) {
                    area.plantedBed(x - 0.94, s * v, 0.861, 2);
                }
            }
        }

        for (const [i, x] of blueEntrancePositions[area === north ? 5016 : 5038].entries()) {
            if (area !== north) {
                continue;
            }

            for (const s of [-1, 1]) {
                const u = x + s * 3.989;
                area.railing(u, 6.53, u, 11.081, 0xd1_8d_35, 0.646, 9);
                area.railing(u, 11.081, u + s * 5.389, 11.081, 0xd1_8d_35, 0.646, 9);
            }

            if (i % 2 === 0) {
                glow(f, x, 15.367, 4.051);
            }
        }
    }

    apron(north.f, -36.188, 20.854, 17.531, 30.734);

    for (const [x, z, bits] of [
        [-24.763, 24.872, '0110111'],
        [0.719, 25.486, '101101101'],
    ]) {
        pad(
            north.f,
            x,
            z,
            Math.PI,
            Array.from(bits, v => v === '1'),
            2.728,
        );
    }

    apron(south.f, -48.638, 19.768, 27.623, 27.066);

    for (const [x, z, bits] of [
        [-28.874, 25.276, '10010111'],
        [8.475, 25.346, '110110101'],
    ]) {
        pad(
            south.f,
            x,
            z,
            Math.PI,
            Array.from(bits, v => v === '1'),
            2.716,
        );
    }

    const court = estate(93),
        {f} = court;

    const lines = [
        [-19.924, 31.247, 21.396, 31.491],
        [-19.945, 31.188, -20.061, 75.849],
        [-20.061, 55.879, 17.432, 55.276],
        [17.372, 30.973, 17.609, 81.511],
        [17.487, 81.229, -20.873, 81.084],
        [-20.873, 81.084, -20.061, 75.849],
        [-19.906, 45.991, -28.996, 45.768],
        [-8.976, 24.186, -9.097, 31.646],
        [17.609, 81.511, 23.978, 90.647],
        [3.283, 81.241, 2.823, 91.295],
    ];

    for (const points of lines) {
        path(f, ...points, 2.21);
    }

    const parking = (parkingFrame, x, z, a, used) =>
        pad(
            parkingFrame,
            x,
            z,
            a,
            Array.from(used, c => c === '1'),
            2.748,
        );

    apron(f, -18.986, 16.017, 21.733, 23.758);
    apron(f, -30.386, 39.457, -22.894, 74.575);

    for (const [x, z, bits] of [
        [-18.047, 17.423, '1011'],
        [3.019, 17.627, '1011001'],
    ]) {
        parking(f, x, z, 0.012, bits);
    }

    parking(f, -23.664, 64.271, Math.PI * 0.5, '011101');
    parking(f, -23.746, 36.403, Math.PI * 0.5, '10011');

    for (const [x, z, a] of [
        [-3.106, 57.072, 0],
        [0.917, 57.108, 0],
        [-16.477, 67.63, -1.571],
        [15.973, 70.615, 1.571],
    ]) {
        court.bench(x, z, a);
    }

    for (const [x, z, u, v] of [
        [-14.413, 59.391, -5.411, 59.677],
        [0.228, 59.783, 15.151, 60.08],
        [15.149, 60.068, 14.791, 69.453],
        [14.803, 72.616, 14.641, 77.746],
        [14.641, 77.746, -14.584, 76.952],
        [-14.585, 76.953, -14.51, 68],
        [-14.399, 64.612, -14.241, 59.571],
    ]) {
        court.railing(x, z, u, v, 0x1c_63_4b, 0.814, 9);
    }

    for (const [i, [x, z]] of [
        [-16.71, 45.365],
        [-13.06, 50.43],
        [-17.77, 59.666],
        [-7.882, 78.604],
        [8.713, 79.171],
        [20.243, 63.646],
        [25.451, 75.217],
        [24.792, 45.717],
        [6.683, 37.631],
        [-7.132, 33.781],
        [0.941, 45.637],
        [33, 27],
        [32, 57],
        [-9.24, 13.053],
        [71.882, 12.613],
        [80.186, 29.418],
        [80.74, 16.336],
        [120.352, 25.572],
        [101.918, 31.845],
    ].entries()) {
        let treeType;

        if (i % 5 === 1) {
            treeType = 6;
        } else {
            treeType = i % 6 ? 0 : 4;
        }

        court.tree(x, z, 10.26 + Math.sin(i * 3.12) * 2.731, treeType, true);

        if (i % 4 === 0) {
            for (let k = 0; k < 4; k++) {
                court.plantedBed(x - 0.614 + 0.511 * k, z - 0.58, 0.845 + 0.143 * k, 2);
            }
        }
    }

    for (const [x, z] of [
        [21.621, 55.107],
        [-14.413, 53.885],
        [-5.914, 79.13],
        [19.776, 31.833],
    ]) {
        glow(f, x, z, 4.126, 0xff_db_a8);
    }

    for (const [x, z, u, v] of [
        [77.863, 5.875, 77.169, 43.366],
        [77.451, 42.491, 120.315, 42.764],
        [102.347, 42.311, 102.857, 3.792],
    ]) {
        path(f, x, z, u, v, 2.413);
    }

    hedge(f, 76.146, 10.836, 76.118, 27.807, 0.708, 11);
    walk(f, 18.271, 32.141, 18.461, 81.339, 3);
    walk(f, -17.349, 81.147, 16.116, 81.353, 2);
    walk(f, 102.873, 8.342, 102.537, 42.159, 2);

    const west = estate(5023);

    for (const [i, x] of [
        -60.23, -40.86, -33.16, -16.155, -6.812, 7.662, 15.292, 37.054, 45.811, 59.86,
    ].entries()) {
        west.tree(x, 9.534, 8.31 + (i % 4) * 2.16, i % 3 === 0 ? 6 : 0, true);

        if (i % 3 === 0) {
            west.bench(x + 2.464, 10.261);
        }

        west.tree(x, -9.73 + (i % 2), 7.58 + (i % 5), i % 4 === 2 ? 6 : 0, true);
    }

    apron(west.f, -57.318, 15.41, 61.421, 23.084);

    for (const [x, z, u] of [
        [-43.194, 15.401, '010110'],
        [-15.139, 15.679, '101011101'],
        [11.837, 15.964, '10010111'],
        [39.728, 16.513, '1011001'],
    ]) {
        parking(west.f, x, z, 0.013, u);
    }
};
