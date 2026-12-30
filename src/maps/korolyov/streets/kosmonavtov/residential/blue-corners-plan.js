import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;

export const kosmonavtovBlueBlocks = [
    [5101, 0],
    [5044, PI],
    [5045, 0],
];

export const BLUE_BLOCK_FRONT = 12.194;
export const BLUE_BLOCK_ROOF_HEIGHT = 1.066 + 16 * 2.81 + 2.574;

export const blueBlockCorners = [
    [-24.456, BLUE_BLOCK_FRONT],
    [10.381, BLUE_BLOCK_FRONT],
    [10.381, 6.53],
    [11.639, 6.53],
    [18.532, 6.53],
    [18.532, 0.216],
    [18.532, -0.853],
    [24.456, -0.853],
    [24.456, -5.11],
    [22.39, -5.11],
    [22.39, -12.216],
    [10.462, -12.216],
    [10.462, -1.859],
    [6.682, -1.859],
    [6.682, 0.219],
    [-7.392, 0.219],
    [-7.392, -1.859],
    [-21.07, -1.859],
    [-21.07, 0.219],
    [-24.456, 0.219],
];

export const getBlueBlockOutline = (b, i) => {
    const k = i === 5044 ? -10 : 10;

    return blueBlockCorners
        .toReversed()
        .flatMap(([x, z]) => [
            10 * b.x + k * (x * b.c - z * b.s),
            10 * b.z + k * (x * b.s + z * b.c),
        ]);
};

export const blueBlockRearDoors = [
    [-14.229, -1.859, PI],
    [10.462, -5.899, PI * 0.5],
];

export const prepareKosmonavtovBlueYards = (cityData, {estate, pave, hedge}) => {
    for (const [id, turn] of kosmonavtovBlueBlocks) {
        const b = cityData.architecture[id];
        const {f, porch, tree, plantedBed, bench} = estate(id, turn);

        addBuildingVolumes(b, f, [
            [-24.456, 0.219, 10.381, BLUE_BLOCK_FRONT, BLUE_BLOCK_ROOF_HEIGHT],
            [-21.07, -1.859, -7.392, 1.176, BLUE_BLOCK_ROOF_HEIGHT + 1.901],
            [6.682, -1.859, 18.532, 6.53, BLUE_BLOCK_ROOF_HEIGHT],
            [11.639, -0.853, 18.532, 6.53, BLUE_BLOCK_ROOF_HEIGHT + 1.923],
            [10.462, -12.216, 22.39, -0.853, BLUE_BLOCK_ROOF_HEIGHT],
            [22.39, -5.11, 24.456, -0.853, BLUE_BLOCK_ROOF_HEIGHT],
        ]);

        for (const door of blueBlockRearDoors) {
            porch(...door);
        }

        pave(f, -16.344, -15.86, -12.361, -3.212);
        pave(f, 4.257, -7.859, 10.117, -3.823);
        pave(f, 4.269, -16.26, 7.757, -4.333);
        bench(-18.463, -3.893, PI);
        bench(7.662, -9.991, PI * 0.5);
        hedge(f, -10.003, -3.55, -4.593, -3.55, 0.855, 11);
        const phase = id * 0.327;

        for (let i = 0; i < 11; i++) {
            const side = i < 5 ? -1 : 1;
            const x = -14.23 + side * (4.114 + (i % 6) * 1.034);
            plantedBed(x, -2.899, 0.684 + 0.257 * Math.sin(phase + i * 1.91), i % 4 ? 1 : 0);
        }

        for (let i = 0; i < 14; i++) {
            const x = -28.178 + 2.958 * i + 1.221 * Math.sin(phase + i * 6.86);
            const z = 15.67 + (id === 5101 ? 1.182 : 2.449) * Math.cos(phase + i * 11.24);

            if (i % 3 === 0) {
                tree(x, z, 10.887 + Math.sin(phase + i) * 4.41, i % 2 ? 6 : 0);
            }

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    x - 0.879 + 0.918 * j,
                    z + 0.766 * Math.sin(phase + i * 6.19 + j),
                    1.122 + 0.645 * Math.sin(i + phase + j * 0.587),
                    j === 1 ? 2 : 0,
                );
            }
        }

        for (const [x, z, h, k] of [
            [-27.66, -3.71, 12.33, 6],
            [-10.99, -8.84, 16.76, 0],
            [-5.889, -6.561, 13.43, 6],
            [0.56, -11.774, 10.78, 1],
            [17.431, 12.121, 14.61, 6],
            [21.889, 6.93, 11.38, 0],
            [-24.461, -6.433, 14.37, 0],
        ]) {
            tree(x, z, h + Math.sin(phase + x + 0.4 * z), k);
        }
    }
};
