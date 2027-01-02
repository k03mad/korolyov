export const courtOrigin = [-1000, -1450, 0];

// с запада на восток от четвёртого подъезда к первому, две пары секций с уступом
export const southSections = [
    [-41, -19.5, -8.4, 4.2],
    [-19.5, 2.1, -8.4, 4.2],
    [2.1, 24.3, -6.3, 7.8],
    [24.3, 46.6, -7, 7.8],
];

export const annexTruck = [-66.229, -1.623, -0.041];
export const porchWidth = 3.82;
export const porchDepth = 1.64;
export const apronDepth = 1.927;

export const forEachPorch = draw => {
    for (const [x, u, z] of southSections) {
        draw((x + u) * 0.5, z, Math.PI);
    }
};
