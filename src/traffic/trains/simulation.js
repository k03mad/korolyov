import {rect, clamp} from '../../core/planar.js';

import {createLevelCrossings} from './level-crossings.js';
import {createTrainFormation, BOGIE_OFFSET, MAX_TRAIN_HALF_LENGTH} from './specifications.js';

// the branch shares the approach to Podlipki with the eastbound main
// every other departure takes the switch after that platform
const acceleration = 0.944,
    dwell = 10.81;

// two opposing acceleration curves at the shared stop must clear an eleven-car set
const through = 92.361;
const wrap = (t, period) => t - period * Math.floor(t / period);

const boarding = (train, station, seconds, stay = dwell) => {
    const ease = clamp(Math.min((seconds - 0.642) / 1.461, (stay - 1.024 - seconds) / 1.529), 0, 1);
    train.station = station;
    const pull = stay - 1.024 - seconds;
    train.hiss = Math.max(4 * ease * (1 - ease), 0.57 * clamp(1 - seconds * 1.173, 0, 1));

    if (pull > 1.396 && pull < 3.391) {
        train.warning = clamp(Math.sin(pull * 17.64) * 1.76, 0, 1);
    }

    train.doors = train.station.side * ease * ease * (3 - 2 * ease);
};

const schedule = (marks, branch, terminal = 0) => {
    const sections = [];
    let duration = 0;

    for (let i = 1; i < marks.length; i++) {
        const start = marks[i - 1];
        const end = marks[i];
        const length = end - start;
        const peak = branch && i > 1 ? 23.612 : 27.43;
        const ramp = i === 1 && terminal !== -1 ? 0 : peak / acceleration;
        const fall = i === marks.length - 1 && terminal !== 1 ? 0 : peak / acceleration;
        const roll = length / peak - (ramp + fall) * 0.5;
        const stop = ramp + roll + fall;
        sections.push({start, end, depart: duration, stop, ramp, fall, peak, roll});
        duration += stop + (i < marks.length - 1 ? dwell : 0);
    }

    // same motion in both directions of the time ↔ distance lookup
    const timeAt = d => {
        const s = sections.find(v => d <= v.end);

        const from = d - s.start,
            to = s.end - d;

        if (from < 0.5 * s.peak * s.ramp) {
            return s.depart + Math.sqrt((2 * from) / acceleration);
        }

        if (to < 0.5 * s.peak * s.fall) {
            return s.depart + s.stop - Math.sqrt((2 * to) / acceleration);
        }

        return s.depart + from / s.peak + 0.5 * s.ramp;
    };

    const locate = (train, t, sec = wrap(t + train.phase, train.period)) => {
        train.active = sec < duration;

        if (!train.active) {
            return;
        }

        let k = sections.length - 1;

        while (k && sec < sections[k].depart) {
            k--;
        }

        const s = sections[k];
        const age = sec - s.depart;
        train.doors = 0;
        train.station = null;
        train.hiss = 0;
        train.warning = 0;

        if (age >= s.stop && s.fall) {
            boarding(train, train.stations[terminal === -1 ? 2 : k], age - s.stop);
        }

        if (age < s.ramp) {
            train.speed = age * acceleration;
            train.d = s.start + 0.5 * age * train.speed;
        } else if (age < s.ramp + s.roll) {
            train.speed = s.peak;
            train.d = s.start + s.peak * (age - 0.5 * s.ramp);
        } else {
            const before = Math.max(0, s.stop - age);
            train.speed = before * acceleration;
            train.d = s.end - 0.5 * before * train.speed;
        }
    };

    return {locate, timeAt, duration, sections};
};

// the same set returns along the facing crossover. Keep the coach origins fixed at reversal
const shortWorking = (local, train, lines, announce) => {
    const {arrive, depart, platform, center} = local;
    const outbound = lines[0].stations[0];
    const inbound = lines[1].stations.at(-1);
    const back = depart.length - (lines[1].path.length - inbound.center);

    const toBolshevo = schedule(
        [MAX_TRAIN_HALF_LENGTH + 5, outbound.center, platform.center],
        false,
        1,
    );

    const toMoscow = schedule([center, back, depart.length - MAX_TRAIN_HALF_LENGTH - 5], false, -1);
    const stop = toBolshevo.duration;
    // wait for the gap between returning services before taking the branch back to Podlipki
    const west = lines[1];
    const gap = west.table.timeAt(inbound.center) - west.phase + west.interval * 0.5;
    const minimum = 17.31;
    const earliest = stop - train.phase + toMoscow.timeAt(back) + minimum;
    const layover = minimum + wrap(gap - earliest, west.interval);
    const leave = stop + layover;
    const end = leave + toMoscow.duration;

    const destination = {
        label: 'МОСКВА',
        route: 1,
        model: train.model,
        serial: train.serial,
    };

    train.turnBack = destination;
    train.stations = [outbound, platform, inbound];
    const stops = [toBolshevo.timeAt(outbound.center), stop, leave + toMoscow.timeAt(back)];

    train.table = {
        duration: end,
        stop,
        leave,
        stops,
        locate(t, clock) {
            const sec = wrap(clock + t.phase, t.period);
            t.active = sec < end;

            if (!t.active) {
                return;
            }

            t.leaving = sec > stop + layover * 0.414;
            t.reverse = sec >= leave;
            t.path = t.reverse ? depart : arrive;

            if (sec < stop) {
                toBolshevo.locate(t, clock, sec);
            } else if (t.reverse) {
                toMoscow.locate(t, clock, sec - leave);
                t.doors *= -1;
            } else {
                t.d = platform.center;
                t.speed = 0;
                boarding(t, platform, sec - stop, layover);
            }
        },
    };

    announce(outbound.id, 0, stops[0] - train.phase, train);
    announce(platform.id, 0, stop - train.phase, train, destination, layover);
    announce(inbound.id, 1, stops[2] - train.phase, train, destination);
};

const railroad = (world, network) => {
    const {routes, platforms, crossings} = network;

    const lines = routes.map((path, i) => {
        const stations = platforms.filter(p => p.path === path);

        if (path.reverseOf) {
            for (const p of platforms) {
                if (p.path === path.reverseOf) {
                    stations.push({path, id: p.id, center: path.length - p.center, side: -p.side});
                }
            }
        }

        if (i === 2) {
            stations.push(platforms.find(p => p.id === 0 && p.path === routes[0]));
        }

        stations.sort((a, b) => a.center - b.center);

        const table = schedule(
            [
                MAX_TRAIN_HALF_LENGTH + 5,
                ...stations.map(p => p.center),
                path.length - MAX_TRAIN_HALF_LENGTH - 5,
            ],
            i === 2,
        );

        // stagger the opposing local services on the short Yaroslavl section
        const interval = i >= 3 ? 143.73 : through;
        const phase = i === 3 ? 5.193 : 66.544;
        return {path, stations, table, interval, phase, half: MAX_TRAIN_HALF_LENGTH};
    });

    // time starts with a train already approaching when setting out near a crossing
    const nearNorth =
        world.spawn &&
        Math.hypot(world.spawn.x - crossings[1].centre.x, world.spawn.z - crossings[1].centre.z) <
            476;

    const branch = lines[2],
        incoming = lines[1];

    branch.phase =
        branch.table.timeAt(crossings[nearNorth ? 1 : 0].passages[0].step - branch.half) - 10.146;

    lines[0].phase = branch.phase + through * 0.5;
    incoming.phase = incoming.table.timeAt(crossings[2].passages[0].step - incoming.half) - 9.397;
    const trains = [];
    const timetable = new Map();

    const announce = (id, slot, first, train, service = train, stay = dwell) => {
        if (!timetable.has(id)) {
            timetable.set(id, []);
        }

        timetable.get(id).push({first, period: train.period, label: service.label, slot, stay});
    };

    for (const [route, line] of lines.entries()) {
        const {path, table, phase, interval, stations} = line;

        const count = Math.ceil(table.duration / interval),
            period = interval * count;

        for (let n = 0; n < count; n++) {
            const consist = createTrainFormation(route, n);

            const bodies = consist.coaches.map(q => ({
                ...rect(0, 0, consist.model.width, q.length - 0.143),
                material: 'rail',
                height: 4.71,
                rail: {turn: 0, vx: 0, vz: 0},
            }));

            const train = {
                ...consist,
                path,
                route,
                table,
                bodies,
                stations,
                phase: phase + n * interval,
                period,
                active: false,
            };

            trains.push(train);

            if (!route && train.label === 'БОЛШЕВО') {
                // this slot ends before the crossing at Valentinovka
                line.short = {index: n, count};
                shortWorking(network.local, train, lines, announce);
            } else {
                for (const p of stations) {
                    announce(
                        p.id,
                        route === 1 || route === 3 ? 1 : 0,
                        table.timeAt(p.center) - train.phase,
                        train,
                    );
                }
            }
        }
    }

    const arrivals = (station, time) => {
        const next = [];

        for (const {first, period, label, slot, stay} of timetable.get(station)) {
            const elapsed = wrap(time - first, period);
            const arrivalsBoarding = elapsed < stay;
            const seconds = Math.ceil((arrivalsBoarding ? stay : period) - elapsed);

            if (
                !next[slot] ||
                (!next[slot].boarding && (arrivalsBoarding || seconds < next[slot].seconds))
            ) {
                next[slot] = {label, boarding: arrivalsBoarding, seconds};
            }
        }

        return next;
    };

    return {lines, trains, arrivals};
};

const trainSimulationLocate = (train, t) => {
    train.table.locate(train, t);

    if (train.active) {
        train.center = train.path.at(train.d);
    }
};

// separate from the car pool, so a change of traffic density cannot change the timetable
export const createTrainSimulation = (world, cityData) => {
    const {lines, trains, arrivals} = railroad(world, cityData.trains);
    const gates = createLevelCrossings(world, cityData.trains, lines);
    const near = [];

    const calls = lines.map((_, i) =>
        cityData.trains.crossings.flatMap(g =>
            g.passages.filter(p => p.route === i).map(p => p.step),
        ),
    );

    const decks = cityData.trains.lines.filter(q => q.deck).map(q => q.deck);

    const axleHeight = (path, p) => {
        const a = path.rows[p.i],
            b = path.rows[p.i + 1];

        const h = a.y + ((b.y - a.y) * (p.d - a.d)) / (b.d - a.d);
        // the rail heads recess into the rubber deck at a crossing
        let rise = 0;

        for (const q of decks) {
            const dx = p.x - q.x,
                dz = p.z - q.z;

            if (Math.abs(dx) > 23 || Math.abs(dz) > 23) {
                continue;
            }

            rise = Math.max(
                rise,
                0.117 * clamp((q.edge + 1.747 - Math.abs(dx * q.c + dz * q.s)) / 1.747, 0, 1),
            );
        }

        return h + 0.175 - rise;
    };

    const carriageAt = (train, i) => {
        const {path, d, speed} = train;

        const dir = train.reverse ? -1 : 1,
            mark = d + dir * train.coaches[i].shift;

        const a = path.at(mark - dir * BOGIE_OFFSET),
            b = path.at(mark + dir * BOGIE_OFFSET);

        const dx = b.x - a.x,
            dz = b.z - a.z,
            scale = 1 / Math.hypot(dx, dz);

        const x = (a.x + b.x) * 0.5,
            z = (a.z + b.z) * 0.5;

        const s = dx * scale;
        const c = -dz * scale;

        const y0 = axleHeight(path, a),
            y1 = axleHeight(path, b);

        const rise = (y1 - y0) * scale;

        return {
            x,
            z,
            y: (y0 + y1) * 0.5,
            a: Math.atan2(s, c),
            pitch: Math.atan(rise),
            s,
            c,
            vx: s * speed * dir,
            vz: -c * speed * dir,
        };
    };

    const move = (t, car) => {
        near.length = 0;

        for (const train of trains) {
            trainSimulationLocate(train, t);

            if (!train.active) {
                continue;
            }

            const {x, z} = train.center;

            if ((x - car.x) ** 2 + (z - car.z) ** 2 > (train.half + 119) ** 2) {
                continue;
            }

            for (let i = 0; i < train.length; i++) {
                const point = carriageAt(train, i);
                const b = train.bodies[i];
                b.x = point.x;
                b.z = point.z;
                b.a = point.a;
                b.s = point.s;
                b.c = point.c;
                b.layer = point.y - 0.175 - cityData.land(b.x, b.z);
                b.rail.vx = point.vx;
                b.rail.vz = point.vz;
                near.push(b);
            }
        }

        gates.step(t, car, near);
    };

    const draw = (t, car, render) => {
        world.railCall = null;
        world.railDoors = null;
        const limit = world.quality === 0 ? 509 : 734;

        for (const train of trains) {
            trainSimulationLocate(train, t);

            if (!train.active) {
                continue;
            }

            const dx = train.center.x - car.x,
                dz = train.center.z - car.z;

            if (dx * dx + dz * dz > limit * limit) {
                continue;
            }

            const {speed, center: p, half} = train;
            const along = clamp(-dx * p.s + dz * p.c, -half, half);

            const rx = dx + along * p.s,
                rz = dz - along * p.c;

            const distance = Math.hypot(rx, rz);
            const power = clamp(1 - distance / 198, 0, 1) ** 2;
            const volume = power * clamp(speed * 0.045, 0, 1);
            const audible = volume > (world.metroSound?.volume || 0);
            const station = train.station && distance < 78 && (train.hiss || train.warning);

            if (audible || station) {
                const pan = clamp(
                    (rx * Math.cos(car.yaw) + rz * Math.sin(car.yaw)) /
                        Math.max(14, distance * 0.813),
                    -0.91,
                    0.91,
                );

                if (station) {
                    const gain = (1 - distance / 78) ** 2;

                    if (gain > (world.railDoors?.gain || 0)) {
                        world.railDoors = {pan, gain, hiss: train.hiss, warning: train.warning};
                    }
                }

                if (audible) {
                    const at = clamp(
                        Math.round(
                            (train.length - 1) * 0.5 -
                                (train.reverse ? -along : along) / train.model.trailer,
                        ),
                        0,
                        train.length - 1,
                    );

                    const coach = train.coaches[at];

                    const joint =
                        Math.abs(Math.abs(along - coach.shift) - BOGIE_OFFSET) - coach.axle;

                    world.metroSound = {
                        volume,
                        joint: Math.abs(joint),
                        relative: true,
                        pan,
                        frequency: speed,
                        series: train.model.type,
                    };
                }
            }

            // a short warning at the crossing, coming from the leading cab
            if (!train.turnBack) {
                for (const post of calls[train.route]) {
                    const left = post - train.d - half;

                    if (left < 69 || left > 108) {
                        continue;
                    }

                    const src = train.path.at(train.d + half);
                    const x = src.x - car.x;
                    const z = src.z - car.z;
                    const r = Math.hypot(x, z);

                    if (r > 291) {
                        continue;
                    }

                    const peak = clamp(Math.min((108 - left) * 0.247, (left - 69) * 0.078), 0, 1);
                    const gain = (1 - r / 291) ** 2 * peak;

                    if (gain <= (world.railCall?.gain || 0)) {
                        continue;
                    }

                    const pan = clamp(
                        (x * Math.cos(car.yaw) + z * Math.sin(car.yaw)) / Math.max(3, r),
                        -0.94,
                        0.94,
                    );

                    const closing = ((z * src.c - x * src.s) * speed) / Math.max(3, r);

                    world.railCall = {
                        gain,
                        pan,
                        rate: (343 / (343 - closing)) * (train.route === 2 ? 0.969 : 1),
                    };
                }
            }

            for (let i = 0; i < train.length; i++) {
                render(train, i, carriageAt(train, i));
            }
        }

        gates.show(t, car);
    };

    // include the local's own path when it changes direction at Bolshevo
    const isTrainApproaching = passages =>
        trains.some(train => {
            if (!train.active) {
                return false;
            }

            const center = passages.get(train.path);

            if (center === undefined) {
                return false;
            }

            const distance = center - train.d;
            return distance > -train.half - 4.5 && distance < train.half + 19 + train.speed * 10;
        });

    return {move, draw, near, trains, arrivals, isTrainApproaching};
};
