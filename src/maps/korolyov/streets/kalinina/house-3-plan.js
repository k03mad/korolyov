export const pickupStair = {
    x: -15.552,
    width: 3.119,
    height: 0.589,
    depth: 2.926,
    landing: 1.381,
    count: 6,
};

export const coffeeStair = {
    x: 14.624,
    width: 2.741,
    height: 0.786,
    depth: 3.354,
    landing: 1.944,
    count: 5,
};

export const clinicStair = {
    x: 26.073,
    width: 5.872,
    height: 0.808,
    depth: 2.644,
    landing: 1.589,
    count: 4,
};

// у домов 7 и 3 тротуар идёт за газоном непрерывно до проезда к рынку
export const alignKalininaWalk = sides => {
    sides[775][1].splice(
        4,
        4,
        -32_032,
        -9067,
        -32_007,
        -9245,
        -31_990,
        -9279,
        -31_965,
        -9303,
        -31_952,
        -9339,
        -31_940,
        -9410,
        -31_860,
        -10_056,
        -31_840,
        -10_298,
        -31_834,
        -10_351,
        -31_749,
        -11_049,
        -31_749,
        -11_088,
        -31_774,
        -11_110,
    );
};

export const prepareKalinina3Shops = (building, front, helpers) => {
    const {f, block, glow, path, hedge, bench, tree, plantedBed} = helpers;
    const d = building.l * 0.5;

    for (const stair of [pickupStair, coffeeStair, clinicStair]) {
        const {x, width, height, depth} = stair;
        block(f, -x, -d - depth * 0.5, width, depth - 0.037, height);
        path(f, -x, -d - depth - 0.094, -x, front - 0.118, width + 0.234, 1);
    }

    for (const x of [pickupStair.x, coffeeStair.x, clinicStair.x - 1.386, clinicStair.x + 1.386]) {
        glow(f, -x, -d - 0.974, 2.775);
    }

    for (const side of [-1, 1]) {
        block(f, -coffeeStair.x + side * 2.788, -d - 0.599, 2.829, 1.176, 0.896);
    }

    hedge(f, -31.783, -15.661, -29.974, -15.812, 0.679, 3);
    hedge(f, -15.528, -15.74, 4.663, -15.867, 0.698, 11);
    bench(-17.938, front - 1.754, Math.PI);
    bench(21.825, front - 1.705, Math.PI);

    for (const [x, z, h, k] of [
        [-30.727, 9.475, 11.947, 6],
        [-24.657, 10.15, 12.445, 0],
        [-17.782, 10.467, 14.112, 0],
        [-13.462, 10.563, 10.751, 0],
        [-8.911, 10.314, 11.755, 6],
        [-3.158, 9.234, 12.365, 0],
        [0.179, 9.808, 13.553, 6],
        [6.545, 9.79, 11.158, 0],
        [9.939, 10.218, 11.552, 0],
        [20.058, 10.264, 12.261, 6],
        [22.387, 10.276, 12.174, 0],
        [31.518, 9.708, 11.277, 0],
    ]) {
        tree(-x, -z, h, k, true);

        if (Math.abs(x) < 11 || x < -24 || x > 30) {
            plantedBed(-x + 0.126, -z + 0.521, 0.756 + Math.sin(x) * 0.163);
        }
    }
};
