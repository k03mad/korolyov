import * as T from 'three';

import {clamp, random} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../camera/visibility.js';
import {updateInstances} from '../geometry/primitives.js';

// one pool for cut grass, clods, paint chips and short incandescent streaks
export const createFragments = world => {
    const count = world.quality ? 486 : 225;
    const rand = random(7302);
    const bits = Array.from({length: count}, () => ({life: 0}));

    const hues = [
        0x92_ad_41, 0x4a_74_18, 0xbc_b4_4b, 0x76_94_39, 0x43_4d_15, 0x38_26_16, 0x69_42_29,
        0x99_80_5b, 0x14_18_20, 0x35_39_42, 0xd1_d8_da, 0x69_6b_71, 0xab_9b_82, 0x53_47_44,
    ].map(n => new T.Color(n).multiplyScalar(1));

    const geometry = new T.OctahedronGeometry(0.66);
    const {normal} = geometry.attributes;
    const tint = new T.Float32BufferAttribute(new Float32Array(normal.count * 3), 3);

    for (let i = 0; i < normal.count; i++) {
        const q = 0.83 + normal.getX(i) * 0.27 + normal.getY(i) * 0.31;
        tint.setXYZ(i, q, q, q);
    }

    geometry.setAttribute('color', tint);

    const batch = new T.InstancedMesh(
        geometry,
        new T.MeshBasicMaterial({vertexColors: true}),
        count,
    );

    const temp = new T.Object3D();
    const axis = new T.Vector3(0, 0, 1);
    const dir = new T.Vector3();
    const hot = new T.Color();
    batch.setColorAt(0, hues[0]);
    batch.frustumCulled = false;
    batch.layers.set(MIRROR_DETAIL);
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.instanceColor.setUsage(T.DynamicDrawUsage);
    batch.count = 0;
    world.scene.add(batch);
    let live = 0;
    let last = 0;
    let streaks = 0;
    const rates = [0, 0, 0, 0];

    const toss = (x, y, z, vx, vy, vz, size, col, life, floor) => {
        if (live === count) {
            return;
        }

        const bit = bits[live++];
        bit.x = x;
        bit.y = y;
        bit.z = z;
        bit.vx = vx;
        bit.vy = vy;
        bit.vz = vz;
        bit.size = size;
        bit.col = col;
        bit.age = 0;
        bit.life = life;
        bit.floor = floor;
        bit.spin = rand() * 23 - 11.5;
        bit.phase = rand() * 6.28;
    };

    const tread = (player, dt) => {
        const c = Math.cos(player.yaw),
            s = Math.sin(player.yaw);

        const power = clamp(player.speed / 31, 0.1, 1);

        for (let i = 0; i < 4; i++) {
            if (!(player.vergeMask & (1 << i))) {
                continue;
            }

            const u = i % 2 ? 0.799 : -0.799;
            const d = (world.car ? 1.355 : 1.328) * (i < 2 ? -1 : 1) + 0.126;

            const rate =
                (world.quality ? 122 : 63) *
                power *
                (i < 2 ? 0.58 : 1) *
                (1 + 0.74 * Math.abs(player.slip));

            rates[i] += dt * rate;

            while (rates[i] >= 1) {
                const age = --rates[i] / rate;

                const x = player.x + u * c - d * s - age * player.vx,
                    z = player.z + u * s + d * c - age * player.vz;

                const side = rand() * 5.4 - 2.7 + u * 1.72,
                    trail = Math.sign(player.forward) * (1.7 + rand() * 5.72) * power;

                const floor = player.ground + player.bank * u - player.pitch * d;
                const blade = rand() > 0.33;
                const color = blade ? Math.floor(rand() * 5) : 5 + Math.floor(rand() * 3);

                toss(
                    x,
                    floor + 0.121,
                    z,
                    c * side - s * trail,
                    (1.06 + rand() * 4.57) * power,
                    s * side + c * trail,
                    (blade ? 0.088 : 0.051) * (rand() + 0.48),
                    color,
                    0.44 + rand() * 0.49,
                    floor,
                );
            }
        }
    };

    const leaves = (player, energy) => {
        const c = player.hitNx,
            s = player.hitNz;

        const n = (world.quality ? 39 : 19) * energy;

        for (let i = 0; i < n; i++) {
            const side = rand() * 3.274 - 1.637;
            const along = rand() * 1.886 - 0.943;

            const dx = c * along - s * side,
                dz = s * along + c * side;

            const x = player.hitX + dx * 0.516,
                y = player.ground + 1.834 + rand() * 1.823,
                z = player.hitZ + dz * 0.516;

            const col = Math.floor(rand() * 5);
            const trail = energy * rand() * 8.944;

            toss(
                x,
                y,
                z,
                dx * 2.08 - c * trail,
                rand() * 4.18 - energy,
                dz * 2.08 - s * trail,
                0.087 + rand() * 0.106,
                col,
                1.346 + rand() * 1.053,
                player.ground,
            );
        }
    };

    const scatter = (player, n, grinding) => {
        const speed = grinding ? player.scrape : player.hitSpeed;
        const energy = clamp(speed / 24, 0.15, 1);
        const wood = player.hitKind === 'wood' || player.hitKind === 'sapling';

        if (player.hitKind === 'sapling' && !grinding) {
            leaves(player, energy);
        }

        const nx = player.hitNx,
            nz = player.hitNz;

        for (let i = 0; i < n; i++) {
            const spark = !wood && (grinding || (speed > 6 && rand() < 0.476));
            const scatterNormal = (1.61 + rand() * (spark ? 11.2 : 5.11)) * energy;

            const side =
                (rand() - 0.5) * (spark ? 19 : 11) * energy +
                player.hitTangent * (grinding ? 0.35 : 0.17);

            let col;

            if (spark) {
                col = -1;
            } else {
                col = wood ? 12 + (rand() > 0.5 ? 1 : 0) : 8 + Math.floor(rand() * 6);
            }

            const size = spark ? 0.013 + rand() * 0.022 : 0.046 + rand() * 0.095;

            toss(
                player.hitX + nx * 0.064,
                player.ground + 0.28 + rand() * 0.463,
                player.hitZ + nz * 0.064,
                nx * scatterNormal - nz * side,
                (rand() * 7.8 - 0.45) * energy,
                nz * scatterNormal + nx * side,
                size,
                col,
                spark ? 0.12 + rand() * 0.32 : 0.76 + rand() * 0.48,
                player.ground,
            );
        }
    };

    return {
        clear() {
            batch.count = 0;
            streaks = 0;
            last = 0;
            live = 0;
            rates.fill(0);
        },
        update(player, dt) {
            if (!player.air && player.vergeMask && player.speed > 2.6) {
                tread(player, dt);
            }

            if (player.hitId && player.hitId !== last && player.hitAge < 0.117) {
                last = player.hitId;

                if (player.hitSpeed > 2.6) {
                    scatter(player, Math.min(86, Math.round(player.hitSpeed * 2.35)), false);
                }
            }

            if (player.scrape > 3 && player.hitKind !== 'wood' && player.hitKind !== 'sapling') {
                streaks += dt * Math.min(116, player.scrape * 4.3);
                const n = Math.floor(streaks);

                if (n) {
                    scatter(player, n, true);
                }

                streaks -= n;
            }

            if (!live) {
                batch.count = 0;
                return;
            }

            let i = 0;

            while (i < live) {
                const b = bits[i];
                const spark = b.col < 0;
                const blade = !spark && b.col < 5;
                b.age += dt;
                const t = b.age / b.life;

                if (t >= 1) {
                    bits[i] = bits[--live];
                    bits[live] = b;
                    continue;
                }

                let decayRate;

                if (blade) {
                    decayRate = 2.45;
                } else {
                    decayRate = spark ? 1.1 : 0.7;
                }

                const drag = Math.exp(-dt * decayRate);
                b.vx *= drag;
                b.vz *= drag;
                b.vy -= dt * (blade ? 8.3 : 12.22);
                b.x += dt * b.vx;
                b.y += dt * b.vy;
                b.z += dt * b.vz;

                if (b.y < b.floor + 0.064) {
                    b.y = b.floor + 0.064;
                    b.vy = Math.abs(b.vy) * 0.308;
                    b.vx *= 0.64;
                    b.vz *= 0.64;
                    b.spin *= 0.56;
                }

                temp.position.set(b.x, b.y, b.z);
                const size = b.size * Math.min(1, (1 - t) * 3);

                if (spark) {
                    const speed = dir.set(b.vx, b.vy, b.vz).length();
                    temp.quaternion.setFromUnitVectors(axis, dir.normalize());
                    temp.scale.set(size, size, 0.023 * speed * (1 - t));

                    hot.setRGB(6.9, 1.67 * (1 - t) + 0.37, 0.185 * (1 - t)).multiplyScalar(
                        1 - t * t,
                    );

                    batch.setColorAt(i, hot);
                } else {
                    const a = b.phase + b.age * b.spin;
                    temp.rotation.set(a, a * 0.347, b.spin + a * 0.5);

                    temp.scale.set(
                        size * (blade ? 0.32 : 0.71),
                        size * (blade ? 0.18 : 0.47),
                        size,
                    );

                    batch.setColorAt(i, hues[b.col]);
                }

                temp.updateMatrix();
                batch.setMatrixAt(i++, temp.matrix);
            }

            batch.count = live;
            updateInstances(batch.instanceMatrix, live);
            updateInstances(batch.instanceColor, live);
        },
    };
};
