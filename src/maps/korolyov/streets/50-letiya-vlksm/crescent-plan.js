// frame of the central stairwell, relative to the minimum-area footprint
export const crescentStairFrame = {a: -0.12814, z: -4.119};

export const crescentCourtyardEdge = [
    [-43.157, 7.142],
    [-41.642, 9.202],
    [-38.533, 11.914],
    [-33.734, 14.028],
    [-30.012, 14.493],
    [-23.979, 15.26],
    [-7.403, 17.362],
    [-7.277, 17.702],
    [-0.918, 18.424],
    [5.419, 18.837],
    [6.104, 18.467],
    [23.614, 17.27],
    [29.481, 16.851],
    [34.871, 14.511],
    [38.925, 11.25],
    [41.45, 7.892],
    [42.951, 2.185],
];

export const columnOffsets = [-2.822, -1.078, 1.078, 2.822];
export const porticoDepth = x => Math.sqrt(4.321 ** 2 - x * x) - 2.178;
export const labSteps = {start: 5, end: 14, depth: 2.059};

// the near ends of both rotundas follow the walls used by vehicle and camera collision
export const getCrescentSide = (s, steps = 9) => {
    const round = [];

    for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI;
        round.push([s * (35.953 - 4.684 * Math.cos(a)), -1.052 - 4.791 * Math.sin(a)]);
    }

    const pier = [
        [4.787 * s, -0.958],
        [4.787 * s, 0.15],
        [23.591 * s, -1.766],
        [23.591 * s, -2.841],
        [31.269 * s, -3.897],
    ];

    const face = [...pier, ...round, [43.223 * s, -1.052]];
    return {pier, round, face};
};

const leftFace = getCrescentSide(-1).face;
leftFace.reverse();

export const crescentForecourtEdge = [...leftFace, ...getCrescentSide(1).face];

export const getCrescentFootprint = b => {
    const a = b.a + crescentStairFrame.a,
        c = Math.cos(a),
        s = Math.sin(a);

    return [...crescentForecourtEdge, ...crescentCourtyardEdge.toReversed()].flatMap(([x, z]) => [
        Math.round(10 * (b.x - b.s * crescentStairFrame.z + x * c - z * s)),
        Math.round(10 * (b.z + b.c * crescentStairFrame.z + x * s + z * c)),
    ]);
};
