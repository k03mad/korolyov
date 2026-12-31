import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const crossingByDixy = 245.923;
export const rearDoors = [-40.474, -23.273, -6.122, 10.161, 26.531, 43.062];

export const shopBeds = [
    [-9.396, 12.941, 6.936, 1.256],
    [18.323, 12.684, 12.188, 1.762],
    [36.958, 11.732, 10.421, 1.227],
];

export const orangeSections = [
    [-49.784, -27.989],
    [-24.51, -22.962],
];

// the walk passes between the cooler cages and the first row of cars
export const alignSadovayaShops = sides => {
    sides[958][1].splice(0, 2, -31_007, -16_792, -30_743, -16_762);

    sides[927][1].splice(
        8,
        0,
        -31_007,
        -16_792,
        -31_095,
        -16_017,
        -31_089,
        -15_979,
        -31_119,
        -15_717,
    );
};

const spaceRows = [
    [-57.451, 2.533, -Math.PI * 0.5, [true, true, false, true, true, true, false, true], 2.639],
    [40.693, 19.498, -0.007, [true, false, true, true, true, false, true, true, true], 2.666],
    [56.723, -11.044, 0, [false, true], 2.596],
];

export const placeShopHouseCars = ({architecture}, park, frame) => {
    const b = architecture[2573];
    const f = frame(b.x, b.z, b.a + Math.PI);

    for (const [x, z, a, slots, step] of spaceRows) {
        const row = frame(...f.at(x, z), f.a + a);

        for (const [i, used] of slots.entries()) {
            if (!used) {
                continue;
            }

            const t = (i + 0.5 - slots.length * 0.5) * step;

            park(
                ...row.at(t, 0.07 * Math.sin(t)),
                row.a + (i % 3 ? Math.PI : 0) + 0.031 * Math.cos(i),
                false,
                -0.026,
                true,
            );
        }
    }
};

export const prepareShopHouse = (cityData, helpers) => {
    const {estate, path, glow, block, tileArea, apron, entry, tiles} = helpers;
    const {f, tree, plantedBed} = estate(2573, Math.PI);
    const v = cityData.architecture[2573].l * 0.5;
    const asphalt = (x, z, u, t) => apron(f, x, z, u, t, -0.024, cityData.plantingCover);
    const stroll = createPromenadeLayout(cityData, 1634);

    // the two supermarket porches have different setbacks
    for (const [x, z, w, d, height] of [
        [-26.25, 7.292, 2.139, 1.326, 0.452],
        [-20.695, 7.997, 4.189, 2.726, 0.466],
        [-14.742, 7.413, 2.304, 1.634, 0.423],
        [-5.59, 7.721, 14.618, 2.171, 3.8],
        [-11.958, 9.194, 0.756, 0.807, 1.86],
        [-1.527, 9.82, 5.896, 2.164, 0.439],
        [-6.19, 9.687, 3.435, 1.469, 0.982],
        [23.619, 7.5, 43.8, 1.759, 3.749],
        [6.462, 9.448, 3.672, 2.136, 0.429],
        [11.799, 9.312, 7.034, 1.486, 0.978],
        [30.218, 9.08, 3.275, 1.441, 0.286],
        [47.12, 7.442, 2.795, 1.627, 2.641],
        [53.067, -4.204, 3.229, 5.203, 3.93],
        [52.928, -7.606, 2.149, 1.74, 0.679],
    ]) {
        block(f, x, z, w, d, height);
    }

    for (const [x, z] of [
        [-20.695, 8.52],
        [-14.742, 7.436],
        [-2.462, 9.1],
        [0.021, 9.1],
        [6.462, 9.1],
        [52.928, -7.236],
    ]) {
        glow(f, x, z, 2.785);
    }

    for (const [x, z, w, l] of shopBeds) {
        block(f, x, z, w, l, 0.161, 'rail');
    }

    for (const [u, t] of orangeSections) {
        block(f, (u + t) * 0.5, 12.543, t - u, 0.092, 0.665, 'rail');
    }

    tileArea(f, -51.631, 13.178, 29.272, 17.844);
    tileArea(f, -18.484, v - 0.218, 51.612, 13.255);
    asphalt(-22.914, v - 0.153, -18.472, 13.25);
    tileArea(f, -27.963, v - 0.153, -24.531, 13.263);
    tileArea(f, -26.39, 17.681, -22.566, 22.731);

    for (const side of [-1, 1]) {
        entry(762, side, crossingByDixy - 1.855, crossingByDixy + 1.855);
    }

    stroll(f, -45.14, 15.09, 26.599, 15.073, 6);
    stroll(f, 28.367, 14.426, 48.114, 14.397, 2);

    for (const [x, z] of [
        [-26.25, 8.181],
        [-20.695, 9.616],
        [-14.742, 8.591],
        [-2.462, 11.141],
        [0.021, 11.141],
        [6.462, 10.794],
        [30.218, 10.145],
    ]) {
        path(f, x, z, x, 15.141, 1.596, 2);
    }

    path(f, -24.451, 15.784, -24.444, 21.878, 2.321, 2);
    // two dead-end parking bays, with no through drive at the north end
    entry(762, -1, 205.123, 210.773);
    entry(762, -1, 298.867, 323.651);
    asphalt(-65.228, -9.873, -52.396, 16.573);
    asphalt(-65.115, 16.514, -59.682, 22.706);
    tileArea(f, -59.694, 13.056, -51.588, 17.744);
    asphalt(-54.83, -7.308, -51.394, 13.157);

    tiles(
        f,
        [
            [28.596, 13.147],
            [51.813, 13.162],
            [51.853, 16.671],
            [28.838, 16.947],
        ],
        2,
    );

    asphalt(28.687, 16.631, 52.66, 22.53);
    asphalt(51.478, -13.682, 60.123, 16.675);
    asphalt(52.468, 16.565, 60.015, 21.302);
    asphalt(44.447, -13.239, 51.678, -6.465);
    path(f, 52.928, -8.849, 52.981, -13.865, 1.598, 2);

    // access to the residential stairs runs independently of the shop pavement
    for (const [i, x] of rearDoors.entries()) {
        const edge = -13.514 - 0.019 * x;
        block(f, x, -v - 0.152, 2.309, 0.334, 2.661);
        glow(f, x, -v - 0.647, 2.239);
        path(f, x, -v - 0.38, x, edge, 2.165, 1);

        if (i !== 2 && i !== 3) {
            plantedBed(x - 2.848, -8.116, 1.07, 2, 2.45);
            tree(x - 5.142, -10.387, 11.79 + Math.cos(i) * 2.814, i % 3 ? 2 : 0, true);

            if (i !== 5) {
                tree(x + 4.092, -11.429, 12.258 + Math.sin(i) * 2.367, 0, true);
            }
        }
    }

    asphalt(-10.145, -13.675, 14.681, -v + 0.101);
    path(f, -9.643, -10.872, 14.832, -10.827, 1.833, 1);

    for (const x of [-47.214, -36.896, -32.713, -24.193]) {
        tree(x, 10.671, 13.568 + 2.611 * Math.sin(x), x < -31 ? 0 : 6, true);
        plantedBed(x - 0.318, 10.966, 1.156, 2, 2.649);
    }

    for (const x of [-46.896, -37.586, -17.823, 18.136, 26.821]) {
        tree(x, 19.054, 9.174 + 2.254 * Math.cos(x), x > 10 ? 2 : 0, true);
    }

    tree(-1.22, 18.436, 14.652, 6, true);

    for (const start of [-49.713, -22.13]) {
        for (let i = 0; i < 13; i++) {
            plantedBed(start + i * 1.231, 19.842, 0.923 + 0.072 * Math.sin(i), 2, 1.768);
        }
    }
};
