import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    pionerskayaFountain,
    getAlleyEdge,
    pionerskayaLamps,
    tikhonravovBust,
    spaceStone,
    defendersColumn,
    flameOffset,
} from './pionerskaya-layout.js';

const ring = (i, r) => [r * Math.cos((i * Math.PI) / 12), r * Math.sin((i * Math.PI) / 12)];

export const preparePionerskayaGrounds = (cityData, {estate, tiles, block, glow, pave}) => {
    const {f, bench, tree, plantedBed} = estate(pionerskayaFountain);
    const walk = createPromenadeLayout(cityData, 534_112);
    const rnd = random(367_194);

    for (let i = 0; i < 24; i++) {
        tiles(
            f,
            [ring(i, 2.13), ring(i, 11.154), ring(i + 1, 11.154), ring(i + 1, 2.13)],
            false,
            -0.03,
        );
    }

    const slab = (x, z, u, v) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            false,
            -0.032,
        );

    slab(-1.83, -124.39, 1.83, -118.154);
    slab(-0.584, spaceStone - 0.334, 0.584, spaceStone + 0.621);
    slab(-3.55, defendersColumn - 1.42, 3.55, defendersColumn + 6.199);
    block(f, 0, tikhonravovBust, 1.074, 1.013, 3.554);
    block(f, 0, spaceStone, 0.652, 0.291, 0.612);
    block(f, 0, defendersColumn, 0.94, 1.138, 4.104);
    block(f, 0, defendersColumn + flameOffset, 2.749, 2.673, 0.341);
    glow(f, 0, defendersColumn + flameOffset, 0.749, 0xff_88_2f);
    glow(f, 0, tikhonravovBust - 1.375, 0.495, 0xff_e6_c6);

    for (const [x, z, a] of pionerskayaLamps) {
        const lamp = block(f, x, z, 0.13, 0.13, 4.047, 'rail', a);

        if (lamp) {
            glow(f, x, z, 3.936, 0xff_e3_c2, lamp);
        }
    }

    for (const s of [-1, 1]) {
        block(f, s * 1.449, defendersColumn + 1.213, 0.814, 0.814, 0.833);

        for (const z of [
            -110.532, -82.33, -66.863, -43.857, -26.711, 29.872, 43.53, 61.73, 78.57,
        ]) {
            const u = getAlleyEdge(z) + 2.214;
            bench(s * u, z, s * Math.PI * 0.5);

            pave(
                f,
                Math.min(s * (u + 0.48), s * (u - 1.16)),
                z - 1.325,
                Math.max(s * (u + 0.48), s * (u - 1.16)),
                z + 1.325,
            );
        }

        for (const a of [-0.396, -0.183, 0.183, 0.396]) {
            bench(s * 11.357 * Math.cos(a), 11.357 * Math.sin(a), s * (Math.PI * 0.5 + a));
        }

        walk(f, s * 3.294, 12.83, s * 3.294, 101.5, 3);
        walk(f, s * 3.294, -70.918, s * 3.294, -11.08, 2);
        walk(f, s * 5.421, -122.72, s * 5.421, -99.3, 1);

        for (let j = 0; j < 29; j++) {
            const z = -119.4 + j * 7.58 + (rnd() - 0.5) * 1.548;
            const x = s * (8.427 + 0.873 * rnd() + (z < -75 ? 1.965 : 0));
            const [u, v] = f.at(x, z);

            if (
                cityData.foot(u, v, 1.578) ||
                cityData.courtSurface(u, v, 1.465) ||
                Math.hypot(x, z) < 13.37
            ) {
                continue;
            }

            tree(x, z, 11.414 + 4.357 * rnd(), j % 5 === 3 ? 4 : 6, false, j % 4 === 0);
        }

        for (let j = 0; j < 8; j++) {
            plantedBed(0.475 * s, 15.129 + j * 1.031, 1.056, j % 2 ? 2 : 0);
        }
    }

    for (const [x, z, u, v, count] of [
        [-42.37, -54.4, 39.19, -54.5, 3],
        [-40.478, -98, 38.125, -98, 2],
        [-38.196, 75.538, -4.41, 13.726, 1],
        [39.395, -47.246, 7.871, -7.95, 1],
    ]) {
        walk(f, x, z, u, v, count);
    }
};
