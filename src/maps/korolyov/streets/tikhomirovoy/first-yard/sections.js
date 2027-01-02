export const yardOrigin = [-900, -1600, 0];

export const getHouseLayout = building => {
    const isCorner = building.id === 3272;
    const bay = building.w / 25;
    const base = isCorner ? 0.971 : 1.052;

    return {
        isCorner,
        bay,
        base,
        floor: (building.height - base - 0.296) / 5,
        offset: i => (i - 12) * bay,
        entries: [2, 7, 12, 17, 22],
        steps: isCorner ? [1, 1, 1, 1, 1] : [1, 2, 2, 1, 1],
        color: isCorner ? 0xe9_b8_50 : 0xb8_d6_ce,
    };
};

export const entranceDepth = n => 1.827 + 0.304 * (n - 1);
export const thresholdHeight = (n, isCorner) => (isCorner ? 0.072 : 0.146 * n);
