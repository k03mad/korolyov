export const bolshevoWarehousePosition = [-358.751, -1429.184, -0.141];
export const bolshevoWarehouseDimensions = {r: 9.802, d: 55.744, h: 5.52, soffit: 4.301};

export const bolshevoWarehouseWall = [
    [-55.733, -17.476],
    [-54.021, -29.743],
    [-53.467, -59.352],
    [10.905, -60.459],
    [13.884, -49.142],
];

export const bolshevoPavingPallets = [
    [-17.104, -0.047, 0.489, 1],
    [-15.787, 0.679, 0.514, 1],
    [-12.717, 2.447, 0.122, 1],
];

export const bolshevoConstructionPosts = [
    [-23.74, -6.664, 0.192],
    [-40.537, -24.373, -0.011],
    [15.239, -38.747, 0.106],
];

export const bolshevoLoaderPosition = [-20.737, -5.34, 1.416];

export const addBolshevoMarketPlot = add => {
    const {r, d, h} = bolshevoWarehouseDimensions;

    add({
        origin: bolshevoWarehousePosition,
        loop: [
            [-r, -d],
            [r, -d],
            [r, 0],
            [-r, 0],
        ],
        height: h + 0.129,
        street: 'Станционная площадь',
    });
};

export const prepareBolshevoWarehouseYard = ({
    frame,
    estate,
    tiles,
    lot,
    pad,
    entry,
    glow,
    block,
}) => {
    const f = frame(...bolshevoWarehousePosition),
        {tree, plantedBed} = estate(f);

    lot(f, -21.046, -4.371);
    block(f, -4.475, 1.496, 11.418, 3.126, 0.443);

    for (const [x, z, a, n] of bolshevoPavingPallets) {
        block(f, x, z, 1.468, 1.031, n * 0.841, 'wall', a);
    }

    const [x, z, a] = bolshevoLoaderPosition;
    block(f, x - 0.469 * Math.sin(a), z + 0.469 * Math.cos(a), 2.279, 5.8, 2.994, 'wall', a);
    block(f, x - 2.891 * Math.sin(a), z + 2.891 * Math.cos(a), 2.329, 1.641, 0.984, 'wall', a);
    block(f, -13.534, -18.477, 5.431, 4.894, 1.148);

    for (const [innerX, innerZ] of bolshevoConstructionPosts) {
        block(f, innerX, innerZ, 0.336, 0.332, 8.2, 'pole');
        glow(f, innerX, innerZ, 7.739, 0xd7_e9_f1);
    }

    for (let i = 1; i < bolshevoWarehouseWall.length; i++) {
        const [innerX, innerZ] = bolshevoWarehouseWall[i - 1],
            [u, v] = bolshevoWarehouseWall[i];

        block(
            f,
            (innerX + u) * 0.5,
            (innerZ + v) * 0.5,
            Math.hypot(u - innerX, v - innerZ) + 0.061,
            0.158,
            2.176,
            'rail',
            Math.atan2(v - innerZ, u - innerX),
        );
    }

    tiles(
        f,
        [
            [-53.417, -59.316],
            [13.535, -57.462],
            [14.783, -7.312],
            [-54.47, -5.385],
        ],
        'asphalt',
        -0.041,
    );

    tiles(
        f,
        [
            [-55.772, -21.156],
            [20.302, -19.821],
            [19.675, 11.868],
            [-51.239, 12.611],
        ],
        'asphalt',
        -0.049,
    );

    tiles(
        f,
        [
            [-11.421, -11.262],
            [10.652, -7.342],
            [10.841, 3.559],
            [-12.621, 3.29],
        ],
        2,
        -0.024,
    );

    tiles(
        f,
        [
            [10.045, -53.563],
            [16.695, -53.159],
            [21.035, 10.84],
            [11.467, 10.893],
        ],
        'asphalt',
        -0.035,
    );

    for (const [innerX, innerZ, rot, bays] of [
        [-43.542, 1.528, 0.014, '011100'],
        [-36.415, -14.327, 0.021, '10010010'],
        [-33.842, -31.815, 0.013, '0101100011'],
        [-33.146, -52.373, -0.024, '1011001001'],
    ]) {
        pad(
            f,
            innerX,
            innerZ,
            rot,
            Array.from(bays, n => n === '1'),
            2.86,
        );
    }

    entry(2253, -1, 88.069, 125.746);
    entry(2302, -1, 0.11, 27.638);
    entry(2312, 1, 51.354, 72.845);

    for (const [innerX, innerZ, h] of [
        [-60.313, -49.212, 16.319],
        [-56.925, -31.379, 12.372],
        [-55.574, -51.126, 12.047],
        [-45.697, -61.352, 15.184],
        [-32.407, -62.817, 16.62],
        [-25.671, -62.468, 18.783],
        [-12.056, -61.922, 17.245],
        [1.315, -61.913, 15.121],
        [11.124, -62.115, 17.542],
        [13.872, -52.442, 14.911],
    ]) {
        tree(innerX, innerZ, h, innerX < -51 ? 4 : 2, true);
    }

    for (let i = 0; i < 14; i++) {
        plantedBed(-53.946, -55.339 + i * 2.965, 0.982 + Math.cos(i + 0.556) * 0.231, 2);
    }
};
