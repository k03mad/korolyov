import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const oddHouses = [2584, 2585];

export const sadovayaSteps = b => {
    const counts = b.id === 2584 ? [3, 3, 2, 2] : [2, 2, 2, b.id === 2586 ? 2 : 3];
    return counts.map((n, i) => [b.w * (i - 1.5) * 0.25, n, 0.872 + (n - 1) * 0.326]);
};

const preparedRows = (cityData, frame, visit) => {
    const row = (id, x, z, turn, used, step) => {
        const b = cityData.architecture[id];
        const f = frame(b.x, b.z, b.a + Math.PI);
        visit(frame(...f.at(x, z), f.a + turn), used, step, id);
    };

    row(2593, -7.41, 6.935, -0.018, [true, true, true, true, true, true, true], 2.614);

    row(2593, 5.858, 6.605, 1.503, [true], 2.463);
    row(2584, 17.402, 20.352, -0.012, [true, false, true, true], 2.634);
    row(2585, 31.539, 22.621, -0.025, [true, true, false, true], 2.603);
    row(2585, -34.541, 22.632, 0, [false, true, true], 2.724);
};

export const placeBrickRowCars = (cityData, park, frame) => {
    preparedRows(cityData, frame, (f, spaces, step) => {
        for (const [i, used] of spaces.entries()) {
            if (!used) {
                continue;
            }

            const x = (i + 0.5 - spaces.length * 0.5) * step;

            park(
                ...f.at(x, 0.071 * Math.sin(x)),
                f.a + (i % 3 ? 0 : Math.PI) + 0.029 * Math.sin(x),
                false,
                -0.025,
                true,
            );
        }
    });
};

export const prepareBrickRow = (cityData, helpers) => {
    const {estate, block, path, glow, apron, frame} = helpers;
    const stroll = createPromenadeLayout(cityData, 5185);
    const pave = (f, x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);

    for (const id of oddHouses) {
        const seven = id === 2585;
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, Math.PI);
        const v = b.l * 0.5;

        for (const [i, [x, n, run]] of sadovayaSteps(b).entries()) {
            block(f, x, v + run * 0.5, 2.273, run, n * 0.157);
            glow(f, x, v + 0.743, 2.357 + n * 0.157);
            const end = seven ? 14.96 - 0.0043 * x : 12.592 - 0.0038 * x;
            pave(f, x - 1.16, v - 0.116, x + 1.16, v + run + 0.244);
            path(f, x, v + run + 0.133, x, end, 2.317, 1);

            for (const sign of [-1, 1]) {
                const u = x + sign * 3.251;
                const z = seven ? 12.683 : 10.555;
                plantedBed(u, z - 1.333, 1.228, 2, 2.063);
                plantedBed(u + sign * 1.682, z, 1.537, 2, 2.137);
                tree(x + sign * 6.37, z - 0.716, 11.815 + 2.896 * Math.cos(u), i % 2 ? 0 : 2, true);
            }
        }

        // the west footway sits in the shade of the trees, in line with the paths across the drives
        const first = seven ? -38.584 : -38.006;
        const last = seven ? 42.974 : 41.726;
        const aisle = seven ? -14.927 : -16.181;
        path(f, first, aisle, last, aisle, 2.659, 1);
        stroll(f, first + 3.12, aisle, last - 3.553, aisle, 4);

        for (let i = 0; i < 14; i++) {
            const t = b.w * ((i + 0.41) / 14 - 0.5);
            const depth = -10.64 - 0.527 * Math.cos(i * 1.568);

            if (i % 4 !== 2) {
                tree(t, depth, 11.636 + 3.159 * Math.sin(i + id), i % 3 ? 0 : 6, true);
            }

            plantedBed(t + 0.318, -8.373, 1.253, Math.cos(t) < 0.5 ? 2 : 1, 2.123);
            plantedBed(t - 0.227, aisle + 2.237, 1.472, 2, 2.84);

            if (i % 2 !== 0) {
                tree(t + 0.52, aisle - 3.588, 13.366 + Math.cos(i) * 2.814, i % 3 ? 0 : 2, true);
            }
        }

        if (seven) {
            tree(-35.561, 6.873, 12.747, 2, true);
            tree(-35.57, -1.837, 14.671, 0, true);
            tree(36.827, 5.914, 13.882, 0, true);
            tree(36.665, -4.335, 15.711, 2, true);
            tree(37.741, -12.531, 10.556, 0, true);
            bench(-21.853, 21.948, Math.PI);
            path(f, -38.373, aisle, -37.872, -20.636, 2.554, 1);
            path(f, 41.663, aisle, 41.672, -21.514, 2.669, 1);
        } else {
            tree(38.863, 6.493, 10.085, 0, true);
            tree(38.467, -9.991, 13.676, 2, true);
            tree(-36.626, 2.933, 14.337, 0, true);
            tree(-37.417, -9.38, 12.99, 2, true);
            path(f, -37.831, aisle, -38.62, -23.536, 2.818, 1);
            path(f, 41.049, aisle, 41.654, -23.174, 2.557, 1);
        }
    }

    const store = cityData.architecture[2593];
    const front = frame(store.x, store.z, store.a + Math.PI);
    pave(front, -16.568, 4.148, 11.948, 10.352);

    preparedRows(cityData, frame, (f, used, step, id) => {
        if (id !== 2593) {
            const half = used.length * step * 0.5 + 0.173;
            pave(f, -half, -3.174, half, 2.891);
        }
    });
};
