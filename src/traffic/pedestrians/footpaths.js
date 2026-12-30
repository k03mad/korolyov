import {angle, clamp, mix, rect} from '../../core/planar.js';

import {walkDog, planDogWalk} from './dog-walk.js';

const obstructs = (group, x, z, r) => {
    if (!group) {
        return false;
    }

    for (const b of group.at(x, z)) {
        if (Math.abs(b.layer || 0) > 2.47) {
            continue;
        }

        const u = x - b.x,
            v = z - b.z;

        if (Math.abs(u) > b.r + r || Math.abs(v) > b.r + r) {
            continue;
        }

        if (
            Math.abs(u * b.c + v * b.s) < b.w * 0.5 + r &&
            Math.abs(v * b.c - u * b.s) < b.l * 0.5 + r
        ) {
            return true;
        }
    }

    return false;
};

const SPACING = 0.417;

const width = 7;

const mid = 3;

// project each nearby obstruction on the entire row of possible foot positions
const openRow = (group, x, z, c, s, mask) => {
    let bits = mask;

    if (!group) {
        return bits;
    }

    const gap = 0.627;

    for (const b of group.at(x, z)) {
        if (Math.abs(b.layer || 0) > 2.47) {
            continue;
        }

        const u = x - b.x,
            v = z - b.z;

        if (Math.abs(u) > b.r + 2.18 || Math.abs(v) > b.r + 2.18) {
            continue;
        }

        const dx = u * b.c + v * b.s,
            dz = v * b.c - u * b.s;

        const w = b.w * 0.5 + gap;
        const l = b.l * 0.5 + gap;

        if (Math.abs(dx) > w + 1.29 || Math.abs(dz) > l + 1.29) {
            continue;
        }

        const dc = (c * b.c + s * b.s) * SPACING,
            ds = (s * b.c - c * b.s) * SPACING;

        for (let i = 0; i < width; i++) {
            if (Math.abs(dx + dc * (i - mid)) < w && Math.abs(dz + ds * (i - mid)) < l) {
                bits &= ~(1 << i);
            }
        }

        if (!bits) {
            return 0;
        }
    }

    return bits;
};

// walkable space beside a street, also used to choose a place to wait
export const buildPavements = (world, cityData) => {
    const grid = world.sceneryBlocks || world.sites?.grid;

    const land = (x, z) =>
        cityData.waterDistance(x, z) > 4 &&
        !cityData.trains.railAt(x, z, 3.019) &&
        !cityData.houseAt(x, z, 0.159);

    const free = (x, z, r = 0.34) =>
        !obstructs(cityData.solids, x, z, r) && !obstructs(grid, x, z, r) && land(x, z);

    const row = (x, z, c, s) => {
        const bits = openRow(world.cycleLanes, x, z, c, s, 127);
        return bits && openRow(cityData.solids, x, z, c, s, openRow(grid, x, z, c, s, bits));
    };

    const safe = (x, z) =>
        // allow for half the distance between successive avoidance samples
        free(x, z, 0.435) &&
        !obstructs(world.cycleLanes, x, z, 0.61) &&
        !cityData.street(x, z, 0.197, null, true);

    const pair = (x, z, margin = 1.324) =>
        free(x, z, margin) &&
        !obstructs(world.cycleLanes, x, z, margin - 0.015) &&
        !cityData.street(x, z, margin - 0.108, null, true);

    return {safe, row, land, pair};
};

const crossSection = (f, d) => {
    const {road, inset, side} = f;
    const offset = inset + (road.layBy?.(d, side) || 0) * side;
    return road.at(d, offset);
};

// first find a continuous strip between fences, parked cars, shelters and trees
const corridor = (data, f, {row, land}) => {
    const {road: r, d, inset, side, length} = f;

    const n = Math.ceil(length / 0.647),
        step = length / n;

    const mask = new Uint8Array(n + 1);
    // a promenade has no carriageway to exclude. A divided path reserves the cycle strip
    const end = f.lanes ?? mid;

    const start =
        r.width === undefined
            ? -end
            : Math.max(-mid, Math.ceil((0.537 + r.width * 0.5 - Math.abs(inset)) / SPACING));

    // a diagonal step can clip the end of a driveway between two clear sample points
    const probe = rect(0, 0, 0.691, step + 0.436);
    let near = false;
    let last;

    for (let i = 0; i <= n; i++) {
        const u = d + i * step;

        if (data.tunnel && (data.tunnel({road: r, d: u}, 3) || data.bridge({road: r, d: u}, 3))) {
            continue;
        }

        const p = crossSection(f, u);

        if (i % 8 === 0) {
            const look = crossSection(f, u + 3.5 * step);
            near = data.touchRoad(rect(look.x, look.z, 4.65, 7.44, look.a), r);
        }

        // very tight inside corners can reverse the offset curve or skip a stretch
        const along = last ? (p.x - last.x) * p.s - (p.z - last.z) * p.c : step;
        last = p;

        if (along < step * 0.61 || along > step * 1.52) {
            continue;
        }

        const c = p.c * side,
            s = p.s * side;

        const bits = row(p.x, p.z, c, s);
        probe.c = p.c;
        probe.s = p.s;

        for (let j = start; j <= end; j++) {
            if (!(bits & (1 << (j + mid)))) {
                continue;
            }

            const x = p.x + j * SPACING * c,
                z = p.z + j * SPACING * s;

            if (near) {
                probe.x = x;
                probe.z = z;

                if (data.touchRoad(probe, r)) {
                    continue;
                }
            }

            if (land(x, z)) {
                mask[i] |= 1 << (j + mid);
            }
        }
    }

    return {n, step, mask};
};

// solve the lateral position at each metre with a penalty for changing direction
const trail = (f, strip, bias) => {
    const {mask, n, step} = strip;
    const turns = new Int8Array((n + 1) * width).fill(-1);
    const score = new Float32Array((n + 1) * width);

    let best = -1,
        high = 0;

    for (let i = 0; i <= n; i++) {
        for (let j = 0; j < width; j++) {
            if (!(mask[i] & (1 << j))) {
                continue;
            }

            const k = width * i + j;
            let prev = 0;

            if (i) {
                for (let l = Math.max(j - 1, 0); l <= Math.min(width - 1, j + 1); l++) {
                    const q = score[width * (i - 1) + l] - (l === j ? 0 : 1.923);

                    if (q > prev) {
                        prev = q;
                        turns[k] = l;
                    }
                }
            }

            const dev = (j - mid) * SPACING - bias;
            const points = prev + 6 - 0.479 * dev * dev;
            score[k] = points;

            if (points > high) {
                high = points;
                best = k;
            }
        }
    }

    if (best < 0) {
        return;
    }

    const end = Math.floor(best / width);

    let i = end,
        k = best % width;

    const lateral = [];

    while (k >= 0) {
        lateral.push(k);
        k = turns[i * width + k];
        i--;
    }

    const first = i + 1;

    if (end - first < Math.min(n * 0.49, 13)) {
        return;
    }

    const path = [];
    let length = 0;
    let last;

    for (let j = first; j <= end; j++) {
        const index = end - j,
            v = lateral[index];

        const smoothed =
            v * 0.55 + (lateral[index + 1] ?? v) * 0.225 + (lateral[index - 1] ?? v) * 0.225;

        const off = (smoothed - mid) * SPACING * f.side;
        const p = crossSection(f, f.d + step * j);
        p.x += p.c * off;
        p.z += p.s * off;

        if (last) {
            length += Math.hypot(last.x - p.x, last.z - p.z);
        }

        p.d = length;
        p.c *= f.side;
        p.s *= f.side;
        path.push(p);
        last = p;
    }

    for (const [j, p] of path.entries()) {
        const low = path[Math.max(0, j - 2)];
        const trailHigh = path[Math.min(path.length - 1, j + 2)];
        p.a = Math.atan2(trailHigh.x - low.x, low.z - trailHigh.z);
    }

    return {path, length, start: first, end};
};

const where = (whereTrail, d, out) => {
    const {path, length} = whereTrail;
    let i = clamp(Math.floor(((path.length - 1) * d) / length), 0, path.length - 2);

    while (i > 0 && path[i].d > d) {
        i--;
    }

    while (i < path.length - 2 && path[i + 1].d < d) {
        i++;
    }

    const p = path[i];
    const q = path[i + 1];
    const k = clamp((d - p.d) / (q.d - p.d || 1), 0, 1);
    out.x = mix(p.x, q.x, k);
    out.z = mix(p.z, q.z, k);
    out.a = p.a + angle(q.a - p.a) * k;
    out.c = p.c;
    out.s = p.s;
};

export const buildWalkways = (cityData, f, pavement) => {
    const strip = corridor(cityData, f, pavement);

    const paths = new Map(),
        res = [];

    const line = lane => {
        if (!paths.has(lane)) {
            paths.set(lane, trail(f, strip, lane * SPACING));
        }

        return paths.get(lane);
    };

    let assigned = false;

    for (const q of f.walkers) {
        const dog = !assigned && planDogWalk(f, q, strip, trail, pavement, cityData.registry);

        if (dog) {
            res.push(dog);
            assigned = true;
            continue;
        }

        const bias = clamp(Math.round((q.s * f.side) / SPACING), -2, 2);
        const left = line(q.pair ? bias - 1 : bias);

        if (!left) {
            continue;
        }

        res.push({route: left, offset: q.offset, speed: q.speed, k: q.seed});

        if (q.pair) {
            const right = line(bias + 1);

            if (!right || left.start !== right.start || left.end !== right.end) {
                continue;
            }

            // keep companions in step and fall into single file through narrow gaps
            const factor = (right.length + 1.5) / (left.length + 1.5);

            res.push({
                route: right,
                offset: (q.offset + 1.076) * factor,
                speed: q.speed * factor,
                k: q.seed + 11,
            });
        }
    }

    return res;
};

export const getWalkingPose = (q, time, p) => {
    if (q.pet) {
        return walkDog(q, time, p, where);
    }

    const {length} = q.route,
        period = length + 1.5;

    const l = (time * q.speed + q.offset) % (2 * period);
    const diff = Math.min(l, 2 * period - l);
    const d = clamp(diff - 0.75, 0, length);
    const dir = l < period ? 1 : -1;
    where(q.route, d, p);

    if (dir < 0) {
        p.a += Math.PI;
    }

    if (diff < 0.75) {
        p.a -= dir * (0.75 - diff) * 2.094;
    }

    if (diff > length + 0.75) {
        p.a += dir * (diff - length - 0.75) * 2.094;
    }

    p.phase = time * q.speed * 4.354 + q.offset;
    p.pace = clamp(Math.min(diff - 0.257, length + 1.28 - diff), 0, 1);
    p.speed = p.pace * q.speed;
    return p;
};
