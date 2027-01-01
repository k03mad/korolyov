import {clamp} from '../../../../core/planar.js';

import {kalininaYard} from './yard-plan.js';

const [X, Z, A] = kalininaYard;
const c = Math.cos(A);
const s = Math.sin(A);
const exitX = -16.836;
const exitZ = 50.48;
export const garagePosition = [X + exitX * c - exitZ * s, Z + exitX * s + exitZ * c, A];
const [garageX, garageZ] = garagePosition;

export const portalWidth = 3.184;
export const portalHalf = 5.173;
export const portalCentre = 3.231;
export const gateDepth = 5.644;
export const wallEdge = 4.168;

export const deckHalfWidth = z =>
    portalHalf - (portalHalf - wallEdge) * clamp((z - 6.182) / 3.719, 0, 1);

const pitch = t => {
    const k = clamp(t, 0, 1);
    return k * k * (3 - 2 * k);
};

// над двумя воротами идёт площадка, в глубине двора она спускается к кольцу
export const deckHeight = z => 3.077 * (1 - pitch((z - 9.857) / 16.944));

// под площадкой остаются два проезда, по бокам идут дорожки на нижнем уровне
export const garageDeckLift = (x, z, level) => {
    if (x < garageX - 10 || x > garageX + 6 || z < garageZ - 1 || z > garageZ + 28) {
        return 0;
    }

    const v = (z - garageZ) * c - (x - garageX) * s;

    if (v < 0 || v > 26.801 || (v < gateDepth + 0.181 && level < 1.823)) {
        return 0;
    }

    const u = (x - garageX) * c + (z - garageZ) * s;
    return Math.abs(u) <= deckHalfWidth(v) ? deckHeight(v) : 0;
};

export const gateRail = [
    [0, 5.173],
    [3.018, 5.173],
    [6.182, 5.173],
    [9.901, 4.168],
    [12.254, 4.168],
    [14.681, 4.168],
    [17.12, 4.168],
    [19.42, 4.168],
    [22.303, 4.168],
    [25.176, 4.168],
    [26.801, 4.168],
];

export const wings = [
    [-16.432, 3.575, -10.141, 1.643, 2.079],
    [-10.141, 1.643, -5.173, 0, 2.593],
    [5.173, 0, 10.614, 0.453, 2.514],
    [10.614, 0.453, 16.182, 0.873, 2.114],
];

export const gateLines = [
    [
        [-16.354, 3.277],
        [-13.117, 2.014],
        [-9.158, 0.183],
        [-6.414, -1.074],
        [-5.459, -1.364],
    ],
    [
        [5.429, -1.637],
        [6.682, -2.923],
        [8.418, -3.872],
        [17.736, -4.417],
        [21.281, -3.497],
        [23.923, -0.014],
        [29.136, 1.486],
        [34.116, 1.782],
    ],
];
