import {stationYard} from '../station-yard-plan.js';

const [x, z, a] = stationYard;

const localPlot = (u, v, w, d, h) => ({
    origin: [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a), a],
    loop: [
        [-w / 2, -d / 2],
        [w / 2, -d / 2],
        [w / 2, d / 2],
        [-w / 2, d / 2],
    ],
    kind: 7,
    height: h,
});

export const mural = localPlot(203.594, 0.735, 8.534, 11.288, 4.729);
export const service = localPlot(251.475, -10.168, 7.212, 9.239, 4.221);

export const addClinicSubstations = add => {
    add(mural);
    add(service);
};
