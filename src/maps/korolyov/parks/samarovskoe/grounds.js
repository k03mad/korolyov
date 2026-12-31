import {
    lakeEntrance,
    lakeParking,
    lakeSeats,
    playgroundTower,
    workoutBars,
    fitnessStations,
    shadeCanopy,
} from './layout.js';

export const prepareSamarovskoeGrounds = (cityData, {estate, lot, pad, block, tiles}) => {
    const {f, bench, railing, tree, plantedBed} = estate(lakeEntrance);

    // the two zebra crossings each interrupt the parking strip
    for (const [x, z, row] of lakeParking) {
        lot(f, x, z);

        pad(
            f,
            x,
            z,
            (z < 0 ? Math.PI : 0) + 0.0213,
            Array.from(row, t => t === '1'),
            2.674,
        );
    }

    tiles(f, [
        [-31.52, 20.72],
        [-6.91, 22.72],
        [-6.91, 24.83],
        [-31.52, 26.67],
    ]);

    for (const [x, z, a] of lakeSeats) {
        bench(x, z, a);
    }

    for (const [x, z, w, l, h, a] of [
        [...playgroundTower.slice(0, 2), 3.12, 2.38, 4.54, playgroundTower[2]],
        [7.03, 13.87, 1.19, 2.55, 2.1, playgroundTower[2]],
        [4.25, 16.42, 3.54, 1.24, 1.31, playgroundTower[2]],
        [...workoutBars.slice(0, 2), 6.74, 0.82, 2.71, 0],
        ...fitnessStations.map(([u, v]) => [u, v, 2.25, 1.18, 1.47, 0]),
    ]) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    const [cx, cz] = shadeCanopy;

    for (const x of [cx - 2.117, cx + 2.117]) {
        block(f, x, cz, 0.163, 3.572, 2.42, 'rail');
    }

    bench(cx, cz - 1.026);

    cityData.replacedFences.add(72);
    cityData.replacedFences.add(79);
    cityData.replacedFences.add(85);

    const fence = [
        [105.3, 17.1],
        [58.11, 21.04],
        [33.73, 21.544],
        [16.7, 23.9],
        [-8.75, 28.55],
        [-50, 35.8],
        [-67.86, 39.377],
        [-80.41, 46.551],
        [-93.016, 60.164],
        [-134.238, 98.54],
        [-155.24, 121.26],
        [-176.128, 139.54],
        [-183.791, 163.31],
        [-185.849, 197.566],
        [-185.763, 217.359],
        [-179.31, 233.672],
        [-163.14, 255.141],
        [-143.517, 267.189],
        [-142.8, 274.9],
    ];

    for (let i = 1; i < fence.length; i++) {
        railing(...fence[i - 1], ...fence[i], 0x25_4c_39, 1.93, 12);
    }

    for (const [x, z, h, type] of [
        [-28.8, 16.4, 4.25, 6],
        [-22.15, 15.2, 3.873, 3],
        [-13.73, 14.01, 4.458, 0],
        [-8.8, 17.74, 3.71, 6],
        [-44.9, 39.1, 7.44, 9],
        [-37.9, 35.8, 7.72, 8],
        [-30.2, 34.19, 6.263, 9],
        [-20.3, 34.7, 6.03, 3],
        [-7.66, 31.72, 5.22, 8],
        [-1.42, 29.3, 9.92, 1],
        [2.78, 29.4, 7.21, 0],
        [12.68, 27.21, 6.02, 9],
        [26.66, 24.79, 8.52, 8],
        [31.23, 24.13, 7.19, 9],
        [56.76, 22.19, 5.78, 0],
        [69.35, 21.24, 7.6, 8],
        [77.4, 21.893, 7.03, 0],
        [86.6, 22.41, 6.77, 3],
    ]) {
        tree(x, z, h, type);
    }

    for (const x of [-25.52, -16.37, -4.88, 52.61, 64.22, 84]) {
        plantedBed(x, x < 0 ? 13.36 : 12.44, 1.282, 2);
    }
};
