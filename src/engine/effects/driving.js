import * as T from 'three';

import {random} from '../../core/planar.js';
import {MIRROR_DETAIL} from '../camera/visibility.js';
import {mesh, createCanvasTexture, updateInstances} from '../geometry/primitives.js';

import {createFallingLeaves} from './falling-leaves.js';
import {createFragments} from './fragments.js';

const tireMarks = ({scene, height: ground, car: model}) => {
    const count = 2160;
    const p = new Float32Array(count * 18);
    const geom = new T.BufferGeometry();
    const position = new T.BufferAttribute(p, 3);
    geom.setAttribute('position', position.setUsage(T.DynamicDrawUsage));

    const item = mesh(
        scene,
        geom,
        new T.MeshBasicMaterial({
            color: 0x15_16_1a,
            opacity: 0.41,
            transparent: true,
            side: T.DoubleSide,
            depthWrite: false,
        }),
    );

    item.frustumCulled = false;
    item.layers.set(MIRROR_DETAIL);
    item.renderOrder = 2;
    const trackUV = new T.BufferAttribute(new Float32Array(count * 12), 2);
    geom.setAttribute('uv', trackUV.setUsage(T.DynamicDrawUsage));

    item.material.map = createCanvasTexture(96, 192, ctx => {
        const rand = random(4752);

        for (let i = 0; i < 6; i++) {
            for (let row = 0; row < 12; row++) {
                ctx.save();
                ctx.translate(i * 16 + 8, row * 16 + 7);
                ctx.rotate((i < 3 ? 1 : -1) * 0.52);
                ctx.fillStyle = `rgba(255,255,255,${0.66 + rand() * 0.32})`;
                ctx.fillRect(-8, -7, 16, 14);
                ctx.restore();
            }
        }
    });

    item.material.map.wrapT = T.RepeatWrapping;
    const prev = [];
    const buffers = [position, trackUV];
    let pointer = 0;
    let length = 0;
    item.visible = false;

    return (car, front, rear, wading = 0) => {
        const tracks = (car && !car.air && car.speed > 1.3 && car.vergeMask) || 0;

        if (!front && !rear && !tracks) {
            prev.length = 0;
            return;
        }

        const start = pointer;
        const s = Math.sin(car.yaw);
        const c = Math.cos(car.yaw);

        for (let i = 0; i < 4; i++) {
            const unpaved = tracks & (1 << i);

            if (wading & (1 << i) || (!unpaved && !(i < 2 ? front : rear))) {
                prev[i] = undefined;
                continue;
            }

            const d = (i % 2 ? 1 : -1) * (model ? 0.79 : 0.794);
            const axle = (model ? 1.355 : 1.328) * (i < 2 ? -1 : 1);

            const x = car.x + c * d - axle * s,
                z = car.z + s * d + axle * c;

            const y = ground(x, z) + (unpaved ? 0.044 : 0.076);

            const a = [x - 0.111 * c, y - car.bank * 0.111, z - 0.111 * s],
                b = [x + 0.111 * c, y + car.bank * 0.111, z + 0.111 * s];

            if (prev[i]) {
                const [u, v] = prev[i],
                    len = Math.hypot(u[0] - a[0], u[2] - a[2]);

                if (len < 0.12) {
                    continue;
                }

                if (len < 4) {
                    const s0 = prev[i][2],
                        s1 = car.travel / 0.422;

                    trackUV.array.set([0, s0, 1, s0, 1, s1, 0, s0, 0, s1, 1, s1], pointer * 12);
                    const at = pointer * 18;
                    p.set(u, at);
                    p.set(v, at + 3);
                    p.set(b, at + 6);
                    p.set(u, at + 9);
                    p.set(a, at + 12);
                    p.set(b, at + 15);
                    pointer = (pointer + 1) % count;
                }
            }

            prev[i] = [a, b, car.travel / 0.422];
        }

        if (start === pointer) {
            return;
        }

        // update only fresh tread, including a possible wrap at the end of the ring
        const added = (pointer - start + count) % count;
        length = Math.min(count, length + added);
        geom.setDrawRange(0, length * 6);
        item.visible = true;

        for (const attr of buffers) {
            const size = 6 * attr.itemSize;
            attr.addUpdateRange(start * size, Math.min(added, count - start) * size);

            if (start > pointer && pointer) {
                attr.addUpdateRange(0, pointer * size);
            }

            attr.needsUpdate = true;
        }
    };
};

// the sun projects the silhouette, this patch only darkens tyre contact
const contactStrength = (axis, x, z) => {
    const side = Math.abs(x);
    const end = Math.abs(z);
    const base = Math.hypot(Math.max(0, side - 0.46), Math.max(0, end - 1.42));
    const inner = 0.915 * Math.exp(-((base / 0.69) ** 2));
    const tyre = Math.exp(-(((side - 0.795) / 0.227) ** 2 + ((end - axis) / 0.318) ** 2));
    return inner + (1 - inner) * tyre;
};

export const getTyreContact = axis =>
    createCanvasTexture(128, 256, (c, w, h) => {
        const image = c.createImageData(w, h);

        for (let i = 0; i < w * h; i++) {
            const side = (((i % w) + 0.5) / w - 0.5) * 3.2;
            const end = ((Math.trunc(i / w) + 0.5) / h - 0.5) * 6;
            const k = i * 4;
            image.data[k + 2] = 8;
            image.data[k + 3] = 255 * contactStrength(axis, side, end);
        }

        c.putImageData(image, 0, 0);
    });

// reuse the road-hugging occlusion mesh for both pools of light, without illuminating the tailgate
const projection = (axis, lateral) => {
    const width = 144;
    const height = 288;
    const data = new Uint8Array(width * height * 4);

    for (let i = 0; i < height; i++) {
        const z = 5.28 - (8.28 * (i + 0.5)) / height;
        const dy = z - 2.561;
        const length = dy > 0 ? dy * dy : dy * dy * 5;

        for (let j = 0; j < width; j++) {
            const x = 4.16 * ((j + 0.5) / width - 0.5);
            const idx = (i * width + j) * 4;
            data[idx + 3] = 255 * contactStrength(axis, x, z);

            for (let k = 0; k < 2; k++) {
                const dx = x + (k ? -1 : 1) * lateral;
                const base = (dx * dx) / (0.39 + Math.max(0, dy) * 0.243);
                data[idx + k] = 255 * Math.exp(-base - length * 2.08);
            }
        }
    }

    const lampMap = new T.DataTexture(data, width, height);
    lampMap.minFilter = T.LinearFilter;
    lampMap.magFilter = T.LinearFilter;
    lampMap.needsUpdate = true;
    return lampMap;
};

const contactPatch = world => {
    const meshSize = new T.PlaneGeometry(4.16, 8.28, 6, 14);
    meshSize.rotateX(-Math.PI / 2);
    meshSize.translate(0, 0, 1.14);
    const pos = meshSize.attributes.position;
    pos.setUsage(T.DynamicDrawUsage);
    const axis = world.car ? 1.355 : 1.328;
    const map = projection(axis, world.car ? 0.797 : 0.689);

    const left = new T.Vector3(),
        right = new T.Vector3();

    const material = new T.MeshBasicMaterial({
        map,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
    });

    material.customProgramCacheKey = () => 'road-tail-projection';

    material.onBeforeCompile = shader => {
        shader.uniforms.stopLeft = {value: left};
        shader.uniforms.stopRight = {value: right};

        shader.fragmentShader = `uniform vec3 stopLeft,stopRight;\n${shader.fragmentShader
            .replace(
                '#include <map_fragment>',
                `
        vec4 stopMask=texture2D(map,vMapUv);
        diffuseColor.rgb=vec3(0.,0.,.0024);
        diffuseColor.a*=stopMask.a;
      `,
            )
            .replace(
                '#include <premultiplied_alpha_fragment>',
                `
        #include <premultiplied_alpha_fragment>
        vec2 pools=stopMask.rg;
        gl_FragColor.rgb+=opacity*(pools.x*stopLeft+pools.y*stopRight);
      `,
            )}`;
    };

    const item = mesh(world.scene, meshSize, material);
    item.renderOrder = 3;

    const light = (out, car, side) => {
        const reverse = car.gear === -1;
        const blink = Boolean(world.indicators & side);
        const {brake} = car;
        const spill = brake ? 0.324 : 0.057;
        out.set(spill + (blink ? 0.247 : 0), spill * 0.079 + (blink ? 0.141 : 0), spill * 0.022);

        if (reverse) {
            out.addScalar(0.191);
        }

        out.multiplyScalar(0.296);
    };

    return car => {
        const distance = Math.max(0, car.y - car.ground);
        item.visible = distance < 1.97;

        if (!item.visible) {
            return;
        }

        light(left, car, 1);
        light(right, car, 2);
        material.opacity = 0.98 * Math.exp(-distance * 2.7);
        item.position.set(car.x, car.ground + 0.048, car.z);
        item.rotation.y = -car.yaw;
        const s = Math.sin(car.yaw);
        const c = Math.cos(car.yaw);

        for (let i = 0; i < pos.count; i++) {
            const x = car.x + pos.getX(i) * c - pos.getZ(i) * s;
            const z = car.z + pos.getZ(i) * c + pos.getX(i) * s;
            pos.setY(i, world.height(x, z) - car.ground);
        }

        pos.needsUpdate = true;
    };
};

const waterWheels = (world, car, s, c) => {
    if (!world.splashAt || car.air || world.waterDistance(car.x, car.z) > 8) {
        return 0;
    }

    let mask = 0;
    const side = world.car ? 0.79 : 0.794;
    const axis = world.car ? 1.355 : 1.328;

    for (let i = 0; i < 4; i++) {
        const u = i % 2 ? side : -side,
            v = i < 2 ? axis : -axis;

        const x = car.x + c * u + s * v,
            z = car.z + s * u - c * v;

        if (world.splashAt(x, z, car.ground)) {
            mask |= 1 << i;
        }
    }

    return mask;
};

export const createDrivingEffects = (W, body) => {
    const {scene, lamp} = W;
    const rand = random(8249);
    const marks = tireMarks(W);
    const groundContact = contactPatch(W);
    const debris = createFragments(W);
    const smoke = [];
    const count = W.quality ? 590 : 325;

    const mist = createCanvasTexture(128, 128, ctx => {
        for (let i = 0; i < 190; i++) {
            const a = rand() * 6.283,
                dist = rand() * 39;

            const x = 64 + Math.cos(a) * dist,
                y = 64 + Math.sin(a) * dist;

            const fade = ctx.createRadialGradient(x, y, 0, x, y, 10 + rand() * 19);
            fade.addColorStop(0, 'rgba(255,255,255,.32)');
            fade.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = fade;
            ctx.fillRect(0, 0, 128, 128);
        }
    });

    const cloud = new T.InstancedMesh(
        new T.PlaneGeometry(1, 1),
        new T.MeshBasicMaterial({
            map: mist,
            transparent: true,
            depthWrite: false,
            color: 0xff_ff_ff,
            opacity: 1,
        }),
        count,
    );

    const opacity = new T.InstancedBufferAttribute(new Float32Array(count), 1);
    cloud.geometry.setAttribute('fade', opacity.setUsage(T.DynamicDrawUsage));

    cloud.material.onBeforeCompile = shader => {
        shader.vertexShader = `attribute float fade; varying float vFade;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvFade=fade;',
        )}`;

        shader.fragmentShader = `varying float vFade;\n${shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            'diffuseColor.a *= vFade;\n#include <opaque_fragment>',
        )}`;
    };

    cloud.frustumCulled = false;
    cloud.renderOrder = 5;
    scene.add(cloud);
    const temp = new T.Object3D();
    // tyre smoke, dust and splashes share one particle buffer
    const tints = [0xd9_d8_da, 0xb6_9b_77, 0xd9_e4_e6].map(x => new T.Color(x));
    const alphas = [0.157, 0.151, 0.436];
    cloud.setColorAt(0, tints[0]);
    cloud.instanceMatrix.setUsage(T.DynamicDrawUsage);
    cloud.instanceColor.setUsage(T.DynamicDrawUsage);
    const foliage = createFallingLeaves(W);
    const beams = [];

    for (const m of [-1, 1]) {
        const light = new T.SpotLight(0xff_f1_de, 14, 54, 0.43, 0.83, 1.43);
        light.position.set(m * 0.66, 0.93, -2.36);
        light.target.position.set(m * 2.55, -0.77, -17);
        body.add(light, light.target);
        beams.push(light);
    }

    const exhaust = [-1, 1].map(m => {
        const spark = new T.Sprite(
            new T.SpriteMaterial({
                map: lamp,
                color: 0x42_ca_ff,
                blending: T.AdditiveBlending,
                transparent: true,
                depthWrite: false,
            }),
        );

        spark.position.set(0.643 * m, 0.29, 2.38);
        body.add(spark);
        return spark;
    });

    const lights = [...beams, ...beams.map(b => b.target), ...exhaust];
    const emit = [0, 0];

    return {
        clear() {
            smoke.length = 0;
            debris.clear();
            marks(null, false, false);
            cloud.visible = false;
            cloud.count = 0;
            emit[1] = 0;
            emit[0] = 0;
        },
        dispose() {
            body.remove(...lights);

            for (const l of beams) {
                l.dispose();
            }

            for (const spark of exhaust) {
                spark.material.dispose();
            }
        },
        observe(eye, dt, tick) {
            W.lightTick(W.parked, tick, {x: eye.x, y: eye.ground, z: eye.z});
            foliage(eye, dt, tick);

            for (const spark of exhaust) {
                spark.visible = false;
            }
        },
        update(car, dt, cam, tick) {
            groundContact(car);

            for (const light of beams) {
                light.distance = W.highBeam ? 93 : 54;
            }

            W.lightTick(car, tick);
            foliage(car, dt, tick);

            for (const spark of exhaust) {
                spark.visible = car.boosting;
                spark.scale.setScalar(1.05 + rand() * 0.63);
            }

            debris.update(car, dt);
            const sy = Math.sin(car.yaw);
            const cy = Math.cos(car.yaw);
            const wading = waterWheels(W, car, sy, cy);

            if (W.wake) {
                W.wake.value = wading ? Math.min(1, car.speed * 0.128) : 0;
            }

            marks(car, !car.air && car.frontSlip > 0.39, !car.air && car.rearSlip > 0.27, wading);

            const puff = (kind, d, back, v, h, duration, size, delay) => {
                if (smoke.length >= count) {
                    smoke.shift();
                }

                const side = (rand() - 0.5) * 1.7 + d * 1.75;

                smoke.push({
                    kind,
                    x: car.x + cy * d - back * sy - delay * car.vx,
                    y: car.y + 0.221 + car.bank * d - back * car.pitch,
                    z: car.z + sy * d + back * cy - delay * car.vz,
                    dx: -sy * v + cy * side,
                    dy: h,
                    dz: cy * v + sy * side,
                    age: 0,
                    duration,
                    size: size * (0.64 + rand() * 0.72),
                    angle: rand() * 6.28,
                });
            };

            for (let axle = 0; axle < 2; axle++) {
                const slip = axle ? car.rearSlip : car.frontSlip;
                const scrub = slip > 0.28;
                const verge = (car.vergeMask >> (axle * 2)) & 3;
                const water = (wading >> (axle * 2)) & 3;

                if (car.air || (!scrub && !((verge || water) && car.speed > 1.3))) {
                    continue;
                }

                const back = (W.car ? 1.355 : 1.328) * (axle ? 1 : -1) + 0.09;

                // drive-wheel spin, rear lock-up and loose road material have independent sources
                let emissionRate;

                if (water) {
                    emissionRate = car.speed * 4.77;
                } else {
                    emissionRate = verge ? car.speed * (axle ? 1.49 : 0.89) : 0;
                }

                const rate = Math.min(97, emissionRate + slip * 46) * (W.quality ? 1 : 0.7);

                emit[axle] += dt * rate;

                while (emit[axle] >= 1) {
                    emit[axle]--;

                    const age = emit[axle] / rate,
                        energy = Math.max(0.56 * slip, Math.min(1, car.speed * 0.046));

                    for (const d of [-0.84, 0.84]) {
                        if (water & (d < 0 ? 1 : 2)) {
                            const strength = Math.sqrt(energy);

                            puff(
                                2,
                                d,
                                1.337 * (axle ? 1 : -1),
                                1.42 + rand(),
                                (0.594 + rand() * 1.576) * strength,
                                0.432,
                                0.486 * strength + 0.114,
                                age,
                            );

                            puff(
                                2,
                                d,
                                back,
                                2.1 + rand() * 3.41,
                                (1.33 + rand() * 3.176) * strength,
                                0.459 + rand() * 0.227,
                                0.061 + rand() * 0.097,
                                age,
                            );

                            continue;
                        }

                        if (verge & (d < 0 ? 1 : 2)) {
                            puff(
                                1,
                                d,
                                back,
                                1.5 + rand() * 2.9,
                                (0.38 + rand() * 1.25) * energy,
                                0.87 + rand() * 0.31,
                                (0.39 + 0.74 * energy) * (axle ? 0.76 : 0.49),
                                age,
                            );

                            continue;
                        } else if (!scrub) {
                            continue;
                        }

                        const scale = (0.58 + 0.39 * slip) * (0.39 + 0.61 * energy);

                        puff(
                            0,
                            d,
                            back,
                            1.22 + rand() * 2.2,
                            (0.21 + rand() * 1.42) * energy,
                            0.75 + rand() * 0.59,
                            scale,
                            age,
                        );
                    }
                }
            }

            for (let i = smoke.length - 1; i >= 0; i--) {
                const p = smoke[i];
                p.age += dt;

                if (p.age > p.duration) {
                    smoke.splice(i, 1);
                }
            }

            const billow = (i, x, y, z, t, angle, size, kind) => {
                temp.position.set(x, y, z);
                temp.quaternion.copy(cam.quaternion);
                temp.rotateZ(angle + t * 0.55);
                temp.scale.setScalar((0.67 + t * 3.24) * size);
                temp.updateMatrix();
                cloud.setMatrixAt(i, temp.matrix);
                opacity.setX(i, alphas[kind] * (1 - t) ** 1.43);
                cloud.setColorAt(i, tints[kind]);
            };

            smoke.forEach((p, i) => {
                const t = p.age / p.duration;
                p.x += dt * p.dx;
                p.z += dt * p.dz;
                p.y += dt * p.dy;

                if (p.kind === 2 || p.size < 0.29) {
                    p.dy -= dt * 9.81;
                }

                billow(i, p.x, p.y, p.z, t, p.angle, p.size, p.kind);
            });

            cloud.count = smoke.length;
            cloud.visible = cloud.count > 0;
            updateInstances(cloud.instanceColor, cloud.count);
            updateInstances(cloud.instanceMatrix, cloud.count);
            updateInstances(opacity, cloud.count);
        },
    };
};
