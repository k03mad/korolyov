import {prepareConstructionSite} from '../../../../city/infrastructure/construction/site-plan.js';
import {rect} from '../../../../core/planar.js';

// the access to the water leaves Kirova between the trees and the worksite wall
export const kirovaExcavation = {
    origin: [343.9, -2286.7, -0.403],
    fences: [
        {
            points: [
                [-15.22, -16.39],
                [-14, -9.6],
                [-14, 20.78],
                [10.63, 20.78],
            ],
            tint: 0x69_4d_45,
            high: 2.08,
        },
        {
            points: [
                [-14, -9.6],
                [5.3, -9.6],
                [5.3, -6.76],
                [10.63, -6.76],
                [10.63, 20.78],
            ],
            slab: true,
            high: 1.04,
        },
    ],
    soil: [
        [-13.8, -9.52, 5.3, 20.78],
        [5.3, -6.68, 10.48, 20.78],
    ],
    machines: [[3.26, 3.98, 0.641]],
    heaps: [[-8.23, 11.38, 0.093, 8.119, 5.374, 1.486]],
};

export const royalEntrance = [197.75, -2320.39, 0.162];

const addVergeGuardrail = cityData => {
    const road = cityData.plan.roads[2717];

    const end = 326.42,
        start = 167.1;

    const steps = Math.ceil((end - start) / 4.59);
    let p = road.at(start, -4.593);

    for (let i = 1; i <= steps; i++) {
        const d = start + ((end - start) * i) / steps;
        const q = road.at(d, -4.593);

        const x = (p.x + q.x) * 0.5,
            z = (p.z + q.z) * 0.5;

        const a = Math.atan2(q.x - p.x, p.z - q.z);
        const len = Math.hypot(q.x - p.x, q.z - p.z);
        const beam = rect(x, z, 0.162, len + 0.067, a);
        const first = cityData.land(p.x, p.z) + road.lift(p.d);
        const last = cityData.land(q.x, q.z) + road.lift(q.d);
        cityData.add(beam, 0.739, 'rail');

        cityData.registry.add('barrier', {
            x,
            z,
            a,
            c: beam.c,
            s: beam.s,
            len,
            side: -1,
            y: (first + last) * 0.5,
            pitch: Math.atan2(last - first, len),
        });

        p = q;
    }
};

export const prepareShapkinFronts = (cityData, helpers) => {
    const {estate, frame, block, glow, pad, tiles} = helpers;

    const {f, tree, plantedBed} = estate({
        x: royalEntrance[0],
        z: royalEntrance[1],
        a: royalEntrance[2],
    });

    for (const s of [-1, 1]) {
        block(f, 12.41 * s, 0, 21.521, 0.142, 1.84, 'rail');
        block(f, 1.71 * s, 0.12, 0.224, 0.24, 3.461, 'rail');
        glow(f, 1.71 * s, 0.15, 3.2);
        tree(s * 5.71, -0.972, 6.158, 4);
        tree(s * 9.942, -1.18, 5.91, 4);
        plantedBed(s * 3.93, -1.11, 1.472, 2);
    }

    block(f, -12.1, -9.68, 11.91, 8.83, 3.48);
    block(f, 15.88, -4.03, 14.36, 5.6, 3.29);

    tiles(
        f,
        [
            [-23.23, -4.16],
            [23.36, -4.16],
            [23.36, 11.74],
            [-23.23, 11.74],
        ],
        'earth',
        -0.054,
    );

    pad(f, -10.303, 9.319, -0.016, [true, false, true, true, true, false], 2.713);
    pad(f, 8.143, 9.201, 0.021, [true, false, true, true], 2.733);
    pad(f, 19.64, 7.333, 0.048, [true, false, true], 2.754);
    helpers.path(f, 0, -11.58, 0, 13.83, 2.283, 2);

    const shop = estate(9022, Math.PI).f;
    block(shop, 3.975, 8.18, 4.217, 2.13, 0.651);
    block(shop, -1.583, 7.982, 7.779, 1.156, 0.583);
    block(shop, -5.956, 8.21, 1.527, 2.116, 0.617);
    block(shop, 17.33, 1.68, 8.62, 4.826, 3.434);
    glow(shop, 4.22, 8.21, 3.29);

    tiles(
        shop,
        [
            [-10, 7.4],
            [23.13, 4.57],
            [22.24, 10.53],
            [15.8, 11.63],
            [-10, 15.94],
        ],
        'earth',
        -0.042,
    );

    pad(shop, 15.489, 8.194, 0.068, [true, true, false], 2.81);
    const scaffold = frame(251.1, -2312.3, -0.157);
    block(scaffold, -0.3, 0, 1.457, 7.874, 3.161, 'rail');
    const bank = estate({x: 0, z: 0, a: 0});
    const road = cityData.plan.roads[2717];

    for (let i = 0; i < 34; i++) {
        const d = 169.2 + i * 4.68;
        const {x, z} = road.at(d, -8.984 - 2.37 * Math.cos(i * 1.659));
        bank.tree(x, z, 11.351 + 3.173 * Math.sin(i), i % 4);
        const row = road.at(d + 2.831, -16.77 - 2.173 * Math.sin(i));
        bank.tree(row.x, row.z, 9.613 + 4.068 * Math.cos(i * 4.36), (i % 3) + 1);
    }

    for (const [x, z] of [
        [244, -2313],
        [239, -2316],
        [231, -2311],
        [289, -2316],
        [298, -2319],
        [305, -2317],
        [315, -2319],
        [340, -2300],
        [345, -2295],
        [365, -2302],
    ]) {
        bank.tree(x, z, 8.983 + 2.134 * Math.cos(x), x % 3);
    }

    addVergeGuardrail(cityData);
    prepareConstructionSite(cityData, helpers, kirovaExcavation);
};
