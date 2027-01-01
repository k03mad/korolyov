import {addFenceColliders} from '../../buildings/courtyard-layout.js';

import {
    garagePosition,
    gateDepth,
    gateLines,
    gateRail,
    portalCentre,
    portalHalf,
    portalWidth,
    wings,
} from './garage-ramp.js';

export const railBarrier = {x: -0.313, z: 18.815, w: 5.916};
export const doorSwing = 0.243;

export const prepareGarageExits = (cityData, helpers) => {
    const {estate, frame, block, apron, glow, path} = helpers;
    const {f, tree, plantedBed, railing} = estate(frame(...garagePosition));
    const cover = cityData.plantingCover;
    const outer = portalCentre + portalWidth * 0.5;
    const depth = gateDepth + 0.192;
    apron(f, -5.482, -6.918, 5.482, 5.741, -0.024, cover);
    apron(f, -4.009, 8.691, 4.009, 27.736, -0.024, cover);
    block(f, 0, depth * 0.5, portalCentre * 2 - portalWidth, depth, 3.151);
    block(f, 0, gateDepth + 0.584, portalHalf * 2, 1.228, 3.078);

    for (const s of [-1, 1]) {
        block(f, s * (outer + portalHalf) * 0.5, depth * 0.5, portalHalf - outer, depth, 3.198);
        const length = portalWidth * 0.5;

        block(
            f,
            s * (outer + Math.sin(doorSwing) * length * 0.5),
            -Math.cos(doorSwing) * length * 0.5,
            0.091,
            length,
            2.403,
            'rail',
            s * doorSwing,
        );

        glow(f, s * portalCentre, 1.692, 2.434);

        const edge = gateRail.map(([z, x]) => [x * s, z]);
        addFenceColliders(f, block, edge, 1.113);
    }

    for (const [x, z, u, v, h] of wings) {
        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z) + 0.061,
            0.453,
            h,
            'wall',
            Math.atan2(v - z, u - x),
        );
    }

    for (const points of gateLines) {
        for (let i = 1; i < points.length; i++) {
            railing(...points[i - 1], ...points[i], 0x41_60_65, 0.633, 9);
        }
    }

    block(f, railBarrier.x, railBarrier.z, railBarrier.w, 0.092, 0.958, 'rail');
    path(f, 5.808, 1.225, 5.864, 23.172, 1.067, 1);
    path(f, 5.864, 23.172, 5.878, 26.451, 1.071, 1);
    path(f, 5.878, 26.451, 7.812, 28.423, 1.071, 1);
    path(f, -6.097, 4.147, -5.938, 6.426, 1.019, 1);
    path(f, -5.938, 6.426, -5.195, 9.956, 0.934, 1);
    path(f, -5.195, 9.956, -4.917, 20.911, 0.972, 1);
    path(f, -4.917, 20.911, -5.182, 23.671, 0.976, 1);

    for (const [x, z, h, k] of [
        [-20.914, 4.214, 11.331, 6],
        [-8.336, 4.727, 10.489, 0],
        [8.839, 4.671, 11.914, 0],
        [13.691, 3.639, 14.258, 0],
        [19.688, 1.842, 12.475, 6],
        [23.527, 5.433, 14.637, 0],
        [29.481, 3.556, 12.277, 6],
    ]) {
        tree(x, z, h, k, true);
        plantedBed(x + 0.573, z + 0.263, 1.035);
    }

    for (let i = 0; i < 12; i++) {
        plantedBed(7.857 + i * 1.217, -1.691 + 0.492 * Math.cos(i), 1.025, 1);
    }
};
