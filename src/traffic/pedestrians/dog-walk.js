import {clamp} from '../../core/planar.js';

const {PI} = Math;

const ease = t => {
    if (t <= 0) {
        return 0;
    }

    return t >= 1 ? 1 : t * t * (3 - 2 * t);
};

const roll = (x, z, seed) =>
    Math.abs(Math.sin(seed * 56.331 + x * 0.763 - z * 1.135) * 2153.512) % 1;

const priority = (f, q) => {
    if (q.pair || f.deck || f.length < 21 || f.road.fast || f.road.tunnel || f.lanes < 2) {
        return Infinity;
    }

    return roll(f.x, f.z, q.seed) / (f.road.width === undefined ? 0.083 : 0.096);
};

// limit encounters even at a plaza with several intersecting promenades
export const planDogWalk = (f, q, strip, trail, space, registry) => {
    const rank = priority(f, q);

    if (rank > 1) {
        return;
    }

    let best = true;

    registry.around(f.x, f.z, 79, 'walk', other => {
        if (other !== f && other.walkers.some(person => priority(other, person) < rank)) {
            best = false;
        }
    });

    if (!best) {
        return;
    }

    // five adjacent clear lines leave room for a dog on the left in both directions
    const mask = strip.mask.map(m => m & (m >> 1) & (m >> 2) & (m << 1) & (m << 2));
    const route = trail(f, {...strip, mask}, 0);

    if (!route || route.length < 17.5) {
        return;
    }

    // turning space at either end and clearance on curves, including changes in the verge width
    let last;

    for (const p of route.path) {
        if (last && Math.cos(p.a - last.a) < 0.982) {
            return;
        }

        if (!space.pair(p.x, p.z)) {
            return;
        }

        last = p;
    }

    const type = Math.floor(roll(f.z, f.x, q.seed + 71) * 3);
    return {route, offset: q.offset, speed: clamp(q.speed, 0.954, 1.259), k: q.seed, pet: type + 1};
};

// each leg starts and ends at rest, with a pause to nose around along the way
export const walkDog = (q, time, p, where) => {
    const {length} = q.route,
        v = q.speed;

    const ramp = 0.698;
    const wait = 1.62 + (q.k % 9) * 0.109;
    const turn = 2.363;
    const trip = length / v + 2 * ramp + wait + turn;
    const now = time + q.offset / v;
    const cycle = Math.floor(now / trip);
    const back = cycle % 2;
    const elapsed = now - cycle * trip;
    const stop = length * (0.317 + (q.k % 13) * 0.031);
    const first = stop / v + ramp;
    const moving = elapsed >= first + wait;
    const u = Math.max(0, elapsed - (moving ? first + wait : 0));
    const span = moving ? length - stop : stop;
    const remaining = span / v + ramp - u;
    const pace = clamp(Math.min(u, remaining) / ramp, 0, 1);

    let distance;

    if (u < ramp) {
        distance = (0.5 * v * u * u) / ramp;
    } else {
        distance =
            remaining < ramp
                ? span - (0.5 * v * Math.max(0, remaining) ** 2) / ramp
                : v * (u - 0.5 * ramp);
    }

    const d = distance + (moving ? stop : 0);
    const turnTime = (elapsed - trip + turn) / turn;
    const angle = ease(turnTime);
    where(q.route, back ? length - d : d, p);
    p.a += PI * (back + angle);
    p.phase = (cycle * length + d) * 4.354 + q.k;
    p.pace = pace;
    p.speed = v * pace;
    p.leadPhase = p.phase;
    p.leadRoom = 1;
    p.scent = ease((elapsed - first + 0.28) * 1.99) * ease((first + wait + 0.13 - elapsed) * 2.1);
    p.round = clamp(turnTime, 0, 1);
    return p;
};

// the turning radius on the left is fixed, so the leash stays clear of the owner's legs
export const getDogPose = (q, p, time, out) => {
    const c = Math.cos(p.a),
        s = Math.sin(p.a);

    const turn = p.round || 0;
    const sniff = p.scent || 0;
    const phase = p.leadPhase + q.pet * 0.671;
    const pace = clamp(p.pace, 0, 1);
    const orbit = turn * turn * (3 - 2 * turn);
    const steps = clamp(pace + 4.32 * turn * (1 - turn), 0, 1);
    const left = 0.669 + 0.061 * Math.cos(phase * 0.182) + 0.073 * sniff;

    const lead =
        0.139 + p.leadRoom * pace * (0.417 + 0.103 * Math.sin(phase * 0.136)) + 0.239 * sniff;

    out.x = p.x - left * c + lead * s;
    out.z = p.z - left * s - lead * c;
    out.a = p.a + 0.124 * Math.sin(phase * 0.227) * pace - 0.284 * sniff;
    out.step = steps;
    out.phase = (p.phase + q.pet * 0.671) * (q.pet === 2 ? 2.16 : 1.55) + orbit * 12.566;
    out.sniff = sniff;
    out.tail = time + q.k;
    return out;
};
