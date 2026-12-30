// the dark podium follows the outsides of both rounded bays along Pionerskaya
export const GLASS_TOWER_BASE_HEIGHT = 2.936,
    GLASS_TOWER_FLOOR_HEIGHT = 4.389;

export const GLASS_TOWER_PODIUM_HEIGHT = GLASS_TOWER_BASE_HEIGHT + GLASS_TOWER_FLOOR_HEIGHT * 4;
export const GLASS_TOWER_WING_HEIGHT = GLASS_TOWER_BASE_HEIGHT + GLASS_TOWER_FLOOR_HEIGHT * 8;
export const GLASS_TOWER_CROWN_HEIGHT = GLASS_TOWER_BASE_HEIGHT + GLASS_TOWER_FLOOR_HEIGHT * 9;
export const glassTowerHub = [18.91, -7.228];
export const GLASS_TOWER_DISC_HEIGHT = GLASS_TOWER_CROWN_HEIGHT + 8.252;

const arc = (x, z, r, a, b, n) =>
    Array.from({length: n + 1}, (_, i) => {
        const t = ((a + ((b - a) * i) / n) * Math.PI) / 180;
        return [x + r * Math.cos(t), z + r * Math.sin(t)];
    });

export const glassTowerWestOutline = [
    [-17.102, 11.429],
    [-11.805, 11.429],
    [-11.805, 15.57],
    [29.882, 15.57],
    [29.882, -7.228],
    [19.1, -13.441],
    [1.774, -14.654],
    ...arc(-3.644, -1.517, 13.173, -90, -180, 13),
    [-16.817, 6.45],
    [-17.102, 6.45],
];

export const glassTowerFrontCurve = [
    ...arc(...glassTowerHub, 10.972, 0, -103, 15),
    [2.048, -15.58],
    [1.774, -14.619],
];

export const glassTowerSideOutline = [
    [-16.989, 8.718],
    [-24.729, 8.718],
    [-24.729, 13.19],
    [-21.316, 13.19],
    [-21.316, 16.441],
    [-8.838, 16.441],
    [-8.838, 7.605],
];

export const getGlassTowerFootprint = b => {
    const west = glassTowerWestOutline.slice(7, 21);
    const front = glassTowerFrontCurve.slice(0, -1);
    west.reverse();
    front.reverse();

    const ring = [
        [-24.808, 8.646],
        [-16.817, 8.634],
        ...west,
        [1.774, -14.619],
        ...front,
        [29.882, 15.57],
        [-8.838, 15.57],
        [-8.838, 16.441],
        [-21.316, 16.441],
        [-21.316, 13.19],
        [-24.729, 13.19],
    ];

    return ring.flatMap(([u, v]) => [
        10 * (b.x + b.c * u - b.s * v),
        10 * (b.z + b.s * u + b.c * v),
    ]);
};
