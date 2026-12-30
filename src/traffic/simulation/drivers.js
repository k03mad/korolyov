import {createFeatureIndex} from '../../city/spatial-index.js';
import {angle, clamp, rect, random, overlap} from '../../core/planar.js';
import {updateCoastingVehicle} from '../../physics/collision.js';
import {getApproachSpeed, getRollingRadius} from '../../physics/road-shocks.js';
import {createDispatch} from '../emergency/dispatch.js';
import {createIncidents, passIncidentScene} from '../emergency/incidents.js';
import {updateMotorcycleBalance, configureMotorcycle} from '../motorcycles/dynamics.js';
import {findBerths, updateNextStop, updateStopApproach, canLeaveStop} from '../transit/boarding.js';

import {
    isThroughRoad,
    getTruckLane,
    DUMP_TRUCK,
    FUEL_TRUCK,
    BOX_TRUCK,
    configureLocalFleet,
} from './fleet.js';
import {createFuelVisits} from './fuel-stops.js';
import {around, clears, sidestep, laneAhead, travelAcross, rateAcross} from './lane-changes.js';
import {lanes, offset, room, vector, turning, getPointOnBend, turnInRoad} from './lane-geometry.js';
import {checkRightOfWay} from './right-of-way.js';
import {createRingVisitor, pass, attitude, approachRingBend} from './ring-route.js';
import {getSignalState} from './traffic-lights.js';

const busLane = (road, lane) => {
    const cells = road.arrows?.cells;

    if (!cells || cells[lane]?.includes('S')) {
        return lane;
    }

    return Math.max(
        0,
        cells.findLastIndex(c => c.includes('S')),
    );
};

const differentLevel = (a, b) => Math.abs((a.layer || 0) - (b.layer || 0)) > 3.64;
const between = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
const forward = (p, dir) => (dir > 0 ? p.a : angle(p.a + Math.PI));

// look through short connecting links and keep the first crossing on the chosen route
const nextCrossing = car => {
    const {edge, bend} = car;
    let nearest = Infinity;
    let crossing;

    const visit = (e, base) => {
        if (!e.road.controls) {
            return;
        }

        for (const light of e.road.controls) {
            const visitOffset = (light.d - e.start) * e.dir;
            const d = base + visitOffset;

            if (
                visitOffset < -0.01 ||
                visitOffset > e.length + 0.01 ||
                d < car.t - 0.18 ||
                d >= nearest
            ) {
                continue;
            }

            crossing = light;
            nearest = d;
        }
    };

    visit(edge, 0);
    visit(bend.next, bend.start + bend.len - bend.into);

    if (crossing !== car.crossing) {
        car.committed = false;
        car.amber = false;
    }

    car.crossing = crossing;
    car.lineAt = nearest;
};

const place = car => {
    const {edge, lane, t, bend} = car;
    const d = t - bend.start;
    let x;
    let z;
    let a;

    if (d <= 0) {
        const m = car.merge;
        const u = m ? clamp((t - m.start) / m.length, 0, 1) : 0;
        const p = vector(edge, t, m ? lane + (m.target - lane) * travelAcross(u, m) : lane);

        if (car.passenger) {
            updateStopApproach(car, p);
        }

        if (car.skirt) {
            sidestep(car, p);
        }

        ({x, z, a} = p);

        if (m) {
            const cross = offset(edge.road, m.target, edge.dir) - offset(edge.road, lane, edge.dir);
            a += Math.atan2(rateAcross(u, m) * cross, m.length);

            if (u === 1) {
                car.lane = m.target;
                car.merge = null;

                const follow = m.detour
                    ? bend.lane
                    : Math.min(m.target, lanes(bend.next.road, bend.next.dir) - 1);

                car.bend = turning(edge, bend.next, m.target, follow);

                if (car.crossing) {
                    nextCrossing(car);
                }
            }
        }
    } else {
        car.off = 0;
        getPointOnBend(bend, d, car);
        ({x, z, a} = car);
    }

    if (edge.road.lift) {
        const deck = edge.road.lift(edge.start + Math.min(bend.start, t) * edge.dir);

        if (d <= 0) {
            car.layer = deck;
        } else {
            const {next, into} = bend;
            const end = next.road.lift(next.start + into * next.dir);
            car.layer = deck + (end - deck) * Math.min(1, d / Math.max(0.001, bend.len));
        }
    }

    car.x = x;
    car.z = z;
    car.a = a;
    car.c = Math.cos(a);
    car.s = Math.sin(a);
};

// route candidates are cached in a rolling 800 m window
const stations = new WeakMap();

const signs = cityData => {
    if (stations.has(cityData)) {
        return stations.get(cityData);
    }

    const registry = createFeatureIndex();
    const stops = new Map();
    const pickups = new Map();

    for (const p of cityData.boarding || []) {
        if (!stops.has(p.road)) {
            stops.set(p.road, []);
        }

        stops.get(p.road).push(p);
    }

    let count = 0;

    for (const edge of cityData.plan.links) {
        const {road} = edge;

        if (road.gate || road.quay || edge.wrongWay || road.local) {
            continue;
        }

        // one staggered stream of arrivals per carriageway, independent of lane count
        const n = lanes(road, edge.dir);
        const service = cityData.services.get(edge);

        if (stops.has(road)) {
            const bays = findBerths(
                edge,
                stops.get(road),
                n,
                offset(road, n - 1, edge.dir),
                room(edge, edge.from),
                edge.length - room(edge, edge.to),
            );

            if (bays) {
                pickups.set(edge, bays);
            }
        }

        if (edge.length < 27) {
            continue;
        }

        const delta = Math.min(25, edge.length * 0.26);
        let spacing;

        if (road.rim) {
            spacing = 49;
        } else {
            spacing = n > 1 ? 36 : 51;
        }

        const len = edge.length - 2 * delta,
            steps = Math.max(1, Math.floor(edge.length / spacing));

        for (let j = 0; j < steps; j++) {
            const d = delta + ((j + (edge.dir > 0 ? 0.294 : 0.763)) / steps) * len;
            const {x, z, c, s} = vector(edge, d, (n - 1) * 0.5);
            registry.add('spawn', {id: count++, x, z, c, s, edge, t: d, n, service});
        }
    }

    const heads = new Map();

    for (const s of cityData.trafficSigns) {
        heads.set(s.entry, s);
    }

    stations.set(cityData, {registry, heads, count, pickups});
    return stations.get(cityData);
};

const preset = [
    0xdd_df_e4, 0xe5_e6_f4, 0x29_30_41, 0xca_b5_aa, 0x92_23_32, 0x66_6d_7c, 0x2d_45_5e, 0xbf_bf_c1,
    0x15_17_21, 0x3d_4d_47, 0x7d_9b_ac, 0xd7_d6_d3, 0x18_20_2d, 0xc8_c8_d1, 0x21_22_28,
];

// adjacent spaces get contrasting paint, with a different sequence in each row of 23
const parkingTones = [
    0xd5_d9_de, 0x18_1a_24, 0x7d_9b_ac, 0x7b_2c_33, 0xea_eb_e8, 0x42_54_5b, 0xbb_b4_ad, 0x24_27_39,
    0xa2_ab_b6, 0x40_44_46, 0x8f_56_37, 0x29_39_4b, 0xc3_c3_cf, 0x24_24_28, 0x7f_84_7e, 0xef_e9_e1,
    0x3c_50_50, 0x63_6e_83, 0x18_18_1e, 0xdb_da_dd, 0x4c_48_44, 0x85_9e_ab, 0x30_36_46,
];

const parkingTone = k => {
    const n = parkingTones.length;
    return parkingTones[(k + Math.floor(k / n) * 9) % n];
};

const liveries = [
    [0x00_b8_bd, 0x25_9c_ba, 0xb5_b7_bc, 0xc8_35_31, 0x78_76_75],
    [0xea_26_19, 0x5c_ae_d8, 0xff_cb_37, 0x42_c8_cf, 0xda_38_34],
    [0x48_a7_df, 0xe3_ce_27, 0xc0_42_2b, 0x40_5a_74, 0x77_96_54],
];

const design = (n, rand, spawn) => {
    const taxi = n % 6 === 1;
    const {service} = spawn;
    const cycle = n % 30;
    const bus = (cycle === 18 || cycle === 12) && service?.coaches.length;

    const shuttle =
        (cycle === 3 ||
            cycle === 15 ||
            cycle === 24 ||
            cycle === 28 ||
            cycle === 9 ||
            cycle === 20) &&
        service?.shuttles.length;

    const van = n % 11 === 4;

    let kind;

    if (taxi) {
        kind = 0;
    } else if (bus) {
        kind = 3;
    } else if (shuttle) {
        kind = 5;
    } else if (van) {
        kind = 4;
    } else if (rand() < 0.48) {
        kind = 0;
    } else {
        kind = rand() < 0.48 ? 1 : 2;
    }

    let schedules;

    if (shuttle) {
        schedules = service.shuttles;
    } else {
        schedules = bus ? service.coaches : null;
    }

    const trip = schedules?.[Math.floor(rand() * schedules.length)];
    const col = taxi ? 0xff_be_15 : preset[Math.floor(rand() * preset.length)];

    const model = rect(
        0,
        0,
        [1.843, 1.843, 1.843, 2.489, 2.057, 2.206][kind],
        [4.59, 4.14, 4.61, 11.44, 6.17, 6.088][kind],
    );

    const height = [1.482, 1.497, 1.704, 3.54, 2.65, 2.847][kind];

    return {
        ...model,
        height,
        id: n,
        kind,
        col,
        taxi,
        speed: 0,
        spin: 0,
        moving: true,
        trip,
        line: trip?.line,
        passenger: kind === 3 || kind === 5,
    };
};

// at the change to amber, allow a vehicle past if it can no longer stop smoothly
const canClear = (speed, gap) =>
    gap < Math.min(1.37 * speed, Math.max(0.958 * speed, speed ** 2 / 12.26 + 0.429));

// a station's sample is stable while it enters the streaming radius
const sample = input => {
    let n = input;

    n = Math.imul(n ^ (n >>> 16), 0x7f_eb_35_2d);
    n = Math.imul(n ^ (n >>> 15), 0x84_6c_a6_8b);
    return ((n ^ (n >>> 16)) >>> 0) / 4_294_967_296;
};

const stock = (bay, k) => {
    let selectedKind;

    if (bay.coach) {
        selectedKind = 3;
    } else if (bay.line !== null && bay.line !== undefined) {
        selectedKind = 5;
    } else {
        selectedKind = bay.van ? 4 : k % 3;
    }

    return {
        x: bay.x,
        z: bay.z,
        a: bay.a,
        id: k + 64,
        kind: selectedKind,
        line: bay.line,
        col: parkingTone(k),
        spin: 0,
        bay,
    };
};

const getTargetLane = (turn, lane, next) => {
    if (Math.abs(turn) < 0.62) {
        return Math.min(lane, lanes(next.road, next.dir) - 1);
    }

    return turn > 0 ? lanes(next.road, next.dir) - 1 : 0;
};

const getSpeedLimit = road => {
    if (road.rim) {
        return 27.7;
    }

    if (road.fast) {
        return 22.51;
    }

    if (road.ring) {
        return 18.7;
    }

    if (road.bank) {
        return 17.8;
    }

    return road.width > 17 ? 16.8 : 12.68;
};

const getSpeedFactor = car => {
    if (car.spec?.tandem) {
        return 1.237;
    }

    if (car.kind === BOX_TRUCK) {
        return 1.864;
    }

    if (car.kind === 6) {
        return 3.81;
    }

    if (car.kind === 7) {
        return 6.28;
    }

    if (car.urgent) {
        return car.kind === 10 ? 2.176 : 3.448;
    }

    return 2.71;
};

export const createTrafficDrivers = (world, cityData) => {
    const {registry, heads, count, pickups} = signs(cityData);
    const last = new Float32Array(count);

    const stopsAt = (car, edge, lane) =>
        lane === lanes(edge.road, edge.dir) - 1
            ? pickups.get(edge)?.[car.kind === 5 ? 'shuttle' : 'coach']
            : null;

    const seed = world.trafficSeed ?? Math.floor(Math.random() * 2_147_483_647);
    const rand = random(seed);

    const offsetA = rand() * 6.28,
        offsetB = rand() * 6.28;

    const limitCount = world.quality ? 52 : 34;

    const live = world.blocks,
        parked = [];

    const scenes = createIncidents(world, cityData, seed);

    const choose = (car, edge, t, lane) => {
        const {to, road} = edge;
        const arrival = forward(road.at(edge.end), edge.dir);
        const exits = edge.exits || to.edges;
        const options = [];

        if (car.trip && car.trip.edge !== edge) {
            car.trip = car.trip.next?.edge === edge ? car.trip.next : null;
        }

        const route = car.trip?.next;

        const busRoute =
            !route &&
            car.passenger &&
            edge.moves &&
            road.arrows?.entry === edge &&
            road.arrows.cells[lane]?.includes('S');

        const through =
            !route &&
            car.passenger &&
            !edge.moves &&
            exits.some(
                e =>
                    e !== edge.reverse &&
                    !e.wrongWay &&
                    !e.road.local &&
                    (e.road === road ||
                        (e.road.name === road.name &&
                            Math.abs(angle(forward(e.road.at(e.start), e.dir) - arrival)) < 0.612)),
            );

        let weight = 0;

        for (const link of exits) {
            if (
                link === edge.reverse ||
                link.road.quay ||
                link.wrongWay ||
                link.road.local ||
                link.road.id === edge.bypass
            ) {
                continue;
            }

            const opt = link.across || link;

            if (car.kind === DUMP_TRUCK && !isThroughRoad(opt.road)) {
                continue;
            }

            if (
                car.kind === FUEL_TRUCK &&
                !route &&
                (opt.road.width < 7.34 || opt.road.dirt || opt.road.rank < 2)
            ) {
                continue;
            }

            if (
                link.length < 15.71 &&
                !link.to.edges.some(e => e !== link.reverse && !e.wrongWay && !e.road.local)
            ) {
                continue;
            }

            if (link.road.turnLength && car.l > link.road.turnLength) {
                continue;
            }

            if (busRoute && link.road.id !== road.arrows.straight) {
                continue;
            }

            if (edge.moves && !(edge.moves.get(opt)?.[lane] >= 0)) {
                continue;
            }

            const exit = forward(opt.road.at(opt.start), opt.dir);
            const turn = angle(exit - arrival);

            if (Math.abs(turn) > (to.reach ? 1.914 : 2.47) && to.edges.length > 2) {
                continue;
            }

            if (
                through &&
                opt.road !== road &&
                (Math.abs(turn) > 0.961 ||
                    (opt.road.name !== road.name && lanes(opt.road, opt.dir) === 1))
            ) {
                continue;
            }

            // choose the appropriate lane before entering a junction
            let score;

            if (road === opt.road || (road.name === opt.road.name && Math.abs(turn) < 0.4)) {
                score = 5.56;
            } else {
                score = Math.abs(turn) < 0.36 ? 3.22 : 1;
            }

            // leave compact circles at a natural opportunity instead of repeatedly favouring a straight tangent
            if (edge.island?.exits && edge.island !== opt.island) {
                score *= lane === lanes(road, edge.dir) - 1 ? 3.62 : 2.83;
            }

            if (
                car.urgent &&
                (opt.road === road || (Math.abs(turn) < 0.524 && opt.road.width > 7))
            ) {
                score *= 12;
            }

            if ((turn > 0.64 && lane < lanes(road, edge.dir) - 1) || (turn < -0.64 && lane > 0)) {
                score *= 0.22;
            }

            weight += score;
            options.push({edge: opt, limit: weight, turn});
        }

        const pick = rand() * weight;

        const main =
            car.kind === FUEL_TRUCK &&
            options.find(o => o.edge.road === road || o.edge.road.name === road.name);

        const option =
            (route && options.find(o => o.edge === route.edge)) ||
            main ||
            options.find(o => pick <= o.limit);

        const candidate =
            option?.edge ||
            exits.find(e => e !== edge.reverse && !e.wrongWay && !e.road.local && !e.road.quay) ||
            edge.reverse;

        const next = candidate.across || candidate;
        const turn = option?.turn ?? angle(forward(next.road.at(next.start), next.dir) - arrival);
        const assigned = edge.moves?.get(next)?.[lane];

        let newLane = assigned ?? getTargetLane(turn, lane, next);

        if (edge.fan && (!edge.fanExit || edge.fanExit === next)) {
            const available = edge.fan[lane];
            newLane = available[Math.floor(rand() * available.length)];
        }

        if (edge.closeLeft) {
            newLane = Math.max(0, lane - 1);
        }

        if (edge.outer) {
            newLane = Math.min(lanes(next.road, next.dir) - 1, lane + edge.outer);
        }

        if (
            next.road.openLeft &&
            next.road !== road &&
            (next.road.id === 336 || lane > 0 || car.passenger || rand() > 0.298)
        ) {
            newLane = lane + 1;
        }

        if (car.passenger && (assigned === null || assigned === undefined)) {
            if (
                route?.edge === next &&
                !next.road.openLeft &&
                !edge.fan &&
                !edge.closeLeft &&
                !edge.outer
            ) {
                // a single junction is not enough space to cross several lanes at once
                const reach = Math.abs(turn) < 0.571 ? 1 : 2;
                newLane = clamp(route.lane, newLane - reach, newLane + reach);
            } else if (next.dir > 0 && !edge.moves) {
                newLane = busLane(next.road, newLane);
            }

            newLane = clamp(newLane, 0, lanes(next.road, next.dir) - 1);
        }

        if (car.kind === DUMP_TRUCK) {
            newLane = assigned >= 0 ? assigned : getTruckLane(next);
        }

        if (
            (car.kind === 7 || car.kind === FUEL_TRUCK) &&
            route?.edge === next &&
            route.lane !== null &&
            route.lane !== undefined
        ) {
            newLane = route.lane;
        }

        car.skirt = null;
        car.merge = null;
        car.request = false;
        car.check = 0;
        car.lane = lane;
        car.edge = edge;
        car.t = t;
        car.bend = turning(edge, next, lane, newLane);

        if (next === edge.reverse) {
            turnInRoad(car.bend, edge, car);
        }

        // on a short link, request right of way immediately instead of waiting for the next group update
        car.review = car.bend.start - t < car.l * 0.5 + 3.4 + car.speed * 0.362;
        car.reversing = false;
        car.head = heads.get(edge) || heads.get(next);

        if (car.head) {
            const approach = car.head.entry;

            const line =
                car.head.line === null || car.head.line === undefined
                    ? approach.length - approach.to.max - 7.61
                    : (car.head.line - approach.start) * approach.dir;

            car.stopAt =
                approach === edge ? line : car.bend.start + car.bend.len + line - car.bend.into;
        }

        if (road.controls || next.road.controls || car.crossing) {
            nextCrossing(car);
        }

        const narrow = road.taper?.dir === edge.dir;
        const join = next.road.taper?.dir === next.dir;
        const nextTaper = join ? next.road.taper : null;
        const taper = narrow ? road.taper : nextTaper;

        car.throat = taper?.group || taper;

        if (taper) {
            car.throatAt =
                taper.origin +
                (narrow
                    ? -edge.start * edge.dir
                    : car.bend.start + car.bend.len - car.bend.into - next.start * next.dir);
        }

        car.hold = Infinity;

        if (car.bend.back) {
            car.turnSignal = -1;
        } else {
            car.turnSignal = Math.abs(turn) > 0.54 ? Math.sign(turn) : 0;
        }

        car.pace ??= 0.91 + 0.183 * rand();

        const speed = road.limit ?? getSpeedLimit(road);

        car.limit = Math.max(
            6,
            speed * car.pace +
                (lanes(road, edge.dir) > 1 && lane === 0 ? 1.31 : 0) -
                lane * (road.rim ? 2.18 : 1.04),
        );

        if (car.passenger) {
            car.limit *= car.kind === 5 ? 0.954 : 0.823;
            car.stops = stopsAt(car, edge, lane);
            car.nextPickup = stopsAt(car, next, newLane)?.[0];
            updateNextStop(car, t + 2.768);
            car.off = 0;
            car.until = 0;
            car.doors = 0;
            car.exitBay = null;
        }

        if (car.spec) {
            car.limit *= car.spec.pace;

            if (car.kind === DUMP_TRUCK) {
                car.limit = Math.min(21.884, car.limit);
            }

            if (car.kind === FUEL_TRUCK) {
                car.limit = Math.min(15.292, car.limit);
            }
        }

        if (car.kind === 4) {
            car.limit *= 0.9;
        }

        if (car.kind === 6) {
            car.limit *= 1.067;
        }

        if (car.kind === 7) {
            car.limit = approachRingBend(car);
        }

        if (car.urgent) {
            car.limit = Math.min(car.kind === 10 ? 22.67 : 31.445, car.limit);
        }

        car.stop = Boolean(car.head) && t <= car.stopAt - car.l * 0.5 + 0.116;
        car.headAmber = false;
        car.still = 0;
        car.flash = 0;
        place(car);
    };

    const calls = createDispatch(registry, live, choose, seed, scenes.detour);

    const supply = createFuelVisits(cityData, live, choose, seed);

    const displaced = new Set();

    world.displaced = displaced;

    // the city layout is cached, so a car pushed out of its space belongs to this drive only
    const dislodge = bay => {
        displaced.add(bay);

        const car = {
            ...rect(bay.x, bay.z, bay.w, bay.l, bay.a),
            ...stock(bay, bay.parked.k),
            height: bay.height,
            layer: bay.layer || 0,
            speed: 0,
            moving: true,
            still: 0,
            motion: {vx: 0, vz: 0, turn: 0},
        };

        live.push(car);
        return car;
    };

    let whoosh = 0;

    let nextId = 0;

    let tick = 0;

    const serial = () => nextId++;

    const loop = createRingVisitor(cityData.plan, live, choose);

    // keep right for an approaching driver only if the next lane stays clear
    const makeRoom = (car, player, time, d) => {
        const {edge, lane} = car;

        if (differentLevel(car, player)) {
            return;
        }

        if (
            edge.moves ||
            edge.closeLeft ||
            car.bend.passed ||
            car.merge ||
            lane + 1 >= lanes(edge.road, edge.dir) ||
            car.speed < 9 ||
            d < car.speed * 2.7 + 12 ||
            Math.abs(car.bend.turn) > 0.458 ||
            time < car.check
        ) {
            return;
        }

        car.check = time + 0.355;

        const dx = car.x - player.x,
            dz = car.z - player.z;

        const closing = player.vx * car.s - player.vz * car.c - car.speed;
        const gap = dx * car.s - dz * car.c;

        if (
            closing < 4 ||
            gap > 147 ||
            gap < closing * 1.967 + 10 ||
            gap > closing * 5.7 + 26 ||
            car.t < gap - 2
        ) {
            return;
        }

        const p = vector(edge, car.t - gap, lane);

        if (Math.abs((p.x - player.x) * p.c + (p.z - player.z) * p.s) > 1.926) {
            return;
        }

        const length = clamp(car.speed * 1.55, 19, 43);
        const target = lane + 1;

        for (const v of live) {
            if (v === car) {
                continue;
            }

            if (v.edge === edge && (v.lane === target || v.merge?.target === target)) {
                const delta = v.t - car.t;

                if (delta > -12 - v.speed * 0.895 && delta < length + 17) {
                    return;
                }
            }

            const x = v.x - car.x;
            const z = v.z - car.z;
            const along = x * car.s - z * car.c;
            const across = x * car.c + z * car.s;

            if (along > -31 && along < length + 14 && across > 1.28 && across < 8.72) {
                return;
            }
        }

        car.merge = {target, start: car.t + 4.8, length};
        car.check = time + 6;
    };

    const desired = (car, player, time) => {
        car.review = false;
        let target = car.kind === 7 ? approachRingBend(car) : car.limit;

        if (world.humpsAt) {
            target = getApproachSpeed(car, target);
        }

        const fierce = car.kind === 7;
        const d = car.bend.start - car.t;
        const detour = scenes.detour.get(car.edge);
        car.request = false;

        if (fierce && !(car.lane === 2 && detour !== null && detour !== undefined)) {
            pass(car, live, player, d, time, detour);
        }

        if (
            !car.spec?.tandem &&
            (detour === null || detour === undefined || detour < car.t - 21) &&
            (player.speed || 0) < 0.8 &&
            !laneAhead(car, player, live, d)
        ) {
            around(car, player, live, d);
        }

        const {edge, bend} = car;
        const {taper} = edge.road;

        if (taper && !taper.slip && taper.dir === edge.dir) {
            const remaining = taper.origin - taper.dir * edge.start - car.t;
            target = Math.min(target, Math.sqrt(Math.max(0, remaining - 11) * 6.66 + 32));
        } else if (detour !== null && detour !== undefined) {
            target = passIncidentScene(car, player, live, detour, target);
        } else if (car.merge?.crawl) {
            target = Math.min(target, 3.546);
        } else if (car.skirt) {
            target = Math.min(target, Math.sqrt(Math.max(0, car.skirt.start - car.t) * 9.4 + 105));
        } else if (!fierce && !car.passenger && !car.urgent && !car.spec?.tandem) {
            calls.clearLane(car, d);
            makeRoom(car, player, time, d);
        }

        if (car.passenger) {
            const ahead = car.nextPickup ? d + bend.len + car.nextPickup.at - bend.into : Infinity;

            target = Math.min(
                target,
                Math.sqrt(Math.max(0, Math.min(car.station - car.t, ahead)) * 5.26),
            );

            const pull = car.exitBay || car.berth;

            if (car.nextPickup?.reach > 1.5) {
                const dist = d + bend.len + car.nextPickup.entry - bend.into;

                target = Math.min(
                    target,
                    Math.sqrt(Math.max(0, dist) * 5.74 + (car.kind === 5 ? 38 : 29)),
                );
            }

            if (pull?.reach >= 1.5 && car.t < pull.exit) {
                target = Math.min(
                    target,
                    Math.sqrt(5.74 * Math.max(0, pull.entry - car.t) + (car.kind === 5 ? 38 : 29)),
                );
            }
        }

        const allowed = bend.back
            ? 2.387
            : clamp(
                  (fierce ? 9.512 : 7.21) / Math.max(0.15, Math.abs(bend.turn)) ** 0.589,
                  4.82,
                  car.limit,
              );

        if (car.spec) {
            const heavy = car.spec.tandem;
            let straight;

            if (heavy) {
                straight = 5.584;
            } else {
                straight = car.kind === BOX_TRUCK ? 6.151 : 6.746;
            }

            const curve = clamp(
                straight / Math.max(0.147, Math.abs(bend.turn)) ** 0.61,
                heavy ? 3.58 : 4.19,
                car.limit,
            );

            target = Math.min(
                target,
                Math.sqrt(Math.max(0, d) * (heavy ? 4.471 : 5.697) + curve * curve),
            );

            if (heavy && car.edge.road.turnback) {
                target = Math.min(target, 5.761);
            }

            if (car.delivery) {
                const {enter} = car.delivery;

                let reach;

                if (enter.edge === edge) {
                    reach = enter.t - car.t;
                } else {
                    reach =
                        enter.edge === bend.next ? d + bend.len + enter.t - bend.into : Infinity;
                }

                target = Math.min(target, Math.sqrt(Math.max(0, reach) * 3.659 + 19.216));

                if (reach < 21) {
                    car.turnSignal = 1;
                }
            }
        }

        if (bend.next.road.turnback) {
            target = Math.min(target, Math.sqrt(Math.max(0, d) * 6.66 + 32));
        }

        if (d < 48) {
            target = Math.min(
                target,
                Math.sqrt(Math.max(0, d) * (fierce ? 13.69 : 6.26) + allowed * allowed),
            );
        }

        let red = false;
        let line = Infinity;

        if (car.head && car.stopAt - car.t < (fierce ? 134 : 94)) {
            const state = getSignalState(car.head.index, car.head.phase, time);
            const gap = car.stopAt - car.t - car.l * 0.5;

            if (state === 0 && gap >= 0) {
                car.stop = true;
            }

            if (gap < -0.116 || (state === 2 && gap < 0.392)) {
                car.stop = false;
            }

            if (state === 2) {
                car.headAmber = false;
            }

            if (state === 1 && !car.headAmber) {
                car.headAmber = true;

                if (canClear(car.speed, gap)) {
                    car.stop = false;
                }
            }

            if (state !== 2 && car.stop) {
                red = true;
                line = car.t + Math.max(0, gap - 0.127);

                target = Math.min(
                    target,
                    Math.sqrt((fierce ? 13.48 : 8.418) * Math.max(0, gap - 0.494)),
                );
            }
        }

        if (car.crossing && car.t > car.lineAt + 0.18) {
            nextCrossing(car);
        }

        if (car.crossing) {
            const gap = car.lineAt - car.t - 5.92 - car.l * 0.5;
            const state = getSignalState(car.crossing.index, 0, time);

            if (state === 0 && gap >= 0) {
                car.committed = false;
            }

            if (gap < -0.166 || (state === 2 && gap < 0.493)) {
                car.committed = true;
            }

            if (state === 2) {
                car.amber = false;
            }

            if (state === 1 && !car.amber) {
                car.amber = true;

                if (canClear(car.speed, gap)) {
                    car.committed = true;
                }
            }

            if (state !== 2 && !car.committed) {
                red = true;
                line = Math.min(line, car.t + Math.max(0, gap - 0.119));

                target = Math.min(
                    target,
                    Math.sqrt((fierce ? 13.48 : 7.73) * Math.max(0, gap - 0.549)),
                );
            }
        }

        if (world.gates) {
            // on short approaches the braking distance can include the preceding bend
            const leg = edge.road.gate ? edge : bend.next;
            const {gate} = leg.road;

            if (gate) {
                const mark = (gate.d - leg.start) * leg.dir;
                const along = leg === edge ? 0 : bend.start + bend.len - bend.into;
                const gap = along + mark - car.t - gate.stop - car.l * 0.5;

                if (gap > -0.072 && gap < 92) {
                    let blocked = world.gates[gate.key].red;

                    // wait for room on the far side instead of joining a queue on the rails
                    if (gap < 47 && leg.length - mark < 51) {
                        for (const other of live) {
                            if (other === car || other.edge !== leg) {
                                continue;
                            }

                            const tail = other.t - mark - other.l * 0.5;

                            if (
                                tail < gate.stop + 1.732 &&
                                tail > -gate.stop - other.l &&
                                (tail < 1.416 || other.speed < 5.35 || leg.length - other.t < 17.45)
                            ) {
                                blocked = true;
                            }

                            // a car waiting at the gate must not strand the next driver across the junction
                            if (
                                leg !== edge &&
                                mark < 38 &&
                                d >= 0 &&
                                tail + mark < bend.into + car.l + 3.89
                            ) {
                                red = true;
                                const wait = Math.max(0, d - car.l * 0.5 - 1.436);
                                line = Math.min(line, car.t + wait);
                                target = Math.min(target, Math.sqrt(8.27 * wait));
                            }
                        }
                    }

                    if (blocked) {
                        red = true;
                        line = Math.min(line, car.t + Math.max(0, gap - 0.166));
                        target = Math.min(target, Math.sqrt(9.26 * Math.max(0, gap - 0.469)));
                    }
                }
            }
        }

        const yieldTurn = checkRightOfWay(car, live, time, d, red && line <= bend.start);

        car.hold = yieldTurn
            ? Math.max(car.t, bend.start - car.l * 0.5 - 1.161 - (edge.setback || 0))
            : Infinity;

        if (yieldTurn) {
            target = Math.min(target, Math.sqrt(8.152 * (car.hold - car.t)));
        }

        car.hold = Math.min(car.hold, line);

        const avoid = (other, avoidPlayer) => {
            const x = other.x - car.x;
            const z = other.z - car.z;
            const dist2 = x * x + z * z;

            let selectedOffset;

            if (fierce) {
                selectedOffset = 17_424;
            } else {
                selectedOffset = car.limit > 22 ? 10_816 : 4624;
            }

            if (dist2 > selectedOffset || differentLevel(car, other)) {
                return;
            }

            if (
                other.incident &&
                !other.disturbed &&
                (edge === other.incident.edge || bend.next === other.incident.edge)
            ) {
                return;
            }

            if (!avoidPlayer && !other.motion) {
                if (
                    other.until &&
                    other.off > 2.368 &&
                    car.edge === other.edge &&
                    other.off > (car.w + other.w) * 0.5 + 0.194 &&
                    car.berth?.stop !== other.berth.stop
                ) {
                    return;
                }

                // on a winding two-way street the tangent can point straight at
                // a vehicle that is safely following the other side of the bend
                if (other.edge === edge.reverse && d >= 0 && other.t <= other.bend.start) {
                    return;
                }

                // on a sharp turn, a leader on the next link can be alongside instead of ahead
                if (
                    other.edge === bend.next &&
                    other.lane === bend.lane &&
                    other.t < bend.into + 18
                ) {
                    const avoidRoom =
                        d + bend.len + other.t - bend.into - (other.l + car.l) * 0.5 - 1.947;

                    if (avoidRoom < 21) {
                        target = Math.min(
                            target,
                            Math.max(0, other.speed + avoidRoom * 0.742),
                            Math.sqrt(other.speed ** 2 + 9.32 * Math.max(0, avoidRoom)),
                        );

                        return;
                    }
                }

                // on a long motorway slip road match the gap on the common lane
                // before the curves meet, without stopping both approaches in turn
                if (bend.zip && other.bend.zip && bend.next === other.bend.next) {
                    const q = other.bend;

                    const here = d + bend.len - bend.into,
                        there = q.start - other.t + q.len - q.into;

                    const gap = here - there;
                    const ahead = clamp((Math.min(here, there) - 17) / 15, 0, 1);

                    const lead =
                        other.edge === edge
                            ? gap
                            : gap +
                              ahead *
                                  ((other.speed - car.speed) * 0.965 +
                                      (edge.priority ? -1.731 : 1.731));

                    if (lead > 0 || (lead === 0 && other.id < car.id)) {
                        const avoidRoom = gap - 0.5 * (other.l + car.l) - 2.117;

                        target = Math.min(
                            target,
                            Math.max(0, other.speed + avoidRoom * (avoidRoom < 0 ? 1.374 : 0.662)),
                            Math.sqrt(other.speed ** 2 + 9.32 * Math.max(0, avoidRoom)),
                        );
                    }

                    return;
                }

                if (
                    other.edge !== edge &&
                    d < 36 &&
                    (other.edge.to === edge.to ||
                        (edge.to.joint && other.edge.to.joint === edge.to.joint))
                ) {
                    // the tangent at a lane drop can point straight at an oncoming coach
                    // waiting for this very turn. Let the swept paths arbitrate the crossing.
                    const opposing =
                        bend.next === other.edge.reverse && other.bend.next === edge.reverse;

                    if (
                        (edge.to.edges.length >= 3 || opposing) &&
                        (yieldTurn ||
                            (red && line <= bend.start) ||
                            bend.granted > time ||
                            other.bend.granted > time)
                    ) {
                        return;
                    }
                }

                if (car.throat && car.throat === other.throat && car.throatAt - car.t < 77) {
                    // stagger the future single file while both lanes are still wide enough
                    const gap = car.throatAt - car.t - (other.throatAt - other.t);

                    if (gap > 0 || (gap === 0 && other.id < car.id)) {
                        const avoidRoom = gap - 0.5 * (other.l + car.l) - 2.084;

                        target = Math.min(
                            target,
                            Math.max(0, other.speed + avoidRoom * (avoidRoom < 0 ? 1.364 : 0.773)),
                            Math.sqrt(other.speed ** 2 + 9.32 * Math.max(0, avoidRoom)),
                        );
                    }

                    if (other.edge === edge) {
                        return;
                    }
                }
            }

            // leave the opposing lane free while a neighbour completes a three-point turn
            if (
                !avoidPlayer &&
                !other.motion &&
                other.edge === edge &&
                other.bend.back &&
                other.t >= other.bend.start
            ) {
                if (car.t > other.t) {
                    return;
                }

                const space = other.bend.start - car.t - car.l * 0.5 - 2.441;
                target = Math.min(target, Math.max(0, space * 0.966));
                return;
            }

            const dot = (x * car.s - z * car.c) * (car.reversing ? -1 : 1);
            const side = x * car.c + z * car.s;

            if (dot < 0.02 || Math.abs(side) > 21) {
                return;
            }

            const motion = avoidPlayer ? other : other.motion;

            const vx = motion ? motion.vx : other.s * other.speed,
                vz = motion ? motion.vz : -other.c * other.speed;

            const toward = (vx * car.s - vz * car.c) * (car.reversing ? -1 : 1);
            const across = vx * car.c + vz * car.s;
            const lead = clamp(dot / Math.max(4, car.speed), 0, 0.87);
            // measure against the lane on bends, where the tangent misses a stopped car ahead
            let lateral = side;

            if (avoidPlayer && dot > 7 && dot < d) {
                const m = car.merge;
                const shifted = m && car.t > m.start + m.length * 0.69;
                const lane = vector(edge, car.t + dot, shifted ? m.target : car.lane);
                lateral = (other.x - lane.x) * lane.c + (other.z - lane.z) * lane.s;
            } else if (
                avoidPlayer &&
                dot > 4 &&
                dot < 34 &&
                bend.next.road.taper?.works &&
                vx * vx + vz * vz < 0.64 &&
                Math.abs(bend.turn) < 0.48
            ) {
                // the work zone opens into two lanes, a parked car can already be in the other one
                const reach = dot - d - bend.len + bend.into;

                if (reach >= bend.into && reach < bend.next.length) {
                    const lane = vector(bend.next, reach, bend.lane);
                    lateral = (other.x - lane.x) * lane.c + (other.z - lane.z) * lane.s;
                }
            }

            const avoidOverlap = Math.min(Math.abs(lateral), Math.abs(lateral + across * lead));
            const margin = avoidPlayer ? 1.427 + car.w * 0.5 : 0.234 + (other.w + car.w) * 0.5;

            const same =
                !avoidPlayer &&
                other.edge === edge &&
                (other.lane === car.lane ||
                    car.merge?.target === other.lane ||
                    other.merge?.target === car.lane) &&
                other.t > car.t;

            // leave room for the chase camera, especially ahead of buses and vans
            let stoppingDistance;

            if (fierce) {
                if (avoidPlayer) {
                    stoppingDistance = other.speed < 1.6 ? 6.32 : 3.53;
                } else {
                    stoppingDistance = other.l * 0.5 + 0.904;
                }
            } else if (avoidPlayer) {
                stoppingDistance = car.height >= 2 ? 7.34 : 5.54;
            } else {
                stoppingDistance = other.l * 0.5 + 1.654;
            }

            const stopAt = car.l * 0.5 + stoppingDistance;

            if (dist2 < stopAt ** 2 && Math.abs(side) < margin) {
                target = 0;

                if (dot < stopAt - 0.34) {
                    car.speed = 0;
                }
            } else if (avoidOverlap < margin || same) {
                if (
                    !avoidPlayer &&
                    !same &&
                    Math.abs(across) > 2.65 &&
                    dist2 > 169 &&
                    Math.abs(side + across * lead) > margin
                ) {
                    return;
                }

                // brake early enough to shed the closing speed before reaching the queue
                const gap = dot - stopAt;
                const speed = Math.max(0, toward);

                const limit = Math.min(
                    speed + Math.max(-5, gap * (fierce ? 1.19 : 0.74)),
                    Math.sqrt(speed * speed + (fierce ? 15.141 : 10.24) * Math.max(0, gap)),
                );

                target = clamp(limit, 0, target);
            }
        };

        if (!clears(car, player)) {
            avoid(player, true);
        }

        for (const vehicle of live) {
            if (vehicle !== car) {
                avoid(vehicle, false);
            }
        }

        car.desire = target;
        car.braking = target < car.speed - 0.92 || target < 0.39;
    };

    let elapsed = 0,
        rt = 0;

    const remove = i => {
        calls.removed(live[i]);
        supply.removed(live[i]);

        if (live[i].kind === 7 && live[i].motion) {
            loop.retired(rt);
        }

        if (live[i].bay) {
            displaced.delete(live[i].bay);
        }

        live.splice(i, 1);
    };

    const feed = (focus, force) => {
        loop.enter(focus, rt, sample(seed + 179_987));
        calls.enter(focus, rt);
        supply.enter(focus, rt);
        const {x, z} = focus;
        const pulse = 0.5 + 0.5 * Math.cos(offsetB + z * 0.00273 + x * 0.00198 + rt * 0.096);
        const capacity = 0.957 + 0.043 * pulse;
        const quota = Math.round(limitCount * capacity);

        if (live.length >= quota) {
            return;
        }

        const points = [];
        let bikes = 0;

        for (const p of live) {
            if (p.kind === 6) {
                bikes++;
            }
        }

        // traffic arrives in waves. smaller roads have longer gaps
        const base = 0.761;

        registry.around(x, z, world.quality ? 374 : 322, 'spawn', (p, d) => {
            if (d < (force ? 46 : 178) ** 2 || last[p.id] > rt) {
                return;
            }

            const {road} = p.edge;

            const wave =
                0.916 +
                0.386 * Math.cos(p.x * 0.0046 + p.z * 0.00131 + rt * 0.086 + offsetA) +
                0.282 * Math.sin(p.z * 0.0061 - p.x * 0.00289 - rt * 0.127 + offsetB);

            // the last blocks of the dacha streets carry less through traffic than town avenues
            const country = road.id >= cityData.plan.accessStart;

            let trafficRate;

            if (country) {
                trafficRate = road.rank > 2 ? 0.544 : 0.327;
            } else if (p.n > 1) {
                trafficRate = 1.15;
            } else {
                trafficRate = road.width < 8 ? 0.678 : 0.904;
            }

            const rate = base * trafficRate * clamp(wave, 0.42, 1.37);

            const roll = sample(
                seed + Math.imul(p.id, 131_071) + Math.floor((rt + (p.id % 17)) * 0.0556),
            );

            if (roll > rate) {
                return;
            }

            const weight = p.n > 1 ? 0.831 : 1.079;
            points.push({p, key: Math.sqrt(d) * weight * (0.67 + sample(p.id + seed))});
        });

        points.sort((a, b) => a.key - b.key);

        for (const {p} of points) {
            if (live.length >= quota) {
                break;
            }

            // stagger neighbouring lanes and leave a continuous gap through each group
            let close = false;

            for (const other of live) {
                const dx = other.x - p.x,
                    dz = other.z - p.z;

                if (Math.abs(dx) > 49 || Math.abs(dz) > 49) {
                    continue;
                }

                const dot = p.c * other.c + p.s * other.s;
                const wide = Math.abs(dx * p.c + dz * p.s);
                const along = Math.abs(dx * p.s - dz * p.c);

                if (
                    (along < 9 && wide < 6) ||
                    (dot > 0.799 && wide < Math.max(5, p.edge.road.width * 0.47) && along < 24)
                ) {
                    close = true;
                    break;
                }
            }

            if (close) {
                continue;
            }

            const vehicle = design(serial(), rand, p);

            // keep motorcycles sparse even in dense traffic
            if (
                bikes < 3 &&
                vehicle.kind < 3 &&
                !vehicle.taxi &&
                p.edge.road.width >= 5.87 &&
                sample(seed + vehicle.id * 7919) < 0.079
            ) {
                const style = Math.floor(3 * sample(seed + vehicle.id * 9787));
                const colors = liveries[style];

                configureMotorcycle(
                    vehicle,
                    style,
                    colors[Math.floor(sample(seed + vehicle.id * 15_881) * colors.length)],
                );
            }

            configureLocalFleet(vehicle, p.edge, sample, seed);
            const visitor = (vehicle.kind >= 3 && vehicle.kind < 6) || vehicle.kind === BOX_TRUCK;

            let lane;

            if (p.n === 1) {
                lane = 0;
            } else {
                lane = visitor ? p.n - 1 : Math.min(p.n - 1, Math.floor(p.n * rand() ** 0.532));
            }

            if (vehicle.kind === DUMP_TRUCK) {
                lane = getTruckLane(p.edge);
            }

            if (vehicle.passenger) {
                ({lane} = vehicle.trip);
            }

            const closed = scenes.detour.get(p.edge) - p.t;

            if (lane === 2 && closed < 58 && closed > -25) {
                lane = 1;
            }

            choose(vehicle, p.edge, p.t, lane);

            if (vehicle.bend.back && vehicle.t >= vehicle.bend.start) {
                continue;
            }

            if (
                live.some(
                    c =>
                        between(c, vehicle) < (c.r + vehicle.r + 6) ** 2 &&
                        ((c.edge === vehicle.edge && c.lane === lane) || overlap(c, vehicle)),
                )
            ) {
                continue;
            }

            vehicle.speed = vehicle.limit * (0.73 + rand() * 0.239);

            if (vehicle.passenger) {
                vehicle.speed = Math.min(
                    vehicle.speed,
                    Math.sqrt((vehicle.station - vehicle.t) * 5.26),
                );

                if (vehicle.berth?.reach >= 1.5 && vehicle.t >= vehicle.berth.entry) {
                    vehicle.speed = Math.min(vehicle.speed, 6.182);
                }
            }

            const merge = p.edge.road.taper;

            if (merge?.dir === p.edge.dir && !merge.slip) {
                vehicle.speed = Math.min(
                    vehicle.speed,
                    Math.sqrt(
                        Math.max(merge.origin - p.edge.start * p.edge.dir - p.t - 11, 0) * 6.66 +
                            32,
                    ),
                );
            }

            if (vehicle.crossing) {
                const gap = vehicle.lineAt - p.t - 5.92 - vehicle.l * 0.5;

                if (gap < 2.1 && gap > -9.83) {
                    continue;
                }

                if (gap > 0 && getSignalState(vehicle.crossing.index, 0, rt) !== 2) {
                    vehicle.speed = Math.min(
                        vehicle.speed,
                        Math.sqrt(7.73 * Math.max(0, gap - 0.571)),
                    );
                }
            }

            // on short links the sampled position can already be beyond the light
            if (vehicle.head) {
                const gap = vehicle.stopAt - p.t - vehicle.l * 0.5;

                if (gap < 2.1) {
                    continue;
                }

                if (getSignalState(vehicle.head.index, vehicle.head.phase, rt) !== 2) {
                    vehicle.speed = Math.min(
                        vehicle.speed,
                        Math.sqrt(Math.max(0, 8.418 * (gap - 0.537))),
                    );
                }
            }

            if (world.humpsAt) {
                vehicle.speed = getApproachSpeed(vehicle, vehicle.speed);
            }

            vehicle.desire = vehicle.speed;

            if (
                cityData.solids
                    .at(vehicle.x, vehicle.z)
                    .some(
                        b =>
                            between(b, vehicle) < (b.r + vehicle.r) ** 2 &&
                            !differentLevel(b, vehicle) &&
                            overlap(b, vehicle),
                    )
            ) {
                continue;
            }

            last[p.id] =
                rt +
                6.7 *
                    (0.85 + 0.36 * rand()) *
                    (p.edge.road.id >= cityData.plan.accessStart ? 2.36 : 1);

            live.push(vehicle);

            if (vehicle.kind === 6) {
                bikes++;
            }
        }
    };

    const visit = (x, z, force = false) => {
        parked.length = 0;
        cityData.registry.around(x, z, 268, 'parked', p => parked.push(stock(p.bay, p.k)));
        const focus = {x, z};

        if (force) {
            last.fill(0);
        }

        for (let i = live.length - 1; i >= 0; i--) {
            if (live[i].incident) {
                continue;
            }

            const r = between(live[i], focus);

            if (live[i].kind === 7 && !live[i].motion && (!force || r >= 33 ** 2)) {
                continue;
            }

            if (r > 419 ** 2 || (force && r < 33 ** 2)) {
                remove(i);
            }
        }

        scenes.visit(focus, live, force);
        feed(focus, force);
    };

    const move = (dt, pose, time) => {
        whoosh = 0;
        rt = time;
        const driver = world.parked || pose;
        driver.layer = driver.ground - world.land(driver.x, driver.z);
        const group = tick++ % 7;

        for (const car of live) {
            const dist2 = between(pose, car);
            car.lastX = car.x;
            car.lastZ = car.z;
            car.lastAngle = car.a;
            car.lastSpin = car.spin;

            if (car.motion) {
                if (car.delivery) {
                    car.yard = false;
                    car.unloading = false;
                    car.hose = 0;
                    car.delivery = null;
                }

                if (car.incident && !car.disturbed) {
                    if (!car.motion.vx && !car.motion.vz && !car.motion.turn) {
                        car.flash = Math.sin(time * 8.46 + car.id) > 0 ? 2 : 0;
                        continue;
                    }

                    car.disturbed = true;
                }

                if (car.doors) {
                    car.doors = Math.max(0, car.doors - dt * 2);
                }

                updateCoastingVehicle(car, world, dt, time);
                continue;
            }

            if (car.delivery && supply.move(car, driver, dt, time)) {
                continue;
            }

            if (car.until) {
                if (time < car.until) {
                    const remaining = car.until - time;
                    const age = car.pause - remaining;
                    const u = clamp((Math.min(age, remaining) - 0.192) * 1.61, 0, 1);
                    car.doors = u * u * (3 - 2 * u);
                    car.flash = remaining < 0.7 && Math.sin(time * 8.46 + car.id) > -0.012 ? -1 : 0;
                    continue;
                }

                if (!canLeaveStop(car, live, driver)) {
                    car.doors = 0;
                    car.flash = Math.sin(time * 8.46 + car.id) > -0.012 ? -1 : 0;
                    continue;
                }

                car.until = 0;
                car.doors = 0;
                car.exitBay = car.berth;
                updateNextStop(car, car.t + 36);
                car.still = 0;
                desired(car, driver, time);
            } else if (
                car.review ||
                car.kind === 7 ||
                car.id % 7 === group ||
                dist2 < 158 ||
                (car.passenger && car.t > car.station - 15) ||
                (car.head && Math.abs(car.stopAt - car.t - car.l * 0.5) < 3.4) ||
                (car.crossing && Math.abs(car.lineAt - 5.92 - car.t - car.l * 0.5) < 3.4)
            ) {
                desired(car, driver, time);
            }

            const {back} = car.bend;
            let limit = Infinity;

            if (back) {
                if (back.stage < 2) {
                    limit = car.bend.start + (back.stage ? back.last : back.first) - car.t;
                    const cap = Math.sqrt(Math.max(0, limit) * 4.37);

                    if (car.speed > cap + 0.034) {
                        car.braking = true;
                    }

                    car.speed = Math.min(car.speed, cap);
                }

                if (time < back.change) {
                    car.speed = 0;
                    car.desire = 0;
                    car.braking = true;
                } else if (car.reversing) {
                    car.desire = Math.min(car.desire, 1.593);
                }
            }

            let acceleration;

            if (car.kind === 7) {
                acceleration = 9.86;
            } else {
                acceleration = car.desire < 0.1 ? 9.8 : 6.13;
            }

            car.speed += clamp(
                car.desire - car.speed,
                -dt * acceleration,
                dt * getSpeedFactor(car),
            );

            let travelled = Math.min(limit, dt * car.speed);

            if (car.t + travelled >= car.hold) {
                travelled = Math.max(0, car.hold - car.t);
                car.speed = 0;
            }

            if (car.passenger) {
                travelled = Math.min(travelled, car.station - car.t);
            }

            car.t += travelled;

            const {bend} = car,
                extra = car.t - bend.start - bend.len;

            // test the actual arrival pose, including the distance past the junction
            if (extra >= 0) {
                const {next, into, lane} = bend;
                const p = vector(next, into + extra, lane);
                car.x = p.x;
                car.z = p.z;
                car.a = p.a;
                car.c = p.c;
                car.s = p.s;

                if (next.road.lift) {
                    car.layer = next.road.lift(next.start + (into + extra) * next.dir);
                }
            } else {
                place(car);
            }

            if (travelled) {
                const blocked = live.some(
                    b =>
                        car !== b &&
                        Math.abs(b.x - car.x) < b.r + car.r &&
                        Math.abs(b.z - car.z) < b.r + car.r &&
                        !differentLevel(b, car) &&
                        overlap(b, car),
                );

                if (blocked) {
                    car.t -= travelled;
                    place(car);
                    travelled = 0;
                    car.desire = 0;
                    car.speed = 0;
                    car.braking = true;
                } else if (extra >= 0) {
                    choose(car, bend.next, bend.into + extra, bend.lane);
                }

                car.spin =
                    (car.spin + (car.reversing ? -travelled : travelled) / getRollingRadius(car)) %
                    (Math.PI * 2);

                if (back && travelled > 0 && travelled >= limit - 1e-6) {
                    car.reversing = ++back.stage === 1;
                    back.change = time + (car.reversing ? 0.627 : 0.543);
                    car.desire = 0;
                    car.speed = 0;
                    car.braking = true;
                }
            }

            if (car.kind === 6) {
                updateMotorcycleBalance(car, travelled, dt);
            }

            if (car.kind === 7 || car.urgent || car.spec) {
                attitude(car, travelled, dt);
            }

            if (car.exitBay && car.t >= car.exitBay.exit) {
                car.exitBay = null;
            }

            if (car.passenger && car.t >= car.station - 0.01) {
                car.pause =
                    car.kind === 5 ? 2.798 + (car.id % 4) * 0.317 : 3.92 + (car.id % 4) * 0.47;

                car.until = time + car.pause;
                car.desire = 0;
                car.speed = 0;
                car.braking = true;
            }

            const arriving =
                car.delivery?.enter.edge === car.edge && car.delivery.enter.t - car.t < 21;

            let signal;

            if (arriving) {
                signal = 1;
            } else if (car.kind === 7) {
                signal = 0;
            } else if (car.exitBay || car.request) {
                signal = -1;
            } else if (car.merge) {
                signal = Math.sign(car.merge.target - car.lane);
            } else if (car.passenger && car.t > car.station - 28) {
                signal = 1;
            } else {
                signal = car.t >= bend.start - 29 ? car.turnSignal : 0;
            }

            car.flash = signal && Math.sin(time * 8.46 + car.id) > -0.012 ? signal : 0;

            if (dist2 < 458 && !differentLevel(pose, car)) {
                whoosh = Math.max(
                    whoosh,
                    clamp((17 - Math.sqrt(dist2)) / 14, 0, 1) *
                        clamp((pose.speed * 0.71 + car.speed) / 22, 0, 1),
                );
            }

            car.still = car.speed < 0.14 ? car.still + dt : 0;
        }

        elapsed += dt;

        if (elapsed > 1) {
            elapsed = 0;

            for (let i = live.length - 1; i >= 0; i--) {
                const v = live[i];

                if (v.incident || (v.kind === 7 && !v.motion && v.still < 92)) {
                    continue;
                }

                if (v.yard && between(v, pose) < 419 ** 2) {
                    continue;
                }

                if (
                    (v.still > 21 || between(v, pose) > 442 ** 2) &&
                    between(v, pose) > (v.bay ? 283 : 150) ** 2
                ) {
                    remove(i);
                }
            }

            feed(pose, false);
        }
    };

    return {
        visit,
        live,
        parked,
        move,
        dislodge,
        sites: scenes.sites,
        get time() {
            return rt;
        },
        get near() {
            return whoosh;
        },
    };
};
