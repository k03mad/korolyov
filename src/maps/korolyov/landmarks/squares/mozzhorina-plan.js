import {prepareMedianBarrier} from '../../../../city/roads/median-barrier-plan.js';
import {random} from '../../../../core/planar.js';

const origin = {x: -3438, z: -13, a: 0};

// widths here include the runoff between the two painted edges of the splitter
export const prepareMozzhorinaSquare = (
    cityData,
    {estate, entry, tiles, kerb, path, hedge, pad, glow, block},
) => {
    const {roads} = cityData.plan;
    const {f: frame, tree, plantedBed, railing} = estate(origin);

    for (const [id, side, start, end] of [
        [335, 1, 7.63, 68.932],
        [386, -1, 0, 9.82],
        [379, -1, 0, 16.531],
        [380, -1, 0, 16.17],
        [381, -1, 0, 28.359],
        [382, -1, 0, 31.72],
        [381, 1, 0, 28.359],
        [377, -1, 0, 13.139],
        [378, -1, 0, 8.296],
        [382, 1, 0, 31.722],
        [383, -1, 214.737, 225.37],
    ]) {
        entry(id, side, start, end);
    }

    for (const [id, min] of [
        [335, 84.664],
        [381, 99],
        [382, 99],
        [386, 99],
        [379, 99],
        [380, 99],
    ]) {
        roads[id].handPaint = d => d - min;
    }

    const fill = (corners, level = -0.029) => tiles(frame, corners, 'asphalt', level);

    fill([
        [-12.273, -10.984],
        [14.165, -10.929],
        [12.815, 13.457],
        [-12.037, 8.981],
    ]);

    fill(
        [
            [-36.177, -2.324],
            [-10.918, -7.314],
            [-11.532, 6.664],
            [-35.617, 3.892],
        ],
        -0.034,
    );

    fill(
        [
            [8.02, -7.247],
            [16.273, -7.338],
            [23.923, 14.968],
            [6.858, 9.442],
        ],
        -0.036,
    );

    // snip off the corner on the outside of the bend, leaving access to the shops
    fill(
        [
            [5.913, -15.334],
            [14.673, -16.914],
            [14.751, -6.27],
            [5.436, -7.02],
        ],
        -0.021,
    );

    kerb(
        frame,
        [
            [-41.873, -2.709],
            [-36.721, -2.335],
            [-33.019, -2.257],
            [-29.509, -2.741],
            [-26.677, -3.527],
            [-23.813, -4.593],
            [-20.823, -5.969],
            [-17.361, -7.699],
            [-15.386, -8.867],
            [-14.518, -9.6],
            [-13.968, -10.511],
            [-13.85, -11.201],
            [-14.028, -12.143],
            [-14.934, -15.937],
        ],
        -1.566,
    );

    glow(frame, -0.774, -32.647, 3.49, 0xff_c2_8c);

    // the shop can be entered from the square, with a path behind its parking bays
    fill(
        [
            [-6.42, -27.175],
            [12.189, -25.285],
            [10.954, -13.636],
            [-6.723, -14.207],
        ],
        -0.016,
    );

    fill(
        [
            [8.553, -32.31],
            [14.481, -31.477],
            [13.187, -25.511],
            [9.043, -25.219],
        ],
        -0.042,
    );

    tiles(
        frame,
        [
            [-8.673, -37.32],
            [10.283, -35.724],
            [9.793, -28.301],
            [-9.623, -30.492],
        ],
        2,
        0.024,
    );

    pad(frame, 1.784, -21.722, 0.105, [true, false, true, true, true], 2.614);
    path(frame, -10.061, -23.123, -10.304, -28.141, 1.74);
    path(frame, -10.304, -28.141, -8.15, -32.817, 1.74);

    kerb(
        frame,
        [
            [-9.723, -17.425],
            [-8.814, -15.991],
            [-7.211, -15.416],
            [-6.398, -15.411],
            [-5.64, -15.814],
            [-5.515, -16.874],
            [-5.43, -18.407],
        ],
        -1.273,
    );

    hedge(frame, -9.106, -23.464, -10.151, -31.22, 0.714, 11);
    cityData.squarePosts = [];
    const oneWay = [26, 2.664, 0.712];

    for (const [id, d, side, stack] of [
        [377, 22.64, 1, [[25, 4.573, 1.013], [27, 3.567, 1.034], oneWay]],
        [
            377,
            26.511,
            -1,
            [
                [28, 3.792, 0.757],
                [21, 2.949, 0.764],
                [22, 2.342, 0.749],
            ],
        ],
        [378, 17.111, -1, [[25, 3.524, 1.021], oneWay]],
        [377, 44.422, -1, [[19, 2.761, 0.769]]],
    ]) {
        const road = roads[id];
        const q = road.at(d, side * (road.half + (road.layBy?.(d, side) || 0) + 0.747));
        const [x, z] = frame.local(q.x, q.z);

        if (block(frame, x, z, 0.121, 0.121, stack[0][1] + stack[0][2] * 0.5, 'rail', q.a)) {
            cityData.squarePosts.push({q, stack, direction: 0});
        }
    }

    const rand = random(1498);

    const grove = (x, z, u, v, count, young = false) => {
        for (let i = 0; i < count; i++) {
            const a = x + (u - x) * rand(),
                b = z + (v - z) * rand();

            const h = young ? 7.659 + 6.994 * rand() : 13.186 + 7.884 * rand();
            tree(a, b, h, [6, 2, 6, 0, 0, 3, 7, 0, 2, 6, 0, 7][i % 12], false, i % 4 === 0);
        }
    };

    // white birch by Bogomolova and the row of poplars in front of the university
    for (const point of [
        [-21.531, -10.822, 16.848, 6],
        [-22.381, -11.592, 18.693, 6],
        [-23.282, -10.662, 17.625, 6],
        [-23.839, -9.231, 14.818, 6],
        [-24.307, -17.783, 17.292, 6],
        [-24.667, -29.616, 17.453, 2],
        [-28.441, -14.517, 18.385, 0],
        [-36.414, -9.41, 13.118, 6],
        [32.551, -9.34, 17.729, 6],
        [33.568, -10.361, 14.843, 6],
        [29.595, -18.686, 15.269, 6],
        [26.742, -1.233, 14.852, 6],
        [31.452, -5.377, 16.655, 0],
        [29.825, -6.293, 15.489, 6],
    ]) {
        tree(...point);
    }

    grove(-58, -9, -18, -38, 44);
    grove(-63, -28, -26, -68, 37);
    grove(-74, -7, -43, -21, 23, true);
    grove(-22, -29, -8, -68, 24, true);
    grove(26, -22, 37, -1, 17);
    grove(30, -6, 111, 8, 35);
    grove(24, -48, 32, -16, 16, true);
    grove(25, -103, 46, -45, 37);
    grove(-2, -96, 9, -65, 11, true);

    for (let i = 0; i < 16; i++) {
        const x = -59 + 4.916 * i,
            z = 42.322 + x * 0.106;

        tree(x, z + 0.892 * rand(), 17.452 + 4.695 * rand(), i % 3 === 0 ? 0 : 7);
        tree(x - 2.116, z + 3.46 * rand() + 3.258, 12.76 + 4.981 * rand(), i % 3 === 1 ? 2 : 0);
    }

    grove(-67, 31, -31, 51, 25, true);
    grove(-27, 37, 29, 75, 47);
    hedge(frame, -24.528, -8.613, -19.831, -11.293, 0.911, 11);
    hedge(frame, -19.639, -11.938, -21.815, -14.619, 0.965, 11);
    hedge(frame, -31.615, -7.187, -41.174, -6.219, 0.688, 11);
    hedge(frame, 29.514, -6.567, 31.418, -16.142, 0.759, 11);

    for (let i = 0; i < 17; i++) {
        plantedBed(-34.627 + 12.776 * rand(), -12.412 - 3.639 * rand(), 1.114 + rand() * 0.837);
        plantedBed(28.877 + rand() * 2.929, -2.571 - 19.112 * rand(), 1.31 + rand() * 0.855);
    }

    // the front gardens of the campus sit behind a tall dark metal fence
    railing(-65.311, 32.617, -21.102, 36.178, 0x35_3c_3b, 1.943, 13);
    railing(-21.102, 36.178, 26.057, 41.069, 0x35_3c_3b, 1.943, 13);
    prepareMedianBarrier(cityData, 337, 335, 11.432, roads[337].length, 1);
    prepareMedianBarrier(cityData, 383, 335, 0, 216.27, 2);
    prepareMedianBarrier(cityData, 333, 336, 31.912, 116.67);
};

const drawMozzhorinaMarkingsPoint = (path, x) => {
    for (let i = 1; i < path.length; i++) {
        const [x0, z0] = path[i - 1],
            [x1, z1] = path[i];

        if (x <= x1) {
            return z0 + ((z1 - z0) * (x - x0)) / (x1 - x0);
        }
    }

    return path.at(-1)[1];
};

// swept lines skirt the round bed. All coordinates are in metres from the globe
export const drawMozzhorinaMarkings = (roads, {stroke, follow}) => {
    const line = (points, w) =>
        stroke(
            points.map(([x, z]) => [origin.x + x, origin.z + z]),
            w,
        );

    const west = roads[335];

    const ox = 0.225,
        oz = 0.757,
        rx = 4.129,
        rz = 4.213;

    const rim = t => [ox + rx * Math.cos(t), oz + rz * Math.sin(t)];

    const upper = [
        [-28.931, -0.532],
        [-23.724, -0.077],
        [-18.023, -0.082],
        [-13.003, -0.411],
        [-8.623, -0.996],
        [-5.427, -1.682],
        rim(-2.272),
    ];

    const lower = [
        [-28.931, -0.532],
        [-23.663, 0.658],
        [-18.237, 1.486],
        [-12.117, 2.781],
        [-6.635, 3.985],
        [-3.248, 4.594],
        rim(1.911),
    ];

    line(upper);
    line(lower);

    for (const x of [
        -25.112, -22.611, -20.218, -17.741, -15.363, -12.993, -10.567, -8.193, -5.852,
    ]) {
        const a = drawMozzhorinaMarkingsPoint(upper, x),
            b = drawMozzhorinaMarkingsPoint(lower, x),
            h = (b - a) * 0.5;

        const tip = x + Math.min(2.469, h * 0.915);
        const w = Math.min(0.432, 0.358 * h);

        line(
            [
                [x, a + w * 0.097],
                [tip, a + h],
                [x, b - w * 0.097],
            ],
            w,
        );
    }

    // white ring painted on the asphalt, outside the raised black and white kerb
    const oval = [];

    for (let i = 0; i <= 36; i++) {
        oval.push(rim(-2.272 + (i * (1.911 + 2.272)) / 36));
    }

    line(oval, 0.128);
    const split = roads[381];
    const branch = roads[382];

    const dashed = (r, d, end, k, len = 1.428, space = 2.288) => {
        for (let i = d; i < end - 0.43; i += len + space) {
            stroke(follow(r, k, i, Math.min(end, i + len)), 0.136);
        }
    };

    dashed(split, 5.882, 27, 0);
    dashed(roads[386], 0.358, 9.1, 0, 1.128, 1.694);

    // the merge lane is marked for its last few metres, with a constant radius at the nose
    stroke([
        ...follow(branch, 2.053, 5.416, 16.374),
        [-3465.8, -15.728],
        [-3468.15, -15.118],
        [-3470.67, -14.723],
        [-3473.23, -14.697],
        ...follow(west, 5.25, 65.72, 87.82),
    ]);

    stroke(follow(west, -5.25, 31.467, 87.134));
    dashed(west, 21.11, 82.314, -1.75, 2.803, 5.697);
    dashed(west, 21.11, 82.314, 1.75, 2.803, 5.697);

    line([
        [-30.034, -0.653],
        [-32.61, -0.992],
        [-35.23, -1.517],
        [-37.121, -1.969],
    ]);
};
