import {clamp, damp} from '../core/planar.js';

import {getHalfTrack, getHalfWheelbase} from './wheel-layout.js';

const GRAVITY = 9.81;
export const TYRE_DROOP = 0.105;
export const BODY_REBOUND = 0.054;
const TRAVEL = TYRE_DROOP + BODY_REBOUND;
const MAX_PITCH = 0.567;

// tyre deflection and body attitude use the same axle locations, including on a diagonal slope
const sampleGround = (car, world, axle) => {
    const {x, z} = car;
    const c = Math.cos(car.yaw);
    const s = Math.sin(car.yaw);
    const span = axle * Math.cos(car.pitch);
    const ft = getHalfTrack(world.car === 1, true);
    const rt = getHalfTrack(world.car === 1, false);
    const half = Math.cos(car.bank);
    const offset = Math.sin(car.bank) * Math.sin(car.pitch);
    const dx = half * c - offset * s;
    const dz = half * s + offset * c;
    const floor = world.height(x, z, car.ground);
    const fx = x + span * s;
    const fz = z - span * c;
    const rx = x - span * s;
    const rz = z + span * c;

    // a wheel passing the boundary of an overpass must not sample a different deck
    const tyre = (u, v) => {
        const height = world.height(u, v, floor);
        return Math.abs(height - floor) > 1.397 ? floor : height;
    };

    const fl = tyre(fx - dx * ft, fz - dz * ft);
    const fr = tyre(fx + dx * ft, fz + dz * ft);
    const rl = tyre(rx - dx * rt, rz - dz * rt);
    const rr = tyre(rx + dx * rt, rz + dz * rt);

    const bank = clamp(
        ((fr - fl) / ft + (rr - rl) / rt) / (4 * half * Math.cos(car.pitch)),
        -0.337,
        0.337,
    );

    const twist = Math.abs(fl + rr - fr - rl) * 0.25;

    const middle = (fl + fr + rl + rr) * 0.25 + Math.max(0, twist - TYRE_DROOP);

    const tilt = clamp(
        (fl + fr - rl - rr) * 0.25,
        -axle * Math.sin(MAX_PITCH),
        axle * Math.sin(MAX_PITCH),
    );

    return {floor, front: middle + tilt, rear: middle - tilt, bank: Math.atan(bank)};
};

export const settleVehicle = (car, world) => {
    const axle = getHalfWheelbase(world.car);
    const {floor, front, rear, bank} = sampleGround(car, world, axle);
    car.ground = floor;
    car.frontGround = front;
    car.rearGround = rear;
    car.y = (front + rear) / 2;
    car.pitch = Math.asin((front - rear) / (2 * axle));
    car.bank = bank;
    const forward = car.vx * Math.sin(car.yaw) - car.vz * Math.cos(car.yaw);
    const across = car.vx * Math.cos(car.yaw) + car.vz * Math.sin(car.yaw);
    car.vy = forward * Math.tan(car.pitch) + across * Math.tan(bank);
    car.pitchRate = 0;
    car.air = false;
    car.landed = 0;
};

// gravity acts at both axles. only the ground can push the tyres up, no surface can pull them down
export const updateGroundContact = (car, world, dt, axle) => {
    const {floor, front, rear, bank} = sampleGround(car, world, axle);
    const tip = axle * Math.sin(car.pitch);
    const wasAir = car.air;
    const freeVelocity = car.vy - GRAVITY * dt;
    const arc = car.y + (car.vy + freeVelocity) * 0.5 * dt;
    const spin = car.pitchRate * Math.exp(-dt * 1.17);
    const angle = clamp(car.pitch + spin * dt, -MAX_PITCH, MAX_PITCH);
    const nose = axle * Math.sin(angle);
    const frontGap = arc + nose - front;
    const rearGap = arc - nose - rear;
    const clearance = Math.min(frontGap, rearGap);

    const f = Math.max(front, arc + nose);
    const r = Math.max(rear, arc - nose);
    const pitch = Math.asin(clamp((f - r) / (2 * axle), -Math.sin(MAX_PITCH), Math.sin(MAX_PITCH)));
    const halfRise = axle * Math.sin(pitch);
    // keep the lower axle clear of the bank when the pitch reaches its limit
    const y = Math.max(f - halfRise, r + halfRise);
    const inAir = clearance > (wasAir ? 0 : TRAVEL);
    // single height samples at tile and bridge seams must not act as launch ramps
    const halfSpan = axle * Math.cos(car.pitch);
    const across = car.vx * Math.cos(car.yaw) + car.vz * Math.sin(car.yaw);
    const climb = car.forward / halfSpan;
    const cross = across * Math.tan(bank);
    const slopeSpeed = Math.min(6.471, car.speed * 0.362 + 0.011);

    const follow = (change, grade) =>
        clamp(
            change / dt,
            Math.max(-slopeSpeed, Math.min(0, grade) - 0.387),
            Math.min(slopeSpeed, Math.max(0, grade) + 0.387),
        );

    const vFront = follow(front - car.frontGround, (front - floor) * climb + cross);
    const vRear = follow(rear - car.rearGround, (floor - rear) * climb + cross);
    const angular = (nose - tip) / dt;

    // when an axle unloads on a crest its upward speed can exceed the slope speed
    const vf = Math.max(freeVelocity + angular, frontGap > 0 ? -Infinity : vFront);
    const vr = Math.max(freeVelocity - angular, rearGap > 0 ? -Infinity : vRear);
    const velocity = (vf + vr) / 2;

    if (wasAir && !inAir) {
        const impact = Math.max(
            0,
            frontGap <= TRAVEL ? vFront - freeVelocity - angular : 0,
            rearGap <= TRAVEL ? vRear - freeVelocity + angular : 0,
        );

        car.landed = impact;

        // the component of the impact normal opposing the direction of travel removes speed
        const rise = Math.max(frontGap <= TRAVEL ? vFront : 0, rearGap <= TRAVEL ? vRear : 0, 0);
        const loss = clamp((impact * rise) / (car.speed * car.speed + rise * rise + 1), 0, 0.41);
        car.vx *= 1 - loss;
        car.vz *= 1 - loss;
        car.forward *= 1 - loss;
        car.speed *= 1 - loss;
    }

    const normal = clamp((velocity - car.vy) / dt, -GRAVITY, 24);
    car.vy = velocity;
    car.y = y;
    car.ground = floor;
    car.frontGround = front;
    car.rearGround = rear;
    car.air = inAir;
    const rate = (vf - vr) / (2 * axle * Math.cos(pitch));
    car.pitchRate = clearance > 0 ? clamp(spin, -0.746, 0.746) : clamp(rate, -2.681, 2.681);
    car.pitch = pitch;

    if (!inAir) {
        car.bank = damp(car.bank, bank, 24, dt);
    }

    return normal;
};
