import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

export const playRails = [
    [
        [-27.69, -51.764],
        [-27.69, -78.924],
        [-25.93, -78.924],
    ],
    [
        [-22.967, -78.924],
        [-12.117, -78.924],
        [-12.117, -63.548],
    ],
    [
        [-12.117, -60.564],
        [-12.117, -51.721],
    ],
    [
        [-12.117, -48.552],
        [-12.117, -44.261],
        [-21.286, -44.261],
    ],
    [
        [-24.192, -44.261],
        [-27.69, -44.261],
        [-27.69, -48.531],
    ],
];

export const tables = [
    [-25.981, -42.568, Math.PI * 0.5],
    [-14.241, -39.236, 0.008],
];

export const castle = [-19.687, -68.854, 0];
export const slide = [-18.3, -39.04, Math.PI];
export const bars = [-18.306, -55.722, 0];

export const placeCastleYard = (f, {block, frame}) => {
    for (const rail of playRails) {
        addFenceColliders(f, block, rail, 0.837);
    }

    for (const [x, z, a] of tables) {
        block(f, x, z, 1.512, 2.733, 0.889, 'rail', a);
    }

    const [x, z] = castle;
    block(f, x, z, 7.144, 7.626, 3.376, 'rail');

    for (const s of [-1, 1]) {
        block(f, x + s * 2.8, z + s * 5.079, 0.839, 2.656, 1.387, 'rail');
    }

    block(f, x - 4.607, z + 3.11, 2.359, 1.049, 1.537, 'rail');
    const area = frame(...f.at(slide[0], slide[1]), slide[2]);
    block(area, 0, 0, 1.708, 1.819, 3.249, 'rail');
    block(area, 1.94, 0.96, 2.632, 2.676, 2.303, 'rail');
    block(area, 0, -2.024, 0.839, 2.297, 1.387, 'rail');
    block(f, bars[0], bars[1], 5.836, 2.147, 2.673, 'rail');
};
