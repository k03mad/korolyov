import * as T from 'three';

import {mix, angle} from '../../core/planar.js';
import {
    MIRROR_DETAIL,
    STREET_OUTLINE,
    STREET_DETAIL,
    STREET_MIRROR,
} from '../../engine/camera/visibility.js';
import {getTyreContact} from '../../engine/effects/driving.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {
    mesh,
    updateInstances,
    box,
    surface,
    mergeMeshes,
    standard,
    basic,
    createCanvasTexture,
} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {updateTrafficRide} from '../../physics/road-shocks.js';
import {addPaintCreases} from '../../vehicles/exterior/paint-creases.js';
import {buildPatrolCar, pulse} from '../emergency/patrol-car.js';
import {createResponders, buildBeacon} from '../emergency/responders.js';
import {buildSafetyLine} from '../emergency/roadside-scene.js';
import {motorcycleSpecs} from '../motorcycles/dynamics.js';
import {createMotorcycleTraffic} from '../motorcycles/simulation.js';
import {createTransitServices} from '../transit/services.js';
import {createFleetBatch} from '../vehicles/batching.js';
import {
    buildDetailedCar,
    buildCarHull,
    buildCarSilhouette,
    lampLevel,
    tailLevel,
} from '../vehicles/car-models.js';
import {alloy, trafficPlates, carLengths} from '../vehicles/passenger-cars.js';
import {buildPriora} from '../vehicles/priora/model.js';

import {createTrafficDrivers} from './drivers.js';
import {PEOPLE_CARRIER, BOX_TRUCK, FUEL_TRUCK} from './fleet.js';
import {createRoadHaulage} from './haulage.js';

const ring = (y, w, a, b) => [
    [-w * 0.87, y, a],
    [w * 0.87, y, a],
    [w, y, a + 0.194],
    [w, y, b - 0.17],
    [w * 0.85, y, b],
    [-w * 0.85, y, b],
    [-w, y, b - 0.173],
    [-w, y, a + 0.192],
    [-w * 0.87, y, a],
];

// distant silhouettes are built to the same wheelbase and belt line as the close models
const distantCar = (type, mats) => {
    const g = new T.Group();

    const e = carLengths[type] * 0.5,
        h = [1.457, 1.497, 1.704][type];

    const front = [-0.42, -0.53, -0.61][type],
        rear = [0.91, 1.29, 1.77][type];

    const tail = [1.85, 1.99, 2.185][type];
    const belt = type === 2 ? 1.014 : 0.937;
    const body = (x, y, z, m) => box(g, m, 0, y, 0, x, 0.582, z);

    body(1.76, 0.51, e * 1.94, mats.trim);

    surface(g, mats.paint, [
        ring(0.35, 0.874, -e + 0.05, e - 0.052),
        ring(0.747, 0.932, -e, e),
        ring(belt, 0.904, -e + 0.265, e - 0.172),
    ]);

    box(g, mats.paint, 0, belt - 0.058, 0.041, 1.73, 0.11, e * 1.736);
    surface(g, mats.glass, [ring(belt, 0.886, -1.24, tail), ring(h - 0.049, 0.717, front, rear)]);
    box(g, mats.paint, 0, h - 0.039, (front + rear) * 0.5, 1.37, 0.074, rear - front);

    for (const s of [-1, 1]) {
        box(g, mats.trim, s * 0.809, 0.287, -1.36, 0.212, 0.559, 0.547);
        box(g, mats.trim, s * 0.809, 0.287, 1.36, 0.212, 0.559, 0.547);
        box(g, mats.rear, s * 0.578, 0.773, e, 0.43, 0.115, 0.07);
        box(g, mats.front, s * 0.578, 0.743, -e, 0.43, 0.103, 0.08);
    }

    mesh(g, new T.PlaneGeometry(3.2, 5.9), mats.shade, 0, 0.043, 0).rotation.x = -Math.PI * 0.5;
    mergeMeshes(g);
    return g;
};

const paintColors = new Map();

const drl = new T.Color(2.739, 3.396, 4.173),
    filament = new T.Color(3.449, 2.52, 1.389);

const brake = new T.Color(6.39, 0.079, 0.03),
    marker = new T.Color(0.985, 0.019, 0.016);

const unlitHead = new T.Color(0.527, 0.566, 0.631),
    unlitTail = new T.Color(0.34, 0.009, 0.011);

const lens = () => {
    const material = basic(0xff_ff_ff);

    material.onBeforeCompile = shader => {
        shader.vertexShader = `attribute float indicator;\n${shader.vertexShader.replace(
            '#include <color_vertex>',
            `
      #include <color_vertex>
      #ifdef USE_INSTANCING_COLOR
        if(abs(position.x)>.302&&(indicator>1.5||indicator*position.x>0.))vColor.xyz=vec3(4.541,.856,.027);
      #endif
    `,
        )}`;
    };

    return material;
};

const getHeadColor = (p, kind) => {
    if (p.moving) {
        return p.id % 5 === 3 || kind === 3 ? filament : drl;
    }

    return unlitHead;
};

const getTailColor = p => {
    if (p.moving) {
        return p.braking ? brake : marker;
    }

    return unlitTail;
};

const vehicles = world => {
    const materials = {
        paint: applyCityLighting(
            world,
            standard(0xff_ff_ff, 0.48, 0.263, {envMapIntensity: 1.215}),
            'civilian',
        ),
        trim: standard(0x17_18_1e, 0.133, 0.51),
        chrome: standard(0xb2_bd_c7, 0.68, 0.263),
        glass: standard(0x13_23_35, 0.351, 0.126, {envMapIntensity: 1.93}),
        windows: standard(0x1b_2c_44, 0.34, 0.153, {
            transparent: true,
            opacity: 0.748,
            envMapIntensity: 2.17,
        }),
        driver: standard(0x26_20_2a, 0.031, 0.73),
        bike: standard(0xff_ff_ff, 0.27, 0.39, {vertexColors: true}),
        cargo: standard(0x20_25_30, 0.393, 0.233),
        stop: lens(),
        running: lens(),
        front: standard(0xd0_dc_ef, 0.46, 0.246),
        rear: standard(0xb7_09_17, 0.35, 0.258, {emissive: 0x24_02_07}),
        shade: basic(0xff_ff_ff, {
            map: getTyreContact(1.35),
            transparent: true,
            opacity: 0.938,
            depthWrite: false,
        }),
        plate: trafficPlates(true),
    };

    materials.windows.forceSinglePass = true;

    const skins = [
        materials.paint,
        materials.trim,
        materials.chrome,
        materials.stop,
        materials.running,
        materials.front,
        materials.rear,
        materials.plate,
    ];

    for (const mat of skins) {
        addPaintCreases(mat, mat === materials.paint);
    }

    const silhouetteMat = standard(0xff_ff_ff, 0.34, 0.349, {
        vertexColors: true,
        envMapIntensity: 1.13,
    });

    // an empty departure street can leave the tinted shadow batch unused until the first junction
    const hullDepth = world.quality ? new T.MeshDepthMaterial() : null;

    silhouetteMat.onBeforeCompile = s => {
        s.vertexShader = s.vertexShader.replace(
            '#include <color_vertex>',
            `
      #include <color_vertex>
      if(color.r<.99)vColor.rgb=color.rgb;
    `,
        );
    };

    const temp = new T.Object3D();

    const batch = (kind, full) => {
        let n = 0;
        const cap = full ? 112 : 224;
        const rim = full ? alloy(kind) : null;

        const model = full
            ? buildDetailedCar(kind, {...materials, glass: materials.windows, rim})
            : distantCar(kind, materials);

        const num = full ? new T.InstancedBufferAttribute(new Float32Array(cap), 1) : null;
        const spin = full ? new T.InstancedBufferAttribute(new Float32Array(cap), 1) : null;
        const indicator = full ? new T.InstancedBufferAttribute(new Float32Array(cap), 1) : null;
        const impact = new T.InstancedBufferAttribute(new Float32Array(2 * cap), 2);
        const batches = [];
        let shell;
        let head;
        let tail;
        let driver;
        let cargo;
        let bicycle;

        for (const {geometry, material} of model.children) {
            if (skins.includes(material)) {
                geometry.setAttribute('impactEnd', impact);
            }

            if (material === materials.running || material === materials.stop) {
                geometry.setAttribute('indicator', indicator);
            }

            if (material === rim) {
                geometry.setAttribute('spin', spin);
            }

            if (material === materials.plate) {
                geometry.setAttribute('plateIndex', num);
            }

            const group = new T.InstancedMesh(geometry, material, cap);

            if (
                material === materials.paint ||
                material === materials.running ||
                material === materials.stop
            ) {
                group.instanceColor = new T.InstancedBufferAttribute(
                    new Float32Array(3 * cap),
                    3,
                ).setUsage(T.DynamicDrawUsage);
            }

            if (material === materials.paint) {
                shell = group;
            }

            if (material === materials.stop) {
                tail = group;
            }

            if (material === materials.running) {
                head = group;
            }

            if (
                [materials.plate, rim, materials.bike, materials.driver, materials.shade].includes(
                    material,
                )
            ) {
                group.layers.set(MIRROR_DETAIL);
            }

            if (
                full &&
                ![
                    materials.shade,
                    materials.cargo,
                    materials.bike,
                    materials.running,
                    materials.stop,
                ].includes(material)
            ) {
                group.layers.set(STREET_DETAIL);
            }

            group.castShadow =
                full && (material === materials.cargo || material === materials.bike);

            group.receiveShadow = true;

            if (material === materials.shade) {
                group.renderOrder = 4;
            }

            world.scene.add(group);

            if (material === materials.driver) {
                driver = createFleetBatch([group], 2);
            } else if (material === materials.bike) {
                bicycle = createFleetBatch([group], 4);
            } else if (material === materials.cargo) {
                cargo = createFleetBatch([group], 4);
            } else {
                batches.push(group);
            }
        }

        const queued = [],
            reflected = [];

        let background, horizon;

        if (full && world.quality) {
            const shape = new T.InstancedMesh(
                buildCarHull(kind, silhouetteMat),
                silhouetteMat,
                cap,
            );

            shape.layers.set(STREET_OUTLINE);
            shape.instanceColor = shell.instanceColor;
            shape.customDepthMaterial = hullDepth;
            shape.castShadow = true;
            shape.receiveShadow = true;
            world.scene.add(shape);
            batches.push(shape);
            // keep the nearest cars first so every mirror can draw a short prefix of the same fleet
            horizon = new T.InstancedMesh(shape.geometry, silhouetteMat, cap);
            horizon.layers.set(STREET_MIRROR);

            horizon.instanceColor = new T.InstancedBufferAttribute(
                new Float32Array(3 * cap),
                3,
            ).setUsage(T.DynamicDrawUsage);

            horizon.receiveShadow = true;
            world.scene.add(horizon);
            background = createFleetBatch([horizon], 4.4);
        }

        const body = createFleetBatch(batches, 4.4);

        if (background) {
            for (const item of batches) {
                if (!item.layers.isEnabled(STREET_DETAIL)) {
                    continue;
                }

                const part = new T.InstancedMesh(item.geometry, item.material, cap);
                part.layers.set(STREET_MIRROR);
                part.instanceColor = item.instanceColor;
                part.instanceMatrix = item.instanceMatrix;
                part.boundingSphere = item.boundingSphere;
                part.receiveShadow = true;
                world.scene.add(part);
                reflected.push(part);
            }
        }

        const append = (p, distant) => {
            if (n === cap) {
                return;
            }

            temp.position.set(p.x, (p.y || 0) + (p.moving ? 0 : (p.bay?.stance ?? 0.062)), p.z);
            temp.rotation.set(p.slope || 0, -p.a, 0, 'YXZ');
            temp.updateMatrix();
            body.add(temp);

            if (p.moving && !p.bay && !p.incident) {
                driver?.add(temp);
            }

            const slot = p.id % 21;

            if (slot === 5) {
                bicycle?.add(temp);
            } else if (slot <= 3) {
                cargo?.add(temp);
            }

            head?.setColorAt(n, getHeadColor(p, kind));

            tail?.setColorAt(n, getTailColor(p));

            if (!paintColors.has(p.col)) {
                paintColors.set(p.col, new T.Color(p.col));
            }

            if (p.incident) {
                impact.setXY(n, (p.role === 1 ? -0.5 : 0.5) * p.l, 0.472 * p.incident.side);
            } else {
                impact.setXY(n, 0, 0);
            }

            const tint = paintColors.get(p.col);
            shell.setColorAt(n, tint);

            if (distant) {
                horizon.setColorAt(background.add(temp), tint);
            }

            if (full) {
                num.setX(n, p.id % 64);
                spin.setX(n, p.spin);
                indicator.setX(n, p.flash || 0);
            }

            n++;
        };

        const add = (p, distance = 0) => {
            if (background && distance > 817 && !p.moving && p.lastX === undefined) {
                queued.push(p);
                return;
            }

            append(p, false);
        };

        const flush = () => {
            if (background) {
                for (const part of reflected) {
                    part.count = n;
                    part.visible = n !== 0;
                }

                for (const parked of queued) {
                    append(parked, true);
                }

                queued.length = 0;
                background.flush();
            }

            body.flush();
            updateInstances(impact, n);
            driver?.flush();
            cargo?.flush();
            bicycle?.flush();

            if (full) {
                updateInstances(spin, n);
                updateInstances(num, n);
                updateInstances(indicator, n);
            }

            n = 0;
        };

        return {add, flush};
    };

    const full = [0, 1, 2, 3, 4, 5].map(i => batch(i, true));
    const far = [0, 1, 2].map(i => batch(i, false));
    const sets = [...full, ...far];
    const extra = createTransitServices(world);

    return {
        add(p, high, d) {
            if (p.kind > 2) {
                extra.add(p, high);
            } else if (high) {
                full[buildCarSilhouette(p)].add(p, d);
            } else {
                far[p.kind].add(p);
            }
        },
        flush() {
            for (const b of sets) {
                b.flush();
            }

            extra.flush();
        },
    };
};

const illuminationFlare = (map, opacity) =>
    basic(0xff_ff_ff, {
        map,
        transparent: true,
        depthWrite: false,
        opacity,
        blending: T.AdditiveBlending,
    });

const illumination = world => {
    const lights = createInstances(world.decor, new T.BoxGeometry(), basic(0xff_ff_ff), 1600);

    const decal = createCanvasTexture(288, 192, (ctx, a, h) => {
        ctx.fillStyle = '#ffbb00';
        ctx.fillRect(0, 0, a, h);
        ctx.fillStyle = '#191920';

        for (let i = 0; i < 5; i++) {
            ctx.fillRect(i * 58, (i % 2) * 41, 58, 41);
        }

        ctx.font = '900 72px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('ТАКСИ', a / 2, 170);
    });

    const badge = createInstances(
        world.decor,
        new T.PlaneGeometry(),
        basic(0xff_ff_ff, {map: decal}),
        128,
    );

    const halo = createInstances(
        world.decor,
        new T.PlaneGeometry(),
        illuminationFlare(world.lamp, 0.382),
        580,
    );

    const sets = [lights, badge, halo];
    const bright = new T.Color(6.6, 0.073, 0.028);
    const blue = new T.Color(2.47, 2.89, 3.55);

    const amber = new T.Color(4.6, 1.06, 0.023),
        blush = new T.Color(1.28, 0.031, 0.011);

    const warm = new T.Color(3.87, 2.63, 1.49);

    const azure = new T.Color(0.079, 0.637, 4.419),
        crimson = new T.Color(3.478, 0.021, 0.013);

    const add = (p, d2, high, time) => {
        const type = p.kind;
        const end = type > 2 ? p.l * 0.5 : carLengths[type] * 0.5;
        const style = type < 3 ? buildCarSilhouette(p) : 0;

        const round = type === 3,
            shuttle = type === 5;

        let frontY;

        if (type < 3) {
            frontY = lampLevel[style];
        } else if (round) {
            frontY = 0.681;
        } else {
            frontY = shuttle ? 0.987 : 0.726;
        }

        let tailY;

        if (type < 3) {
            tailY = tailLevel[style];
        } else {
            tailY = shuttle ? 1.013 : 0.793;
        }

        const place = (group, color, u, y, v, width, h, d, a = 0) =>
            group.put(
                color,
                p.x + p.c * u - p.s * v,
                (p.y || 0) + y - v * (p.slope || 0),
                p.z + p.s * u + p.c * v,
                width,
                h,
                d,
                p.a + a,
                0,
                0,
                0,
                0,
                (p.slope || 0) * (a === Math.PI ? -1 : 1),
            );

        if (p.spec) {
            if (d2 > 348 ** 2) {
                return;
            }

            const {beam: y, head: x, rearX: r, tail: h} = p.spec;
            const k = Math.min(1, Math.sqrt(d2) / 219);

            const mini = type === PEOPLE_CARRIER,
                van = type === BOX_TRUCK;

            let lightsZ;

            if (mini) {
                lightsZ = -2.494;
            } else {
                lightsZ = van ? -2.811 : -end - 0.071;
            }

            let signalZ;

            if (mini) {
                signalZ = 2.465;
            } else {
                signalZ = van ? end + 0.008 : end + 0.018;
            }

            for (const s of [-1, 1]) {
                const signal = p.flash === 2 || s === p.flash;
                const hue = mini ? blue : warm;
                const addBrake = p.braking ? bright : blush;
                let turnOffset;

                if (mini) {
                    turnOffset = 0.864;
                } else {
                    turnOffset = van ? 0.893 : 1.106;
                }

                const turn = s * turnOffset;
                let rearOffset;

                if (mini) {
                    rearOffset = 0.827;
                } else {
                    rearOffset = van ? 0.977 : 1.165;
                }

                const rear = s * rearOffset;

                if (!p.unloading) {
                    place(
                        lights,
                        hue,
                        s * x,
                        y,
                        lightsZ,
                        mini ? 0.183 : 0.211,
                        0.059 + k * 0.11,
                        0.014,
                    );

                    place(halo, hue, s * x, y, lightsZ - 0.055, 0.621 + k, 0.463 + k, 1, Math.PI);
                }

                if (!p.unloading || p.braking) {
                    place(
                        lights,
                        addBrake,
                        s * r,
                        h,
                        signalZ,
                        mini ? 0.123 : 0.161,
                        0.051 + (p.braking ? 0.063 : 0) + k * 0.071,
                        0.014,
                    );

                    place(halo, addBrake, s * r, h, signalZ + 0.028, 0.59 + k, 0.452 + k, 1);
                }

                if (signal) {
                    place(lights, amber, turn, y, lightsZ, 0.077, 0.112, 0.014);

                    place(
                        lights,
                        amber,
                        rear,
                        mini ? 1.082 : h,
                        signalZ,
                        0.07,
                        mini ? 0.051 : 0.105,
                        0.014,
                    );

                    place(halo, amber, turn, y, lightsZ - 0.046, 0.642 + k, 0.476 + k, 1, Math.PI);

                    place(
                        halo,
                        amber,
                        rear,
                        mini ? 1.091 : h,
                        signalZ + 0.039,
                        0.58 + k,
                        0.431 + k,
                        1,
                    );
                }

                if (type === FUEL_TRUCK) {
                    const power = 0.24 + Math.max(0, Math.sin(time * 10.54 + 2.113 * s)) ** 3;
                    const size = power * 1.176 + k * 0.713;
                    place(halo, amber, s * 0.862, 3.151, 0.648 - end, size, 0.79 * size, 1);

                    place(
                        halo,
                        amber,
                        s * 0.872,
                        3.159,
                        0.648 - end,
                        size,
                        0.75 * size,
                        1,
                        -s * Math.PI * 0.5,
                    );
                }
            }

            return;
        }

        if (type === 9 || type === 10) {
            if (d2 > 347 ** 2) {
                return;
            }

            const fire = type === 10,
                k = Math.min(1, Math.sqrt(d2) / 219);

            const height = fire ? 3.126 : 2.757;
            const offset = fire ? -3.124 : -0.342;
            const edge = fire ? 0.877 : 0.738;
            const rear = fire ? 3.57 : 2.368;

            for (const s of [-1, 1]) {
                const power = buildBeacon(time, s);
                const size = 0.167 + power * 1.386 + k * 0.935;
                const rise = fire ? 0.116 : 0.02;
                const width = fire ? 0.879 : 0.759;

                place(
                    halo,
                    azure,
                    s * (edge + 0.077),
                    height,
                    offset,
                    size,
                    size * 0.859,
                    1,
                    -s * Math.PI * 0.5,
                );

                for (const a of [0, Math.PI]) {
                    place(
                        halo,
                        azure,
                        s * edge * 0.659,
                        height,
                        offset + (a ? -0.137 : 0.137),
                        size * 1.345,
                        size * 0.992,
                        1,
                        a,
                    );

                    place(
                        halo,
                        azure,
                        s * edge,
                        height + rise,
                        rear + (a ? -0.137 : 0.137),
                        size,
                        size * 0.91,
                        1,
                        a,
                    );
                }

                place(
                    halo,
                    azure,
                    s * (edge + 0.128),
                    height + rise,
                    rear,
                    size,
                    size * 0.836,
                    1,
                    -s * Math.PI * 0.5,
                );

                place(
                    halo,
                    warm,
                    s * width,
                    fire ? 0.762 : 0.96,
                    fire ? -4.103 : -2.815,
                    0.581 + k,
                    0.433 + k,
                    1,
                    Math.PI,
                );

                place(
                    halo,
                    p.braking ? bright : blush,
                    s * (fire ? 1.114 : 0.963),
                    fire ? 0.82 : 1.031,
                    fire ? 3.927 : 2.986,
                    0.553 + k,
                    0.493 + k,
                    1,
                );
            }

            return;
        }

        if (type === 8 || type === 11 || type === 12) {
            if (d2 > 323 ** 2) {
                return;
            }

            const k = Math.min(1, Math.sqrt(d2) / 219);

            for (const s of [-1, 1]) {
                const power = Math.max(0.025, s * pulse(time)) ** 2;
                const flare = s > 0 || type === 11 ? azure : crimson;
                const h = 0.26 + power * 1.228 + k * 1.328;
                place(halo, flare, s * 0.66, 1.599, -0.03, h, h * 0.91, 1, -s * Math.PI * 0.5);

                for (const dir of [-1, 1]) {
                    const a = dir > 0 ? 0 : Math.PI;

                    place(
                        halo,
                        flare,
                        s * 0.365,
                        1.598,
                        -0.031 + dir * 0.099,
                        h * 1.33,
                        h * 0.877,
                        1,
                        a,
                    );
                }

                place(halo, warm, s * 0.646, 0.732, -2.253, 0.51 + k, 0.379 + k, 1, Math.PI);

                place(
                    halo,
                    p.braking ? bright : blush,
                    s * 0.608,
                    0.877,
                    2.24,
                    0.424 + k,
                    0.39 + k,
                    1,
                );
            }

            return;
        }

        if (type === 7) {
            if (d2 > 326 ** 2) {
                return;
            }

            const glow = Math.min(Math.sqrt(d2) / 203, 1);

            for (const s of [-1, 1]) {
                const addWarm = p.flash === 2 ? amber : blue;
                const shade = p.braking ? bright : blush;
                const headGlow = 0.426;
                const backGlow = p.braking ? 0.689 : 0.311;

                place(
                    halo,
                    addWarm,
                    s * 0.557,
                    0.624,
                    -2.163,
                    headGlow + glow,
                    headGlow * 0.661 + glow,
                    1,
                    Math.PI,
                );

                place(
                    halo,
                    shade,
                    s * 0.637,
                    0.662,
                    2.156,
                    backGlow + glow,
                    backGlow * 0.634 + glow,
                    1,
                );
            }

            return;
        }

        if (type === 6) {
            if (p.down) {
                return;
            }

            const {
                lamp: [y, z],
                tail: [h, v],
            } = motorcycleSpecs[p.bike];

            const tilt = p.lean || 0;
            const swing = -Math.sin(tilt);
            const up = Math.cos(tilt);
            const level = p.braking ? bright : blush;
            const size = Math.min(1, Math.sqrt(d2) / 219);

            const frontGlow = 0.361,
                rearGlow = p.braking ? 0.677 : 0.243;

            place(
                halo,
                blue,
                swing * y,
                y * up,
                z - 0.063,
                frontGlow + size,
                frontGlow * 0.643 + size,
                1,
                Math.PI,
            );

            place(
                halo,
                level,
                swing * h,
                h * up,
                v + 0.091,
                rearGlow + size,
                0.666 * rearGlow + size,
                1,
            );

            return;
        }

        if (p.taxi) {
            place(lights, 0x21_1c_14, 0, 1.508, 0.1, 0.567, 0.134, 0.211);
            place(lights, 0xff_bb_0c, 0, 1.53, 0.1, 0.518, 0.138, 0.216);

            for (const s of [-1, 1]) {
                place(
                    badge,
                    0xff_ed_c1,
                    0,
                    1.54,
                    0.1 + s * 0.113,
                    0.493,
                    0.15,
                    1,
                    s < 0 ? Math.PI : 0,
                );

                if (d2 < 10_404) {
                    const x = s * 0.931;
                    place(lights, 0x20_25_2d, x, 0.712, -0.123, 0.013, 0.082, 2.088);
                    place(lights, 0x15_1d_27, x, 0.629, -0.124, 0.016, 0.028, 2.073);

                    place(
                        badge,
                        0xff_ff_ff,
                        s * 0.944,
                        0.734,
                        -0.28,
                        0.504,
                        0.297,
                        1,
                        -s * Math.PI * 0.5,
                    );
                }
            }
        }

        if (!p.moving) {
            return;
        }

        const tint = p.braking ? bright : blush;
        const front = style === 3 || p.id % 5 === 3 ? warm : blue;
        const distant = Math.min(1, Math.sqrt(d2) / 219);

        if (p.braking && type < 3 && !high) {
            place(
                lights,
                bright,
                0,
                [1.382, 1.435, 1.629][type],
                [1.086, 1.61, 1.96][type],
                0.537,
                0.041,
                0.092,
            );
        }

        for (const s of [-1, 1]) {
            let u;

            if (type === 3) {
                u = 0.91;
            } else if (shuttle) {
                u = 0.771;
            } else {
                u = type === 4 ? 0.792 : 0.666;
            }

            const flash = s === p.flash || p.flash === 2;
            const head = flash ? amber : front;
            const back = flash ? amber : tint;
            let rearX;

            if (shuttle) {
                rearX = 0.899;
            } else if (style === 3) {
                rearX = 0.532;
            } else {
                rearX = style === 5 ? 0.736 : u;
            }

            let width;

            if (style === 5) {
                width = 0.155;
            } else {
                width = style === 3 ? 0.328 : 0.363;
            }

            if (p.reversing) {
                place(
                    lights,
                    blue,
                    s * (rearX - 0.086),
                    tailY - 0.073,
                    end + 0.098,
                    0.143,
                    0.064,
                    0.023,
                );

                place(halo, blue, s * (rearX - 0.086), tailY - 0.073, end + 0.125, 1.352, 0.72, 1);
            }

            if (!high || type > 2) {
                if (shuttle) {
                    if (!high || flash) {
                        place(
                            lights,
                            head,
                            s * u,
                            frontY,
                            -2.998,
                            0.146,
                            0.069 + 0.135 * distant,
                            0.032,
                        );
                    }

                    place(
                        lights,
                        back,
                        s * rearX,
                        flash ? 1.35 : tailY + 0.021,
                        3.041,
                        0.079 + 0.091 * distant,
                        p.braking ? 0.213 : 0.087 + 0.064 * distant,
                        0.029,
                    );
                } else {
                    if (!round || !high || flash) {
                        place(
                            lights,
                            head,
                            s * u,
                            frontY + 0.018,
                            -end - 0.103,
                            width,
                            0.04 + 0.115 * distant,
                            0.025,
                        );
                    }

                    place(
                        lights,
                        back,
                        s * rearX,
                        tailY + 0.021,
                        end + 0.093,
                        width,
                        p.braking ? 0.117 : 0.046 + 0.085 * distant,
                        0.02,
                    );
                }
            }

            place(
                halo,
                head,
                s * u,
                frontY + 0.01,
                shuttle ? -3.011 : -end - 0.119,
                (shuttle ? 0.69 : 1.08) + 1.53 * distant,
                (shuttle ? 0.558 : 0.675) + 1.38 * distant,
                1,
            );

            place(
                halo,
                back,
                s * rearX,
                tailY,
                end + 0.117,
                0.966 + 1.65 * distant,
                0.654 + 1.01 * distant,
                1,
            );
        }
    };

    return {
        add,
        begin() {
            for (const b of sets) {
                b.clear();
            }
        },
        flush() {
            for (const b of sets) {
                b.flush();
            }
        },
    };
};

export const createTraffic = (world, cityData) => {
    const ai = createTrafficDrivers(world, cityData);
    const model = vehicles(world);
    const lamps = illumination(world);
    const motos = createMotorcycleTraffic(world);
    const special = buildPriora(world);
    const police = buildPatrolCar(world);
    const rescue = createResponders(world);
    const props = buildSafetyLine(world, ai.sites);
    const fleet = createRoadHaulage(world);
    const full = [53, 85, 108][world.quality] ** 2;
    const view = {};

    const display = (pose, alpha = 1, time = ai.time) => {
        const add = p => {
            const d = (p.x - pose.x) ** 2 + (p.z - pose.z) ** 2;

            if (world.height && (p.moving || p.y === undefined)) {
                p.y = world.land(p.x, p.z) + (p.layer || 0);
                const s = p.s ?? Math.sin(p.a);
                const c = p.c ?? Math.cos(p.a);

                p.slope = Math.atan(
                    (world.height(p.x + 1.6 * s, p.z - 1.6 * c, p.y) -
                        world.height(p.x - 1.6 * s, p.z + 1.6 * c, p.y)) /
                        3.2,
                );

                if (world.humpsAt?.(p.x, p.z).length) {
                    updateTrafficRide(world, p, s, c);
                }
            }

            if (p.incident) {
                p.incident.shown = true;
            }

            if (p.spec) {
                fleet.add(p, d);
            } else if (p.kind > 8) {
                rescue.add(p, d, time);
            } else if (p.kind === 8) {
                police.add(p, d, time);
            } else if (p.kind === 7) {
                special.add(p, d);
            } else if (p.kind === 6) {
                motos?.add(p, d);
            } else {
                model.add(p, d < full, d);
            }

            lamps.add(p, d, d < full, time);
        };

        lamps.begin();
        motos?.begin();
        special.begin();
        police.begin();
        rescue.begin();
        fleet.begin();
        props.begin();

        for (const p of ai.parked) {
            if (world.displaced.has(p.bay)) {
                continue;
            }

            add(p);
        }

        for (const p of ai.live) {
            if (alpha === 1 || p.lastX === undefined) {
                add(p);
                continue;
            }

            view.bay = p.bay;
            view.incident = p.incident;
            view.spec = p.spec;
            view.unloading = p.unloading;
            view.hose = p.hose;
            view.motion = p.motion;
            view.delivery = p.delivery;
            Object.assign(view, p);
            view.x = mix(p.lastX, p.x, alpha);
            view.z = mix(p.lastZ, p.z, alpha);
            view.a = p.lastAngle + angle(p.a - p.lastAngle) * alpha;
            view.s = Math.sin(view.a);
            view.c = Math.cos(view.a);
            view.spin = p.lastSpin + angle(p.spin - p.lastSpin) * alpha;
            add(view);
        }

        props.display(time, pose);
        lamps.flush();
        motos?.flush();
        fleet.flush();
        model.flush();
    };

    return {
        move: ai.move,
        visit: ai.visit,
        dislodge: ai.dislodge,
        display,
        get near() {
            return ai.near;
        },
    };
};
