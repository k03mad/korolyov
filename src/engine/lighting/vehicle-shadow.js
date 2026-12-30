import * as T from 'three';

import {VEHICLE_OUTLINE} from '../camera/visibility.js';

// a 6 cm grid keeps the roofline and wheel openings distinct at driving distance
// the garage has a much smaller frustum and keeps all of the original geometry
const silhouette = parts => {
    const vertices = [];
    const weld = new Map();
    const samples = [];
    const indices = [];
    const point = new T.Vector3();

    for (const item of parts) {
        const {geometry} = item,
            src = geometry.attributes.position;

        const ix = geometry.index?.array;
        item.updateMatrix();
        const ids = new Uint32Array(src.count);

        for (let i = 0; i < src.count; i++) {
            point.fromBufferAttribute(src, i).applyMatrix4(item.matrix);
            const {x, y, z} = point;
            const slot = Math.round(x * 16) + 128 * (Math.round(y * 16) + 128 * Math.round(z * 16));
            let id = weld.get(slot);

            if (id === undefined) {
                id = vertices.length / 3;
                weld.set(slot, id);
                vertices.push(x, y, z);
                samples.push(1);
            } else {
                vertices[id * 3] += x;
                vertices[id * 3 + 1] += y;
                vertices[id * 3 + 2] += z;
                samples[id]++;
            }

            ids[i] = id;
        }

        const length = ix ? ix.length : src.count;

        for (let j = 0; j < length; j += 3) {
            const a = ids[ix ? ix[j] : j],
                b = ids[ix ? ix[j + 1] : j + 1],
                c = ids[ix ? ix[j + 2] : j + 2];

            if (a !== b && b !== c && c !== a) {
                indices.push(a, b, c);
            }
        }
    }

    for (let i = 0; i < vertices.length; i++) {
        vertices[i] /= samples[Math.floor(i / 3)];
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeBoundingSphere();
    return geometry;
};

export const createVehicleShadow = ({root, body, radius}, wheels) => {
    const parts = body.children.filter(n => n.isMesh && n.castShadow);
    const original = [];

    body.traverse(n => {
        if (n.castShadow) {
            original.push(n);
        }
    });

    const finish = new T.MeshBasicMaterial({side: T.DoubleSide});
    const tyre = new T.CylinderGeometry(radius, radius, 0.209, 32).rotateZ(Math.PI * 0.5);
    const group = new T.Group();
    group.visible = false;
    root.add(group);
    const links = [];

    const part = (geometry, source) => {
        const mesh = new T.Mesh(geometry, finish);
        mesh.layers.set(VEHICLE_OUTLINE);
        mesh.castShadow = true;
        group.add(mesh);
        links.push({mesh, source});
    };

    part(silhouette(parts), body);

    for (const {pivot} of wheels) {
        pivot.traverse(n => {
            if (n.castShadow) {
                original.push(n);
            }
        });

        part(tyre, pivot);
    }

    // hiding the exterior from the driver should not remove its shadow on the road
    return enabled => {
        if (group.visible !== enabled) {
            group.visible = enabled;

            for (const item of original) {
                item.castShadow = !enabled;
            }
        }

        if (!enabled) {
            return;
        }

        for (const {mesh, source} of links) {
            mesh.position.copy(source.position);
            mesh.quaternion.copy(source.quaternion);
            mesh.scale.copy(source.scale);
        }
    };
};
