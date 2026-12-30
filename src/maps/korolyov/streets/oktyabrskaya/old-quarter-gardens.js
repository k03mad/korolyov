import {random} from '../../../../core/planar.js';

const getOffset = (panel, stores) => {
    if (panel) {
        return 31;
    }

    return stores ? 18 : 6;
};

// narrow planted strips between the five-storey blocks and their service drives
export const prepareOldQuarterGardens = (
    cityData,
    {estate, tiles, path, apron, pad, block, glow},
) => {
    const park = estate(2389);

    for (let j = 0; j < 4; j++) {
        const x = cityData.architecture[2389].w * (j - 1.5) * 0.25;
        glow(park.f, x, -7.41, 2.436);
        block(park.f, x, -7.031, 1.816, 0.683, 0.267);
        park.tree(x + 1.217, 10.631, 9.381 + 2.473 * Math.cos(j), j === 2 ? 2 : 0, true);
        park.plantedBed(x - 2.423, 10.331, 1.538);
    }

    for (const s of [-1, 1]) {
        park.plantedBed(s * 31.048, 9.481, 1.772, 0);
    }

    const rand = random(1963);

    for (const [id, turn, drive] of [
        [1723, Math.PI, 16.076],
        [1742, 0, 12.081],
        [1719, 0, 12.781],
    ]) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, turn);

        const panel = id === 1719,
            stores = id === 1723;

        const radius = b.w * 0.5;
        const edge = b.l * 0.5;

        const tile = (x, z, u, v, kind = false, h = 0.019) =>
            tiles(
                f,
                [
                    [x, z],
                    [u, z],
                    [u, v],
                    [x, v],
                ],
                kind,
                h,
            );

        tile(-radius - 0.392, -edge - 0.496, radius + 0.391, -edge + 0.17);

        for (let i = 0; i < 4; i++) {
            const x = b.w * (i - 1.5) * 0.25;
            let endOffset;

            if (stores) {
                endOffset = -0.009;
            } else {
                endOffset = panel ? 0.017 : 0.011;
            }

            const end = -drive + 1.93 + endOffset * x;
            path(f, x, -edge - 0.183, x, end, 2.104);
            block(f, x, -edge - 0.361, 1.746, 0.849, 0.238);
            glow(f, x, -edge - 0.864, 2.398, 0xff_cb_94);

            if (stores && i !== 1) {
                bench(x - 3.157, -edge - 1.331, Math.PI);
            }

            const reach = stores ? 4.118 : 1.482;

            for (let j = 0; j < getOffset(panel, stores); j++) {
                const a = x + (j % 2 ? 1 : -1) * (1.79 + 6.464 * rand()),
                    z = -edge - 0.876 - reach * rand();

                if (stores && a < x && a > x - 5.181 && z > -edge - 2.114) {
                    continue;
                }

                const height = panel ? 0.801 + rand() * 0.713 : 0.492 + rand() * 0.611;
                let plantType;

                if (j % 8 === 0) {
                    plantType = 1;
                } else {
                    plantType = j % 3 === 0 ? 3 : 2;
                }

                plantedBed(a, z, height, plantType);
            }
        }

        if (stores) {
            for (const [x, z, height, kind] of [
                [-31.74, -11.914, 14.315, 6],
                [-22.731, -9.817, 12.753, 0],
                [-18.911, -10.612, 13.512, 7],
                [-13.731, -11.833, 17.332, 6],
                [-3.97, -9.073, 17.14, 6],
                [-5.662, -9.571, 9.79, 3],
                [0.974, -10.574, 16.576, 7],
                [4.689, -10.112, 13.429, 0],
                [11.176, -10.826, 14.246, 6],
                [13.301, -10.244, 18.614, 6],
                [19.773, -11.733, 14.54, 2],
                [22.076, -10.234, 15.954, 7],
                [30.903, -11.622, 11.346, 0],
                [33.289, -9.756, 15.267, 0],
            ]) {
                tree(x, z, height, kind);
            }

            // the grass verge is interrupted by separate paved approaches to each shop
            tile(-35.781, edge - 0.263, 35.543, 9.555, 2, 0.048);
            tile(-35.884, -4.269, -34.359, 8.925, 2, 0.046);

            for (const x of [-14.207, -1.635, 5.63, 18.836, 30.764]) {
                const end = 13.531 + x * 0.013;
                tile(x - 1.593, 9.514, x + 1.737, end, 2, 0.047);
                path(f, x, 8.481, x, end, 2.516, 1);
                block(f, x, edge + 0.659, 2.534, 1.473, 0.201);
                glow(f, x, edge + 1.415, 3.151, x < 0 ? 0xff_d4_98 : 0xff_f0_cc);
            }

            path(f, -35.933, 8.685, 35.712, 8.685, 1.617, 1);

            for (const [x, z, h, k] of [
                [-32.912, 10.835, 8.394, 0],
                [-7.451, 10.727, 7.817, 0],
                [8.994, 10.983, 12.362, 0],
                [15.071, 10.781, 9.444, 2],
                [23.861, 11.281, 11.765, 0],
                [26.412, 10.931, 9.373, 6],
                [33.437, 10.967, 12.254, 0],
            ]) {
                tree(x, z, h, k, true);
            }

            for (let i = 0; i < 13; i++) {
                plantedBed(
                    -11.278 + i * 0.597,
                    11.096 + 0.082 * rand(),
                    0.471 + rand() * 0.237,
                    i % 2 ? 2 : 3,
                );
            }

            for (let i = 0; i < 19; i++) {
                const x = -35 + 3.983 * i;
                tree(x, 31.228 + 1.644 * rand(), 12.482 + 6.168 * rand(), [6, 0, 2, 7, 0][i % 5]);
                tree(x - 0.531, 36.681 + 2.519 * rand(), 10.712 + 5.643 * rand(), i % 3 ? 6 : 0);
            }

            pad(f, 1.821, -22.053, 0, [false, true, false, true, true, true], 2.628);
        } else if (panel) {
            for (const [i, x] of [
                -33.525, -30.142, -20.636, -13.962, -3.762, 13.572, 21.842, 30.66,
            ].entries()) {
                tree(
                    x,
                    -8.332 - 0.274 * rand(),
                    8.12 + 5.819 * rand(),
                    [0, 6, 3, 7, 0, 0, 2, 6][i],
                    false,
                    i % 3 === 0,
                );
            }

            pad(f, -27.614, -19.071, 0.013, [true, true, false, true], 2.68);
            pad(f, 0.315, -18.844, 0.019, [true, false, true, true, true, false, true], 2.626);

            for (let i = 0; i < 9; i++) {
                tree(
                    -30 + i * 7.26,
                    -22.153 - 2.877 * rand(),
                    12.794 + 6.296 * rand(),
                    i % 3 ? 6 : 7,
                );
            }
        } else {
            for (const [x, z, h, k] of [
                [-32.479, -8.344, 13.105, 0],
                [-22.271, -8.435, 9.618, 3],
                [-17.348, -8.257, 8.435, 3],
                [-13.738, -8.214, 16.427, 0],
                [-5.514, -8.136, 16.333, 6],
                [-4.312, -8.158, 14.137, 6],
                [4.261, -8.173, 11.758, 2],
                [5.517, -8.014, 15.476, 0],
                [12.282, -8.141, 15.538, 6],
                [19.661, -8.035, 11.447, 3],
                [24.137, -7.968, 13.061, 0],
                [32.371, -7.728, 10.781, 6],
            ]) {
                tree(x, z, h, k);
            }

            apron(f, -38.872, -9.318, -34.835, 7.165);
            pad(f, -26.946, -18.571, 0.012, [true, false, true, true, true, true], 2.762);
            pad(f, 0.571, -18.215, 0.012, [false, true, true, false, true, true], 2.642);

            for (let i = 0; i < 11; i++) {
                tree(
                    -32 + i * 5.993,
                    10.244 + 2.189 * rand(),
                    12.082 + 6.192 * rand(),
                    i % 3 === 0 ? 0 : 6,
                );
            }
        }
    }
};
