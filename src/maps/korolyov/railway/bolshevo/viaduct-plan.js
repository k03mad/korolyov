import {buildLightPost} from '../../../../city/furniture/fixtures.js';
import {rect} from '../../../../core/planar.js';
import {sampleBolshevoDeck, getBolshevoDeckPoint} from '../../roads/bolshevo-viaduct-deck.js';

const spans = [
    [2226, [66.623, 105.131]],
    [2298, [5.469, 58.311, 98.626, 124.484]],
    [2237, [43.223, 69.618, 104.075, 157.467, 201.811, 242.353, 273.012]],
];

const abutments = [
    [2226, -1],
    [2298, 1],
    [2237, -1],
    [2237, 1],
];

// the lower streets pass through all four lines of columns
export const prepareBolshevoViaductSupports = (cityData, frame) => {
    const {plan, land, add, touchRoad, trains, occupied} = cityData;
    cityData.replacedFences.add(569);
    cityData.replacedFences.add(576);
    const piers = [];
    const axes = [];
    const lights = [];
    const panels = [];
    const {roads} = plan;

    // a body resting on the ground here is in the lower collision layer
    const underneath = (b, h) => {
        b.below = true;
        b.layer = -2.292;
        add(b, h, 'wall');
    };

    const bearing = (r, d, side, spacing) => {
        const u = side * spacing;
        const p = r.at(d, u);
        const b = rect(p.x, p.z, 1.58, 1.79, p.a);

        if (
            touchRoad(b, r) ||
            trains.railAt(p.x, p.z, 3.951) ||
            occupied(b) ||
            cityData.foot(p.x, p.z, 0.148)
        ) {
            return;
        }

        return {b, u};
    };

    for (const [id, list] of spans) {
        const r = roads[id];

        for (const target of list) {
            for (const delta of [
                0, -0.466, 0.466, -1.276, 1.276, 2.52, -2.52, 3.843, -3.843, 5.94, -5.94, 7.88,
                -7.88,
            ]) {
                const d = target + delta,
                    p = getBolshevoDeckPoint(r, d);

                if (p.d !== d) {
                    continue;
                }

                const legs = [-1, 1].map(s => bearing(r, d, s, p.extent * 0.448));

                if (!legs.every(Boolean)) {
                    continue;
                }

                for (const {b} of legs) {
                    underneath(b, p.lift - 1.947);
                }

                piers.push({...p, id, legs});
                break;
            }
        }
    }

    const ends = [];

    for (const [id, dir] of abutments) {
        const road = roads[id];
        const {start, end} = road.bolshevo;
        const p = getBolshevoDeckPoint(road, dir < 0 ? start : Math.min(end, road.length));
        ends.push({p, dir});

        const b = rect(
            p.x + p.s * dir * 0.437,
            p.z - p.c * dir * 0.437,
            p.extent * 1.98,
            1.034,
            p.a,
        );

        underneath(b, p.lift - 0.48);
    }

    const guard = (row, a, b, sign) => {
        const u = a.edge + 0.276,
            v = b.edge + 0.276;

        const x = a.x + a.c * u * sign,
            z = a.z + a.s * u * sign;

        const dx = b.x + b.c * v * sign - x,
            dz = b.z + b.s * v * sign - z;

        const len = Math.hypot(dx, dz);
        const rail = rect(x + dx * 0.5, z + dz * 0.5, 0.249, len + 0.047, Math.atan2(dx, -dz));
        rail.layer = (a.lift + b.lift) * 0.5;
        add(rail, 1.047, 'rail');
        row.push({x, z, dx, dz, sign, len, a, b});
    };

    for (const r of roads) {
        if (!r.bolshevo) {
            continue;
        }

        const {lo, hi, start, end} = r.bolshevo;
        const samples = sampleBolshevoDeck(r).filter(p => p.d >= lo - 0.001 && p.d <= hi + 0.001);
        const barriers = [];

        for (let i = 1; i < samples.length; i++) {
            const a = samples[i - 1],
                b = samples[i],
                d = (a.d + b.d) * 0.5;

            for (const sign of [-1, 1]) {
                guard(barriers, a, b, sign);
            }

            const mid = getBolshevoDeckPoint(r, d);

            if (d < start || d > end) {
                if (mid.lift < 1.814) {
                    continue;
                }

                for (const side of [-1, 1]) {
                    const p = r.at(d, side * mid.extent);
                    const wall = rect(p.x, p.z, 0.244, b.d - a.d + 0.147, p.a);
                    underneath(wall, mid.lift);
                }

                continue;
            }

            const {x, z, s, c, a: angle, extent, lift} = mid;

            cityData.roofs.add(
                {
                    x,
                    z,
                    s,
                    c,
                    a: angle,
                    left: -extent,
                    right: extent,
                    cap: land(x, z) + lift - 1.623,
                    half: (b.d - a.d) * 0.5 + 0.043,
                    overpass: true,
                },
                x,
                z,
                extent + 5,
                extent + 5,
            );
        }

        axes.push({r, barriers, samples});
    }

    // lamps on the wide southern median have circular clusters instead of a cantilever
    for (const [x, z, height, heads] of [
        [-707.96, -1048.722, 19.796, 6],
        [-687.826, -1090.329, 20.106, 6],
        [-666.284, -1130.813, 19.953, 6],
        [-649.756, -1162.273, 20.124, 6],
        [-628.12, -1192.852, 19.713, 6],
        [-604.332, -1236.672, 19.815, 6],
        [-582.048, -1284.423, 20.642, 6],
        [-570.451, -1321.733, 19.82, 6],
    ]) {
        const b = rect(x, z, 0.56, 0.58, 0);

        if (touchRoad(b) || occupied(b) || trains.railAt(x, z, 3.377)) {
            continue;
        }

        const body = buildLightPost(add(b, height, 'rail'), land(x, z), {heads});
        lights.push({x, z, height, heads, body});
    }

    for (const [id, lo, hi] of [
        [2298, 71, 157],
        [2274, 16, 266],
        [2263, 15, 262],
        [2237, 21, 76],
    ]) {
        const r = roads[id];
        const n = Math.max(2, Math.round((hi - lo) / 36));

        for (let j = 0; j <= n; j++) {
            const d = lo + ((hi - lo) * j) / n;
            const outer = id === 2274 || id === 2263;

            if (id === 2263 && j % 2 === 1 && j > 3) {
                continue;
            }

            const u = outer ? r.half + 0.683 : r.half + 0.719;
            const p = r.at(d, u);
            const base = r.lift(d);
            const b = rect(p.x, p.z, 0.204, 0.221, p.a);
            b.layer = base;

            if (touchRoad(b, r) || occupied(b)) {
                continue;
            }

            const body = buildLightPost(add(b, 10.48, 'rail'), land(p.x, p.z) + base, {heads: 1});
            lights.push({...p, height: 10.451, heads: 1, base, body});
        }
    }

    for (const l of lights) {
        cityData.registry.add('sconce', {
            body: l.body,
            x: l.x,
            z: l.z,
            y: land(l.x, l.z) + (l.base || 0) + l.height - 0.3,
            tint: l.heads === 1 ? 0xff_e7_c7 : 0xff_ef_d7,
        });
    }

    // sound shields face the blocks beside the south abutment and the north exit
    for (const [id, lo, hi, h] of [
        [2237, 245.691, Infinity, 4.562],
        [2146, 0, Infinity, 4.562],
        [2177, 0, Infinity, 4.562],
        [2147, 0, 37.825, 4.214],
        [2274, 79.8, 257.851, 4.394],
    ]) {
        const r = roads[id];
        const end = Math.min(hi, r.length);
        const n = Math.round((end - lo) / 3.135);
        const posts = [];

        for (let i = 0; i <= n; i++) {
            const d = lo + ((end - lo) * i) / n;
            let edge = r.half + 0.854;

            if (id === 2146) {
                edge += (1.7 * i) / n;
            }

            if (id === 2147) {
                edge += 3.359 * Math.max(0, 1 - d / 32.557);
            }

            const p = r.at(d, edge);
            const base = r.lift(d);
            posts.push({...p, y: land(p.x, p.z) + base, h});

            if (id !== 2237 && i > 0) {
                const prev = posts[i - 1];

                const b = rect(
                    (p.x + prev.x) * 0.5,
                    (p.z + prev.z) * 0.5,
                    0.161,
                    Math.hypot(p.x - prev.x, p.z - prev.z) + 0.094,
                    p.a,
                );

                b.layer = base;
                add(b, h, 'rail');
            }
        }

        panels.push({posts, id});
    }

    const peacock = frame(-730.468, -1054.411, -0.201);
    const cabinet = frame(-725.102, -1071.064, 0.464);
    add(rect(...peacock.at(0, -0.309), 2.097, 2.411, peacock.a), 1.316, 'wall');
    add(rect(cabinet.x, cabinet.z, 1.675, 2.469, cabinet.a), 2.15, 'wall');
    add(rect(...cabinet.at(-0.426, -2.974), 0.281, 0.281, cabinet.a), 7.58, 'rail');
    const tip = roads[2142].at(35.147, 4.59);
    const fork = frame(tip.x, tip.z, tip.a);
    add(rect(tip.x, tip.z, 0.109, 0.118, tip.a), 2.965, 'rail');
    const screens = [];

    for (const [x, z, a] of [
        [-736.183, -1042.811, 0.323],
        [-696.774, -1058.696, 0.689],
        [-671.728, -1111.353, 0.642],
    ]) {
        add(rect(x, z, 0.715, 0.715, a), 9.475, 'rail');
        screens.push(frame(x, z, a));
    }

    cityData.bolshevo = {axes, piers, ends, lights, panels, peacock, cabinet, fork, screens};
};

export const prepareBolshevoMarketParking = (cityData, {frame, tiles, entry}) => {
    const origin = frame(0, 0),
        {roads} = cityData.plan;

    const under = (id, start, end, left, right) => {
        const road = roads[id];
        const n = Math.ceil((end - start) / 11);

        const at = (i, side) => {
            const p = road.at(start + ((end - start) * i) / n, side);
            return [p.x, p.z];
        };

        for (let i = 0; i < n; i++) {
            tiles(
                origin,
                [at(i, left), at(i, right), at(i + 1, right), at(i + 1, left)],
                'asphalt',
                -0.035,
            );
        }
    };

    under(2237, 155.43, 222.617, -6.73, 6.21);
    under(2237, 219.664, 291.532, -7.172, 6.243);
    under(2226, 32.473, 89.43, -7.473, 7.057);
    under(2226, 89.29, 135.41, -6.612, 6.211);

    for (const s of [-1, 1]) {
        entry(2244, s, 83.31, 90.34);
        entry(2244, s, 110.41, 117.647);
    }
};

export const placeBolshevoViaductCars = (cityData, park) => {
    const {roads} = cityData.plan;

    for (const [id, d, u, n, gaps] of [
        [2237, 161.689, -2.681, 17, [0, 3, 7, 10, 14]],
        [2237, 235.477, -1.647, 14, [2, 6, 9, 13]],
        [2226, 39.06, -3.427, 12, [4, 6, 10]],
        [2226, 98.265, 2.731, 12, [2, 7, 8, 11]],
    ]) {
        for (let i = 0; i < n; i++) {
            if (gaps.includes(i)) {
                continue;
            }

            const pos = roads[id].at(d + i * 2.868, u + 0.087 * Math.sin(1.7 * i));

            park(
                pos.x,
                pos.z,
                pos.a + (Math.cos(716 * i) < 0.14 ? -1.564 : 1.524) + 0.028 * Math.cos(i),
                false,
                -0.012,
                true,
            );
        }
    }
};

// leave the planted islands, slopes and sight lines at the two forks open
export const isBolshevoMedian = (x, z) => {
    if (x < -743 || x > -609 || z < -1182 || z > -1035) {
        return false;
    }

    const u = x + 0.508 * (z + 1100);

    if (u > -697 && u < -670) {
        return true;
    }

    if (z > -1135 && z < -1077 && x > -683 && x < -609) {
        const edge = (x + 676) * 0.5 + (z + 1073) * 0.863;

        if (edge < 0.83 && u >= -670) {
            return true;
        }
    }

    return x < -730 && z > -1095 && z < -1035;
};
