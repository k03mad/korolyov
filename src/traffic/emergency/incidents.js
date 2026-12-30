import {fixture} from '../../city/furniture/fixtures.js';
import {rect, clamp, random} from '../../core/planar.js';

// centre of the impact along the right lane, clear of lay-bys, stop lines and turns
const center = [
    [1086, 208],
    [1112, 64],
    [1219, 151],
    [1027, 85],
    [2018, 177],
    [2051, 61],
];

const outer = [
    [335, 355],
    [383, 79],
    [217, 307],
    [1803, 208],
    [1865, 61],
    [1809, 108],
    [2224, 76],
    [2257, 143],
];

const pairs = [
    [0, 0x52_22_38, 2, 0xb7_bd_ca],
    [1, 0x8c_18_1c, 0, 0xc0_c1_ba],
    [2, 0xc4_c7_cc, 0, 0x16_37_58],
    [0, 0x3c_46_56, 1, 0xbd_50_32],
    [1, 0xe3_e2_d9, 2, 0x3c_47_41],
    [0, 0xe7_b7_2b, 1, 0x4c_62_7a],
];

const length = [4.59, 4.14, 4.61];
const height = [1.482, 1.497, 1.704];
const dist = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;

const scene = (world, plan, location, n, roll) => {
    const [id, d] = location;
    const road = plan.roads[id];
    const edge = plan.links.find(e => e.road === road && e.start < d && e.end > d);
    const {x, z, a} = road.at(d, 3.669);
    const index = Math.floor(roll() * pairs.length);
    const [back, bColor, front, fColor] = pairs[index];
    const side = roll() < 0.5 ? 1 : -1;
    const vehicles = [];
    const items = [];

    const incident = {
        x,
        z,
        a,
        n,
        id,
        d,
        edge,
        items,
        vehicles,
        side,
        at: d - edge.start,
        active: false,
    };

    const car = (kind, col, along, lateral, skew, role) => {
        const p = road.at(d + along, lateral);
        const police = kind === 8;

        vehicles.push({
            ...rect(p.x, p.z, police ? 1.764 : 1.843, police ? 4.41 : length[kind], p.a + skew),
            kind,
            col,
            id: 52_018 + 179 * n + role + 23 * index,
            taxi: role === 1 && index === 5,
            moving: true,
            layer: 0,
            height: police ? 1.686 : height[kind],
            still: 0,
            speed: 0,
            spin: 0,
            braking: false,
            flash: 0,
            motion: {vx: 0, vz: 0, turn: 0},
            incident,
            role,
        });
    };

    car(8, 0xf2_f3_f5, -10.704, 3.588, -0.092, 0);
    car(back, bColor, -length[back] * 0.5 - 0.204, 3.856 + 0.346 * side, -0.218 * side, 1);
    car(front, fColor, length[front] * 0.5 + 0.182, 3.681 - 0.289 * side, -0.097 * side, 2);

    const cone = (along, lateral, sign = false) => {
        const p = road.at(d + along, lateral);

        const shape = sign
            ? rect(p.x, p.z, 0.498, 0.22, p.a)
            : rect(p.x, p.z, 0.291, 0.291, p.a + roll() * 0.922);

        const b = fixture(shape, 'cone', world.land(p.x, p.z));
        b.height = sign ? 0.461 : 0.537;
        b.restored = Infinity;
        b.sign = sign;
        world.sceneryBlocks?.box(b, 13);
        items.push(b);
    };

    cone(-20.63, 3.536, true);
    cone(-16.213, 3.311);
    cone(-13.465, 2.528);
    cone(-8.942, 2.147);
    cone(-5.347, 2.019);
    cone(0.446, 2.019);
    cone(5.415, 2.32);
    incident.officer = road.at(d - 6.78, 4.961);
    return incident;
};

export const createIncidents = (world, cityData, seed) => {
    const sites = [];
    const detour = new Map();
    const {plan} = cityData;
    const roll = random((seed ^ 0xa_d1_83_21) + Math.imul(seed, 7919));
    const pick = list => list[Math.floor(roll() * list.length)];
    // two distant streets per drive, no markers or mission triggers
    const first = scene(world, plan, pick(center), 0, roll);
    const candidates = outer.filter(([id, d]) => dist(first, plan.roads[id].at(d)) > 1060 ** 2);
    sites.push(first, scene(world, plan, pick(candidates), 1, roll));

    const visit = (p, live, force) => {
        for (const s of sites) {
            const meters = dist(s, p);

            if (
                meters > 425 ** 2 ||
                (force &&
                    meters < 28 ** 2 &&
                    [...s.vehicles, ...s.items].some(v => dist(v, p) < (v.r + 3.965) ** 2))
            ) {
                if (s.active) {
                    for (let i = live.length - 1; i >= 0; i--) {
                        if (live[i].incident === s) {
                            live.splice(i, 1);
                        }
                    }

                    for (const b of s.items) {
                        b.restored = Infinity;
                    }

                    detour.delete(s.edge);
                    s.active = false;
                }

                s.defer = meters < 168 ** 2;
                continue;
            }

            if (s.active || meters > 376 ** 2 || (s.defer && meters < 168 ** 2)) {
                continue;
            }

            // avoid putting a roadblock in front of a driver on a streaming boundary
            if (live.some(c => dist(c, s) < 42 ** 2 && c.edge === s.edge && c.lane === 2)) {
                continue;
            }

            s.defer = false;
            s.active = true;
            detour.set(s.edge, s.at);

            for (const b of s.items) {
                b.restored = 0;
            }

            for (const car of s.vehicles) {
                car.lastX = undefined;
                live.push(car);
            }
        }
    };

    return {sites, detour, visit};
};

// yield to the centre lane, including drivers arriving on the preceding link
export const passIncidentScene = (car, player, others, at, targetSpeed) => {
    let target = targetSpeed;

    const gap = at - car.t;

    if (gap < -10) {
        return target;
    }

    let careful;

    if (car.kind === 7) {
        careful = 13.71;
    } else {
        careful = car.passenger ? 8.21 : 10.46;
    }

    target = Math.min(target, Math.sqrt(Math.max(0, gap - 26) * 6.14 + careful * careful));

    if (car.lane === 1 && gap < 87 && gap > 30) {
        // leave one space at the head of the queue, without stopping a car already alongside
        for (const p of others) {
            if (p.edge === car.edge && p.request && p.still > 0.41 && p.lane === 2) {
                const space = p.t - car.t - (car.l + p.l) * 0.5;

                if (space < 1.6 || car.speed ** 2 > 12 * space) {
                    continue;
                }

                target = Math.min(target, Math.sqrt(Math.max(0, space - 4.131) * 7.94));
            }
        }
    }

    if (car.lane !== 2 || car.merge || gap > 66) {
        return target;
    }

    const passIncidentSceneLength = clamp(car.speed * 1.423, 12.611, 31.43);
    const approach = clamp(gap - 18.47 - car.l * 0.5, 12.611, passIncidentSceneLength);
    const wait = Math.max(0, gap - 32.21 - car.l * 0.5);
    car.request = true;
    const pace = Math.min(target, Math.sqrt(wait * 7.83));

    for (let i = -1; i < others.length; i++) {
        const p = i === -1 ? player : others[i];

        if (car === p || p.incident || Math.abs((p.layer || 0) - car.layer) > 3) {
            continue;
        }

        const dx = p.x - car.x;
        const dz = p.z - car.z;
        const across = dx * car.c + dz * car.s;

        if (Math.abs(dx) > 86 || Math.abs(dz) > 86) {
            continue;
        }

        const along = dx * car.s - dz * car.c;

        const ahead =
            approach +
            9.117 +
            (p.l || 4.61) * 0.5 -
            clamp((p.speed - car.speed) * 1.88, 0, approach + 1.6);

        if (p.edge === car.edge && p.lane === 2) {
            if (along > 0 && along < 13 + (p.l + car.l) * 0.5 && p.t < at + 4) {
                car.request = false;
                return pace;
            }

            if (along < 0) {
                continue;
            }
        }

        const merging = p.edge === car.edge && (p.lane === 1 || p.merge?.target === 1);

        if (!merging && (across > -1.281 || across < -6.254)) {
            continue;
        }

        const tail =
            (car.speed < 1.6 ? (car.l + (p.l || 4.61)) * 0.5 + 1.328 : 7.817) +
            Math.max(0, p.speed - car.speed) * 1.84;

        if (along > -tail && along < ahead) {
            return pace;
        }
    }

    car.merge = {start: car.t, target: 1, length: approach, detour: true};
    return target;
};
