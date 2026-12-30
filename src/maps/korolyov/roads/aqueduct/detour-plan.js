import {buildLightPost} from '../../../../city/furniture/fixtures.js';
import {getTravelSpawn} from '../../../../city/roads/directions.js';
import {rect, overlap} from '../../../../core/planar.js';

// local metres at the crossing of the old road and the buried eastern water conduit
export const aqueductCrossingFrame = {
    x: -2244.65,
    z: -699.85,
    a: -0.2833898510441201,
    c: 0.9601131138390577,
    s: -0.27961188929347863,
    at(u, v) {
        return [this.x + this.c * u - this.s * v, this.z + this.s * u + this.c * v];
    },
    local(x, z) {
        return [
            (x - this.x) * this.c + (z - this.z) * this.s,
            (z - this.z) * this.c - (x - this.x) * this.s,
        ];
    },
};

const world = ([u, v]) => aqueductCrossingFrame.at(u, v).map(x => Math.round(x * 10));
const fromWorld = (p, i) => aqueductCrossingFrame.local(p[2 * i] * 0.1, p[2 * i + 1] * 0.1);

const path = (a, b, first, last, n) => {
    const length = b[0] - a[0];
    const arr = [];

    for (let i = 0; i <= n; i++) {
        const t = i / n;
        const s = 1 - t;

        const u = a[0] + length * t,
            v =
                a[1] +
                (b[1] - a[1]) * t * t * (3 - 2 * t) +
                length * t * s * (s * first - t * last);

        arr.push([u, v]);
    }

    return arr;
};

// both curb lines and the yellow stripe share exact centres and tangents
const align = (row, angle, reverse = false) => {
    row.a = angle + (reverse ? Math.PI : 0);
    row.c = Math.cos(row.a);
    row.s = Math.sin(row.a);
};

const metres = ([x, z]) => aqueductCrossingFrame.at(x, z).map(a => a * 10);

// adapt a copy of the ways to the city's October 2026 traffic diagram before building any graph
export const applyAqueductDetour = (links, sides, furniture) => {
    const west = [-14.84, -16.13];
    const east = [14.84, -16.13];
    const gate = [-72.8, -0.165];
    const fork = [47.5, -9.821];
    const slope = 0.217;
    const p = links[1053][5];
    const n = links[1047][5];
    const s = links[1049][5];

    const offset = 2.075 / Math.hypot(slope, 1);
    const upper = [fork[0] + offset * slope, fork[1] - offset];
    const lower = [fork[0] - offset * slope, fork[1] + offset];

    const north = fromWorld(n, 1),
        south = fromWorld(s, 3);

    const westLink = path(west, gate, 0, 0.002, 13);
    const eastLink = path(fork, east, slope, 0, 9);
    const exit = path(lower, south, slope, 0.221, 12);
    const entry = path(north, upper, -0.031, slope, 9);

    const bridge = (points, keys = [0, points.length - 1], flags = 256) => [
        61,
        3,
        83,
        2,
        flags,
        points.flatMap(point => metres(point)),
        keys,
    ];

    const branch = points => [
        86,
        3,
        41.5,
        1,
        1,
        points.flatMap(point => metres(point)),
        [0, points.length - 1],
    ];

    links[1043] = bridge([east, west], [0, 1], 258);
    links[1041] = bridge(eastLink);
    links[1044][5].splice(0, 2, ...metres(westLink[8]));
    links[1047] = [86, 3, 81, 2, 1, n.slice(0, 4), [0, 1]];
    links[1049] = [86, 3, 81, 2, 1, s.slice(-4), [0, 1]];
    links[1053] = [61, 3, 148, 4, 512, [...metres(gate), ...p.slice(4)], [0, p.length / 2 - 2]];
    const start = links.length;
    links.push(bridge(westLink, [0, 8, westLink.length - 1]), branch(entry), branch(exit));

    const points = (key, coords) => {
        sides[key][1] = coords.flatMap(point => world(point));
    };

    points(1288, [
        [14.8, -21.77],
        [-14.8, -21.77],
    ]);

    points(1303, [
        [-14.8, -21.77],
        [-29, -19.49],
        [-51.4, -12.39],
        [-74.9, -14.6],
        fromWorld(sides[1303][1], 2),
    ]);

    points(1289, [
        fromWorld(sides[1289][1], 0),
        [69, -12],
        [49, -15.86],
        [39.35, -18.54],
        [26.5, -20.73],
        [14.8, -21.77],
    ]);

    points(1286, [
        [39.2, 16.7],
        [39.2, 5.7],
        [37.33, -6.1],
        [39.35, -18.54],
    ]);

    sides[1355][1].splice(0, 2, ...world([39.35, -18.54]));
    // one temporary crossing replaces the two separated crossings
    furniture[328] = [2, ...world(eastLink[3])];
    furniture[331] = [4, ...world(eastLink[3])];

    return roads => {
        const deck = roads[1043];
        const ramp = roads[1041];
        const approach = roads[start];

        const inbound = roads[start + 1],
            outbound = roads[start + 2];

        for (const r of [deck, ramp, approach, inbound, outbound]) {
            r.diversion = true;
            r.limit = 10.4;
        }

        align(approach.rows[0], deck.rows.at(-1).a);
        align(ramp.rows.at(-1), deck.rows[0].a);
        align(approach.rows.at(-1), roads[1053].rows[0].a);
        align(ramp.rows[0], aqueductCrossingFrame.a - Math.PI * 0.5 + Math.atan(slope));
        align(inbound.rows.at(-1), ramp.rows[0].a);
        align(outbound.rows[0], ramp.rows[0].a, true);
        align(inbound.rows[0], roads[1047].rows.at(-1).a);
        align(outbound.rows.at(-1), roads[1049].rows[0].a);
        // the two one-way ribbons meet opposite halves of one two-way graph node
        const node = ramp.marks[0];
        inbound.marks[1] = {...inbound.marks[1], x: node.x, z: node.z};
        outbound.marks[0] = {...outbound.marks[0], x: node.x, z: node.z};

        for (const r of [roads[1047], roads[1049], roads[1053]]) {
            const narrowing = r.id === 1047;

            r.taper = {
                works: true,
                dir: narrowing ? 1 : -1,
                origin: narrowing ? r.length : 0,
                length: narrowing ? 32 : 29,
            };

            r.limit = 11.14;
        }
    };
};

export const isInsideAqueductExcavation = (x, z) => {
    const dx = x - aqueductCrossingFrame.x,
        dz = z - aqueductCrossingFrame.z;

    if (Math.abs(dx) > 60 || Math.abs(dz) > 39) {
        return false;
    }

    const u = dx * aqueductCrossingFrame.c + dz * aqueductCrossingFrame.s,
        v = dz * aqueductCrossingFrame.c - dx * aqueductCrossingFrame.s;

    return v > -11.87 && v < 11.63 && u > -44 && u < 34;
};

// keep the selected spawn clear of the excavation and barriers
export const getSafeDetourSpawn = (cityData, initial) => {
    const {x, z, a, y} = initial;
    const body = rect(x, z, 2.1, 4.95, a);
    const {solids, plan} = cityData;
    const level = (y ?? cityData.land(x, z)) - cityData.land(x, z);
    const site = isInsideAqueductExcavation(x, z) && !cityData.street(x, z, -0.01, null, true);

    if (
        !site &&
        !solids.at(x, z).some(b => Math.abs(level - (b.layer || 0)) < 3.64 && overlap(body, b))
    ) {
        return initial;
    }

    const road = site ? plan.closest(x, z, r => r.diversion && !r.oneWay) : plan.locate(x, z, y);
    const p = getTravelSpawn(road, a, solids.at);
    return {x: p.x, z: p.z, a: p.a, y: p.y};
};

// share the same sampled guardrail endpoints between the mesh and the collision grid
export const prepareAqueductBypass = (cityData, block, glow, pave) => {
    const f = aqueductCrossingFrame,
        {land, add} = cityData;

    const {roads} = cityData.plan,
        west = roads.find(r => r.diversion && r.length > 48);

    const deck = roads[1043],
        ramp = roads[1041];

    const origin = land(f.x, f.z);
    const grade = (u, v) => land(...f.at(u, v)) - origin;
    const barriers = [];
    const lamps = [];
    const signs = [];
    const guards = [];

    const post = (u, v, w, d, h, a = 0, lift = 0, material = 'rail') => {
        const b = rect(...f.at(u, v), w, d, a + f.a);
        b.layer = lift;
        b.site = true;
        add(b, h, material);
        return b;
    };

    const pavement = (r, d, side, x) => {
        const p = r.at(d, side * x);
        const [u, v] = f.local(p.x, p.z);
        return {u, v, y: land(p.x, p.z) + r.lift(d) - origin, a: p.a - f.a, lift: r.lift(d)};
    };

    for (const s of [-1, 1]) {
        for (const outer of [true, false]) {
            const points = [];
            const width = outer ? 5.996 : 4.344;

            for (const [road, from, to] of [
                [ramp, outer ? 15.83 : 16.69, ramp.length],
                [deck, 0, deck.length],
                [west, 0, outer ? 22.18 : 28.97],
            ]) {
                const n = Math.ceil((to - from) / 2.07);

                for (let i = points.length > 0 ? 1 : 0; i <= n; i++) {
                    const d = from + ((to - from) * i) / n;
                    const p = pavement(road, d, s, width);
                    const b = points.at(-1);

                    if (b) {
                        const dx = p.u - b.u,
                            dz = p.v - b.v,
                            l = Math.hypot(dx, dz);

                        post(
                            (p.u + b.u) * 0.5,
                            (p.v + b.v) * 0.5,
                            l + 0.011,
                            outer ? 0.094 : 0.249,
                            outer ? 1.244 : 0.815,
                            Math.atan2(dz, dx),
                            (p.lift + b.lift) * 0.5,
                        );
                    }

                    points.push(p);
                }
            }

            guards.push({s, outer, points});
        }
    }

    const boundary = (style, points, lift = 0) => {
        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1],
                [u, v] = points[i];

            const a = Math.atan2(v - z, u - x),
                l = Math.hypot(x - u, z - v);

            let width;

            if (style === 'screen') {
                width = 0.176;
            } else {
                width = style === 'mesh' ? 0.124 : 0.574;
            }

            let h;

            if (style === 'screen') {
                h = 2.081;
            } else {
                h = style === 'mesh' ? 1.084 : 0.786;
            }

            post(
                0.5 * (x + u),
                0.5 * (z + v),
                l + 0.021,
                width,
                h,
                a,
                lift,
                style === 'screen' ? 'wall' : 'rail',
            );

            barriers.push({style, x, z, u, v, a, l, lift});
        }
    };

    // keep the abutments and the closed earthworks on the lower ground layer
    for (const s of [-1, 1]) {
        post(s * 12.01, -16.13, 3.25, 12.634, 3.712, 0, -2.729, 'wall').below = true;
        post(0, s * 11.99 - 0.47, 25.517, 0.738, 2.684, 0, -2.831, 'wall').below = true;
    }

    // plastic blocks, signal net and corrugated construction hoarding
    boundary('mesh', [
        [-42.21, -0.19],
        [-31.6, -5.24],
        [-30.2, -6.47],
    ]);

    boundary('gate', [
        [-42.21, -0.19],
        [-42.51, 7.814],
    ]);

    boundary('screen', [
        [-42.51, 7.814],
        [-28.17, 8.35],
        [-23.274, 8.35],
    ]);

    boundary('mesh', [
        [-23.274, 8.35],
        [-12.628, 8.48],
        [12.32, 8.48],
        [25.67, 8.696],
    ]);

    boundary('gate', [
        [25.67, 8.696],
        [32.76, 8.79],
        [32.76, 1.49],
    ]);

    boundary('mesh', [
        [32.76, 1.49],
        [31.68, -7.04],
    ]);

    boundary('blocks', [
        [43.51, -4.98],
        [50.6, -1.84],
        [56.7, 1.897],
        [62.35, 6.17],
        [68.1, 10.48],
    ]);

    boundary('blocks', [
        [57.74, -6.63],
        [63.18, -5.306],
        [67.84, -4.267],
    ]);

    boundary('blocks', [
        [57.74, -6.63],
        [63.23, -3.38],
        [70.514, 1.959],
    ]);

    const faces = [
        [-114.81, 7.585, 1.562, 'works'],
        [-98.77, 8.028, 1.563, 'limits'],
        [-66.7, 4.23, 1.41, 'narrow'],
        [-61.342, -6.857, -1.838, 'end'],
        [-42.514, 0.221, 1.487, 'closed'],
        [-27.662, -8.311, 1.266, 'warning', 0.76],
        [59.91, -11.646, -1.317, 'warning'],
        [73.926, -9.464, -1.419, 'narrow'],
        [92.714, -11.036, -1.639, 'limits'],
        [103.36, -11.705, -1.617, 'works'],
        [90.425, 21.637, 1.904, 'end'],
        [61.684, -5.429, 2.053, 'divider'],
    ];

    for (const [u, v, a, style, lift = 0] of faces) {
        const y = grade(u, v) + lift;
        signs.push({u, v, a, y, style});
        post(u, v, 0.109, 0.109, style === 'limits' ? 4.74 : 3.72, a, lift);
    }

    const mast = (u, v, side, curved, lift = 0) => {
        const y = grade(u, v) + lift;
        const h = (curved ? 9.181 : 8.843) + lift;

        const body = buildLightPost(
            post(u, v, 0.227, 0.227, h - lift, Math.PI * 0.5, lift),
            origin + y,
            {side: -side, curved},
        );

        glow(f, u, v + side * 2.443, h - 0.23, curved ? 0xff_dd_a1 : 0xf9_f3_de, body);
        const previous = lamps.at(-1);

        if (previous?.side === side) {
            for (const k of curved ? [0, 0.22] : [0]) {
                const left = previous.body;

                cityData.registry.add('highWire', {
                    x: body.x,
                    z: body.z,
                    left,
                    right: body,
                    from: [left.x, left.base + 6.348 + k, left.z],
                    to: [body.x, body.base + 6.348 + k, body.z],
                    dip: Math.hypot(u - previous.u, v - previous.v) * 0.0145,
                });
            }
        }

        lamps.push({u, v, y, side, curved, body});
    };

    mast(-114.69, -9.38, 1, true);
    mast(-68.81, -7.426, 1, true);
    mast(-15.148, -21.859, 1, false, 1.12);
    mast(19.648, -21.675, 1, false, 1.062);
    mast(52.257, -15.268, 1, true);
    mast(102.85, -13.251, 1, true);
    mast(-105.432, 8.256, -1, true);
    mast(-58.861, 6.392, -1, true);
    mast(-34.49, 9.015, -1, true);
    mast(21.398, 9.203, -1, true);
    mast(70.461, 12.719, -1, true);
    mast(113.441, 26.67, -1, true);
    block(f, -23.648, 9.63, 0.835, 0.883, 7.083, 'rail');
    glow(f, -24.4, 8.608, 5.977, 0xff_d2_94);
    // the fenced former alignment no longer has grass or freely accessible pavement
    pave(f, -44.529, -9.912, 34.934, 10.661, 7);
    cityData.bypass = {barriers, guards, lamps, signs};
};
