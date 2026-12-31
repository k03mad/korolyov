import {getCourtyardEdgeFrame, createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const institutskaya26ABuildingSpecs = [[1463, [3, 17, 52.791]]];

// the approach continues past the fork on the south side of the block
export const adjustInstitutskaya26AAccess = links => {
    links[304][5].push(-43_180, -16_854, -43_289, -16_855, -43_458, -16_855);
    links[304][6].push(7);
};

export const prepareInstitutskaya26AGrounds = (
    cityData,
    {estate, frame, block, apron, glow, pad, tiles},
) => {
    const area = estate(1463),
        {f} = area;

    for (const [side, x, w] of [
        [4, -0.109, 4.102],
        [6, -5.459, 2.866],
        [7, 0, 3.247],
        [8, 0, 3.247],
        [10, 3.764, 4.021],
    ]) {
        const face = getCourtyardEdgeFrame(frame, cityData.architecture[1463], side);
        block(face, x, 0.92, w, 1.83, 0.548);
    }

    const walk = createPromenadeLayout(cityData, 58_186);

    tiles(
        f,
        [
            [-32.235, -16.43],
            [-32.305, 25.104],
            [-36.414, 25.187],
            [-36.511, -16.755],
        ],
        2,
    );

    tiles(
        f,
        [
            [-22.014, -23.446],
            [34.346, -23.551],
            [34.119, -31.237],
            [-18.813, -31.664],
        ],
        2,
    );

    tiles(
        f,
        [
            [-36.434, -16.623],
            [-18.811, -31.637],
            [-17.171, -24.119],
            [-30.738, -13.331],
        ],
        2,
    );

    apron(f, -17.678, -37.677, 61.533, -31.012);
    apron(f, -27.606, -43.672, 42.629, -35.047);

    pad(
        f,
        1.33,
        -40.93,
        0,
        Array.from('1011110011010011', c => c === '1'),
        2.712,
    );

    apron(f, 36.788, -32.554, 46.488, 2.284);

    tiles(
        f,
        [
            [32.237, -24.074],
            [36.798, -24.267],
            [36.749, -3.248],
            [32.243, -3.262],
        ],
        2,
    );

    tiles(
        f,
        [
            [-34.02, 23.611],
            [-11.925, 23.576],
            [-11.07, 27.635],
            [-34.032, 27.622],
        ],
        2,
    );

    tiles(
        f,
        [
            [-6.423, -6.558],
            [33.024, -6.579],
            [33.942, -2.717],
            [-5.172, -2.685],
        ],
        1,
    );

    for (const [x, z] of [
        [-33.359, 15.683],
        [-31.231, -9.077],
        [-29.116, -20.214],
        [-22.911, -24.053],
        [-7.518, -24.882],
        [9.727, -24.731],
        [27.537, -24.626],
        [33.809, -12.695],
        [17.654, -5.394],
    ]) {
        glow(f, x, z, 3.988);
    }

    for (let i = 0; i < 9; i++) {
        area.plantedBed(-14.026 + i * 4.087, -28.084, 0.827, i % 2 ? 1 : 2);
    }

    walk(f, -17.751, -26.782, 31.983, -26.682, 9);
    walk(f, -35.037, -13.867, -35.194, 23.883, 6);
    walk(f, -3.326, -3.431, 31.964, -3.441, 3);

    pad(
        f,
        -23.267,
        34.523,
        0,
        Array.from('1101010111', t => t === '1'),
        2.674,
    );

    apron(f, -37.421, 31.442, -9.708, 39.662);
};
