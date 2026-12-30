import {createPromenadeLayout, addFenceColliders} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const pionerSiteFence = [
    [-34.846, -23.651],
    [-34.846, 24.777],
    [-32.327, 26.094],
    [32.972, 26.149],
    [34.677, 24.271],
    [34.788, -4.785],
    [20.621, -5.924],
];

export const ATRIUM_FRONT_ANGLE = -PI * 0.75;

export const atriumShopStalls = [
    [-42.216, 34.069, -9.984, 42.343, 4.489],
    [-1.218, 34.711, 20.689, 42.698, 4.371],
    [29.123, 4.242, 36.825, 42.733, 4.37],
    [-50.277, 12.604, -46.618, 30.571, 3.713],
];

export const pionerBlockBuildings = [
    [98, [3, 16, 48.848]],
    [5118, [3, 9, 28.134]],
    [5159, [3, 5, 15.419]],
    [5111, [3, 12, 37.022]],
    [4964, [3, 12, 37.022]],
    [4962, [3, 13, 40.076]],
    [5113, [5, 2, 10.504]],
    [5122, [4, 1, 3.637]],
    [5123, [4, 1, 5.759]],
    [5160, [5, 1, 3.277]],
    [100, [5, 3, 13.835]],
    [101, [4, 1, 5.073]],
    [5117, [7, 2, 7.912]],
    [5144, [5, 2, 10.692]],
    [5126, [5, 1, 4.789]],
    [5148, [5, 1, 4.721]],
    [96, [5, 1, 4.622]],
    [97, [5, 1, 4.942]],
];

export const addPionerAccessRoads = (links, sides) => {
    // the asphalt between two walls at the old department store is barely five metres wide
    const link = links[1882];
    link[2] = 45;

    link[5].splice(
        2,
        2,
        -5910,
        965,
        -5912,
        1064,
        -5914,
        1144,
        -5917,
        1204,
        -5920,
        1244,
        -5926,
        1314,
        -5938,
        1393,
    );

    link[6][1] = link[5].length / 2 - 1;
    // a shallow bend runs between a four-storey corner and the fence on Stadionnaya
    const lane = links[1833];
    lane[2] = 44;
    lane[5].splice(10, 10, -4363, 3257, -4276, 3258, -4225, 3271, -4184, 3337, -4182, 3388);
    lane[5].splice(2, 0, -5260, 3235, -5044, 3232, -4943, 3237);

    for (let i = 1; i < lane[6].length; i++) {
        lane[6][i] += 3;
    }

    links[1888][5].splice(0, 2, -4966, 1306);
    sides[1917][1].splice(2, 2, -5910, 965);
    sides[1979][1].splice(0, 2, -5797, 1094);
    sides[1981][1].splice(0, 2, -5704, 1362);
    sides[1206][1].splice(46, 2, -6474, 1212, -6486, 1492, -6490, 1566, -6495, 1625);
    sides[1206][1].splice(60, 2, -6537, 2384, -6543, 2484);
    sides[524][1].splice(22, 0, -5491, 664, -5357, 676);

    for (const id of [1818, 1819, 1822, 1946, 1947, 1948, 1949, 1950]) {
        sides[id][1][0] -= 13;
    }

    sides[1966][1].splice(0, 2, -6490, 1566);
    // keep the pavement behind the vehicles parked nose to kerb on Gorkogo
    sides[1917][1].splice(10, 2, -5301, 1034, -4763, 1078, -4532, 1097, -4183, 1128, -3874, 1154);
    sides[1940][1].splice(2, 2, -5813, 1621, -4490, 1703);
    sides[1945][1].splice(0, 2, -4763, 1078);
    sides[1945][1].splice(-2, 2, -4722, 516);
};

const gorkogoCourt = (cityData, {estate, apron, block, pad, tiles, glow, entry, path, hedge}) => {
    const walk = createPromenadeLayout(cityData, 732_866);
    const {f, porch, tree, plantedBed, bench} = estate(5118);
    path(f, -60.634, 10.367, 58.835, 9.979, 1.793);
    entry(1841, 1, 39.251, 153.811);

    for (const x of [-51.121, -30.684, -10.217, 10.217, 30.684, 51.121]) {
        porch(x, 6.268);
        apron(f, x - 2.614, 8.398, x + 2.617, 13.553);
        path(f, x, 10.061, x, 12.611, 1.875);

        for (const s of [-1, 1]) {
            plantedBed(x + s * 3.788, 7.595, 1.089, s < 0 ? 1 : 2);
        }
    }

    for (const x of [-58.006, -42.242, -21.529, 1.835, 19.363, 41.211, 59.991]) {
        hedge(f, x - 2.389, 7.716, x + 2.203, 7.717, 0.649, 11);
        tree(x, -9.843, 11.419 + 2.714 * Math.sin(x), 0, true);
        tree(x + 4.291, -11.151, 9.311, 6, true);
        tree(x - 0.712, 8.211, 9.63, 0, true);
    }

    for (const x of [-45.13, -17.411, 4.321, 37.416]) {
        bench(x, 7.451);
    }

    walk(f, -46.806, 10.31, 34.586, 10.109, 4);
    const red = estate(98);
    const r = red.f;

    addBuildingVolumes(cityData.architecture[98], r, [
        [-24.7, -24.313, -10.411, 10, 48.849],
        [-11.011, 9.623, 24.714, 24.356, 48.849],
        [-18.456, 9.995, -10.778, 16.943, 48.849],
    ]);

    red.porch(6.854, 24.331);
    red.porch(-24.718, -7.12, PI * 0.5);
    apron(r, -36.236, -12.779, -26.883, -2.279);
    apron(r, -5.843, 28.287, 39.445, 38.04);

    tiles(
        r,
        [
            [-8.673, 24.301],
            [26.036, 24.307],
            [26.034, 29.064],
            [-8.675, 29.068],
        ],
        2,
    );

    pad(r, 13.263, 33.433, 0.01, [true, false, true, true, true, true, false, true], 2.713);
    path(r, -4.927, 27.773, 30.87, 27.781, 2.053);
    path(r, -28.274, -21.237, -28.261, 8.689, 1.617);
    path(r, 7.274, 27.981, 7.32, 38.983, 1.677);
    path(r, -28.431, -7.089, -38.981, -7.061, 2.241);
    walk(r, -3.427, 27.953, 22.443, 27.917, 2);
    red.bench(3.229, 25.383);

    for (const [x, z] of [
        [-5.67, 25.725],
        [14.383, 25.728],
        [21.228, 26.054],
        [-31.818, -3.131],
        [-31.728, -13.511],
        [1.73, 3.966],
        [-5.223, -9.25],
        [9.888, -0.845],
        [18.667, 3.343],
        [23.323, 6.224],
    ]) {
        red.tree(x, z, 9.338 + 5 * Math.sin(x + 0.28) ** 2, x > 0 ? 6 : 0, true);
        red.plantedBed(x - 1.771, z, 0.916);
    }

    for (const id of [5111, 4964]) {
        const tower = estate(id);
        tower.porch(1.081, 10.781);
        apron(tower.f, -1.34, 12.297, 3.501, id === 5111 ? 14.679 : 17.929);
        path(tower.f, -10.497, 13.82, 10.522, 13.834, 1.553);

        for (const x of [-7.336, 7.318]) {
            tower.bench(x, 11.773);
            tower.plantedBed(x + 2.573, 12.066, 1.251);
        }

        for (const x of [-14.115, 14.911]) {
            tower.tree(x, 8.713, 11.542, 6, true);
        }

        glow(tower.f, 1.813, 12.693, 2.611);
    }

    const twin = estate(4964);
    apron(twin.f, -19.733, 14.822, 17.713, 31.89);

    pad(
        twin.f,
        0.498,
        18.884,
        0,
        [true, true, false, true, true, true, false, true, false, true],
        2.859,
    );

    pad(
        twin.f,
        2.407,
        29.477,
        PI,
        [true, true, true, false, true, true, false, true, true, false],
        2.767,
    );

    path(twin.f, -16.963, 13.872, -15.752, 35.114, 1.528);
    entry(1862, -1, 125.188, 137.367);
    const tall = estate(4962);
    tall.porch(-0.148, 9.965);
    apron(tall.f, -17.997, 12.345, 15.662, 21.687);
    path(tall.f, -15.99, 13.149, 15.29, 13.423, 1.81);
    pad(tall.f, -8.637, 16.989, 0.018, [true, true, false, true, true], 2.778);
    pad(tall.f, 8.464, 17.255, 0.014, [true, false, true, true, true], 2.778);

    for (const x of [-9.746, 9.844]) {
        tall.plantedBed(x, 11.468, 1.211, 1);
    }

    for (let i = 0; i < 6; i++) {
        tall.tree(i * 4.381 - 12.338, -15.228, 10.441 + 3 * Math.sin(i), 0);
    }

    const five = estate(5159);
    path(five.f, -25.723, 10.617, 26.881, 10.674, 1.594);

    for (const x of [-19.176, -6.391, 6.391, 19.176]) {
        block(five.f, x, 8.041, 3.986, 1.749, 2.824);
        glow(five.f, x, 8.744, 2.872);
        apron(five.f, x - 2.285, 8.651, x + 2.275, 13.109);
        five.plantedBed(x + 3.983, 8.613, 0.911, 1);
        five.tree(x, -10.734, 12.832, 0, true);
        five.tree(x - 3.348, -11.819, 10.129, 6, true);
    }

    const stand = estate(5160, PI * 0.5);

    tiles(
        stand.f,
        [
            [-4.71, 5.411],
            [4.922, 5.411],
            [4.663, 9.868],
            [-4.561, 9.631],
        ],
        2,
    );

    walk(stand.f, -3.969, 7.462, 3.651, 7.481, 1);
    glow(stand.f, 0.637, 6.325, 2.842, 0xea_fe_df);
};

const atriumCourts = (
    cityData,
    {estate, pave, apron, block, pad, tiles, glow, entry, path, lot},
) => {
    const {f, railing, tree, plantedBed, bench} = estate(5113, ATRIUM_FRONT_ANGLE);
    const walk = createPromenadeLayout(cityData, 844_173);
    const atrium = cityData.architecture[5113];

    addBuildingVolumes(atrium, f, [
        [-4.16, -21.951, 8.474, 15.034, 10.26],
        [-16.327, -11.292, 17.625, 10.167, 10.511],
        ...atriumShopStalls,
    ]);

    cityData.replacedFences.add(531);
    block(f, -16.416, 42.791, 8.558, 0.882, 1.574);
    block(f, -2.974, 20.671, 19.878, 3.911, 1.115);
    block(f, -2.917, 23.524, 18.765, 1.782, 0.69);
    lot(f, 8.819, 34.771);
    lot(f, -24.83, 34.346);
    pave(f, -47.109, -29.761, 37.825, 42.91, 6);
    apron(f, -46.763, -28.337, -20.127, 31.996);
    apron(f, -22.511, -30.554, 12.772, -12.583);
    apron(f, 23.315, -9.343, 36.24, 2.185);
    apron(f, -41.946, 18.717, 29.514, 34.111);
    apron(f, 19.964, 11.261, 29.147, 42.703);
    apron(f, 20.649, -30.336, 30.478, -13.212);

    for (const [x, z, u, v, h] of atriumShopStalls) {
        block(f, (x + u) * 0.5, (z + v) * 0.5, u - x, v - z, h, 'wall');
    }

    for (const [x, z, u, v] of [
        [-50.71, 40.978, -46.614, 40.993],
        [-41.793, 42.638, -8.007, 42.958],
        [-2.349, 42.936, 20.804, 43.014],
        [29.282, 42.936, 36.789, 42.957],
        [-9.116, 15.176, -1.534, 34.401],
    ]) {
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v + 2.344],
                [x, v + 2.344],
            ],
            2,
        );
    }

    tiles(
        f,
        [
            [-16.178, 18.902],
            [1.756, 4.63],
            [19.027, 19.736],
            [-7.813, 24.426],
        ],
        2,
    );

    path(f, -40.413, 43.638, -9.23, 43.967, 2.064, 2);
    path(f, -1.443, 44.092, 20.671, 44.33, 2.106, 2);
    path(f, -5.431, 26.908, -2.241, 25.636, 3.033, 2);
    path(f, 21.738, 34.328, 21.688, 41.914, 1.883);
    path(f, 37.803, 39.389, 37.662, 7, 1.311);

    pad(
        f,
        -26.399,
        30.018,
        PI,
        [true, true, false, true, true, false, true, true, true, false, true],
        2.723,
    );

    pad(f, 10.247, 30.829, PI, [true, false, true, false, true, true, false], 2.763);
    pad(f, -34.947, -18.231, -PI * 0.5, [true, false, true, true, true], 2.859);
    pad(f, -34.975, 2.116, -PI * 0.5, [true, true, false, true, false, true], 2.894);
    entry(1832, 1, 238.843, 249.647);
    const cobalt = 0x18_44_8b;

    for (const [x, z, u, v] of [
        [-14.772, -38.347, -24.412, -29.281],
        [-24.412, -29.281, -46.857, -29.406],
        [-46.857, -29.406, -49.232, 12.42],
        [-50.294, 30.689, -50.944, 41.996],
        [-50.944, 41.996, -47.337, 41.996],
        [37.171, 43.152, 37.592, -13.53],
        [37.592, -13.53, 20.977, -12.781],
        [20.977, -12.781, 12.604, -36.222],
        [12.604, -36.222, -14.772, -38.347],
    ]) {
        railing(x, z, u, v, cobalt, 1.977, 12);
    }

    for (const x of [-9.307, -1.724]) {
        railing(x, 32.029, x, 42.601, cobalt, 1.69, 12);
    }

    for (const [x, z] of [
        [-18.683, 20.503],
        [-13.513, 20.916],
        [27.394, 5.48],
        [28.338, 1.913],
        [28.832, -10.309],
        [22.636, -9.983],
    ]) {
        tree(x, z, 7.608 + 0.9 * Math.cos(z), 0, true);
        plantedBed(x + 0.542, z + 0.723, 1.118);
    }

    for (const x of [-8.932, 3.612]) {
        bench(x, 25.64, -PI * 0.5);
    }

    for (const [x, z] of [
        [-3.526, 18.698],
        [-1.198, 18.924],
        [-34.048, 42.879],
        [-25.174, 43.119],
        [-14.246, 42.934],
        [1.633, 43.38],
        [12.528, 43.193],
        [18.999, 43.311],
        [28.722, 36.381],
    ]) {
        glow(f, x, z, 3.29);
    }

    walk(f, -40.729, 43.922, -8.941, 44.262, 4);
    walk(f, -1.413, 44.201, 19.81, 44.509, 3);
    walk(f, -5.322, 40.805, -5.327, 25.276, 3);
    walk(f, 26.004, 40.927, 25.358, 23.608, 2);
};

export const preparePionerCourts = (cityData, helpers) => {
    const {estate, pave, apron, block, pad, tiles, glow, entry, path, hedge} = helpers;
    atriumCourts(cityData, helpers);
    gorkogoCourt(cityData, helpers);
    const walk = createPromenadeLayout(cityData, 941_175);
    const {f, tree, plantedBed} = estate(100);

    addBuildingVolumes(cityData.architecture[100], f, [
        [-33.523, -23.67, -14.41, 23.64, 13.69],
        [-14.45, -3.69, 33.518, 23.651, 13.835],
    ]);

    pave(f, -38.82, -25.091, 37.016, 28.583, 6);
    apron(f, -11.867, -24.83, 33.27, -3.689);

    tiles(
        f,
        [
            [-37.926, 25.086],
            [35.722, 25.3],
            [35.542, 31.623],
            [-39.085, 29.921],
        ],
        2,
    );

    addFenceColliders(f, block, pionerSiteFence, 2.24);
    walk(f, -33.538, 28.974, 19.643, 29.554, 3);
    pad(f, -38.382, 7.481, PI * 0.5, [true, false, true, true, true, false, true, true]);

    for (const [x, z] of [
        [-38.471, -16.671],
        [-38.002, -14.683],
        [-35.229, 27.788],
        [-40.858, 28.684],
    ]) {
        plantedBed(x, z, 0.843);
    }

    tree(-38.182, -18.715, 9.792, 6);
    const clinic = estate(5117);
    const d = clinic.f;
    apron(d, -21.942, -26.574, 22.731, -9.251);
    apron(d, -29.673, -25.091, -19.58, 11.316);
    path(d, -21.685, 10.788, -21.641, -13.795, 1.779);
    path(d, -9.031, -12.226, 17.432, -12.216, 1.798);

    pad(
        d,
        -3.522,
        -23.059,
        PI,
        [true, true, false, true, true, true, true, false, true, false, true],
        2.722,
    );

    pad(d, -25.894, -4.694, PI * 0.5, [true, true, false, true]);
    entry(1867, -1, 30.117, 42.908);
    entry(1867, -1, 15.567, 25.914);

    for (const x of [-15.912, 8.274, 12.917]) {
        glow(d, x, -10.842, 3.719);
    }

    glow(d, -21.313, 2.528, 3.287);
    walk(d, -18.371, -12.971, 11.222, -13.12, 3);
    hedge(d, -18.462, -14.537, -11.126, -14.537, 1.119, 11);
    clinic.tree(17.316, -15.733, 13.86, 0, true);
    clinic.tree(20.441, -14.778, 8.974, 0, true);
    clinic.tree(-23.114, -17.346, 8.216, 6, true);
    clinic.tree(-24.186, 11.487, 10.876);
    const vesna = estate(5144);
    const g = vesna.f;
    apron(g, -79.366, 9.159, 65.973, 31.589);
    apron(g, -53.711, 30.72, -43.641, 39.682);
    apron(g, -11.947, 30.936, -1.873, 39.743);

    tiles(
        g,
        [
            [-80.206, 30.021],
            [65.427, 30.923],
            [65.301, 34.913],
            [-80.202, 34.447],
        ],
        2,
    );

    apron(g, -27.774, 6.239, 67.131, 13.594);
    apron(g, -26.599, -18.827, 26.89, -6.212);
    apron(g, -31.641, -8.023, -23.56, 13.969);
    apron(g, 24.179, -10.144, 32.137, 10.846);
    apron(g, 65.15, -7.091, 75.048, 33.467);
    pad(g, -68.314, 35.81, 0.013, [true, true, false, false, true, true], 2.779);
    pad(g, -39.861, 36.121, 0.013, [true], 2.888);
    pad(g, -22.146, 36.438, 0.013, [true, true, true, false, true, true, true], 2.722);
    pad(g, 25.682, 37.211, 0.013, [false, true, true, false, true, true, true, false]);
    pad(g, 50.403, 37.478, 0.012, [true, false], 2.772);
    pad(g, 61.516, 37.649, 0.012, [true, false, true], 2.853);
    pad(g, 11.247, -15.934, PI, [true, false, true, true, false, true, true, false]);
    entry(1826, 1, 1.987, 24.331);
    entry(1826, 1, 36.003, 119.839);
    entry(1879, 1, 126.441, 145.044);
    entry(1841, -1, 83.528, 113.466);

    for (let i = 0; i < 10; i++) {
        const x = -19.231 + i * 4.209;

        if (i === 2 || i === 3 || i === 7) {
            continue;
        }

        vesna.tree(x, -9.538, 4.779 + 0.792 * Math.cos(i), 4, true);

        for (const s of [-1, 1]) {
            vesna.plantedBed(x + s * 0.769, -9.147, 0.866);
        }
    }

    vesna.tree(74.873, 32.658, 9.78, 7, true);

    for (const [x, z] of [
        [-74.156, 31.222],
        [-55.981, 31.32],
        [-35.118, 31.983],
        [-19.951, 32.185],
        [6.472, 32.446],
        [20.911, 32.384],
        [34.903, 32.276],
        [60.729, 32.571],
        [17.654, -7.807],
        [10.136, -7.877],
        [-6.694, 8.019],
    ]) {
        glow(g, x, z, 3.706);
    }

    walk(g, -40.253, 32.349, -12.283, 32.706, 4);
    walk(g, 13.586, 32.941, 52.382, 33.247, 4);
    walk(g, -8.671, 27.487, -8.623, 10.287, 2);
};
