import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {prepareTsvetaevaCourtyards} from './courtyards-plan.js';
import {
    tsvetaevaParkOrigin,
    tsvetaevaSpotlights,
    tsvetaevaHearthPosition,
    tsvetaevaQuietBenches,
    tsvetaevaFestivalSeats,
    tsvetaevaPoetryStones,
    tsvetaevaMuseumGate,
} from './layout.js';

const {PI} = Math;
const dachas = [5994, 6000, 6001, 6062, 6063, 6065, 6178, 6187];
const singles = [5999, 6002, 6016, 6018, 6020, 6064, 6066, 6067, 6172, 6179, 6195, 6196];
const outbuildings = [6015, 6017, 6019, 6170, 6171, 6188, 6199, 6224];

export const tsvetaevaBuildingSpecs = [
    [6061, [2, 1, 5.697]],
    [6240, [6, 1, 5.948]],
    [5977, [3, 16, 50.407]],
    [5995, [3, 23, 70.92]],
    [6005, [3, 22, 68.01]],
    [6012, [6, 1, 4.657]],
    [6059, [6, 1, 3.728]],
    [6060, [6, 1, 3.54]],
    [6197, [6, 1, 3.28]],
    [6198, [6, 1, 4.157]],
    ...dachas.map(id => [id, [2, 2, 8.514]]),
    ...singles.map(id => [id, [2, 1, 5.513]]),
    ...outbuildings.map(id => [id, [1, 1, 3.236]]),
];

const houseIds = new Set(tsvetaevaBuildingSpecs.map(v => v[0]));

export const prepareTsvetaevaGrounds = (cityData, helpers) => {
    const {estate, frame, block, glow, tiles, path} = helpers;
    const {f, tree, plantedBed, railing} = estate(tsvetaevaParkOrigin);
    const walk = createPromenadeLayout(cityData, 816_492);
    const rand = random(984_871);
    const at = ([x, z, a]) => frame(...f.at(x, z), a);

    const patch = (g, x, z, u, v, k = false, h = -0.017) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    const screen = (rows, tint = 0x32_35_32, h = 1.557, style = 10) => {
        for (let i = 1; i < rows.length; i++) {
            railing(...rows[i - 1], ...rows[i], tint, h, style);
        }
    };

    const sheet = (row, color, h = 1.924) => screen(row, color, h, 17);
    cityData.poetsHouses = houseIds;
    cityData.replacedFences.add(585);

    screen([
        [-36.549, 40.392],
        [-29.96, -50.37],
        [-14.982, -47.91],
    ]);

    screen([
        [-11.891, -47.404],
        [37.33, -39.41],
        [29.59, 49.37],
        [-37.32, 50.36],
        [-36.823, 43.325],
    ]);

    const [x0, z0] = tsvetaevaHearthPosition;
    const rim = (i, r) => [x0 + r * Math.cos((i * PI) / 16), z0 + r * Math.sin((i * PI) / 16)];

    for (let i = 0; i < 32; i++) {
        tiles(f, [rim(i, 0.975), rim(i, 1.968), rim(i + 1, 1.968), rim(i + 1, 0.975)], 2, -0.028);
    }

    for (const arc of tsvetaevaFestivalSeats) {
        for (let i = 1; i < arc.length; i++) {
            const [x, z] = arc[i - 1],
                [u, v] = arc[i];

            const a = Math.atan2(v - z, u - x),
                l = Math.hypot(u - x, v - z);

            const g = at([(x + u) * 0.5, (z + v) * 0.5, a]);
            block(g, 0, -0.074, l + 0.055, 1.836, 1.175, 'rail');
            patch(g, -0.52 * l, -1.22, 0.52 * l, 1.183);
        }
    }

    for (const q of tsvetaevaQuietBenches) {
        const g = at(q);
        patch(g, -1.898, -0.584, 1.902, 1.315);
        block(g, 0, 0, 2.672, 0.53, 0.481, 'rail');
        block(g, 1.653, 0.023, 0.404, 0.412, 0.693, 'rail');
    }

    for (const [x, z, a, k] of tsvetaevaPoetryStones) {
        block(f, x, z, k * 0.921, k * 0.714, k * 0.553, 'wall', a);
    }

    for (const [x, z] of tsvetaevaSpotlights) {
        block(f, x, z, 0.154, 0.164, 3.397, 'rail');
        glow(f, x, z, 3.185, 0xff_e6_b3);
    }

    walk(f, -13.02, -45.844, -11.64, -34.791, 1);
    walk(f, -10.567, -32.793, 13.853, -23.628, 1);
    walk(f, 26.24, -41.657, -25.512, -50.773, 2);
    walk(f, -31.718, -48.136, -38.474, 39.58, 2);

    // the green dacha stands well behind the dark gate lodge
    const d = estate(6061);
    const t = d.f;
    const gate = at(tsvetaevaMuseumGate);

    sheet(
        [
            [-34.438, -61.219],
            [-25, -133.6],
            [10.61, -128.14],
            [-0.5, -55.6],
        ],
        0x78_79_73,
        1.996,
    );

    screen([
        [-26.572, -59.522],
        [-13.154, -57.524],
    ]);

    screen([
        [-10.45, -57.103],
        [-0.5, -55.6],
    ]);

    for (const s of [-1, 1]) {
        block(gate, 1.309 * s, 0, 0.151, 0.16, 2.067, 'rail');
    }

    path(f, -11.723, -57.276, -12.538, -55.194, 2.019, 1);
    path(t, 8.677, 40.49, 8.677, 6.661, 2.029, 1);
    path(t, -13.263, 6.735, 13.225, 6.735, 1.516, 1);

    for (const s of [-1, 1]) {
        path(t, 13.215 * s, 6.747, 13.215 * s, -6.56, 1.551, 1);
        patch(t, 5.615 * s, 4.026, 11.419 * s, 6.977, 2);
        block(t, s * 8.478, 4.846, 4.997, 1.667, 3.469);
        block(t, s * 10.763, -0.462, 2.154, 7.045, 3.664);
    }

    patch(t, -11.671, -6.996, 11.666, -4.087, 2);
    path(t, 8.635, 36.188, -6.203, 36.188, 1.467, 1);
    patch(estate(6240, PI * 0.5).f, -2.61, 4.53, 2.809, 6.899);

    for (const x of [-10.49, 3.299, 14.924]) {
        d.bench(x, 8.531, PI);
    }

    cityData.museumLights = [];

    for (const [x, z] of [
        [6.833, 17.92],
        [6.818, 33.157],
        [10.193, 10.804],
        [-6.928, 7.697],
    ]) {
        block(t, x, z, 0.156, 0.154, 3.397, 'rail');
        glow(t, x, z, 3.189, 0xff_dc_a9);
        cityData.museumLights.push(f.local(...t.at(x, z)));
    }

    glow(f, -29.822, -61.453, 2.81, 0xff_d9_96);
    walk(t, 8.657, 8.623, 8.657, 34.298, 1);

    for (const [x, z, h, k] of [
        [3.317, 12.611, 16.9, 5],
        [-5.327, 11.46, 12, 6],
        [-8.976, 19.341, 16.414, 5],
        [-2.711, 20.422, 17.508, 5],
        [11.663, 18.569, 18.936, 5],
        [11.186, 29.673, 20.944, 5],
        [-9.975, 30.812, 13, 6],
        [1.235, 31.617, 21, 5],
        [4.681, 28.514, 16.217, 5],
        [15.136, -1.268, 18.316, 5],
        [-8.616, -8.332, 13, 0],
        [12.779, -10.247, 17.89, 5],
        [1.112, -11.411, 18.891, 5],
    ]) {
        d.tree(x, z, h, k, true);
    }

    for (let n = 0; n < 41; n++) {
        d.tree(-12 + rand() * 30, -29 + rand() * 18, 10 + rand() * 9, n % 4 ? 5 : 6, true);
    }

    for (let i = 0; i < 12; i++) {
        d.plantedBed(-6.017 + i * 1.03, 5.214, 0.47 + rand() * 0.453, i % 3 ? 2 : 1);
    }

    // keep sight lines under the pines and through each of the two openings
    cityData.poetsLawn = (x, z) => x > 381 && x < 461 && z > -1241 && z < -1053;

    cityData.poetsClearing = (x, z, planted) => {
        if (!cityData.poetsLawn(x, z)) {
            return false;
        }

        const u = x - f.x,
            v = z - f.z;

        if (
            (u - x0) ** 2 + (v - z0) ** 2 < 105.37 ||
            (Math.abs(u + 11.8) < 2.321 && v < -47 && v > -70)
        ) {
            return true;
        }

        return !planted && (v > -52 || (v < -55 && u < 10));
    };

    const grove = [];

    for (let i = 0; i < 354; i++) {
        const x = -35.697 + rand() * 71,
            z = -47.291 + rand() * 95;

        if (x > 35.414 - z * 0.089 || x < -31.922 - z * 0.079 || z < -43.364 + 0.163 * x) {
            continue;
        }

        const [u, v] = f.at(x, z);

        if (
            cityData.foot(u, v, 1.336) ||
            cityData.street(u, v, 2.239) ||
            cityData.poetsClearing(u, v, true)
        ) {
            continue;
        }

        let type;

        if (i % 7 < 5) {
            type = 5;
        } else {
            type = i % 7 === 5 ? 6 : 0;
        }

        const radius = type === 5 ? 3.828 : 5.046;

        if (grove.some(([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < Math.max(radius, r) ** 2)) {
            continue;
        }

        grove.push([x, z, radius]);
        tree(x, z, 10.75 + rand() * 6.732 + (type === 5 ? 4.317 : 0), type, true);
    }

    for (let i = 0; i < 32; i++) {
        plantedBed(-9.627 + i * 1.417, -45.375 + i * 0.23, 0.906 + rand() * 0.499, 2);
    }

    for (let i = 0; i < 21; i++) {
        plantedBed(35.624 - i * 0.16, -36 + i * 1.822, 1.219 + rand() * 0.612, 2);
    }

    prepareTsvetaevaCourtyards(cityData, helpers, {f, tree, rand, patch, screen, sheet, walk});
};
