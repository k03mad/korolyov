export const rinkFrame = [-2575.27, -1374.66, 1.2799];

export const courtLights = [
    [-24.315, -16.943],
    [-23.259, 19.561],
    [23.177, -16.973],
    [22.957, 18.75],
];

export const shelters = [-9.276, 8.243];
export const baskets = [-13.649, 13.649];
export const cabins = [17.179, 19.636];

// traverse the inner edge clockwise in plan, leaving two gates on the team side
export const rinkBoards = emit => {
    const run = (x, z, u, v) => {
        emit((x + u) / 2, (z + v) / 2, Math.atan2(v - z, u - x), Math.hypot(u - x, v - z));
    };

    run(-23, -14, 23, -14);
    run(29, -8, 29, 8);
    run(23, 14, 21.905, 14);
    run(20.212, 14, -20.212, 14);
    run(-21.905, 14, -23, 14);
    run(-29, 8, -29, -8);

    for (const s of [-1, 1]) {
        for (const e of [-1, 1]) {
            const a = Math.atan2(e, s) - Math.PI / 4;

            const arc = i => [
                s * 23 + 6 * Math.cos(a + (i * Math.PI) / 16),
                e * 8 + 6 * Math.sin(a + (i * Math.PI) / 16),
            ];

            for (let i = 0; i < 8; i++) {
                run(...arc(i), ...arc(i + 1));
            }
        }
    }
};

export const prepareSchoolRink = (cityData, {estate, block, path, apron, pave}) => {
    const [x, z, a] = rinkFrame;
    const {f, tree} = estate({x, z, a});
    const cover = cityData.plantingCover;
    apron(f, -32.691, -15.346, 29.886, 21.514, -0.024, cover);
    apron(f, -10.16, -17.456, 12.611, -15.322, -0.025, cover);
    pave(f, -29.326, -14.339, 29.326, 14.339, 8, cover);
    pave(f, -27.223, 24.413, 7.828, 44.917, 8, cover);
    path(f, -33.278, -16.054, -30.853, 16.086, 2.973);
    path(f, -35.861, -20.627, -33.278, -16.054, 2.788);
    path(f, -29.211, 20.879, -24.056, 23.939, 1.466);
    rinkBoards((u, v, turn, w) => block(f, u, v, w + 0.034, 0.189, 3.407, 'rail', turn));

    for (const [u, v] of courtLights) {
        block(f, u, v, 0.24, 0.239, 12.063, 'metal');
    }

    for (const s of [-1, 1]) {
        block(f, 27.866 * s, 0, 1.236, 3.199, 2.085, 'rail');

        for (const u of baskets) {
            block(f, u, s * 13.837, 0.168, 0.184, 3.819, 'rail');
        }
    }

    block(f, 1.273, -16.091, 20.764, 2.186, 1.739, 'rail');

    for (const u of shelters) {
        block(f, u, 15.872, 7.461, 1.71, 2.174, 'rail');
    }

    for (const v of cabins) {
        block(f, -29.632, v, 5.697, 2.388, 2.769);
    }

    for (const [u, v] of [
        [-25.73, -25.759],
        [-2.814, -24.741],
        [14.58, -24.615],
        [25.472, -21.624],
        [32.318, -11.198],
        [32.494, 3.733],
        [29.882, 18.77],
        [21.769, 37.368],
        [15.42, 46.224],
    ]) {
        tree(u, v, 13.211 + 3.711 * Math.sin(v), u > 20 ? 1 : 6);
    }
};
