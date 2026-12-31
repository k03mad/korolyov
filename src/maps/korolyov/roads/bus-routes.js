import {approachLane} from '../../../traffic/simulation/lane-geometry.js';

// the order follows the main corridors between the stations, with separate return legs
const shuttle = [
    [562, 561, 572, 670, 638, 615, 383, 366, 352, 207, 49],
    [
        49, 50, 72, 67, 152, 173, 206, 337, 342, 365, 384, 618, 616, 639, 682, 604, 581, 490, 491,
        492,
    ],
    [751, 383, 366, 352, 207, 49, 72, 67, 173],
    [233, 236, 407, 417, 436, 435, 473, 463, 756, 744, 759, 751],
    [701, 832, 630, 321, 315, 280, 258, 252, 121, 105, 67, 152, 173],
    [49, 50, 72, 104, 120, 253, 264, 281, 316, 633, 669, 685],
    [
        20, 72, 67, 152, 173, 206, 337, 342, 365, 384, 618, 616, 639, 682, 604, 581, 490, 491, 492,
        515,
    ],
    [562, 561, 572, 670, 638, 615, 383, 366, 352, 207, 49, 50, 27, 26],
    [233, 236, 407, 420, 431, 744, 759, 751, 630, 321, 315],
    [316, 633, 749, 760, 743, 430, 419, 408, 241],
    [233, 236, 407, 417, 436, 435, 473, 463],
    [481, 475, 433, 437, 418, 408, 241],
    [49, 50, 72, 104, 120, 93],
    [92, 126, 207, 173],
    [49, 50, 72, 67, 152, 173, 206, 337, 342, 365, 384, 618, 749, 747, 775, 793, 790, 787],
    [823, 786, 791, 792, 774, 752, 751, 383, 366, 352, 207, 173],
    [540, 572, 670, 638, 615, 383, 366, 352, 207],
    [49, 50, 72, 104, 120, 253, 264, 281, 302, 519, 540],
    [49, 50, 72, 104, 120, 253, 264, 281, 302, 487, 1, 2],
    [275, 301, 280, 258, 252, 207, 173],
    [615, 537, 487, 1, 2],
    [275, 536, 538, 616],
    [233, 236, 407, 417, 436, 435, 473, 463, 756, 744, 759, 751],
    [749, 760, 755, 757, 481, 475, 433, 437, 418, 408, 241],
    [233, 236, 407, 420, 431, 757],
    [756, 742, 830, 831, 430, 419, 408, 241],
    [233, 236, 407, 420, 431, 744, 759, 751],
    [749, 760, 743, 430, 419, 408, 241],
    [615, 537, 487, 1, 2, 845, 843, 10],
    [10, 7, 844, 5, 3, 275, 536, 538, 616],
];

const coaches = [
    [
        555, 520, 301, 280, 258, 252, 121, 105, 67, 152, 173, 206, 337, 342, 365, 384, 618, 616,
        639, 682, 604, 581, 490, 491,
    ],
    [
        49, 50, 72, 104, 120, 253, 264, 281, 302, 519, 540, 572, 670, 638, 615, 383, 366, 352, 207,
        173,
    ],
    [562, 561, 572, 670, 638, 615, 383, 366, 352, 207, 49, 50, 27, 26],
];

const getRoadWeight = road => {
    if (road.rank >= 3) {
        return 1;
    }

    return road.rank === 2 ? 1.062 : 1.55;
};

// connect stops on directed links, respecting the through movements of divided intersections
const span = (a, b, coach) => {
    if (a === b) {
        return [];
    }

    const active = new Map(),
        best = new Map();

    const finish = b.from;
    const limit = Math.hypot(a.to.x - finish.x, a.to.z - finish.z) * 2.08 + 1020;

    const visit = (edge, cost, prev) => {
        const tip = edge.to;
        const d = edge === b ? 0 : Math.hypot(tip.x - finish.x, tip.z - finish.z);

        if (d > limit || cost >= (best.get(edge) ?? Infinity)) {
            return;
        }

        best.set(edge, cost);
        active.set(edge, {edge, cost, prev, key: cost + d});
    };

    visit(a, 0, null);

    while (active.size > 0) {
        let h;

        for (const n of active.values()) {
            if (!h || n.key < h.key) {
                h = n;
            }
        }

        const {edge, cost} = h;

        if (edge === b) {
            const links = [];

            while (h.prev) {
                links.push(h.edge);
                h = h.prev;
            }

            links.reverse();
            return links;
        }

        active.delete(edge);

        if (cost > limit) {
            continue;
        }

        const p = edge.road.at(edge.end);
        const s = edge.dir * p.s;
        const c = edge.dir * p.c;

        for (const raw of edge.exits || edge.to.edges) {
            if (
                raw === edge.reverse ||
                raw.wrongWay ||
                raw.road.local ||
                raw.road.quay ||
                raw.road.id === edge.bypass
            ) {
                continue;
            }

            const next = raw.across || raw,
                {road} = next;

            if (
                (road.turnLength && road.turnLength < (coach ? 11.44 : 6.088)) ||
                (edge.moves && !edge.moves.get(next)?.some(l => l >= 0))
            ) {
                continue;
            }

            const q = road.at(next.start);
            const dot = (q.s * s + q.c * c) * next.dir;

            if (dot < (edge.to.reach ? -0.33 : -0.78)) {
                continue;
            }

            let turn;

            if (dot < 0.84) {
                turn = 28;
            } else {
                turn = dot < 0.94 ? 12 : 0;
            }

            const weight = next === b ? 0 : next.length * getRoadWeight(road);

            visit(next, cost + turn + weight, h);
        }
    }
};

// work backwards from the next turn to pick a legal lane for each approach
export const prepareKorolyovBusRoutes = function* (cityData) {
    const byIndex = new Map();

    for (const stop of cityData.boarding) {
        const c = stop.road.crosses;
        const start = c.find(p => p.d > stop.d - 0.001)?.node;
        const flow = start?.edges.find(e => e.road === stop.road && e.dir === -1);

        if (flow) {
            byIndex.set(stop.item, stop.side > 0 ? flow.reverse : flow);
        }
    }

    const service = new Map();
    const between = new Map();

    const connection = (a, b, coach) => {
        if (coach) {
            return span(a, b, true);
        }

        let available = between.get(a);

        if (!available) {
            between.set(a, (available = new Map()));
        }

        if (!available.has(b)) {
            available.set(b, span(a, b, false));
        }

        return available.get(b);
    };

    const run = (links, line, coach) => {
        const route = [];

        for (const link of links) {
            if (!link || link.wrongWay || link.road.local) {
                continue;
            }

            const tail = route.at(-1);
            const path = tail ? connection(tail, link, coach) : [link];

            if (path) {
                route.push(...path);
            }
        }

        let next = null;

        for (let i = route.length - 1; i >= 0; i--) {
            const edge = route[i];
            let t = service.get(edge);

            if (!t) {
                service.set(edge, (t = {shuttles: [], coaches: []}));
            }

            const list = coach ? t.coaches : t.shuttles;
            next = {edge, line, next, lane: approachLane(edge, next)};
            list.push(next);
        }
    };

    const stopEdges = tour => tour.map(item => byIndex.get(item));

    for (const [i, tour] of shuttle.entries()) {
        run(stopEdges(tour), i, false);

        if (i % 3 === 0) {
            yield;
        }
    }

    for (const [i, tour] of coaches.entries()) {
        run(stopEdges(tour), i, true);
    }

    // обе конечные 451-го за пределами карты, на участке у Челюскинской он идёт по дублёру
    for (const [i, item] of [412, 413].entries()) {
        const stop = byIndex.get(item);

        if (!stop) {
            continue;
        }

        const {crosses} = stop.road;
        const approach = crosses[0].node.edges.find(e => e.road.rim && e.wrongWay)?.reverse;
        const exit = crosses.at(-1).node.edges.find(e => e.road.rim && !e.wrongWay);
        run([approach, stop, exit], shuttle.length + i, false);
    }

    cityData.services = service;
};
