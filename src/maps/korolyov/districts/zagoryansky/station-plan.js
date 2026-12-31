import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {booth, platformWall} from './platform-kiosks.js';
import {prepareSchoolGarden} from './school-garden.js';

const {PI} = Math;
const gray = 0x9d_9b_93;
const brown = 0x74_3c_30;
const green = 0x36_83_62;

const station = ({entry, estate, frame, block, tileArea, glow, pad, apron}) => {
    entry(3048, -1, 15.77, 93.838);
    entry(3131, -1, 9.384, 33.349);
    entry(3132, -1, 16.63, 36.371);
    entry(3134, -1, 4.118, 74.456);
    entry(3138, 1, 190.136, 211.165);
    const f = frame(0, 0);
    const {railing} = estate(f);
    const {f: cabin} = estate(12_432, PI);
    block(cabin, 4.386, 0, 2.439, 3.54, 5.94);
    block(cabin, 1.524, 6.45, 1.264, 5.983, 1.81);
    tileArea(cabin, -4.134, 2.123, 3.723, 12.121);
    const kiosk = frame(...booth);
    block(kiosk, 0, 0, 3.638, 2.543, 2.784);
    block(kiosk, -4.191, 0.191, 3.921, 1.634, 1.188, 'rail');
    glow(kiosk, 0, 1.568, 2.58);

    block(frame(...platformWall), 0, 0, 19.86, 0.231, 2.296, 'rail');
    const square = frame(2946.143, -1347.356, -0.087);
    apron(square, -24.852, -12.734, 19.161, 9.521);
    tileArea(square, -23.28, -17.438, 20.794, -10.604);
    tileArea(square, -10.174, -6.287, 11.548, -4.431);
    const rail = estate(square).railing;
    rail(-9.624, -5.985, 10.227, -5.985, gray, 1.014);
    rail(10.227, -5.985, 10.227, -1.85, gray, 1.014);
    rail(-9.624, -5.985, -9.624, -1.85, gray, 1.014);
    pad(square, 0.287, -1.858, 0, [true, true, false, false, true, false, true], 2.672);
    railing(2965.737, -1350.858, 2965.775, -1343.963, gray, 1.021);
    railing(2960.67, -1336.329, 2947.341, -1335.127, gray, 1.014);
    railing(2966.32, -1336.852, 2974.89, -1337.703, gray, 1.014);
    tileArea(f, 2959.941, -1361.131, 2966.268, -1351.63);
    tileArea(f, 2961.847, -1366.328, 2968.262, -1345.164);
    tileArea(f, 2965.17, -1348.826, 2999.131, -1345.103);
    tileArea(f, 2918.271, -1356.118, 2924.547, -1336.494);
    apron(f, 2997.486, -1355.021, 3022.736, -1335.866);
    pad(f, 3004.639, -1351.409, 0, [true, false, true, false]);
    apron(f, 3021.077, -1358.704, 3050.926, -1346.632);
    const north = frame(3014.597, -1411.246, -0.143);
    apron(north, -61.347, -4.971, 63.691, 6.026);

    for (const x of [-40.531, -13.138, 14.302, 41.747]) {
        pad(north, x, 4.985, 0, [true, false, true, true, false, true, true, false], 2.593);
    }

    const east = frame(3145.483, -1424.577, -0.136);
    apron(east, -62.741, -5.759, 66.147, 5.924);

    for (const x of [-46.728, -19.105, 35.114, 54.005]) {
        pad(east, x, 4.956, 0, [true, false, true, false, true, true], 2.662);
    }

    pad(east, -6.282, -11.526, PI, [true, false, false, true, true, false, true], 2.737);
    apron(east, -16.93, -16.068, 3.8, -7.118);
    const bend = frame(3151.12, -1357.94, 0.119);
    apron(bend, -11.443, -9.115, 11.56, 6.739);
    pad(bend, -1.566, 0.837, 0.137, [false, true, false, true]);
};

const northSquare = (edge, {frame, estate, block, pad, glow, apron, tileArea}) => {
    const f = frame(2893.579, -1419.75, -0.081);
    const {railing} = estate(f);
    apron(f, -35.415, -3.143, 35.037, 6.638);
    pad(f, -17.623, 5.227, 0, [true, true, false, true, false, true, false], 2.742);

    pad(
        f,
        13.745,
        5.919,
        0,
        [false, true, false, true, true, false, true, true, false, true],
        2.713,
    );

    railing(5.016, 8.845, 17.093, 8.273, gray, 0.932);
    const market = edge(14_880, 4);
    glow(market, 6.771, 0.45, 3.015);
    tileArea(market, -9.467, 0.038, 9.416, 3.113);
    const clothing = edge(14_904, 2);
    block(clothing, 0, 2.018, 3.066, 2.229, 2.267, 'rail');
    const appliances = edge(14_882, 3);
    block(appliances, 0, 1.696, 7.953, 3.398, 3.376);
    tileArea(appliances, -4.641, 0.015, 5.696, 5.897);
    glow(appliances, 0, 3.617, 2.157);
    const cafe = edge(14_879, 3);
    apron(cafe, -8.351, 0.09, 7.478, 9.873);
    block(cafe, 2.341, 2.562, 6.471, 2.934, 4.368, 'rail');
    block(cafe, -0.343, 1.112, 3.061, 2.119, 2.873);
    glow(cafe, -4.713, 0.547, 2.711);
    block(edge(14_879, 0), -6.047, 1.103, 4.879, 2.274, 2.662);
    block(edge(14_879, 1), -2.61, 1.458, 6.374, 2.946, 2.952);
    apron(edge(14_879, 0), -13.678, 0.073, 14.523, 8.232);
    const vet = edge(14_881, 4);
    tileArea(vet, -10.177, 0.054, 10.167, 3.226);
    glow(vet, -5.719, 0.319, 2.113);
    estate(vet).bench(-7.849, 0.656);
    const plot = estate(frame(0, 0));
    plot.railing(2932.12, -1452.087, 2928.37, -1431.081, brown, 1.836, 7);
    plot.railing(2881.533, -1464.543, 2909.648, -1466.657, brown, 1.811, 7);
    pad(frame(0, 0), 2900.954, -1461.529, 0.039, [true, false, true, false, true, true]);
};

const southSquare = (edge, {estate, frame, glow, block, pad, apron, tileArea}) => {
    const f = frame(2880.766, -1333.619, -0.143);
    apron(f, -42.331, -4.916, 39.441, 7.726);
    pad(f, -27.254, 4.611, 0, [false, true, true, false, true, true], 2.582);
    pad(f, -5.49, 4.701, 0, [true, false, true, true, false, true, false], 2.645);
    pad(f, 19.996, 5.458, 0, [true, false, true, false, true, true, true, false, true], 2.675);
    const rail = edge(12_497, 2);

    for (const s of [-1, 1]) {
        block(rail, s * 7.186, 0.945, 2.853, 1.872, 3.214);
    }

    const flowers = edge(12_499, 2);
    tileArea(flowers, -10.557, 0.076, 10.633, 2.187);
    glow(flowers, 0.141, 0.174, 3.332);
    const yard = estate(rail);
    yard.railing(-27.112, -11.168, -27.112, -0.222, green, 2.376, 7);
    yard.railing(-27.112, -0.222, -11.191, -0.222, green, 2.376, 7);
    const sellers = edge(14_902, 3);
    block(sellers, -5.636, 1.077, 4.119, 2.121, 2.442, 'rail');
    glow(sellers, 1.597, 0.764, 2.773);
    const facade = edge(14_877, 4);
    tileArea(facade, -9.61, 0.043, 9.615, 5.344);
    block(facade, -0.418, 1.846, 4.301, 3.479, 1.015);

    for (const s of [-1, 1]) {
        block(facade, 0.095 + s * 1.952, 4.175, 0.357, 0.367, 3.97);
    }

    glow(facade, 0.115, 2.614, 3.061);
    tileArea(edge(14_878, 2), -10.764, 0.053, 11.132, 2.739);
    tileArea(edge(14_905, 1), -3.612, 0, 5.261, 2.308);
    tileArea(edge(14_905, 2), -3.644, 0.068, 2.81, 2.941);
    glow(edge(14_878, 2), 7.661, 0.948, 2.453);
};

const pushkina = (edge, {frame, estate, tileArea, apron, glow, block, pad}) => {
    const shop = edge(14_876, 5);
    tileArea(shop, -10.52, 0, 10.713, 4.189);
    block(shop, -0.423, 1.394, 4.017, 2.742, 0.913);
    glow(shop, -0.379, 0.81, 3.286);
    const hot = edge(14_883, 0);
    tileArea(hot, -7.41, 0.054, 8.756, 4.161);
    glow(hot, 4.262, 0.51, 3.018);
    const centre = edge(12_411, 1);
    tileArea(centre, -19.65, 0, 19.947, 5.491);
    block(centre, 0, 1.045, 8.702, 2.143, 0.365);
    block(centre, 6.737, 1.411, 4.823, 1.276, 0.216, 'rail');

    for (let i = -3; i <= 3; i++) {
        block(centre, i * 6.324, 1.749, 0.541, 0.616, 3.869);
    }

    glow(centre, 0, 1.187, 3.018);
    const lot = frame(2914.137, -1300.043, -0.102);
    apron(lot, -18.845, -19.065, 23.088, 17.246);

    for (const x of [-12.673, 9.535]) {
        pad(lot, x, -5.673, PI / 2, [true, false, true, true, false, true, false], 2.423);
    }

    pad(lot, 3.851, 11.798, PI, [true, true, false, true, false, true], 2.692);
    estate(lot).railing(-16.528, -18.273, -16.528, 15.155, brown, 2.133, 7);
    const post = edge(12_248, 0);
    block(post, 0, 1.326, 3.307, 2.711, 0.892);
    tileArea(post, -2.262, 0.065, 2.217, 18.653);
    tileArea(post, -12.973, 2.032, 12.751, 5.413);
    const {tree, bench, railing} = estate(post);
    glow(post, 0, 0.681, 3.025);

    for (const x of [-10.361, -6.718, 7.169, 10.474]) {
        tree(x, 9.436 + 0.413 * Math.sin(x), 12.211, 6);
    }

    for (const x of [-7.187, -4.693, 4.823]) {
        bench(x, 2.441);
    }

    for (const s of [-1, 1]) {
        railing(1.34 * s, 16.186, 18.499 * s, 16.186, 0x27_5d_b6, 1.102);
    }

    apron(post, -25.819, -5.013, -14.442, 18.375);
    pad(post, -18.338, 4.046, PI / 2, [true, false, true], 2.716);
};

export const prepareStationSquare = (cityData, helpers) => {
    const edge = (b, i) => getCourtyardEdgeFrame(helpers.frame, cityData.architecture[b], i);
    prepareSchoolGarden(edge, helpers);
    station(helpers);
    northSquare(edge, helpers);
    southSquare(edge, helpers);
    pushkina(edge, helpers);
};
