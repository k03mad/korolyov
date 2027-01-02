// продольные оси идут по направлению вправо, если смотреть снаружи квартала
export const westHouse = [-49.35, -52.73, 1.56075, 84.64, 15.85, 4, 10];
export const eastHouse = [27.1, -60.26, -1.6038, 63.51, 14.57, 3, 8];
export const northHouse = [-8.77, -101.25, -0.03218, 43.82, 14.65, 2, 10];

export const officeBend = [23.05, -102.3, 7.13];
export const substation = [-21.18, -49.8, -0.046695];
export const brickShed = [-8.15, -128.05, -0.020687];
export const ventHouse = [10.518, -125.728, -0.042, 5.431, 4.729];
export const deliveryVan = [36.872, -80.89, -0.03];

export const forEachSection = draw => {
    for (const house of [westHouse, eastHouse, northHouse]) {
        const [cx, cz, a, w, d, n, levels] = house;

        const c = Math.cos(a),
            s = Math.sin(a);

        for (let i = 0; i < n; i++) {
            const offset = w * ((i + 0.5) / n - 0.5);
            const x = cx + offset * c;
            const z = cz + offset * s;
            const side = house === northHouse ? 1 : -1;

            const door = [
                x - side * s * d * 0.5,
                z + side * c * d * 0.5,
                side === 1 ? a : a + Math.PI,
            ];

            draw({house, i, x, z, a, w: w / n, d, levels, door});
        }
    }
};

export const forEachPorch = draw =>
    forEachSection(({house, i, door}) => draw(...door, house === northHouse, i, house));

export const pickupEntrance = () => {
    const [x, z, a, w, d] = eastHouse;
    const dx = w * 0.5 - 5.55;
    const dz = d * 0.5 - 1.6;
    return [x + dx * Math.cos(a) - dz * Math.sin(a), z + dx * Math.sin(a) + dz * Math.cos(a), a];
};
