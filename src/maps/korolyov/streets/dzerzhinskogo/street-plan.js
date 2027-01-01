// по одной полосе в каждую сторону от Калининградской до Кооперативной
export const alignDzerzhinskogoLanes = links => {
    const verges = new Map();

    for (const [id, width] of [
        [1830, 76],
        [2161, 73],
    ]) {
        const road = links[id];
        verges.set(id, road[2] * 0.05);
        road[2] = width;
        road[3] = 2;
        road[4] = (road[4] & 255) | 256;
    }

    return verges;
};

// расстояния до деревьев и парковок отсчитываются от прежней кромки, в том числе на боковых улицах
export const preserveDzerzhinskogoVerges = (roads, verges) => {
    // на этих участках тротуар идёт отдельно от проезжей части
    roads[1830].greenLeft = [469.02, 600.86];
    roads[1830].greenRight = [346.25, 611.44];
    roads[2161].greenLeft = [14.46, 325.644];
    roads[2161].greenRight = [117.83, 226.41];
    const approaches = new Set();

    for (const [id, half] of verges) {
        const road = roads[id];
        road.vergeHalf = half;

        for (const {node} of road.crosses) {
            for (const {road: side} of node.joins) {
                approaches.add(side);
            }
        }
    }

    for (const road of approaches) {
        road.vergeJunctions = road.crosses.map(j => {
            const max = Math.max(j.node.max, ...j.node.joins.map(e => verges.get(e.road.id) ?? 0));
            return max > j.node.max ? {d: j.d, node: {max}} : j;
        });
    }
};

const parkingFrame = (frame, road) => {
    const p = road.at(road.id === 1830 ? 375.24 : 27);
    return frame(p.x, p.z, p.a);
};

export const placeDzerzhinskogoCars = (park, frame, road) => {
    const f = parkingFrame(frame, road);
    const car = (x, z, a) => park(...f.at(x, z), f.a + a, false, -0.024, true);

    if (road.id === 1830) {
        car(-8.552, 5.201, 1.58);
        car(-8.794, 8.325, 1.469);
    } else {
        car(10.811, -9.736, 0.049);
        car(14.029, -9.438, Math.PI);
        car(19.72, -9.789, -0.029);
        car(22.573, -9.888, Math.PI + 0.039);
    }
};

const prepareSchoolApproach = (road, {estate, path}) => {
    const south = road.id === 1830;
    const {f, railing, plantedBed, tree} = estate(road.at(south ? 545 : 160));

    const point = (d, offset) => {
        const p = road.at(d, offset);
        return f.local(p.x, p.z);
    };

    const rail = (side, start, end) => {
        const offset = side * (road.half + 0.487);

        for (let d = start; d < end; d += 10.86) {
            railing(
                ...point(d, offset),
                ...point(Math.min(end, d + 10.86), offset),
                0xbf_c8_c6,
                0.841,
                20,
            );
        }
    };

    const connection = (d, side, width) =>
        path(f, ...point(d, Math.sign(side) * road.half), ...point(d, side), width, 'asphalt');

    const hedge = (side, start, end) => {
        for (let d = start; d < end; d += 1.161) {
            plantedBed(...point(d, side), 1.264 + 0.103 * Math.sin(d), 2);
        }
    };

    const row = (side, distances) => {
        for (const [i, d] of distances.entries()) {
            tree(
                ...point(d, side + Math.sin(d) * 0.46),
                10.731 + Math.cos(i) * 2.099,
                i % 3 === 0 ? 6 : 0,
                true,
            );
        }
    };

    if (south) {
        // два прохода к поликлинике и незагороженный служебный въезд
        rail(1, 471.63, 488.494);
        rail(1, 498.525, 541.238);
        rail(-1, 496.491, 541.297);

        for (const side of [-1, 1]) {
            rail(side, 549.005, 595.284);
        }

        connection(545.13, -9.438, 3.519);
        connection(545.13, 13.418, 4.019);
        connection(466.45, 11.379, 4.561);
        connection(466.45, -10.055, 3.083);

        for (const [start, end] of [
            [466.45, 492.1],
            [492.1, 516.584],
            [516.584, 546.5],
            [546.5, 573.18],
            [573.18, 596.327],
        ]) {
            path(f, ...point(start, -9.494), ...point(end, -9.494), 2.073, 'asphalt');
        }

        hedge(-6.465, 511.45, 540.32);
        hedge(-6.465, 550.51, 592.91);
        hedge(7.977, 474.23, 485.52);
        hedge(7.977, 508.662, 541.918);
        hedge(7.977, 549.664, 562.273);
        hedge(7.977, 352.414, 357.21);
        hedge(7.977, 382.01, 400.996);

        row(
            9.071,
            [
                353, 363, 371, 383, 395, 406, 418, 429, 437, 447, 459, 478, 505, 521, 555, 566, 576,
                583,
            ],
        );

        row(-7.327, [386, 398, 405, 416, 423, 434, 497, 506, 523, 535, 557, 575, 591]);
    } else {
        for (const side of [-1, 1]) {
            rail(side, 118.863, 156.014);
            rail(side, 163.929, 210.575);
        }

        connection(159.93, -10.365, 3.348);
        connection(159.93, 5.75, 3.318);
        connection(54.27, -11.06, 2.573);

        row(
            -7.538,
            [
                21, 33, 41, 70, 83, 94, 119, 128, 134, 148, 169, 177, 185, 193, 201, 213, 225, 249,
                257, 269, 281, 294, 303, 311,
            ],
        );

        row(8.337, [126, 137, 148, 166, 181, 194, 206, 214]);
    }
};

export const prepareDzerzhinskogoStreet = (cityData, helpers) => {
    const {frame, apron, entry} = helpers;
    const {roads} = cityData.plan;
    const cover = cityData.plantingCover;
    const shop = parkingFrame(frame, roads[1830]);
    const market = parkingFrame(frame, roads[2161]);

    // карман у дома 24/2, въезд с дворового проезда
    apron(shop, -13.016, 1.454, -3.324, 10.874, -0.024, cover);
    entry(1830, -1, 364.464, 375.61);
    // поперечный ряд у магазинов на углу Кооперативной
    apron(market, 5.28, -13.648, 33.75, 1.732, -0.024, cover);
    apron(market, 2.4, -5.921, 5.31, 1.532, -0.024, cover);
    entry(2161, 1, 25.3, 32.847);
    prepareSchoolApproach(roads[1830], helpers);
    prepareSchoolApproach(roads[2161], helpers);
    roads[1830].vergeCover = cover;
    roads[2161].vergeCover = cover;
};

// сплошные отрезки осевой между переходами и боковыми проездами
export const drawDzerzhinskogoMarkings = (roads, {stroke, follow}) => {
    const line = (id, segments) => {
        for (const [start, end] of segments) {
            stroke(follow(roads[id], 0, start, end), 0.139, 0.023);
        }
    };

    line(1830, [
        [18.417, 41.823],
        [244.99, 265.693],
        [294.336, 321.065],
        [325.104, 356.37],
        [361.43, 368.493],
        [413.209, 463.975],
        [468.981, 478.218],
        [507.422, 525.445],
        [530.737, 542.871],
        [547.552, 558.413],
        [563.761, 586.916],
        [628.981, 655.426],
    ]);

    line(2161, [
        [8.374, 23.778],
        [34.551, 51.721],
        [60.327, 97.921],
        [129.49, 157.476],
        [162.523, 183.696],
        [340.617, 366.044],
    ]);
};
