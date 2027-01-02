import {clamp} from '../../../core/planar.js';

const spanRise = 9.874;

export const bolshevoViaductGrades = [
    [2226, 141, 142, spanRise, 249.1, 187.6],
    // у северного устоя обе балки проходят над дорожкой между торговыми центрами
    [2298, 0, 65.081, spanRise, 186.4],
    [2237, 104, 167, spanRise, 186.4, 235.6],
];

// the two independent decks include the slightly elevated ends of the six approaches
const cuts = [
    [2226, 0, Infinity, 32.421, Infinity],
    [2298, 0, Infinity, 0, Infinity],
    [2237, 0, Infinity, 0, 294.133],
    [2263, 186, Infinity, Infinity, Infinity],
    [2274, 0, 83, Infinity, Infinity],
];

export const prepareBolshevoViaductAxes = roads => {
    for (const [id, lo, hi, start, end] of cuts) {
        const r = roads[id];
        r.bolshevo = {lo, hi: Math.min(hi, r.length), start, end};
    }

    const road = roads[2226];
    const exit = roads[2298];
    const receiving = exit.crosses[0].node.edges.find(e => e.road === exit);
    const approach = road.crosses.at(-1).node.edges.find(e => e.road === road).reverse;

    const length = 42.314,
        spread = road.half - exit.half;

    approach.leave = length;
    receiving.enter = 5.413;
    receiving.mergeLane = 1;
    approach.moves = new Map([[receiving, [0, 1, 1]]]);

    road.halfAt = d => {
        const f = clamp((road.length - d) / length, 0, 1);
        return exit.half + spread * f * f * (3 - 2 * f);
    };

    road.blend = (d, side) => {
        const f = (road.halfAt(d) - exit.half) / spread;
        const to = clamp(1 + (2 * side) / road.stripe, -1, 1) * exit.stripe * 0.5;
        return side * f + to * (1 - f);
    };
};

export const getBolshevoDeckPoint = (road, d) => {
    const u = road.at(d);
    const lift = road.lift(d);
    const half = road.halfAt?.(d) ?? road.half;
    return {...u, lift, edge: half, extent: half + road.walk};
};

export const sampleBolshevoDeck = road => {
    const {lo, hi, start, end} = road.bolshevo;
    const nodes = [0, lo, start, end, hi, road.length].filter(x => x <= road.length);
    nodes.sort((a, b) => a - b);
    const samples = [getBolshevoDeckPoint(road, 0)];

    for (let i = 1; i < nodes.length; i++) {
        const a = nodes[i - 1],
            len = nodes[i] - a;

        const n = Math.ceil(len / (road.halfAt ? 2.379 : 4.434));

        for (let k = 1; k <= n; k++) {
            samples.push(getBolshevoDeckPoint(road, a + (len * k) / n));
        }
    }

    return samples;
};

const concrete = [0.854, 0.846, 0.829];
const base = [0.414, 0.426, 0.448];
const silver = [1.046, 1.04, 1.039];
const web = [0.271, 0.334, 0.376];
const flange = [0.437, 0.496, 0.563];

export const buildBolshevoDeckSection = (r, a, b, bridge, strip) => {
    const at = (a.d + b.d) * 0.5;
    const {start, end} = r.bolshevo;
    const raised = at > start && at < end;

    const border = (u, v, h, k, t, scale = 3.271, wall = false) =>
        strip(bridge, a, b, u, v, h, k, t, scale, wall);

    for (const s of [-1, 1]) {
        const edge = k => p => s * (p.edge + k),
            wall = k => p => s * (p.extent + k);

        border(edge(-0.014), edge(0.064), -0.19, 0.158, base, 2.1, true);
        border(edge(0.061), edge(0.28), 0.158, 0.136, silver);
        border(edge(0.28), wall(0.016), 0.135, 0.098, concrete);
        border(wall(0), wall(0.032), -0.291, 0.099, silver, 3.737, true);

        if (raised) {
            border(wall(0.026), wall(0.061), -0.536, -0.288, concrete, 4.76, true);
            border(wall(0.065), wall(0.053), -0.572, -0.514, base, 2.4, true);
        } else if (Math.max(a.lift, b.lift) > 0.074) {
            border(
                wall(-0.081),
                wall(0.012),
                -Math.max(a.lift, b.lift) - 0.32,
                -0.291,
                concrete,
                4.33,
                true,
            );
        }
    }

    if (!raised) {
        return;
    }

    border(
        p => p.extent + 0.051,
        p => -p.extent - 0.051,
        -0.542,
        -0.542,
        base,
        3.717,
    );

    // longitudinal steel I girders with wide bottom flanges
    for (const v of [-0.739, -0.246, 0.246, 0.739]) {
        const beam = k => p => p.extent * v + k;
        border(beam(-0.101), beam(-0.087), -0.513, -1.528, web, 3.23, true);
        border(beam(0.087), beam(0.101), -1.528, -0.513, web, 3.23, true);
        border(beam(0.357), beam(-0.357), -1.603, -1.603, flange, 2.731);

        for (const s of [-1, 1]) {
            border(beam(s * 0.357), beam(s * 0.353), -1.603, -1.497, flange, 2.852, true);
        }
    }
};
