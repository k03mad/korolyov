import {buildCompactPorches} from '../../../../city/architecture/apartments/compact-porches.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const house10ADoors = b =>
    [4, 4, 4, 3].map((steps, i) => [(i - 1.5) * b.w * 0.25, steps, 1.372 + 0.326 * (steps - 1)]);

export const sadovayaHouseRow = [
    [2583, 0, 0xcc_ab_82, 0x99_39_2a],
    [2582, Math.PI, 0xb8_99_77, 0x97_36_2c],
    [2581, 0, 0xd4_ca_b4, 0x84_41_39],
    [2575, 0, 0xce_c3_a8, 0x89_3c_34],
    [2574, 0, 0xce_c6_b4, 0x99_39_2f],
];

export const prepareSadovayaGardens = (cityData, {estate, tiles, path, block, glow, pad}) => {
    const stroll = createPromenadeLayout(cityData, 9823);

    for (const [id, turn] of sadovayaHouseRow) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, turn);
        const v = b.l * 0.5;
        const r = b.w * 0.5;
        const compact = id === 2575;

        const stairs = id === 2581;

        const doors = stairs
            ? house10ADoors(b).map(([x, , run]) => [x, run])
            : buildCompactPorches(b);

        for (const [i, [x, d]] of doors.entries()) {
            let z;

            if (stairs) {
                z = 9.743 + 0.36 * i;
            } else if (compact) {
                z = 8.115;
            } else if (id === 2583) {
                z = 11.321;
            } else {
                z = id === 2582 ? 10.973 : 9.381;
            }

            if (stairs) {
                block(f, x, v + 0.681, 2.351, 1.363, 2.879);
                block(f, x, v + (1.35 + d) * 0.5, 2.361, d - 1.35, 0.458);
            } else {
                block(f, x, v + d * 0.5, 2.073, d, 2.657);
            }

            glow(f, x + 0.089, v + d * 0.465, 2.392);

            tiles(
                f,
                [
                    [x - 1.179, v - 0.168],
                    [x + 1.179, v - 0.168],
                    [x + 1.497, z],
                    [x - 1.54, z],
                ],
                2,
                -0.032,
            );

            if (!compact && (i === 1 || i === 3)) {
                bench(x - 3.871, v + 1.213, 0.023);
            }

            if (compact) {
                continue;
            }

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    x + 2.55 + j * 1.32,
                    v + 1.214,
                    0.783 + 0.231 * Math.sin(2.4 * j + id),
                    j === 2 ? 1 : 2,
                    0.914,
                );
            }

            if (i !== 3 || id !== 2581) {
                tree(
                    x + 5.312,
                    v + 1.957,
                    10.663 + 3.711 * Math.sin(id + i),
                    i === 2 ? 2 : 0,
                    true,
                );
            }

            tree(x - 6.121, v + 1.457, 10.337 + 2.41 * Math.cos(id + i), 2, true);
        }

        if (id === 2582 || id === 2583) {
            path(f, -r - 0.342, v + 3.937, r - 0.471, v + 3.917, 1.955, 2);

            if (id === 2582) {
                stroll(f, -r + 1.316, v + 3.937, r - 2.161, v + 3.926, 2, -0.027);
            }

            if (id === 2583) {
                tiles(
                    f,
                    [
                        [-28.371, 11.393],
                        [-17.851, 11.351],
                        [-17.919, 15.994],
                        [-28.491, 15.974],
                    ],
                    'asphalt',
                );

                pad(f, -27.93, 19.388, Math.PI, [true, false, true], 2.866);
            }
        }

        for (let i = 0; i < 16; i++) {
            const x = -r + ((i + 0.463) * b.w) / 16;
            const z = -v - 3.873 - 2.163 * Math.sin(i * 1.458 + id);
            tree(x, z, 12.386 + 4.275 * Math.cos(i * 0.912 + id), i % 3 === 0 ? 2 : 0, true);
            plantedBed(x, -v - 1.933, 1.322 + 0.471 * Math.sin(x), 2, 1.465);

            if (i % 2 !== 0) {
                tree(
                    x + 0.983,
                    -v - 9.653,
                    14.191 + Math.cos(i + 0.25) * 1.555,
                    i === 7 ? 4 : 0,
                    true,
                );
            }

            const row = id === 2582 || id === 2574 || id === 2575;

            if (id === 2574 || (id === 2575 && i > 1) || id === 2583) {
                tree(
                    x + Math.sin(i),
                    v + 10.442 + Math.sin(i * 1.6) * 1.874,
                    12.636 + Math.cos(i) * 2.437,
                    i % 3 ? 0 : 2,
                    true,
                );

                tree(
                    x + 0.379,
                    v + 16.45 + Math.cos(i * 1.34) * 2.097,
                    13.037 + Math.sin(i) * 3.143,
                    i % 3 ? 2 : 0,
                    true,
                );
            }

            if (row) {
                tree(
                    x + Math.sin(i),
                    -v - 15.704 + 1.769 * Math.sin(i * 1.61),
                    14.991 + 4.133 * Math.cos(i * 2.7),
                    i % 5 ? 2 : 0,
                    true,
                );

                plantedBed(x, -v - 13.31 + Math.sin(i), 1.691 + Math.cos(i) * 0.338, 2, 1.51);
            }
        }
    }
};
