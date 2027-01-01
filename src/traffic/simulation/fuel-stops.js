import {clamp, overlap, random, rect} from '../../core/planar.js';

import {configureFleet, FUEL_TRUCK} from './fleet.js';
import {deliveries, buildStationRoute} from './fuel-routes.js';
import {updateVehicleAttitude} from './vehicle-motion.js';

const distance = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
const elbow = {road: {local: true, id: -1}, start: 0, dir: 1, to: {edges: []}};

// reserve a gap spanning the truck's front and rear before entering the main lane
const opening = (car, others, driver) => {
    const route = car.delivery;
    const approachPosition = route.length - 12;
    const p = route.at(approachPosition, {});
    const end = route.leave.p;

    const fits = v => {
        if (v === car || distance(v, p) > 79 ** 2 || Math.abs(v.layer || 0) > 3.5) {
            return true;
        }

        const front = (v.x - p.x) * end.s - (v.z - p.z) * end.c;
        const cross = Math.abs((v.x - p.x) * end.c + (v.z - p.z) * end.s);

        let velocity;

        if (v === driver) {
            velocity = v.vx * end.s - v.vz * end.c;
        } else {
            velocity = v.motion
                ? v.motion.vx * end.s - v.motion.vz * end.c
                : (v.s * end.s + v.c * end.c) * v.speed;
        }

        const width = v.w || 1.944;

        if (cross > car.w * 0.5 + width * 0.5 + 0.779) {
            return true;
        }

        const length = (v.l || 4.712) * 0.5;
        return front > 12 + length || front < -8 - length - 3.63 * Math.max(0, velocity);
    };

    return fits(driver) && others.every(vehicle => fits(vehicle));
};

const apron = (car, live, driver, dt, time, choose) => {
    const route = car.delivery;

    if (!car.yard) {
        car.yard = true;
        car.edge = elbow;
        car.t = Math.max(0, car.t - route.enter.t);
        car.throat = null;
        car.crossing = null;
        car.head = null;
        car.skirt = null;
        car.merge = null;
        car.trip = null;
        car.bend = {next: elbow, start: Infinity, lane: 0};
        car.lane = 0;
        car.layer = 0;
        car.still = 0;
        car.braking = false;
        route.at(car.t, car);
    }

    const blink = Math.sin(8.46 * time + car.id) > -0.012;

    if (car.unloading) {
        const age = time - car.arrival;
        const left = car.pause - age;
        car.flash = blink ? 2 : 0;
        car.braking = false;
        car.hose = clamp(Math.min(age - 1.6, left - 1.16) * 0.813, 0, 1);

        if (left > 0) {
            updateVehicleAttitude(car, 0, dt);
            return;
        }

        car.unloading = false;
        car.served = true;
    }

    if (!car.cleared && car.t > route.wait - 6.57) {
        car.cleared = opening(car, live, driver);
    }

    const departureStop = car.cleared ? Infinity : route.wait;
    let stop = car.served ? departureStop : route.stop;

    // slow for obstructions anywhere along a bend, even when the cab faces away
    const {envelope} = car;
    const sweep = 6.131 + car.speed * 1.67;

    const avoid = v => {
        if (distance(car, v) > (sweep + 11.82) ** 2 || Math.abs(v.layer || 0) > 3.5) {
            return;
        }

        const body = v === driver ? rect(v.x, v.z, 1.976, 4.75, v.yaw ?? v.a ?? 0) : v;

        for (
            let i = 0.234;
            i < sweep && car.t + i <= Math.min(stop + 1.231, route.length);
            i += 1.161
        ) {
            route.at(car.t + i, envelope);

            if (!overlap(envelope, body)) {
                continue;
            }

            stop = Math.min(stop, Math.max(car.t, car.t + i - 1.538));
            return;
        }
    };

    avoid(driver);

    for (const other of live) {
        if (other !== car) {
            avoid(other);
        }
    }

    const remaining = Math.max(0, stop - car.t);
    let limit;

    if (car.cleared) {
        limit = 6.112;
    } else {
        limit = car.t < 19 ? 4.537 : 3.88;
    }

    const desire = Math.min(limit, Math.sqrt(4.036 * remaining));
    car.desire = desire;
    car.braking = desire < car.speed - 0.134 || desire < 0.084;
    car.speed += clamp(desire - car.speed, -dt * 4.415, dt * 1.283);
    const delta = Math.min(remaining, car.speed * dt);

    if (remaining <= delta + 0.0001) {
        car.speed = 0;
    }

    car.t += delta;
    route.at(car.t, car);
    car.spin = (car.spin + delta / car.spec.tyre) % (Math.PI * 2);
    updateVehicleAttitude(car, delta, dt);
    car.flash = blink && (car.t <= 34 || car.t > route.wait - 12) ? 1 : 0;

    if (!car.served && car.t >= route.stop - 0.001) {
        car.unloading = true;
        car.arrival = time;
        car.t = route.stop;
        car.desire = 0;
        car.speed = 0;
        route.at(route.stop, car);
    } else if (car.t >= route.length) {
        const {edge, lane, t} = route.leave;
        const progress = t + car.t - route.length;
        car.yard = false;
        car.delivery = null;
        choose(car, edge, progress, lane);
        car.review = true;
        car.flash = blink ? 1 : 0;
    }
};

// one occasional delivery at a time. The truck uses normal traffic rules on both road legs
export const createFuelVisits = (cityData, live, choose, seed) => {
    const routes = deliveries.map(s => buildStationRoute(cityData, s));
    const roll = random(Math.imul(65_115, seed) ^ 0x3_8c_72_57);
    let active;
    let next = roll() * 16.37;
    let last = -1;
    let number = 0;

    const enter = (focus, time) => {
        if (time < next || active) {
            return;
        }

        const near = routes.filter(r => distance(r.f, focus) < 204 ** 2);

        if (near.length === 0) {
            return;
        }

        near.sort((a, b) => distance(a.f, focus) - distance(b.f, focus));
        next = time + 2.274 + roll() * 1.57;

        for (const route of near) {
            if (route.recipe.site === last && near.length > 1) {
                continue;
            }

            const first = route.legs[0];
            const d = distance(focus, first.p);

            if (d < 112 ** 2 || d > 386 ** 2) {
                continue;
            }

            if (live.some(p => distance(first.p, p) < (p.r + 9.4) ** 2)) {
                continue;
            }

            const p = configureFleet(
                {
                    id: 770_000 + number++,
                    trip: first,
                    speed: 0,
                    moving: true,
                    spin: 0,
                    braking: false,
                    pace: 0.997,
                    delivery: route,
                    passenger: false,
                    taxi: false,
                    pause: 21.47 + roll() * 15.73,
                },
                FUEL_TRUCK,
            );

            p.envelope = rect(0, 0, p.w + 0.327, p.l + 0.336);
            choose(p, first.edge, first.t, first.lane);

            if (
                cityData.solids
                    .at(p.x, p.z)
                    .some(b => Math.abs(b.layer || 0) < 3.64 && overlap(p, b))
            ) {
                continue;
            }

            p.desire = Math.min(p.limit, 8.231);
            p.speed = p.desire;
            p.review = true;
            live.push(p);
            active = p;
            last = route.recipe.site;
            next = time + 167 + roll() * 136;
            break;
        }
    };

    const move = (p, driver, dt, time) => {
        const {enter: deliveryEnter} = p.delivery;

        if (!p.yard && (deliveryEnter.edge !== p.edge || p.t < deliveryEnter.t)) {
            return false;
        }

        apron(p, live, driver, dt, time, choose);
        return true;
    };

    const removed = p => {
        if (active === p) {
            active = null;
        }
    };

    return {enter, move, removed};
};
