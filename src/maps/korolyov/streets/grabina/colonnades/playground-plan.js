import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

export const playOrigin = [-3012.13, -1460.28, -0.014];
export const halfWidth = 9.312;
export const halfDepth = 4.841;

export const items = [
    ['swings', 6.184, -2.131, 3.825, 1.897, 2.553, 0],
    ['train', -5.648, 0.358, 3.411, 1.274, 2.166, 0],
    ['towers', 0.471, 0.425, 8.487, 5.454, 3.224, 0],
];

export const playEdges = draw => {
    for (const s of [-1, 1]) {
        draw(-halfWidth, s * halfDepth, halfWidth, s * halfDepth);
        draw(s * halfWidth, -halfDepth, s * halfWidth, 0.53);
        draw(s * halfWidth, 2.622, s * halfWidth, halfDepth);
    }
};

export const preparePlayground = (cityData, {estate, frame, block, apron, path}) => {
    const {f, bench} = estate(frame(...playOrigin));
    apron(f, -halfWidth, -halfDepth, halfWidth, halfDepth, -0.024, cityData.plantingCover);

    for (const [, x, z, w, l, h, a] of items) {
        block(f, x, z, w, l, h, 'rail', a);
    }

    bench(-5.141, 4.234, Math.PI);
    bench(6.141, 4.234, Math.PI);
    bench(-5.141, -4.163);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.774,
        ),
    );

    path(f, -halfWidth, 1.576, -11.637, 2.029, 1.466, 1);
    path(f, -11.637, 2.029, -12.493, 6.122, 1.466, 1);
    path(f, halfWidth, 1.576, 10.891, 1.576, 1.462, 1);
    path(f, 10.891, 1.576, 11.337, 5.896, 1.462, 1);
};
