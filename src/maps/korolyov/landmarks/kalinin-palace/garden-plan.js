import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const cosmonautGardenCanopy = [-29.353, 30.526];

export const cosmonautGardenPanels = [
    [-3.482, -4.452, 0],
    [3.482, -4.452, 0],
    [10.446, -4.452, 0],
    [-10.446, -4.452, 0],
    [-3.482, 4.452, 0],
    [3.482, 4.452, 0],
    [10.446, 4.452, 0],
    [-10.446, 4.452, 0],
    [-7.021, 0, Math.PI * 0.5],
    [7.021, 0, Math.PI * 0.5],
];

const cuts = [-41.411, -29.331, -17.251];

export const cosmonautGardenDeckSeats = [
    [-37.477, 21.743, 0],
    [-24.317, 21.743, 0],
    [-34.378, 39.341, Math.PI],
    [-21.644, 39.341, Math.PI],
];

const orchard = [
    -55.653, -64.687, -73.72, -82.755, -91.786, -100.818, -109.851, -118.881, -127.915,
];

export const prepareCosmonautGardenLink = (cityData, parts, f) => {
    const {frame, estate, block, glow, tiles, hedge} = parts;
    const {tree, plantedBed, bench} = estate(f);
    const stroll = createPromenadeLayout(cityData, 15_211);
    const square = cityData.cosmonautGarden;
    const [u, v] = cosmonautGardenCanopy;
    const M = frame(...f.at(u, v), f.a);
    square.shade = M;

    const paved = (x, z, s, t, tone = 4, h = -0.023) => {
        tiles(
            f,
            [
                [x, z],
                [s, z],
                [s, t],
                [x, t],
            ],
            tone,
            h,
        );
    };

    paved(-51.094, 16.333, -2.047, 47.473);
    paved(-38.673, 7.982, -35.517, 18.066);
    paved(-24.125, 7.712, -20.777, 18.313);

    for (const z of [18.578, 24.389, 29.977, 35.676, 41.453]) {
        paved(-50.893, z, -2.024, z + 1.065, 5, -0.009);
    }

    for (const x of cuts) {
        paved(x, 17.274, x + 0.817, 47.54, 5, -0.004);
    }

    for (const [x, z, a] of cosmonautGardenPanels) {
        block(M, x, z, 1.268, 0.376, 4.156, 'wall', a);
    }

    for (const [x, z, a] of cosmonautGardenDeckSeats) {
        block(f, x, z, 3.414, 0.827, 0.433, 'wall', a);
    }

    for (const x of [-10.446, 0, 10.446]) {
        glow(M, x, 0, 3.644, 0xff_ef_d4);
    }

    cityData.roofs.add(
        {
            x: M.x,
            z: M.z,
            c: M.c,
            s: M.s,
            a: M.a,
            left: -13.831,
            right: 13.831,
            half: 5.426,
            cap: cityData.land(M.x, M.z) + 4.384,
            overpass: true,
        },
        M.x,
        M.z,
        15.137,
        15.137,
    );

    for (const z of [27.381, 33.144]) {
        stroll(f, -47.349, z, -3.028, z, 3);
    }

    stroll(f, -36.892, 8.514, -36.892, 24.364, 1);
    stroll(f, -22.571, 8.514, -22.571, 23.784, 1);

    // both pavements border the cycle track all the way to the western entrance
    paved(35.367, -161.174, 39.204, 16.277, 4, -0.038);
    paved(42.088, -160.691, 48.485, 17.683, 4, -0.039);
    paved(39.231, 17.103, 131.463, 20.981, 4, -0.041);
    paved(130.982, 16.564, 136.119, 21.136, 4, -0.036);
    paved(81.721, -7.647, 127.328, 2.411, 4, -0.033);
    paved(108.966, 2.369, 111.974, 19.358, 4, -0.031);
    paved(37.82, -56.916, 55.936, -44.031, 4, -0.034);
    paved(38.533, -153.359, 55.657, -139.706, 4, -0.032);
    paved(11.562, -43.523, 36.853, -37.911, 4, -0.037);
    paved(19.323, -114.216, 36.928, -110.686, 4, -0.032);

    for (const innerV of [-40.217, -51.454, -112.791, -146.161]) {
        paved(39.302, innerV, 48.714, innerV + 0.533, 5, -0.011);
    }

    for (const [j, z] of orchard.entries()) {
        if (j !== 0 && j !== 8) {
            tree(49.613, z, 5.842 + 0.692 * Math.cos(j * 2.13), j % 3 ? 3 : 2, true, true);

            for (const d of [-1, 1]) {
                plantedBed(49.711, z + d, 0.697, 0);
            }

            hedge(f, 49.552, z - 1.715, 49.466, z + 1.811, 0.667, 11);

            if (j % 2) {
                bench(48.231, z, -Math.PI * 0.5);
            }
        }

        if (j === 0 || j === 6) {
            continue;
        }

        for (const t of [23.739, 31.243]) {
            plantedBed(t, z, 1.183 + 0.29 * Math.sin(j + t), 2);
        }

        if (j % 3 === 0) {
            tree(22.703, z + 1.376, 5.793, 2);
        }
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const x = 86.534 + i * 8.731,
                z = -3.164 + s * 3.661;

            if (i === 3 && s > 0) {
                continue;
            }

            tree(x, z, 6.259 + 0.872 * Math.sin(i), i % 2 ? 3 : 0, true);
            plantedBed(x + 0.843, z, 0.647, 2);

            if (s > 0) {
                bench(x - 1.856, z - 0.461, Math.PI);
            }
        }
    }

    stroll(f, 43.681, -13.648, 43.679, -147.18, 6);
    stroll(f, 82.052, -3.86, 123.738, -3.828, 2);
    stroll(f, 19.887, -112.534, 46.332, -112.534, 2);
};
