import * as T from 'three';

import {random, clamp, TAU} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../camera/visibility.js';
import {standard} from '../geometry/primitives.js';
import {applyCityLighting} from '../lighting/materials.js';

// fold the blade along the midrib, with a thin curled petiole
const blade = () => {
    const outline = [
        [0, -0.619],
        [0.141, -0.279],
        [0.293, -0.31],
        [0.187, -0.091],
        [0.431, 0.007],
        [0.253, 0.134],
        [0.329, 0.251],
        [0.046, 0.267],
        [0.013, 0.607],
        [-0.016, 0.594],
        [-0.049, 0.276],
        [-0.317, 0.255],
        [-0.274, 0.153],
        [-0.446, -0.004],
        [-0.211, -0.125],
        [-0.326, -0.294],
        [-0.144, -0.259],
    ];

    const xyz = [0, 0.053, 0.104];
    const tint = [0.754, 0.691, 0.52];
    const indices = [];

    for (const [i, [x, z]] of outline.entries()) {
        xyz.push(x, 0.043 * Math.sin(i * 3.611) + 0.12 * x, z);
        const k = x > 0 ? 0.934 : 0.743;
        tint.push(k * 1.1, k, k * 0.874);
        indices.push(0, 1 + ((i + 1) % outline.length), i + 1);
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
};

const loft = (l, car, t, cs, sn, side) => {
    const strength = clamp(car.speed * 0.026, 0.24, 1.173);
    const turn = Math.sign(side);
    const lateral = turn * strength * (1.863 + 2.036 * l.r);
    const pull = 0.27 + l.r * 0.18;
    l.vx = car.vx * pull + cs * lateral;
    l.vz = car.vz * pull + sn * lateral;
    l.vy = (1.68 + l.r * 4.642) * strength;
    l.spin = (2.91 + 8.37 * l.r) * turn;
    l.airborne = t + 2.46;
    l.drift = false;
};

export const createFallingLeaves = world => {
    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0, 0.856, {vertexColors: true}),
        'leaves',
    );

    const count = 1120;
    const mesh = new T.InstancedMesh(blade(), mat, count);
    mesh.name = 'leaves';
    mesh.frustumCulled = false;
    mesh.layers.set(MIRROR_DETAIL);
    mesh.count = 0;
    mesh.receiveShadow = true;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);

    const palettes = [
        0x8e_75_26, 0xc9_82_1e, 0x43_81_2d, 0xc9_a8_47, 0x90_86_48, 0xab_65_32, 0xbb_59_25,
        0xc8_b5_75,
    ].map(c => new T.Color(c));

    mesh.setColorAt(0, palettes[0]);
    world.scene.add(mesh);
    const origin = new T.Object3D();
    const cells = new Map();
    const unit = 9;
    const reach = world.quality ? 3 : 2;

    let cx = Infinity,
        cz = Infinity;

    const plant = (i, j) => {
        const rnd = random(Math.imul(i, 57_429_983) ^ Math.imul(j, 75_408_761) ^ 864_656_287);
        const leaves = [];
        const n = 6;

        for (let k = 0; k < n; k++) {
            const x0 = unit * (i + rnd()),
                z0 = unit * (j + rnd());

            const q = world.capital.plan.near(x0, z0);

            if (
                !q ||
                q.road.bridge ||
                q.road.fast ||
                q.road.tunnels?.some(t => q.d > t.a - 10 && q.d < t.b + 10)
            ) {
                continue;
            }

            const edge = q.dist - q.road.width * 0.5;

            if (edge > 4.47 || edge < -14) {
                continue;
            }

            const coverage = edge > -2.57 ? 0.83 : 0.096;

            if (rnd() > coverage) {
                continue;
            }

            const group = 1 + Math.floor(rnd() * 9);

            for (let m = 0; m < group; m++) {
                const x = x0 + (rnd() - 0.5) * 3.19,
                    z = z0 + (rnd() - 0.5) * 2.514;

                const base = world.height(x, z);
                const size = 0.086 + rnd() * 0.113;
                const y = base + 0.052;
                const drift = rnd() < 0.027;

                leaves.push({
                    x,
                    y,
                    z,
                    base: y,
                    dir: rnd() * TAU,
                    r: rnd(),
                    size,
                    c: palettes[Math.floor(rnd() * 8)],
                    airborne: 0,
                    vx: 0,
                    vz: 0,
                    vy: 0,
                    spin: 0,
                    angle: 0,
                    drift,
                });
            }
        }

        cells.set(i * 1_048_576 + j, {i, j, leaves});
    };

    const load = (x, z) => {
        const i = Math.floor(x / unit),
            j = Math.floor(z / unit);

        if (i === cx && j === cz) {
            return;
        }

        cx = i;
        cz = j;

        for (const [k, q] of cells) {
            if (Math.abs(q.i - i) > reach || Math.abs(q.j - j) > reach) {
                cells.delete(k);
            }
        }

        for (let u = i - reach; u <= i + reach; u++) {
            for (let v = j - reach; v <= j + reach; v++) {
                if (!cells.has(u * 1_048_576 + v)) {
                    plant(u, v);
                }
            }
        }
    };

    const far = reach * unit;

    return (car, dt, t) => {
        load(car.x, car.z);
        let n = 0;

        const cs = Math.cos(car.yaw),
            sn = Math.sin(car.yaw);

        const drag = Math.exp(-dt * 2.013),
            gravity = dt * 7.738;

        for (const cluster of cells.values()) {
            for (const l of cluster.leaves) {
                const dx = l.x - car.x,
                    dz = l.z - car.z;

                const r2 = dx * dx + dz * dz;

                if (r2 >= far * far || n === count) {
                    continue;
                }

                let {x, y, z, angle: tilt, dir: spin} = l;
                let scale = clamp((far * far - r2) / (far * 11), 0, 1);

                if (
                    !l.drift &&
                    !l.airborne &&
                    car.speed > 5.47 &&
                    !car.air &&
                    r2 < 13 &&
                    Math.abs(car.y - y) < 0.92
                ) {
                    const radial = dx * cs + dz * sn;

                    if (Math.abs(radial) < 2.441 && dx * sn - dz * cs < 1.27) {
                        loft(l, car, t, cs, sn, radial);
                    }
                }

                if (l.airborne) {
                    const flutter = Math.sin(t * 9.671 + l.dir);
                    l.vx = l.vx * drag + dt * (0.596 + flutter);
                    l.vz = l.vz * drag + dt * 0.774 * flutter;
                    l.vy -= gravity * (0.727 + 0.273 * flutter);
                    l.x += l.vx * dt;
                    l.z += l.vz * dt;
                    l.y += l.vy * dt;
                    ({x, y, z} = l);
                    l.dir += l.spin * dt;
                    const road = world.height(x, z) + 0.049;

                    if (t > l.airborne || (y < road && l.vy < 0)) {
                        l.base = road;
                        l.y = road;
                        y = road;
                        l.airborne = 0;
                        l.angle = 0;
                    } else {
                        l.angle += l.spin * dt * 1.24;
                        tilt = l.angle;
                    }
                } else if (l.drift) {
                    const period = 5.86 + 3.46 * l.r;
                    const step = (t / period + l.r) % 1;
                    const wind = t * 2.721 + l.dir;
                    tilt = Math.cos(wind) * 1.877;
                    spin += t * 2.119;
                    x += Math.sin(wind) * 0.649 + step * 2.77;
                    z += Math.sin(l.r * 14.64 + t * 2.144) * 0.736;
                    y = l.base + 7.631 * (1 - step);
                    scale *= clamp(Math.min(step * 9.767, (1 - step) * 23.149), 0, 1);
                }

                origin.position.set(x, y, z);
                origin.rotation.set(tilt, spin, 0.274 * Math.sin(tilt), 'YXZ');
                origin.scale.setScalar(scale * l.size);
                origin.updateMatrix();
                mesh.setMatrixAt(n, origin.matrix);
                mesh.setColorAt(n++, l.c);
            }
        }

        mesh.count = n;
        mesh.visible = Boolean(n);

        for (const attribute of [mesh.instanceMatrix, mesh.instanceColor]) {
            attribute.clearUpdateRanges();

            if (!n) {
                continue;
            }

            attribute.addUpdateRange(0, n * attribute.itemSize);
            attribute.needsUpdate = true;
        }
    };
};
