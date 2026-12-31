export const hotelYard = [
    [-16.546, 8.243],
    [-0.612, 8.514],
    [0.612, 8.541],
    [21.232, 7.399],
    [21.54, -13.511],
    [9.939, -17.073],
    [6.951, -17.698],
    [5.947, -9.443],
    [-16.521, -7.774],
    [-16.546, 8.243],
];

export const doorOffset = 5.754;
export const bayOffset = 8.697;
export const pavilion = [12.291, -11.347];

export const gardenLamps = [
    [-9.616, -6.075],
    [-2.793, -6.278],
    [6.547, -7.913],
    [8.12, -13.795],
    [16.874, -10.038],
    [17.107, -3.512],
    [17.434, 2.139],
    [19.556, 4.165],
];

export const streetBins = [17.029, 18.661];

export const alignVestaLane = links => {
    const lane = links[631];
    lane[0] = links[575][0];
    lane[2] = 36;
    lane[5].splice(0, 4, -33_930, -15_447, -34_123, -15_519);
};

export const prepareVesta = (
    cityData,
    {estate, frame, block, glow, apron, tiles, tileArea, path, pave},
) => {
    // keep the original kerb line for the trees and the two bays by Grabina
    const street = estate(frame(-3446.569, -1464.546, 0.365574));
    cityData.hotelLane = street.f;
    apron(street.f, -3.773, -34.16, 4.987, 6.712);
    apron(street.f, -4.631, -34.166, -3.767, 1.017, -0.024, cityData.plantingCover);
    pave(street.f, -3.993, -88.71, 3.682, -33.95, 6);
    apron(street.f, -4.631, -93.318, 4.514, -34.139, -0.024, cityData.plantingCover);

    for (const [x, z, h, k] of [
        [5.083, 2.063, 18.271, 6],
        [4.249, -2.364, 15.151, 6],
        [4.152, -6.158, 10.474, 0],
        [5.612, -27.814, 13.037, 0],
        [4.055, -36.939, 12.754, 6],
        [5.712, -43.865, 17.114, 3],
        [5.517, -47.352, 16.254, 0],
        [5.319, -50.233, 11.169, 6],
    ]) {
        street.tree(x, z, h, k, true);
    }

    for (let i = 0; i < 42; i++) {
        const z = 4.717 - i * 1.218;

        if (z < -8 && z > -26) {
            continue;
        }

        const x = z < -26 ? 5.787 : 4.858;
        street.plantedBed(x + 0.181 * Math.sin(i), z, 0.857 + 0.31 * Math.cos(i), i % 3 ? 2 : 3);
    }

    for (let i = 0; i < 9; i++) {
        street.plantedBed(
            -4.192 - i * 0.936,
            2.186 + 0.246 * Math.cos(i),
            0.824 + 0.078 * Math.sin(i),
            3,
        );
    }

    const {f, plantedBed, bench} = estate(2346);
    apron(f, -22.868, -9.327, -15.791, 15.664, -0.024, cityData.plantingCover);
    apron(f, -15.96, 8.514, 21.149, 15.742, -0.024, cityData.plantingCover);

    for (let i = 1; i < hotelYard.length; i++) {
        const [x, z] = hotelYard[i - 1];
        const [u, v] = hotelYard[i];
        const length = Math.hypot(u - x, v - z);

        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            length,
            0.118,
            2.129,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }

    // preserve the ground cover sampled by the rest of the town before paving this yard
    pave(f, -15.828, -6.624, 16.941, -5.011, 7, cityData.plantingCover);
    pave(f, -15.829, 5.032, 15.886, 8.438, 7, cityData.plantingCover);
    pave(f, 15.695, -6.593, 17.116, 7.452, 7, cityData.plantingCover);
    pave(f, 19.628, -12.068, 21.153, 7.209, 7, cityData.plantingCover);
    tileArea(f, -15.829, 5.032, 15.886, 8.438);
    tileArea(f, -15.828, -6.622, 16.941, -5.011);
    tileArea(f, 15.695, -6.593, 17.116, 7.452);
    tileArea(f, 19.628, -12.068, 21.153, 7.209);
    tileArea(f, 17.079, 6.107, 19.774, 7.438);
    tileArea(f, 6.449, -15.731, 7.828, -6.534);

    tiles(
        f,
        [
            [7.754, -15.731],
            [20.229, -12.137],
            [20.036, -10.762],
            [7.451, -14.441],
        ],
        2,
    );

    for (const s of [-1, 1]) {
        block(f, s * bayOffset, 5.622, 3.586, 1.176, 11.195);
        block(f, s * doorOffset, 5.706, 1.895, 1.237, 0.383);
        glow(f, s * doorOffset, 5.876, 2.772);
        path(f, s * doorOffset, 6.432, s * doorOffset, 7.314, 1.518, 3);
        path(f, s * doorOffset, 7.314, 0, 7.326, 1.285, 3);
    }

    path(f, 0, 7.326, 0, 8.247, 1.063, 3);
    path(f, 0, 8.69, 0.041, 10.948, 1.137, 3);
    block(f, 5.346, -5.772, 1.883, 1.307, 0.369);
    glow(f, 5.346, -5.607, 2.716);
    path(f, 5.319, -6.528, 5.321, -7.305, 1.202, 3);
    path(f, 5.321, -7.305, 7.12, -7.279, 1.015, 3);
    path(f, 7.121, -10.902, pavilion[0] - 2.333, pavilion[1], 1.158, 3);
    block(f, ...pavilion, 4.393, 4.394, 3.531, 'wood');
    glow(f, ...pavilion, 2.417, 0xff_dc_92);

    for (const x of streetBins) {
        block(f, x, 8.897, 1.417, 0.985, 1.299, 'rail');
    }

    for (const [x, z] of gardenLamps) {
        block(f, x, z, 0.129, 0.125, 0.819, 'rail');
        glow(f, x, z, 0.764, 0xff_e6_c6);
    }

    bench(18.147, -12.797, 0.271);

    for (let i = 0; i < 12; i++) {
        plantedBed(
            18.329 + Math.sin(i) * 0.314,
            4.951 - i * 1.234,
            0.538 + 0.153 * Math.cos(i),
            i % 3 ? 2 : 3,
        );
    }

    for (let i = 0; i < 16; i++) {
        plantedBed(
            -14.073 + i * 1.234,
            -7.266 - 0.178 * Math.sin(i),
            0.612 + 0.072 * Math.cos(i),
            i % 3 ? 2 : 3,
        );
    }

    for (let i = 0; i < 8; i++) {
        plantedBed(8.628 + i * 1.066, -7.232 - 0.298 * Math.cos(i), 0.532 + 0.169 * Math.cos(i), 2);
    }
};

export const placeVestaCars = (cityData, park) => {
    const f = cityData.hotelLane;

    for (const [i, z] of [
        -7.336, -29.055, -36.338, -46.017, -53.927, -61.446, -69.774, -76.514, -84.617,
    ].entries()) {
        park(
            ...f.at(-3.151 + 0.104 * Math.sin(z), z),
            f.a + (i % 3 ? Math.PI : 0) + 0.017 * Math.cos(z),
            false,
            -0.024,
            true,
        );
    }

    for (const z of [-29.586, -43.127, -51.182, -60.874]) {
        park(...f.at(3.884, z), f.a + Math.PI + 0.013, false, -0.024, true);
    }
};
