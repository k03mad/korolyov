import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {westCourtOrigin} from './west-courts-plan.js';

export const addAmbulancePlots = add => {
    add({
        origin: westCourtOrigin,
        loop: [
            [-49.878, 57.531],
            [-29.376, 57.493],
            [-29.286, 70.268],
            [-43.233, 70.327],
            [-43.27, 84.991],
            [-49.906, 85.029],
        ],
        height: 4.238,
        kind: 7,
    });

    add({
        origin: westCourtOrigin,
        loop: [
            [-36.124, 104.883],
            [-30.532, 104.91],
            [-30.579, 115.466],
            [-36.192, 115.473],
        ],
        height: 3.342,
        kind: 7,
    });
};

export const westGates = [-25.657, 58.239];
export const eastGates = [28.267, 57.629];
export const wardGates = [45.952, 147.594];
export const entranceSteps = 0.154;
export const annexSteps = 4.749;
export const wardSteps = -10.52;
export const flue = [-40.285, 118.056];
export const flag = [8.517, 56.917];

export const ambulances = [
    [-18.975, 52.364, -0.078],
    [-15.36, 52.208, 0.013],
    [-11.777, 52.428, 0.041],
    [-8.176, 52.211, -0.014],
    [-4.788, 52.389, -0.036],
    [24.263, 52.467, 0.032],
];

const prepareDoors = (cityData, {glow, frame, block}, f) => {
    const entrance = (id, edge, x, w, l, h) => {
        const face = getCourtyardEdgeFrame(frame, cityData.architecture[id], edge);
        block(face, x, l * 0.499, w, l, h);
        glow(face, x, l * 0.415, h + 2.436, 0xff_e8_b6);
    };

    entrance(5094, 3, entranceSteps, 3.682, 4.458, 1.116);
    entrance(15_199, 0, annexSteps, 3.814, 1.624, 0.401);
    entrance(5093, 1, wardSteps, 4.183, 2.528, 0.688);
    entrance(5093, 2, 0.631, 3.161, 2.141, 0.522);
    block(f, ...flag, 0.131, 0.131, 9.481, 'rail');
    block(f, ...flue, 2.352, 2.352, 32.316);

    for (const [x, z, a] of ambulances) {
        block(f, x, z, 2.098, 6.106, 2.831, 'car', a);
    }
};

const prepareFences = ({estate, block}, f) => {
    const {railing} = estate(f);
    const iron = 0x3e_39_37;
    const [x, z] = westGates;
    const [u, v] = eastGates;
    const [a, b] = wardGates;
    const panel = (m, n, p, q, style = 13) => railing(m, n, p, q, iron, 1.574, style);
    const mesh = (m, n, p, q) => railing(m, n, p, q, 0x52_59_53, 1.913, 12);
    // обе створки выходят на асфальтовые проезды, рядом с крыльцом отдельная калитка
    panel(-29.398, 58.241, x - 2.944, z);
    panel(x - 2.944, z, x + 2.944, z);
    panel(x + 2.944, z, -4.931, 57.756);
    panel(-4.931, 57.756, 9.409, 57.762);
    panel(9.409, 57.762, 16.961, 57.716);
    panel(16.961, 57.716, 16.961, 59.108);
    panel(19.146, 57.716, u - 2.896, v);
    panel(u - 2.896, v, u + 2.896, v);
    panel(u + 2.896, v, 44.475, 57.489);
    // за карманами на Матросова ограда уходит вглубь палисадника
    mesh(44.475, 57.489, 43.161, 78.427);
    mesh(43.161, 78.427, 40.571, 85.687);
    mesh(40.571, 85.687, 40.408, 119.738);
    mesh(40.406, 121.917, a, b - 3.157);
    mesh(a, b - 3.157, a, b + 3.157);
    mesh(a, b + 3.157, 45.91, 157.073);

    for (const [px, pz] of [
        [x - 2.944, z],
        [x + 2.944, z],
        [u - 2.896, v],
        [u + 2.896, v],
        [a, b - 3.157],
        [a, b + 3.157],
    ]) {
        block(f, px, pz, 0.139, 0.135, 2.007, 'rail');
    }

    // котельная и проезды подстанции принадлежат разным дворам
    railing(-65.052, 74.529, -49.987, 73.729, 0x72_7d_78, 2.056, 17);
    railing(-49.864, 57.642, -56.977, 57.543, 0x72_7d_78, 2.143, 17);
    railing(-56.977, 57.543, -67.014, 57.115, 0x72_7d_78, 2.143, 17);
    mesh(-49.883, 85.04, -50.651, 87.128);
    mesh(-43.249, 85.094, -30.134, 85.057);
    mesh(-30.134, 85.057, -30.098, 154.757);
    mesh(-30.098, 154.757, 45.91, 157.073);
    mesh(-30.098, 154.757, -86.431, 151.688);
    mesh(-86.431, 151.688, -88.381, 97.816);
    mesh(-88.381, 97.816, -82.055, 97.968);
};

const prepareStationAccess = (cityData, {entry, apron, tiles, path, tileArea}, f) => {
    const ground = (x, z, u, v) => apron(f, x, z, u, v, -0.025, cityData.plantingCover);
    const drive = points => tiles(f, points, 'asphalt', -0.025, cityData.plantingCover);
    const walk = (x, z, u, v, w = 1.926) => path(f, x, z, u, v, w, 'asphalt');

    entry(2222, 1, 135.763, 198.427);
    entry(2222, 1, 221.915, 232.143);
    ground(-64.395, 46.111, -22.226, 55.922);
    ground(-22.486, 46.646, -2.131, 55.936);
    ground(22.106, 46.961, 31.963, 56.037);

    // тротуар у входа отступает от проезжей части за газон
    tileArea(f, -2.427, 52.489, 22.422, 54.858);
    tileArea(f, 5.928, 50.474, 11.771, 52.543);
    tileArea(f, 16.866, 53.617, 19.259, 60.759);
    tileArea(f, 13.745, 58.143, 17.274, 62.01);
    tileArea(f, 17.204, 48.484, 19.164, 53.821);
    tileArea(f, -46.961, 54.416, -41.679, 57.512);
    walk(18.957, 59.575, 25.68, 60.873);

    ground(-28.682, 54.721, -22.636, 75.151);

    drive([
        [-28.681, 73.38],
        [-22.631, 72.712],
        [-22.637, 75.153],
        [-20.016, 78.437],
        [-16.955, 80.246],
        [-16.965, 83.857],
        [-23.89, 83.04],
        [-28.05, 78.914],
    ]);

    ground(-17.111, 78.518, 27.886, 83.827);
    ground(25.314, 54.606, 31.269, 63.378);

    drive([
        [25.301, 62.344],
        [31.27, 62.346],
        [34.437, 73.477],
        [34.113, 78.947],
        [31.247, 82.431],
        [27.735, 83.826],
        [24.452, 83.826],
        [24.567, 78.496],
        [27.223, 77.728],
        [28.373, 75.303],
    ]);

    // петля спускается к отдельному корпусу и возвращается вдоль его южного торца
    ground(-9.077, 82.713, -3.734, 138.396);

    drive([
        [-9.073, 136.478],
        [-3.743, 136.312],
        [-1.794, 141.239],
        [2.133, 144.374],
        [4.665, 145.01],
        [4.734, 150.276],
        [-1.237, 149.488],
        [-6.211, 145.437],
        [-8.932, 140.883],
    ]);

    ground(4.567, 144.906, 51.699, 150.329);
    ground(19.825, 118.273, 26.091, 147.033);
    ground(15.125, 115.981, 25.384, 125.873);
    ground(1.981, 140.37, 10.45, 146.424);
    ground(15.646, 127.748, 22.316, 142.832);
    walk(25.647, 121.278, 40.12, 120.924, 1.852);
    walk(40.721, 120.883, 48.596, 120.926, 1.782);
    entry(1831, 1, 98.754, 105.651);
};

const prepareHeatingPlant = (cityData, {apron, tiles, path}, f) => {
    apron(f, -85.671, 102.287, -66.178, 135.047, -0.029, cityData.plantingCover);

    tiles(
        f,
        [
            [-67.321, 112.569],
            [-61.825, 112.535],
            [-61.812, 125.078],
            [-67.537, 125.083],
        ],
        'asphalt',
        -0.024,
        cityData.plantingCover,
    );

    path(f, -54.119, 107.874, -54.066, 100.817, 1.492, 'dirt');
    path(f, -54.066, 100.817, -33.818, 101.717, 1.557, 'dirt');
    path(f, -33.818, 101.717, -33.466, 104.679, 1.447, 'dirt');
    path(f, -54.056, 100.838, -65.423, 102.56, 1.562, 'asphalt');
    path(f, -46.643, 123.726, -33.516, 123.632, 1.738, 'asphalt');
};

export const flowers = [
    [1.03, 50.379],
    [6.281, 50.821],
    [14.686, 50.362],
    [20.814, 50.472],
];

export const warningSign = [-22.121, 56.336];

const prepareMedicalGardens = ({estate, block}, f) => {
    const {tree, plantedBed, bench} = estate(f);
    block(f, ...warningSign, 0.092, 0.092, 3.396, 'rail');

    for (const [x, z] of flowers) {
        block(f, x, z, 0.806, 0.792, 0.417);
    }

    for (const [x, z, h] of [
        [-42.096, 56.172, 10.936],
        [-37.146, 55.798, 10.555],
        [-32.658, 56.123, 11.413],
        [-21.314, 59.373, 11.321],
        [-16.042, 59.119, 12.779],
        [-9.325, 58.151, 11.458],
        [1.904, 56.215, 7.398],
        [20.986, 55.95, 9.273],
        [33.804, 58.879, 13.115],
        [41.466, 58.639, 14.213],
        [36.596, 68.583, 11.374],
        [40.927, 79.393, 14.692],
        [32.43, 85.897, 14.195],
        [23.213, 93.741, 16.137],
        [35.126, 99.725, 12.762],
        [28.544, 109.821, 13.541],
        [38.346, 112.369, 14.365],
        [38.748, 127.423, 12.559],
        [34.574, 129.869, 11.869],
        [29.481, 139.225, 16.474],
        [-24.317, 97.624, 12.432],
        [-17.358, 103.211, 14.386],
        [-26.924, 116.381, 14.127],
        [-16.728, 120.929, 15.322],
        [-23.437, 135.292, 12.742],
        [-13.487, 135.791, 15.644],
        [-22.76, 148.544, 13.694],
        [-38.84, 93.213, 13.641],
        [-56.14, 146.112, 15.995],
        [-32.188, 143.136, 13.611],
        [-46.162, 137.637, 15.641],
        [-74.091, 141.632, 11.861],
    ]) {
        tree(x, z, h, h > 12 ? 0 : 6, true);
    }

    for (let i = 0; i < 16; i++) {
        plantedBed(
            -2.611 + i * 1.196,
            56.573 + 0.077 * Math.cos(i),
            1.671 + 0.226 * Math.sin(i),
            2,
        );

        if (i < 11) {
            plantedBed(-19.819 + i * 1.375, 56.824, 1.492, 2);
        }
    }

    for (let i = 0; i < 32; i++) {
        const z = 59.474 + i * 2.636;

        if (z > 118.355 && z < 124.189) {
            continue;
        }

        const edge =
            z < 120
                ? Math.max(39.674, 43.424 - (z - 60) * 0.131)
                : Math.min(45.312, 39.874 + 0.221 * (z - 121));

        plantedBed(edge, z, 2.597 + 0.357 * Math.cos(i), 2);
        plantedBed(37.644 + 1.246 * Math.cos(i), z, 2.19 + 0.331 * Math.sin(i), 2);
    }

    bench(15.89, 111.984, Math.PI * 0.5);
    bench(-14.297, 110.711, -Math.PI * 0.5);
    bench(20.978, 103.483, 0.052);
};

export const prepareAmbulanceStation = (cityData, helpers) => {
    const f = helpers.frame(...westCourtOrigin);
    prepareDoors(cityData, helpers, f);
    prepareFences(helpers, f);
    prepareStationAccess(cityData, helpers, f);
    prepareHeatingPlant(cityData, helpers, f);
    prepareMedicalGardens(helpers, f);
    cityData.plan.roads[1831].vergeCover = cityData.plantingCover;
};

export const placeAmbulanceYardCars = (park, frame) => {
    const f = frame(...westCourtOrigin);

    for (const [x, z, a] of [
        [-61.732, 51.819, 0.263],
        [-58.262, 51.948, 3.291],
        [-54.965, 51.961, 0.127],
        [-51.637, 51.928, 0.157],
        [-48.416, 52.053, 0.221],
        [-40.179, 52.011, 3.214],
        [-36.95, 52.13, -0.173],
        [-33.273, 51.881, 3.254],
        [18.219, 130.3, 1.583],
        [18.105, 133.432, 1.617],
        [18.061, 140.103, -1.543],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.023, true);
    }
};
