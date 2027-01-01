const {PI} = Math;
const wire = 0x40_77_65;
const green = 0x4a_69_57;
export const compressorPod = [6.787, -4.978, 11.739, 2.426, 2.781];
export const cableCabinet = [16.443, -4.038, 1.528, 1.782, 1.819];

export const utilityCabinets = [
    [-9.114, -3.962, 2.668, 1.63, 1.648],
    [-6.052, -0.673, 2.481, 3.126, 2.168],
    [5.134, 1.56, 1.425, 1.139, 2.077],
    [8.111, 1.583, 2.328, 1.376, 1.429],
];

export const placeStationHotelCars = park => {
    for (const [x, a] of [
        [-179.36, 0.017],
        [-174.315, PI - 0.083],
        [-159.87, PI + 0.066],
        [-156.235, 0.073],
    ]) {
        park(x, -1405.238, a, false, -0.028, true);
    }
};

const prepareHotelYard = (cityData, {tiles, apron, frame, estate, entry, glow, pave}) => {
    const f = frame(0, 0);
    const cover = cityData.plantingCover;
    const {railing, plantedBed, tree} = estate(f);
    cityData.plan.roads[2308].vergeCover = cover;
    const street = cityData.plan.roads[2313];
    street.greenRight = [2.6, 119.27];

    street.treeGaps = [
        {side: -1, from: 0, to: 89},
        {side: 1, from: 0, to: 47.164},
    ];

    pave(f, -244.11, -1415.237, -180.611, -1395.133, 2, cover);
    pave(f, -182.819, -1397.403, -139.254, -1394.095, 2, cover);
    apron(f, -184.247, -1409.738, -151.923, -1397.684, -0.029, cover);

    tiles(
        f,
        [
            [-152.673, -1411.893],
            [-136.997, -1404.155],
            [-139.934, -1398.617],
            [-151.766, -1397.703],
        ],
        'asphalt',
        -0.03,
        cover,
    );

    // въезд в ограде со стороны улицы, отдельно калитка к застеклённому входу
    tiles(
        f,
        [
            [-157.175, -1399.173],
            [-150.771, -1399.148],
            [-148.619, -1392.706],
            [-158.366, -1392.878],
        ],
        'asphalt',
        -0.033,
        cover,
    );

    entry(2313, 1, 13.933, 22.335);

    tiles(
        f,
        [
            [-152.634, -1407.645],
            [-146.516, -1404.608],
            [-146.851, -1401.953],
            [-152.636, -1405.192],
        ],
        3,
        -0.022,
        cover,
    );

    tiles(
        f,
        [
            [-146.516, -1404.608],
            [-137.414, -1404.041],
            [-138.053, -1401.314],
            [-146.851, -1401.953],
        ],
        3,
        -0.022,
        cover,
    );

    tiles(
        f,
        [
            [-141.588, -1401.928],
            [-139.911, -1401.865],
            [-140.117, -1394.198],
            [-141.969, -1394.317],
        ],
        3,
        -0.019,
        cover,
    );

    glow(f, -140.641, -1402.598, 2.757, 0xff_e8_b9);

    for (const [x, z, u, v] of [
        [-184.164, -1415.314, -184.112, -1397.552],
        [-184.112, -1397.552, -156.847, -1397.078],
        [-156.847, -1397.078, -156.964, -1399.563],
        [-151.21, -1399.391, -151.158, -1396.98],
        [-151.158, -1396.98, -142.054, -1396.844],
        [-139.823, -1396.82, -138.863, -1398.111],
        [-138.863, -1398.111, -137.724, -1404.175],
    ]) {
        railing(x, z, u, v, wire, 1.669, 12);
    }

    for (let i = 0; i < 17; i++) {
        const x = -241.83 + 3.403 * i;
        const z = -1399.251 + Math.cos(i * 2.15) * 1.272;
        tree(x, z, 10.732 + Math.sin(i * 12.165) * 3.72, i % 4 === 0 ? 0 : 2);

        tree(
            x + Math.cos(i * 4.952),
            z - 6.773,
            13.261 + Math.cos(i * 2.496) * 3.112,
            i % 3 ? 2 : 6,
        );
    }

    for (const [x, z] of [
        [-188.528, -1412.107],
        [-186.056, -1403.004],
        [-186.665, -1398.275],
        [-182.976, -1418.802],
        [-176.173, -1421.891],
        [-168.586, -1422.318],
        [-160.922, -1425.341],
        [-152.288, -1422.611],
        [-145.502, -1421.239],
        [-134.111, -1414.485],
        [-137.509, -1400.165],
        [-147.096, -1398.424],
    ]) {
        tree(x, z, 11.706 + Math.cos(x) * 3.472, 2);
    }

    for (let i = 0; i < 58; i++) {
        const x = -242.616 + i * 1.464;
        plantedBed(x, -1396.766 + Math.cos(i * 2.63) * 0.431, 1.371 + (i % 4) * 0.243);

        if (i < 38) {
            plantedBed(x - 0.381, -1402.787 + Math.cos(i) * 1.585, 2.531 + (i % 2) * 0.512);
        }
    }

    for (const x of [-149.625, -147.613, -145.608, -143.813, -138.672]) {
        plantedBed(x, -1396.558, 2.162 + Math.cos(x) * 0.469, 2, 1.241);
    }
};

const prepareCompressorYard = (cityData, {frame, estate, block, pave, apron, tiles}) => {
    const f = frame(0, 0);
    const cover = cityData.plantingCover;
    const room = estate(5811, PI / 2).f;
    const yard = estate(5810, PI);
    pave(f, -245.822, -1386.628, -142.817, -1371.661, 2, cover);
    apron(room, -4.352, -4.813, 3.792, 4.217, -0.04, cover);

    for (const box of utilityCabinets) {
        block(room, ...box);
    }

    tiles(
        f,
        [
            [-244.991, -1386.659],
            [-229.226, -1386.406],
            [-236.645, -1378.947],
            [-245.17, -1374.137],
        ],
        'earth',
        -0.04,
        cover,
    );

    tiles(
        yard.f,
        [
            [-9.991, -6.167],
            [12.982, -6.167],
            [12.982, 3.614],
            [-9.991, 3.614],
        ],
        'earth',
        -0.039,
        cover,
    );

    block(yard.f, ...compressorPod);
    block(yard.f, ...cableCabinet);

    for (const x of [9.754, 11.988, 14.222]) {
        block(yard.f, x, 0.622, 1.495, 1.495, 4.7);
    }

    block(yard.f, 11.996, -1.741, 5.451, 0.516, 1.116, 'rail');

    for (const edge of [
        [8.381, -2.841, 15.711, -2.841],
        [15.711, -2.841, 15.711, 2.619],
        [15.711, 2.619, 8.381, 2.619],
        [8.381, 2.619, 8.381, -2.841],
    ]) {
        yard.railing(...edge, green, 1.081, 12);
    }
};

export const prepareStationHotelBlock = (cityData, helpers) => {
    prepareHotelYard(cityData, helpers);
    prepareCompressorYard(cityData, helpers);
};
