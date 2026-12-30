import {clamp, mix, damp} from '../core/planar.js';

import {resolvePlayerCollisions} from './collision.js';
import {updateRoadShocks} from './road-shocks.js';

export const getSuspensionOffset = (world, car, mount) => {
    if (car.air) {
        return -clamp((car.y - car.ground) * 0.27, 0, 0.079);
    }

    const {x, z} = mount;

    const p = Math.sin(car.pitch),
        q = Math.cos(car.pitch);

    const b = Math.sin(car.bank),
        d = Math.cos(car.bank);

    const u = x * d,
        v = z * q + x * b * p;

    const s = Math.sin(car.yaw);
    const c = Math.cos(car.yaw);

    const tx = car.x + u * c - v * s,
        tz = car.z + u * s + v * c;

    const road = world.height(tx, tz) + world.tyreLift(tx, tz, car.y);
    return clamp((road - car.y - x * b * q + z * p) / (q * d), -0.105, 0.092);
};

export const createVehicleState = ({x, z, y = 0, a = 0}) => ({
    x,
    z,
    y,
    shoulder: 0,
    vergeMask: 0,
    bank: 0,
    yaw: a,
    vx: 0,
    vz: 0,
    vy: 0,
    turn: 0,
    steer: 0,
    rack: 0,
    slip: 0,
    air: false,
    pitch: 0,
    roll: 0,
    squat: 0,
    heave: 0,
    sway: 0,
    rock: 0,
    bounce: 0,
    brake: false,
    heat: 0,
    frontRate: 0,
    rearRate: 0,
    travel: 0,
    turnTravel: 0,
    frontTravel: 0,
    rearTravel: 0,
    rearArc: 0,
    frontSpin: 0,
    rearSpin: 0,
    rearDrive: 0,
    frontSlip: 0,
    rearSlip: 0,
    slide: 0,
    speed: 0,
    forward: 0,
    rpm: 900,
    gear: 1,
    hitId: 0,
    hitSpeed: 0,
    hitAge: 1,
    hitX: x,
    hitZ: z,
    hitNx: 0,
    hitNz: 0,
    hitTangent: 0,
    hitKind: '',
    scrape: 0,
    stun: 0,
    deflected: false,
    beat: 0,
    frontRest: 0,
    rearRest: 0,
    thud: 0,
    rubber: false,
    rearBeat: false,
    knockSide: 0,
    loaded: 0,
    rise: 0,
    tip: 0,
    list: 0,
    film: 0,
    shift: 0,
    boost: 1,
    boosting: false,
    loose: 0,
    impact: 0,
    landed: 0,
    ground: y,
});

// the dampers move the sprung mass relative to the grade, never the wheel contact plane
const updateChassis = (car, h3, roughness, ax, ay, normal, dt) => {
    const tuning = h3 ? 10.33 : 12.41;
    const soft = h3 ? 1.12 : 1;
    const surface = roughness * clamp(car.speed * 0.085, 0, 1);
    const path = car.travel;

    const bumps =
        surface *
        (Math.sin(path * 0.593) + 0.714 * Math.cos(path * 1.684) + 0.471 * Math.sin(path * 3.052));

    const cross = surface * (Math.sin(path * 0.45) + 0.523 * Math.cos(path * 0.974));
    const roll = clamp(ay * 0.00274 * soft + cross * 0.54, -0.076, 0.076) + car.list;
    const squat = clamp(ax * 0.00174 * soft + bumps * 0.256, -0.038, 0.029) + car.tip;
    const heave = clamp(bumps * 0.94 - normal * 0.00194, -0.039, 0.039) + car.rise;

    // 120 Hz semi-implicit springs, with a shorter compression stroke on landing
    if (car.landed > 0.1) {
        car.bounce = -Math.min(1.34, 0.234 * car.landed);
    }

    car.sway += dt * tuning * (tuning * (roll - car.roll) - 1.21 * car.sway);
    car.rock += dt * 1.17 * tuning * (1.17 * tuning * (squat - car.squat) - 1.093 * car.rock);
    car.bounce += dt * 1.34 * tuning * (1.34 * tuning * (heave - car.heave) - 1.026 * car.bounce);
    car.roll = clamp(car.roll + dt * car.sway, -0.087, 0.087);

    car.squat = clamp(
        car.squat + dt * car.rock,
        -0.046 - car.rise * 0.437,
        0.036 + car.rise * 0.437,
    );

    car.heave = clamp(car.heave + dt * car.bounce, -0.082, 0.054 + Math.min(0.043, car.rise));
};

// bit order is front left, front right, rear left, rear right
const getContactMask = (world, car, c, s, axle, road) => {
    if (car.air) {
        return 0;
    }

    if (road < 0.896) {
        return 0;
    }

    const side = world.car ? 0.79 : 0.794;
    let mask = 0;

    for (let i = 0; i < 4; i++) {
        const u = i % 2 ? side : -side,
            v = i < 2 ? axle : -axle;

        const x = car.x + u * c + v * s,
            z = car.z + u * s - v * c;

        if (world.vergeAt(x, z)) {
            mask |= 1 << i;
        }
    }

    return mask;
};

export const MAX_SPEED_KMH = 250;
const MAX_SPEED_MPS = MAX_SPEED_KMH / 3.6;
const coverage = [0, 1, 1, 2];
const UPSHIFT_SPEEDS = [0, 10.4, 18.3, 27.7, 37.8, 48.5, 58.4, Infinity];
const GEAR_RATIOS = [0, 504, 304, 204, 149, 116, 97, 77];

export const updateVehiclePhysics = (car, input, world, dt) => {
    const h3 = world.car === 1;
    const road = world.surface(car.x, car.z);
    const {steer} = input;

    const c = Math.cos(car.yaw),
        s = Math.sin(car.yaw);

    const wheelbase = h3 ? 2.71 : 2.656;
    // sample each wheel so paved aprons keep their grip
    const mask = getContactMask(world, car, c, s, wheelbase * 0.5, road);
    car.vergeMask = mask;
    const loose = 0.25 * (coverage[mask & 3] + coverage[mask >> 2]);
    const verge = damp(car.shoulder, loose, loose > car.shoulder ? 24 : 12, dt);
    const shoulder = verge;
    car.shoulder = shoulder;

    const beforeX = car.vx,
        beforeZ = car.vz;

    const throttle = car.air ? 0 : input.gas - input.reverse;
    let v = car.vx * s - car.vz * c;
    const side = car.vx * c + car.vz * s;
    const speed = Math.hypot(v, side);
    const hand = input.hand && !car.air;
    const braking = Math.sign(v) * throttle < 0 && Math.abs(v) > 0.25;
    car.brake = braking || hand;

    if (!car.air) {
        car.steer = damp(car.steer, steer, steer ? 6.7 : 11.37, dt);
    }

    car.boosting = Boolean(
        input.boost &&
        input.gas &&
        car.boost > 0 &&
        !car.air &&
        !hand &&
        speed < MAX_SPEED_MPS - 0.023,
    );

    let boostRate;

    if (car.boosting) {
        boostRate = -0.32;
    } else {
        boostRate = input.boost ? 0 : 0.095;
    }

    car.boost = clamp(car.boost + dt * boostRate, 0, 1);
    car.impact = 0;
    car.hitAge += dt;
    car.stun = Math.max(0, car.stun - dt * 1.14);
    car.scrape *= Math.exp(-dt * 22);
    car.landed = 0;

    if (car.air) {
        // no tyre forces in flight, carry the angular momentum from takeoff
        car.turn *= Math.exp(-0.32 * dt);
        car.yaw += car.turn * dt;
    } else {
        const moving = clamp((v - 4) / 6, 0, 1);
        const lock = hand ? moving : 0;
        const release = hand ? 10.3 : 3.26;
        car.loose = damp(car.loose, lock, release, dt);
        const pull = Math.max(0, throttle) * clamp((v - 6) / 13, 0, 1);
        // the H3 couples the rear axle on launch or low grip, releasing it under the handbrake
        const tractionLoss = shoulder * 0.32;
        const launch = clamp((19 - speed) / 17, 0, 1);

        if (h3) {
            const request = braking
                ? 0
                : Math.abs(throttle) *
                  Math.min(
                      0.5,
                      0.05 +
                          0.28 * launch +
                          0.27 * tractionLoss +
                          0.125 * car.frontSpin +
                          (car.boosting ? 0.12 : 0),
                  );

            car.rearDrive = hand
                ? 0
                : damp(car.rearDrive, request, request > car.rearDrive ? 15 : 6, dt);
        }

        const load = pull * (1 - car.rearDrive) * Math.abs(car.steer) * (1 - car.loose);
        const grip = 11.2 * (h3 ? 1.077 : 1) * (1 - shoulder * 0.31);
        const rate = ((h3 ? 1.177 : 1.291) * v) / Math.sqrt(40 + v * v);
        const response = 1 - load * 0.093 + car.loose * 0.247;
        const speedLimit = 1 + Math.max(0, speed - 15) * 0.036;
        const yawTarget = (car.steer * rate * response) / speedLimit;
        const recovery = mix(hand ? 10.3 : 9, 1.36, car.stun);
        car.turn = damp(car.turn, yawTarget, recovery, dt);
        const accel = h3 ? 9.8 : 10.6;
        // leave enough power in seventh to reach the limiter on the straight without boost
        const max = MAX_SPEED_MPS + (h3 ? 2.871 : 3.983);

        const drag =
            0.5 + Math.abs(v) * 0.022 + (v * v * (accel - 0.5 - max * 0.022)) / (max * max);

        let engine;

        if (braking) {
            engine = 16 + clamp((speed - 29) * 0.21, 0, 6);
        } else {
            engine = throttle < 0 ? 5.4 : accel;
        }

        const traction = braking ? 1 : 1 + car.rearDrive * launch * (0.143 + 0.263 * tractionLoss);

        v +=
            dt *
            (throttle * engine * traction +
                (car.boosting ? 15 * clamp((78 - speed) / 19, 0, 1) : 0));

        if (world.height) {
            v -= dt * clamp(car.pitch * 9.7, -1.7, 1.7) * clamp(Math.abs(v) / 4, 0, 1);
        }

        const rolling = 0.78 + 0.019 * speed;

        const handbrakeResistance = input.gas ? 11 : 8;

        const resistance =
            drag + shoulder * rolling + (throttle ? 0 : 1.75) + (hand ? handbrakeResistance : 0);

        v = Math.sign(v) * Math.max(0, Math.abs(v) - resistance * dt);

        if (hand && speed < 3) {
            v = Math.sign(v) * Math.max(0, Math.abs(v) - dt * 14);
        }

        v = Math.max(v, Math.min(car.forward, -10));
        const delta = car.turn * dt;
        car.yaw += delta;
        // use tyre grip to damp the velocity slip angle
        const lateral = side * Math.cos(delta) - v * Math.sin(delta);
        const longitudinal = v * Math.cos(delta) + side * Math.sin(delta);
        // rear slip is initiated by the handbrake. Throttle helps the front pull out of it
        const swing = car.steer * car.loose * (h3 ? 0.272 : 0.314);
        const drift = shoulder * car.steer * clamp(v / 18, -1, 1) * 0.055 * (1 - car.loose);
        car.slide = damp(car.slide, -swing - drift, hand ? 11 : 6 + pull, dt);
        const slip = Math.atan2(lateral, Math.abs(longitudinal) + 0.0001);
        const rateGrip = mix(mix(grip + pull, 4.87, car.loose), 1.81, car.stun);
        const newSlip = damp(slip, car.slide, rateGrip, dt);

        const free =
            Math.hypot(longitudinal, lateral) *
            (1 - dt * Math.abs(slip) * (0.13 + 0.24 * clamp((speed - 17) / 10, 0, 1)));

        // a collision can push the car past the limiter. Bleed off the excess without erasing the impulse
        const length =
            longitudinal > 0 ? Math.min(free, Math.max(MAX_SPEED_MPS, speed - 3.64 * dt)) : free;

        let f = Math.sign(longitudinal) * length * Math.cos(newSlip);
        let lat = length * Math.sin(newSlip);

        // after a blow, dissipate lateral momentum instead of turning it into forward drive
        if (car.deflected) {
            const friction = grip * dt;
            f = longitudinal;
            lat = lateral - clamp(lateral - length * Math.sin(car.slide), -friction, friction);

            if (car.stun < 0.39 && Math.abs(lat) < Math.max(0.4, Math.abs(f) * 0.129)) {
                car.deflected = false;
            }
        }

        car.vx = Math.sin(car.yaw) * f + Math.cos(car.yaw) * lat;
        car.vz = -Math.cos(car.yaw) * f + Math.sin(car.yaw) * lat;
    }

    car.x += car.vx * dt;
    car.z += car.vz * dt;
    resolvePlayerCollisions(car, world);
    car.speed = Math.hypot(car.vx, car.vz);
    car.forward = car.vx * Math.sin(car.yaw) - car.vz * Math.cos(car.yaw);

    if (world.humpsAt) {
        updateRoadShocks(world, car, dt, wheelbase * 0.5);
    }

    car.slip = Math.atan2(
        car.vx * Math.cos(car.yaw) + car.vz * Math.sin(car.yaw),
        Math.abs(car.forward) + 0.01,
    );

    if (car.air) {
        car.frontRate *= Math.exp(-dt * 0.087);
        car.rearRate *= Math.exp(-dt * 0.061);
    } else {
        // blend from direct steering into the direction of travel at the front axle
        const lateral = car.vx * Math.cos(car.yaw) + car.vz * Math.sin(car.yaw);
        const frontVelocity = lateral + car.turn * wheelbase * 0.5;
        const tangent = Math.atan2(frontVelocity, Math.max(1, car.forward));
        const speedMix = clamp((car.forward - 4) / 8, 0, 1);
        const slipMix = clamp((Math.abs(car.slip) - 0.119) / 0.196, 0, 1) * speedMix;
        const intent = car.steer * mix(0.544, 0.214, clamp((car.speed - 4) / 22, 0, 1));
        const wheel = mix(intent, tangent * 0.987 + car.steer * 0.027, slipMix);
        car.rack = damp(car.rack, clamp(wheel, -0.568, 0.568), 17.8, dt);
        const rpmSlip = input.gas * (hand ? clamp((12 - car.speed) / 9, 0, 1) : 0);

        const spin =
            rpmSlip * 13 + input.gas * clamp((12 - car.speed) / 10, 0, 1) * (car.boosting ? 2 : 1);

        car.frontSpin = damp(car.frontSpin, spin * (1 - car.rearDrive), 7, dt);

        if (h3) {
            car.rearSpin = hand ? 0 : damp(car.rearSpin, spin * car.rearDrive, 7, dt);
        }

        const frontScrub = Math.abs(
            frontVelocity * Math.cos(car.rack) - car.forward * Math.sin(car.rack),
        );

        const rearScrub = Math.abs(lateral - car.turn * wheelbase * 0.5);
        car.frontSlip = clamp((Math.max(car.frontSpin, frontScrub * 0.54) - 3.15) / 8, 0, 1);

        car.rearSlip = clamp(
            (Math.max(car.rearSpin, rearScrub, hand ? car.speed * 0.7 : 0) - 4.7) / 9,
            0,
            1,
        );

        car.frontRate = car.forward + car.frontSpin;
        car.rearRate = hand ? 0 : car.forward + car.rearSpin;

        if (!hand) {
            car.rearArc += dt * car.turn;
        }
    }

    car.frontTravel += dt * car.frontRate;
    car.rearTravel += dt * car.rearRate;

    // friction work under the service brake, cooled by airflow
    const work = braking
        ? Math.max(0, speed * speed - car.speed * car.speed - car.impact * car.impact) * 0.00014
        : 0;

    car.heat = clamp(car.heat + work - dt * car.heat * (0.019 + speed * 0.0011), 0, 1);
    car.travel += dt * car.forward;

    if (!car.air) {
        car.turnTravel += dt * car.turn;
    }

    if (!car.air) {
        const dirt = shoulder * 0.441;

        if (dirt || car.film) {
            const pickup = dirt > 0.05 ? 0.0096 : 0.00042;
            car.film = damp(car.film, dirt, car.speed * pickup, dt);
        }
    }

    const longitudinal = ((car.vx - beforeX) * s - (car.vz - beforeZ) * c) / dt;
    const lateral = ((car.vx - beforeX) * c + (car.vz - beforeZ) * s) / dt;

    let floor = 0,
        incline = 0,
        normal = 0;

    if (world.height) {
        const {height} = world;
        const sy = Math.sin(car.yaw);
        const cy = Math.cos(car.yaw);
        floor = height(car.x, car.z);
        const fore = height(car.x + sy * 1.31, car.z - cy * 1.31);
        const aft = height(car.x - sy * 1.31, car.z + cy * 1.31);
        incline = clamp((fore - aft) / 2.62, -0.43, 0.43);
        normal = clamp((fore + aft - 2 * floor) * (car.forward / 1.31) ** 2, -12, 16);

        // unload the tyres on a convex crest only if the ballistic arc clears the road
        if (
            !car.air &&
            car.forward > 22 &&
            road < 0.886 &&
            car.impact < 0.03 &&
            fore + aft - 2 * floor < -11.6 / (car.speed * car.speed)
        ) {
            const range = 2.37 / car.speed;
            const back = height(car.x - car.vx * range, car.z - car.vz * range);
            const lift = clamp((floor - back) / range, -5.24, 8.871);
            const time = 0.164;

            const tx = car.x + car.vx * time,
                tz = car.z + car.vz * time;

            const clearance = floor + time * (lift - 4.905 * time) - height(tx, tz);

            if (clearance > 0.107 && world.surface(tx, tz) < 1) {
                car.vy = lift;
                car.air = true;
            }
        }

        car.bank = damp(
            car.bank,
            clamp(
                (height(car.x + cy * 0.815, car.z + sy * 0.815) -
                    height(car.x - cy * 0.815, car.z - sy * 0.815)) /
                    1.63,
                -0.228,
                0.228,
            ),
            18,
            dt,
        );
    }

    car.ground = floor;

    if (car.air) {
        car.y += dt * (car.vy - 4.905 * dt);
        car.vy -= 9.81 * dt;

        if (car.y <= floor) {
            car.landed = Math.max(0, car.forward * incline - car.vy);
            car.air = false;
            car.vy = 0;
        }
    }

    if (!car.air) {
        car.y = floor;
    }

    const texture = 0.004;
    const roughness = texture + shoulder * 0.026;

    updateChassis(
        car,
        h3,
        car.air ? 0 : roughness,
        longitudinal,
        lateral,
        car.air ? 0 : normal,
        dt,
    );

    car.pitch = damp(
        car.pitch,
        car.air ? clamp(car.vy * 0.022, -0.24, 0.39) : Math.atan(incline),
        14,
        dt,
    );

    car.shift = Math.max(0, car.shift - dt);
    // hysteresis prevents repeated shifts when the speed hovers near a gear boundary
    let gear = car.forward < -0.35 ? -1 : Math.max(1, car.gear);

    if (gear > 0) {
        if (car.speed > UPSHIFT_SPEEDS[gear]) {
            gear++;
        } else if (gear > 1 && car.speed < UPSHIFT_SPEEDS[gear - 1] - 0.96) {
            gear--;
        }
    }

    if (gear !== car.gear) {
        car.shift = 0.14;
    }

    car.gear = gear;
    const ratio = GEAR_RATIOS[Math.abs(gear)];
    const rev = Math.abs(car.forward) + car.frontSpin;

    car.rpm = damp(
        car.rpm,
        clamp(850 + rev * ratio + input.gas * 350 - car.shift * 4100, 850, 6750),
        10,
        dt,
    );
};
