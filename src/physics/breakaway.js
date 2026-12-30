import {Matrix4, Quaternion, Vector3} from 'three';

import {buildBreakableParts} from '../city/furniture/fixture-parts.js';
import {clamp} from '../core/planar.js';

import {createFallingBody, updateFallingBody} from './falling-objects.js';

// the renderer samples the last two physics steps
const hz = 120;
const STRIDE = 7;

const point = new Vector3(),
    rotation = new Quaternion();

const after = new Vector3(),
    next = new Quaternion();

const advance = event => {
    const {pos, orient, initial} = event.state;
    const p = event.poses;

    if (event.tick++) {
        p.copyWithin(0, STRIDE);
    }

    pos.toArray(p, STRIDE);
    rotation.multiplyQuaternions(orient, initial).toArray(p, STRIDE + 3);
};

const fallingPose = (e, stamp, target) => {
    const alpha = clamp(stamp - e.tick + 2, 0, 1);
    const p = e.poses;
    point.fromArray(p, STRIDE);
    rotation.fromArray(p, STRIDE + 3);

    if (alpha < 1) {
        point.lerp(after.fromArray(p, 0), 1 - alpha);
        rotation.slerp(next.fromArray(p, 3), 1 - alpha);
    }

    rotation.normalize();
    target.makeRotationFromQuaternion(rotation);
    target.setPosition(point.sub(after.copy(e.origin).applyQuaternion(rotation)));
    return target;
};

// keep walkers outside the path of a tumbling pole or bench
const guard = e => {
    const {body: b, pose} = e;
    e.from ??= new Vector3();
    const p = e.from;
    e.span ??= new Vector3();
    const v = e.span;
    const seat = b.fixture === 'bench' || b.fixture === 'hoop';

    if (seat) {
        if (b.w > b.l) {
            v.set(b.c * b.w, 0, b.s * b.w);
        } else {
            v.set(-b.s * b.l, 0, b.c * b.l);
        }

        p.set(b.x, b.base + 0.476, b.z).addScaledVector(v, -0.5);
    } else {
        p.set(b.x, b.base, b.z);
        const tip = b.mount?.lean ? -2.288 : 0;
        v.set(b.c * tip, b.height, b.s * tip);

        if (e.lenses) {
            for (const lens of e.lenses) {
                lens.point.copy(lens.anchor).applyMatrix4(pose);
            }
        }
    }

    if (seat) {
        e.padding = 0.63;
    } else if (b.fixture === 'sapling') {
        e.padding = 1.137;
    } else {
        e.padding = b.height > 2 ? 0.528 : 0.244;
    }

    v.add(p).applyMatrix4(pose);
    p.applyMatrix4(pose);
    v.sub(p);
    e.inverse = 1 / Math.max(0.001, v.x * v.x + v.z * v.z);
};

const clearance = (e, x, y, z) => {
    const {from: p, span: v} = e;

    if (e.lenses) {
        for (const {point: q} of e.lenses) {
            if (q.y > y - 0.23 && q.y < y + 2.238 && (x - q.x) ** 2 + (z - q.z) ** 2 < 1.38) {
                return 1;
            }
        }
    }

    const u = x - p.x,
        w = z - p.z;

    const t = clamp((u * v.x + w * v.z) * e.inverse, 0, 1);

    const dx = v.x * t - u,
        dz = v.z * t - w;

    const d = dx * dx + dz * dz;

    if (
        d > (e.padding + 0.817) ** 2 ||
        Math.min(p.y, p.y + v.y) > y + 2.17 ||
        Math.max(p.y, p.y + v.y) < y - 0.3
    ) {
        return 0;
    }

    return clamp((e.padding + 0.817 - Math.sqrt(d)) * 2.43, 0, 1);
};

export const createDamageSystem = (world, obstacles) => {
    const events = new Map();
    const moving = [];
    const loose = [];
    const parts = buildBreakableParts();
    const result = {events, parts, sources: new Map(), wires: [], time: 0};
    let latest = -1;
    let clip;

    const effect = (e, speed, x, z, first = false) => {
        const t = result.time;

        if (!first && (speed < 1.416 || t - e.last < 0.171 || e.contacts >= 4)) {
            return;
        }

        const cue = {x, z, t, kind: e.body.fixture, speed, first};
        e.contacts++;
        e.last = t;

        if ((!clip || clip.speed < speed) && t - latest > 0.029) {
            clip = cue;
        }
    };

    const release = (b, x, z, nx, nz, closing, tangent) => {
        const bias = clamp((0.268 * tangent) / Math.max(1.7, closing), -0.646, 0.646);
        const length = Math.hypot(1, bias);

        const dx = (-nx - nz * bias) / length,
            dz = (-nz + nx * bias) / length;

        const side = ((x - b.x) * dz - (z - b.z) * dx) / Math.max(0.127, b.r);
        const state = createFallingBody(b, dx, dz, closing, side + bias);

        const event = {
            body: b,
            state,
            lenses: state.lenses,
            start: result.time,
            last: 0,
            contacts: 0,
            tick: 0,
            origin: state.origin,
            poses: new Float32Array(STRIDE * 2),
        };

        advance(event);
        moving.push(event);
        events.set(b, event);
        effect(event, Math.max(2.4, closing), x, z, true);
    };

    const step = (dt, car) => {
        const t = result.time;
        let changed = false;

        for (let i = moving.length - 1; i >= 0; i--) {
            const e = moving[i];
            const body = e.state;

            if (e.start === t) {
                changed = true;
                continue;
            }

            const force = updateFallingBody(body, world, obstacles, dt, car);

            if (force > 1.41) {
                effect(e, force, body.pos.x, body.pos.z);
            }

            advance(e);

            if (body.still > 0.223 || (body.age > 14 && body.floor && body.v.lengthSq() < 0.261)) {
                e.state = null;
                moving[i] = moving.at(-1);
                moving.pop();
            }
        }

        if (clip) {
            result.audio?.(clip, car);
            latest = t;
            clip = null;
        }

        return changed;
    };

    const display = (t, car) => {
        if (events.size === 0) {
            return;
        }

        let switched = false;
        result.displayTime = t;
        const shade = car && result.shadow;
        shade?.begin();
        loose.length = 0;

        for (const e of events.values()) {
            const stamp = t < e.start ? -1 : Math.min(e.tick - 1, (t - e.start) * hz);
            const changed = e.stamp !== stamp;

            if (e.body.fixture === 'lamp' && e.stamp >= 0 !== stamp >= 0) {
                switched = true;
            }

            let selectedPose;

            if (stamp < 0) {
                selectedPose = null;
            } else {
                selectedPose = changed ? fallingPose(e, stamp, (e.pose ??= new Matrix4())) : e.pose;
            }

            parts.show(e, stamp, selectedPose);

            if (stamp < 0) {
                continue;
            }

            if (changed) {
                guard(e);
            }

            if (e.state || stamp < e.tick - 1) {
                loose.push(e);
            }

            shade?.mark(e, car);
        }

        shade?.end();

        if (switched) {
            result.circuit?.();
        }
    };

    return Object.assign(result, {
        release,
        step,
        display,
        guard(x, y, z) {
            let fade = 0;

            for (const item of loose) {
                fade = Math.max(fade, clearance(item, x, y, z));
            }

            return fade;
        },
        down: (b, t = Infinity) => events.get(b)?.start <= t,
    });
};
