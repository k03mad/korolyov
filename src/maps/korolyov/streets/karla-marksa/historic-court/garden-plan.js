import {stationYard} from '../station-yard-plan.js';

import {prepareCornerHouses} from './corner-plan.js';
import {prepareCornerGardens} from './corner-yard.js';
import {prepareArchways} from './gate-plan.js';
import {substation} from './substation-plan.js';
import {prepareMarksaVilla} from './villa-plan.js';

export const frontDoors = [-10.716, 5.126];
export const bayCentres = [-8.412, 8.412];

export const placeHistoricCourtCars = (park, frame) => {
    const f = frame(...stationYard);

    for (const [x, z, a] of [
        [194.493, 146.087, 0.012],
        [197.172, 146.16, 3.124],
        [200.015, 146.245, -0.033],
        [202.833, 146.14, 3.158],
        [195.437, 159.764, -1.62],
        [195.344, 162.658, 1.583],
        [192.691, 231.638, 0.013],
        [195.03, 231.591, 3.116],
        [197.411, 231.863, -0.014],
        [194.178, 259.13, 1.556],
        [194.021, 261.942, 1.601],
        [193.938, 265.026, -1.614],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.017, true);
    }
};

const prepareDoorPaths = (cityData, {estate, block, path, glow}, id) => {
    const {f, tree, plantedBed, railing} = estate(id);
    const {l} = cityData.architecture[id];
    const d = l / 2;
    const reach = id === 2437 ? 5.706 : 5.041;

    for (const x of frontDoors) {
        block(f, x, d + 0.482, 1.796, 0.964, 0.179, 'stone');
        path(f, x, d + 1.021, x, d + reach + 1.046, 1.638, 'asphalt');
        glow(f, x + 0.873, d + 0.296, 2.273);
    }

    for (let i = 0; i < 20; i++) {
        const x = -15.364 + 1.607 * i;

        if (frontDoors.every(u => Math.abs(u - x) > 1.72)) {
            plantedBed(x, d + reach - 0.475, 0.973 + 0.276 * Math.cos(i), 2);
        }

        if (id === 2437 || (id === 2438 && i < 6)) {
            plantedBed(x, -d - 1.742, 0.723 + 0.241 * Math.sin(i), 2);
        }
    }

    if (id === 2438) {
        for (const x of bayCentres) {
            block(f, x, -d - 0.374, 3.209, 0.756, 7.351);
        }
    }

    if (id === 2436) {
        for (const [x, u] of [
            [-16.061, -11.877],
            [-9.594, 3.983],
            [6.217, 16.065],
        ]) {
            railing(x, d + 4.016, u, d + 4.016, 0x55_70_58, 0.854, 13);
        }
    }

    for (const x of id === 2437
        ? [-14.381, -1.397, 8.326, 13.512]
        : [-14.689, -6.214, 9.616, 14.1]) {
        tree(x, d + 3.516, 10.893 + 2.158 * Math.sin(x), x > 0 || x < -13 ? 6 : 0, true);
    }
};

export const prepareHistoricCourt = (cityData, helpers) => {
    const {estate, frame, apron, entry} = helpers;
    const {f, tree, plantedBed} = estate(frame(...stationYard));

    for (const id of [2437, 2438, 2436]) {
        prepareDoorPaths(cityData, helpers, id);
    }

    prepareArchways(f, helpers);
    prepareMarksaVilla(cityData, helpers);
    prepareCornerHouses(cityData, helpers);
    prepareCornerGardens(cityData, helpers);
    const [x, z] = substation;
    helpers.block(f, x - 2.769, z - 1.784, 0.383, 1.467, 0.118, 'stone');
    apron(f, x - 2.824, z - 4.702, x + 2.814, z + 3.807, -0.024, cityData.plantingCover);

    for (const bounds of [
        [192.035, 143.283, 205.123, 149.488],
        [191.661, 157.338, 198.423, 164.317],
        [190.899, 227.814, 198.961, 235.066],
        [190.726, 257.361, 197.19, 266.47],
    ]) {
        apron(f, ...bounds, -0.024, cityData.plantingCover);
    }

    for (const [id, side, start, end] of [
        [687, 1, 3.661, 16.57],
        [686, 1, 61.692, 68.432],
        [741, -1, 179.257, 187.034],
        [684, -1, 31.254, 40.643],
    ]) {
        entry(id, side, start, end);
    }

    for (const [u, v, h] of [
        [162.941, 134.154, 14.924],
        [162.034, 151.339, 15.224],
        [161.859, 162.29, 11.67],
        [161.817, 166.773, 14.76],
        [161.684, 185.318, 15.77],
        [161.692, 191.345, 16.527],
        [161.433, 205.737, 13.651],
        [161.217, 212.603, 15.721],
        [161.369, 217.991, 11.911],
        [160.769, 232.296, 15.475],
        [160.853, 242.024, 14.547],
        [159.971, 252.11, 16.81],
        [166.724, 263.946, 14.886],
        [196.869, 168.962, 14.298],
        [202.992, 155.441, 10.694],
        [194.683, 183.596, 16.745],
        [196.093, 208.07, 15.461],
        [202.998, 217.169, 13.161],
        [197.557, 254.977, 13.281],
        [204.631, 257.339, 15.769],
    ]) {
        tree(u, v, h, u > 190 || h > 13.4 ? 6 : 0, true, true);
    }

    for (const v of [179.661, 219.477, 230.833, 270.914]) {
        for (let i = 0; i < 10; i++) {
            plantedBed(
                172.736 + 1.554 * i,
                v + 0.179 * Math.sin(i),
                1.223 + 0.115 * Math.cos(i + v),
                2,
            );
        }
    }
};
