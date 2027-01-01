import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const westStep = {x: 0.362, depth: 1.596, w: 2.182};
export const cellarStair = 9.913;

export const masterVestibule = {x: 1.168, w: 2.361, depth: 0.857};
export const masterAnnex = {x: -1.227, w: 3.62, depth: 2.613, height: 2.361};
export const masterBins = [314.257, -86.018, Math.PI - 0.044];
export const masterSkip = [314.217, -83.667, -0.037];

export const masterScreens = [
    [309.972, -84.557, Math.PI * 0.5 - 0.044, 4.925],
    [311.023, -87.062, -0.044, 2.108],
    [311.074, -82.103, -0.044, 2.093],
];

export const prepareMasterCourt = (
    cityData,
    f,
    {frame, block, pave, tileArea, apron, glow, entry},
) => {
    const wall = i => getCourtyardEdgeFrame(frame, cityData.architecture[2530], i);
    const front = wall(2);
    const tower = cityData.architecture[2562];
    const west = getCourtyardEdgeFrame(frame, tower, 2);
    const east = getCourtyardEdgeFrame(frame, tower, 0);
    block(west, westStep.x, westStep.depth / 2, westStep.w, westStep.depth, 0.274);
    block(east, cellarStair, 0.843, 4.087, 1.689, 1.318, 'rail');
    glow(west, westStep.x, 0.788, 3.051, 0xff_e8_c4);
    glow(east, -3.762, 0.745, 2.911, 0xff_e9_c8);

    block(
        wall(0),
        masterAnnex.x,
        masterAnnex.depth / 2,
        masterAnnex.w,
        masterAnnex.depth,
        masterAnnex.height,
    );

    block(wall(4), 0.462, 0.262, 1.56, 0.524, 3.319);
    const {x, w, depth} = masterVestibule;
    block(front, x, depth * 0.5, w, depth, 2.967);

    for (const [side, left, right, width] of [
        [front, -15.949, 15.947, 1.763],
        [wall(3), -7.868, 8.214, 2.67],
    ]) {
        pave(side, left, 0, right, width, 7, cityData.plantingCover);
        tileArea(side, left, 0, right, width);
    }

    glow(wall(3), 7.411, 0.625, 2.777, 0xff_e8_d0);
    glow(wall(1), -6.712, 0.467, 2.312, 0xff_ea_d2);

    entry(743, -1, 205.948, 210.391);
    apron(f, 309.578, -87.506, 317.314, -81.792, -0.024, cityData.plantingCover);
    apron(f, 316.654, -102.943, 319.756, -78.389, -0.024, cityData.plantingCover);
    apron(f, 316.824, -105.854, 329.977, -98.773, -0.024, cityData.plantingCover);
    apron(f, 322.483, -112.817, 335.613, -105.823, -0.024, cityData.plantingCover);
    apron(f, 335.577, -121.114, 338.905, -111.62, -0.024, cityData.plantingCover);
    apron(f, 323.389, -98.816, 329.468, -92.437, -0.024, cityData.plantingCover);
    apron(f, 357.98, -105.884, 367.772, -98.465, -0.024, cityData.plantingCover);
    apron(f, 363.016, -100.602, 367.727, -83.13, -0.024, cityData.plantingCover);

    for (const [u, v, a, span] of masterScreens) {
        block(f, u, v, span, 0.114, 1.819, 'rail', a);
    }

    for (const [[u, v, a], width, l, h] of [
        [masterBins, 4.389, 2.358, 2.516],
        [masterSkip, 3.728, 1.953, 1.353],
    ]) {
        block(f, u, v, width, l, h, 'wall', a);
    }
};

export const placeMasterCars = ({podlipki}, park) => {
    for (const [x, z, a, van] of [
        [323.864, -109.123, 0.077],
        [326.627, -108.593, Math.PI - 0.097, true],
        [329.295, -109.467, -0.028],
        [332.153, -109.105, 0.089],
        [326.133, -94.228, -1.558],
        [325.824, -97.205, 1.493],
        [364.529, -86.516, 0.035],
        [364.29, -92.452, 0.008],
    ]) {
        park(...podlipki.at(x, z), a, false, -0.024, true, van);
    }
};
