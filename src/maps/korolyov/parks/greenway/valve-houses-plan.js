import {northernValves, vodoprovodnayaPost} from './northern-plots.js';

export const prepareValveHouses = (cityData, {estate, apron: pave, block}) => {
    const cover = new Map();
    cityData.canalCover = cover;
    const apron = (f, x, z, u, v) => pave(f, x, z, u, v, -0.024, cover);

    const post = estate(
        vodoprovodnayaPost.id,
        vodoprovodnayaPost.origin[2] - cityData.architecture[vodoprovodnayaPost.id].a,
    );

    apron(post.f, -1.519, -1.375, 1.581, 2.035);
    const highway = estate(3434, Math.PI);
    apron(highway.f, -12.918, -13.216, 7.982, 15.955);
    apron(highway.f, -0.974, -36.327, 2.814, -13.216);

    for (const {
        origin: [x, z, a],
        radius,
        id,
        height,
    } of northernValves) {
        if (!radius) {
            continue;
        }

        const {f} = estate({x, z, a});
        const isUpper = radius < 6;

        if (isUpper) {
            apron(f, -7.41, -24.735, 7.725, 7.563);
        } else {
            const base = height - 18.752;
            const depth = 1.068 + Math.ceil(base / 0.172) * 0.342;

            for (const s of [-1, 1]) {
                block(f, 0, s * (radius + depth * 0.5), 3.082, depth, base + 0.029);
            }

            apron(f, -11.237, -12.742, 11.237, 12.742);

            if (id === 15_139) {
                apron(f, -7.49, -30.774, 7.236, -12.742);
            } else {
                apron(f, -32.697, -8.756, -11.237, 6.986);
            }
        }
    }

    const forest = estate(673);
    apron(forest.f, -4.631, -4.124, 26.764, 7.898);
    apron(forest.f, 9.374, 7.898, 13.018, 18.647);

    const yard = estate(2728, Math.PI);
    apron(yard.f, -13.549, -6.176, 13.269, 6.389);
    apron(yard.f, -25.118, 6.389, 31.264, 7.888);

    for (const id of [2528, 2988]) {
        const {f} = estate(id, id === 2528 ? 0 : Math.PI);
        apron(f, -16.375, -6.178, -6.736, 6.165);
        apron(f, -6.736, -6.178, 6.372, 6.165);

        if (id === 2988) {
            apron(f, -13.847, 6.165, -10.492, 27.947);
        }
    }
};
