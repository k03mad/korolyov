import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';
import {stationYard} from '../station-yard-plan.js';

const {PI} = Math;

// ступени убывают к южному торцу обоих домов
export const yardSteps = id =>
    (id === 2409 ? [1, 3, 4] : [5, 4, 3, 1]).map((count, i) => [
        [-25.008, -8.321, 8.318, 25.043][i],
        count,
        1.024 + (count - 1) * 0.306,
    ]);

const prepareYardSteps = (cityData, {frame, block, glow, path, estate}) => {
    const wall = (id, edge) => getCourtyardEdgeFrame(frame, cityData.architecture[id], edge);

    for (const id of [2409, 2521]) {
        const face = wall(id, id === 2409 ? 1 : 3);

        const {tree, plantedBed} = estate(face);

        for (const [x, count, end] of yardSteps(id)) {
            block(face, x, 0.12 + end * 0.5, 1.932, end, count * 0.143);
            glow(face, x + 0.92, 0.316, count * 0.143 + 2.083);
            path(face, x, end + 0.19, x, 3.126, 1.817, 1);

            for (const side of [-1, 1]) {
                for (const delta of [3.042, 5.818, 6.943]) {
                    if (id === 2521 && x < -24 && side === -1) {
                        continue;
                    }

                    plantedBed(
                        x + side * delta,
                        1.064 + 0.338 * Math.sin(x + side * delta),
                        0.812 + 0.26 * Math.sin(x + delta),
                        2,
                    );
                }
            }
        }

        const gardens =
            id === 2409
                ? [-30.41, -18.04, -3.608, 13.114]
                : [-19.498, -1.647, 3.381, 14.515, 30.114];

        for (const x of gardens) {
            tree(x, 1.352 + 0.18 * Math.cos(x), 12.132 + 2.335 * Math.cos(x), x < 0 ? 0 : 6, true);
        }
    }

    const shop = wall(2409, 1);
    block(shop, 21.466, 1.306, 7.853, 2.612, 2.242, 'metal');
    block(shop, 27.031, 0.953, 2.892, 1.576, 0.287, 'stone');

    for (const x of [18.643, 21.204]) {
        block(shop, x, 2.868, 0.196, 0.741, 0.858);
    }

    block(wall(2409, 0), -0.473, 0.817, 3.728, 1.635, 3.313);
    const lane = wall(2521, 1);
    block(lane, 30.582, 0.457, 1.621, 0.906, 0.128);
    path(lane, 30.582, 1.017, 30.631, 3.749, 1.654, 1);
    block(wall(2521, 3), -31.71, 0.943, 2.336, 1.682, 0.288, 'stone');
};

// два сквозных проезда огибают подстанцию и детскую площадку
export const alignClinicYard = (links, sides) => {
    const west = [-29_369, -9971];
    const east = [-29_193, -9950];
    const first = [-29_265, -10_827];
    const second = [-29_068, -10_801];
    const school = [-29_143, -11_758];
    const optics = [-28_947, -11_730];

    links[669][2] = 46;
    links[669][5] = [...west, ...first, ...school];
    links[669][6] = [0, 1, 2];
    links[681][5].splice(0, 2, -28_818, -10_768, ...second, ...first);
    links[681][6] = [0, 1, 2, 4];

    links[746][5].splice(4, 2, ...school, ...optics);
    links[746][6] = [0, 2, 3, 5, 6, 8, 9, 10];
    links[749][5].splice(8, 4, ...east, ...west);
    links[683][5].splice(-4, 4, -29_202, -9895, ...east);
    links[749][6] = [0, 1, 2, 4, 5, 7];

    // за домами на востоке только тропа с ограничителями у Стрекалова
    sides.push([
        1,
        [
            -28_847, -9922, -28_832, -10_040, -28_792, -10_364, -28_764, -10_612, -28_773, -10_772,
            -28_792, -10_870, -28_740, -11_530, -28_729, -11_663,
        ],
    ]);

    links[757][2] = 46;
    links[757][5] = [...east, -29_168, -10_079, ...second, ...optics];
    links[757][6] = [0, 2, 3];
};

// размеченные карманы поперёк двора у торцов четырёх домов
export const prepareClinicParking = (
    cityData,
    {frame, pad, apron, tileArea, path, estate, pave},
) => {
    // сохраняем интервалы посадок по двум улицам за пределами двора
    const streets = cityData.plan.roads;

    const keepVerge = (id, from, to, offsets) => {
        const road = streets[id];
        const node = {max: road.half};
        road.vergeJunctions = road.crosses.toSpliced(from, to, ...offsets.map(d => ({d, node})));
        road.vergeCover = cityData.plantingCover;
    };

    keepVerge(746, 1, 2, [39.99, 80.37]);
    keepVerge(749, 3, 2, [137.38, 170.92, 176.37]);
    const f = frame(...stationYard);
    const cover = cityData.plantingCover;

    // тротуары у подъездов выходят к двум разным проездам
    pave(f, 189.12, -77.513, 191.456, -27.553, 2, cover);
    pave(f, 217.962, -89.257, 220.319, -28.138, 2, cover);
    apron(f, 189.12, -94.498, 193.811, -77.513);
    apron(f, 191.456, -77.513, 193.811, -27.553);
    apron(f, 215.497, -95.173, 220.319, -89.257);
    apron(f, 215.497, -89.257, 217.962, -28.138);
    apron(f, 206.197, -90.03, 213.412, -74.643);
    apron(f, 208.517, -74.643, 213.412, -34.161);
    apron(f, 196.387, -82.064, 199.634, -30.492, -0.024, cover);
    tileArea(f, 164.993, -103.919, 235.372, -101.373, 1);
    path(f, 192.325, -75.1, 191.824, -29.154, 1.305, 1);
    path(f, 217.131, -88.546, 217.658, -30.34, 1.337, 1);

    // сквозная дорожка выходит к стоянке, затем к Стрекалова
    const {railing} = estate(f);

    for (const x of [236.723, 238.952]) {
        railing(x, -99.471, x, -99.388, 0x33_31_30, 0.725);
    }

    path(f, 239.411, -13.343, 243.825, -13.361, 1.614, 1);
    pad(f, 204.19, -19.471, 0, [true, true, false, true], 2.691, cover);
    pad(f, 226.488, -19.287, 0, [true, true, true, true, false, true], 2.681, cover);
    pad(f, 226.467, -7.819, PI, [false, false, true, false, false, false], 2.668, cover);
};

export const placeClinicCars = (park, frame, lane) => {
    const f = frame(...stationYard);
    const car = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.014, true);

    if (lane === 669) {
        car(199.175, 47.942, -PI * 0.49);
    } else if (lane === 757) {
        car(207.627, 37.357, PI * 0.51);
        car(210.444, -37.72, PI);
        car(211.046, -79.37, PI + 0.026);
    } else {
        // продольные места у площадки и два ряда в карманах ближе к Лесной
        for (const [x, z, count, dx, dz, angle, gaps] of [
            [198.897, -79.464, 9, -0.071, 5.656, 0, [1, 5]],
            [211.112, -91.091, 10, -0.078, 5.917, PI, [2, 6, 9]],
            [199.335, 20.248, 10, -0.021, 2.77, -PI * 0.5, [2, 7]],
            [207.947, 20.664, 12, -0.047, 2.782, PI * 0.5, [3, 6, 10]],
            [197.711, -8.762, 3, 5.738, 0.054, -PI * 0.5, [1]],
            [234.349, -20.061, 2, 2.764, 0, PI, []],
            [220.293, -7.572, 5, 2.72, 0, 0, [1, 3]],
        ]) {
            for (let i = 0; i < count; i++) {
                if (gaps.includes(i)) {
                    continue;
                }

                const r = z + 3.746 * i;

                car(
                    x + dx * i + 0.069 * Math.sin(r),
                    z + dz * i + 0.093 * Math.cos(r),
                    angle + 0.039 * Math.sin(r * 2) + (i % 3 === 0 ? PI : 0),
                );
            }
        }

        car(210.045, 58.646, 0.063);
        car(197.791, 59.964, PI - 0.024);
        car(210.823, -28.646, 0.022);
        car(197.567, 10.392, 0.034);
        car(210.137, 10.531, -0.017);
    }
};

export const prepareClinicGardens = (cityData, helpers) => {
    const {estate, frame, apron, kerb, path} = helpers;
    prepareYardSteps(cityData, helpers);
    const {f, tree, plantedBed, railing} = estate(frame(...stationYard));
    const cover = cityData.plantingCover;

    for (const bounds of [
        [196.164, 18.384, 202.104, 49.547],
        [204.891, 18.451, 211.392, 53.263],
        [196.023, 7.838, 199.417, 15.954],
        [208.488, 6.51, 211.528, 14.479],
        [196.334, 55.683, 199.827, 63.329],
        [208.618, 54.228, 211.024, 62.561],
        [196.118, -11.623, 212.057, -6.977],
        [207.981, -97.94, 213.119, -89.157],
        [208.208, -34.174, 212.43, -24.592],
        [196.576, -31.648, 200.802, -25.271],
    ]) {
        apron(f, ...bounds, -0.024, cover);
    }

    kerb(
        f,
        [
            [196.199, 18.418],
            [202.162, 18.418],
            [202.162, 49.582],
            [196.194, 49.582],
        ],
        -0.637,
    );

    kerb(
        f,
        [
            [210.886, 53.281],
            [204.873, 53.281],
            [204.873, 18.395],
            [211.23, 18.395],
        ],
        -0.637,
    );

    path(f, 203.336, 18.361, 203.483, 53.227, 1.016, 2);

    for (const [x, z, u, v] of [
        [199.547, 6.884, 207.508, 6.884],
        [199.625, 6.823, 199.625, 14.441],
        [207.596, 6.836, 207.596, 14.438],
        [199.777, 56.768, 199.835, 63.614],
        [199.835, 63.614, 207.597, 63.773],
        [207.597, 63.773, 207.637, 55.417],
    ]) {
        railing(x, z, u, v, 0x33_69_4b, 0.533);
    }

    for (const [x, z, h, k] of [
        [172.461, -86.561, 13.821, 6],
        [173.362, -79.001, 11.419, 0],
        [172.882, -69.716, 12.826, 0],
        [172.805, -63.351, 13.474, 6],
        [172.448, -54.304, 14.94, 0],
        [172.568, -40.528, 12.818, 6],
        [174.042, -32.537, 10.872, 0],
        [186.582, -21.549, 13.331, 6],
        [178.189, -19.525, 14.753, 0],
        [177.937, -8.673, 9.582, 0],
        [184.518, -6.783, 13.632, 0],
        [201.614, -92.787, 15.42, 0],
        [203.799, -94.886, 12.392, 6],
        [203.078, -85.714, 14.646, 0],
        [201.573, -77.258, 15.617, 0],
        [204.013, -73.038, 12.932, 0],
        [206.128, -70.044, 15.448, 6],
        [201.282, -68.269, 11.733, 0],
        [206.819, -36.329, 11.349, 0],
        [203.592, -27.143, 15.112, 6],
        [198.114, 4.729, 12.429, 0],
        [197.768, -0.498, 15.149, 6],
        [209.258, 1.113, 10.383, 0],
        [200.532, 10.162, 14.626, 0],
        [206.691, 12.836, 11.438, 6],
        [202.751, 16.393, 10.169, 0],
        [201.333, 54.292, 13.585, 6],
        [204.657, 56.937, 12.722, 0],
        [200.547, 58.258, 14.783, 6],
        [205.697, 61.73, 15.439, 0],
        [202.729, 65.381, 11.009, 0],
        [207.159, 66.92, 12.621, 0],
    ]) {
        tree(x, z, h, k, true);

        if (k === 6) {
            plantedBed(x - 0.321, z + 0.835, 1.144, 2);
        }
    }

    for (let i = 0; i < 18; i++) {
        const z = 4.971 * i - 94.751;

        tree(
            237.197 + 0.032 * z + 0.471 * Math.sin(i),
            z,
            12.439 + 2.665 * Math.sin(z),
            i % 4 ? 0 : 6,
            true,
        );

        if (i % 3 === 1) {
            tree(242.704 + 0.631 * Math.sin(z), z, 12.67 + 2.754 * Math.sin(i), 0, true);
        }
    }

    for (let i = 0; i < 11; i++) {
        const z = 5.644 * i + 6.116;
        tree(236.641 + 1.673 * Math.cos(i), z, 12.474 + 3.348 * Math.sin(z), i % 3 ? 0 : 6, true);
        tree(243.262 + 1.12 * Math.sin(z), z + 1.467, 14.614 + 2.708 * Math.cos(i), 0, true);

        for (let j = 0; j < 4; j++) {
            plantedBed(241.716 + Math.cos(i + j), z + j * 1.394, 1.015 + 0.622 * Math.sin(j), 2);
        }
    }
};
