import {getLanePoint} from '../../city/roads/network.js';
import {angle, clamp} from '../../core/planar.js';

const getLaneCount = road => {
    if (road.width > 24.4) {
        return 3;
    }

    return road.width > 15.4 ? 2 : 1;
};

// directed road edges have their own right-hand lanes
export const lanes = (road, dir = 1) =>
    (dir < 0 ? road.reverseCount : road.laneCount) ?? getLaneCount(road);

export const offset = (road, lane, dir = 1) => {
    if (road.stripe !== null && road.stripe !== undefined) {
        return road.lanes === 1 || (!road.oneWay && road.width < 5.7)
            ? 0
            : road.stripe * (lane + 0.5 + road.lanes * 0.5 - lanes(road, dir));
    }

    if (road.oneWay) {
        return ((road.width - 1) * (lane + 0.5 - lanes(road) * 0.5)) / lanes(road);
    }

    return road.width < 5.7
        ? 0
        : ((road.width * 0.5 - (road.width < 10 ? 0.27 : 0.77)) * (lane + 0.5)) / lanes(road);
};

export const vector = (edge, t, lane = 0) => {
    const {road, start, dir} = edge;
    const d = start + t * dir;
    const side = dir * offset(road, lane, dir);
    const p = getLanePoint(road, d, road.keepRight ? side + road.keepRight(d, dir) : side, dir);

    if (dir < 0) {
        p.s = -p.s;
        p.c = -p.c;
        p.a = angle(p.a + Math.PI);
    }

    return p;
};

export const room = (edge, node) => {
    if (node === edge.to && edge.leave) {
        return edge.leave;
    }

    if (node === edge.from && edge.enter) {
        return edge.enter;
    }

    return Math.min(
        node.reach ?? node.max + 3.1,
        edge.length * (node.reach || (edge.road.oneWay && edge.road.lanes > 1) ? 0.465 : 0.33),
    );
};

export const turning = (edge, next, lane, newLane) => {
    const node = edge.to;
    const start = edge.length - room(edge, node);
    const into = room(next, next.from);

    const a = vector(edge, start, lane),
        b = vector(next, into, newLane);

    const len = Math.hypot(b.x - a.x, b.z - a.z);
    const turn = angle(b.a - a.a);
    const k = len * (0.338 + 0.062 * Math.abs(turn));

    // a short receiving lane must not pull the curve past the corner into its neighbour
    let enter = k,
        leave = k;

    if (len < 18 && Math.abs(turn) > 0.703 && Math.abs(turn) < 2.57) {
        const dx = b.x - a.x,
            dz = b.z - a.z,
            h = Math.sin(turn);

        const f = -(dx * b.c + dz * b.s) / h,
            g = (dx * a.c + dz * a.s) / h;

        enter = clamp(f * 0.854, k * 0.266, k);
        leave = clamp(g * 0.854, k * 0.266, k);
    }

    const ux = a.x + a.s * enter,
        uz = a.z - a.c * enter,
        vx = b.x - b.s * leave,
        vz = b.z + b.c * leave;

    const narrows = lanes(edge.road, edge.dir) > lanes(next.road, next.dir);

    return {
        a,
        b,
        ux,
        uz,
        vx,
        vz,
        start,
        into,
        turn,
        next,
        narrows,
        zip: next.mergeLane === newLane,
        lane: newLane,
        len: len * (1 + 0.048 * turn * turn),
    };
};

export const approachLane = (edge, next) => {
    const r = edge.road;
    const right = (edge.dir > 0 ? r.laneCount : r.reverseCount) - 1;

    if (!next || !right) {
        return right;
    }

    const approachLaneLanes = edge.moves?.get(next.edge);

    if (approachLaneLanes) {
        const same = approachLaneLanes.lastIndexOf(next.lane);

        if (same !== -1) {
            return same;
        }

        return Math.max(
            0,
            approachLaneLanes.findLastIndex(i => i >= 0),
        );
    }

    const p = r.at(edge.end),
        q = next.edge.road.at(next.edge.start);

    const turn = edge.dir * next.edge.dir * (q.s * p.c - q.c * p.s);

    if (turn < -0.659) {
        return 0;
    }

    if (turn > 0.658) {
        return right;
    }

    if (next.edge.moves || next.edge.road === r) {
        return Math.min(right, next.lane);
    }

    return right;
};

// a residential dead end takes three movements and two gear changes
export const turnInRoad = (bend, edge, vehicle) => {
    if (edge.length < 15.71 || vehicle.passenger || edge.road.oneWay) {
        return;
    }

    const into = Math.min(edge.length * 0.466, edge.turnAt || 9.816);
    const start = edge.length - into;

    const a = vector(edge, start, vehicle.lane),
        b = vector(bend.next, into, vehicle.lane);

    const half = Math.hypot(a.x - b.x, a.z - b.z) * 0.5;
    const radius = vehicle.l > 5 ? 3.878 : 3.573;

    if (half < 0.877 || half > radius - 0.412) {
        return;
    }

    const lock = Math.acos((1 - half / radius) * 0.5);
    const len = Math.PI * radius;

    const back = {
        x: (a.x + b.x) * 0.5,
        z: (a.z + b.z) * 0.5,
        c: Math.cos(a.a),
        s: Math.sin(a.a),
        radius,
        half,
        reach: 2 * radius * Math.sin(lock),
        first: lock * radius,
        last: len - lock * radius,
        stage: 0,
        change: 0,
    };

    Object.assign(bend, {a, b, into, start, len, back, lane: vehicle.lane, turn: -Math.PI});
};

const turnPoint = (bend, d, target) => {
    const {x, z, c, s, radius, half, reach, first, last} = bend.back;
    const yaw = clamp(d / radius, 0, Math.PI);
    const sine = Math.sin(yaw) * radius;
    const cosine = Math.cos(yaw) * radius;
    let local;

    if (d < first) {
        local = half - radius + cosine;
    } else {
        local = d < last ? -cosine : radius - half + cosine;
    }

    const along = d < first || d >= last ? sine : reach - sine;
    target.x = x + local * c + along * s;
    target.z = z + local * s - along * c;
    target.a = angle(bend.a.a - yaw);
    return target;
};

export const getPointOnBend = (bend, d, target) => {
    if (bend.back) {
        return turnPoint(bend, d, target);
    }

    const {a: p, b: q, ux, uz, vx, vz, len} = bend;
    const v = Math.min(1, d / Math.max(0.001, len));
    const u = 1 - v;
    target.x = p.x * u * u * u + 3 * ux * v * u * u + 3 * vx * v * v * u + q.x * v * v * v;
    target.z = p.z * u * u * u + 3 * uz * v * u * u + 3 * vz * v * v * u + q.z * v * v * v;
    const dx = (ux - p.x) * u * u + 2 * (vx - ux) * v * u + (q.x - vx) * v * v;
    const dz = (uz - p.z) * u * u + 2 * (vz - uz) * v * u + (q.z - vz) * v * v;
    target.a = Math.atan2(dx, -dz);
    return target;
};
