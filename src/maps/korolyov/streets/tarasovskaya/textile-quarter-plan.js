import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const textileQuarterBuildings = [
    [4347, [3, 25, 76.998]],
    [4318, [7, 2, 10.227]],
    [4452, [2, 1, 6.927]],
    [4453, [2, 1, 5.587]],
];

export const prepareTextileQuarterGrounds = (cityData, helpers) => {
    const {estate, block, glow, pad, entry, apron, tiles, path} = helpers;

    const square = estate(4347),
        {f} = square;

    const walk = createPromenadeLayout(cityData, 671_212);
    apron(f, -46.833, 15.711, 45.164, 28.36);
    apron(f, -52.186, -17.281, -42.026, 21.109);

    tiles(
        f,
        [
            [-43.983, 12.11],
            [44.143, 12.11],
            [44.143, 16.372],
            [-43.983, 16.372],
        ],
        1,
    );

    tiles(
        f,
        [
            [-43.53, -16.776],
            [43.864, -16.776],
            [43.864, -12.149],
            [-43.53, -12.149],
        ],
        1,
    );

    for (const [x, z] of [
        [-25.461, -28.413],
        [7.672, -22.927],
        [25.46, -24.912],
    ]) {
        tiles(
            f,
            [
                [x - 1.446, -16.43],
                [x + 1.462, -16.43],
                [x + 1.462, z],
                [x - 1.446, z],
            ],
            1,
        );

        path(f, x, -15.977, x, z, 2.38);
    }

    for (const [x, z, n] of [
        [-25.651, 19.746, '011101001010'],
        [4.661, 19.826, '111001101001'],
        [31.455, 19.567, '00110101'],
    ]) {
        pad(
            f,
            x,
            z,
            0,
            Array.from(n, t => t === '1'),
            2.748,
        );
    }

    entry(1709, 1, 263.417, 284.661);
    entry(1709, 1, 342.921, 359.265);

    for (const x of [-36.37, -24.142, -12.238, 23.24, 27.331, 35.371]) {
        glow(f, x, 13.689, 3.737);
    }

    for (const x of [-25.361, 7.757, 25.351]) {
        glow(f, x, -14.169, 3.857);
    }

    walk(f, -40.942, 14.764, 40.061, 14.782, 12);
    walk(f, -40.193, -15.682, 40.161, -15.636, 7);
    const clinic = estate(4318);
    const c = clinic.f;
    apron(c, -17.045, -18.427, 10.289, -6.158);

    tiles(
        c,
        [
            [-14.13, -9.842],
            [14.663, -9.843],
            [14.663, -6.266],
            [-14.13, -6.266],
        ],
        1,
    );

    block(c, 0, -10.711, 8.378, 8.137, 4.382);
    block(c, -16.775, 0.113, 2.127, 4.828, 9.744, 'rail');
    pad(c, -10.112, -12.97, Math.PI, [true, false, true, true], 2.667);
    glow(c, 0.318, -12.776, 4.052, 0xf1_ed_dd);

    for (const [x, z, k] of [
        [8.541, -15.13, 6],
        [9.682, -12.526, 6],
        [11.216, -17.033, 0],
        [13.877, -8.351, 6],
        [16.826, -9.483, 0],
    ]) {
        clinic.tree(x, z, 9.343 + (Math.abs(z) % 4), k, true);

        for (let i = 0; i < 5; i++) {
            clinic.plantedBed(x - 0.977 + i * 0.545, z - 1.11, 1.71 + Math.sin(i) * 0.359, 2);
        }
    }

    for (const id of [4452, 4453]) {
        const innerC = estate(id);
        const b = cityData.architecture[id];
        block(innerC.f, 0.041, b.l * 0.5 + 4.255, b.w + 2.312, 0.183, 2.162, 'rail');

        for (let i = 0; i < 4; i++) {
            innerC.tree((i - 1.5) * 5.112, -b.l * 0.5 - 2.117, 7.197 + i * 0.717, i % 2 ? 0 : 6);
        }
    }
};
