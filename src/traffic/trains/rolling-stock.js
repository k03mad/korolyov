import * as T from 'three';

import {createGeometryBuilder, getBuildingMaterials} from '../../engine/geometry/assembly.js';
import {updateInstances} from '../../engine/geometry/primitives.js';

import {buildTrainBody, doorStations, buildDoorLeaf} from './body.js';
import {createTrainMaterials} from './materials.js';
import {buildTrainRunningGear, buildPantograph} from './running-gear.js';
import {trainTypes} from './specifications.js';

const rearRed = new T.Color(0xff_21_30).multiplyScalar(3.43);
const headLight = new T.Color(0xff_f6_df).multiplyScalar(3.61);
const unlit = new T.Color(0x48_51_5a);
const lens = new T.Color(0x6d_1a_26);
const cool = new T.Color(0xe4_f6_ff).multiplyScalar(2.87);

// reuse one body for both driving ends, and one pair of bogies for every car on the network
export const buildCommuterTrains = (world, trains) => {
    const group = new T.Group();
    world.decor.add(group);

    const kit = {
        ...getBuildingMaterials(world),
        ...createTrainMaterials(
            world,
            trains.trains.flatMap(t => (t.turnBack ? [t, t.turnBack] : [t])),
        ),
    };

    const batches = [];
    const total = trains.trains.length;
    const capacity = total * 11;

    const build = (make, count = capacity, model = null) => {
        const g = new T.Group(),
            items = [];

        const p = {...createGeometryBuilder(g), ...kit, model};
        make(p);
        p.finish();

        g.traverse(o => {
            if (!o.geometry) {
                return;
            }

            const m = new T.InstancedMesh(o.geometry, o.material, count);
            const {range} = o.parent.userData;
            m.castShadow = o.castShadow && o.material !== kit.symbols && (!range || range > 108);
            m.receiveShadow = true;
            m.instanceMatrix.setUsage(T.DynamicDrawUsage);
            m.count = 0;

            if (o.material === kit.screen) {
                const attr = new T.InstancedBufferAttribute(new Float32Array(count), 1);
                m.geometry.setAttribute('railSign', attr.setUsage(T.DynamicDrawUsage));
            }

            if (o.material === kit.beam || o.material === kit.marker) {
                m.setColorAt(0, headLight);
                m.instanceColor.setUsage(T.DynamicDrawUsage);
            }

            m.userData.range = range ? range * [0.648, 0.872, 1][world.quality] : Infinity;
            batches.push(m);
            items.push(m);
            group.add(m);
        });

        return items;
    };

    const wheels = [false, true].map(motor => build(p => buildTrainRunningGear(p, motor)));
    const poles = [false, true].map(double => build(p => buildPantograph(p, double)));
    const cars = {};

    for (const model of trainTypes) {
        const old = model.type === 'late';

        const sets = trains.trains.filter(
            t => t.model === model || (model.type === 'ed' && t.model.type === 'late'),
        ).length;

        if (!sets) {
            continue;
        }

        const cab = build(p => buildTrainBody(p, true), sets * 2, model);
        const coach = old ? cars.ed.coach : build(p => buildTrainBody(p, false), sets * 9, model);
        const doors = [false, true].map(end => doorStations(model, end));
        const panel = old ? cars.ed.panel : build(buildDoorLeaf, sets * 124, model);
        cars[model.type] = {cab, coach, doors, panel};
    }

    const basis = new T.Matrix4(),
        local = new T.Matrix4(),
        slide = new T.Matrix4();

    const rotation = new T.Euler(0, 0, 0, 'YXZ');
    const mins = new T.Vector3();
    const maxs = new T.Vector3();

    const place = (items, matrix, range, train, rear = false) => {
        for (const m of items) {
            if (range > m.userData.range) {
                continue;
            }

            const i = m.count++;
            m.setMatrixAt(i, matrix);

            if (m.instanceColor) {
                const beam = m.material === kit.beam;

                let lightColor;

                if (beam) {
                    lightColor = rear ? unlit : headLight;
                } else if (rear) {
                    lightColor = rearRed;
                } else {
                    lightColor = train.model.type === 'ed' ? lens : cool;
                }

                m.setColorAt(i, lightColor);
            }

            if (m.material === kit.screen) {
                m.geometry.attributes.railSign.setX(
                    i,
                    train.leaving ? train.turnBack.signRow : train.signRow,
                );
            }
        }
    };

    const flush = m => {
        m.visible = Boolean(m.count);

        if (!m.visible) {
            return;
        }

        updateInstances(m.instanceMatrix, m.count);

        if (m.instanceColor) {
            updateInstances(m.instanceColor, m.count);
        }

        if (m.material === kit.screen) {
            updateInstances(m.geometry.attributes.railSign, m.count);
        }

        // the stock moves between frames, including in the mirrors and the paint probe
        if (!m.boundingSphere) {
            m.boundingSphere = new T.Sphere();
        }

        const buffer = m.instanceMatrix.array;
        mins.set(Infinity, Infinity, Infinity);
        maxs.set(-Infinity, -Infinity, -Infinity);

        for (let i = 12; i < m.count * 16; i += 16) {
            mins.x = Math.min(mins.x, buffer[i]);
            maxs.x = Math.max(maxs.x, buffer[i]);
            mins.y = Math.min(mins.y, buffer[i + 1]);
            maxs.y = Math.max(maxs.y, buffer[i + 1]);
            mins.z = Math.min(mins.z, buffer[i + 2]);
            maxs.z = Math.max(maxs.z, buffer[i + 2]);
        }

        const sphere = m.boundingSphere;
        sphere.center.addVectors(mins, maxs).multiplyScalar(0.5);
        sphere.radius = mins.distanceTo(sphere.center) + 13.61;
    };

    return (t, car) => {
        for (const m of batches) {
            m.count = 0;
        }

        trains.draw(t, car, (train, i, pos) => {
            const {model, coaches} = train,
                {cab, rear, motor, collector} = coaches[i];

            const body = cars[model.type];

            const flip = rear ? -1 : 1,
                range = Math.hypot(pos.x - car.x, pos.z - car.z);

            rotation.set(flip * pos.pitch, -pos.a + (rear ? Math.PI : 0), 0);
            basis.makeRotationFromEuler(rotation).setPosition(pos.x, pos.y, pos.z);
            place(cab ? body.cab : body.coach, basis, range, train, train.leaving ? !rear : rear);
            place(wheels[Number(motor)], basis, range, train);

            if (collector) {
                place(
                    poles[Number(model.type === 'ed' || model.type === 'late')],
                    basis,
                    range,
                    train,
                );
            }

            for (const s of [-1, 1]) {
                const open = Math.max(0, train.doors * s * flip);
                const x = s * (model.width * 0.5 + 0.095 + open * 0.023);
                local.makeRotationY(s * Math.PI * 0.5);

                for (const z of body.doors[Number(cab)]) {
                    for (const u of [-1, 1]) {
                        local.setPosition(x, 0, z + u * model.door * (0.25 + 0.51 * open));
                        slide.multiplyMatrices(basis, local);
                        place(body.panel, slide, range, train);
                    }
                }
            }
        });

        for (const m of batches) {
            flush(m);
        }
    };
};
