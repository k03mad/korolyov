import {stationYard} from '../station-yard-plan.js';

import {prepareClinicPlayground} from './playground-plan.js';
import {mural} from './substations-plan.js';
import {prepareClinicGardens} from './yard-plan.js';

const {PI} = Math;
export const clinicDoors = [-7.254, 10.153];
export const canopyPosts = [-9.113, -5.474, -1.993, 1.675, 5.104, 8.516, 11.842];

export const stepsAt = (id, i) => {
    const count = (id === 2407 ? [1, 2, 4, 5] : [6, 4, 3, 1])[i];
    return [count, 1.173 + (count - 1) * 0.306];
};

const preparePortals = (cityData, {estate, block, path, glow}, id) => {
    const {f, plantedBed, tree} = estate(id);
    const {w, l} = cityData.architecture[id];
    const d = l * 0.5;

    for (let i = 0; i < 4; i++) {
        const mid = (w * (i - 1.5)) / 4;
        const [n, end] = stepsAt(id, i);
        const reach = id === 2407 ? 3.462 + 0.273 * i : 4.434 - 0.246 * i;
        block(f, mid, d + end * 0.5, 1.93, end, n * 0.143);
        path(f, mid, d + end + 0.057, mid, d + reach, 1.914, 1);
        glow(f, mid + 0.92, d + 0.272, n * 0.143 + 2.039);

        for (const s of [-1, 1]) {
            for (let j = 0; j < 4; j++) {
                plantedBed(
                    mid + s * (2.63 + 1.567 * j),
                    d + 1.103 + 0.425 * Math.cos(mid + j),
                    0.833 + 0.147 * Math.sin(mid + j),
                    2,
                );
            }

            if ((s === 1 || i % 2 === 1) && id === 2407) {
                tree(
                    mid + s * 4.925,
                    d + 2.377,
                    11.528 + 2.682 * Math.cos(mid + s),
                    i % 2 ? 6 : 0,
                    true,
                );
            }
        }
    }

    if (id === 2407) {
        block(f, -16.83, d + 0.794, 5.462, 1.588, 1.06);
    }
};

const prepareFront = (cityData, {estate, block, apron, glow, path}) => {
    const {f, plantedBed, tree} = estate(2407, PI);
    const {w, l} = cityData.architecture[2407];
    const d = l * 0.5;
    const [main, ramp] = clinicDoors;
    const cover = cityData.plantingCover;
    apron(f, -11.035, d, 13.139, d + 4.613, -0.024, cover);
    block(f, main, d + 0.955, 3.396, 1.91, 0.478);
    block(f, ramp, d + 1.033, 2.822, 2.066, 0.194);
    block(f, -15.483, d + 0.482, 4.362, 0.96, 0.658);

    for (const x of canopyPosts) {
        block(f, x, d + 2.039, 0.083, 0.086, 2.63, 'rail');
    }

    for (const x of [main, ramp]) {
        glow(f, x, d + 0.893, 2.694);
    }

    for (const x of [-10.023, -5.367]) {
        block(f, x, d + 1.864, 0.811, 0.519, 0.378, 'stone');
        plantedBed(x, d + 1.863, 0.462, 2);
    }

    for (const [x, u] of [
        [-5.451, -1.993],
        [-1.126, 4.718],
        [5.803, 8.56],
    ]) {
        block(f, (x + u) / 2, d + 1.235, u - x, 1.615, 0.958, 'rail');
    }

    const width = w * 0.5;
    block(f, width + 0.716, 1.274, 1.432, 1.954, 0.249);
    apron(f, width, -d, width + 2.261, d, -0.024, cover);
    path(f, width + 1.82, d + 0.3, width + 1.82, d + 4.167, 1.307, 1);

    for (const x of [-28.474, -24.149, -20.465, -11.868, 13.981, 18.336, 21.946, 27.086, 30.053]) {
        tree(
            x,
            d + 1.379 + 0.552 * Math.sin(x * 2),
            12.243 + 3.517 * Math.sin(x),
            x < 15 ? 0 : 6,
            true,
        );
    }
};

export const prepareClinicGrounds = (cityData, helpers) => {
    const {estate, block, frame, apron, path} = helpers;
    prepareClinicGardens(cityData, helpers);
    prepareClinicPlayground(cityData, helpers);
    prepareFront(cityData, helpers);

    for (const id of [2407, 2408]) {
        preparePortals(cityData, helpers, id);
    }

    const g = frame(...mural.origin);
    block(g, 0, -6.091, 7.712, 0.896, 0.487, 'metal');

    const {f} = estate(frame(...stationYard));
    const cover = cityData.plantingCover;
    apron(f, 195.709, -25.819, 212.068, -16.117, -0.024, cover);
    apron(f, 216.153, -24.873, 238.381, -16.077, -0.024, cover);
    apron(f, 215.749, -11.144, 238.785, -3.589, -0.024, cover);
    apron(f, 238.316, -16.124, 242.433, -10.004, -0.024, cover);
    path(f, 207.997, -3.227, 211.123, -3.262, 1.155, 1);
};
