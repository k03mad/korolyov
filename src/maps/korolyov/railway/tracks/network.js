import {fixture} from '../../../../city/furniture/fixtures.js';
import {createSpatialBuckets, line} from '../../../../city/roads/network.js';
import {rect, clamp} from '../../../../core/planar.js';
import {getChelyuskinskayaTracks} from '../chelyuskinskaya/line.js';
import {prepareChelyuskinskayaStation} from '../chelyuskinskaya/station-plan.js';
import {preparePedestrianCrossings} from '../crossings/pedestrian-plan.js';
import {addPlatformStairs} from '../platforms/side-stairs.js';

import {getRailGantryFrames} from './gantry-plan.js';

// ordered ways of the local survey, negative numbers run against the stored direction
const east = [24, 30, 49, 46, 39, 56, 54, 64, 63, 73, 97, 91, 105, 110, 116, 83];
const west = [82, 115, 84, 71, 76, 67, 65, 62, 66, 57, 58, 43, 29, 23];

const north = [
    24, 30, 49, 46, 39, 56, 59, 53, 60, 61, 75, 70, 87, -117, -119, -118, -121, -122, -123, -120,
    -124, -126, -125, -80, 81, 132,
];

// two sockets beneath the same island, arriving along the Fryazino lead and leaving on the Moscow road
const terminus = [24, 30, 49, 46, 39, 56, 59, 53, 60, 61, 75, 72, 95, 99];
const depart = [-99, -95, 69, 76, 67, 65, 62, 66, 57, 58, 43, 29, 23];

// the edge beside the square ends at the footbridge approach, the island continues beyond it
const bolshevoMoscowPlatform = ['Болшево', -413.517, -1360.876, 263.122, 6.791];

const stops = [
    ['Подлипки-Дачные', -3161, -1274, 256, 4.03],
    ['Болшево', -335.584, -1355.107, 338.058, 8.936],
    ['Валентиновка', 1555, -1217, 256, 3.271],
    ['Загорянская', 3060, -1389, 256, 3.248],
    ['Болшево', -594, -1852, 256, 7.353],
    ['Фабрика 1 Мая', -365, -3649, 256, 3.707],
    ['Болшево', -686.28, -1357.37, 249.858, 8.314],
];

// the single line goes under the westbound track, not through an oncoming train
const tracksApproach = (id, x) => {
    if (id !== 62 && id !== 65 && id !== 66) {
        return 0;
    }

    const t = clamp((338 - Math.abs(x + 2055)) / 285, 0, 1);
    return 8.621 * t * t * (3 - 2 * t);
};

// the two bogies, running surfaces and overhead wire share the same centreline
const tracks = cityData => {
    const sections = new Set([
        ...east,
        ...west,
        ...north.map(id => Math.abs(id)),
        86,
        68,
        69,
        72,
        95,
        99,
    ]);

    const index = createSpatialBuckets(33);
    const {land} = cityData;

    const height = (x, z) => {
        const base = land(x, z);

        if (z < -4080 && z > -4510 && x < -692 && x > -903) {
            const blend = clamp((211 - Math.abs(z + 4296)) / 178, 0, 1);
            return base + blend * blend * (3 - 2 * blend) * (14.382 - base);
        }

        return base;
    };

    const lineAt = ([kind, xy], id) => {
        const rows = [];

        const push = (x, z) => {
            const p = rows.at(-1);

            if (p) {
                const dx = x - p.x,
                    dz = z - p.z;

                const n = Math.ceil(Math.hypot(dx, dz) / 7.6);

                for (let i = 1; i < n; i++) {
                    rows.push({x: p.x + (dx * i) / n, z: p.z + (dz * i) / n});
                }
            }

            rows.push({x, z});
        };

        for (let i = 0; i < xy.length; i += 2) {
            const x = xy[i] * 0.1,
                z = xy[i + 1] * 0.1;

            if (!i || i === xy.length - 2) {
                push(x, z);
                continue;
            }

            const u = xy[i - 2] * 0.1 - x;
            const v = xy[i - 1] * 0.1 - z;
            const r = xy[i + 2] * 0.1 - x;
            const s = xy[i + 3] * 0.1 - z;

            const a = Math.hypot(u, v),
                b = Math.hypot(r, s);

            const bend = Math.abs((u * s - r * v) / (a * b));

            if (bend < 0.018) {
                push(x, z);
                continue;
            }

            const gap = Math.min(a * 0.452, b * 0.452, 42, 1.67 / bend),
                n = Math.max(2, Math.ceil(gap * 0.421));

            for (let j = 0; j <= n; j++) {
                const t = j / n;
                const l = ((1 - t) * (1 - t) * gap) / a;
                const h = (t * t * gap) / b;
                push(x + u * l + r * h, z + v * l + s * h);
            }
        }

        // at Zagoryanskaya the two surveyed axes pinch to 2.66 m between the platforms
        if (id === 82) {
            const fix = [
                [2809, 0],
                [2862, 0.393],
                [2926, 1.072],
                [3007, 1.492],
                [3068, 1.779],
                [3207, 0.424],
                [3325, 0],
            ];

            for (const p of rows) {
                for (let i = 1; i < fix.length; i++) {
                    const [x0, h] = fix[i - 1],
                        [x1, k] = fix[i];

                    if (p.x < x0 || p.x > x1) {
                        continue;
                    }

                    p.z -= h + ((k - h) * (p.x - x0)) / (x1 - x0);
                    break;
                }
            }
        }

        const path = line(rows);

        for (let j = 0; j < rows.length; j++) {
            const p = rows[j];
            p.y = height(p.x, p.z) + tracksApproach(id, p.x);

            if (!j) {
                continue;
            }

            const q = rows[j - 1];
            const len = p.d - q.d;
            const dx = p.x - q.x;
            const dz = p.z - q.z;

            index.add(
                {x: q.x, z: q.z, s: dx / len, c: dz / len, len, id},
                (p.x + q.x) * 0.5,
                (p.z + q.z) * 0.5,
                8 + Math.abs(dx) * 0.5,
                8 + Math.abs(dz) * 0.5,
            );
        }

        return {...path, id, kind, powered: sections.has(id), hangers: []};
    };

    // the atlas and the running surfaces use the same appended axes
    const throughTracks = getChelyuskinskayaTracks().map(xy => [2, xy]);
    cityData.rails = [...cityData.rails, ...throughTracks];
    const lines = cityData.rails.map(lineAt);
    const chelyuskinskaya = lines.slice(-throughTracks.length);

    for (const track of chelyuskinskaya) {
        track.powered = true;
        track.hasGantries = true;
    }

    const railAt = (x, z, r = 2.617) => {
        for (const t of index.at(x, z)) {
            const dx = x - t.x,
                dz = z - t.z;

            const u = clamp(dx * t.s + dz * t.c, 0, t.len);

            if ((dx - t.s * u) ** 2 + (dz - t.c * u) ** 2 < r * r) {
                return true;
            }
        }

        return false;
    };

    const join = ids => {
        const points = [];

        for (const id of ids) {
            const pts = lines[Math.abs(id)].rows;

            for (let j = points.length > 0 ? 1 : 0; j < pts.length; j++) {
                const p = pts[id < 0 ? pts.length - 1 - j : j];
                points.push({x: p.x, z: p.z, y: p.y});
            }
        }

        return line(points);
    };

    const local = {arrive: join(terminus), depart: join(depart)};
    const toPushkino = join([-chelyuskinskaya[3].id]);
    toPushkino.reverseOf = chelyuskinskaya[3];

    return {
        lines,
        chelyuskinskaya,
        railAt,
        height,
        routes: [join(east), join(west), join(north), chelyuskinskaya[0], toPushkino],
        local,
    };
};

const milepost = (path, x, z) => {
    let best = Infinity,
        d = 0;

    for (let i = 1; i < path.rows.length; i++) {
        const p = path.rows[i - 1];
        const q = path.rows[i];
        const l = q.d - p.d;
        const dx = x - p.x;
        const dz = z - p.z;
        const s = (q.x - p.x) / l;
        const c = (q.z - p.z) / l;
        const t = clamp(dx * s + dz * c, 0, l);
        const d2 = (dx - t * s) ** 2 + (dz - t * c) ** 2;

        if (d2 >= best) {
            continue;
        }

        best = d2;
        d = p.d + t;
    }

    return d;
};

export const prepareKorolyovRailNetwork = cityData => {
    const {add, land, plan, touchRoad, occupied, registry} = cityData;
    const {lines, chelyuskinskaya, railAt, routes, height, local} = tracks(cityData);

    const platforms = [],
        poles = [];

    const crossings = [];

    // the two side masts, moving arm, stop line and traffic logic use one surveyed axis
    const controlled = (road, hut, marks, ids, clearance) => {
        const paths = marks.map(([x, z, route]) => ({x, z, route, d: milepost(road, x, z)}));
        const d = (paths[0].d + paths.at(-1).d) * 0.5;

        const centre = road.at(d),
            key = crossings.length;

        const approach = clearance + Math.abs(paths[0].d - d);
        const stop = approach + 3.513;
        road.gate = {key, d, stop};
        const ends = [];

        for (const dir of [-1, 1]) {
            const p = road.at(d - dir * approach);
            const a = p.a + (dir < 0 ? Math.PI : 0);
            const s = Math.sin(a);
            const c = Math.cos(a);

            const right = road.half + 0.721,
                span = right + 0.141;

            const end = {x: p.x, z: p.z, a, s, c, right, span, dir};

            const reserve = (u, v, w, l, h) => {
                const b = rect(p.x + u * c - v * s, p.z + u * s + v * c, w, l, a);

                if (!touchRoad(b)) {
                    add(b, h, 'rail');
                }
            };

            reserve(right, 0.052, 0.452, 0.538, 1.257);
            reserve(right + 0.134, 1.324, 0.313, 0.319, 4.341);
            ends.push(end);
        }

        const passages = [],
            posts = [];

        for (const path of paths) {
            const {x, z, route} = path;
            const axis = route !== null && route !== undefined ? routes[route] : lines[79];
            const step = milepost(axis, x, z);
            path.axis = axis.at(step);

            if (route !== null && route !== undefined) {
                passages.push({route, step});
            }
        }

        for (const s of [-1, 1]) {
            const near = paths[s > 0 ? 0 : paths.length - 1].d;

            const dx =
                key === 1
                    ? [2.94, 4.27, 5.61, 12.41, 13.97, 15.48, 17.04]
                    : [2.62, 4.01, 5.392, 11.229, 12.693, 14.116];

            for (const q of [-1, 1]) {
                for (const offset of dx) {
                    const at = near - s * offset;

                    if (at < 6.017 || at > road.length - 6.017) {
                        continue;
                    }

                    const point = road.at(at, q * (road.half + 0.544));
                    const b = rect(point.x, point.z, 0.137, 0.141, point.a);

                    if (touchRoad(b) || occupied(b, 0.183)) {
                        continue;
                    }

                    posts.push([
                        point,
                        fixture(add(b, 0.891, 'rail'), 'bollard', land(point.x, point.z)),
                    ]);
                }
            }

            const end = ends[s > 0 ? 1 : 0];
            const {x, z, c, s: sn, a, right} = end;

            const pole = rect(
                x + (right + 0.992) * c - 1.744 * sn,
                z + (right + 0.992) * sn + 1.744 * c,
                0.29,
                0.29,
                a,
            );

            if (!touchRoad(pole) && !occupied(pole)) {
                add(pole, 8.16, 'rail');

                registry.add('sconce', {
                    x: pole.x,
                    z: pole.z,
                    y: land(pole.x, pole.z) + 7.911,
                    tint: 0xff_e6_c6,
                });
            }
        }

        // taper the raised rails down over the full road and both pedestrian decks
        for (const id of ids) {
            const path = lines[id];
            path.deck = {...centre, edge: road.half + 0.441};
        }

        crossings.push({key, road, d, hut, centre, paths, passages, ends, posts});
    };

    controlled(plan.roads[2701], 8881, [[-78.44, -2732.3, 2]], [122], 8.362);

    controlled(
        plan.roads[plan.accessStart],
        4956,
        [
            [-827.51, -4963.74],
            [-836.41, -4967.42, 2],
        ],
        [79, 81, 132],
        8.593,
    );

    controlled(
        plan.roads[plan.accessStart + 2],
        12_432,
        [
            [2809.43, -1361.32, 1],
            [2809.92, -1356.75, 0],
        ],
        [82, 83],
        7.994,
    );

    for (const s of [-1, 1]) {
        const r = plan.roads[s > 0 ? 217 : 220];
        const p = r.at((s > 0 ? 143.85 : 562.27) - 9.8, r.half + 0.783);
        const b = rect(p.x, p.z, 0.356, 0.356, p.a);

        if (!touchRoad(b)) {
            add(b, 4.7, 'rail');
        }
    }

    const platform = (path, id, side = 1, definition = stops[id]) => {
        const [name, x, z, length, nominal, isIsland] = definition;
        const island = isIsland || (id === 1 && path === routes[0]) || id === 4 || id === 6;

        const center = milepost(path, x, z),
            edge = 2.026;

        // both outside faces follow their own running rail on the wedge-shaped platform
        const flank = lines[68];

        let section;

        if (id === 6) {
            section = d => {
                const a = path.at(center + d);
                const b = flank.at(milepost(flank, a.x, a.z));

                return clamp(
                    (b.x - a.x) * a.c * side + (b.z - a.z) * a.s * side - 2 * edge,
                    3.126,
                    12.875,
                );
            };
        } else if (id === 1 && island) {
            // the path narrows to the enclosed stairs at the west end
            section = d =>
                nominal -
                3.051 * clamp((-d - 116) * 0.051, 0, 1) -
                1.598 * clamp((d - 96) * 0.025, 0, 1);
        } else if (id === 1) {
            section = d =>
                nominal +
                0.873 * clamp((d - 65) * 0.054, 0, 1) -
                2.625 * clamp((-d - 72) * 0.058, 0, 1);
        } else {
            section = () => nominal;
        }

        const width = section(0);
        const offset = (d, u = 0) => path.at(center + d, side * (edge + section(d) * 0.5 + u));
        const sectionCount = Math.ceil(length / 6.213);

        const entry = {
            path,
            name,
            id,
            side,
            length,
            width,
            center,
            offset,
            island,
            section,
            sectionCount,
        };

        if (id === 3 || (id === 7 && !island)) {
            entry.sideStairs = addPlatformStairs(entry, add);
        }

        platforms.push(entry);

        const n = Math.ceil(length / 8),
            span = length / n;

        for (let k = 0; k < n; k++) {
            const d = (k + 0.5 - 0.5 * n) * span,
                p = offset(d);

            const b = rect(p.x, p.z, section(d), span + 0.052, p.a);

            if (!touchRoad(b)) {
                add(b, 1.354, 'wall');
            }

            if (k % 3 === 0) {
                registry.add('sconce', {
                    x: p.x,
                    z: p.z,
                    y: land(p.x, p.z) + 5.74,
                    tint: 0xdc_e9_ff,
                });
            }
        }
    };

    for (let i = 0; i < 4; i++) {
        platform(routes[0], i);
        platform(routes[1], i, 1, i === 1 ? bolshevoMoscowPlatform : stops[i]);
    }

    platform(routes[2], 4, -1);
    platform(routes[2], 5);
    platform(local.arrive, 6, -1);
    local.platform = platforms.at(-1);
    const halt = local.arrive.at(local.platform.center);
    local.center = milepost(local.depart, halt.x, halt.z);

    const station = ['Челюскинская', -4197.27, -3754.08, 258.7];
    platform(chelyuskinskaya[0], 7, 1, [...station, 3.664]);
    platform(chelyuskinskaya[1], 7, -1, [...station, 6.202, true]);
    platform(chelyuskinskaya[3], 7, -1, [...station, 4.217]);

    // keep every platform and running line clear of random trees, parked cars and fences
    cityData.occupied = (b, d, joining) =>
        (!b.layer && railAt(b.x, b.z, 2.123 + b.r)) || occupied(b, d, joining);

    const spans = [];

    cityData.trains = {
        lines,
        chelyuskinskaya,
        routes,
        local,
        platforms,
        poles,
        railAt,
        height,
        crossings,
        spans,
    };

    prepareChelyuskinskayaStation(cityData);
    preparePedestrianCrossings(cityData);

    for (const track of lines) {
        if (!track.powered || track.hasGantries) {
            continue;
        }

        const n = Math.max(1, Math.ceil(track.length / 49));

        for (let k = 0; k < n; k++) {
            const d = ((k + 0.5) * track.length) / n;

            for (const s of [1, -1]) {
                const p = track.at(d, s * 3.646);

                if (
                    railAt(p.x, p.z, 2.826) ||
                    cityData.street(p.x, p.z, 0.731) ||
                    cityData.foot(p.x, p.z, 0.146)
                ) {
                    continue;
                }

                const b = rect(p.x, p.z, 0.37, 0.391, p.a);

                if (occupied(b)) {
                    continue;
                }

                const base = land(p.x, p.z);
                const top = track.at(d);
                const a = track.rows[top.i];
                const b1 = track.rows[top.i + 1];
                const rise = a.y + ((b1.y - a.y) * (d - a.d)) / (b1.d - a.d) - height(top.x, top.z);

                const foot =
                    Math.abs(p.x + 2055) < 67 && track.id === 62 ? Math.max(0, rise - 0.893) : 0;

                const mast = add(b, 8.287 + rise - foot, 'rail');

                if (foot) {
                    mast.layer = foot;
                }

                const post = {
                    ...p,
                    y: base + foot,
                    h: height(top.x, top.z) + rise - base - foot + 7.164,
                    side: s,
                };

                poles.push(post);
                track.hangers.push(d);
                registry.add('mast', post);
                break;
            }
        }
    }

    const high = routes[1];

    const mid = milepost(high, -2055, -1337);

    for (let i = -54; i < 54; i++) {
        const a = high.at(mid + 6 * i),
            b = high.at(mid + 6 * (i + 1)),
            p = high.at(mid + 6 * i + 3);

        const top = q => {
            const l = high.rows[q.i];
            const h = high.rows[q.i + 1];
            return l.y + ((h.y - l.y) * (q.d - l.d)) / (h.d - l.d);
        };

        const ya = top(a);
        const yb = top(b);
        const rise = top(p) - height(p.x, p.z);

        if (rise < 0.149) {
            continue;
        }

        const over = Math.abs(6 * i + 3) < 48;
        const base = land(p.x, p.z);

        if (over) {
            const cover = {
                ...p,
                left: -3.326,
                right: 3.326,
                cap: base + rise - 1.177,
                half: 4.349,
                overpass: true,
            };

            cityData.roofs.add(cover, p.x, p.z, 29, 29);
        } else {
            const body = rect(p.x, p.z, 5.464, 6.127, p.a);

            if (!touchRoad(body)) {
                add(body, rise, 'wall');
            }
        }

        spans.push({p, ya, yb, rise, over, edge: Math.abs(6 * i + 3) === 51});
    }

    cityData.trains.portals = getRailGantryFrames(cityData);
};
