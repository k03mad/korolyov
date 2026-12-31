import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

import {barrier, pipes} from './approach-fittings.js';
import {
    entranceArch,
    extension,
    northWing,
    hut,
    tower,
    outerEntry,
    sportEntrance,
} from './approach.js';
import {bins, courtyardDoors, slide} from './courtyard.js';
import {vestibule} from './office.js';

const street = (edge, {frame, estate, block, glow, pad, tileArea, apron}) => {
    const f = edge(9185, 3);
    const {tree, plantedBed} = estate(f);

    for (const s of [-1, 1]) {
        const x = s * outerEntry;
        apron(f, x - 5.658, 0, x + 6.164, 12.875);
        block(f, x, 1.083, 4.889, 2.246, 7.63);
        block(f, x, 2.562, 2.014, 0.799, 0.181);
        glow(f, x, 3.257, 2.645);
    }

    block(f, sportEntrance, 0.177, 18.798, 0.461, 3.842);
    glow(f, sportEntrance, 0.683, 3.662);
    tileArea(f, sportEntrance - 1.42, 0.174, sportEntrance + 1.415, 6.675);
    tileArea(f, -29.754, 4.522, 29.984, 6.361);
    pad(f, -28.954, 4.769, 1.557, [true, false, true]);

    for (const x of [-18.57, -13.913, -9.736, -4.51, 0.2, 5.884, 15.18, 19.146]) {
        tree(x, 8.666 + Math.cos(x) * 1.087, 11.169 + 5.33 * Math.abs(Math.sin(x)), 2, false, true);

        if (x > 0) {
            plantedBed(x, 1.543, 1.213, 1);
        }
    }

    const arch = frame(...entranceArch);
    apron(arch, -9.648, -4.486, 10.261, 8.576);

    for (const x of [-8.477, -1.364, 8.314]) {
        block(arch, x, 0, 1.19, 6.735, 4.563);
    }

    const rear = edge(9185, 1);
    apron(rear, -26.136, 0.051, -1.221, 24.136);
    pad(rear, -17.628, 3.736, 0, [false, true, false, true], 2.587);
    const centre = edge(9172, 7);
    tileArea(centre, -1.412, 0, 1.868, 4.11);
    block(centre, -0.422, 0.712, 2.302, 1.193, 0.231);
    glow(centre, -0.473, 0.773, 2.827);
    const east = edge(9170, 1);
    block(east, 11.977, 1.626, 3.49, 2.451, 2.323);
    apron(east, -16.278, 0, 16.116, 7.136);
};

const courts = (edge, {frame, estate, apron, block, pad, pave, glow}) => {
    const front = edge(9169, 1);
    apron(front, -29.755, 0.114, 31.742, 5.946);
    apron(front, -30.817, 4.873, -19.031, 15.486);
    apron(front, 10.269, 4.915, 18.835, 16.637);
    apron(front, 0.498, 15.449, 28.599, 20.843);
    pad(front, -23.468, 9.183, Math.PI, [true, false, true]);

    for (const x of courtyardDoors) {
        block(front, x, 1.133, 3.526, 2.257, 3.12);
        glow(front, x, 1.256, 2.745);
    }

    const west = edge(9169, 0);
    apron(west, -9.871, 0, 9.954, 8.937);
    block(west, 7.025, 1.121, 3.519, 2.231, 3.092);
    const playground = frame(...slide);
    pave(playground, -4.296, -2.841, 4.897, 2.684, 17);
    block(playground, 0, 0, 3.853, 1.046, 1.571, 'rail');
    const {railing, bench} = estate(playground);
    railing(-4.693, -2.664, 4.791, -2.664, 0xb0_44_35, 0.661);
    railing(-4.693, 2.853, -4.693, -2.664, 0x45_75_53, 0.66);
    railing(-4.693, 2.853, 1.614, 2.853, 0x3e_60_82, 0.686);
    bench(-0.219, 2.034, Math.PI);
    const {tree} = estate(front);

    for (const x of [-25.701, -21.102, -18.295, -15.685, -10.711, -6.376, -1.531, 4.151, 7.932]) {
        tree(
            x,
            11.977 + Math.cos(x) * 2.65,
            11.64 + Math.sin(x) * 4.529,
            Math.round(x) % 2 ? 2 : 0,
        );

        if (x > -18) {
            tree(x + 0.674, 6.166, 4.012, 6);
        }
    }

    const south = edge(9169, 3);
    apron(south, -30.149, 0, 13.885, 8.851);
    pad(south, 4.289, 4.979, 0, [true, true, false, true, false, true]);
};

const yard = (edge, {frame, estate, apron, pad, block, glow, tileArea}) => {
    const f = frame(0, 0);
    const {railing, tree} = estate(f);

    for (const [spec, w, l, h] of [
        [extension, 25.162, 8.209, 4.921],
        [northWing, 14.18, 5.361, 4.921],
        [hut, 5.76, 3.217, 3.671],
        [tower, 6.761, 6.779, 22.94],
        [bins, 6.541, 2.321, 2.483],
    ]) {
        block(frame(...spec), 0, 0, w, l, h);
    }

    block(frame(...barrier), 2.973, 0, 0.564, 0.68, 1.557, 'rail');

    for (const [x, z] of pipes) {
        block(f, x, z, 0.176, 0.166, 6.282, 'rail');
    }

    railing(103.192, -3408.855, 150.979, -3405.567, 0x9f_9e_98, 2.378, 7);
    railing(150.979, -3405.567, 155.772, -3437.981, 0x9f_9e_98, 2.378, 7);
    railing(103.31, -3400.442, 131.185, -3398.67, 0xaa_a7_9d, 2.242, 7);
    railing(131.185, -3398.67, 130.342, -3392.673, 0xaa_a7_9d, 2.242, 7);
    railing(179.797, -3314.851, 182.848, -3314.456, 0x66_6a_60, 1.927, 8);
    railing(182.848, -3314.456, 181.467, -3304.434, 0xb6_b8_b2, 2.018, 7);
    apron(f, 103.326, -3400.739, 130.779, -3389.676);
    apron(f, 187.638, -3395.743, 201.312, -3365.155);
    const office = edge(9183, 9);
    tileArea(office, -7.755, 0, 8.716, 2.03);

    for (const s of [-1, 1]) {
        block(office, vestibule + s * 3.097, 1.354, 0.485, 0.579, 3.56);
    }

    glow(office, vestibule, 1.122, 3.179);
    apron(f, 190.51, -3411.548, 202.709, -3390.757);
    apron(f, 223.071, -3454.915, 242.326, -3375.512);
    apron(f, 221.877, -3439.991, 280.865, -3427.274);
    apron(f, 238.912, -3398.145, 276.94, -3384.539);
    apron(f, 221.314, -3385.007, 235.836, -3362.171);
    apron(f, 230.829, -3479.659, 241.244, -3436.264);
    apron(f, 136.119, -3400.201, 174.442, -3367.363);
    apron(f, 141.611, -3367.558, 147.622, -3337.832);
    apron(f, 156.297, -3373.012, 169.991, -3343.519);
    apron(f, 155.716, -3407.974, 194.528, -3390.597);
    apron(f, 216.772, -3375.275, 267.141, -3362.651);
    pad(f, 242.363, -3410.578, 1.559, [false, true, false, true, true, true, false, false]);
    pad(f, 205.123, -3431.427, -0.096, [false, true, false, true, true]);
    apron(f, 199.475, -3366.212, 273.876, -3294.543);
    pad(f, 206.545, -3334.556, 1.541, [true, true, false, false, true, false, true, false]);
    pad(f, 224.673, -3299.381, 0, [false, true, false, true, true, false, false, true, true]);
    railing(197.357, -3362.186, 198.176, -3324.355, 0x8e_79_67, 2.164, 7);
    railing(198.176, -3324.355, 195.855, -3290.62, 0x8e_79_67, 2.164, 7);

    for (let i = 0; i < 8; i++) {
        tree(196.316 - i * 0.244, -3351.792 + 7.328 * i, 4.186 + (i % 3) * 1.424, 6);
    }
};

export const prepareFactoryGrounds = (cityData, helpers) => {
    const edge = (b, i) => getCourtyardEdgeFrame(helpers.frame, cityData.architecture[b], i);
    street(edge, helpers);
    courts(edge, helpers);
    yard(edge, helpers);
};
