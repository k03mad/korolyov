import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const goldenGatesBuildingSpecs = [
    [1288, [3, 25, 77.098]],
    [1289, [3, 25, 77.087]],
    [1701, [3, 25, 77.227]],
    [4, [7, 1, 3.822]],
    [1294, [7, 2, 9.779]],
];

export const goldenGatesRoofCourtIds = new Set([78, 651, 652]);

// centre the north service drive between two warehouses and stop both short spurs before the walls
export const adjustGoldenGatesRoads = links => {
    links[222][5].splice(12, 2, -42_005, -1761);
    links[256][5].splice(4, 2, -42_549, -608);
    links[363][5].splice(2, 2, -40_265, -1146);
};

export const prepareGoldenGatesGrounds = (cityData, helpers) => {
    const {estate, block, glow, pad, entry, lot, apron, tiles} = helpers;

    const ego = estate(1294),
        {f} = ego;

    const walk = createPromenadeLayout(cityData, 76_854);
    lot(f, 4.83, 32.5);
    apron(f, -51.779, 22.189, 50.361, 41.809);

    tiles(
        f,
        [
            [-49.121, 20.445],
            [48.485, 20.445],
            [48.485, 24.826],
            [-49.121, 24.826],
        ],
        2,
    );

    block(f, -19.981, 21.984, 16.187, 2.978, 9.437);
    block(f, -23.153, 23.61, 5.721, 1.392, 0.285);

    for (const x of [3.01, 12.178, 21.341, 30.506, 39.67]) {
        block(f, x, 21.431, 0.787, 1.614, 4.15);
    }

    walk(f, -46.979, 24.537, 46.883, 24.889, 9);

    for (const x of [-38.217, -23.116, -9.376, 8.162, 24.064, 40.259]) {
        glow(f, x, 23.397, 3.767);
    }

    for (const [x, z, a, mask] of [
        [-34.13, 27.14, 0, '1011010000'],
        [-5.043, 26.761, 0, '0110110111'],
        [27.87, 26.358, 0, '1110010110111'],
        [26.973, 38.068, Math.PI, '11100111001101'],
        [-17.43, 38.447, Math.PI, '110100111110001011'],
    ]) {
        pad(
            f,
            x,
            z,
            a,
            Array.from(mask, s => s === '1'),
            2.737,
        );
    }

    entry(221, 1, 4.666, 102.372);
    entry(221, -1, 4.666, 106.717);

    for (const id of [1288, 1289, 1701]) {
        const area = estate(id);
        const s = id === 1701 ? 1 : -1;

        for (const k of [-1, 1]) {
            const x = k * 26.172;
            block(area.f, x, 10.594 * s, 5.687, 2.262, 3.197);
            glow(area.f, x, 11.419 * s, 2.71);
        }

        for (const t of [-1, 1]) {
            const low = id === 1289 ? -38.411 : -51.928;
            const high = (id === 1288 && t < 0) || (id === 1289 && t > 0) ? 36.022 : 52.072;

            const a = 9.419 * t,
                b = 12.934 * t;

            tiles(
                area.f,
                [
                    [low, Math.min(a, b)],
                    [high, Math.min(a, b)],
                    [high, Math.max(a, b)],
                    [low, Math.max(a, b)],
                ],
                1,
            );

            walk(area.f, low, 12.347 * t, high, 12.341 * t, 6);

            for (let j = 0; j < 20; j++) {
                const u = (j - 9.5) * 4.851;

                if (u < low || u > high || Math.abs(Math.abs(u) - 26.17) < 5 || j % 3 === 0) {
                    continue;
                }

                area.plantedBed(u, 13.674 * t, 0.991 + (j % 3) * 0.286, j % 2 ? 2 : 0);
            }
        }
    }
};
