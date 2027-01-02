export const cornerOrigin = [-1000, -1600, 0];

// ось дома 11 идёт от четвёртого подъезда на севере к пристройке
const malaia = [-57.802, -60.955, 1.54756, 86.73, 15.863];

export const frontSections = [
    [-45.4, -23.9, -17.4, -2.8, 10],
    [-23.9, -2.3, -17.4, -2.8, 10],
    [-2.3, 19.8, -15.8, -0.4, 8],
    [19.8, 42, -15.7, -1.3, 5],
];

export const forEachSection = draw => {
    const [cx, cz, a, w, d] = malaia;

    const c = Math.cos(a),
        s = Math.sin(a);

    for (let i = 0; i < 4; i++) {
        const dx = ((i - 1.5) * w) / 4;
        const x = cx + dx * c;
        const z = cz + dx * s;

        draw({
            i,
            x,
            z,
            a,
            w: w / 4,
            d,
            levels: 10,
            door: [x + s * d * 0.5, z - c * d * 0.5, a + Math.PI],
            west: true,
        });
    }

    for (const [i, [x, u, z, v, levels]] of frontSections.entries()) {
        const center = (x + u) * 0.5;

        draw({
            i,
            x: center,
            z: (z + v) * 0.5,
            a: 0,
            w: u - x,
            d: v - z,
            levels,
            door: [center, z, Math.PI],
            west: false,
        });
    }
};

export const clubBend = [-56.22, -10.45, 6.37];

export const clubRadius = 9.071;
export const entrancePosts = [0.094, 0.352, 0.591, 0.98, 1.219, 1.477];

export const aroundDoor = (a, r) => [
    clubBend[0] - Math.sin(a) * r,
    clubBend[1] + Math.cos(a) * r,
    a,
];
