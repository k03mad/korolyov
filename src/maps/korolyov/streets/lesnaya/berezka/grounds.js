import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';
import {stationYard} from '../../karla-marksa/station-yard-plan.js';

import {serviceGate, substation, wicket} from './walkways.js';

export const north = 83.751;
export const south = 170.982;
export const west = 249.778;
export const east = 293.551;

export const frontSections = [
    [west, wicket - 0.652],
    [wicket + 0.652, serviceGate - 2.067],
    [serviceGate + 2.067, east],
];

export const shelters = [
    [255.522, 120.741, -Math.PI * 0.5],
    [286.118, 117.515, Math.PI * 0.5],
];

export const playAreas = [
    [252.446, 93.117, 264.367, 103.428],
    [276.756, 93.873, 288.814, 105.447],
    [252.101, 112.448, 265.432, 126.745],
    [276.026, 111.361, 288.967, 125.945],
];

export const sheds = [
    [265.896, 87.193, 6.712, 3.717],
    [254.169, 168.851, 5.698, 3.271],
];

export const sandboxes = [
    [262.136, 121.231],
    [280.411, 116.485],
];

export const houses = [
    [259.775, 97.163],
    [281.837, 99.343],
];

const prepareGardenFence = ({f, railing}, {block, entry}) => {
    const mesh = (x, z, u, v) => railing(x, z, u, v, 0x34_66_52, 1.869, 12);
    mesh(west, south, 249.2, north);
    mesh(249.2, north, wicket - 1.773, north);
    mesh(wicket + 1.773, north, 293.064, north);
    mesh(293.064, north, east, south);
    mesh(wicket - 1.773, north, wicket + 1.773, north);

    for (const [x, u] of frontSections) {
        mesh(x, south, u, south);
    }

    block(f, wicket, south, 1.304, 0.106, 1.977, 'rail');
    block(f, serviceGate, south, 4.134, 0.115, 1.872, 'rail');
    entry(759, -1, 130.307, 134.445);
};

const prepareDoors = (cityData, {frame, glow, block}) => {
    const wall = i => getCourtyardEdgeFrame(frame, cityData.architecture[2458], i);
    const front = wall(4);
    block(front, 0, 1.006, 4.165, 2.016, 0.466, 'stone');
    glow(front, 0, 0.409, 3.563);
    block(wall(0), 0, 0.562, 2.365, 1.108, 0.313, 'stone');

    for (const s of [-1, 1]) {
        const end = wall(s > 0 ? 2 : 6);
        block(end, s * 1.229, 1.307, 3.83, 2.507, 2.97, 'rail');
        block(end, -s * 1.737, 0.392, 1.511, 0.786, 0.179, 'stone');
    }

    const transformer = getCourtyardEdgeFrame(frame, cityData.architecture[15_190], 0);
    block(transformer, 0, 0.566, 6.377, 1.126, 0.238, 'stone');
};

const preparePlayAreas = (yard, {block, path}) => {
    const {f, tree, plantedBed, bench} = yard;

    for (const [x, z, a] of shelters) {
        block(f, x, z, 7.212, 4.132, 2.72, 'wall', a);
    }

    for (const [x, z, w, d] of sheds) {
        block(f, x, z, w, d, 2.663);
    }

    for (const [x, z] of sandboxes) {
        block(f, x, z, 3.145, 3.145, 0.348, 'rail');
    }

    for (const [x, z] of houses) {
        block(f, x, z, 1.831, 1.647, 2.011);
    }

    for (const [x, z] of [
        [263.107, 101.382],
        [278.475, 102.701],
        [262.543, 114.366],
        [279.071, 122.514],
    ]) {
        bench(x, z);
    }

    path(f, wicket, north + 0.147, wicket, 132.436, 2.024, 'asphalt');
    path(f, wicket, north - 0.148, wicket, 77.28, 1.942, 'asphalt');
    path(f, 253.594, 108.133, 288.568, 108.133, 1.71, 'asphalt');
    path(f, wicket, 96.313, 263.213, 96.313, 1.439, 'asphalt');
    path(f, wicket, 97.273, 278.492, 97.273, 1.472, 'asphalt');
    path(f, wicket, 118.104, 264.433, 117.964, 1.303, 'asphalt');
    path(f, wicket, 118.104, 278.622, 119.733, 1.335, 'asphalt');

    for (const [x, z, h] of [
        [252.761, 88.087, 14.866],
        [260.71, 88.878, 12.784],
        [267.865, 91.913, 14.387],
        [276.12, 88.783, 13.488],
        [282.708, 90.582, 15.446],
        [290.002, 87.652, 12.763],
        [251.115, 103.862, 15.512],
        [263.138, 105.689, 14.877],
        [269.368, 101.127, 9.967],
        [282.514, 110.119, 12.787],
        [291.596, 106.994, 14.356],
        [251.334, 116.105, 9.687],
        [261.615, 110.732, 13.441],
        [267.186, 121.139, 12.777],
        [281.162, 128.423, 14.326],
        [274.648, 123.237, 11.681],
        [275.416, 111.211, 14.608],
        [265.872, 114.113, 11.227],
        [291.419, 121.756, 14.493],
        [256.835, 128.253, 12.991],
        [251.087, 140.113, 11.67],
        [251.127, 154.391, 12.918],
        [291.41, 134.829, 13.628],
        [291.873, 159.894, 11.887],
        [258.246, 168.771, 11.135],
        [285.946, 168.927, 12.667],
    ]) {
        tree(x, z, h);
    }

    for (const x of [266.945, 276.229]) {
        for (let i = 0; i < 9; i++) {
            plantedBed(x, 151.86 + i * 1.417, 0.698, 2);
        }
    }

    for (const x of [269.289, 273.95]) {
        for (let i = 0; i < 4; i++) {
            plantedBed(x, 167.811 + i * 0.7, 1.162, 2);
        }
    }

    for (let i = 0; i < 29; i++) {
        const x = 250.386 + i * 1.477;

        if (Math.abs(x - wicket) > 1.932) {
            plantedBed(x, 82.597, 1.932, 2);
        }
    }
};

const prepareGrove = ({f, tree, plantedBed}, {path}) => {
    const trails = [
        [
            [254.447, 226.782],
            [256.423, 218.615],
            [264.866, 203.559],
            [277.736, 192.966],
            [288.668, 177.871],
        ],
        [
            [287.371, 227.259],
            [286.473, 217.91],
            [284.978, 204.147],
            [277.736, 192.966],
            [273.319, 178.167],
        ],
    ];

    for (const trail of trails) {
        for (let i = 1; i < trail.length; i++) {
            path(f, ...trail[i - 1], ...trail[i], 1.118, 2);
        }
    }

    for (const [x, z, h] of [
        [251.343, 183.768, 14.791],
        [261.57, 187.834, 17.716],
        [265.317, 182.169, 15.881],
        [288.212, 184.775, 15.626],
        [290.579, 187.929, 15.381],
        [290.894, 210.996, 15.135],
        [266.296, 217.409, 13.938],
        [276.828, 219.738, 14.569],
        [250.386, 215.915, 15.221],
    ]) {
        tree(x, z, h);
    }

    for (const [x, z] of [
        [264.163, 192.486],
        [297.614, 193.618],
        [281.951, 211.612],
        [261.383, 217.441],
        [289.376, 214.693],
        [268.613, 184.787],
    ]) {
        plantedBed(x, z, 1.996, 2);
        plantedBed(x + 1.271, z - 0.673, 1.159, 2);
    }
};

export const prepareBerezka = (cityData, helpers) => {
    const {frame, estate, apron, tileArea} = helpers;
    const yard = estate(frame(...stationYard));
    const {f} = yard;
    cityData.replacedFences.add(294);
    prepareGardenFence(yard, helpers);
    prepareDoors(cityData, helpers);
    preparePlayAreas(yard, helpers);
    prepareGrove(yard, helpers);
    tileArea(f, 269.486, 150.369, 273.741, 166.863);
    tileArea(f, wicket - 0.937, 166.856, wicket + 0.937, 174.176);

    for (const x of [261.468, 281.743]) {
        apron(f, x - 4.248, 161.861, x + 4.248, 166.298, -0.024, cityData.plantingCover);
    }

    apron(
        f,
        serviceGate - 2.047,
        164.516,
        serviceGate + 2.047,
        174.936,
        -0.024,
        cityData.plantingCover,
    );

    const [x, z] = substation;
    apron(f, x - 3.195, z - 5.643, x + 3.195, z - 3.483, -0.024, cityData.plantingCover);
};
