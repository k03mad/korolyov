import {prepareBolshevoViaductAxes} from './bolshevo-viaduct-deck.js';

// exit roads in order from left to right, then the permitted movements per lane
const approaches = [
    [521, 518, 521, 436, 'LS SR'],
    [326, 337, 0, 220, 'L R'],
    [383, 386, 333, 0, 'L S S'],
    [336, 0, 335, 386, 'S S SR'],
    [1842, 2129, 2123, 0, 'L L S'],
    [2060, 2135, 1853, 0, 'L S'],
    [2055, 1853, 2129, 0, 'L S S'],
    [2137, 2123, 2135, 0, 'L S S'],
    [235, 225, 250, 0, 'L S'],
    [244, 0, 227, 239, 'S R'],
    [250, 242, 238, 0, 'LS S'],
    [291, 0, 601, 610, 'S S S S SR R'],
    [611, 0, 594, 618, 'S SR R'],
    [634, 0, 585, 586, 'S S R'],
    [848, 0, 848, 918, 'S SR'],
    [917, 995, 1036, 0, 'L S S'],
    [982, 985, 982, 0, 'L S S'],
    [1312, 0, 1331, 1332, 'S S S S S R'],
    [1316, 0, 1326, 1313, 'S S S S S R'],
    [1414, 0, 1427, 1431, 'S S S S S R'],
    [1463, 1492, 1505, 0, 'L S'],
    [1783, 1804, 1809, 1863, 'L S R'],
    [1816, 1804, 1818, 1820, 'LS S R'],
    [1820, 0, 1804, 1818, 'S R'],
    [1884, 1886, 1879, 1828, 'L S S S R'],
    [1885, 1886, 1880, 1830, 'L S SR'],
    [2154, 0, 2153, 1242, 'S S R R'],
    [2177, 0, 2143, 2147, 'S S R'],
    [2216, 2194, 2224, 0, 'L S S'],
    [2264, 0, 2287, 2270, 'S R'],
    [2729, 2664, 2744, 0, 'L S'],
];

// the centre of a junction may occupy several links in the street map
// reserve it for a single continuous turn without removing those links from GPS
const join = (roads, ids, controller) => {
    const nodes = new Set();
    const joint = {};

    for (const arm of ids) {
        const [id, end = -1] = Array.isArray(arm) ? arm : [arm];
        const c = roads[id].crosses;
        nodes.add(c.at(end - 1).node);
        nodes.add(c.at(end).node);
    }

    const arms = [];

    for (const n of nodes) {
        n.joint = joint;

        for (const e of n.edges) {
            if (!nodes.has(e.to) && !e.road.local) {
                arms.push(e);
            }
        }
    }

    for (const e of arms) {
        e.reverse.exits = arms;

        if (controller && !e.reverse.wrongWay) {
            e.reverse.control = controller;

            e.reverse.phase =
                e.road.id === 2137 ||
                e.road.id === 2055 ||
                e.road.id === 383 ||
                e.road.id === 335 ||
                e.road.id === 217
                    ? 0
                    : 1;
        }
    }
};

// a driver must clear both carriageways of a divided avenue before waiting again
const across = (road, index, first, last) => {
    const a = road.crosses[index].node,
        b = road.crosses[index + 1].node;

    const forward = a.edges.find(e => e.road === road && e.to === b);
    const one = forward.reverse;
    const joint = {};
    b.joint = joint;
    a.joint = joint;
    forward.across = b.edges.find(e => e.road.id === last && e !== one);
    one.across = a.edges.find(e => e.road.id === first && e !== forward);

    for (const node of [a, b]) {
        for (const e of node.edges) {
            const rules = e.reverse.moves;

            if (!rules) {
                continue;
            }

            for (const entry of [one, forward]) {
                if (entry.across && rules.has(entry)) {
                    rules.set(entry.across, rules.get(entry));
                    rules.delete(entry);
                }
            }
        }
    }
};

// a queue on one of these tiny triangular junctions must not block its own exit
const island = (limit, links) => {
    const area = {limit};

    for (const edge of links) {
        edge.reverse.island = area;
        edge.island = area;
    }

    return area;
};

// a pair of through lanes receives the entrance at its outside edge
const merge = (arm, trunk, receiving, entry, main) => {
    receiving.mergeLane = 1;
    arm.moves = new Map([[receiving, [1]]]);
    arm.leave = entry;
    trunk.leave = main;
    trunk.priority = true;
};

const junctionSpace = plan => {
    const {roads} = plan;
    across(roads[1886], 0, 1830, 1828);
    across(roads[1804], 0, 1820, 1863);
    across(roads[2128], 0, 2134, 2058);
    across(roads[2124], 0, 2059, 1836);
    across(roads[1784], roads[1784].crosses.length - 2, 1784, 142);

    // entrances meeting at an acute angle share part of their approach
    for (const [id, index, reach] of [
        [1021, 1, 16.3],
        [2140, 1, 21.13],
        [1458, 0, 13.7],
        [1458, 1, 9.34],
        [1884, 0, 20.18],
        [1314, 1, 17.41],
        [981, 0, 16.9],
        [917, 3, 13.43],
        [235, 0, 27.214],
    ]) {
        roads[id].crosses[index].node.reach = reach;
    }

    // keep clear of the opposing lane at the point where the two branches meet
    roads[238].taper = {dir: 1, origin: roads[238].length, length: 27.264, end: 1.591};
    // separate the opposing arms of the fork before they become one carriageway
    roads[590].keepRight = d => 1.802 * Math.max(0, 1 - (roads[590].length - d) / 17.453);
    roads[605].keepRight = d => 1.802 * Math.max(0, 1 - d / 17.453);
    roads[609].crosses.at(-1).node.reach = 11.827;
    roads[226].keepRight = d => 1.531 * Math.max(0, 1 - d / 17.64);
    // a splitter island narrows to a shared point on each of these slip roads
    roads[2058].keepRight = d => 1.587 * Math.max(0, 1 - (roads[2058].length - d) / 27.77);
    roads[2067].keepRight = d => 1.586 * Math.max(0, 1 - d / 26.43);
    roads[2259].keepRight = d => 1.543 * Math.max(0, 1 - (roads[2259].length - d) / 18.71);
    roads[2260].keepRight = d => 1.536 * Math.max(0, 1 - d / 16.73);
    roads[2286].keepRight = d => 1.688 - 0.906 * Math.min(1, (roads[2286].length - d) / 16);
    roads[2262].keepRight = d => 1.689 * Math.max(0, 1 - d / 29.6);
    roads[1880].keepRight = d => 1.111 * Math.max(0, 1 - (roads[1880].length - d) / 24.3);
    roads[911].keepRight = d => 1.111 * Math.max(0, 1 - d / 29.7);

    const inbound = (id, j = -1) =>
        roads[id].crosses.at(j).node.edges.find(e => e.road.id === id && e.dir < 0).reverse;

    merge(inbound(607), inbound(615), inbound(288, 1), 23.944, 24.126);
    merge(inbound(11), inbound(17, 2), inbound(17), 19.368, 20.313);
    merge(inbound(1432), inbound(1434).reverse, inbound(1457).reverse, 38.266, 37.831);
    merge(inbound(1454), inbound(1438), inbound(1455), 37.218, 38.625);
    inbound(1438).moves = new Map([[inbound(1455), [0, 1]]]);

    inbound(1455).reverse.moves = new Map([
        [inbound(1439), [0, 1]],
        [inbound(1453), [-1, 0]],
    ]);

    // the middle lane of the three-lane service road is shared at the join
    const left = inbound(610);
    const right = inbound(282);
    const both = inbound(612);
    left.moves = new Map([[both, [0, 1]]]);
    right.moves = new Map([[both, [1, 2]]]);
    left.leave = 63.992;
    right.leave = 64.227;
    both.mergeLane = 1;
    right.priority = true;

    // a right turn towards Chaikovskogo takes the slip lane before the island
    const corner = inbound(521, 1),
        returningWest = inbound(521).reverse;

    returningWest.moves = new Map([
        [corner.reverse, [0, 1]],
        [inbound(436, 1), [0, -1]],
    ]);

    // a driver going east must turn left at the lights, never across the nose
    inbound(521).moves = new Map([[inbound(517, 1), [0, 1]]]);
    inbound(506).moves = new Map([[inbound(505, 1), [0]]]);
    // the yield on Lermontova opens into the eastern carriageway only
    inbound(439, 1).reverse.moves = new Map([[inbound(516), [1]]]);
    const fork = inbound(517, 1).reverse;

    fork.moves = new Map([
        [returningWest, [0, 1]],
        [inbound(506), [-1, 0]],
    ]);

    // keep the two lanes from Kommunalnaya on the outside of the four-lane exit
    // curved right turns join the outer lane, with a clear view of the through stream
    for (const id of [1827, 1829, 2062]) {
        const e = inbound(id);
        e.outer = 2;
        e.to.reach = 17.16;
        e.setback = 5.632;
    }

    inbound(2061).setback = 5.712;

    inbound(2055, 1).moves = new Map([
        [inbound(2055), [0, 1, 2]],
        [inbound(2061), [-1, -1, 0]],
    ]);

    const approach = inbound(1936);

    approach.moves = new Map([
        [inbound(1842), [0, 1, 2]],
        [inbound(1829), [-1, -1, 0]],
    ]);

    roads[1936].arrows = {entry: approach, cells: ['L', 'L', 'SR'], straight: 1842};
    inbound(2157).setback = 5.432;
    inbound(2181).setback = 2.633;
    // the centre line stops north of the painted bus island at Podlipki
    roads[762].handPaint = d => roads[762].length - 6.14 - d;
    roads[786].handPaint = () => 0;
    // у Болшева разметка повторяет треугольник из разделительных столбиков
    roads[2261].handPaint = () => 0;
    roads[2266].handPaint = () => 0;
    // у Школьной на Гражданской остаются зебры и разметка самих неровностей
    roads[2227].handPaint = d => d - 64.213;
    roads[2233].handPaint = d => d - 148.741;
    roads[333].taper = {dir: 1, origin: roads[333].length, length: 32.83, end: 1.482};
    roads[333].handPaint = d => roads[333].length - 40 - d;
    roads[336].handPaint = d => d - 40;
    roads[450].handPaint = d => d - 22;
    roads[336].openLeft = true;
    roads[336].keepRight = d => 1.775 * Math.max(0, 1 - d / 24.83);
    // a van swings wide when following the sharp bend onto the railway alley
    inbound(2704).to.reach = 10.892;
    // keep clear of the swept rear corner of vans turning into Polevoy proezd
    inbound(2194).to.reach = 10.644;
    inbound(2194).setback = 2.416;

    inbound(2245).moves = new Map([
        [inbound(2214), [0, 1, 2]],
        [inbound(2194).reverse, [-1, -1, 0]],
    ]);

    // Lenin Street crosses both carriageways. Allow for the tail swing of a coach
    const exitLenina = inbound(326);
    exitLenina.to.reach = 12.72;
    exitLenina.setback = 5.147;
    exitLenina.moves.get(inbound(337, 1))[0] = 1;
    // the inner lane may branch behind the globe and fans out to both exits
    const square = inbound(386);
    const bend = inbound(381);

    square.moves = new Map([
        [inbound(377, 1), [0, 1]],
        [bend, [0, -1]],
    ]);

    square.fan = [[0, 0, 1], [1]];
    square.fanExit = bend;

    bend.moves = new Map([
        [inbound(382), [0, -1]],
        [inbound(378, 1), [-1, 0]],
    ]);

    bend.to.reach = 8.451;
    inbound(382).outer = 2;
    inbound(382).setback = 5.712;
    inbound(382).to.reach = 17.462;
    inbound(1314).outer = 1;
    inbound(35).outer = 1;
    // the inside lane would meet the opposite slip road before the merge
    const exit = inbound(944);

    exit.moves = new Map(
        exit.to.edges.filter(e => !e.wrongWay).map(e => [e, e.road.id === 950 ? [1, 1] : [0, 0]]),
    );

    inbound(950).outer = 1;
    inbound(950).setback = 3.12;
    inbound(917).setback = 3.764;

    inbound(1883).fan = [
        [0, 1, 1],
        [2, 2, 3, 3, 4],
    ];

    inbound(2259).setback = 2.633;
    inbound(1229).outer = 2;
    inbound(1229).setback = 6.752;
    inbound(1784, -2).setback = 3.817;
    // leave space for the front overhang of a lorry turning from Legostaeva
    inbound(1805, 1).reverse.setback = 2.783;
    inbound(1823).to.reach = 9.752;
    // a coach approaching the elbow needs the whole bend to straighten its tail
    inbound(1784, 2).to.reach = 13.474;
    inbound(1784, 2).setback = 1.927;
    // through traffic has priority where the two branches of Michurina meet
    inbound(1347, 4).priority = true;
    inbound(1350).to.reach = 13.452;
    // a clear sight line for the temporary bridge exit and the U-turn joining it
    inbound(1042).leave = 10.187;
    inbound(3043).leave = 10.187;
    inbound(1042).setback = 2.451;
    inbound(3043).priority = true;
    // the first seven metres of Stantsionnaya are part of the bend, not a parking space
    inbound(2643).leave = 13.392;
    inbound(2643).reverse.enter = 13.392;
    // the southbound approach on Lenina meets the outside lane at the roundabout
    inbound(535).outer = 1;
    inbound(535).leave = 10.601;
    inbound(534).enter = 3.252;
    inbound(534).leave = 7.126;
    inbound(582).moves = new Map([[inbound(534, 1), [0, 1]]]);
    inbound(582).leave = 11.382;

    inbound(534, 1).moves = new Map([
        [inbound(534), [0, 1]],
        [inbound(536), [-1, 0]],
    ]);

    inbound(534).moves = new Map([
        [inbound(530, 1), [0, 1]],
        [inbound(326, 1), [0, 0]],
    ]);

    // keep enough stopping room after the driveway opposite VLKSM
    inbound(1181).enter = 3.672;
    inbound(1180).leave = 3.672;
    inbound(1818).setback = 6.881;
    inbound(1219).setback = 2.23;
    inbound(1505).setback = 11.341;
    // leave a clear turning space before the last wall, gate or fence
    inbound(50).turnAt = 14.4;
    inbound(328).turnAt = 22.386;
    inbound(2012, 1).reverse.turnAt = 12.77;
    inbound(2498).turnAt = 18.43;
    inbound(3006).turnAt = 28.91;
    // a left turn from Bolshevskoe uses the full width of the fork until Vatutina
    inbound(1505).clearance = inbound(1492, 1);
    const vatutina = roads[1381];

    vatutina.keepRight = (d, dir) =>
        dir * 0.53 * Math.min(1, Math.max(0, (d - vatutina.length + 36) / 21.91));

    const slip = roads[1505];

    slip.keepRight = (d, dir) =>
        dir > 0 ? -0.689 * Math.min(1, Math.max(0, (d - slip.length + 33.2) / 12.44)) : 0;

    inbound(2665).outer = 1;
    inbound(2664).bypass = 2665;

    const ring = inbound(2316),
        south = inbound(2323);

    const pastSatellite = inbound(2352);
    const north = inbound(2353, 1);

    ring.moves = new Map([
        [inbound(2257, 1), [0, 1, 2]],
        [pastSatellite, [0, 1, 2]],
        [north, [-1, -1, 0]],
    ]);

    south.moves = new Map([
        [inbound(2324), [0, 1, 2]],
        [inbound(2345), [-1, 1, 2]],
    ]);

    const radial = north.reverse;

    radial.moves = new Map([
        [pastSatellite, [2]],
        [inbound(2257, 1), [2]],
    ]);

    // keep long queues of joining traffic clear of the outer lane on the circle
    inbound(2018).leave = 26.117;
    inbound(2324).leave = 20.316;
    inbound(2225).leave = 29.867;
    pastSatellite.enter = 2.632;
    pastSatellite.leave = 20.243;

    island(5, [
        inbound(530, 1),
        inbound(530, 2),
        inbound(530, 3),
        inbound(530),
        inbound(534, 1),
        inbound(534),
    ]);

    island(14, [inbound(2316, 1), ring, pastSatellite, south, inbound(2324)]);

    // a standing bus at Shkolnaya can otherwise tie up both lanes all the way around
    island(
        4,
        [2292, 2293, 2296, 2295, 2297].map(id => inbound(id)),
    ).exits = true;

    island(2, [inbound(2664), inbound(2665), inbound(2729)]);
    // a van cannot wait between these two turns without its tail projecting into a lane
    roads[1458].turnLength = 4.935;
    island(5, [inbound(1458), inbound(1492, 1), inbound(1492, 2), inbound(1505)]);
    // keep the three short sides of this triangular junction in the same reservation
    const link = inbound(995);
    const spur = inbound(919);
    const returning = inbound(998);
    spur.from.joint = {};
    link.to.joint = spur.from.joint;
    link.from.joint = spur.from.joint;
    link.across = link.to.edges.find(e => e.road.id === 1028);
    spur.across = spur.to.edges.find(e => e.road.id === 1036);
    returning.across = returning.to.edges.find(e => e.road.id === 941);
    inbound(919, 1).bypass = 941;
    // leave the inside of the small turning island clear for traffic coming back round
    const {moves} = inbound(917);
    moves.delete(link);
    moves.set(link.across, [1, -1, -1]);
};

export const prepareLaneArrows = plan => {
    // a left turn at Mozzhorina crosses the other carriageway before Tereshkovoy
    join(plan.roads, [351], 193);
    join(plan.roads, [[379, 1], 379, 380], 192);
    join(plan.roads, [2119, 2120, 2132, 2136], 191);
    join(plan.roads, [1546]);
    join(plan.roads, [1569]);
    join(plan.roads, [1921]);
    // the west arm at Zagoryanskaya is shorter than its two bends and a waiting van
    join(plan.roads, [plan.accessStart + 11]);
    join(plan.roads, [2213]);
    // the two side roads here are only five metres apart
    join(plan.roads, [281]);
    // the bend from Sportivnaya is already the approach to Stanislavskogo
    join(plan.roads, [[3009, 1]]);
    join(plan.roads, [1415]);
    // the last access road before each of these junctions is shorter than a stopping distance
    join(plan.roads, [[439, 8]]);
    join(plan.roads, [[592, 1]]);
    join(plan.roads, [1607]);
    join(plan.roads, [[2580, 1]]);
    join(plan.roads, [[2641, 1]]);
    join(plan.roads, [[1217, 4]]);
    join(plan.roads, [[1104, 11]]);
    join(plan.roads, [532]);
    // a single swept movement across the painted triangle on the north of the Sputnik island
    join(plan.roads, [2325, 2338, 2322]);

    for (const [id, left, straight, right, pattern] of approaches) {
        const road = plan.roads[id];
        const exits = [left, straight, right];
        const cells = pattern.split(' ');

        const node = road.crosses.find(p => {
            if (p.d <= 1) {
                return false;
            }

            const arms =
                p.node.edges.find(e => e.road === road && e.dir < 0)?.reverse.exits || p.node.edges;

            return exits.every(k => !k || arms.some(e => !e.wrongWay && e.road.id === k));
        })?.node;

        const entry = node?.edges.find(e => e.road === road && e.dir < 0)?.reverse;

        if (!entry || cells.length !== road.laneCount) {
            continue;
        }

        const moves = new Map();

        for (const exit of entry.exits || node.edges) {
            if (exit.wrongWay || exit === entry.reverse || exit.road.local) {
                continue;
            }

            const dir = exits.indexOf(exit.road.id);

            if (dir === -1) {
                continue;
            }

            const arrow = 'LSR'[dir];
            const n = exit.dir > 0 ? exit.road.laneCount : exit.road.reverseCount;
            const first = cells.findIndex(c => c.includes(arrow));
            const count = cells.filter(c => c.includes(arrow)).length;

            let offset;

            if (dir === 0) {
                offset = 0;
            } else {
                offset = dir === 2 ? n - count : Math.min(first, Math.max(0, n - count));
            }

            moves.set(
                exit,
                cells.map((c, i) =>
                    c.includes(arrow) ? Math.min(n - 1, Math.max(0, i - first + offset)) : -1,
                ),
            );
        }

        entry.moves = moves;
        road.arrows = {entry, cells, straight};
    }

    // the extra lane peels off before the crossing and ends at the far kerb
    const west = plan.roads[982];
    west.openLeft = true;
    west.crosses.at(-1).node.edges.find(e => e.road === west).reverse.closeLeft = true;
    junctionSpace(plan);
    prepareBolshevoViaductAxes(plan.roads);
};

const paint = [1.077, 1.051, 0.964];

export const paintLaneControlLines = (cityData, markings, strip) => {
    const bar = (r, d, l, h, col = paint, raised = 0.037) => {
        const a = r.at(d - 0.189),
            b = r.at(d + 0.189);

        a.lift = r.lift(a.d);
        b.lift = r.lift(b.d);
        strip(markings, a, b, l, h, raised, raised, col);
    };

    // the painted inverted triangle points back at drivers leaving Severnaya
    const exit = cityData.plan.roads[622];
    const centre = exit.at(13.811, -1.691);

    markings.add(centre.x, centre.z, ({vertex, index}) => {
        const v = (d, u) => {
            const p = exit.at(d, u - 1.691);

            return vertex(
                p.x,
                cityData.land(p.x, p.z) + 0.038,
                p.z,
                0,
                1,
                0,
                p.x * 0.17,
                p.z * 0.17,
                ...paint,
            );
        };

        const outer = [v(11.98, -0.742), v(11.98, 0.742), v(15.79, 0)];
        const inner = [v(12.134, -0.569), v(12.134, 0.569), v(15.011, 0)];

        for (let i = 0; i < 3; i++) {
            const n = (i + 1) % 3;
            index.push(outer[i], outer[n], inner[i], inner[i], outer[n], inner[n]);
        }
    });

    for (const {entry: e, line} of cityData.trafficSigns) {
        const {road} = e;
        const divider = (road.divide || 0) + e.dir * 0.156;
        const inside = road.oneWay ? -road.half + 0.146 : divider;
        bar(road, line, inside, e.dir * (road.half - 0.146));
    }

    for (const road of cityData.plan.roads) {
        for (const [start, end, dash = end - start, gap = 0] of road.centerLines ?? []) {
            for (let d = start; d < end; d += dash + gap) {
                const limit = Math.min(d + dash, end);
                let a = road.at(d);
                a.lift = road.lift(d);

                for (let at = d; at < limit; at += 1.976) {
                    const b = road.at(Math.min(at + 1.976, limit));
                    b.lift = road.lift(b.d);
                    strip(markings, a, b, -0.071, 0.071, 0.035, 0.035, paint);
                    a = b;
                }
            }
        }

        if (road.controls && !road.diversion) {
            for (const p of road.controls) {
                const edge = road.half - 0.143;

                if (road.oneWay) {
                    bar(road, p.d - 5.92, -edge, edge);
                } else {
                    for (const s of [-1, 1]) {
                        bar(road, p.d - s * 5.92, s * 0.171, s * edge);
                    }
                }
            }
        }

        const marks = road.arrows;

        if (!marks) {
            continue;
        }

        const {cells, entry} = marks;
        const from = entry.end - entry.to.max;
        const line = entry.stopLine ?? (road.crossing ? road.crossing.d - 5.92 : from - 3.343);
        const length = road.rim ? 1.39 : 1;

        for (let i = 0; i < cells.length; i++) {
            const lateral = road.stripe * (i + 0.5 + road.lanes * 0.5 - road.laneCount);
            const arrows = cells[i];
            const k = road.rim ? 2 : 1;

            for (let j = 0; j <= k; j++) {
                const d = line - length * (6.271 + j * 25.91);

                if (d < 5 || road.zebras?.some(p => Math.abs(p.d - d) < 5.856)) {
                    continue;
                }

                const base = road.at(d, lateral);

                // a straight shaft and separate barbs retain their width on bends and grades
                markings.add(base.x, base.z, ({vertex, index}) => {
                    const shape = coords => {
                        const ids = coords.map(([x, z]) => {
                            const at = d + z * length;
                            const p = road.at(at, lateral + x);

                            return vertex(
                                p.x,
                                cityData.land(p.x, p.z) + road.lift(at) + 0.038,
                                p.z,
                                0,
                                1,
                                0,
                                p.x * 0.17,
                                p.z * 0.17,
                                ...paint,
                            );
                        });

                        const [a, b, c] = coords;

                        const direct =
                            (b[0] - a[0]) * (c[1] - a[1]) > (b[1] - a[1]) * (c[0] - a[0]);

                        const [u, v] = direct ? [ids[1], ids[2]] : [ids[2], ids[1]];
                        index.push(ids[0], u, v);

                        if (ids.length === 4) {
                            index.push(v, u, ids[3]);
                        }
                    };

                    const end = arrows.includes('S') ? 1.133 : 0.374;

                    shape([
                        [-0.109, -2.496],
                        [0.109, -2.496],
                        [-0.109, end],
                        [0.109, end],
                    ]);

                    if (arrows.includes('S')) {
                        shape([
                            [-0.405, 0.842],
                            [0.405, 0.842],
                            [0, 2.095],
                        ]);
                    }

                    for (const s of [-1, 1]) {
                        if (!arrows.includes(s === 1 ? 'R' : 'L')) {
                            continue;
                        }

                        const width = 0.621 * s;

                        shape([
                            [-0.109 * s, 0.397],
                            [0.109 * s, 0.146],
                            [width, 1.056],
                            [width, 0.699],
                        ]);

                        shape([
                            [width, 0.699],
                            [width, 1.056],
                            [s * 0.897, 0.699],
                            [s * 0.897, 1.056],
                        ]);

                        shape([
                            [s * 0.796, 0.394],
                            [s * 0.796, 1.341],
                            [s * 1.479, 0.872],
                        ]);
                    }
                });
            }
        }
    }
};
