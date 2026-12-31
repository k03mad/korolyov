export const sign = [-467.362, -1997.647, 0.839];
export const slide = [34.671, -3.393, 0.391];
export const swings = [40.397, -3.182, 1.596];
export const bins = [51.448, -6.49, -0.047];

const garden = (cityData, {estate, apron, block, pad, tiles, path}) => {
    const {f, tree, bench, railing, plantedBed} = estate(8421);
    apron(f, 26.195, 2.426, 58.471, 13.512);
    apron(f, 43.757, -6.771, 59.247, 5.982);
    apron(f, -35.986, 6.664, -25.234, 12.969);
    pad(f, 47.277, 4.611, -Math.PI / 2, [true, true, false, true, true], 2.652);
    pad(f, 55.687, 2.725, Math.PI / 2, [true, false, true, true, true, false], 2.649);
    pad(f, -30.188, 6.893, 0, [true, true, false, true], 2.541);

    const north = 27.933;
    const south = 43.644;
    const west = -8.322;
    const east = 2.501;

    tiles(
        f,
        [
            [north, west],
            [south, west],
            [south, east],
            [north, east],
        ],
        4,
    );

    railing(north, west, south, west, 0xe9_b1_3b, 0.673, 9);
    railing(north, west, north, east, 0xe9_b1_3b, 0.673, 9);
    railing(south, west, south, -1.282, 0xe9_b1_3b, 0.673, 9);
    railing(north, east, 30.173, east, 0xe9_b1_3b, 0.673, 9);
    railing(31.869, east, south, east, 0xe9_b1_3b, 0.673, 9);
    block(f, slide[0], slide[1], 3.723, 4.049, 3.98, 'wall', slide[2]);
    block(f, swings[0], swings[1], 4.161, 1.821, 2.642, 'rail', swings[2]);
    block(f, bins[0], bins[1], 6.581, 2.278, 2.511, 'wall', bins[2]);
    bench(28.857, -4.562, -Math.PI / 2);
    bench(29.019, -0.812, -Math.PI / 2);
    bench(39.253, 1.805, Math.PI);

    for (const [x, z, height, kind] of [
        [29.102, 3.844, 4.265, 4],
        [33.871, 4.293, 4.135, 4],
        [39.589, 4.617, 4.693, 4],
        [41.97, 3.731, 3.656, 4],
        [31.427, -9.843, 11.337, 0],
        [43.461, -9.774, 9.341, 0],
        [-13.246, -9.013, 11.849, 0],
        [-4.156, -8.836, 13.727, 0],
        [8.748, -8.977, 13.852, 0],
        [17.314, -9.87, 14.116, 1],
        [-28.868, -2.592, 9.638, 0],
        [-29.917, 1.563, 7.357, 4],
    ]) {
        tree(x, z, height, kind);
    }

    for (const x of [30.633, 33.997, 36.662, 39.932]) {
        plantedBed(x, 3.364, 0.637, 2, 2.545);
    }

    path(f, 30.971, 1.494, 30.428, 15.747, 1.456, 1);
    path(f, -25.849, -8.046, -27.286, 11.603, 1.282, 1);
};

const clinic = (cityData, {estate, block, frame, apron, tileArea, pad, entry, glow}) => {
    const {f, tree, plantedBed} = estate(8445);
    block(frame(...sign), 0, 0, 2.467, 0.126, 3.976, 'rail');
    tileArea(f, 17.716, -8.892, 24.003, 9.011, 2);

    for (let i = 0; i < 8; i++) {
        const a = (i / 8 - 0.4375) * Math.PI;
        block(f, 18.066 + 3.163 * Math.cos(a), 3.163 * Math.sin(a), 4.588, 2.039, 1.536, 'wall', a);
    }

    block(f, 18.661, 0, 1.856, 8.243, 1.52);
    block(f, -20.214, 0, 4.155, 2.716, 1.658);
    apron(f, 23.91, -15.705, 30.617, 17.891);
    apron(f, -20.32, 10.02, 25.673, 16.851);
    apron(f, -18.919, -13.773, 6.245, -9.894);
    apron(f, 3.526, -13.635, 23.986, -10.217);
    apron(f, 16.06, 9.034, 29.638, 22.052);
    pad(f, -3.622, -12.117, Math.PI, [true, false, true, true, true, false, true, true], 2.621);
    pad(f, 23.038, 19.102, 0, [true, true, false, true], 2.715);
    pad(f, 31.624, -1.336, Math.PI / 2, [true, true, true, false, true], 2.667);
    entry(2629, -1, 12.936, 45.339);

    for (const s of [-1, 1]) {
        block(f, 0, s * 9.517, 35.676, 0.163, 1.144, 'rail');
        glow(f, 18.677, s * 1.829, 4.169, 0xff_e8_c4);
    }

    for (const [x, z] of [
        [35.626, -10.557],
        [34.87, -7.42],
        [33.583, 9.294],
        [31.779, 14.36],
        [-11.213, 18.931],
        [-3.724, 19.202],
    ]) {
        tree(x, z, 10.475, 0);
        plantedBed(x, z + 0.326, 1.184, 2, 1.928);
    }
};

export const prepareStationHouses = (cityData, helpers) => {
    const {estate, block, glow, path, tileArea} = helpers;
    garden(cityData, helpers);
    clinic(cityData, helpers);

    for (const id of [8421, 8631]) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id);
        const z = b.l / 2;
        tileArea(f, -b.w / 2, z + 2.158, b.w / 2, z + 3.324, 2);

        for (let i = -1; i < 2; i++) {
            const x = (b.w * i) / 3;
            block(f, x, z + 0.686, 2.163, 1.493, 0.206);
            glow(f, x, z + 0.517, 2.77, 0xff_e4_bd);
            path(f, x, z + 0.926, x, z + 8.617, 1.717, 1);

            for (const s of [-1, 1]) {
                plantedBed(x + s * 3.411, z + 1.438, 0.846, 2, 3.272);
            }

            bench(x - 2.713, z + 1.986, 0);

            if (id === 8421) {
                tree(x + 4.936, z + 4.514, 7.663, 4);
            }
        }
    }
};
