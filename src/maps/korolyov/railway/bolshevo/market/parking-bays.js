import {placeDeliveryCars} from './delivery-plan.js';

// за зеброй пять широких мест, дальше обычные ряды вдоль платформы
const parkingRows = [
    [-590.719, -1386.377, 3.068, 3.438, 5, [0, 3, 4]],
    [-607.673, -1385.047, 3.062, 2.742, 23, [2, 5, 11, 13, 16, 19, 21]],
    [-670.789, -1379.961, 3.052, 2.682, 12, [0, 1, 2, 4, 5, 6, 7, 9, 10, 11]],
    [-657.052, -1411.941, 2.476, 3.469, 3, [0, 2]],
    [-666.91, -1399.95, 2.608, 2.773, 3, [1]],
];

export const visitParkingBays = visit => {
    for (const [x, z, a, step, count, gaps] of parkingRows) {
        const c = Math.cos(a),
            s = Math.sin(a);

        for (let i = 0; i < count; i++) {
            const along = i * step;
            visit(x + c * along, z + s * along, a, step, i, !gaps.includes(i));
        }
    }
};

export const placeMarketParkingCars = (park, borders) => {
    visitParkingBays((x, z, a, step, i, used) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        if (!i) {
            borders.push({x: x - 0.5 * step * c, z: z - 0.5 * step * s, c, s, shop: true});
        }

        borders.push({x: x + 0.5 * step * c, z: z + 0.5 * step * s, c, s, shop: true});

        if (used) {
            const turn = Math.cos(x * 11.727) < 0.062 ? Math.PI : 0;
            park(x, z, a + turn + 0.032 * Math.sin(z * 1.27), false, -0.021, true);
        }
    });

    // разгрузка у глухого торца ограды
    park(-662.467, -1390.959, 1.431, false, -0.028, true, true);
    park(-675.485, -1396.185, 0.938, false, -0.022, true);
    placeDeliveryCars(park, borders);
};
