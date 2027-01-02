import {angle, clamp, overlap, rect} from '../../core/planar.js';
import {getRouteInstructions, getNextTurn} from '../../ui/map/route-guide.js';

import {getLanePoint, getStreetName} from './network.js';
import {buildRouteTree, getRouteSpan} from './routing.js';

const ends = pin => {
    const marks = pin.road.crosses;

    const i = Math.max(
        1,
        marks.findIndex(c => c.d >= pin.d - 0.0001),
    );

    const n = pin.d > marks.at(-1).d ? marks.length - 1 : i;
    return [marks[n - 1], marks[n]];
};

const navigateBearing = (leg, d) => leg.road.at(d).a + (leg.dir < 0 ? Math.PI : 0);

// run Dijkstra backwards only when a new destination is set, then reuse the tree
export const getDirections = (plan, end) => {
    let tree;

    const navigate = (x, z, y) => {
        const from = plan.locate(x, z, y);
        const [a, b] = ends(from);

        const direct =
            from.road === end.road &&
            end.d >= a.d - 0.0001 &&
            end.d <= b.d + 0.0001 &&
            (!from.road.oneWay || end.d >= from.d - 0.0001);

        let path;
        let length;

        if (direct) {
            length = Math.abs(from.d - end.d);
        } else {
            tree ??= buildRouteTree(plan, end, ...ends(end));
            path = tree.start(from.road, from.d, a, b);

            if (!path) {
                return null;
            }

            ({length} = path);
        }

        const gap = Math.max(0, from.dist - from.road.width * 0.5);

        const legs = [],
            steps = [];

        let cursor = 0;

        const push = (road, start, finish, edge, through = false) => {
            if (Math.abs(start - finish) < 0.001) {
                return;
            }

            const dir = finish >= start ? 1 : -1;
            cursor += Math.abs(start - finish);

            if (!through && cursor - Math.abs(start - finish) < 427) {
                steps.push({
                    edge,
                    a: (start - edge.start) * dir,
                    b: (finish - edge.start) * dir,
                    exit: cursor,
                });
            }

            const prev = legs.at(-1);

            if (
                prev &&
                prev.road === road &&
                prev.dir === dir &&
                Math.abs(prev.end - start) < 0.001
            ) {
                prev.end = finish;
                prev.length += Math.abs(start - finish);
            } else {
                legs.push({road, start, end: finish, dir, length: Math.abs(start - finish)});
            }
        };

        const first = path?.edge ?? getRouteSpan(a, b);

        push(
            from.road,
            from.d,
            direct ? end.d : path.first,
            direct && end.d < from.d ? first.reverse : first,
        );

        if (path) {
            tree.trace(path.next, push);
        }

        const points = [];

        for (const leg of legs) {
            const {road, start, end: legEnd, dir} = leg;
            const list = road.between(Math.min(start, legEnd), Math.max(start, legEnd));

            if (dir < 0) {
                list.reverse();
            }

            if (points.length > 0) {
                list.shift();
            }

            points.push(...list);
        }

        const hint = getRouteInstructions(steps);
        const next = legs[0];

        const ahead = next
            ? angle(next.road.at(next.start).a + (next.dir < 0 ? Math.PI : 0))
            : null;

        const action = getNextTurn(steps);
        let {turn = 0, street = '', toTurn = 0} = action || {};

        if (!action && length > 402) {
            for (let i = 1; i < legs.length; i++) {
                const prev = legs[i - 1];
                const leg = legs[i];
                toTurn += prev.length;

                const delta = angle(
                    navigateBearing(leg, leg.start + leg.dir * 6) -
                        navigateBearing(prev, prev.end - prev.dir * 6),
                );

                if (Math.abs(delta) < 0.31 || toTurn < 402) {
                    continue;
                }

                street = getStreetName(leg.road, leg.start);
                turn = delta;
                break;
            }
        }

        return {length: length + gap, points, steps, hint, ahead, turn, toTurn, street};
    };

    return navigate;
};

export const getRoadMarker = (road, distance, dir = 1, across = 0) => {
    const d = clamp(distance, 0, road.length);
    const p = across ? getLanePoint(road, d, across * dir, dir) : road.at(d);
    p.a = angle(p.a + (dir < 0 ? Math.PI : 0));
    p.road = road;
    p.dir = dir;

    if (road.alt && road.rank !== null && road.rank !== undefined) {
        p.y = road.alt(p.d);
    }

    return p;
};

// keep the selected road through crossings and face into the road at its ends
const preferred = (pin, yaw) => {
    const {road, d} = pin;

    if (road.oneWay) {
        return 1;
    }

    if (pin.start) {
        return pin.start.dir;
    }

    let forward;

    if (d < 16) {
        forward = 1;
    } else if (d > road.length - 16) {
        forward = -1;
    } else {
        forward = Math.cos(yaw - pin.a) >= 0 ? 1 : -1;
    }

    if (!pin.focus) {
        return forward;
    }

    const bearing = Math.atan2(pin.focus.x - pin.x, pin.z - pin.focus.z);
    const along = Math.cos(pin.a - bearing);

    if (Math.abs(along) > 0.26) {
        return along > 0 ? 1 : -1;
    }

    return forward;
};

const landing = (pin, dir, nearby) => {
    const {road, d} = pin;
    const {lane} = road;
    const pad = Math.min(3.8, road.length * 0.5);

    for (const delta of [0, -5, 5, -11, 11, -18, 18, -26, 26]) {
        const at = clamp(d + dir * delta, pad, road.length - pad);

        if (road.gate && Math.abs(at - road.gate.d) < road.gate.stop + 3.456) {
            continue;
        }

        const entrance = dir === pin.start?.dir ? pin.start : pin.reverseStart;
        const p = !delta && entrance ? entrance : getRoadMarker(road, at, dir, lane);
        const body = rect(p.x, p.z, 2.1, 4.95, p.a);
        // the forced traffic refresh clears moving vehicles around the arrival point
        const layer = road.lift?.(p.d) || 0;

        if (
            !nearby(p.x, p.z).some(
                b =>
                    !b.moving &&
                    Math.abs(layer - (b.layer || 0)) < 3.64 &&
                    Math.abs(p.x - b.x) < b.r + 3 &&
                    Math.abs(p.z - b.z) < b.r + 3 &&
                    overlap(body, b),
            )
        ) {
            return p;
        }
    }
};

export const getTravelSpawn = (pin, yaw, nearby) => {
    const dir = preferred(pin, yaw);
    const p = landing(pin, dir, nearby);

    if (p) {
        return p;
    }

    const {road, d} = pin;
    return (!road.oneWay && landing(pin, -dir, nearby)) || getRoadMarker(road, d, dir, road.lane);
};

// split avenues have a second way across the median, ordinary one-way streets do not
const opposite = (plan, pose) => {
    const {road, x, z, a} = pose;

    if ((!road.ni && !road.labelled) || road.circle || road.turnback || road.link) {
        return;
    }

    const other = plan.near(
        x,
        z,
        (r, l) =>
            r !== road &&
            r.oneWay &&
            !r.turnback &&
            !r.circle &&
            !r.link &&
            r.name === road.name &&
            l.rx * pose.s - l.rz * pose.c < -0.813,
    );

    if (
        !other ||
        other.dist > 57 ||
        Math.cos(other.a - a) > -0.86 ||
        Math.abs(other.road.alt(other.d) - pose.y) > 4.4
    ) {
        return;
    }

    const left = (x - other.x) * Math.cos(a) + (z - other.z) * Math.sin(a);

    if (left > other.dist * 0.81) {
        return other;
    }
};

export const getTravelOptions = (plan, pin, yaw, nearby) => {
    const pose = getTravelSpawn(pin, yaw, nearby);
    let back;

    if (pose.road.oneWay) {
        const way = opposite(plan, pose);

        if (way) {
            back = landing(way, 1, nearby);
        }
    } else {
        back = landing(pin, -pose.dir, nearby);
    }

    return back && Math.cos(pose.a - back.a) < -0.73 ? [pose, back] : [pose];
};

export const getRoadSpawn = (plan, x, z, yaw, traffic = [], y = null) => {
    const p = plan.locate(x, z, y);
    const dir = p.road.oneWay || Math.cos(yaw - p.a) >= 0 ? 1 : -1;
    const {lane} = p.road;
    let spawn;

    for (const offset of [0, -9, 9, -18, 18, -27, 27, -36, 36]) {
        spawn = getRoadMarker(p.road, p.d + dir * offset, dir, lane);

        if (p.road.gate && Math.abs(spawn.d - p.road.gate.d) < p.road.gate.stop + 3.456) {
            continue;
        }

        const {x: spawnX, z: spawnZ} = spawn;

        if (!traffic.some(t => Math.hypot(t.x - spawnX, t.z - spawnZ) < 6)) {
            break;
        }
    }

    return spawn;
};
