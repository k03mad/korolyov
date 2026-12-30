import * as T from 'three';

import {getTyreContact} from '../../engine/effects/driving.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {basic, mesh, standard} from '../../engine/geometry/primitives.js';
import {applyVehicleFinish} from '../../engine/materials/vehicle-paint.js';

import {buildAmbulance} from './ambulance.js';
import {buildFireEngine} from './fire-engine.js';
import {createEmergencyMarkings} from './markings.js';
import {buildPatrolCar} from './patrol-car.js';

const {PI} = Math;
const iron = 0x5f_63_66;
const ink = 0x14_19_1c;
const silver = 0x96_9d_a4;

const sirenHeight = [2.757, 3.126],
    sirenZ = [-0.342, -3.124];

export const buildBeacon = (t, s) => {
    const u = (t * 1.416 + (s > 0 ? 0 : 0.5)) % 1;
    const p = Math.min(Math.abs(u - 0.094), Math.abs(u - 0.308));
    return 0.027 + 0.973 * Math.max(0, 1 - p * 9.39) ** 0.57;
};

const bar = (builder, materials, fire, color = 0xff_ff_ff) => {
    const {box, orb} = builder,
        index = Number(fire);

    const y = sirenHeight[index],
        z = sirenZ[index];

    const x = fire ? 0.877 : 0.738;
    const rear = fire ? 3.57 : 2.368;

    for (const s of [-1, 1]) {
        const bulb = s > 0 ? materials.blue : materials.flash;
        box(materials.trim, ink, x * s * 0.844, y - 0.089, z, 0.14, 0.157, 0.171);
        box(bulb, color, x * s * 0.547, y, z, x * 0.882, 0.112, 0.233);
        orb(bulb, color, x * s, y, z, 0.067, 0.057, 0.118, 9);

        for (let i = 0; i < 7; i++) {
            box(materials.trim, 0x24_35_5c, x * s * (0.21 + 0.116 * i), y, z, 0.008, 0.109, 0.239);
        }

        box(materials.chrome, silver, x * s * 0.571, y - 0.055, z, x, 0.017, 0.24);
        box(materials.trim, ink, x * s * 0.571, y + 0.055, z, x, 0.011, 0.233);
        const rise = fire ? 0.082 : 0;
        builder.drum(materials.trim, ink, x * s, y - 0.078 + rise, rear, 0.096, 0.073, 0.118, 10);
        builder.drum(bulb, color, x * s, y + 0.016 + rise, rear, 0.098, 0.134, 0.078, 12);
    }

    box(materials.chrome, iron, 0, y, z, 0.179, 0.104, 0.229);
};

const wheel = (materials, fire, r) => {
    const hub = new T.Group();
    const builder = createGeometryBuilder(hub);
    const tire = fire ? 0.311 : 0.213;

    const cylinder = (col, radius, len, x) => {
        builder.geometry(
            materials.trim,
            col,
            new T.CylinderGeometry(radius, radius, len, 26),
            x,
            0,
            0,
            1,
            1,
            1,
            0,
            0,
            PI * 0.5,
        );
    };

    cylinder(0x12_14_17, r, tire, 0);
    cylinder(0x1e_20_22, r * 0.952, tire + 0.02, 0);
    cylinder(0x0d_10_13, r * 0.768, tire + 0.027, 0);
    const x = tire * 0.5 + 0.026;

    for (let i = 0; i < 2; i++) {
        builder.geometry(
            materials.trim,
            i ? 0x17_17_19 : 0x28_27_29,
            new T.TorusGeometry(r * (i ? 0.818 : 0.881), 0.007, 5, 24),
            x - 0.014,
            0,
            0,
            1,
            1,
            1,
            PI * 0.5,
        );
    }

    cylinder(fire ? 0x3f_42_46 : 0x97_9b_9d, r * 0.634, 0.038, x - 0.009);
    cylinder(fire ? 0x26_25_27 : 0x56_59_5b, r * 0.547, 0.039, x);
    cylinder(fire ? iron : 0x8b_8b_89, r * 0.384, 0.064, x + 0.008);
    const n = fire ? 10 : 6;

    for (let i = 0; i < n; i++) {
        const u = (i * PI * 2) / n;

        const a = Math.sin(u),
            b = Math.cos(u);

        builder.orb(
            materials.trim,
            ink,
            x + 0.023,
            a * r * 0.464,
            b * r * 0.464,
            0.012,
            r * 0.084,
            r * 0.084,
            7,
        );

        builder.orb(
            materials.chrome,
            silver,
            x + 0.049,
            a * r * 0.287,
            b * r * 0.287,
            0.012,
            0.017,
            0.017,
            6,
        );
    }

    cylinder(fire ? 0x30_30_34 : 0x57_59_5c, r * 0.23, 0.076, x + 0.031);
    cylinder(fire ? 0x20_1f_20 : 0x85_84_83, r * 0.189, 0.029, x + 0.067);
    builder.finish();
    return hub;
};

const finish = (metal, rough, opt) =>
    standard(0xff_ff_ff, metal, rough, {vertexColors: true, side: T.DoubleSide, ...opt});

const truck = (world, signs, fire) => {
    const root = new T.Group();
    world.decor.add(root);

    const materials = {
        body: applyVehicleFinish(world, finish(0.204, 0.304)),
        trim: finish(0.096, 0.601),
        chrome: finish(0.49, 0.328),
        window: applyVehicleFinish(world, finish(0.216, 0.178), true),
        glass: applyVehicleFinish(
            world,
            finish(0.239, 0.124, {transparent: true, opacity: 0.459, depthWrite: false}),
            true,
        ),
        glow: basic(0xff_ff_ff, {vertexColors: true}),
        rear: standard(0xff_ff_ff, 0.136, 0.254, {vertexColors: true}),
        blue: basic(0xff_ff_ff),
        flash: basic(0xff_ff_ff),
    };

    materials.glass.forceSinglePass = true;
    materials.glow.color.setRGB(2.773, 2.388, 1.996);

    for (const mat of [materials.trim, materials.chrome, materials.window, materials.rear]) {
        mat.userData.shadow = false;
    }

    const p = createGeometryBuilder(root);

    if (fire) {
        buildFireEngine(p, materials, signs.label);
    } else {
        buildAmbulance(p, materials, signs.label);
    }

    bar(p, materials, fire);
    p.finish();

    const shade = basic(0xff_ff_ff, {
        map: getTyreContact(fire ? 1.56 : 1.291),
        transparent: true,
        depthWrite: false,
        opacity: 0.976,
    });

    const floor = mesh(
        root,
        new T.PlaneGeometry(fire ? 4.278 : 3.37, fire ? 10.37 : 7.617).rotateX(-PI * 0.5),
        shade,
        0,
        0.044,
        0,
    );

    floor.renderOrder = 3;
    const r = fire ? 0.526 : 0.351;
    const axle = fire ? [-2.561, 1.639] : [-2.139, 1.417];

    const hub = wheel(materials, fire, r),
        tires = [];

    for (const s of [-1, 1]) {
        for (const z of axle) {
            const base = fire ? 1.021 : 0.877;
            const tire = hub.clone();
            tire.position.set(s * base, r, z);
            tire.rotation.order = 'YXZ';
            tires.push({tire, s, turn: z < 0});
            root.add(tire);

            if (z > 0) {
                const inner = mesh(
                    root,
                    new T.CylinderGeometry(r, r, fire ? 0.277 : 0.212, 16),
                    standard(0x17_17_19, 0.078, 0.782),
                    s * (fire ? 0.696 : 0.653),
                    r,
                    z,
                );

                inner.rotation.z = PI * 0.5;
            }
        }
    }

    const add = (car, t) => {
        root.visible = true;
        root.position.set(car.x, car.y ?? 0, car.z);
        root.rotation.set(car.slope || 0, -car.a, car.lean || 0, 'YXZ');

        for (const {tire, s, turn} of tires) {
            tire.rotation.x = -s * (car.spin || 0);
            tire.rotation.y = (s < 0 ? PI : 0) - (turn ? car.steer || 0 : 0);
        }

        for (const s of [1, -1]) {
            const u = buildBeacon(t, s);
            const lamp = s > 0 ? materials.blue : materials.flash;
            lamp.color.setRGB(0.017 + u * 0.247, 0.061 + u * 1.858, 0.422 + u * 13.873);
        }

        materials.rear.emissive.setRGB(car.braking ? 3.872 : 0.114, 0.018, 0.006);
    };

    return {
        add,
        hide() {
            root.visible = false;
        },
    };
};

// the same bodywork and lettering on vans standing by the admissions ramp
export const parkedResponse = (builder, fire = false) => {
    builder.w.responseSheet ??= createEmergencyMarkings();
    const marks = builder.w.responseSheet;
    const {metal, matte} = builder;

    const m = {
        body: metal,
        trim: matte,
        chrome: metal,
        window: builder.glass,
        glass: builder.glass,
        rear: metal,
        glow: metal,
        blue: metal,
        flash: metal,
    };

    if (fire) {
        buildFireEngine(builder, m, marks.label);
    } else {
        buildAmbulance(builder, m, marks.label);
    }

    bar(builder, m, fire, 0x1d_44_9e);
    const w = fire ? 1.021 : 0.877;
    const r = fire ? 0.526 : 0.351;

    for (const s of [-1, 1]) {
        for (const z of fire ? [-2.561, 1.639] : [-2.139, 1.417]) {
            const depth = fire ? 0.315 : 0.22;

            builder.pose(
                s * w,
                r,
                z,
                0,
                () => {
                    builder.drum(matte, 0x22_23_26, 0, 0, 0, r, depth, r, 18);

                    builder.drum(
                        matte,
                        0x16_17_1a,
                        0,
                        depth * 0.495,
                        0,
                        r * 0.822,
                        0.045,
                        r * 0.843,
                        16,
                    );

                    builder.drum(
                        metal,
                        fire ? iron : 0x9e_a0_a0,
                        0,
                        depth * 0.527,
                        0,
                        r * 0.657,
                        0.063,
                        r * 0.603,
                        15,
                    );

                    builder.drum(
                        matte,
                        0x33_33_33,
                        0,
                        depth * 0.591,
                        0,
                        r * 0.561,
                        0.044,
                        r * 0.527,
                        15,
                    );

                    builder.drum(
                        metal,
                        fire ? iron : 0x97_97_97,
                        0,
                        depth * 0.654,
                        0,
                        r * 0.433,
                        0.079,
                        r * 0.35,
                        14,
                    );
                },
                1,
                0,
                -s * PI * 0.5,
            );
        }
    }

    builder.panel(
        builder.shadow,
        0x07_0b_10,
        0,
        0.033,
        0,
        fire ? 4.369 : 3.568,
        fire ? 11.2 : 8.884,
        0,
        -PI * 0.5,
    );
};

export const createResponders = world => {
    world.responseSheet ??= createEmergencyMarkings();
    const signs = world.responseSheet;
    const patrolCar = buildPatrolCar(world, true);
    const medical = truck(world, signs, false);
    const fire = truck(world, signs, true);

    return {
        begin() {
            medical.hide();
            fire.hide();
            patrolCar.begin();
        },
        add(p, d, t) {
            if (d > 347 ** 2) {
                return;
            }

            if (p.kind > 10) {
                patrolCar.add(p, d, t);
            } else if (p.kind === 10) {
                fire.add(p, t);
            } else {
                medical.add(p, t);
            }
        },
    };
};
