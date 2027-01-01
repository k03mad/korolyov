import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';
import {stationYard} from '../../karla-marksa/station-yard-plan.js';

import {prepareFrunzePlayground} from './playground-plan.js';

export const annexWidth = 7.684;
export const annexDepth = 2.415;
export const annexOffset = 0.593;
export const bayHalf = 1.453;
export const bayDepth = 1.044;
export const bevel = 0.967;
export const porchOffset = 10.125;

export const bayCenters = edge => {
    if (edge === 1) {
        return [-10.253, 10.253];
    }

    if (edge === 3) {
        return [-5.633, 5.633];
    }

    return [0];
};

const prepareTerrace = (cityData, {frame, block, glow}) => {
    const house = cityData.architecture[2483];
    const main = getCourtyardEdgeFrame(frame, house, 5);
    const east = getCourtyardEdgeFrame(frame, house, 0);
    block(east, -1.76, 0.483, 1.941, 1.039, 0.436, 'stone');
    const outer = getCourtyardEdgeFrame(frame, house, 4);
    const corner = 15.807 + annexOffset;

    block(
        main,
        corner - annexWidth * 0.5,
        annexDepth * 0.5 + 0.035,
        annexWidth,
        annexDepth + 0.073,
        7.429,
    );

    block(main, corner - annexOffset * 0.5, -1.732, annexOffset, 3.535, 7.429);
    block(main, corner + 0.286, annexDepth - 2.919, 0.571, 1.818, 0.213, 'stone');
    glow(main, corner + 0.198, annexDepth - 2.919, 2.489);
    block(outer, -3.092, 0.437, 5.591, 0.867, 1.211, 'stone');
};

const prepareCourtyardEntrances = (cityData, {frame, glow, block, path}) => {
    const house = cityData.architecture[2527];

    for (let edge = 0; edge < 4; edge++) {
        const f = getCourtyardEdgeFrame(frame, house, edge);

        for (const x of bayCenters(edge)) {
            block(f, x, bayDepth * 0.5 + 0.039, bayHalf * 2, bayDepth + 0.082, house.height);

            for (const s of [-1, 1]) {
                const a = -s * Math.atan2(bayDepth, bevel);

                block(
                    f,
                    x + s * (bayHalf + bevel * 0.5),
                    bayDepth * 0.5,
                    Math.hypot(bevel, bayDepth),
                    0.238,
                    house.height,
                    'wall',
                    a,
                );
            }
        }

        if (edge !== 3) {
            continue;
        }

        for (const s of [-1, 1]) {
            const x = s * porchOffset;
            block(f, x, 0.391, 1.793, 0.782, 0.127, 'stone');
            glow(f, x + 0.766, 0.286, 2.567);
            const end = cityData.plan.roads[760].at(s > 0 ? 54.756 : 34.534);
            path(f, x, 0.947, ...f.local(end.x, end.z), 1.743, 1);
        }
    }
};

const prepareFrontGarden = ({f, tree, plantedBed}, {path}) => {
    path(f, 241.236, 317.247, 288.298, 295.939, 1.098, 2);

    for (const [x, z, h] of [
        [244.119, 282.153, 14.817],
        [247.214, 294.815, 13.418],
        [249.993, 305.326, 13.818],
        [248.231, 313.702, 14.586],
        [254.816, 299.331, 11.991],
        [257.483, 313.446, 13.818],
        [261.515, 299.649, 9.713],
        [275.257, 303.552, 11.445],
        [271.862, 313.364, 12.313],
        [280.163, 308.864, 14.611],
        [282.593, 298.121, 15.194],
        [285.118, 312.996, 13.919],
        [252.788, 277.427, 10.663],
        [266.692, 278.408, 5.619],
        [282.611, 277.683, 11.116],
    ]) {
        tree(x, z, h);
    }

    for (let i = 0; i < 34; i++) {
        const x = 244.516 + i * 1.202;
        const z = 314.537 + (x - 244) * 0.019;
        plantedBed(x, z, 0.952, 2);
    }

    for (const x of [251.636, 260.531, 267.818, 275.472, 281.123]) {
        plantedBed(x, 296.314, 1.348, 2);
    }
};

export const placeFrunzeCourtCars = (park, frame) => {
    const f = frame(...stationYard);

    for (const [x, z, a] of [
        [247.011, 265.576, 0.032],
        [249.864, 265.783, 3.171],
        [263.183, 266.314, 0.041],
        [266.035, 266.318, 3.166],
        [283.492, 267.069, 0.055],
        [318.146, 258.129, 1.563],
        [318.108, 260.874, 1.605],
        [318.136, 266.481, -1.592],
        [318.116, 269.382, 1.559],
        [318.212, 272.18, -1.589],
        [337.533, 234.676, 1.572],
        [337.561, 248.078, -1.568],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.017, true);
    }
};

const prepareParking = (cityData, {f, tree, railing, plantedBed}, {entry, apron}) => {
    for (const [x, z, u, v, id, side, start, end] of [
        [245.358, 262.711, 251.457, 269.497, 760, 1, 61.217, 67.433],
        [261.583, 263.292, 267.654, 269.839, 760, 1, 44.972, 51.097],
        [281.736, 264.019, 285.178, 270.372, 760, 1, 27.529, 30.917],
        [314.048, 256.487, 321.196, 273.927, 735, 1, 110.827, 128.767],
        [330.121, 232.373, 343.418, 250.897, 735, 1, 148.671, 167.711],
    ]) {
        entry(id, side, start, end);
        apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    }

    entry(735, 1, 1.001, 20.217);
    entry(736, 1, 1.431, 14.676);
    railing(321.312, 256.413, 321.312, 273.939, 0x89_94_98, 0.711, 9);
    railing(321.312, 256.413, 337.893, 256.413, 0x89_94_98, 0.711, 9);

    for (const [x, z, h] of [
        [296.781, 232.171, 13.834],
        [304.178, 233.128, 13.437],
        [316.225, 233.059, 11.919],
        [322.129, 233.19, 14.627],
        [306.737, 254.119, 9.643],
        [307.417, 264.863, 8.925],
        [296.081, 267.461, 9.543],
        [321.359, 248.912, 8.313],
    ]) {
        tree(x, z, h);
    }

    for (const x of [299.817, 302.311, 315.38, 319.186, 325.932]) {
        plantedBed(x, 232.834, 1.211, 2);
    }

    for (const z of [248.161, 253.731, 255.946, 261.449, 263.313]) {
        plantedBed(306.323, z, 1.271, 2);
    }
};

export const prepareFrunzeCourt = (cityData, helpers) => {
    const {estate, frame} = helpers;
    const yard = estate(frame(...stationYard));

    // сохраняем прежние отступы для автоматической парковки и посадок на соседних улицах
    for (const id of [689, 690, 723, 735, 741, 760]) {
        const road = cityData.plan.roads[id];

        road.vergeJunctions = road.crosses.map(j => {
            if (j.node.max < 2.55 && j.node.edges.some(e => [690, 723, 735].includes(e.road.id))) {
                return {d: j.d, node: {max: 2.55}};
            }

            return j;
        });
    }

    prepareTerrace(cityData, helpers);
    prepareCourtyardEntrances(cityData, helpers);
    prepareFrontGarden(yard, helpers);
    prepareFrunzePlayground(cityData, yard, helpers);
    prepareParking(cityData, yard, helpers);
};
