import {CatmullRomCurve3, Vector3} from 'three';

import {clamp, mix} from '../../core/planar.js';

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// alternate positive and negative cells so sparse grids do not need an origin or a fixed map extent
const cell = i => (i < 0 ? -1 - 2 * i : 2 * i);
const none = [];

// на непрерывном участке без перекрёстков улица может сменить название
export const getStreetName = (road, d) => road.nameAt?.(d) ?? road.name;

// a query for the car only has to look in one bucket
export const createSpatialBuckets = (size = 64) => {
    const grid = [];

    const add = (item, x, z, w, d) => {
        const x2 = Math.floor((x + w) / size),
            z2 = Math.floor((z + d) / size);

        for (let i = Math.floor((x - w) / size); i <= x2; i++) {
            const column = cell(i);
            grid[column] ??= [];
            const col = grid[column];

            for (let j = Math.floor((z - d) / size); j <= z2; j++) {
                const row = cell(j);
                col[row] ??= [];
                col[row].push(item);
            }
        }
    };

    const box = (b, margin = 0) => {
        add(
            b,
            b.x,
            b.z,
            margin + (Math.abs(b.w * b.c) + Math.abs(b.l * b.s)) * 0.5,
            margin + (Math.abs(b.w * b.s) + Math.abs(b.l * b.c)) * 0.5,
        );
    };

    const at = (x, z) => grid[cell(Math.floor(x / size))]?.[cell(Math.floor(z / size))] || none;
    return {at, add, box};
};

// keep the current collision set until the car changes cells or traffic enters or leaves
export const buildStreetObstacles = (blocks, sites, vehicles, rail = none) => {
    let buildings, details, list;

    return (x, z) => {
        const a = blocks.at(x, z),
            b = sites.at(x, z);

        if (a === buildings && b === details) {
            const offset = a.length + b.length;
            const end = offset + vehicles.length;

            if (list.length === end + rail.length) {
                let i = 0;

                while (i < vehicles.length && list[offset + i] === vehicles[i]) {
                    i++;
                }

                if (i === vehicles.length) {
                    let j = 0;

                    while (j < rail.length && list[end + j] === rail[j]) {
                        j++;
                    }

                    if (j === rail.length) {
                        return list;
                    }
                }
            }
        }

        buildings = a;
        details = b;
        list = [...a, ...b, ...vehicles, ...rail];
        return list;
    };
};

// arc lengths are shared by the road surface, traffic, navigation and route records
export const line = rows => {
    let length = 0;

    for (let i = 0; i < rows.length; i++) {
        const p = rows[i];
        const q = rows[i + 1] || p;
        const b = rows[i - 1] || p;
        const l = distance(b, q);
        p.c = (b.z - q.z) / l;
        p.s = (q.x - b.x) / l;
        p.a = Math.atan2(p.s, p.c);
        p.d = length;
        p.i = i;
        length += distance(p, q);
    }

    const at = (initialD, r = 0) => {
        const d = clamp(initialD, 0, length);

        let i = 0,
            j = rows.length - 1;

        while (j - i > 1) {
            const k = Math.floor((i + j) / 2);

            if (rows[k].d <= d) {
                i = k;
            } else {
                j = k;
            }
        }

        const p = rows[i],
            q = rows[j];

        const t = (d - p.d) / (q.d - p.d);
        const s = mix(p.s, q.s, t);
        const c = mix(p.c, q.c, t);

        return {
            x: mix(p.x, q.x, t) + c * r,
            z: mix(p.z, q.z, t) + s * r,
            s,
            c,
            a: Math.atan2(s, c),
            d,
            i,
        };
    };

    const between = (start, end, r = 0) => {
        const l = at(start, r);
        const h = at(end, r);
        const points = [l];

        for (let i = l.i + 1; i <= h.i; i++) {
            const p = rows[i];

            if (p.d - start > 0.001 && end - p.d > 0.001) {
                points.push(r ? at(p.d, r) : p);
            }
        }

        points.push(h);
        return points;
    };

    return {rows, at, length, between};
};

export const spline = (raw, pitch = 9) => {
    const points = raw.map(p =>
        Array.isArray(p) ? new Vector3(p[0], 0, p[1]) : new Vector3(p.x, 0, p.z),
    );

    const path = new CatmullRomCurve3(points);

    const rows = [],
        stations = [];

    for (let i = 0; i < points.length - 1; i++) {
        const n = Math.max(2, Math.ceil(points[i].distanceTo(points[i + 1]) / pitch));
        stations.push(rows.length);

        for (let j = 0; j < n; j++) {
            const {x, z} = path.getPoint((i + j / n) / (points.length - 1));
            rows.push({x, z});
        }
    }

    stations.push(rows.length);
    rows.push({x: points.at(-1).x, z: points.at(-1).z});
    const road = line(rows);
    road.stations = stations.map(i => rows[i]);
    return road;
};

// the navigator, traffic and travel spawn all use the same path through lane reductions
export const getLanePoint = (road, d, lateralOffset, dir) => {
    let side = lateralOffset;

    const {taper} = road;

    if (road.merge && !road.merge.both && !taper) {
        side -= road.layBy(d);
    }

    if (!taper) {
        return road.at(d, road.blend ? road.blend(d, side) : side);
    }

    const u = clamp(((taper.origin - d * taper.dir) / taper.length - 0.054) / 0.917, 0, 1);
    const end = taper.end ?? (road.oneWay ? 0 : dir * 1.94);
    const p = road.at(d, end + (side - end) * u * u * (3 - 2 * u));
    p.a -= Math.atan2(taper.dir * (side - end) * 6 * u * (1 - u), taper.length * 0.917);
    p.s = Math.sin(p.a);
    p.c = Math.cos(p.a);
    return p;
};

const segments = path => {
    const list = [];

    for (let i = 1; i < path.rows.length; i++) {
        const p = path.rows[i - 1],
            q = path.rows[i];

        const x = q.x - p.x;
        const z = q.z - p.z;
        const l = q.d - p.d;
        list.push({p, q, x, z, l, path, rx: x / l, rz: z / l});
    }

    return list;
};

const snap = (points, x, z, filter = null, elevation = null) => {
    let best = Infinity;
    let segment;
    let along;

    for (const pointsLine of points) {
        if (filter && !filter(pointsLine.path, pointsLine)) {
            continue;
        }

        const a = x - pointsLine.p.x,
            b = z - pointsLine.p.z;

        const t = clamp(a * pointsLine.rx + b * pointsLine.rz, 0, pointsLine.l);
        const d = (a - t * pointsLine.rx) ** 2 + (b - t * pointsLine.rz) ** 2;

        if (d >= best) {
            continue;
        }

        const vertical =
            elevation === null || elevation === undefined
                ? 0
                : elevation - pointsLine.path.alt(pointsLine.p.d + t);

        const cost = d + vertical * vertical * 11.74;

        if (cost < best) {
            segment = pointsLine;
            along = t;
            best = cost;
        }
    }

    if (!segment) {
        return;
    }

    const road = segment.path;
    const p = road.at(segment.p.d + along);

    return {
        ...p,
        r: (x - p.x) * p.c + (z - p.z) * p.s,
        dist:
            elevation === null || elevation === undefined
                ? Math.sqrt(best)
                : Math.hypot(x - p.x, z - p.z),
        road,
    };
};

const connectRoads = (roads, vertices, segmentsAll) => {
    const links = [];

    for (const road of roads) {
        road.crosses.sort((a, b) => a.d - b.d);

        for (let i = 1; i < road.crosses.length; i++) {
            const p = road.crosses[i - 1],
                q = road.crosses[i];

            const length = q.d - p.d;

            if (length < 0.1) {
                continue;
            }

            const forward = {
                road,
                ordinal: links.length,
                start: p.d,
                end: q.d,
                from: p.node,
                to: q.node,
                dir: 1,
                length,
            };

            const back = {
                road,
                ordinal: links.length + 1,
                start: q.d,
                end: p.d,
                from: q.node,
                to: p.node,
                dir: -1,
                length,
            };

            if (road.oneWay) {
                back.wrongWay = true;
            }

            forward.reverse = back;
            back.reverse = forward;
            p.node.edges.push(forward);
            q.node.edges.push(back);
            links.push(forward, back);
        }
    }

    return {vertices, links, segmentsAll};
};

// surveyed crossings share nodes, two roads projected across one another can be at different heights
const mappedJunctions = roads => {
    const seen = new Map();
    const vertices = [];
    const segmentsAll = [];

    for (const road of roads) {
        for (const p of road.marks) {
            const at = p.junction || p;
            const key = Math.round(at.x * 10) + Math.round(at.z * 10) * 1e6;
            let node = seen.get(key);

            if (!node) {
                node = {id: vertices.length, x: at.x, z: at.z, edges: [], joins: [], max: 0};
                vertices.push(node);
                seen.set(key, node);
            }

            const j = {d: p.d, node, road};
            node.joins.push(j);
            road.crosses.push(j);
            node.max = Math.max(node.max, road.width * 0.5);
        }

        for (const seg of segments(road)) {
            segmentsAll.push(seg);
        }
    }

    return connectRoads(roads, vertices, segmentsAll);
};

export const buildStreetGrid = roads => {
    const {vertices, links, segmentsAll} = mappedJunctions(roads);
    const grid = createSpatialBuckets(80);

    for (const a of segmentsAll) {
        grid.add(a, a.p.x, a.p.z, 82, 82);
    }

    const near = (x, z, filter) => snap(grid.at(x, z), x, z, filter);
    const closest = (x, z, filter) => near(x, z, filter) || snap(segmentsAll, x, z, filter);
    const locate = (x, z, y) => snap(grid.at(x, z), x, z, null, y) || closest(x, z);
    return {roads, vertices, links, segments: segmentsAll, near, closest, locate};
};
