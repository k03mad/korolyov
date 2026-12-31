import {buildYardSeat} from '../../../../city/architecture/apartments/fixtures.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

const dark = 0x26_3d_33;
const steel = 0x95_9c_9a;
const enamel = 0x79_ab_32;
const black = 0x31_32_30;
const rightAngle = Math.PI / 2;

const ladder = builder => {
    const {rod, metal, drum} = builder;

    const post = (x, z, h) => {
        drum(metal, dark, x, h * 0.5 - 0.028, z, 0.061, h + 0.074, 0.061, 10);
        drum(metal, black, x, h + 0.031, z, 0.071, 0.056, 0.072, 8);
    };

    for (const s of [-1, 1]) {
        const u = s * 0.821;

        for (const x of [-2.143, -0.696, 0.696, 2.117]) {
            post(x, u, 2.622);
        }

        for (const [x, end] of [
            [-2.143, -0.696],
            [-0.696, 0.696],
            [0.696, 2.117],
        ]) {
            rod(metal, steel, [x, 2.433, u], [end, 2.433, u], 0.049);
        }

        rod(metal, steel, [s * 0.696, 2.495, 0.814], [s * 0.696, 2.495, -0.814], 0.049);
    }

    for (let i = 0; i < 8; i++) {
        const h = 0.31 + i * 0.268;
        rod(metal, steel, [2.117, h, -0.821], [2.117, h, 0.821], 0.047);
        const z = (i - 3.5) * 0.212;
        rod(metal, steel, [-0.696, 2.489, z], [0.696, 2.489, z], 0.05);
    }

    for (const s of [-1, 1]) {
        post(-3.92, s * 0.371, 1.303);
        post(-6.017, s * 0.371, 1.303);
        rod(metal, steel, [-6.017, 1.257, s * 0.371], [-3.92, 1.257, s * 0.371], 0.057);
    }
};

const glider = builder => {
    const {rod, metal, drum, box} = builder;

    for (const s of [-1, 1]) {
        const x = s * 0.48;
        drum(metal, dark, x, 0.61, 0, 0.089, 1.335, 0.086, 8);
        box(metal, black, s * 0.21, 0.231, 0, 0.327, 0.072, 0.623);
        rod(metal, enamel, [x, 1.097, 0], [s * 0.222, 0.239, 0], 0.083);
        rod(metal, enamel, [x, 0.832, 0], [s * 0.37, 1.633, -0.321], 0.072);
        rod(metal, black, [s * 0.37, 1.633, -0.321], [s * 0.267, 1.719, -0.073], 0.075);
    }

    rod(metal, steel, [-0.482, 1.097, -0.039], [0.482, 1.097, -0.039], 0.064);
};

const press = builder => {
    const {box, metal, rod} = builder;
    box(metal, enamel, 0, 0.512, 0, 0.18, 1.106, 0.201);
    box(metal, black, 0, 0.591, 0.156, 0.361, 0.442, 0.152);
    box(metal, black, 0, 0.394, 0.387, 0.442, 0.138, 0.434);

    for (const s of [-1, 1]) {
        rod(metal, enamel, [0, 1.017, 0], [s * 0.374, 1.023, 0.323], 0.067);
        rod(metal, enamel, [s * 0.374, 1.023, 0.323], [s * 0.383, 0.731, 0.529], 0.067);
        rod(metal, black, [s * 0.383, 0.731, 0.529], [s * 0.385, 0.738, 0.73], 0.067);
    }
};

export const buildGrabinaFitness = builder => {
    mat(builder, -7.819, -5.074, 7.856, 5.057, 0x4b_54_53);

    const equip = (x, z, a, fn) =>
        builder.pose(x, builder.ground(x, z) + 0.038, z, a, () => fn(builder));

    equip(2.282, 1.727, 0, ladder);
    equip(3.724, -2.047, 0, press);
    equip(-2.187, -2.218, rightAngle, glider);
    equip(-5.173, -2.219, rightAngle, press);

    for (const s of [-1, 1]) {
        buildYardSeat(builder, 6.964 * s, -0.744, s * rightAngle, 1, 0x66_4a_37);
    }
};

export const prepareGrabinaFitness = (cityData, f, {apron, block}) => {
    apron(f, -7.829, -5.078, 7.868, 5.062, -0.026, cityData.plantingCover);
    block(f, 2.282, 1.727, 4.389, 1.762, 2.727, 'rail');
    block(f, -2.689, 1.727, 2.222, 0.867, 1.397, 'rail');
    block(f, 3.724, -1.784, 0.866, 0.831, 1.041, 'rail');
    block(f, -2.187, -2.218, 0.714, 1.103, 1.78, 'rail');
    block(f, -5.454, -2.219, 0.831, 0.866, 1.041, 'rail');

    for (const s of [-1, 1]) {
        block(f, 6.964 * s, -0.744, 0.589, 2.196, 0.911, 'rail');
        block(f, 6.926 * s, -0.744 + s * 1.521, 0.422, 0.451, 0.721, 'rail');
    }
};
