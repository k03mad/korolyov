import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const cellarWells = [-22.691, -5.631, 6.361];
export const doors = [-21.947, 0, 21.947];
export const backDoors = isNine => (isNine ? [-18.713, 18.677] : [-18.376, 0, 18.357]);
export const porticoPosts = [-5.464, -1.876, 1.876, 5.464];

const gardens = [
    [-29.109, 12.761, 11.629, 0],
    [-24.43, 11.335, 14.297, 2],
    [-18.16, 9.273, 13.859, 2],
    [-13.564, 12.273, 10.837, 0],
    [-6.25, 8.85, 15.428, 2],
    [-3.449, 12.567, 15.817, 2],
    [5.134, 11.337, 9.212, 0],
    [11.252, 13.141, 13.292, 2],
    [16.65, 10.101, 11.13, 0],
    [25.659, 10.26, 16.343, 2],
    [29.825, 12.511, 10.621, 0],
];

export const prepareTwins = (cityData, {estate, frame, path, block, glow, apron}) => {
    const {f} = estate(2587, Math.PI);
    apron(f, -94.314, 22.731, -87.664, 26.747, -0.024, cityData.plantingCover);
    path(f, -104.363, 53.113, -26.223, 52.147, 2.117, 1);
    path(f, -26.223, 52.147, 28.19, 52.082, 2.117, 1);
    path(f, 28.19, 52.082, 95.131, 52.678, 2.117, 1);
    path(f, 95.131, 52.678, 99.389, 52.232, 1.883, 1);

    for (const id of [2589, 2588]) {
        const isNine = id === 2588;
        const edge = i => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
        const front = edge(1);
        const rear = edge(3);
        const {tree, plantedBed} = estate(front);

        for (const x of doors) {
            block(front, x, 0.677, 2.081, 1.339, 0.311);

            for (const s of [-1, 1]) {
                block(front, x + s * 2.559, 1.266, 0.556, 0.551, 3.737);
                plantedBed(x + s * 2.933, 6.273, 1.488);
            }

            glow(front, x, 0.618, 2.73);
            path(front, x, 1.446, x, isNine ? 9.722 : 9.949, 2.041, 1);
        }

        for (const [x, z, h, k] of gardens) {
            const u = isNine ? x : -x;
            tree(u, z - 5.734, isNine ? h : h * 0.924, k);

            if (k === 2) {
                plantedBed(u + 1.204, z - 5.721, 1.147);
            }
        }

        for (const x of backDoors(isNine)) {
            block(rear, x, 0.33, 2.071, 0.663, 0.221);
            glow(rear, x, 0.521, 2.714);
            const depth = x < 0 ? 2.337 : 6.497;
            path(rear, x, 0.779, x, isNine ? depth : 9.637, 1.617, 1);
        }

        if (isNine) {
            const west = edge(2);
            path(rear, -18.713, 2.337, -36.576, 2.337, 1.554, 1);

            for (const x of porticoPosts) {
                block(west, x, 1.972, 0.494, 0.512, 7.227);
            }

            apron(west, -5.745, 0.034, 5.752, 4.126, -0.024, cityData.plantingCover);
            const east = edge(0);
            block(east, 0, 1.542, 11.53, 3.09, 3.86);
            glow(east, -5.319, 1.561, 2.834);
            path(east, -6.073, 1.528, -8.818, 1.528, 1.632, 1);
            path(east, -8.818, 1.528, -8.818, 5.684, 1.632, 1);
            const garden = estate(rear);

            for (const [x, z, h] of [
                [-25.688, 4.817, 13.527],
                [-12.524, 5.452, 12.221],
                [-3.71, 3.776, 9.37],
                [8.49, 4.138, 12.195],
            ]) {
                garden.tree(x, z, h, 2);
                garden.plantedBed(x - 0.842, z + 0.148, 1.714);
            }
        } else {
            block(rear, 28.118, 1.156, 4.432, 2.351, 1.852);

            for (const x of cellarWells) {
                block(rear, x, 0.635, 5.934, 1.229, 0.823);
            }

            glow(rear, 29.784, 2.638, 1.774);
            path(rear, 30.746, 2.93, 34.632, 5.673, 1.768, 1);
            path(rear, 34.632, 5.673, 38.419, 9.567, 1.768, 1);
            const garden = estate(rear);

            for (const x of [-28.566, -15.483, -8.224, 3.571, 9.663, 15.261, 22.706]) {
                garden.tree(x, 3.962 + Math.sin(x), 10.468 + 2.457 * Math.cos(x), x > 0 ? 0 : 2);
                garden.plantedBed(x - 0.887, 3.919, 1.379);
            }
        }
    }
};
