import {buildCompactPorches} from '../../../../city/architecture/apartments/compact-porches.js';

// the pairs share access roads and face each other across planted strips
export const tikhomirovoyHouseRow = [
    [5741, 0, 0xb7_d2_c4, 0x90_46_37],
    [5742, 0, 0xe8_99_5f, 0xa6_33_24],
    [5743, 0, 0xa1_cb_bc, 0x96_3c_2b],
    [5748, 0, 0xab_c9_97, 0x87_2d_28],
    [5749, 0, 0xe0_cf_c3, 0x91_34_29],
    [5750, Math.PI, 0xe0_97_85, 0xa1_32_2a],
];

export const prepareTikhomirovoyGardens = (cityData, {estate, tiles, path, block, glow}) => {
    for (const [id, turn] of tikhomirovoyHouseRow) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id, turn);
        const v = b.l * 0.5;
        const r = b.w * 0.5;

        for (const [i, [x, d]] of buildCompactPorches(b).entries()) {
            block(f, x, v + d * 0.5, 3.227, d, 2.787);
            glow(f, x + 0.089, v + d * 0.814, 2.356);
            const z = v + (id === 5743 ? d + 1.447 : 4.891);

            tiles(
                f,
                [
                    [x - 1.835, v - 0.089],
                    [x + 1.835, v - 0.093],
                    [x + 1.622, z],
                    [x - 1.641, z],
                ],
                2,
                -0.038,
            );

            if (id === 5743) {
                continue;
            }

            if (i === 2 || i === 0) {
                bench(x - 3.348, v + 1.159, 0.022);
            }

            for (let j = 0; j < 4; j++) {
                plantedBed(
                    x + 2.481 + j * 1.214,
                    v + 1.432,
                    0.753 + 0.211 * Math.sin(j + id),
                    j === 3 ? 1 : 2,
                    0.922,
                );
            }

            const at = x + 6.157;
            tree(at, v + 1.512, 11.632 + 2.715 * Math.sin(id + i), i === 2 ? 2 : 0, true);
            tree(x - 5.786, v + 1.452, 9.633 + 2.12 * Math.cos(id + i), 2, true);
        }

        const natural = b.id === 5743;

        if (id === 5750 || id === 5742) {
            tree(0.215, v + 1.41, 15.411, 0, true);
        }

        if (!natural) {
            path(f, -r - 0.342, v + 3.035, r + 0.178, v + 3.061, 1.429, 2);

            if (id !== 5749 && id !== 5748) {
                bench(4.899, v + 1.054, 0.031);
            }
        }

        for (let i = 0; i < 13; i++) {
            const x = -r + ((i + 0.315) * b.w) / 13;
            const z = -v - 3.783 - 3.163 * Math.sin(i * 1.458 + id);
            tree(x, z, 11.786 + 3.875 * Math.cos(i * 0.912 + id), i % 3 === 0 ? 2 : 0, true);
            plantedBed(x, -v - 1.774, 0.944 + 0.519 * Math.sin(x), 2, 1.096);

            if (i % 2 !== 0) {
                tree(
                    x + 0.983,
                    -v - 9.653,
                    13.191 + Math.cos(i + 0.25) * 1.555,
                    i === 7 ? 4 : 0,
                    true,
                );
            }

            if (!natural && id !== 5742 && id !== 5748) {
                tree(
                    x + Math.sin(i),
                    v + 17.061 + Math.sin(i * 1.6) * 1.374,
                    13.036 + Math.cos(i) * 2.437,
                    i % 3 ? 0 : 2,
                    true,
                );

                tree(
                    x + 0.379,
                    v + 22.432 + Math.cos(i * 1.3) * 2.197,
                    10.837 + Math.sin(i) * 2.143,
                    i % 3 ? 2 : 0,
                    true,
                );

                plantedBed(x + 0.618, v + 14.643, 1.421 + Math.cos(i * 0.911) * 0.39, 2, 1.124);
            }
        }
    }
};
