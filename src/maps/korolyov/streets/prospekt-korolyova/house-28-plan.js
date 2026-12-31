import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

import {prepareOverpassCourt} from './overpass-court-plan.js';

// each wing has its own bearing along the curve of the Bolshevo overpass
export const getKorolyova28Wings = (frame, building) => {
    const ring = building.loops[0];

    return [
        [8, 12.21, 1, [0]],
        [5, 11.14, 2, [0]],
        [2, 12.74, 3, [-26.354, 0, 26.354]],
        [15, 11.82, 6, [0]],
    ].map(([i, l, first, centers]) => {
        const edge = getCourtyardEdgeFrame(frame, building, i);
        const j = (i * 2 + 2) % ring.length;
        const w = Math.hypot(ring[i * 2] - ring[j], ring[i * 2 + 1] - ring[j + 1]) / 10;
        const f = frame(...edge.at(0, -l / 2), edge.a);
        return {f, w, l, first, centers};
    });
};

export const prepareKorolyova28 = (cityData, kit) => {
    const {estate, block, frame, glow, tiles, path} = kit;
    prepareOverpassCourt(cityData, kit);
    const house = cityData.architecture[5592];

    const ground = frame(0, 0, 0);
    let previous;

    for (const {f, w, l, first, centers} of getKorolyova28Wings(frame, house)) {
        const {tree, bench, plantedBed} = estate(f);
        const front = l / 2;
        const pavement = front + 7.72;
        const start = f.at(-w / 2, pavement);
        const finish = f.at(w / 2, pavement);

        if (previous && first !== 6) {
            path(ground, ...previous, ...start, 1.85, 1);
        }

        path(ground, ...start, ...finish, 1.85, 1);
        previous = finish;

        for (const x of centers) {
            let end = 14.8;

            if (first !== 6) {
                const lane = cityData.plan.near(...f.at(x, pavement), road => road.id === 2248);
                end = 7.72 + lane.dist - lane.road.half + 0.1;
            }

            block(f, x, front + 1.4, 4.94, 2.92, 4.51);
            block(f, x, front + 4.4, 4.73, 3.07, 0.9);
            glow(f, x, front + 3.32, 3.42);

            tiles(
                f,
                [
                    [x - 3, front],
                    [x + 3, front],
                    [x + 3, front + end],
                    [x - 3, front + end],
                ],
                1,
            );

            bench(x - 4.49, front + 6.43);
            tree(x + 7.61, front + 4.41, 12.51, 0);
            plantedBed(x - 5.1, front + 3.56, 1.67);
            plantedBed(x - 6.95, front + 4.56, 1.3);
        }
    }

    const yard = frame(-619.4, -1029.7, 0.32);
    path(yard, -7, 0, 16, 0, 1.61, 1);
    path(yard, 7.51, -29.1, 7.51, 22.3, 1.57, 1);
    const {tree, bench} = estate(yard);
    bench(5.81, -2.34);

    for (const [x, z] of [
        [3, -18],
        [0, -9],
        [10, -12],
        [13, 5],
        [2, 9],
        [1, 15],
    ]) {
        tree(x, z, 10.74 + Math.cos(x), 0);
    }
};
