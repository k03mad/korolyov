import {Vector3, Quaternion} from 'three';

import {clamp} from '../core/planar.js';

const makeVector = (x, y, z) => new Vector3(x, y, z),
    up = makeVector(0, 1, 0);

const stepAxis = makeVector();
const rotation = new Quaternion();
const n = makeVector();
const arm = makeVector();
const spin = makeVector();
const velocity = makeVector();
const slide = makeVector();
const point = makeVector();
const zero = makeVector();
const other = makeVector();

export const getFixtureMass = b => {
    switch (b.fixture) {
        case 'lamp': {
            if (b.mount.heads > 1 && b.height > 16) {
                return 0.843;
            }

            return b.mount.concrete ? 0.482 : 0.047 + 0.012 * b.height + (b.mount.twin ? 0.029 : 0);
        }

        case 'sapling': {
            return 0.036 + 0.00162 * b.height * b.height;
        }

        case 'bench': {
            return b.single ? 0.028 : 0.064 + 0.009 * b.l + 0.017 * b.w;
        }

        case 'hoop': {
            return 0.014 + 0.006 * b.l;
        }

        case 'cross': {
            return 0.034;
        }

        case 'stop': {
            return 0.043;
        }

        case 'bollard': {
            return 0.016;
        }

        case 'bin': {
            return 0.029;
        }

        case 'cone': {
            return 0.006;
        }

        case 'scooter': {
            return 0.019;
        }

        default: {
            return b.height > 4 ? 0.043 : 0.025;
        }
    }
};

// sparse support points keep the long pole, plate corners and feet on the correct side of the floor
const shape = b => {
    const tree = b.fixture === 'sapling';
    const scooter = b.fixture === 'scooter';
    const seat = b.fixture === 'bench';
    const hoop = b.fixture === 'hoop';
    const box = seat || hoop || b.fixture === 'bin';

    let h;

    if (b.fixture === 'cross') {
        h = 3.69;
    } else if (seat) {
        if (b.single) {
            h = 0.943;
        } else {
            h = b.w > b.l ? 0.551 : 1.098;
        }
    } else {
        h = Math.max(b.height, b.board?.high || 0);
    }

    const post = h > 2 && !box && !tree;
    const light = b.mount;

    let centreRatio;

    if (light) {
        if (light.heads > 1) {
            centreRatio = 0.538;
        } else {
            centreRatio = light.concrete ? 0.453 : 0.47;
        }
    } else if (post) {
        centreRatio = 0.683;
    } else if (tree) {
        centreRatio = 0.482;
    } else if (seat) {
        centreRatio = 0.548;
    } else {
        centreRatio = scooter ? 0.326 : 0.48;
    }

    const centre = h * centreRatio;

    const points = [];
    let lenses;
    const add = (x, y, z, r) => points.push({p: makeVector(x, y - centre, z), r});

    if (hoop) {
        for (const dir of [-1, 1]) {
            add(0, 0.026, dir * (b.l * 0.5 - 0.089), 0.027);
            add(0, h - 0.037, dir * (b.l * 0.5 - 0.089), 0.027);
            add(0, h - 0.037, dir * b.l * 0.24, 0.027);
        }

        add(0, h - 0.037, 0, 0.027);
    } else if (box) {
        const radius = seat ? 0.061 : 0.058;

        const u = b.w * 0.5 - radius,
            v = b.l * 0.5 - radius;

        const shapeCount = seat ? Math.ceil(Math.max(b.l, b.w) / 0.616) : 1;

        for (const dir of [-1, 1]) {
            for (let i = 0; i <= shapeCount; i++) {
                const along = (2 * i) / shapeCount - 1;

                const x = u * (u > v ? along : dir),
                    z = v * (u > v ? dir : along);

                if (!i || i === shapeCount) {
                    add(x, 0.063, z, radius);
                }

                let contactHeight;

                if (b.single) {
                    contactHeight = 0.406;
                } else if (seat) {
                    contactHeight = h < 0.881 ? 0.484 : 0.554;
                } else {
                    contactHeight = h - 0.073;
                }

                add(x, contactHeight, z, radius);

                if (seat && v > u && (b.back || 1) === dir) {
                    add(x, h - 0.087, z, radius);
                }
            }
        }
    } else if (scooter) {
        for (const dir of [-1, 1]) {
            add(0, 0.097, dir * 0.406, 0.106);
            add(dir * 0.079, 0.147, 0, 0.041);
            add(dir * 0.253, 1.189, 0.216, 0.043);
        }

        add(0, 0.66, 0.336, 0.054);
    } else if (tree) {
        add(0, 0.085, 0, 0.089);

        for (let i = 1; i <= 3; i++) {
            add(0, h * i * 0.158, 0, 0.084);
        }

        add(0, h * 0.648, 0, h * 0.087);
        add(0, h * 0.827, 0, h * 0.063);
        add(0, h * 0.949, 0, h * 0.028);
    } else if (light) {
        const {side, classic, concrete, twin, curved, heads, lean, angle, reach, bulb} = light;
        lenses = [];

        const lens = (x, y, a = angle) => {
            const u = b.a + a;

            lenses.push({
                anchor: makeVector(b.x + x * Math.cos(u), b.base + y, b.z + x * Math.sin(u)),
                point: makeVector(),
            });
        };

        const along = (x, y, r) => add(x * Math.cos(angle), y, x * Math.sin(angle), r);
        let radius;

        if (heads > 1) {
            radius = 0.237;
        } else if (classic) {
            radius = 0.198;
        } else {
            radius = concrete ? 0.145 : 0.16;
        }

        add(0, radius, 0, radius);
        along(lean ? -0.416 : 0, 1.161, radius);
        let top;

        if (classic) {
            top = h + 0.71;
        } else {
            top = curved ? h - 0.88 : h;
        }

        const shapeCount = Math.ceil((top - 1.161) / 1.017);

        for (let i = 1; i <= shapeCount; i++) {
            const y = 1.161 + ((top - 1.161) * i) / shapeCount;
            let postRadius;

            if (heads > 1) {
                postRadius = 0.154;
            } else {
                postRadius = concrete ? 0.125 : 0.092;
            }

            along(lean ? -0.369 * y : 0, y, postRadius);
        }

        if (heads > 1) {
            for (let j = 0; j < heads; j++) {
                const a = (j * 2 * Math.PI) / heads + angle;
                lens(reach || 1.592, h + bulb, a);

                add(
                    (reach || 1.831) * Math.cos(a),
                    h + bulb,
                    (reach || 1.831) * Math.sin(a),
                    0.204,
                );
            }
        } else if (lean) {
            lens(-2.684, h - 0.086);
            along(-2.684, h - 0.086, 0.196);
        } else if (classic) {
            lens(-side * 1.18, h - 0.245);
            add(-side * 1.18, h + 0.035, 0, 0.316);
            add(-side * 1.18, h - 0.472, 0, 0.292);
        } else {
            const head = (headReach, level) => {
                lens(headReach, level);
                along(headReach * 0.36, level - 0.579, 0.064);
                along(headReach * 0.83, level - 0.056, 0.182);
                along(headReach + Math.sign(headReach) * 0.404, level, 0.155);
            };

            head(-side * (reach || (heads ? 2.971 : 2.58)), h + (heads ? 0.472 : bulb));

            if (twin) {
                head(side * 1.716, h - 1.144);
            }
        }
    } else if (post) {
        add(0, 0.045, 0, 0.043);

        for (let i = 1; i <= 3; i++) {
            add(0, h * i * 0.203, 0, 0.041);
        }

        const d = b.board;

        if (d) {
            const c = Math.cos(d.a - b.a),
                s = Math.sin(d.a - b.a);

            for (const side of [-d.half, d.half]) {
                for (const y of [d.low, d.high]) {
                    add(side * c - d.front * s, y, side * s + d.front * c, 0.016);
                    add(side * c, y, side * s, 0.018);
                }
            }
        }

        // the enamel plate and the stop name are perpendicular
        if (!d || b.fixture === 'stop') {
            let width;

            if (b.fixture === 'cross') {
                width = 0.459;
            } else {
                width = b.fixture === 'stop' ? 0.309 : 0.36;
            }

            for (const i of [-width, width]) {
                for (const y of [h - 0.022, h - 0.906]) {
                    add(i, y, 0, 0.063);
                }
            }
        }

        if (b.fixture === 'stop') {
            for (const s of [-1, 1]) {
                add(s * 0.316, 3.349, 0, 0.039);
            }
        }
    } else {
        const r = clamp(b.w * 0.412, 0.034, 0.126);
        add(0, r, 0, r);
        add(0, h - r, 0, r);
        add(0, h * 0.481, 0, r);
    }

    let minWidth;

    if (post) {
        minWidth = b.board?.half * 2 || 0.887;
    } else {
        minWidth = tree ? h * 0.246 : 0;
    }

    const w = Math.max(0.107, b.w, minWidth);
    let minLength;

    if (post) {
        minLength = 0.17;
    } else {
        minLength = tree ? h * 0.246 : 0;
    }

    const l = Math.max(0.104, b.l, minLength);

    const inertia = makeVector(
        11.43 / (h * h + l * l),
        10.85 / (l * l + w * w),
        11.43 / (h * h + w * w),
    );

    if (light) {
        if (light.heads > 1) {
            inertia.y = 0.66;
        } else {
            inertia.y = light.classic ? 3.53 : 1.324;
        }
    }

    return {points, h, centre, tree, post, inertia, box, light, lenses};
};

const getInitialTilt = (post, tree) => {
    if (post) {
        return 1.11;
    }

    return tree ? 0.734 : 0.318;
};

export const createFallingBody = (b, dx, dz, speed, offAxis) => {
    const kind = shape(b),
        {h, tree, post, centre, box, light} = kind;

    const pos = makeVector(b.x, b.base + centre, b.z);
    const orient = new Quaternion().setFromAxisAngle(up, -b.a);
    const launch = clamp(speed, 0, 58);
    let inertia;

    if (box) {
        inertia = 0.418;
    } else if (tree) {
        inertia = 0.273;
    } else {
        inertia = post ? 0.554 : 0.52;
    }

    const force = light
        ? Math.min(7.42, 1.55 + launch * (light.concrete ? 0.108 : 0.197))
        : Math.min(24, launch * inertia);

    const tilt = light ? force / centre : getInitialTilt(post, tree) + force / (0.76 + 0.517 * h);

    const twist = clamp(offAxis, -1, 1);
    const drift = force * 0.13 * twist;

    let forceScale;

    if (light) {
        forceScale = 0.037;
    } else if (tree) {
        forceScale = 0.105;
    } else {
        forceScale = box ? 0.196 : 0.246;
    }

    const v = makeVector(
        dx * force - dz * drift,
        Math.min(4.17, force * forceScale),
        dz * force + dx * drift,
    );

    const omega = makeVector(
        dz * tilt,
        twist * Math.min(6.7, force * (light ? 0.079 : 0.287)),
        -dx * tilt,
    );

    const inv = orient.clone().invert();

    return {
        ...kind,
        b,
        pos,
        v,
        omega,
        orient,
        inv,
        initial: inv.clone(),
        origin: pos.clone(),
        contact: 0,
        radius: h + b.r + 1,
        barriers: [],
        bx: Infinity,
        bz: Infinity,
        still: 0,
        age: 0,
        floor: false,
    };
};

// inertia is diagonal in body space. Contact impulses below are per unit mass
const effective = (state, direction) => {
    spin.crossVectors(arm, direction).applyQuaternion(state.inv);
    const {x, y, z} = spin;
    spin.multiply(state.inertia);
    const d = 1 + x * spin.x + y * spin.y + z * spin.z;
    spin.applyQuaternion(state.orient);
    return d;
};

const impulse = (state, normal, relative, bounce, mu) => {
    const {v, omega} = state;
    velocity.crossVectors(omega, arm).add(v).sub(relative);
    const inward = -velocity.dot(normal);

    if (inward <= 0) {
        return 0;
    }

    const amount = (inward * (1 + (inward > 1.16 ? bounce : 0))) / effective(state, normal);
    v.addScaledVector(normal, amount);
    omega.addScaledVector(spin, amount);
    slide.crossVectors(omega, arm).add(v).sub(relative);
    slide.addScaledVector(normal, -slide.dot(normal));
    const length = slide.length();

    if (length > 0.0001) {
        slide.multiplyScalar(1 / length);
        const friction = -Math.min(mu * amount, length / effective(state, slide));
        v.addScaledVector(slide, friction);
        omega.addScaledVector(spin, friction);
    }

    return inward;
};

const nearby = (state, world, at) => {
    const {pos, radius, barriers, b} = state;

    if (!at || (pos.x - state.bx) ** 2 + (pos.z - state.bz) ** 2 < 4.2 ** 2) {
        return;
    }

    state.bx = pos.x;
    state.bz = pos.z;
    barriers.length = 0;

    for (const obs of at(pos.x, pos.z)) {
        if (
            obs === b ||
            obs.fixture ||
            obs.moving ||
            obs.height < 0.213 ||
            (obs.parked && world.displaced?.has(obs))
        ) {
            continue;
        }

        if ((obs.x - pos.x) ** 2 + (obs.z - pos.z) ** 2 > (radius + obs.r + 4.42) ** 2) {
            continue;
        }

        barriers.push(obs);
    }
};

const obstacles = (state, world) => {
    const {pos, points, barriers, orient} = state;
    let impact = 0;

    for (const o of barriers) {
        const u = pos.x - o.x,
            v = pos.z - o.z;

        if (u * u + v * v > (state.radius + o.r) ** 2) {
            continue;
        }

        const width = o.w * 0.5;
        const depth = o.l * 0.5;

        for (const r of points) {
            arm.copy(r.p).applyQuaternion(orient);
            point.copy(arm).add(pos);

            const x = point.x - o.x,
                z = point.z - o.z;

            const a = x * o.c + z * o.s,
                k = z * o.c - x * o.s;

            const da = width + r.r - Math.abs(a),
                dk = depth + r.r - Math.abs(k);

            if (da <= 0 || dk <= 0) {
                continue;
            }

            const top = world.land(point.x, point.z) + (o.layer || 0) + o.height;
            const dh = top + r.r - point.y;

            if (dh <= 0) {
                continue;
            }

            let overlap = Math.min(da, dk);

            if (dh < overlap) {
                n.copy(up);
                overlap = dh;
            } else if (da < dk) {
                n.set(o.c, 0, o.s).multiplyScalar(a >= 0 ? 1 : -1);
            } else {
                n.set(-o.s, 0, o.c).multiplyScalar(k >= 0 ? 1 : -1);
            }

            pos.addScaledVector(n, Math.min(overlap, 0.221));
            impact = Math.max(impact, impulse(state, n, zero, 0.212, 0.46));
        }
    }

    return impact;
};

// the bonnet and tailgate can lift a loose item onto or past the car, without pinning it to the bumper
const shell = (state, car, world, dt) => {
    const {pos, points, orient} = state;

    const u = pos.x - car.x,
        v = pos.z - car.z;

    if (u * u + v * v > (state.radius + 3.45) ** 2) {
        return;
    }

    const c = Math.cos(car.yaw),
        s = Math.sin(car.yaw);

    const roof = world.car === 1 ? 1.74 : 1.602;
    const offset = u * c + v * s;

    let side;

    if (Math.abs(offset) > 0.08) {
        side = Math.sign(offset);
    } else {
        side = Math.sin(state.b.x * 0.871 + state.b.z * 6.37) > 0 ? 1 : -1;
    }

    let touched = false;
    other.set(car.vx, 0, car.vz);

    for (const sample of points) {
        arm.copy(sample.p).applyQuaternion(orient);
        point.copy(arm).add(pos);

        const dx = point.x - car.x,
            dz = point.z - car.z;

        const x = dx * c + dz * s,
            z = dz * c - dx * s;

        const width = 0.929 + sample.r - Math.abs(x);
        const end = 2.239 + sample.r - Math.abs(z);

        if (width <= 0 || end <= 0) {
            continue;
        }

        const y = point.y - car.y;

        if (y < 0.166 && sample.r < 0.134 && state.age > 0.142) {
            continue;
        }

        const rise = roof - 0.79;
        const slope = z < 0 ? 0.707 : 1.725;
        const cover = clamp((2.314 - Math.abs(z)) * slope, 0, rise);
        const above = 0.79 + cover + sample.r - y;

        if (above <= 0) {
            continue;
        }

        const ramp = cover < rise ? slope : 0;
        touched = true;
        const dh = above / Math.sqrt(1 + ramp * ramp);
        let push;

        // let the outer end of a long object pass above the opposite edge, so it cannot hook onto both sides
        const over =
            state.contact > 0.157 &&
            width < end &&
            x * side < 0 &&
            Math.abs(offset) < state.b.r + 0.304;

        if (over || dh < Math.min(end, width) || (y > 0.534 && end < 0.256)) {
            const amount = ramp * (z < 0 ? -1 : 1);
            const bank = over ? side * 0.127 : clamp(x * 0.191, -0.15, 0.15);
            n.set(-s * amount + c * bank, 1, c * amount + s * bank).normalize();
            push = dh;
        } else if (width < end) {
            n.set(c, 0, s).multiplyScalar(x < 0 ? -1 : 1);
            push = width;
        } else {
            const k = z < 0 ? -1 : 1;
            const bank = x * 0.377 + side * 0.0966;
            n.set(-s * k + c * bank, 0.318, c * k + s * bank).normalize();
            push = end;
        }

        pos.addScaledVector(n, Math.min(push, 0.217));
        impulse(state, n, other, 0.054, 0.096);
    }

    if (touched) {
        state.contact += dt;
        // a loose object slides off the rounded sides of the bumper or roof
        const relative = (state.v.x - car.vx) * c + (state.v.z - car.vz) * s;
        const rate = clamp((state.contact - 0.043) * 8.56, 0, 2.77);

        const lateral =
            side * clamp(rate - side * relative, 0, dt * (5 + 14 * rate + state.contact * 13));

        state.v.x += c * lateral;
        state.v.z += s * lateral;
    }
};

const terrain = (state, world, friction) => {
    const {pos, orient, points, tree} = state;
    let worst = 0;
    let pressure = 0;

    for (const sample of points) {
        arm.copy(sample.p).applyQuaternion(orient);
        point.copy(arm).add(pos);
        const y = world.height(point.x, point.z, state.b.base) + 0.076;
        const depth = y + sample.r - point.y;

        if (depth < -0.009) {
            continue;
        }

        worst = Math.max(worst, depth);
        const offset = 0.224;

        n.set(
            y - world.height(point.x + offset, point.z, state.b.base) - 0.076,
            offset,
            y - world.height(point.x, point.z + offset, state.b.base) - 0.076,
        ).normalize();

        let impulseFactor;

        if (state.light) {
            impulseFactor = 0.093;
        } else {
            impulseFactor = tree ? 0.168 : 0.293;
        }

        pressure = Math.max(pressure, impulse(state, n, zero, impulseFactor, friction));
    }

    if (worst > 0) {
        pos.y += worst;
    }

    state.floor = pressure > 0 || worst > 0;
    return pressure;
};

const getDragFactor = state => {
    if (state.post) {
        return 0.052;
    }

    return state.box ? 0.039 : 0.023;
};

const getAirResistance = state => {
    if (state.tree) {
        return 0.774;
    }

    return state.post ? 0.321 : 0.246;
};

export const updateFallingBody = (state, world, at, dt, car) => {
    state.age += dt;
    const {pos, v, omega, orient} = state;
    v.y -= 9.81 * dt;
    pos.addScaledVector(v, dt);
    const speed = omega.length();

    if (speed > 0.0001) {
        stepAxis.copy(omega).multiplyScalar(1 / speed);
        rotation.setFromAxisAngle(stepAxis, speed * dt);
        orient.premultiply(rotation).normalize();
        state.inv.copy(orient).invert();
    }

    nearby(state, world, at);

    // once the car stops against a wall let debris slip out below the bumper
    if (
        state.age < 1.244 ||
        (pos.y > car.y + 1.653 && state.age < 2.634) ||
        car.vx * car.vx + car.vz * car.vz > 0.071
    ) {
        shell(state, car, world, dt);
    }

    const knock = obstacles(state, world);
    const hit = terrain(state, world, state.tree ? 0.72 : 0.467);

    if (knock > 0) {
        state.floor = true;
    }

    v.y = Math.min(state.light ? 3.137 : 11.816, v.y);
    // a mast balanced on its foot rolls freely until the bracket reaches the pavement
    const raised = state.light && Math.abs(1 - 2 * (orient.x ** 2 + orient.z ** 2)) > 0.357;
    let floor;

    if (state.floor) {
        floor = raised ? 0.063 : 1 + clamp(state.age - 3, 0, 6);
    } else {
        floor = 0;
    }

    // a flat sign or the back of a bench catches more air than a bare post

    const drag = state.light
        ? 0.153 + 0.025 * v.length()
        : getAirResistance(state) + getDragFactor(state) * v.length();

    v.clampLength(0, state.light ? 13.72 : 31).multiplyScalar(
        Math.exp(-dt * (drag + floor * 1.814)),
    );

    omega
        .clampLength(0, state.light ? 2.287 : 16)
        .multiplyScalar(Math.exp(-dt * ((raised ? 0.128 : 0.471) + floor * 2.15)));

    state.still =
        state.floor && v.lengthSq() < (raised ? 0.0016 : 0.077) && omega.lengthSq() < 0.173
            ? state.still + dt
            : 0;

    return Math.max(hit, knock);
};
