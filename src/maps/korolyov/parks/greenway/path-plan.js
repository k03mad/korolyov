import {fixture, buildLightPost} from '../../../../city/furniture/fixtures.js';
import {line, spline} from '../../../../city/roads/network.js';
import {rect, random} from '../../../../core/planar.js';

import {prepareGreenwayStairs} from './bank-steps.js';

// common centre lines for the footway, the verge, posts, people and cycle markings
export const adjustGreenwayWidths = sides => {
    for (const [id, r] of [
        [499, 1.357],
        [611, 1.352],
        [608, 1.387],
        [610, 1.391],
        [1092, 2.526],
        [1286, 2.6],
        [1355, 2.6],
        [861, 2.5],
        [872, 2],
        [873, 2],
        [974, 2],
        [1594, 2],
        [1595, 1.51],
        [965, 1.411],
        [966, 1.417],
        [967, 1.348],
        [968, 1.318],
        [969, 1.327],
        [975, 1.5],
        [976, 1.376],
    ]) {
        sides[id][2] = r;
    }

    // keep both strips on dry ground at the coarse four-metre shoreline of the pond
    sides[872][1].splice(-16, 2, -18_814, -28_814, -17_982, -30_018);
    sides[1646][1].splice(0, 2, -18_814, -28_814);
};

const path = (sides, id) => {
    const [, xy, r] = sides[id];
    const points = [];

    for (let i = 0; i < xy.length; i += 2) {
        points.push({x: xy[i] * 0.1, z: xy[i + 1] * 0.1});
    }

    // at Trofimova the signposted route joins a residential street
    if (id === 872) {
        points.splice(-6);
    }

    if (id === 1092) {
        points.reverse();
    }

    if (id === 873) {
        return {...spline(points, 0.84), r};
    }

    const directed = [];

    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
            b = points[i],
            x = b.x - a.x,
            z = b.z - a.z;

        const n = Math.ceil(Math.hypot(x, z) / 3.65);

        for (let j = 0; j < n; j++) {
            directed.push({x: a.x + (x * j) / n, z: a.z + (z * j) / n});
        }
    }

    directed.push(points.at(-1));
    const road = line(directed);

    // mitred corners keep both sides of the white line together at a junction
    for (let i = 1; i < road.rows.length - 1; i++) {
        const a = directed[i - 1];
        const p = directed[i];
        const b = directed[i + 1];

        const c1 = (a.z - p.z) / (p.d - a.d),
            s1 = (p.x - a.x) / (p.d - a.d);

        const c2 = (p.z - b.z) / (b.d - p.d),
            s2 = (b.x - p.x) / (b.d - p.d);

        const k = 1 / Math.max(0.79, 1 + c1 * c2 + s1 * s2);
        p.c = k * (c1 + c2);
        p.s = k * (s1 + s2);
        p.a = Math.atan2(p.s, p.c);
    }

    let selectedSplit;

    if (r > 2.2) {
        selectedSplit = 0.454;
    } else {
        selectedSplit = r > 1.8 ? 0.171 : 0.061;
    }

    return {
        ...road,
        r,
        id,
        side: r > 2.2 ? 1 : -1,
        split: selectedSplit,
    };
};

// the recorded line is the centre of the cycle lane, the pedestrian walk is beside it
const boulevard = (sides, id) => {
    const r = path(sides, id);
    const side = id === 499 ? -1 : 1;
    const split = 0.054;
    const half = 2.675;
    const gap = side * (half - split) * 0.5;
    const at = (d, k = 0) => r.at(d, gap + k);
    const rows = r.rows.map(p => at(p.d));

    return {
        id,
        side,
        split,
        at,
        rows,
        length: r.length,
        r: half,
        surface: id === 499 ? 0.018 : -0.026,
    };
};

const edge = 0xef_e9_dc;
const {PI} = Math;
const tone = 0xff_df_ae;

export const prepareGreenwayPaths = (cityData, {frame, glow, block}) => {
    const {plan, land, registry, occupied, street, paths, footbridges} = cityData;
    const lines = new Map();
    const rest = [];
    const signs = [];
    const steps = [];
    const booths = [];
    const pads = [];
    const stands = [];
    const decals = [];
    const rnd = random(9241);

    for (const id of [1092, 1355, 861, 974, 1594, 1595, 872]) {
        lines.set(id, path(plan.sides, id));
    }

    const clear = (p, w, l) => {
        const box = rect(p.x, p.z, w, l, p.a);
        return !occupied(box, 0.341) && !street(p.x, p.z, 0.514);
    };

    const position = (r, d, k) => {
        const p = r.at(d, k);
        return frame(p.x, p.z, p.a);
    };

    const boundary = (r, d, extra) => {
        const p = r.at(d, (r.r + extra) * r.side);
        return frame(p.x, p.z, r.side === 1 ? p.a : p.a + PI);
    };

    const put = (kind, f, x = 0, z = 0, a = 0, tint = 0xff_ff_ff, base = 0) => {
        const [u, v] = f.at(x, z);
        return registry.add('cycle', {kind, x: u, z: v, a: f.a + a, y: land(u, v) + base, tint});
    };

    const obstruction = (f, w, l, h = 1) => {
        if (!clear(f, w + 0.21, l + 0.257)) {
            return false;
        }

        return block(f, 0, 0, w, l, h, 'rail');
    };

    const open = (f, r) => {
        // leave all crossings and side paths clear of benches
        for (const t of paths.at(f.x, f.z)) {
            if (t.type === 3) {
                continue;
            }

            const x = f.x - t.x;
            const z = f.z - t.z;
            const u = Math.max(0, Math.min(t.l, x * t.s + z * t.c));

            if ((x - u * t.s) ** 2 + (z - u * t.c) ** 2 < (t.r + r) ** 2) {
                return false;
            }
        }

        return true;
    };

    const light = (f, n, body, base = 0) => {
        body.layer = base;
        const pole = put('pole', f, 0, 0, 0, 0xff_ff_ff, base);
        pole.body = buildLightPost(body, pole.y, {lean: true});

        if (n % 7 === 1) {
            put('camera', f, 0, 0, 0, 0xff_ff_ff, base).body = body;
        }

        glow(f, -2.681, 0, 5.996 + base, tone, body);
    };

    const resting = (r, d, n, seed) => {
        const f = boundary(r, d, 0.336);
        const start = r.at(d - 2.59);
        const end = r.at(d + 2.59);

        if (start.c * end.c + start.s * end.s < 0.984) {
            return;
        }

        if (!clear(f, 1.074, n * 0.783 + 1.567) || !open(f, n * 0.397 + 0.883)) {
            return;
        }

        const pad = n * 0.782 + 0.863;

        if (cityData.touchRoad(rect(...f.at(0, 0.427), 0.728, pad, f.a))) {
            return;
        }

        const b = r.at(d - 0.409 * r.side, (r.r + 0.374) * r.side);

        for (let i = 0; i < n; i++) {
            const v = (i - (n - 1) * 0.5) * 0.784;
            const tint = [0xff_f6_eb, 0xe5_e7_db, 0xf9_ee_df, 0xe1_df_d1][(i + seed) % 4];
            const q = put('chair', f, 0, v, 0, tint);
            const seat = block(f, 0, v, 0.709, 0.724, 0.945, 'rail');

            if (!seat) {
                continue;
            }

            seat.single = true;
            q.body = fixture(seat, 'bench', q.y);

            if (i === seed % n) {
                rest.push({...q, k: 4979 + seed * 31 + Math.floor(d * 12.677)});
            }
        }

        const endBin = n * 0.392 + 0.411;
        const bin = block(f, 0, endBin, 0.522, 0.53, 0.718, 'rail');

        if (bin) {
            put('bin', f, 0, endBin).body = fixture(bin, 'bin', land(bin.x, bin.z));
        }

        pads.push({x: b.x, z: b.z, c: f.c, s: f.s, w: 1.327, l: pad + 0.463});
    };

    const stroll = (r, start, stop) => {
        const n = Math.max(1, Math.round((stop - start) / 103));
        const inset = r.side * (r.split + r.r) * 0.5;

        for (let j = 0; j < n; j++) {
            const d = start + ((stop - start) * j) / n,
                length = (stop - start) / n - 0.72;

            const {x, z} = r.at(d + length * 0.5, inset);
            const walkers = [];
            const count = 1 + Math.floor(rnd() * (r.id === 872 ? 1.379 : 2.331));

            for (let i = 0; i < count; i++) {
                const pair = rnd() < 0.196 && r.r > 1.96 ? 1 : 0;

                walkers.push({
                    seed: 21_800 + Math.floor(rnd() * 16_637),
                    pair,
                    s: pair ? 0 : (rnd() - 0.5) * 0.984,
                    offset: (0.087 + ((i + 0.66 * rnd()) * 0.889) / count) * length,
                    speed: 0.884 + 0.581 * rnd(),
                });
            }

            registry.add('walk', {
                x,
                z,
                road: r,
                inset,
                d,
                length,
                side: r.side,
                base: (r.surface ?? -0.054) - 0.002,
                lanes: 1,
                walkers,
            });
        }
    };

    const guide = (r, d, right) => {
        const f = position(r, d, (r.r + 0.472) * right);
        const body = obstruction(f, 0.103, 0.119, 3.54);

        if (!body) {
            return;
        }

        signs.push({f, right, normal: r.side === right, body});
    };

    const stencil = (r, d, crossing = false) => {
        decals.push({f: position(r, d, 0), r, d, crossing});
    };

    const rack = (r, d) => {
        const f = boundary(r, d, 0.309);

        if (!clear(f, 0.89, 2.52) || !open(f, 1.14)) {
            return;
        }

        if (!block(f, 0, 0, 0.434, 2.166, 0.874, 'rail')) {
            return;
        }

        const [x, z] = f.at(0.931, 0.208);

        const parked =
            stands.length % 3 !== 2 &&
            clear(frame(x, z, f.a), 1.308, 0.703) &&
            Boolean(block(f, 0.763, 0.224, 1.721, 0.441, 1.052, 'rail'));

        stands.push({f, parked});
    };

    const timetable = (r, d, side) => {
        const f = position(r, d, (r.r + 0.884) * side);

        if (!clear(f, 1.661, 2.21) || !open(f, 1.2)) {
            return;
        }

        if (!block(f, 0, 0, 0.603, 1.521, 2.364, 'rail')) {
            return;
        }

        booths.push({f, side, poster: [7, 0, 6, 2, 4, 5][booths.length]});
        glow(f, -side * 0.26, 0, 1.595, 0xe6_f5_ff);
    };

    const spans = [
        [1092, 6.947, 850, 23.863],
        [1355, 4.59, 586, 22.72],
        [861, 9.322, 669, 23.82],
        [872, 7.588, 971, 24.677],
        [872, 993.216, 1425, 24.64],
        [1595, 8.287, 54, 24.56],
    ];

    for (const [id, start, end, period] of spans) {
        const r = lines.get(id);
        let n = 0;

        for (let d = start; d < end; d += period, n++) {
            // free-standing tubular lights lean towards the bicycles from the walking side
            for (const k of [0, 1.73, -1.69, 3.74, -3.84]) {
                const f = boundary(r, d + k, 0.538);
                const body = open(f, 0.416) && obstruction(f, 0.205, 0.211, 6.182);

                if (!body) {
                    continue;
                }

                light(f, n, body);
                break;
            }

            if (id === 1595) {
                continue;
            }

            if (n % 4 === 0 && d + 7.82 < end) {
                let treeType;

                if (id === 872) {
                    treeType = 3;
                } else {
                    treeType = n % 8 === 0 ? 5 : 4;
                }

                resting(r, d + 6.368, treeType, n + id);
            } else if (n % 4 === 2 && d + 4.4 < end) {
                const f = boundary(r, d + 3.777, 0.378);
                const body = open(f, 0.51) && obstruction(f, 0.535, 0.531, 0.719);

                if (body) {
                    put('bin', f).body = fixture(body, 'bin', land(f.x, f.z));
                }
            }
        }

        if (id === 1595) {
            continue;
        }

        guide(r, start - 2.161, 1);
        guide(r, end + 1.321, -1);
        stencil(r, start + 0.678);
        stencil(r, end - 2.774);
        stroll(r, start, end);
    }

    for (const [id, d, k] of [
        [1092, 18.79, 1],
        [1355, 43.616, 1],
        [1355, 348, -1],
        [861, 334, 1],
        [861, 655, 1],
        [872, 969, -1],
    ]) {
        timetable(lines.get(id), d, k);
    }

    for (const [id, d] of [
        [1092, 547.372],
        [1092, 170.766],
        [1355, 129.277],
        [1355, 377.91],
        [1355, 469.05],
        [861, 281.48],
        [861, 355.43],
        [872, 286.172],
    ]) {
        const r = lines.get(id);
        stencil(r, d, true);
        guide(r, d - 2.966, 1);
        guide(r, d + 3.118, -1);
    }

    for (const [id, d] of [
        [1092, 10.204],
        [1092, 302.132],
        [1355, 39.774],
        [1355, 276.363],
        [1355, 462.221],
        [861, 105.449],
        [861, 470.212],
        [872, 131.494],
    ]) {
        const r = lines.get(id);

        for (const delta of [0, 4.84, -5.22, 8.094]) {
            const n = stands.length;
            rack(r, d + delta);

            if (n !== stands.length) {
                break;
            }
        }
    }

    // two bollards at the rail crossing, one at the lowered kerb beyond the timber deck
    for (const [id, d] of [
        [1355, 597.69],
        [861, 0.572],
        [1594, 5.51],
    ]) {
        const r = lines.get(id);
        const f = position(r, d, 0);
        const body = obstruction(f, 0.187, 0.178, 1.049);

        if (body) {
            put('bollard', f, 0, 0, 0, edge).body = fixture(body, 'bollard', land(f.x, f.z));
        }
    }

    // through the forecourt the tiled pedestrian square stays continuous
    for (const id of [499, 611]) {
        const r = boulevard(plan.sides, id);
        lines.set(id, r);
        cityData.yardPaths.add(id === 499 ? 608 : 504);

        if (id === 499) {
            for (const d of [
                17.638, 101.256, 181.317, 298.667, 343.785, 476.877, 568.318, 661.024,
            ]) {
                stencil(r, d);
            }

            for (const d of [311.6, 530.066]) {
                stencil(r, d, true);
            }

            guide(r, 37.948, 1);
            guide(r, 297.755, -1);
            guide(r, 328.877, 1);
            guide(r, 543.815, 1);
            guide(r, 668.668, -1);

            for (const d of [166.266, 317.678, 520.397, 645.417]) {
                rack(r, d);
            }

            stroll(r, 5.646, 679.247);
        } else {
            guide(r, 18.717, 1);

            for (const d of [12.891, 76.314]) {
                stencil(r, d);
            }

            stroll(r, 7.387, 89.697);
        }
    }

    const timber = path(plan.sides, 873);

    for (const [p, q] of [
        [lines.get(974).rows.at(-1), timber.rows[0]],
        [lines.get(1594).rows[0], timber.rows.at(-1)],
    ]) {
        p.c = q.c;
        p.s = q.s;
        p.a = q.a;
    }

    // the temporary span carries the pavement as part of the road deck
    footbridges.set(1288, null);
    footbridges.set(1314, null);
    footbridges.set(873, null);

    for (const side of [-1, 1]) {
        let a = timber.at(0.537, side * 1.956);

        for (let d = 2.44; d < timber.length + 2.35; d += 2.35) {
            const b = timber.at(Math.min(timber.length - 0.612, d), side * 1.956);
            const len = Math.hypot(a.x - b.x, a.z - b.z);

            if (len < 0.1) {
                continue;
            }

            const f = frame((a.x + b.x) * 0.5, (a.z + b.z) * 0.5, Math.atan2(b.x - a.x, a.z - b.z));
            block(f, 0, 0, 0.136, len + 0.063, 1.426, 'rail');
            a = b;
        }
    }

    // true deck height even when the car has left the carriageway and reaches the boardwalk
    timber.rise = d => 1.353 * Math.sin((PI * d) / timber.length) ** 2;
    const {height} = cityData;
    const arch = cityData.appleBridge;

    cityData.height = (x, z, y) => {
        const ground = height(x, z, y);

        if (Math.abs(x - arch.x) < 3.46 && Math.abs(z - arch.z) < 1.86) {
            const [u, v] = arch.local(x, z);

            if (Math.abs(v) < 1.75) {
                return ground + arch.rise(u);
            }
        }

        if (x < -2661 || x > -2622 || z < -1979 || z > -1937) {
            return ground;
        }

        let best = 2.124 ** 2,
            lift = 0;

        for (const a of timber.rows) {
            const dx = x - a.x,
                dz = z - a.z;

            if (Math.abs(dx) > 3.24 || Math.abs(dz) > 3.24) {
                continue;
            }

            const t = dx * a.s - dz * a.c;
            const k = (dx * a.c + dz * a.s) ** 2;

            if (Math.abs(t) > 0.745 || k >= best || a.d + t < 0 || a.d + t > timber.length) {
                continue;
            }

            best = k;
            lift = timber.rise(a.d + t);
        }

        return ground + lift;
    };

    for (const t of [9.18, 30.763, 48.573]) {
        const f = position(timber, t, 1.746);
        const body = block(f, 0, 0, 0.187, 0.184, 6.182, 'rail');

        if (body) {
            light(f, t > 26 && t < 38 ? 1 : 0, body, timber.rise(t));
        }
    }

    const mid = timber.at(timber.length * 0.5);

    registry.add('walk', {
        x: mid.x,
        z: mid.z,
        road: timber,
        d: 1.55,
        length: timber.length - 3.1,
        side: 1,
        inset: 0.396,
        base: -0.054,
        deck: true,
        lanes: 1,
        walkers: [{seed: 23_868, speed: 1.364, pair: 1, offset: 12.316, s: 0}],
    });

    for (const id of [968, 965, 966, 975]) {
        const r = path(plan.sides, id);
        const cut = id === 975 ? 1.787 : 0;
        const l = r.length - cut;
        const f = position(r, r.length - l * 0.5, 0);
        block(f, 0, 0, 2 * r.r - 0.021, l, 1.141, 'rail');
        footbridges.set(id, null);
        steps.push({id, f, w: r.r * 2, l});
    }

    // the steps in the survey connect two raised approaches to the lower centre span
    for (const [id, bridge, dir] of [
        [967, 965, -1],
        [976, 966, 1],
    ]) {
        const side = path(plan.sides, id);
        const cross = path(plan.sides, bridge);

        const p = cross.at(dir < 0 ? 0 : cross.length),
            q = side.at(dir < 0 ? side.length : 0);

        const l = Math.hypot(p.x - q.x, p.z - q.z);
        const f = frame((p.x + q.x) * 0.5, (p.z + q.z) * 0.5, Math.atan2(q.x - p.x, p.z - q.z));
        block(f, 0, 0, side.r * 2, l, 1.457, 'rail');
        const ramp = id === 976 ? 3.929 : side.length;
        const g = position(side, ramp * 0.5, 0);
        block(g, 0, 0, side.r * 2, ramp, 1.16, 'rail');
        footbridges.set(id, null);
        steps.push({id, f, w: side.r * 2, l, g, dir, ramp});
    }

    const flights = prepareGreenwayStairs(cityData, frame, block);
    cityData.greenway = {lines, rest, signs, steps, booths, timber, pads, stands, decals, flights};
};

// groups of birches and maples on the banks, interspersed with open views along the pipes
export const plantGreenwayGroves = (cityData, tree) => {
    const {lines, timber} = cityData.greenway;
    const rnd = random(83_507);

    const plant = (x, z, dense) => {
        const patch = cityData.at(x, z);

        if (!patch || (patch >= 5 && patch <= 11) || cityData.houseAt(x, z, 2.658)) {
            return;
        }

        const k = rnd();
        let kind;

        if (dense && k > 0.836) {
            kind = 1;
        } else if (k > 0.545) {
            kind = 6;
        } else if (k > 0.36) {
            kind = 2;
        } else {
            kind = k > 0.18 ? 0 : 3;
        }

        tree(x, z, 9.336 + rnd() * 10.676, kind, true);
    };

    for (const [id, start, end, side, spacing, dense] of [
        [1355, 274, 566, -1, 8.873, false],
        [861, 6, 638, 1, 6.11, true],
        [861, 7, 633, -1, 6.553, false],
        [872, 13, 258, 1, 7.21, true],
        [872, 18, 953, -1, 6.381, true],
        [872, 646, 941, 1, 7.99, true],
        [872, 1003, 1165, 1, 7.523, true],
    ]) {
        const r = lines.get(id);

        for (let d = start; d < end; d += spacing * (0.649 + 0.671 * rnd())) {
            const p = r.at(d, side * (3.92 + rnd() * 1.97));
            plant(p.x, p.z, dense);

            if (!dense || rnd() < 0.17) {
                continue;
            }

            const q = r.at(d + 3.121, side * (8.07 + rnd() * 6.651));
            plant(q.x, q.z, true);
        }
    }

    // the small clearing opens at the outside of the bend by Bolshevskoye Highway
    for (const [start, end, side, margin, spacing] of [
        [1, 41, -1, 4.92, 4.289],
        [2, 29, 1, 5.08, 4.223],
        [1, 24, 1, 10.64, 4.577],
        [3, 20, 1, 18.75, 4.543],
        [1, 48, -1, 8.53, 4.594],
    ]) {
        for (let d = start; d < end; d += spacing) {
            const p = timber.at(d, side * (margin + 3.11 * rnd()));
            plant(p.x, p.z, false);
        }
    }

    for (const [x, z, width, depth, n] of [
        [-2465, -1416, 44, 148, 62],
        [-2537, -1597, 43, 76, 45],
        [-2569, -1648, 79, 59, 53],
        [-2591, -1620, 96, 55, 43],
        [-2626, -1613, 47, 38, 21],
        [-2578, -1612, 65, 56, 38],
        [-2556, -1676, 36, 81, 48],
        [-2613, -1821, 46, 87, 51],
        [-2644, -1918, 45, 63, 38],
        [-2665, -1938, 36, 31, 20],
        [-2651, -1977, 54, 31, 24],
        [-2588, -1969, 59, 49, 32],
        [-2625, -1936, 28, 47, 17],
        [-2554, -2019, 46, 58, 27],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + (rnd() - 0.5) * width,
                v = z + (rnd() - 0.5) * depth;

            if (u > -2648 && u < -2602 && v < -1944 && v > -1983) {
                continue;
            }

            plant(u, v, false);
        }
    }
};
