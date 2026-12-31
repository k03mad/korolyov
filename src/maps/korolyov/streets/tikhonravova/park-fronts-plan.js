import {getCourtyardEdgeFrame, addFenceColliders} from '../../buildings/courtyard-layout.js';

export const cadetsBoundary = [
    [
        [64.51, 115.07],
        [65.39, 90.13],
        [62.18, 65.53],
        [61.47, 44.82],
        [65.38, 29.03],
        [119.92, -21.96],
        [131.43, -34.16],
    ],
    [
        [64.51, 115.07],
        [77.27, 115.62],
    ],
    [
        [82.733, 115.92],
        [96.23, 116.41],
        [119.431, 114.786],
    ],
];

export const prepareParkFronts = (cityData, {estate, block, pad, pave, glow, path, frame}) => {
    const {f, railing, plantedBed, bench} = estate(3979, Math.PI * 0.5);
    const iron = 0x44_47_46;
    pave(f, -11.378, 18.593, 23.34, 42.33, 6);
    path(f, -10.492, 27.113, 1.547, 20.06, 2.067, 1);
    pad(f, 17.521, 23.932, 0, [1, 1, 1, 1, 1]);
    pad(f, 8.52, 38.882, Math.PI, [1, 1, 1, 1, 1, 1, 1, 1]);

    for (const [x, z, u, v] of [
        [-10.163, 19.37, -10.163, 23.87],
        [-10.163, 31.12, -10.163, 42.39],
        [-10.163, 42.39, 24.49, 42.39],
        [24.49, 42.39, 24.49, -21.261],
        [24.49, -21.261, -10.041, -21.261],
    ]) {
        railing(x, z, u, v, iron, 1.976, 13);
    }

    bench(5.831, 19.971, 0.038);

    for (const x of [-7.717, 8.531]) {
        plantedBed(x, 20.274, 0.914, 3);
    }

    glow(f, 1.625, 19.82, 3.319);
    const lot = estate({x: -2080.13, z: -2756.217, a: 0.034});
    pave(lot.f, -15.483, -12.63, 15.941, 11.632, 6);

    for (const s of [-1, 1]) {
        pad(lot.f, 0, s * 7.82, s === 1 ? Math.PI : 0, [1, 1, 1, 1, 1, 1, 1, 1]);
    }

    lot.railing(-15.27, 11.622, 15.85, 11.622, iron, 1.837, 13);
    lot.railing(15.85, 11.622, 15.85, 1.79, iron, 1.837, 13);
    lot.railing(15.85, -3.18, 15.85, -12.532, iron, 1.837, 13);

    const museum = estate(3970);
    block(museum.f, 0, 6.852, 4.817, 4.647, 1.076);
    glow(museum.f, -0.241, 5.138, 3.117);

    for (const x of [-6.427, -3.581, 5.031, 9.276]) {
        museum.tree(x, 9.26 + Math.sin(x) * 1.51, 16.807 + Math.sin(x) * 1.527, 3);
    }

    const shop = estate(3872);
    pave(shop.f, -5.061, -5.136, 5.731, 7.061);
    block(shop.f, 0, 4.952, 2.861, 1.738, 0.285);
    glow(shop.f, 0, 4.798, 3.121);
    glow(shop.f, 5.013, -2.047, 2.977);

    const wall = getCourtyardEdgeFrame(frame, cityData.architecture[3895], 19);
    block(wall, 0, 2.023, 18.212, 4.273, 6.251);

    const street = estate({x: -2000, z: -2750, a: 0});

    for (const line of cadetsBoundary) {
        addFenceColliders(street.f, block, line, 2.316);
    }

    block(street.f, 79.983, 115.776, 5.55, 0.219, 2.041, 'rail', 0.052);
    pave(street.f, 60.917, 95.26, 72.382, 115.281, 6);
    pave(street.f, 31.417, 115.162, 53.01, 124.426, 6);
    pave(street.f, 64.64, 116.01, 86.22, 124.835, 6);
};
