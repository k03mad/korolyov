// a nine-storey slab and its ground-level shops share one footprint in the survey
export const prospektArcadeRows = [
    [
        2968,
        [-63.49, -13.71, 62.43, -0.35],
        [-87.64, -8.59, -46.11, 13.68],
        [45.74, -9.08, 87.62, 12.64],
    ],
    [
        2936,
        [-63.27, -13.58, 62.34, -0.25],
        [-87.53, -9.19, -46.21, 11.38],
        [45.59, -8.64, 87.52, 10.48],
    ],
    [2969, [-50.87, -13.58, 75.03, -0.25], [-75.06, -9.18, -33.78, 13.54]],
    [3185, [-78.25, -12.44, 53.18, 0.89], null, [36.25, -7.58, 78.25, 12.27]],
    [
        3146,
        [-62.96, -13.19, 62.67, 0.16],
        [-87.76, -8.66, -45.81, 13.04],
        [46.03, -8.33, 87.84, 13.08],
    ],
    [
        3184,
        [-63.01, -12.69, 62.63, 0.59],
        [-87.88, -8.05, -45.94, 12.66],
        [46.12, -7.93, 87.87, 12.54],
    ],
];

// the outline along the shop canopy includes part of the bus platform
export const getUnderCanopyOutline = (b, outline) => {
    const loop = [...outline];

    for (let i = 0; i < loop.length; i += 2) {
        const x = loop[i] * 0.1 - b.x,
            z = loop[i + 1] * 0.1 - b.z;

        if (z * b.c - x * b.s > -11.84) {
            continue;
        }

        const retreat = (x * b.c + z * b.s < 0 ? 2.57 : 2.2) * 10;
        loop[i] -= b.s * retreat;
        loop[i + 1] += b.c * retreat;
    }

    return loop;
};

// the survey includes the deep projecting canopy. Pedestrians can walk along the recessed windows
export const getRecessedArcadeOutline = (b, outline) => {
    const loop = [...outline];

    for (let i = 0; i < loop.length; i += 2) {
        const x = loop[i] * 0.1 - b.x,
            z = loop[i + 1] * 0.1 - b.z;

        if (z * b.c - x * b.s < 7.6) {
            continue;
        }

        loop[i] += b.s * 18.34;
        loop[i + 1] -= b.c * 18.34;
    }

    return loop;
};

export const addBuildingVolumes = (b, frame, parcels) => {
    b.volumes = [];

    for (const [x0, z0, x1, z1, h] of parcels) {
        const [x, z] = frame.at((x0 + x1) * 0.5, (z0 + z1) * 0.5);
        b.volumes.push({x, z, width: x1 - x0, depth: z1 - z0, a: frame.a, height: h});
    }
};

export const getPorticoPositions = core => {
    const [left, , right] = core;
    const w = (right - left) / 6;
    return Array.from({length: 6}, (_, i) => left + (i + 0.5) * w);
};

export const cornerMarketFront = {x: 110.17, z: -12.316};

export const marketChain = {
    start: 102.969,
    end: 117.332,
    z: cornerMarketFront.z - 0.723,
    spans: 12,
};
