import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    cadetsOrigin,
    cadetsRopes,
    cadetsPlayground,
    cadetsTrees,
    cadetsLamps,
    cadetsSigns,
    museumPost,
} from './cadets-layout.js';
import {prepareCityPond} from './city-pond-plan.js';

export const prepareCadetsGrounds = (cityData, helpers) => {
    const {estate, block, glow, hedge, tiles, frame} = helpers;
    const {f, tree, bench} = estate(cadetsOrigin);
    prepareCityPond(cityData, helpers);

    const walk = createPromenadeLayout(cityData, 320_153);
    walk(f, 44.5, -4.3, 6.1, -6.28, 1);
    walk(f, 44.5, 89.41, 44.5, 18.3, 2);
    walk(f, 44.5, -9.41, 44.5, -119.26, 3);
    walk(f, 79.7, -47.5, 119.9, -67.33, 1);

    for (const [x, z, a] of cadetsLamps) {
        const body = block(f, x, z, 0.12, 0.12, 4.623, 'rail', a);

        if (body) {
            glow(f, x - Math.sin(a) * 0.63, z + Math.cos(a) * 0.63, 4.453, 0xff_e8_cb, body);
        }
    }

    for (const [x, z, a] of [...cadetsSigns, museumPost]) {
        block(f, x, z, 0.868, 0.153, 2.067, 'rail', a);
    }

    for (const [x, z, type] of cadetsTrees) {
        const [u, v] = f.at(x, z);

        if (!cityData.street(u, v, 1.984) && !cityData.foot(u, v, 1.681)) {
            tree(x, z, 14.517 + Math.cos(x) * 3.912, type);
        }
    }

    const play = estate(frame(...f.at(...cadetsPlayground), cadetsPlayground[2]));
    const gym = estate(frame(...f.at(...cadetsRopes), cadetsRopes[2]));

    for (const [area, w, l] of [
        [play.f, 6.061, 4.327],
        [gym.f, 5.712, 3.54],
    ]) {
        tiles(
            area,
            [
                [-w, -l],
                [w, -l],
                [w, l],
                [-w, l],
            ],
            false,
            -0.063,
        );
    }

    for (const line of [
        [-6.1, -4.34, 6.1, -4.34],
        [-6.1, 4.34, 6.1, 4.34],
        [-6.1, -4.34, -6.1, 4.34],
        [6.1, -4.34, 6.1, -1.03],
        [6.1, 1.03, 6.1, 4.34],
    ]) {
        play.railing(...line, 0x27_98_64, 0.688, 9);
    }

    block(gym.f, 0, 0.148, 8.35, 2.07, 2.619, 'rail');
    block(play.f, -2.16, -0.571, 5.011, 4.546, 2.884, 'rail');
    block(play.f, 2.341, -0.552, 2.191, 4.472, 2.674, 'rail');
    play.bench(0, 3.47, Math.PI);
    gym.bench(-4.65, 2.721, Math.PI);

    for (const [x, z, a] of [
        [41.81, 31.72, -1.57],
        [47.21, 65.94, 1.57],
        [41.81, -35.61, -1.57],
        [47.21, -93.5, 1.57],
        [48.52, -138.43, 1.57],
        [47.21, -102.52, 1.57],
        [12.33, -2.982, Math.PI],
        [33.852, -7.622, 0],
    ]) {
        bench(x, z, a);
    }

    hedge(f, 41.97, 27.56, 41.97, 13.43, 0.671);
    hedge(f, 47.237, 51.683, 47.237, 85.312, 0.689);
};
