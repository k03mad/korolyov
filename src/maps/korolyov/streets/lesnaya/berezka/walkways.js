import {stationYard} from '../../karla-marksa/station-yard-plan.js';

const [x, z, a] = stationYard;
const at = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, z + Math.sin(a) * u + Math.cos(a) * v];

export const wicket = 271.62;
export const serviceGate = 289.272;

const route = points => points.flatMap(([u, v]) => at(u, v).map(d => Math.round(d * 10)));

export const alignBerezkaPaths = sides => {
    // один стык у калитки, второй перед воротами у восточного крыла
    const west = [254.418, 165.916];
    const east = [serviceGate, 165.916];
    const turn = [serviceGate, 131.412];

    sides[846][1] = route([
        [wicket, 176.462],
        [wicket, 170.982],
        [wicket, east[1]],
        [wicket, 150.458],
    ]);

    sides[2660][1] = route([east, turn]);

    sides[2661][1] = route([
        east,
        [wicket, east[1]],
        west,
        [253.252, 164.637],
        [253.252, 132.563],
        [254.608, 131.412],
        turn,
    ]);
};

export const substation = [295.218, 184.163];

export const addBerezkaSubstation = add =>
    add({
        origin: [...at(...substation), a],
        loop: [
            [-3.048, -3.479],
            [3.048, -3.479],
            [3.048, 3.479],
            [-3.048, 3.479],
        ],
        kind: 7,
        height: 3.481,
    });
