import {spline} from '../../../../../city/roads/network.js';
import {random} from '../../../../../core/planar.js';

const {PI} = Math;

const south = [
    [79.44, -72.2],
    [81.38, -20.89],
    [81.52, -18],
    [82.714, -8.332],
    [82.335, -5.71],
    [80.799, -3.266],
    [78.132, -0.61],
    [70.004, 7.218],
    [66.444, 11.601],
    [62.372, 19.818],
    [58.031, 32.539],
    [57.29, 38.41],
    [57.215, 43.249],
    [57.258, 47.661],
    [56.833, 50.25],
    [55.786, 51.908],
    [53.903, 53.102],
];

// transferred from the intersections beside the number 24 block, in metres
const origin = [-62.93772, 223.50186];
const a = -1.49004743;

const axis = ([x, z]) => [
    origin[0] + x * Math.cos(a) - z * Math.sin(a),
    origin[1] + z * Math.cos(a) + x * Math.sin(a),
];

export const addTableTennisGardenPath = sides => {
    const route = spline(
        south.map(point => axis(point)),
        1.732,
    );

    sides[1936] = [1, route.rows.flatMap(p => [p.x * 10, p.z * 10]), 1.056];
};

const west = [
    [57.231, 41.373],
    [54.939, 41.614],
    [51.41, 41.503],
    [46.456, 40.377],
    [42.079, 37.783],
    [38.886, 34.678],
    [36.228, 30.612],
    [32.489, 22.199],
    [29.532, 17.713],
];

const centre = [
    [67.689, 9.914],
    [64.965, 10.687],
    [60.729, 10.467],
    [57.213, 9.257],
    [50.18, 3.546],
];

const north = [
    [118.071, -15.678],
    [124.409, -10.179],
    [130.302, -1.262],
    [132.31, 6.555],
    [132.019, 15.389],
    [127.173, 26.929],
    [124.533, 32.714],
];

export const gardenTennisTables = [
    [79.314, -10.535, -2.269],
    [151.64, 20.312, 0.73],
];

export const tennisGardenCanopies = [
    [64.263, 0.818, 2.973],
    [139.599, 5.693, 0.717],
];

export const tennisGardenSeats = [
    [55.436, 45.683, -1.581, -1],
    [75.11, 4.633, 0.799, -1],
    [42.228, 35.628, 1.077, -1],
    [63.518, 8.815, -0.019, 1],
    [130.386, 12.747, -1.617, 1],
    [147.897, 25.987, 0.751, 1],
    [139.537, -2.156, -0.657, -1],
];

export const tennisGardenLights = [
    [55.57, 48.207],
    [74.777, 5.885],
    [78.357, -2.909],
    [65.485, 9.144],
    [63.213, 21.926],
    [59.542, 35.952],
    [38.873, 31.351],
    [31.12, 24.781],
    [48.479, 42.577],
    [120.115, -11.159],
    [133.946, 8.107],
    [136.341, 33.898],
    [143.967, 44.871],
    [151.776, 29.011],
    [168.296, 34.872],
    [145.88, 14.881],
    [138.681, -3.059],
];

const getTreeType = i => {
    if (i % 3 === 0) {
        return 2;
    }

    return i % 3 === 1 ? 6 : 0;
};

export const prepareTableTennisGarden = (cityData, {estate, frame, block, glow, tiles, path}) => {
    const {f, tree, plantedBed} = estate(5101);
    cityData.tennisFrame = f;

    const spot = (x, z, spotAngle) => frame(...f.at(x, z), f.a + spotAngle);

    const ribbon = [];
    cityData.smoothPaths = ribbon;

    const trace = (points, r, level, street = false, pattern = false) => {
        const road = spline(
            points.map(point => axis(point)),
            1.622,
        );

        const {rows} = road;

        if (!street) {
            const entry = p => [
                (p.x - f.x) * f.c + (p.z - f.z) * f.s,
                (p.z - f.z) * f.c - (p.x - f.x) * f.s,
            ];

            for (let j = 1; j < rows.length; j++) {
                path(f, ...entry(rows[j - 1]), ...entry(rows[j]), r * 2, 3);
            }
        }

        ribbon.push({rows, r, level, pattern});
    };

    trace(south, 1.056, -0.045, true);
    cityData.yardPaths.add(1936);
    trace(west, 1.028, -0.037, false, true);
    trace(centre, 1.004, -0.042);
    trace(north, 1.047, -0.033);

    const terrace = (g, w, d, level = -0.025) => {
        tiles(
            g,
            [
                [-w, -d],
                [w, -d],
                [w, d],
                [-w, d],
            ],
            2,
            level,
        );
    };

    for (const [x, z, gardenTennisTablesAngle] of gardenTennisTables) {
        const g = spot(x, z, gardenTennisTablesAngle);
        block(g, 0, 0, 1.524, 2.761, 0.814, 'wall');
        terrace(g, 2.788, 3.737);
    }

    for (const [x, z, innerAngle] of tennisGardenCanopies) {
        const g = spot(x, z, innerAngle);
        block(g, 0, 0, 3.911, 0.633, 2.657, 'rail');
        terrace(g, 2.399, 2.774, -0.027);
    }

    for (const [x, z, tennisGardenSeatsAngle, s] of tennisGardenSeats) {
        const g = spot(x, z, tennisGardenSeatsAngle);
        block(g, 0, 0, 2.166, 0.642, 0.936, 'rail');
        block(g, s * 1.718, 0.042, 0.474, 0.424, 0.913, 'rail');
        terrace(g, 2.21, 0.862, -0.031);
    }

    block(f, 157.129, 23.061, 0.476, 0.447, 0.922, 'rail');

    for (const [x, z] of tennisGardenLights) {
        block(f, x, z, 0.119, 0.119, 3.389, 'rail');
        glow(f, x, z, 3.331, 0xff_e6_cf);
    }

    // mature trees survive between the long bends of the old path
    for (const [x, z, h, k] of [
        [52.925, 46.733, 10.817, 4],
        [53.726, 48.713, 6.974, 4],
        [60.347, 44.139, 14.61, 6],
        [59.889, 45.556, 9.717, 2],
        [60.393, 48.337, 7.922, 0],
        [68.913, -1.336, 13.178, 6],
        [69.826, 0.238, 12.181, 3],
        [66.221, -4.053, 15.712, 0],
        [72.712, -5.014, 11.213, 6],
        [82.89, -1.688, 10.114, 4],
        [79.327, 6.971, 11.281, 6],
        [51.841, 26.348, 14.672, 6],
        [52.576, 31.793, 16.186, 0],
        [59.813, 17.919, 10.672, 3],
        [123.176, 26.568, 14.014, 4],
        [136.987, 5.776, 13.111, 6],
        [159.642, 29.451, 13.086, 3],
    ]) {
        tree(x, z, h, k);
    }

    const rnd = random(924_951);

    for (const [x, z, w, d] of [
        [32, -14, 44, 55],
        [119, -16, 48, 53],
    ]) {
        const open = (u, v, r) => {
            const [openX, openZ] = f.at(u, v);

            return (
                !cityData.courtSurface(openX, openZ, r) &&
                !cityData.foot(openX, openZ, r) &&
                !cityData.street(openX, openZ, r) &&
                !cityData.houseAt(openX, openZ, r)
            );
        };

        for (let i = 0; i < 42; i++) {
            const u = x + rnd() * w,
                v = z + rnd() * d;

            if (open(u, v, 0.971)) {
                tree(u, v, 4.661 + rnd() * 8.17, getTreeType(i));
            }
        }

        for (let i = 0; i < 57; i++) {
            const u = x + rnd() * w;
            const v = z + rnd() * d;
            const angle = rnd() * 2 * PI;
            const h = 0.383 + rnd() * 0.643;
            let k;

            if (i % 6 === 0) {
                k = 1;
            } else {
                k = i % 3 ? 2 : 0;
            }

            for (let j = -3; j <= 3; j++) {
                const cx = u + 0.58 * j * Math.cos(angle) + rnd() * 0.456,
                    cz = v + 0.58 * j * Math.sin(angle) + rnd() * 0.47;

                if (open(cx, cz, 0.688)) {
                    plantedBed(cx, cz, h * (0.681 + rnd() * 0.525), k);
                }
            }
        }
    }

    for (let i = 0; i < 11; i++) {
        plantedBed(58.631 + i * 0.338, 48.571 - 0.208 * i, 1.118 + 0.127 * rnd(), 2);
    }
};
