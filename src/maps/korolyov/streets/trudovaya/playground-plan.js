import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const playOrigin = [-3233.699, -1514.424, 0.013];
export const halfWidth = 10.04;
export const halfDepth = 7.18;

export const playEquipment = [
    ['swings', -6.524, -3.393, 3.862, 1.861, 2.638, 0],
    ['globe', -5.111, 2.582, 2.308, 2.308, 2.536, 0],
    ['ladder', 4.992, -3.677, 5.293, 2.208, 3.702, 0],
    ['towers', 1.027, 3.401, 9.079, 4.621, 3.961, Math.PI],
    ['seesaw', 7.129, 5.402, 3.309, 0.574, 1.218, -0.425],
];

const east = 2.731,
    west = 4.017;

export const playEdges = draw => {
    for (const s of [-1, 1]) {
        const gap = s < 0 ? west : east;
        draw(-halfWidth, s * halfDepth, halfWidth, s * halfDepth);
        draw(s * halfWidth, -halfDepth, s * halfWidth, gap - 1.228);
        draw(s * halfWidth, gap + 1.228, s * halfWidth, halfDepth);
    }
};

export const preparePlayground = (cityData, {estate, frame, block, path, tileArea}) => {
    cityData.replacedFences.add(317);
    const {f, bench} = estate(frame(...playOrigin));
    tileArea(f, -halfWidth, -halfDepth, halfWidth, halfDepth);
    path(f, -21.102, 7.704, -halfWidth, west, 1.918, 1);
    path(f, 11.94, 2.87, halfWidth, east, 1.882, 1);

    for (const [, x, z, w, l, h, a] of playEquipment) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    bench(-5.272, halfDepth - 0.541, Math.PI);
    bench(halfWidth - 0.552, -0.579, Math.PI * 0.5);
    bench(0.457, -halfDepth + 0.531);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.587,
        ),
    );
};
