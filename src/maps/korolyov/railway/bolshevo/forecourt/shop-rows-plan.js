import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const marketWingId = 15_194;

// у смежных торговых рядов разные номера и входы с разных улиц
export const addBolshevoMarketWing = add => {
    add({
        origin: [-474.8, -1414.3],
        loop: [
            [-9.5, -20.6],
            [-3, -23.6],
            [2.3, -22.2],
            [5.6, -15.1],
            [11.3, -18],
            [6.1, -29],
            [9.8, -30.8],
            [10.4, -29.4],
            [21.6, -34.3],
            [25.5, -25.7],
            [22.9, -24.2],
            [29, -11.4],
            [0, 0],
        ],
        height: 4.879,
        street: 'Станционная площадь',
        number: '22',
        entry: [2296, 16.414],
        focus: [-4.817, -10.296],
    });
};

export const bolshevoTerraceTables = [10.516, 14.837];

export const mallEntrances = new Map([
    [0, {offset: -1.435, h: 0.156, w: 2.284}],
    [3, {offset: -1.178, h: 0.167, w: 2.284}],
    [7, {offset: -1.435, h: 0.156, w: 2.235, depth: 1.183}],
    [9, {offset: 1.196, h: 0.43, w: 3.763, depth: 1.503}],
]);

export const prepareBolshevoShopRows = (cityData, {frame, block, glow, apron, tiles}) => {
    const face = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
    const wing = face(marketWingId, 12);
    const kiosk = face(5782, 1);
    const pawn = face(5782, 2);
    const food = face(5710, 1);
    const cover = cityData.plantingCover;

    tiles(
        wing,
        [
            [-13.212, 4.57],
            [11.718, 4.595],
            [11.721, 17.021],
            [-13.331, 14.319],
        ],
        'asphalt',
        -0.016,
        cover,
    );

    apron(food, 11.096, -14.292, 19.722, 5.291, -0.021, cover);
    block(wing, 5.144, 0.611, 3.713, 1.176, 0.18);
    block(wing, -6.653, 0.471, 1.513, 0.881, 0.089);

    for (const x of [-1.226, 0.366, 1.228, 2.067]) {
        block(wing, x, 1.654, 0.552, 0.553, 0.955);
    }

    for (const x of [-3.649, -3.015]) {
        block(wing, x, 0.603, 0.442, 0.436, 0.691);
    }

    glow(wing, 0.641, 2.134, 2.493, 0xff_dc_b5);
    glow(wing, 4.157, 0.816, 2.591, 0xff_ed_d9);
    block(pawn, -1.647, 0.849, 4.023, 1.199, 0.49);

    for (const [x, w, h] of [
        [-7.93, 2.785, 0.395],
        [-0.772, 1.826, 0.396],
        [0.946, 1.526, 0.392],
        [8.129, 2.944, 0.389],
    ]) {
        block(kiosk, x, 0.867, w, 1.199, h);
    }

    for (const x of [11.362, 13.053]) {
        block(kiosk, x, 1.407, 1.739, 0.877, 0.761);
    }

    block(food, -5.133, 1.029, 4.323, 1.473, 0.617);
    block(food, 1.573, 1.112, 3.211, 1.533, 0.615);
    block(food, 7.862, 1.158, 3.727, 1.533, 0.614);
    block(food, 10.407, 0.933, 0.953, 1.295, 2.1);
    block(face(5710, 0), 0.153, 1.029, 4.582, 1.515, 0.568);
    glow(food, -5.131, 0.817, 3.141, 0xff_ed_c9);
    glow(food, 7.86, 0.76, 3.012, 0xff_e9_c8);
};
