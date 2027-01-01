const {PI} = Math;

export const stationFlats = [
    [2399, [3, 5, 16.036]],
    [2406, [3, 5, 16.036]],
];

// за последним подъездом проезд чуть поворачивает к парковке у торца
export const alignStationFlatsDrive = links => {
    links[653][5].splice(4, 0, -30_738, -11_346, -30_774, -11_206);
    links[653][6] = [0, 4, 5];
};

const pockets = [
    {angle: -1.475, from: -54.213, to: -3.873, back: 8.762, row: 5.921, slots: 17},
    {angle: -1.445, from: -81.123, to: -61.342, back: -10.607, row: -6.61, slots: 6},
];

const houseYard = [-3128.5, -1122.9, 0.129954];

const prepareEntrances = (cityData, {estate, glow, block, path, frame, tileArea}) => {
    for (const [id] of stationFlats) {
        const b = cityData.architecture[id];
        const isAnnex = id === 2406;
        const {f, plantedBed, tree} = estate(id, isAnnex ? 0 : PI);
        const count = isAnnex ? 3 : 4;
        const d = b.l * 0.5;
        const walk = d + (isAnnex ? 2.454 : 4.209);

        if (isAnnex) {
            path(f, -30.241, walk, 29.418, walk, 1.391, 1);
            path(f, -30.241, walk, -30.17, 1.067, 1.38, 1);
            path(f, -30.17, 1.067, -33.62, -2.24, 1.264, 1);
            tree(22.32, -d - 2.471, 14.131, 6, true);
            tree(26.551, -d - 4.226, 12.136, 3, true);
            tree(18.351, -d - 5.351, 9.575, 0, true);
            path(f, 29.418, walk, 29.776, -8.359, 1.307, 1);
        } else {
            path(f, -48.947, walk, 37.628, walk, 1.673, 1);
            const shop = frame(...f.at(-b.w * 0.5, 0), f.a + PI * 0.5);
            block(shop, 0, 0.941, 8.231, 1.889, 1.087, 'rail');
            block(shop, 0.725, 2.904, 3.151, 2.108, 0.696, 'rail');

            for (const x of [-3.236, 3.236]) {
                glow(shop, x, 1.036, 3.317);
            }

            tileArea(shop, -0.931, 3.514, 2.38, 4.047);
            path(shop, 0.724, 4.012, 0.732, 15.331, 3.326, 1);
            path(shop, 0.79, 5.55, 5.439, 6.65, 0.704, 2);
            path(shop, 5.439, 6.65, 11.538, 8.027, 0.761, 2);
        }

        for (let j = 0; j < count; j++) {
            const x = b.w * ((j + 0.5) / count - 0.5);
            block(f, x, d + 0.626, 1.844, 1.244, 0.258);
            path(f, x, d + 1.303, x, walk, 1.951, 1);
            glow(f, x + 0.791, d + 0.51, 2.318);

            for (const s of [-1, 1]) {
                for (let i = 0; i < 4; i++) {
                    plantedBed(
                        x + s * (2.069 + i * 1.249),
                        d + 1.083 + 0.132 * Math.cos(j + i),
                        0.759 + 0.309 * Math.sin(x + i),
                        i % 3,
                    );
                }
            }

            if (!isAnnex) {
                tree(x - 4.116, d + 2.035, 9.636 + Math.cos(x) * 3.264, j % 2 ? 0 : 6, true);
            }
        }
    }
};

const prepareGrove = helpers => {
    const {estate, frame, path} = helpers;
    const {f, tree, plantedBed} = estate(frame(...houseYard));
    // дорожка от торца к тропе между домами
    path(f, -49.728, -6.532, -36.642, -9.491, 0.89, 2);
    path(f, -36.642, -9.491, -10.761, -10.97, 0.768, 2);
    path(f, -10.761, -10.97, 16.394, -9.967, 0.756, 2);
    path(f, 16.394, -9.967, 31.532, -13.707, 0.694, 2);
    path(f, -50.187, -18.454, -39.435, -18.132, 0.764, 2);
    path(f, -39.435, -18.132, -36.642, -9.491, 0.714, 2);

    for (const [x, z, h, k] of [
        [-44.079, -14.016, 13.61, 6],
        [-39.274, -6.569, 14.22, 0],
        [-38.224, 8.271, 11.542, 6],
        [-31.48, -12.969, 12.827, 0],
        [-25.451, -17.171, 14.656, 6],
        [-19.23, -12.715, 13.644, 0],
        [-18.427, -20.3, 9.869, 3],
        [-12.413, -15.483, 8.379, 0],
        [-6.217, -19.795, 14.709, 6],
        [-4.353, -12.947, 11.133, 3],
        [0.412, -24.051, 15.272, 0],
        [4.963, -15.046, 13.684, 0],
        [9.136, -28.973, 14.113, 6],
        [5.136, -36.995, 12, 3],
        [9.736, -42.341, 13.69, 0],
        [5.3, -50.251, 10.687, 6],
        [8.463, -56.026, 15.731, 0],
        [13.736, -61.629, 12.641, 3],
        [18.976, -50.13, 11.243, 0],
        [20.373, -58.428, 13.967, 6],
        [23.264, -43.129, 9.819, 3],
        [12.697, -36.523, 7.154, 0],
        [21.258, -34.457, 16.356, 6],
        [14.787, -26.159, 12.844, 0],
        [24.691, -25.583, 9.936, 3],
        [16.308, -15.97, 15.436, 6],
        [22.869, -10.016, 8.441, 3],
    ]) {
        tree(x, z, h, k, true);

        if (k === 3 || h < 11) {
            plantedBed(x - 0.541, z + 0.634, 1.012 + (h % 1) * 0.612, 2);
        }
    }
};

export const prepareStationFlats = (cityData, helpers) => {
    prepareEntrances(cityData, helpers);
    prepareGrove(helpers);
    const {frame, apron, kerb} = helpers;

    for (const {angle, from, to, back} of pockets) {
        const f = frame(-3068.6, -1188.6, angle);
        const inner = back > 0 ? 2.395 : -1.794;

        apron(
            f,
            from,
            Math.min(inner, back),
            to,
            Math.max(inner, back),
            -0.024,
            cityData.plantingCover,
        );

        const edge = [
            [from, back],
            [to, back],
        ];

        kerb(f, back > 0 ? edge : edge.toReversed(), 1.008);
    }
};

export const placeStationFlatsCars = (park, frame) => {
    for (const {angle, from, row, slots} of pockets) {
        const f = frame(-3068.6, -1188.6, angle);

        for (let i = 0; i < slots; i++) {
            if (slots === 17 && [2, 5, 6, 12].includes(i)) {
                continue;
            }

            park(
                ...f.at(from + 1.972 + i * 2.881 + 0.077 * Math.cos(i), row + 0.146 * Math.sin(i)),
                f.a + (i % 3 ? 0 : PI) + 0.061 * Math.cos(i),
                false,
                -0.018,
                true,
            );
        }
    }
};
