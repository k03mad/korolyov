export const school12Crossing = 104.16;
export const gymnasiumCrossing = 255.372;

export const prepareSchoolCrossings = (cityData, {entry, apron, frame}) => {
    const road = cityData.plan.roads[771];

    for (const [d, west, east] of [
        [school12Crossing, 11.068, 10.157],
        [gymnasiumCrossing, 7.542, 9.614],
    ]) {
        const p = road.at(d);
        const f = frame(p.x, p.z, p.a);

        for (const side of [-1, 1]) {
            entry(road.id, side, p.d - 1.865, p.d + 1.865);
            const x1 = side * (road.half - 0.172);
            const x2 = side > 0 ? east : -west;

            apron(
                f,
                Math.min(x1, x2),
                -1.853,
                Math.max(x1, x2),
                1.853,
                -0.023,
                cityData.plantingCover,
            );
        }
    }
};
