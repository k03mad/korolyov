export const yardOrigin = [-900, -1500, 0];

export const getHouseLayout = building => {
    const raised = building.id === 3273;
    // у дома 27 между крайними парами подъездов на два окна больше
    const entrances = raised ? [2, 9, 14, 21] : [2, 7, 12, 17];
    const count = raised ? 24 : 20;
    const bay = building.w / count;
    const offset = index => (index + 0.5 - count * 0.5) * bay;

    return {
        raised,
        entrances,
        count,
        bay,
        offset,
        base: raised ? 1.196 : 0.663,
        floor: raised ? 2.798 : 2.783,
    };
};

export const entranceSteps = [2, 2, 3, 4];

export const stepDepth = steps => 1.18 + 0.302 * (steps - 1);
