import {createPromenadeLayout, getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const kosmonavtovRoundaboutBuildings = [
    [5993, [7, 2, 10.134]],
    [125, [3, 14, 44.708]],
    [5980, [3, 14, 44.733]],
    [5991, [3, 14, 44.708]],
    [5979, [3, 14, 44.708]],
    [6004, [5, 1, 3.945]],
];

export const kosmonavtov1ArcadePosition = [26.513, 1.338, -Math.PI * 0.5 + 0.04];
export const kosmonavtovRoundaboutBarrier = [-16.236, -2.83, -1.549];

const practice = (data, {estate, block, glow, frame, tiles, path, kerb}) => {
    const {f, tree, railing, plantedBed} = estate(5993);
    const walk = createPromenadeLayout(data, 273_125);
    const patch = (q, k = 'asphalt') => tiles(f, q, k, k === 'asphalt' ? -0.019 : -0.012);

    patch(
        [
            [-18.928, 7.218],
            [-9.131, 13.835],
            [1.624, 12.328],
            [-0.016, -0.026],
        ],
        1,
    );

    patch([
        [-19.487, 7.859],
        [-0.729, 3.519],
        [-0.319, -21.65],
        [-22.968, -20.879],
    ]);

    patch([
        [0.485, -21.88],
        [-0.978, -2.694],
        [20.234, -3.984],
        [22.961, -23.639],
    ]);

    patch(
        [
            [-16.772, 6.568],
            [0.635, 9.914],
            [0.871, -3.872],
            [-16.788, -6.018],
        ],
        1,
    );

    patch(
        [
            [-13.499, 9.093],
            [0.581, 19.914],
            [14.68, 15.731],
            [10.749, 4.271],
        ],
        1,
    );

    patch([
        [0.073, 18.343],
        [11.815, 25.89],
        [16.175, 16.982],
        [7.661, 10.128],
    ]);

    patch(
        [
            [0.063, 18.629],
            [9.389, 9.291],
            [12.697, 15.312],
            [10.053, 24.126],
        ],
        1,
    );

    patch([
        [10.726, 20.837],
        [20.235, 15.129],
        [23.009, -1.278],
        [10.57, -6.461],
    ]);

    patch(
        [
            [10.886, -11.774],
            [7.069, -0.331],
            [10.261, 17.392],
            [12.332, 7.605],
        ],
        1,
    );

    path(f, 15.566, 16.28, 24.722, 14.191, 5.579, 2);
    path(f, -18.968, -18.165, -20.81, 1.941, 5.104, 2);
    path(f, 11.318, -15.964, 20.813, -16.253, 4.533, 2);
    path(f, 14.315, -8.156, 13.918, 8.314, 1.763, 2);
    path(f, -3.432, 11.793, -5.921, 15.431, 2.911, 1);
    path(f, -18.163, 3.778, -18.181, 8.205, 1.987, 1);

    for (const [x, z, u, v] of [
        [-21.842, 6.394, -21.422, -2.648],
        [-12.041, -3.446, -10.141, -9.897],
        [-10.141, -9.897, 2.658, -14.296],
        [13.471, 11.862, 15.313, 7.732],
        [15.313, 7.732, 15.994, -2.387],
        [15.994, -2.387, 14.791, -7.453],
        [-16.584, 8.732, -10.461, 11.804],
        [-3.419, 14.623, 1.681, 18.123],
        [2.011, 18.326, 8.616, 22.991],
        [13.351, 27.139, 18.276, 30.028],
    ]) {
        railing(x, z, u, v, 0x27_5a_42, 0.686, 9);
    }

    kerb(
        f,
        [
            [-20.847, -3.342],
            [-19.173, -10.809],
            [-18.826, -18.732],
            [-17.595, -20.44],
        ],
        -0.143,
    );

    kerb(
        f,
        [
            [19.859, 23.381],
            [12.792, 25.264],
            [9.018, 24.214],
            [1.278, 19.847],
        ],
        0.158,
    );

    block(f, 6.232, 9.275, 5.741, 4.952, 9.223, 'wall', -0.159);
    block(f, 5.963, -8.351, 8.137, 2.797, 8.912, 'wall', Math.PI + 0.318);
    const core = frame(...f.at(6.815, -10.029), f.a + Math.PI + 0.318);
    block(core, -1.871, 1.489, 8.138, 2.03, 4.009, 'rail');
    const [x, z, a] = kosmonavtovRoundaboutBarrier;
    block(f, x, z, 5.742, 0.117, 1.012, 'rail', a);
    glow(f, -3.912, 11.537, 3.069, 0xff_e6_c1);
    glow(f, -10.859, 6.778, 3.657, 0xf6_73_56);
    glow(f, 8.277, -10.011, 4.218, 0xff_cf_8a);
    walk(f, -18.361, -6.719, -16.957, -18.311, 2);
    walk(f, 14.272, -7.849, 13.941, 7.632, 1);
    tree(-25.377, 3.544, 9.11, 4, true);
    tree(18.351, 24.691, 6.381, 0, true);

    for (const [practiceX, practiceZ] of [
        [-19.237, 6.11],
        [-20.351, 5.266],
        [12.121, 2.061],
        [12.041, 2.757],
        [12.537, 3.627],
        [18.225, 20.313],
        [17.713, 21.358],
        [16.85, 22.442],
        [-24.118, 2.59],
        [-22.885, 2.288],
    ]) {
        plantedBed(practiceX, practiceZ, 0.964, practiceX > 15 ? 0 : 1);
    }
};

const apartmentYards = (cityData, kit) => {
    const {estate, block, glow, pad, frame, tiles, path} = kit;
    const homes = cityData.architecture;
    const wall = (id, i) => getCourtyardEdgeFrame(frame, homes[id], i);

    const patch = (g, x, z, u, v, k = false) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            k === 'asphalt' ? -0.018 : -0.014,
        );

    const walk = createPromenadeLayout(cityData, 75_226);

    const cars = (f, x, z, a, used) =>
        pad(
            f,
            x,
            z,
            a,
            Array.from(used, v => v === '1'),
            2.784,
        );

    const vestibule = (g, x, end = 8.722) => {
        patch(g, x - 3.254, -0.149, x + 3.254, 4.257);
        path(g, x, 3.239, x, end, 2.724, 1);
        block(g, x, 1.306, 4.405, 2.703, 1.074);
        glow(g, x, 1.691, 2.873);
        const b = estate(g);
        b.bench(x + Math.sign(x) * 4.128, 2.773, 0.027);
        b.plantedBed(x + Math.sign(x) * 4.619, 1.461, 1.02, 1);
    };

    // north side. The covered stair is in the projecting restaurant wing
    const {f} = estate(125);
    const [x, z, a] = kosmonavtov1ArcadePosition;
    const g = frame(...f.at(x, z), f.a + a);
    const arcade = estate(g);
    patch(g, -16.383, -0.017, 0.781, 5.206, 2);

    tiles(
        g,
        [
            [0.736, -1.647],
            [13.884, -5.686],
            [13.286, 0.257],
            [0.132, 5.767],
        ],
        2,
        -0.019,
    );

    patch(g, -17.937, -12.558, -13.379, 2.634, 2);
    block(g, -6.815, 2.202, 13.754, 3.501, 0.801);
    block(g, 4.192, -1.432, 10.362, 2.916, 3.613, 'wall', -0.11);
    block(g, 11.242, -3.841, 6.685, 2.348, 3.585, 'wall', -0.702);
    glow(g, -2.131, 2.534, 3.658);
    glow(g, -8.637, 2.694, 3.955);
    glow(g, 4.902, -1.274, 3.07);
    path(g, -16.231, -11.826, -16.184, 4.341, 2.612, 1);
    path(g, -16.184, 4.341, -2.147, 4.574, 1.77, 1);
    arcade.railing(-17.128, -11.784, -17.256, -2.661, 0x57_59_58, 0.726, 9);
    arcade.tree(-14.631, -10.484, 9.164, 0, true);
    cars(g, -9.873, 12.973, Math.PI - 0.051, '10111');
    walk(g, -16.174, -11.551, -16.198, 3.431, 1);
    walk(g, -15.521, 4.571, -2.236, 4.591, 2);
    const clinic = wall(125, 6);
    patch(clinic, -22.027, -0.123, 21.926, 3.067, 2);
    block(clinic, 6.148, 0.503, 8.392, 1.008, 3.919);
    block(clinic, 9.029, 1.468, 2.549, 1.012, 0.292);
    block(clinic, 12.148, 1.432, 3.117, 2.04, 1.394, 'rail');
    glow(clinic, 9.024, 2.154, 3.096);
    glow(clinic, 14.654, 1.634, 2.887);
    const west = estate(clinic);

    for (const [apartmentYardsX, apartmentYardsZ] of [
        [-2.971, 1.317],
        [0.224, 1.519],
        [16.975, 1.327],
        [17.893, 1.473],
        [18.88, 1.446],
        [20.363, 1.541],
    ]) {
        west.plantedBed(
            apartmentYardsX,
            apartmentYardsZ,
            apartmentYardsX > 16 ? 1.008 : 0.809,
            apartmentYardsX > 16 ? 0 : 2,
        );
    }

    west.railing(16.438, 2.258, 21.594, 2.258, 0x5b_62_5e, 0.612, 9);
    const one = wall(125, 4);
    vestibule(one, -10.318, 10.993);
    path(one, -19.604, 4.059, 9.417, 4.059, 1.834, 1);
    walk(one, -19.482, 4.018, 8.628, 4.018, 1);
    const b1 = estate(one);

    for (const [u, v, h] of [
        [-18.954, 7.823, 10.875],
        [-14.116, 6.977, 8.615],
        [-6.96, 9.229, 9.828],
        [1.458, 6.631, 12.815],
    ]) {
        b1.tree(u, v, h, h > 11 ? 6 : 0, true);
        b1.plantedBed(u + 0.117, v + 0.893, 1.139);
    }

    cars(one, -1.161, 7.398, 0.024, '101');
    const salon = wall(5980, 5);
    patch(salon, -17.621, -0.175, 14.331, 4.417, 1);
    block(salon, -8.445, 1.252, 3.713, 2.745, 1.21);
    glow(salon, -8.444, 2.066, 3.388);
    glow(salon, 2.143, 1.781, 3.171);
    glow(salon, 11.346, 0.862, 3.224);
    const shops = estate(salon);
    shops.railing(-4.992, 1.082, -2.276, 1.082, 0x85_90_9e, 0.755, 9);

    for (const t of [5.132, 6.244, 7.446, 8.847, 9.96]) {
        shops.plantedBed(t, 1.374, 0.927, t > 8 ? 1 : 0);
    }

    shops.railing(4.427, 2.112, 9.845, 2.112, 0x46_3d_3a, 0.61, 9);
    shops.tree(8.312, 1.722, 10.246, 0, true);
    walk(salon, -17.338, 3.251, 13.511, 3.251, 2);
    const rear = wall(5980, 11);
    vestibule(rear, 4.442, 9.581);
    path(rear, -16.185, 3.94, 15.542, 3.94, 1.876, 1);
    walk(rear, -12.306, 3.826, 14.738, 3.826, 1);
    cars(rear, -6.119, 6.875, -0.047, '11010');

    const flag = wall(5991, 3);
    const front = estate(flag);
    block(flag, -20.264, 0.471, 6.688, 1.03, 4.004);
    path(flag, -18.055, 1.619, -18.055, 7.034, 1.863, 1);
    path(flag, -23.179, 4.532, 23.787, 4.532, 1.857, 1);
    walk(flag, -22.173, 4.532, 22.584, 4.532, 2);
    glow(flag, -18.094, 1.683, 2.698);

    for (const [apartmentYardsX, h] of [
        [-12.921, 8.937],
        [-9.04, 12.685],
        [-4.689, 9.645],
        [1.341, 12.917],
        [5.396, 9.48],
        [9.264, 12.798],
        [14.557, 11.714],
        [19.777, 13.616],
        [24.722, 9.654],
    ]) {
        front.tree(apartmentYardsX, 2.735, h, apartmentYardsX > 9 ? 7 : 0, true);
    }

    for (let i = 0; i < 38; i++) {
        const u = -16.207 + i * 1.065;
        front.plantedBed(u, 1.945, 0.84 + 0.326 * Math.sin(i * 0.461), i % 3 ? 0 : 2);
    }

    for (const [id, d] of [
        [5991, 11.281],
        [5979, 12.626],
    ]) {
        const toward = wall(id, 1);
        const b = estate(toward);

        for (const s of [-1, 1]) {
            vestibule(toward, s * d, id === 5991 ? 9.787 : 7.45);

            for (let j = 0; j < 7; j++) {
                const apartmentYardsX = s * (2.638 + j * 3.071);

                if (
                    Math.abs(apartmentYardsX - s * d) < 4.313 ||
                    (id === 5991 && Math.abs(apartmentYardsX) < 8.019)
                ) {
                    continue;
                }

                b.plantedBed(apartmentYardsX, 1.976, 1.141, j % 3 ? 0 : 2);

                if (j % 2 === 0) {
                    b.tree(apartmentYardsX, 1.746, 9.927 + j * 0.487, 0, true);
                }
            }
        }

        const l = id === 5991 ? 23.061 : 25.847;

        if (id === 5991) {
            cars(toward, -0.108, 5.183, 0.037, '01111');

            for (const s of [-1, 1]) {
                const u = s * 8.373;
                path(toward, s * l, 4.432, u, 4.432, 1.811, 1);
                path(toward, u, 4.432, u, 1.219, 1.711, 1);
            }

            path(toward, -8.373, 1.219, 8.373, 1.219, 1.586, 1);
            walk(toward, -8.335, 1.186, 8.335, 1.186, 1);
        } else {
            path(toward, -l, 4.432, l, 4.432, 1.991, 1);
            walk(toward, -l, 4.478, l, 4.478, 2);
        }
    }

    const five = wall(5979, 3);
    const side = estate(five);

    for (let i = 0; i < 12; i++) {
        const apartmentYardsX = -24.356 + i * 4.284;

        side.tree(
            apartmentYardsX,
            2.195 + Math.sin(i) * 0.613,
            10.486 + Math.cos(i * 0.815) * 2.68,
            i % 3 === 0 ? 7 : 0,
            true,
        );

        side.plantedBed(apartmentYardsX - 0.736, 1.27, 1.436);
    }

    path(five, -27.171, 4.981, 26.104, 4.981, 1.817, 1);
    walk(five, -23.175, 4.983, 23.324, 4.983, 2);
    cars(five, -9.741, 8.89, 0.012, '101110011');
    cars(five, 17.963, 8.754, 0.013, '10011');
};

export const prepareKosmonavtovRoundaboutGrounds = (data, kit) => {
    practice(data, kit);
    apartmentYards(data, kit);
};

export const prepareKosmonavtovRoundaboutParking = (cityData, park) => {
    const lane = cityData.plan.roads[2331];

    for (const [d, dir] of [
        [148.813, 0],
        [155.126, 1],
        [166.437, 0],
        [188.537, 1],
        [198.121, 0],
        [204.824, 0],
    ]) {
        const {x, z, a} = lane.at(d, -4.119);
        park(x, z, a + dir * Math.PI + Math.cos(d) * 0.037, false, -0.023, true);
    }
};
