// distances from the barrier at the Grabina end of the west aisle
const origin = [-3462.77, -1470.875, 0.38050638];

const middleRow = [
    [30.167, -124.322],
    [17.768, -124.313],
    [17.46, -230.92],
    [49.34, -232.26],
    [49.396, -216.849],
    [29.157, -216.761],
];

// the old outline enclosed the middle row, the repair shops and the two-storey office
export const getOgonyokOutline = (id, loop) => {
    if (id === 2343) {
        const [x, z, a] = origin;

        return middleRow.flatMap(([u, v]) => [
            Math.round((x + u * Math.cos(a) - v * Math.sin(a)) * 10),
            Math.round((z + v * Math.cos(a) + u * Math.sin(a)) * 10),
        ]);
    }

    // keep the garage doors clear of the alleys and the parking at the hotel
    const shifts =
        id === 2344
            ? [
                  [1, -12, 1],
                  [2, -11, -1],
              ]
            : [
                  [1, -4, -1],
                  [2, -17, -4],
                  [3, -9, -4],
              ];

    for (const [i, x, z] of shifts) {
        loop[i * 2] += x;
        loop[i * 2 + 1] += z;
    }

    return loop;
};

export const addOgonyokPlots = add => {
    add({
        origin,
        loop: [
            [-14.467, -114.968],
            [-7.424, -115.336],
            [-7.384, -99.921],
            [-5.281, -99.913],
            [-4.673, -53.812],
            [-4.594, -0.757],
            [-4.623, 1.099],
            [-11.421, 0.857],
            [-12.435, -55.316],
        ],
        kind: 1,
        height: 3.027,
    });

    add({
        origin,
        loop: [
            [38.038, -208.24],
            [50.388, -208.52],
            [51.318, -124.17],
            [38.331, -124.391],
            [38.392, -136.812],
            [41.986, -136.864],
            [41.939, -142.694],
            [38.253, -142.624],
            [38.212, -182.503],
            [41.554, -182.69],
            [41.53, -195.702],
            [38.113, -195.613],
        ],
        kind: 1,
        height: 3.215,
        street: 'Трудовая улица',
        number: '3 стр. 8',
        entry: [629, 29.529],
        focus: [38.548, -151.685],
    });

    add({
        origin,
        loop: [
            [15.917, -117.112],
            [35.676, -115.111],
            [39.22, -123.126],
            [51.251, -123.069],
            [51.72, -99.77],
            [41.32, -100.45],
            [15.326, -103.528],
        ],
        kind: 1,
        levels: 2,
        height: 5.971,
    });
};

export const addOgonyokAisle = links => {
    const row = links[624];
    row[2] = 32;
    row[6].splice(2, 0, 6);

    links.push([
        0,
        0,
        32,
        1,
        32,
        [
            ...row[5].slice(12, 14),
            -34_292,
            -15_880,
            -34_299,
            -15_910,
            -34_290,
            -15_940,
            -34_130,
            -16_333,
        ],
        [0, 4],
    ]);
};
