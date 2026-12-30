import * as T from 'three';

import {createStagedTask} from '../../core/staged-task.js';

import {mesh} from './primitives.js';

const grow = a => {
    const next = new a.constructor(a.length * 2);
    next.set(a);
    return next;
};

// reuse scratch space across the sectors, only keeping the exact attribute ranges
const writer = types => {
    let limit = 2048;
    let vertices = 0;
    let n = 0;
    let position = new Float32Array(limit * 3);
    let normal = new Int8Array(limit * 3);
    let uv = new Float32Array(limit * 2);
    const fields = types.map(([, size]) => new Float32Array(limit * size));
    let triangles = new Uint32Array(limit * 3);

    const vertex = (x, y, z, nx, ny, nz, u, v, ...values) => {
        if (vertices >= limit) {
            limit *= 2;
            position = grow(position);
            normal = grow(normal);
            uv = grow(uv);

            for (let i = 0; i < fields.length; i++) {
                fields[i] = grow(fields[i]);
            }
        }

        const a = vertices * 3;
        position[a] = x;
        position[a + 1] = y;
        position[a + 2] = z;
        normal[a] = Math.round(nx * 127);
        normal[a + 1] = Math.round(ny * 127);
        normal[a + 2] = Math.round(nz * 127);
        uv[vertices * 2] = u;
        uv[vertices * 2 + 1] = v;
        let k = 0;

        for (let i = 0; i < fields.length; i++) {
            const target = fields[i];
            const size = types[i][1];

            for (let j = 0; j < size; j++) {
                target[vertices * size + j] = values[k++];
            }
        }

        return vertices++;
    };

    const triangle = (a, b, c) => {
        if (n + 3 > triangles.length) {
            triangles = grow(triangles);
        }

        triangles[n++] = a;
        triangles[n++] = b;
        triangles[n++] = c;
    };

    const quad = (a, b, c, d) => {
        triangle(a, b, c);
        triangle(c, b, d);
    };

    const page = () => {
        if (!vertices) {
            return;
        }

        const geometry = new T.BufferGeometry();

        const attribute = (name, source, size, normalized = false) => {
            geometry.setAttribute(
                name,
                new T.BufferAttribute(source.slice(0, vertices * size), size, normalized),
            );
        };

        attribute('position', position, 3);
        attribute('normal', normal, 3, true);
        attribute('uv', uv, 2);
        types.forEach(([name, size], i) => attribute(name, fields[i], size));

        const indices =
            vertices < 65_536 ? new Uint16Array(triangles.subarray(0, n)) : triangles.slice(0, n);

        geometry.setIndex(new T.BufferAttribute(indices, 1));
        geometry.computeBoundingSphere();
        n = 0;
        vertices = 0;
        return geometry;
    };

    return {batch: {vertex, quad, index: {push: triangle}}, page};
};

// put nearby geometry in one draw per material and sector
export const createSectors = (size, format = {}) => {
    const jobs = new Map();

    const add = (x, z, append) => {
        const i = Math.floor(x / size),
            j = Math.floor(z / size),
            key = i + j * 512;

        let list = jobs.get(key);

        if (!list) {
            jobs.set(key, (list = []));
        }

        list.push(append);
    };

    const collect = function* () {
        const pages = [];
        const {batch, page} = writer(Object.entries(format));

        for (const list of jobs.values()) {
            for (const append of list) {
                append(batch);
            }

            list.length = 0;
            const geometry = page();

            if (geometry) {
                pages.push(geometry);
            }

            yield;
        }

        jobs.clear();
        return pages;
    };

    return {add, finish: createStagedTask(collect)};
};

export const createSectorDisplay = (
    world,
    group,
    pages,
    material,
    range,
    cast = false,
    order = 0,
) => {
    const collection = new T.Group();
    group.add(collection);
    const list = [];

    for (const g of pages) {
        const object = mesh(collection, g, material);
        object.receiveShadow = true;
        object.castShadow = cast;
        object.renderOrder = order;
        const {center, radius} = g.boundingSphere;
        const distance = range * [0.771, 1, 1.228][world.quality] + radius;
        list.push({object, x: center.x, z: center.z, max: distance * distance});
    }

    return (x, z) => {
        for (const entry of list) {
            entry.object.visible = (x - entry.x) ** 2 + (z - entry.z) ** 2 <= entry.max;
        }
    };
};
