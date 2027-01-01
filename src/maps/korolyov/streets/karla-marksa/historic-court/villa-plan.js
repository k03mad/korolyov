import {stationYard} from '../station-yard-plan.js';

export const verandaDepth = 1.577;
export const verandaWidth = 4.154;

export const placeVillaCars = (park, frame, first) => {
    const f = frame(...stationYard);

    // первое место взамен парковки вдоль палисадника, остальные добавляем после других дворов
    if (first) {
        park(...f.at(203.17, 185.926), f.a - 1.583, false, -0.017, true);
        return;
    }

    for (const [x, z, a] of [
        [203.194, 180.489, 1.562],
        [203.165, 183.202, -1.544],
        [203.228, 188.642, 1.594],
    ]) {
        park(...f.at(x, z), f.a + a, false, -0.017, true);
    }
};

const garage = [229.315, 220.641];

export const addVillaGarage = add => {
    const [x, z, a] = stationYard;
    const [u, v] = garage;

    add({
        origin: [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a), a],
        loop: [
            [-1.811, -3.129],
            [1.811, -3.129],
            [1.811, 3.129],
            [-1.811, 3.129],
        ],
        kind: 7,
        height: 2.495,
    });
};

export const prepareMarksaVilla = (cityData, helpers) => {
    const {estate, block, path, glow} = helpers;
    const {f, tree, plantedBed, railing} = estate(2435);
    const {w, l} = cityData.architecture[2435];
    const edge = l * 0.5;
    const green = 0x42_66_44;

    const [gx, gz] = garage;
    const yard = helpers.frame(...stationYard);
    const garden = estate(yard);
    garden.tree(198.432, 189.682, 16.193, 0, true, true);
    garden.tree(203.086, 197.903, 15.478, 0, true, true);
    garden.tree(198.238, 207.141, 13.936, 2, true, true);
    helpers.apron(yard, 200.04, 178.452, 206.839, 190.267, -0.024, cityData.plantingCover);

    helpers.apron(
        yard,
        gx - 1.947,
        gz - 3.278,
        gx + 1.972,
        gz + 5.73,
        -0.024,
        cityData.plantingCover,
    );

    helpers.entry(741, 1, 146.83, 150.847);
    helpers.entry(683, -1, 36.374, 48.116);

    block(f, 0, edge + 0.286, 1.996, 0.581, 0.105, 'stone');
    path(f, 0, edge + 0.635, 0, edge + 4.519, 1.787, 'asphalt');
    glow(f, -0.773, edge + 0.373, 2.489);

    for (const s of [-1, 1]) {
        const verge = edge + 2.748;
        const x = s * (w * 0.5 + verandaDepth + 1.635);

        railing(s * 1.157, edge + 0.069, s * 1.157, verge, green, 0.748, 13);
        const corner = 0.448;
        railing(s * 1.157, verge, x - s * corner, verge, green, 0.748, 13);
        railing(x - s * corner, verge, x, verge - corner, green, 0.748, 13);
        railing(x, verge - corner, x, -edge - 0.918, green, 0.748, 13);
        block(f, s * (w + 0.321) * 0.5, edge - verandaWidth * 0.5, 0.321, verandaWidth, 3.874);

        for (let i = 0; i < 9; i++) {
            plantedBed(s * (1.894 + i * 1.257), verge - 0.547, 0.817 + 0.194 * Math.cos(i), 2);
            plantedBed(x - s * 0.674, edge + 1.462 - i * 2.091, 1.102 + 0.211 * Math.sin(i), 2);
        }
    }

    for (let i = 0; i < 5; i++) {
        plantedBed(15.181 + i * 1.235, -3.487, 0.981 + 0.258 * Math.cos(i), 2);
    }

    tree(-3.419, edge + 1.472, 12.821, 6, true, true);
    tree(-8.659, edge + 2.068, 15.284, 6, true, true);
    tree(8.151, edge + 2.139, 14.831, 6, true, true);
    tree(14.947, -edge - 0.94, 12.315, 0, true, true);
    tree(18.61, -edge - 4.39, 14.151, 6, true, true);
    tree(-4.091, -edge - 1.742, 14.347, 0, true, true);
    tree(8.623, -edge - 3.624, 16.74, 0, true, true);
};
