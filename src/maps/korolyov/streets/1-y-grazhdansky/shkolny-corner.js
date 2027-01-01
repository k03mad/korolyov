import {buildOverheadLightWire} from '../kaliningradskaya/courtyard-lighting.js';

import {buildCornerGarage} from './corner-garage.js';
import {buildGardenStore} from './garden-houses.js';
import {buildShkolnyGates} from './shkolny-gates.js';
import {registerShkolnyYards} from './shkolny-houses.js';
import {shkolnyCorner, lanePosts, sheds, sideBuildings} from './shkolny-plan.js';
import {buildGardenAnnex, registerWoodenHouses} from './wooden-houses.js';
import {registerYellowHouse} from './yellow-house.js';

const buildLaneWires = builder => {
    const {box, rod, metal, matte, level, ground} = builder;
    const steel = 0x43_3d_36;
    const point = ([x, z, h], offset = 0) => [x + offset, ground(x, z) + h, z];

    for (const [i, [x, z, h]] of lanePosts.entries()) {
        const y = ground(x, z);
        const timber = i > 4;

        box(
            timber ? matte : builder.concrete,
            timber ? 0x78_5b_40 : 0xb8_b4_a9,
            x,
            y + h * 0.5 - 0.108,
            z,
            0.254,
            h + 0.216,
            0.253,
        );

        box(metal, steel, x, y + h - 0.179, z, 1.357, 0.083, 0.073);
        level(217);

        for (const dir of [-1, 1]) {
            box(metal, steel, x + 0.526 * dir, y + h - 0.071, z, 0.087, 0.193, 0.079);
            box(matte, 0x64_54_45, x + 0.526 * dir, y + h + 0.01, z, 0.116, 0.088, 0.112);
        }

        if (i === 1) {
            builder.line(
                metal,
                steel,
                [
                    [x, y + 6.164, z],
                    [x - 0.186, y + 6.65, z],
                    [x - 0.539, y + 6.911, z],
                    [x - 1.566, y + 7.008, z],
                ],
                0.077,
                0.076,
            );

            box(metal, steel, x - 1.717, y + 6.989, z, 0.891, 0.108, 0.272, 0, 0, 0.047);
            box(matte, 0xec_e9_db, x - 1.722, y + 6.934, z, 0.666, 0.071, 0.231);
        }

        if (i === 4 || i === 0) {
            box(metal, steel, x - 0.144, y + 4.97, z, 0.134, 0.448, 0.158);
            const loop = [];

            for (let j = 0; j <= 18; j++) {
                const angle = (j * Math.PI) / 9;

                loop.push([
                    x - 0.166,
                    y + 4.389 + 0.375 * Math.sin(angle),
                    z + 0.343 * Math.cos(angle),
                ]);
            }

            builder.line(matte, 0x2d_29_25, loop, 0.05, 0.047);
            rod(metal, steel, loop[4], [x - 0.112, y + h - 0.199, z], 0.034);
        }

        level();
    }

    // крайняя опора у начала переулка общая с линией вдоль рынка
    const toMarket = [7.76, 84.47, 8.236];
    const main = [lanePosts[4], ...lanePosts.slice(0, 4), toMarket];

    for (let i = 1; i < main.length; i++) {
        for (const offset of [-0.526, 0.526]) {
            buildOverheadLightWire(
                builder,
                point(main[i - 1], offset),
                point(main[i], offset),
                1,
                (i === 1 ? 1.147 : 0.711) + offset * 0.175,
            );
        }
    }

    for (const [i, target, dip] of [
        [1, lanePosts[5], 0.758],
        [5, lanePosts[6], 0.841],
        [1, [5.684, 18.375, 4.157], 0.126],
        [2, [24.42, 42.364, 4.698], 0.782],
        [3, [-22.529, 61.421, 3.567], 0.824],
        [4, [7.268, -20.47, 5.776], 0.661],
    ]) {
        buildOverheadLightWire(builder, point(lanePosts[i]), point(target), 1, dip);
    }
};

const buildShkolnyCorner = builder => {
    const {pose, ground} = builder;

    buildShkolnyGates(builder);
    buildLaneWires(builder);

    for (const [x, z, a, w, l, h, tint, roof] of sheds) {
        pose(x, ground(x, z), z, a, () => buildGardenStore(builder, w, l, h, tint, roof));
    }

    for (const [x, z, a, w, l, h] of sideBuildings) {
        pose(x, ground(x, z), z, a, () => buildGardenAnnex(builder, w, l, h, w < 5));
    }
};

export const registerShkolnyCorner = (block, site, frame) => {
    block(
        5911,
        builder => builder.pose(-13.078, 0, -14.696, 0, () => buildCornerGarage(builder)),
        Math.PI * 0.5,
        587,
    );

    registerShkolnyYards(block, site, frame);
    registerWoodenHouses(block);
    registerYellowHouse(block);
    site(frame(...shkolnyCorner), buildShkolnyCorner, 536, 105);
};
