// нижний край ступеней со стороны железной дороги, от западного перехода до подстанции
export const terraceEdge = [
    [-642.481, -1412.625],
    [-646.65, -1407.889],
    [-646.067, -1404.379],
    [-644.165, -1402.877],
    [-591.812, -1399.456],
    [-587.143, -1401.543],
    [-585.987, -1408.773],
];

export const terraceRise = 0.371;
export const entranceRamp = [-621.208, -618.729];

export const stepRails = [
    [-643.652, -1411.296, 0.718],
    [-586.619, -1404.812, -2.983],
];

const edges = terraceEdge.slice(1).map(([u, v], i) => {
    const [x, z] = terraceEdge[i],
        len = Math.hypot(u - x, v - z);

    return {x, z, c: (u - x) / len, s: (v - z) / len};
});

// высота тротуара меняется и под колёсами, и под ногами прохожих
export const marketTerrace = {
    bounds: [-649, -1425, -581, -1397],
    offset(x, z) {
        let depth = (z + 1424) * 0.073;

        for (const e of edges) {
            const r = (x - e.x) * e.s - (z - e.z) * e.c;
            depth = Math.min(depth, (r - 0.217) * 0.805);
        }

        if (x > entranceRamp[0] && x < entranceRamp[1]) {
            depth = Math.min(depth, (-1400.52 - z) * 0.422);
        }

        return terraceRise * Math.max(0, Math.min(1, depth));
    },
};
