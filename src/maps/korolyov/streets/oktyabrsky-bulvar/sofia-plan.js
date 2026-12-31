import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const prepareSofia = (
    cityData,
    {estate, block, glow, apron, path, pad, tiles, entry, lot},
) => {
    const {f, bench, railing, tree, plantedBed} = estate(2847);
    const stroll = createPromenadeLayout(cityData, 2847);

    // access is from the side lane, behind the railing along the boulevard
    lot(f, 4.4, -22.6);
    apron(f, -30.42, -31.92, 36.44, -13.91);
    apron(f, 29.12, -13.91, 36.42, 12.61);
    apron(f, -23.43, 9.69, 29.12, 12.61);
    entry(951, 1, 15.26, 28.67);
    entry(951, 1, 48.88, 59.14);

    tiles(
        f,
        [
            [25.54, -14.14],
            [29.23, -14.14],
            [29.23, 9.8],
            [25.47, 9.8],
        ],
        1,
    );

    tiles(
        f,
        [
            [-25.62, -14.14],
            [25.54, -14.14],
            [25.54, -9.57],
            [-25.62, -9.57],
        ],
        1,
    );

    block(f, 0, -12.21, 6.29, 3.19, 0.84);
    block(f, 6.82, -11.52, 7.39, 1.36, 0.84);
    block(f, 26.77, -0.5, 2.45, 4.83, 0.52);
    glow(f, 0, -11.72, 4.31);
    glow(f, 26.81, -0.5, 3.92);

    pad(
        f,
        8.44,
        -28.15,
        Math.PI,
        [false, true, true, false, true, true, false, false, true, true, false],
        2.76,
    );

    pad(f, -14.63, -17.48, 0, [true, false, true, true, false, false, true], 2.78);
    path(f, 0, -14.1, 0, -18.66, 2.37, 1);
    stroll(f, -19.1, -13.31, -3.72, -13.31, 2);
    bench(-8.14, -12.16);
    railing(-28.19, -36.04, 28.79, -36.04, 0xaa_ac_a6, 0.84, 15);

    for (const x of [-21.2, -7.76, 24.36]) {
        tree(x, -34.42, 10.83 + Math.cos(x), 6);
        plantedBed(x - 1.66, -34.37, 1.39);
    }
};
