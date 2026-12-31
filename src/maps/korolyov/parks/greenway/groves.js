import {random} from '../../../../core/planar.js';

import {getGreenwayRavineCoordinates, getGreenwayPoint} from './ravine-terrain.js';

// keep the decks, their landings and the service gates free of low branches
export const isGreenwayClearing = (x, z) => {
    // no shrubs or willow saplings on the narrow divider between the two beds
    if (x < -5556 && z < -5317) {
        const east = x + 5747;
        const south = z + 5430;
        const across = east < 0 ? 0.8 * east - 0.6 * south : 0.442 * east - 0.897 * south;

        return Math.abs(across) < 18.1;
    }

    if (x > -1711 && x < -1636 && z > 778 && z < 858) {
        const [u, d] = getGreenwayRavineCoordinates(x, z);
        return (u > 18 && u < 33 && d > 1603 && d < 1635) || (u < 21.5 && d > 1617 && d < 1651);
    }

    // open meadow below the paired valve houses on the south side of the railway
    if (x > -2480 && x < -2411 && z > -1251 && z < -1203) {
        const [u, d] = getGreenwayRavineCoordinates(x, z);

        if (u > -25.7 && u < 13.4 && d > -589 && d < -554) {
            return true;
        }
    }

    if (x < -2758 || x > -2490 || z < -1987 || z > -1552) {
        return false;
    }

    const [u, d] = getGreenwayRavineCoordinates(x, z);

    if (Math.abs(d + 1315) < 14) {
        return u > -6 && u < 9;
    }

    if (u < -46 || u > 64 || d < -998 || d > -967) {
        return false;
    }

    if (u < 4) {
        return Math.abs(d + 975.1) < 5.617;
    }

    if (u < 14) {
        return d > -989.3 && d < -970.7;
    }

    return Math.abs(d + 984 + 0.049 * (u - 14) + 0.124 * Math.max(0, u - 35)) < 5.234;
};

// leave the service strip between the two forest edges and the railway cutting clear
const plantOuterBanks = createPlanter => {
    const rnd = random(271_586);

    // keep the tree species and heights on each reach independent of buildings upstream
    const grow = (points, margin, depth, spacing, seed) => {
        const plant = createPlanter(random(seed));

        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1];
            const [a, b] = points[i];
            const length = Math.hypot(a - x, b - z);
            const c = (a - x) / length;
            const s = (b - z) / length;

            for (const side of [-1, 1]) {
                for (let d = 0; d < length; d += spacing) {
                    const phase = side * 17 + 0.53 * x + 0.091 * z + 0.053 * d;
                    const inner = margin + 1.57 * Math.cos(phase) + 1.08 * Math.sin(1.84 * phase);

                    const width =
                        depth * (1.07 + 0.292 * Math.sin(phase) + 0.228 * Math.sin(0.414 * phase));

                    for (let r = inner; r < inner + width; r += spacing) {
                        if (r > margin + depth * 0.753 && rnd() < 0.3) {
                            continue;
                        }

                        const u = d + spacing * rnd();
                        const v = (r + spacing * rnd()) * side;
                        const east = x + u * c - v * s;
                        const south = z + u * s + v * c;

                        if (south > -5651) {
                            plant(east, south, true);
                        }
                    }
                }
            }
        }
    };

    grow(
        [
            [-3455, -3206],
            [-3518, -3285],
            [-3685, -3483],
            [-3741, -3553],
            [-3790, -3610],
            [-4004, -3867],
            [-4051, -3917],
        ],
        18.2,
        38,
        5.47,
        3_905_961_588,
    );

    grow(
        [
            [-4179, -4083],
            [-4289, -4210],
            [-4429, -4405],
            [-4608, -4605],
            [-4824, -4881],
            [-4897, -4930],
            [-5053, -5049],
        ],
        16.9,
        37,
        5.38,
        2_489_385_150,
    );

    grow(
        [
            [-5117, -5083],
            [-5231, -5148],
            [-5337, -5199],
        ],
        25.1,
        43,
        5.92,
        205_911_028,
    );

    grow(
        [
            [-5418, -5274],
            [-5576, -5348],
        ],
        27.6,
        42,
        5.44,
        1_393_940_514,
    );

    grow(
        [
            [-5576, -5348],
            [-5747, -5430],
            [-5761, -5442],
            [-5919, -5651],
        ],
        23.3,
        61,
        4.84,
        3_837_108_312,
    );

    grow(
        [
            [-1495, 1297],
            [-1359, 1342],
            [-1212, 1386],
            [-1105, 1420],
        ],
        11.9,
        33,
        5.34,
        1_926_591_930,
    );

    grow(
        [
            [-1027, 1432],
            [-901, 1476],
            [-620, 1555],
        ],
        14.1,
        36,
        5.49,
        704_723_578,
    );
};

const plantWoodland = (tree, plant) => {
    // edges of the rides left open for the two lines of buried conduits
    const rnd = random(731_805);

    for (const [from, to, west, east, spacing] of [
        [-2493, -2113, -42, -18, 5.9],
        [-2121, -1367, -39, -15.8, 5.1],
        [-2478, -2005, 23, 45, 5.92],
        [-2013, -1401, 21, 43, 5.31],
        [-1396, -1324, 17, 47, 4.12],
        [-1361, -1323, -38, -7, 4.14],
        [-1359, -1323, 10, 18, 3.9],
        [-1309, -1248, -29, -7, 4.47],
        [-1309, -1271, 9.2, 29, 4.52],
        [-549, -491, -43, -21, 6.12],
        [-493, -462, -42, -26, 5.93],
        [-462, -392, -48, -36, 6.41],
        [-393, -362, -51, -33, 6.61],
        [-368, -273, -57, -32.6, 6.12],
        [-277, -190, -58, -39.4, 6.22],
        [-188, -144, -60, -34, 5.28],
        [-145, -62, -57, -27, 5.34],
        [-64, -34, -51, -29.4, 6.24],
        [-524, -458, 26.4, 38.7, 5.71],
        [-456, -403, 24.5, 36.4, 6.26],
        [-402, -361, 29.3, 36.9, 5.88],
        [-360, -292, 20.78, 36.6, 5.77],
        [-294, -154, 19.5, 35.6, 5.53],
        [-153, -95, 23.48, 35.9, 5.74],
        [-94, -51, 28.5, 36.1, 5.11],
        [744, 799, -31, -15, 6.56],
        [748, 794, 12, 31, 7.07],
        [873, 1045, -35, -7, 5.31],
        [881, 1054, 5, 23, 4.87],
        [1037, 1609, -38, -20.1, 5.06],
        [1041, 1609, -6.94, 19.4, 5.14],
        [904, 1609, 35, 54, 6.43],
        [1521, 1609, 18.8, 46, 4.41],
        [1626, 2017, -38, -20.7, 5.47],
        [1627, 1954, 5.4, 20.7, 4.92],
        [1627, 1742, 19.6, 49, 4.39],
        [1743, 2034, 31.7, 51, 6.39],
        [1944, 2058, -19.2, 19.4, 5.02],
        [2053, 2085, -23.1, 50.8, 5.21],
    ]) {
        for (let d = from; d < to; d += spacing) {
            for (let u = west; u < east; u += spacing) {
                const [x, z] = getGreenwayPoint(u + spacing * rnd(), d + spacing * rnd());
                plant(x, z, true);
            }
        }
    }

    // shrubs come up to the narrow cycle entrances at both forest roads
    for (const [u, d, w, l, n] of [
        [-6.4, -1331, 4, 19, 10],
        [10, -1332, 5, 21, 13],
        [-5.5, -1294, 4, 26, 13],
        [9, -1296, 6, 21, 12],
        [19, 1598, 5, 23, 11],
        [32.6, 1599, 6.6, 22, 10],
        [19.1, 1641, 4, 22, 11],
        [31.9, 1643, 4, 27, 12],
    ]) {
        for (let i = 0; i < n; i++) {
            const p = getGreenwayPoint(u + (rnd() - 0.5) * w, d + (rnd() - 0.5) * l);
            tree(...p, 2.1 + rnd() * 3.32, 8, true);
        }
    }
};

// groups of birches and maples on the banks, interspersed with open views along the pipes
export const plantGreenwayGroves = (cityData, tree) => {
    const {lines, timber} = cityData.greenway;
    const rnd = random(83_507);

    const createPlanter = source => (x, z, dense) => {
        const patch = cityData.at(x, z);

        if (!patch || (patch >= 5 && patch <= 11) || cityData.houseAt(x, z, 2.658)) {
            return;
        }

        const k = source();
        let kind;

        if (dense && k > 0.836) {
            kind = 1;
        } else if (k > 0.545) {
            kind = 6;
        } else if (k > 0.36) {
            kind = 2;
        } else {
            kind = k > 0.18 ? 0 : 3;
        }

        tree(x, z, 9.336 + source() * 10.676, kind, true);
    };

    const plant = createPlanter(rnd);

    for (const [id, start, end, side, spacing, dense] of [
        [1355, 274, 566, -1, 8.873, false],
        [861, 6, 638, 1, 6.11, true],
        [861, 7, 633, -1, 6.553, false],
        [872, 13, 258, 1, 7.21, true],
        [872, 18, 953, -1, 6.381, true],
        [872, 646, 941, 1, 7.99, true],
        [872, 1003, 1165, 1, 7.523, true],
    ]) {
        const r = lines.get(id);

        for (let d = start; d < end; d += spacing * (0.649 + 0.671 * rnd())) {
            const p = r.at(d, side * (3.92 + rnd() * 1.97));
            plant(p.x, p.z, dense);

            if (!dense || rnd() < 0.17) {
                continue;
            }

            const q = r.at(d + 3.121, side * (8.07 + rnd() * 6.651));
            plant(q.x, q.z, true);
        }
    }

    // the small clearing opens at the outside of the bend by Bolshevskoye Highway
    for (const [start, end, side, margin, spacing] of [
        [1, 41, -1, 4.92, 4.289],
        [2, 29, 1, 5.08, 4.223],
        [1, 24, 1, 10.64, 4.577],
        [3, 20, 1, 18.75, 4.543],
        [1, 48, -1, 8.53, 4.594],
    ]) {
        for (let d = start; d < end; d += spacing) {
            const p = timber.at(d, side * (margin + 3.11 * rnd()));
            plant(p.x, p.z, false);
        }
    }

    for (const [x, z, width, depth, n] of [
        [-2465, -1416, 44, 148, 62],
        [-2537, -1597, 43, 76, 45],
        [-2569, -1648, 79, 59, 53],
        [-2591, -1620, 96, 55, 43],
        [-2626, -1613, 47, 38, 21],
        [-2578, -1612, 65, 56, 38],
        [-2556, -1676, 36, 81, 48],
        [-2613, -1821, 46, 87, 51],
        [-2644, -1918, 45, 63, 38],
        [-2665, -1938, 36, 31, 20],
        [-2651, -1977, 54, 31, 24],
        [-2588, -1969, 59, 49, 32],
        [-2625, -1936, 28, 47, 17],
        [-2554, -2019, 46, 58, 27],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + (rnd() - 0.5) * width,
                v = z + (rnd() - 0.5) * depth;

            if (u > -2648 && u < -2602 && v < -1944 && v > -1983) {
                continue;
            }

            plant(u, v, false);
        }
    }

    plantWoodland(tree, createPlanter(random(141_116)));
    plantOuterBanks(createPlanter);
};
