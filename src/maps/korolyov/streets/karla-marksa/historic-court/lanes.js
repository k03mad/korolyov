// палисадники находятся между домами на Карла Маркса и кольцевыми проездами
export const alignHistoricCourt = (links, sides) => {
    const south = [-29_594, -8451];
    const north = [-29_525, -8952];
    const parking = [-29_493, -9193];
    const bend = [-29_436, -9652];
    const power = [-29_623, -8222];
    const spur = [-29_478, -8432, -29_509, -8205];
    links[685][5] = spur;
    links[741][5].splice(20, 4, ...spur.slice(0, 2), ...south);
    links[684][5].splice(14, 2, ...spur.slice(2));
    links[759][5].splice(4, 2, ...north);
    links[684][5].splice(0, 6, ...south, ...power, -29_675, -7839);
    links[684][5].splice(-2, 2, ...power);
    links[686][5].splice(0, 8, ...south, ...north, ...parking, ...bend);
    links[687][5].splice(-2, 2, ...parking);

    for (const id of [684, 685, 686, 687]) {
        links[id][2] = 38;
    }

    links[683][2] = 39;
    links[688][2] = 38;
    links[689][2] = 37;
    links[690][2] = 39;
    links[723][2] = 36;
    links[735][2] = 41;
    links[760][2] = 42;
    links[741][2] = 36;
    links[759][2] = 42;
    // два подхода от западного проезда к разным калиткам площадки
    sides[831][1].splice(2, 2, -28_943, -8179);
    sides[832][1].splice(2, 2, -29_094, -8010, -28_988, -8058);
};
