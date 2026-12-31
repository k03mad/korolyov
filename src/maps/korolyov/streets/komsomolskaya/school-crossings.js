export const school12Crossing = 104.16;

export const prepareSchoolCrossings = (cityData, {entry, apron, frame}) => {
    const road = cityData.plan.roads[771];
    const p = road.at(school12Crossing);
    const f = frame(p.x, p.z, p.a);

    for (const side of [-1, 1]) {
        entry(road.id, side, p.d - 1.865, p.d + 1.865);
        const outer = side === 1 ? 10.157 : 11.068;
        const x1 = side * (road.half - 0.172);
        const x2 = side * outer;
        apron(f, Math.min(x1, x2), -1.853, Math.max(x1, x2), 1.853, -0.023, cityData.plantingCover);
    }
};
