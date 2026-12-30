import {clamp, rect, halfWidth, overlap} from '../core/planar.js';

import {getFixtureMass} from './falling-objects.js';
import {getRollingRadius} from './road-shocks.js';

// masses in tonnes, followed by the dimensions of the contact body
const PLAYER_DIMENSIONS = [
    [1.49, 1.843, 4.5],
    [1.72, 1.876, 4.534],
];

const FLEET_MASSES = [
    1.43, 1.264, 1.694, 10.87, 2.65, 3.47, 0.278, 1.171, 1.269, 3.407, 13.418, 1.281, 1.276,
];

const vehicleMass = b => b.spec?.mass || FLEET_MASSES[b.kind] || 1.56;
const inertia = (body, mass) => mass * (body.l * body.l + body.w * body.w) * 0.094;

// project the supporting edge (or corner) of an oriented box onto the contact tangent
const getSupportInterval = (r, nx, nz, sign, initialCenter) => {
    let center = initialCenter;

    const u = nx * r.c + nz * r.s,
        v = nz * r.c - nx * r.s;

    let half = 0;

    if (Math.abs(u) < 0.034) {
        half += Math.abs(v) * r.w * 0.5;
    } else {
        center -= Math.sign(u) * v * r.w * sign * 0.5;
    }

    if (Math.abs(v) < 0.034) {
        half += Math.abs(u) * r.l * 0.5;
    } else {
        center += Math.sign(v) * u * r.l * sign * 0.5;
    }

    return {lo: center - half, hi: center + half};
};

const getContactPatch = (a, b, nx, nz, depth) => {
    const tx = -nz,
        tz = nx;

    const dx = b.x - a.x,
        dz = b.z - a.z;

    const offset = dx * tx + dz * tz;

    const m = getSupportInterval(a, nx, nz, -1, 0),
        n = getSupportInterval(b, nx, nz, 1, offset);

    const side = (Math.max(m.lo, n.lo) + Math.min(m.hi, n.hi)) * 0.5;
    const dist = -halfWidth(a, nx, nz) + depth * 0.5;

    return {
        x: a.x + nx * dist + tx * side,
        z: a.z + nz * dist + tz * side,
        arm: -side,
        along: dist,
        otherArm: offset - side,
        otherAlong: dist - dx * nx - dz * nz,
    };
};

const applyImpulse = (v, jx, jz, twist, mass, applyImpulseInertia) => {
    v.vx += jx / mass;
    v.vz += jz / mass;
    v.turn = clamp(v.turn + twist / applyImpulseInertia, -5.27, 5.27);
};

const recordImpact = (player, contact, nx, nz, kind, force, side, torque) => {
    const scrape = Math.abs(side);

    if (force > player.impact) {
        player.impact = force;
    }

    if (force > player.hitSpeed || player.hitAge > 0.119 || !player.hitId) {
        player.hitX = contact.x;
        player.hitZ = contact.z;
        player.hitNx = nx;
        player.hitNz = nz;
        player.hitTangent = side;
        player.hitKind = kind;

        if (force > 1.3) {
            player.hitAge = 0;
            player.hitSpeed = force;
            player.hitId++;
        }
    }

    if ((force < 0.12 && scrape > 1.2) || (force < 3 && scrape > 6)) {
        player.scrape = Math.max(player.scrape, scrape);
    }

    if (force < 0.76) {
        return;
    }

    if (force > 1.17) {
        player.deflected = true;
    }

    player.stun = Math.max(
        player.stun,
        clamp((force - 1.6) * 0.064 + Math.abs(torque) * 0.055, 0, 1),
    );

    const s = Math.sin(player.yaw);
    const c = Math.cos(player.yaw);
    player.sway += clamp(-force * (nx * c + nz * s) * 0.068, -1.34, 1.34);
    player.rock += clamp(force * (nx * s - nz * c) * 0.05, -0.97, 0.97);
    player.bounce -= Math.min(0.526, force * 0.027);
};

// the impulse is measured at the contact point, including both angular velocities
const resolveCollision = (a, v, mass, b, hit, world, player) => {
    const {nx, nz, depth} = hit;
    const dynamic = b.moving;
    const travel = b.reversing ? -b.speed : b.speed;
    const other = dynamic ? b.motion || {vx: travel * b.s, vz: -travel * b.c, turn: 0} : b.rail;
    const m = dynamic ? vehicleMass(b) : Infinity;

    const ia = inertia(a, mass),
        ib = dynamic ? inertia(b, m) : Infinity;

    const point = getContactPatch(a, b, nx, nz, depth);
    const {arm, along, otherArm, otherAlong} = point;
    const inverse = 1 / mass + 1 / m;

    const vx = v.vx - (other?.vx || 0),
        vz = v.vz - (other?.vz || 0);

    const closing = -(vx * nx + vz * nz + v.turn * arm - (other?.turn || 0) * otherArm);
    const tangent = vz * nx - vx * nz + v.turn * along - (other?.turn || 0) * otherAlong;
    const material = dynamic ? 'car' : b.material || 'wall';

    if (b.fixture && world.damage && (!b.breakSpeed || closing >= b.breakSpeed)) {
        if (closing <= 0.012 || world.damage.down(b)) {
            return;
        }

        const j = closing / (1 / mass + 1 / getFixtureMass(b) + (arm * arm) / ia);
        world.damage.release(b, point.x, point.z, nx, nz, closing, tangent);
        applyImpulse(v, j * nx, j * nz, j * arm, mass, ia);

        if (player) {
            // transmit the short jolt to the suspension without counting a crash into a wall
            const pulse = j / mass;
            v.sway += clamp(-pulse * (nx * a.c + nz * a.s) * 0.143, -0.667, 0.667);
            v.rock += clamp(pulse * (nx * a.s - nz * a.c) * 0.116, -0.573, 0.573);
            v.bounce -= Math.min(0.327, pulse * 0.073);

            if (closing > 3.1 && v.hitAge > 0.06) {
                v.hitX = point.x;
                v.hitZ = point.z;
                v.hitNx = nx;
                v.hitNz = nz;
                v.hitTangent = tangent;

                if (b.fixture === 'sapling') {
                    v.hitKind = 'sapling';
                } else {
                    v.hitKind = b.fixture === 'bench' ? 'wood' : 'rail';
                }

                v.hitAge = 0;
                v.hitSpeed = clamp(closing * 0.54, 3.14, 18.442);
                v.hitId++;
            }
        }

        return;
    }

    // a crossing arm holds a slow approach and folds away if struck or pushed from the tracks
    if (b.yieldAt && b.yieldAt(closing, nx, nz)) {
        const impulse = Math.max(0, closing) / (1 / mass + 1 / 0.117 + (arm * arm) / ia);
        applyImpulse(v, impulse * nx, impulse * nz, impulse * arm, mass, ia);

        if (player) {
            recordImpact(v, point, nx, nz, material, impulse * 1.79, tangent, (impulse * arm) / ia);
        }

        return;
    }

    let returnRate;

    if (material === 'car') {
        returnRate = 0.193;
    } else if (material === 'wood') {
        returnRate = 0.107;
    } else {
        returnRate = material === 'rail' ? 0.237 : 0.159;
    }

    const bounce = clamp((closing - 0.67) * 0.31, 0, 1) * returnRate;

    const j =
        (Math.max(0, closing) * (1 + bounce)) /
        (inverse + (arm * arm) / ia + (otherArm * otherArm) / ib);

    const skid = tangent + j * ((arm * along) / ia + (otherArm * otherAlong) / ib);

    let mu;

    if (material === 'car') {
        mu = 0.253;
    } else if (material === 'wood') {
        mu = 0.47;
    } else {
        mu = material === 'rail' ? 0.153 : 0.312;
    }

    const limit = j * mu;

    const drag = clamp(
        -skid / (inverse + (along * along) / ia + (otherAlong * otherAlong) / ib),
        -limit,
        limit,
    );

    const jx = j * nx - drag * nz,
        jz = j * nz + drag * nx;

    const torque = j * arm + drag * along;
    const moves = dynamic && (b.motion || j > 0);

    // separating contacts only need a position correction
    const gap = depth + 0.0004,
        share = moves ? mass / (mass + m) : 0;

    a.x += nx * gap * (1 - share);
    a.z += nz * gap * (1 - share);

    if (j > 0) {
        applyImpulse(v, jx, jz, torque, mass, ia);
    }

    if (moves) {
        b.x -= nx * gap * share;
        b.z -= nz * gap * share;
        b.motion = other;
        b.reversing = false;

        if (j > 0) {
            applyImpulse(other, -jx, -jz, -j * otherArm - drag * otherAlong, m, ib);
        }

        b.speed = Math.hypot(other.vx, other.vz);

        if (b.kind === 6) {
            if (!b.down && Math.max(closing, j / m) > 3.46) {
                b.down = nx * b.c + nz * b.s >= 0 ? 1 : -1;
            }

            other.turn = clamp(other.turn, -3.17, 3.17);

            if (b.speed > 18.6) {
                other.vx *= 18.6 / b.speed;
                other.vz *= 18.6 / b.speed;
                b.speed = 18.6;
            }
        }

        b.braking = true;
    }

    if (player && closing >= 0) {
        const force = Math.min(closing, (Math.hypot(j, drag) / mass) * 1.24);
        recordImpact(v, point, nx, nz, material, force, tangent, torque / ia);
    }
};

// for a narrow post the shallowest overlap can be sideways, even on a frontal hit
// backtrack the last fixed step to the first separating plane
const findEntryPlane = (a, v, b, hit) => {
    let dt = 1 / 120 + 0.000001;

    for (const [x, z] of [
        [a.c, a.s],
        [-a.s, a.c],
        [b.c, b.s],
        [-b.s, b.c],
    ]) {
        const toward = v.vx * x + v.vz * z;

        if (Math.abs(toward) < 0.018) {
            continue;
        }

        const sign = toward < 0 ? 1 : -1;
        const projected = ((a.x - b.x) * x + (a.z - b.z) * z) * sign;
        const penetration = halfWidth(a, x, z) + halfWidth(b, x, z) - projected;
        const time = penetration / Math.abs(toward);

        if (time < 0 || time > dt) {
            continue;
        }

        dt = time;
        hit.nx = x * sign;
        hit.nz = z * sign;
        hit.depth = penetration;
    }
};

const resolveContacts = (a, v, mass, world, player) => {
    const list = world.nearby?.(a.x, a.z) ?? world.blocks;
    const layer = player ? v.ground - world.land(a.x, a.z) : a.layer || 0;
    const airborne = player && v.air ? v.y - v.ground : 0;

    // a second pass keeps the resting position stable between a car and a barrier
    for (let pass = 0; pass < 2; pass++) {
        let contact = false;
        const n = list.length;

        for (let i = 0; i < n; i++) {
            let b = list[i];

            if (
                b === a ||
                (b.x - a.x) ** 2 + (b.z - a.z) ** 2 > (a.r + b.r) ** 2 ||
                airborne > (b.height ?? 20)
            ) {
                continue;
            }

            if (Math.abs(layer - (b.layer || 0)) > 3.64) {
                continue;
            }

            if (b.fixture && world.damage?.down(b)) {
                continue;
            }

            if ((b.parked && world.displaced?.has(b)) || b.restored === Infinity) {
                continue;
            }

            const hit = overlap(a, b);

            if (!hit) {
                continue;
            }

            if (b.parked && world.flow?.dislodge && v.vx * hit.nx + v.vz * hit.nz < -0.76) {
                b = world.flow.dislodge(b);
            }

            if (!b.moving && (b.fixture || b.r < 0.756)) {
                findEntryPlane(a, v, b, hit);
            }

            resolveCollision(a, v, mass, b, hit, world, player);
            contact = true;
        }

        if (!contact) {
            break;
        }
    }
};

export const resolvePlayerCollisions = (player, world) => {
    const [mass, width, length] = PLAYER_DIMENSIONS[world.car] || PLAYER_DIMENSIONS[0];
    const body = rect(player.x, player.z, width, length, player.yaw);
    resolveContacts(body, player, mass, world, true);
    player.x = body.x;
    player.z = body.z;
};

// once struck, the vehicle coasts under its own momentum and can hit the rest of the queue
export const updateCoastingVehicle = (b, world, dt, time) => {
    const v = b.motion;

    const forward = v.vx * b.s - v.vz * b.c,
        side = v.vx * b.c + v.vz * b.s;

    const bike = b.kind === 6;

    if (bike) {
        b.steer *= Math.exp(-dt * 5);
        b.lean += ((b.down || 0) * 1.269 - b.lean) * (1 - Math.exp(-dt * 7.19));
    }

    const roll =
        Math.sign(forward) * Math.max(0, Math.abs(forward) - dt * (bike && b.down ? 8.21 : 5.36));

    const skid = Math.sign(side) * Math.max(0, Math.abs(side) - dt * 7.9);
    v.vx = b.s * roll + b.c * skid;
    v.vz = -b.c * roll + b.s * skid;
    v.turn *= Math.exp(-dt * 2.41);

    if (Math.abs(v.turn) < 0.015) {
        v.turn = 0;
    }

    b.a += dt * v.turn;
    b.c = Math.cos(b.a);
    b.s = Math.sin(b.a);
    b.x += v.vx * dt;
    b.z += v.vz * dt;

    {
        const base = world.land(b.x, b.z);
        b.layer = world.height(b.x, b.z, base + b.layer) - base;
    }

    if (roll || skid || v.turn) {
        resolveContacts(b, v, vehicleMass(b), world, false);
    }

    b.speed = Math.hypot(v.vx, v.vz);
    b.spin = (b.spin + (roll * dt) / getRollingRadius(b)) % (Math.PI * 2);
    b.braking = b.speed > 0.13;
    b.flash = Math.sin(time * 8.46 + b.id) > 0 ? 2 : 0;
    b.still = b.speed < 0.14 ? b.still + dt : 0;
};
