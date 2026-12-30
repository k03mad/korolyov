import {addBuildingVolumes} from '../arcades/arcade-plan.js';

export const steppedBlockBankCurve = {x: -62.746, z: 11.341, r: 3.682};

export const steppedBlockPlanters = [
    [-124.84, 29.071, 5.966, 3.517, -0.316],
    [-91.027, 14.343, 10.335, 2.213, -0.327],
];

export const STEPPED_BLOCK_FLOOR_HEIGHT = 2.812;
export const STEPPED_BLOCK_BASE_HEIGHT = 4.726;

export const STEPPED_BLOCK_ROOF_HEIGHT =
    STEPPED_BLOCK_BASE_HEIGHT + 8 * STEPPED_BLOCK_FLOOR_HEIGHT + 1.316;

// the clinic wraps around the corner facing the recessed shop entrances
const curve = Array.from({length: 11}, (_, i) => {
    const a = -Math.PI * 0.5 + ((i + 1) * 1.864) / 11;
    return [5.638 + 3.696 * Math.cos(a), -1.954 + 3.696 * Math.sin(a)];
});

export const vialClinicWalls = [
    [-9.89, -5.65],
    [5.638, -5.65],
    ...curve,
    [6.934, 5.646],
    [-10.419, 2.338],
];

export const getVialClinicOutline = b =>
    vialClinicWalls.flatMap(([x, z]) => [
        (b.x - b.c * x + b.s * z) * 10,
        (b.z - b.s * x - b.c * z) * 10,
    ]);

// the four blocks run from west to east, with two staircases in each block
const houses = [
    {
        id: 59,
        number: '22',
        tiers: [
            [-139.126, 38.223, -86.326, 49.834],
            [-93.873, 19.373, -46.987, 31.107],
            [-45.481, 7.608, -3.621, 19.612],
            [-3.473, -3.983, 45.492, 7.336],
        ],
        // west and east limits, window line on the street and entrance line in the courtyard
        arcade: [
            [-139.126, -126.345, 31.557, 60.229],
            [-126.345, -107.521, 36.891, 49.834],
            [-107.521, -94.074, 30.655, 49.834],
            [-94.074, -86.326, 18.999, 49.834],
            [-86.326, -65.347, 18.999, 31.107],
            [-65.347, -46.078, 7.072, 31.107],
            [-46.078, -21.382, 7.072, 19.612],
            [-21.382, 2.127, -4.346, 19.612],
            [2.127, 26.832, -4.346, 7.336],
            [26.832, 33.744, -12.547, 7.336],
            [33.744, 45.492, -20.655, 7.336],
        ],
        divide: -46.078,
    },
    {
        id: 64,
        number: '20',
        tiers: [
            [-140.137, 38.969, -79.819, 50.631],
            [-89.841, 20.982, -47.574, 32.915],
            [-46.897, 8.059, 0.027, 20.335],
            [0.244, -3.086, 46.619, 7.849],
        ],
        arcade: [
            [-140.137, -127.326, 38.438, 61.147],
            [-127.326, -110.117, 38.438, 50.631],
            [-110.117, -103.978, 26.714, 50.631],
            [-103.978, -79.819, 20.253, 50.631],
            [-79.819, -62.746, 20.253, 32.915],
            [-62.746, -47.127, 7.659, 32.915],
            [-47.127, -19.071, 7.659, 20.335],
            [-19.071, 5.208, -3.603, 20.335],
            [5.208, 32.736, -3.603, 7.849],
            [32.736, 46.619, -20.727, 7.849],
        ],
        divide: -47.127,
    },
];

for (const house of houses) {
    const entries = [];
    house.entries = entries;

    for (const [a, , b, z] of house.tiers) {
        for (const x of [a + (b - a) * 0.25, a + (b - a) * 0.75]) {
            const q = entries.length;

            // the little service wing occupies the first bay of the end wall
            let u;

            if (q === 0) {
                u = house.arcade[0][1] + 3.518;
            } else {
                u = q === 2 ? Math.max(house.arcade[4][0] + 3.431, x) : x;
            }

            entries.push([u, z]);
        }
    }
}

export const steppedBlocksById = new Map(houses.map(h => [h.id, h]));
export const steppedBlockIds = houses.flatMap(h => [h.id, h.id + 1]);

// wall segments, doors, the small map and the light field follow the same podium
export const getSteppedBlockOutline = (b, i, architecture) => {
    const house = steppedBlocksById.get(i) ?? steppedBlocksById.get(i - 1);
    const east = i === house.id;
    const root = east ? b : architecture[house.id];

    const f = {
        a: root.a + Math.PI,
        at: (x, z) => [root.x - root.c * x + root.s * z, root.z - root.s * x - root.c * z],
    };

    const group = house.arcade.filter(row => row[0] >= house.divide === east);
    const outline = [];

    const edge = (x, z) => {
        const [u, v] = f.at(x, z),
            dx = u - b.x,
            dz = v - b.z;

        b.w = Math.max(b.w, 2 * Math.abs(dx * b.c + dz * b.s));
        b.l = Math.max(b.l, 2 * Math.abs(dz * b.c - dx * b.s));
        outline.push(u * 10, v * 10);
    };

    for (const [j, [x, u, z]] of group.entries()) {
        if (!j || group[j - 1][2] !== z) {
            edge(x, z);
        }

        // the supermarket has a bevel between the avenue frontage and the recessed entrance
        if (i === 65 && u === -103.978) {
            continue;
        }

        if (i === 65 && u === steppedBlockBankCurve.x) {
            const {x: innerX, z: corner, r} = steppedBlockBankCurve;
            edge(innerX - r, z);

            for (let n = 0; n < 6; n++) {
                const a = (n * Math.PI) / 12;
                edge(innerX - r * Math.cos(a), corner - r * Math.sin(a));
            }
        } else if (group[j + 1]?.[2] !== z) {
            edge(u, z);
        }
    }

    for (let j = group.length - 1; j >= 0; j--) {
        const [x, u, , v] = group[j];

        if (group[j + 1]?.[3] !== v) {
            edge(u, v);
        }

        if (!j || group[j - 1][3] !== v) {
            edge(x, v);
        }
    }

    const towers = house.tiers.slice(east ? 2 : 0, east ? 4 : 2);

    addBuildingVolumes(b, f, [
        ...towers.map(t => [...t, STEPPED_BLOCK_ROOF_HEIGHT]),
        ...group.map(([x, u, z, v]) => [x, z, u, v, STEPPED_BLOCK_BASE_HEIGHT]),
    ]);

    return outline;
};
