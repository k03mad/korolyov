export const minimarketOrigin = [-2811.745, -1446.42, -1.586];
export const marketCrossing = 122.674;

// keep the open north-east porch out of the solid building footprint
export const addGrabinaMinimarket = add =>
    add({
        origin: minimarketOrigin,
        loop: [
            [-6.211, -3.417],
            [5.886, -3.417],
            [5.886, 1.18],
            [4.328, 1.18],
            [4.328, 3.346],
            [-6.211, 3.346],
        ],
        kind: 5,
        height: 3.863,
        street: 'улица Грабина',
        focus: [4.334, 2.185],
        entry: [574, marketCrossing - 3.77],
    });

export const prepareGrabinaMinimarket = (
    cityData,
    {estate, frame, path, apron, block, glow, entry},
) => {
    const road = cityData.plan.roads[574];
    const p = road.at(marketCrossing);
    const kerb = frame(p.x, p.z, p.a);

    for (const side of [-1, 1]) {
        entry(road.id, side, marketCrossing - 1.833, marketCrossing + 1.833);
        const edge = side * (road.half + road.walk * 0.5);
        apron(kerb, edge - 1.118, -1.873, edge + 1.118, 1.873, -0.027, cityData.plantingCover);
    }

    const f = frame(...minimarketOrigin);
    const {tree, plantedBed} = estate(f);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(5.604, -5.51, 8.514, 6.607);
    pave(-7.277, 3.114, 7.452, 6.771);
    pave(4.291, 1.025, 5.972, 3.565);
    pave(-6.421, -4.257, 7.442, -3.161);

    for (const [x, z, w, l] of [
        [5.995, 3.283, 0.284, 0.362],
        [5.858, 1.143, 0.413, 0.363],
        [4.342, 3.302, 0.258, 0.283],
    ]) {
        block(f, x, z, w, l, 2.252);
    }

    glow(f, 5.549, 2.217, 2.469);
    path(f, -15.954, -4.754, -12.743, -4.684, 2.48);
    path(f, -16.106, 1.94, -12.371, 4.708, 1.58);
    path(f, -12.487, -16.912, -12.691, 15.542, 1.976);
    path(f, -12.655, 4.681, -6.887, 4.98, 2.072);
    path(f, -6.887, 4.98, 7.993, 5.143, 1.937);
    path(f, -12.455, -14.634, -7.143, -14.799, 1.593);
    path(f, -7.143, -14.799, 2.419, -6.736, 1.603);
    path(f, 2.419, -6.736, 6.681, -5.066, 1.604);
    path(f, 6.681, -5.066, 6.938, 5.331, 1.385);
    path(f, -24.899, -4.568, -27.614, -4.834, 1.813);
    path(f, -27.614, -4.834, -27.899, -17.964, 1.426);
    path(f, -27.614, -4.834, -28.267, 26.721, 1.437);
    path(f, -27.614, -4.834, -34.613, -8.963, 1.663);
    path(f, -27.723, -11.525, -44.713, -28.933, 1.514);

    for (const [x, z] of [
        [-8.038, -7.636],
        [-7.964, -1.967],
        [-7.964, 1.272],
        [-8.26, 9.52],
        [-5.131, 13.647],
        [-2.054, 9.991],
        [3.658, 15.117],
        [-4.897, -9.141],
        [-2.761, -13.712],
        [5.45, -13.454],
        [-14.64, -11.16],
        [-14.969, 10.856],
        [-31.266, -13.639],
        [-30.615, 21.384],
    ]) {
        tree(x, z, 10.025 + 3.592 * Math.sin(z * 1.397), Math.cos(x * 1.54) > 0.166 ? 6 : 0);
    }

    for (const [x, z] of [
        [-7.811, -6.117],
        [-7.312, -0.603],
        [-8.271, 1.017],
        [-8.164, 7.237],
        [-7.309, 9.962],
        [-4.126, 12.359],
        [1.672, 8.852],
        [2.726, 11.948],
        [-4.21, -8.312],
        [-2.3, -7.294],
        [3.087, -11.631],
        [-7.363, -12.643],
    ]) {
        plantedBed(x, z, 1.57 + 0.32 * Math.cos(z), 2, 1.47);
    }
};
