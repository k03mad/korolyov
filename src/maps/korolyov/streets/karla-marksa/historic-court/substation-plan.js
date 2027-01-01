import {stationYard} from '../station-yard-plan.js';

const [x, z, a] = stationYard;
export const substation = [194.864, 240.726];
const [u, v] = substation;

export const addHistoricCourtSubstation = add =>
    add({
        origin: [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a), a],
        loop: [
            [-2.597, -3.563],
            [2.597, -3.563],
            [2.597, 3.563],
            [-2.597, 3.563],
        ],
        kind: 7,
        height: 3.631,
    });
