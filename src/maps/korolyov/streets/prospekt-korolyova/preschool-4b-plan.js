export const preschoolPlayArea = [48.2, -19.94];
export const preschoolDoors = [-15.09, 12.05];

export const preschoolShelters = [
    [-29.18, -31.44],
    [-1.32, -32.12],
    [23.36, -32.52],
];

export const preparePreschool4B = (cityData, {estate, block, path, glow, pave}) => {
    const {f, railing, tree, bench, plantedBed} = estate(2669);
    const fence = cityData.corridors[338][1];
    cityData.replacedFences.add(338);
    const corners = [];

    for (let i = 0; i < fence.length; i += 2) {
        corners.push(f.local(fence[i] * 0.1, fence[i + 1] * 0.1));
    }

    const green = 0x40_79_59;

    for (const i of [1, 2, 4]) {
        railing(...corners[i - 1], ...corners[i], i === 4 ? 0xdb_a1_81 : green, 1.72, 13);
    }

    railing(...corners[2], 51.5, 32.57, green, 1.72, 13);
    railing(51.5, 32.57, 55.65, 32.48, 0xb7_3a_31, 1.79, 13);
    railing(55.65, 32.48, ...corners[3], 0xdd_a4_80, 1.72, 13);
    path(f, 53.62, 36.73, 53.62, 3.54, 3.21, 1);
    path(f, 53.62, 3.54, 41.55, 3.54, 2.34, 1);
    path(f, 53.62, 21.87, -39.55, 21.87, 2.77, 1);
    path(f, -39.55, 21.87, -39.55, -23.77, 2.49, 1);
    path(f, -39.55, -23.77, 37.28, -23.77, 2.33, 1);
    path(f, 37.28, -23.77, 41.55, -12.06, 2.26, 1);
    path(f, 41.55, -12.06, 41.55, 21.87, 2.27, 1);

    for (const x of preschoolDoors) {
        block(f, x, 11.37, 4.07, 2.83, 3.64);
        glow(f, x, 12.16, 3.11);
        path(f, x, 12.15, x, 21.87, 2.29, 1);
    }

    for (const [x, z] of preschoolShelters) {
        block(f, x, z, 6.69, 3.91, 2.78);
        path(f, x, z + 1.6, x, -23.77, 1.81, 1);
        bench(x - 5.3, z + 1.65);
    }

    const [u, v] = preschoolPlayArea;
    pave(f, u - 12, v - 6.2, u + 12, v + 6.2);

    for (const x of [-8.44, -4.16, 4.13]) {
        block(f, u + x, v, x > 0 ? 3.77 : 2.33, 2.18, 2.73);
    }

    for (let i = 0; i < 12; i++) {
        const x = -40.01 + 7.82 * i;
        tree(x, 27.94 + 1.69 * Math.sin(i), 8.91 + 1.62 * Math.cos(i), 3);
        plantedBed(x + 1.14, 25.41, 1.41);
    }
};
