import {random} from '../../../../core/planar.js';
import {prepareTechnicalCollegeGarden} from '../bolshevskoe-shosse/technical-college-plan.js';
import {prepareSadovayaAdministrationGarden} from '../sadovaya/administration-plan.js';
import {prepareSadovayaPreschoolGarden} from '../sadovaya/preschool-plan.js';

import {preparePostOfficeWalk} from './post-office-plan.js';

// the survey combines adjoining garages. Set back the edges along their shared alleys
// in decimetres, so the mesh and the collision hull use exactly the same corners
const alleys = new Map([
    [
        2343,
        [
            [0, 8, 11],
            [1, 5, 4],
            [4, -1, 2],
            [6, -1, 2],
            [7, -1, 0],
            [10, 15, -1],
        ],
    ],
    [
        2344,
        [
            [1, -12, 1],
            [2, -11, -1],
        ],
    ],
    [
        2345,
        [
            [1, -4, -1],
            [2, -8, 0],
        ],
    ],
]);

export const getPavlovaGarageOutline = (id, xy) => {
    const shift = alleys.get(id);

    if (shift) {
        for (const [i, x, z] of shift) {
            xy[i * 2] += x;
            xy[i * 2 + 1] += z;
        }
    }

    return xy;
};

// local x follows the entrance elevation. House 8 faces the opposite kerb
export const pavlovaHouseRow = [
    [2334, 0],
    [2565, 0],
    [2566, Math.PI],
    [2567, Math.PI],
    [2568, Math.PI],
];

const entrances = (cityData, {estate, block, glow, path, pave, hedge}, id, turn) => {
    const building = cityData.architecture[id];
    const {f, tree, plantedBed, bench, railing} = estate(id, turn);
    const n = Number(building.number);
    const tight = n === 2;
    const walk = n === 8;
    const home = n === 6;
    const w = building.w * 0.5;
    const d = building.l * 0.5;
    const dx = building.w * 0.25;
    const rnd = random(5213 + id);
    let depth;

    if (walk) {
        depth = 3.137;
    } else {
        depth = tight ? 1.276 : 1.961;
    }

    let aisle;

    if (walk) {
        aisle = 4.387;
    } else {
        aisle = home ? 2.894 : 2.683;
    }

    if (n !== 2 && n !== 10) {
        path(f, -w + 0.036, d + aisle, w - 0.036, d + aisle, walk ? 1.991 : 1.539, 1);
    }

    if (walk) {
        pave(f, -w - 0.31, d - 0.384, w + 2.94, d + 3.517, 6);
    }

    for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) * dx;

        block(
            f,
            u,
            d + depth * 0.51,
            walk ? 2.113 : 1.941,
            depth,
            walk || n === 10 ? 2.665 : 0.421,
        );

        const lamp = walk ? 0.677 : -0.714;
        glow(f, u + lamp, d + 0.343, 2.369, i % 3 ? 0xff_de_a6 : 0xff_cf_85);

        if (tight || n === 10) {
            const size = tight ? 1.825 : 3.547;
            pave(f, u - 1.185, d - 0.39, u + 1.185, d + size);

            if (!tight) {
                path(f, u, d + 2.381, u, d + 3.326, 1.976, 1);
            }
        } else {
            let length;

            if (walk) {
                length = 7.04 + 0.935 * i;
            } else {
                length = home ? 6.68 + 0.338 * i : 4.605 + 0.748 * i;
            }

            path(f, u, d + depth + 0.363, u, d + length, walk ? 1.787 : 2.119, 1);
        }

        let a;

        if (home) {
            a = 4.797;
        } else {
            a = walk ? 6.271 : 4.021;
        }

        if (home || walk || n === 4) {
            const left = Math.max(u - 0.5 * dx, -w + 0.36),
                right = Math.min(u + dx * 0.5, w - 0.352);

            const seed = rnd();

            if (home) {
                for (const [x, z] of [
                    [left, u - 1.434],
                    [u + 1.436, right],
                ]) {
                    hedge(f, x, d + a, z, d + a + 0.048 * (z - x), 0.84 + 0.13 * seed, 11);

                    for (let j = 0; j < 4; j++) {
                        plantedBed(
                            x + ((z - x) * (j + 0.411)) / 4,
                            d + a - 0.482,
                            0.639 + rnd() * 0.437,
                            j === 3 ? 1 : 0,
                        );
                    }
                }
            } else {
                const post = walk ? 0x48_70_57 : 0x85_46_39;

                if (n === 4 && i > 0) {
                    railing(u - 6.894, d + 1.084, u - 1.94, d + 1.084, post, 0.513);
                }

                for (let j = 0; j < 9; j++) {
                    const x = u + Math.sign(j - 3.5) * (2.343 + rnd() * 5.473);
                    const wide = walk ? d + a + rnd() * 1.076 : d + 0.618 + rnd() * 0.637;
                    plantedBed(x, wide, 0.627 + rnd() * 0.668, j % 3);
                }

                if (walk || i > 0) {
                    const x = u + (i % 2 ? -1 : 1) * 6.81;
                    tree(x, d + a + (walk ? 0.465 : 0.371), 10.731 + rnd() * 6.081, i % 2 ? 6 : 3);
                }
            }

            if (home && i > 0) {
                bench(u + 4.42, d + 1.128, 0);
            }

            if (!walk) {
                for (let j = 0; j < 5; j++) {
                    plantedBed(
                        u + 4.572 + rnd() * 3.664,
                        d + 0.65 + rnd() * 0.506,
                        0.622 + rnd() * 0.519,
                        j % 3,
                    );
                }
            }
        } else {
            const z = d + (tight ? 0.972 : 1.586);
            const size = tight ? 0.703 : 1.166;

            for (const sign of [-1, 1]) {
                for (let j = 0; j < 4; j++) {
                    plantedBed(
                        u + (2.725 + 1.356 * j) * sign,
                        z - 0.594 + rnd() * 0.401,
                        size * (0.76 + rnd() * 0.439),
                        j === 3 ? 2 : 0,
                    );
                }
            }

            if (n === 10 || !(i % 2)) {
                tree(u + 4.95, z, 11.21 + rnd() * 7.93, i % 2 ? 6 : 0);
            }
        }

        // trees over the rear path, with gaps opposite the end windows
        let rear;

        if (n === 2) {
            rear = 6.49;
        } else if (n === 4) {
            rear = 5.738;
        } else if (home) {
            rear = 7.041;
        } else {
            rear = walk ? 5.124 : 6.617;
        }

        for (let k = 0; k < 4; k++) {
            const x = u + (k - 1.36) * 3.563 + 0.852 * rnd();
            const v = -d - rear - rnd() * 4.223;
            const h = 12.235 + rnd() * 8.062;
            let selectedTreeType;

            if (k === 0) {
                selectedTreeType = 6;
            } else {
                selectedTreeType = k === 1 ? 2 : 0;
            }

            tree(x, v, h, selectedTreeType);

            if (k === 1 || k === 2) {
                tree(x + 0.693, v - 2.117, h * 0.838, 3);
            }

            if (n !== 2) {
                plantedBed(x, -d - 2.918, 0.987 + 1.114 * rnd(), k % 3);
            }
        }

        if (n === 4 || home || walk) {
            for (let j = 0; j < 4; j++) {
                const x = u - 7.838 + j * 4.147;
                const v = walk ? -d - 4.535 - rnd() * 3.274 : -d - 13.715 - rnd() * 3.924;
                tree(x, v, 10.965 + rnd() * 7.27, j % 2 ? 6 : 0);
            }
        }
    }

    if (walk) {
        path(f, w - 1.331, d + aisle, w + 4.497, d + aisle, 1.716);
        path(f, w + 4.497, d + aisle, w + 4.145, d - 0.492, 1.582);
        path(f, -w - 0.1, d + aisle, -w - 5.571, d + aisle, 1.518, 1);
        pave(f, w - 0.774, -d - 0.392, w + 2.716, d + 0.08, 6);
    }
};

// the entrance of the long garage row is approached from Grabina
const workshopGrounds = (cityData, {estate, frame, block, apron, glow, pave}) => {
    const r = cityData.plan.roads[631];
    const gatePosition = r.length - 10.436;
    const at = r.at(gatePosition);
    const {f, tree, plantedBed, railing} = estate(frame(at.x, at.z, at.a + Math.PI));
    cityData.workshopGate = f;
    apron(f, -3.773, -34.16, 4.987, 6.712);
    pave(f, -3.993, -88.71, 3.682, -33.95, 6);
    block(f, -3.129, 0.707, 0.477, 0.581, 1.103, 'rail');
    block(f, 3.425, 0.707, 0.149, 0.143, 1.079, 'rail');
    block(f, 3.897, 2.966, 0.102, 0.107, 3.218, 'rail');
    railing(3.425, 0.697, 5.988, 0.694, 0x41_49_48, 2.085, 12);
    railing(-3.166, 1.011, -3.166, 4.247, 0x48_52_46, 0.571);
    glow(f, -3.129, 0.667, 1.239, 0xff_88_26);

    for (const [x, z, h, k] of [
        [5.083, 2.063, 18.271, 6],
        [4.249, -2.364, 15.151, 6],
        [4.152, -6.158, 10.474, 0],
        [5.612, -27.814, 13.037, 0],
        [4.055, -36.939, 12.754, 6],
        [5.572, -61.04, 17.114, 3],
        [4.758, -64.231, 16.254, 0],
        [4.354, -69.711, 11.169, 6],
    ]) {
        tree(x, z, h, k, true);
    }

    const rnd = random(18_724);

    for (let i = 0; i < 64; i++) {
        const z = 4.717 - i * 1.218;

        if (z < -8 && z > -26) {
            continue;
        }

        plantedBed(
            4.642 + rnd() * 0.816,
            z,
            (z > -9 ? 0.655 : 0.426) + rnd() * 0.867,
            i % 3 ? 2 : 3,
        );

        if (i < 11 || i > 43) {
            plantedBed(3.146 + rnd() * 0.807, z, 0.407 + 0.287 * rnd(), 3);
        }
    }

    for (let i = 0; i < 8; i++) {
        plantedBed(
            -3.639 - rnd() * 7.455,
            1.737 + rnd() * 0.52,
            0.692 + rnd() * 0.352,
            i % 2 ? 2 : 3,
        );
    }

    const office = estate(2347);
    const here = office.f;
    apron(here, -12.945, 11.376, 3.217, 17.373);
    block(here, -5.731, 11.82, 1.675, 0.612, 0.26);
    glow(here, -5.745, 11.679, 2.883);
    office.tree(-10.079, 13.757, 14.875, 6, true);
    office.tree(-9.618, 15.716, 12.753, 0, true);
    office.plantedBed(-9.398, 13.092, 1.019, 2);
    office.plantedBed(-9.977, 13.438, 0.863, 3);
};

export const placePavlovaWorkshopCars = (cityData, park) => {
    const frame = cityData.workshopGate;
    park(...frame.at(4.381, -13.464), frame.a + Math.PI - 0.042, false, -0.024, true, true);
    park(...frame.at(4.388, -21.874), frame.a + 0.011, false, -0.024, true);
};

export const preparePavlovaYards = (cityData, kit) => {
    prepareTechnicalCollegeGarden(cityData, kit);
    workshopGrounds(cityData, kit);
    preparePostOfficeWalk(cityData, kit);
    prepareSadovayaPreschoolGarden(kit);
    prepareSadovayaAdministrationGarden(kit);

    for (const [id, turn] of pavlovaHouseRow) {
        entrances(cityData, kit, id, turn);
    }

    const {estate, path} = kit;
    const {f, tree, plantedBed, bench} = estate(2566, Math.PI);
    const rnd = random(6881);
    const grow = (x, z, h, k = 0) => tree(x, z, h, k);

    // opposite the low hedge are the tall trees between the lay-by and the nursery wall
    for (const [x, z, h, k] of [
        [-35.877, 20.782, 16.911, 6],
        [-25.946, 24.869, 17.114, 3],
        [-25.442, 23.618, 14.299, 6],
        [-20.223, 23.761, 15.863, 0],
        [-16.241, 26.641, 14.26, 6],
        [-14.585, 23.73, 15.175, 3],
        [-13.683, 24.712, 16.482, 0],
        [-8.161, 25.031, 15.147, 6],
        [-3.034, 24.517, 17.499, 0],
        [0.994, 26.817, 19.858, 6],
        [4.193, 24.249, 13.986, 6],
        [7.771, 25.162, 18.305, 0],
        [16.797, 25.037, 16.921, 3],
        [21.332, 24.536, 14.218, 6],
        [23.224, 27.749, 12.493, 6],
        [36.394, 19.538, 12.782, 0],
        [32.756, 28.514, 17.054, 6],
        [32.051, 34.248, 20.147, 3],
        [36.499, 39.319, 18.535, 0],
        [40.881, 44.071, 13.586, 6],
        [-38.258, 4.282, 17.842, 6],
        [-38.494, -3.882, 14.737, 3],
        [-49.638, 25.143, 16.328, 0],
        [-57.224, 24.062, 17.42, 3],
        [-58.137, 26.061, 15.24, 6],
    ]) {
        grow(x, z, h, k);
    }

    path(f, -33.954, 10.24, -39.035, 9.79, 1.271, 1);
    path(f, -38.726, 9.791, -36.513, -10.152, 1.171, 2);
    path(f, 33.94, 10.21, 36.921, 8.751, 1.38);

    for (const [u, z, v, d, n] of [
        [-111, 12.818, -46, 17.732, 16],
        [-121, 22.53, -58, 30.439, 18],
        [-145, 11.435, -118, 23.34, 14],
        [-185, -11.6, -126, 1.9, 27],
        [-146, 35, -106, 66, 21],
        [-187, -51, -132, -54, 19],
        [-86, -55, 19, -22, 65],
        [-51, 38.2, 18, 33.378, 22],
        [-20, 18.134, 21, 26.712, 9],
        [38.21, -19.477, 95.858, -11, 28],
        [116, 1.6, 192, 15.922, 24],
        [55, 41, 108, 49.5, 19],
        [112, 62.814, 187, 67.26, 34],
        [115, 29, 181, 31.28, 24],
    ]) {
        for (let j = 0; j < n; j++) {
            const x = u + rnd() * (v - u);
            const y = z + rnd() * (d - z);
            const h = 10.981 + rnd() * 9.138;

            if (cityData.foot(...f.at(x, y), 1.221) || cityData.street(...f.at(x, y), 1.322)) {
                continue;
            }

            let treeType;

            if (j % 5 === 1) {
                treeType = 6;
            } else {
                treeType = j % 3 === 0 ? 2 : 0;
            }

            grow(x, y, h, treeType);

            if (j % 7 === 2) {
                grow(x - 0.467, y + 1.278, h * 0.779, 3);
            }

            if (j % 2 === 1) {
                const [tx, tz] = f.at(x + 1.114, y + 0.552);

                if (!cityData.foot(tx, tz, 0.934) && !cityData.street(tx, tz, 0.694)) {
                    const height = 1.292 + rnd() * 0.761;

                    if (!cityData.courtSurface(tx, tz, 0.996)) {
                        plantedBed(x + 1.114, y + 0.552, height, j % 3);
                    }
                }
            }
        }
    }

    bench(-73.12, 12.744, Math.PI);
    bench(-136.48, 5.935, Math.PI);
};
