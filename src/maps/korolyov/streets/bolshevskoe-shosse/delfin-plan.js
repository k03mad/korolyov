import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const DELFIN_ENTRANCE_X = -3.237;

export const delfinLowKerb = [
    [-27.014, 50.911],
    [-10.964, 50.531],
    [20.967, 49.728],
    [31.338, 49.471],
];

export const prepareDelfinForecourt = (
    cityData,
    {estate, apron, block, glow, pad, entry, path, tiles},
) => {
    const {f: frame, railing, tree, plantedBed, bench} = estate(2599);
    const {plan} = cityData;
    // the south loop has parking in the middle and a low fence facing the highway
    const main = plan.roads[794];

    const at = d => {
        const p = main.at(d, -4.018);
        return frame.local(p.x, p.z);
    };

    tiles(frame, [[-34.079, 43.701], [-27.368, 43.58], at(46.483), at(39.782)], 'asphalt');
    entry(794, -1, 39.782, 46.483);
    apron(frame, -35.013, 11.284, 19.885, 36.73);
    apron(frame, -34.457, 34.557, -27.758, 46.616);
    apron(frame, -28.492, 36.669, 15.92, 42.364);
    apron(frame, -27.338, -21.051, -22.611, 17.742);

    for (const [x, z, used] of [
        [-8.111, 40.174, '00010011000011'],
        [-8.421, 25.319, '100100000010011'],
    ]) {
        pad(
            frame,
            x,
            z - 0.01,
            -Math.PI - 0.051,
            Array.from(used, v => v === '1'),
            2.674,
        );
    }

    const u = DELFIN_ENTRANCE_X;
    block(frame, u, 12.328, 7.596, 1.914, 1.484);
    block(frame, u, 14.14, 6.415, 1.973, 0.763);

    for (const x of [-21.396, 2.964, 16.132]) {
        block(frame, x, 12.826, 0.514, 0.473, 6.066);
    }

    for (const x of [u - 5.874, u + 5.798]) {
        glow(frame, x, 13.314, 5.377, 0xf5_eb_d7);
    }

    const low = 0.934;
    block(frame, 5.812, 12.622, 4.846, 1.869, low);

    for (const [x, z, k, l] of [
        [-28.144, 44.82, 20.348, 43.315],
        [20.348, 43.315, 28.542, 35.764],
        [28.542, 35.764, 28.883, -16.32],
        [28.883, -16.32, -27.292, -16.242],
        [-27.292, -16.242, -27.184, 9.934],
        [-27.184, 9.934, -23.546, 10.887],
        [-28.144, 44.82, -28.101, 37.806],
    ]) {
        railing(x, z, k, l, 0x44_48_4b, 1.827, 12);
    }

    path(frame, 15.132, 15.246, 26.236, 15.249, 1.529, 1);
    bench(9.739, 12.565, -0.046);
    bench(14.448, 12.533, 0.017);
    const stroll = createPromenadeLayout(cityData, 73_811);
    stroll(frame, -19.712, 15.164, -7.016, 15.073, 1, -0.068);

    for (let i = 0; i < 39; i++) {
        const x = -43.083 + 2.581 * i,
            z = -21.041 - 3.492 * Math.sin(i);

        tree(x, z, 13.878 + 4.885 * Math.sin(1.64 * i), i % 4 ? 0 : 4, true);

        if (i > 22) {
            continue;
        }

        for (const s of [-1, 1]) {
            const v = i * 2.675 - 23.172;
            const innerU = s * (s > 0 ? 33.665 : 40.644) + 1.346 * Math.sin(i * 0.461);

            let treeType;

            if (i % 6 === 0) {
                treeType = 4;
            } else {
                treeType = i % 3 === 0 ? 0 : 2;
            }

            tree(innerU, v, 13.355 + 4.268 * Math.cos(i * s * 0.442), treeType, true);

            tree(innerU + s * 4.952, v + 1.853, 18.336 + 2.47 * Math.sin(i), i % 4 ? 0 : 6, true);
            plantedBed(innerU - s * 2.041, v, 0.95 + Math.sin(i) * 0.416, 2, 1.449);
        }
    }

    for (const [x, z] of [
        [22.215, 44.162],
        [24.512, 37.875],
        [23.817, 32.918],
        [27.662, 32.543],
        [30.434, 42.737],
        [33.148, 35.542],
    ]) {
        tree(x, z, 12.451 + Math.sin(x) * 2.221, 0, true);
    }

    for (const [x, z] of [
        [20.864, 21.138],
        [21.448, 24.388],
        [21.317, 28.271],
        [21.996, 30.761],
        [-26.645, 42.345],
    ]) {
        plantedBed(x, z, 0.998, 2, 1.47);
    }
};
