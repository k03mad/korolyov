export const marketCrossing = 122.674;
export const grabinaCrossings = [marketCrossing, 232.647];

export const prepareGrabinaKerbs = (cityData, {entry, apron, frame}) => {
    const road = cityData.plan.roads[574];

    for (const d of grabinaCrossings) {
        const p = road.at(d);
        const kerb = frame(p.x, p.z, p.a);

        for (const side of [-1, 1]) {
            entry(road.id, side, d - 1.833, d + 1.833);
            const edge = side * (road.half + road.walk * 0.5);
            apron(kerb, edge - 1.118, -1.873, edge + 1.118, 1.873, -0.027, cityData.plantingCover);
        }
    }
};
