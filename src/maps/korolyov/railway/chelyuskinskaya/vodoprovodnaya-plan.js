export const vodoprovodnayaShop = [-3992.73, -3991.06, 0.812];

export const servicePlots = [
    {origin: vodoprovodnayaShop, w: 16.88, l: 20.86, height: 7.593, kind: 5, levels: 2},
    {origin: [-3977.37, -3977.64, 0.812 + Math.PI / 2], w: 31.688, l: 7.824, height: 3.124},
    {origin: [-3962.1, -3994.05, 0.812 + Math.PI / 2], w: 5.678, l: 5.572, height: 2.845},
    {origin: [-3973.47, -3956.65, 0.812], w: 13.487, l: 7.809, height: 2.746},
];

// beyond the road graph, the shop is approached by the lane from the crossing
export const addVodoprovodnayaShops = add => {
    for (const {origin, w, l, height, kind = 2, levels = 1} of servicePlots) {
        const x = w / 2;
        const z = l / 2;

        add({
            origin,
            kind,
            levels,
            height,
            loop: [
                [-x, -z],
                [x, -z],
                [x, z],
                [-x, z],
            ],
        });
    }
};

export const prepareVodoprovodnayaShops = (cityData, {estate, apron, block, glow}) => {
    const [x, z, a] = vodoprovodnayaShop;
    const {f, tree, plantedBed} = estate({x, z, a});
    const pave = (x1, z1, x2, z2) => apron(f, x1, z1, x2, z2, -0.024, cityData.plantingCover);
    pave(-12.069, 8.483, 11.67, 16.517);
    pave(8.265, -18.475, 16.54, 14.285);
    pave(11.733, -28.131, 16.56, -18.113);
    pave(-16.46, 10.48, -9.514, 14.861);
    block(f, 9.938, 2.117, 0.106, 0.106, 3.271, 'rail');
    block(f, 9.982, 12.398, 0.106, 0.106, 3.253, 'rail');
    block(f, -10.193, 12.96, 0.104, 0.104, 3.026, 'rail');
    block(f, 2.788, -13.336, 11.272, 5.812, 3.535);
    block(f, 0, 10.945, 16.899, 1.08, 0.325);
    block(f, 9.122, 8.838, 1.381, 5.516, 0.478);
    block(f, 9.836, 8.727, 0.095, 5.451, 1.108, 'rail');
    block(f, -3.015, 12.491, 2.233, 2.855, 0.407);
    block(f, -7.162, 12.139, 5.623, 1.663, 1.072);
    block(f, 7.079, 14.269, 1.849, 0.751, 0.613, 'rail');
    block(f, -11.944, 13.097, 0.571, 1.81, 1.101, 'rail', 1.362);

    for (const u of [-13.494, -10.575]) {
        block(f, u, 11.747, 0.314, 0.278, 2.36, 'rail');
    }

    for (const u of [-6.9, -2.974, 3.324]) {
        glow(f, u, 11.241, 2.996, 0xff_e5_d1);
    }

    for (const [u, v] of [
        [-16.947, 8.464],
        [-12.951, 4.393],
        [-13.733, -4.679],
        [-12.095, -9.338],
        [-7.071, -16.73],
        [-6.74, -24.352],
        [-1.077, -23.383],
        [2.931, -27.632],
        [6.06, -31.903],
        [9.175, -33.714],
        [16.381, -36.754],
        [23.297, -32.763],
        [27.113, -26.237],
        [29.184, -19.188],
        [30.942, -13.471],
        [-11.353, 21.418],
        [-3.167, 23.521],
        [3.281, 22.641],
        [14.691, 25.39],
        [4.776, -23.495],
        [21.866, 21.466],
        [28.441, 10.652],
        [30.113, 3.275],
        [31.312, -6.199],
    ]) {
        tree(u, v, 14.35 + Math.sin(u * 19.41) * 3.846, v < -1 ? 2 : 1);
    }

    for (const [u, v] of [
        [-14.422, 9.742],
        [-11.873, 8.663],
        [-16.641, 9.931],
        [24.558, 14.242],
        [26.921, 12.11],
        [29.823, 10.413],
    ]) {
        plantedBed(u, v, 1.414, 2);
    }
};
