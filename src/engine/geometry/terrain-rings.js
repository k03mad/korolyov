import * as T from 'three';

// split the coarser inner edges at the previous ring's vertices to avoid cracks
export const buildTerrainRings = (rings, height = null) => {
    const stride = 2 * rings.at(-1)[0] + 1;

    const coords = [],
        indices = [],
        used = new Map();

    const vertex = (x, z) => {
        const key = x + z * stride;
        let i = used.get(key);

        if (i === undefined) {
            i = coords.length / 3;
            used.set(key, i);
            coords.push(x, height ? height(x, z) : 0, z);
        }

        return i;
    };

    let inner = 0;

    for (const [outer, step] of rings) {
        for (let z = -outer; z < outer; z += step) {
            for (let x = -outer; x < outer; x += step) {
                if (x >= -inner && x < inner && z >= -inner && z < inner) {
                    continue;
                }

                const a = vertex(x, z),
                    b = vertex(x, z + step),
                    c = vertex(x + step, z + step),
                    d = vertex(x + step, z);

                const vertical = inner && z >= -inner && z < inner;
                const horizontal = inner && x >= -inner && x < inner;

                if (vertical && x === inner) {
                    const m = vertex(x, z + step * 0.5);
                    indices.push(a, m, d, m, b, d);
                } else if (horizontal && z === inner) {
                    const m = vertex(x + step * 0.5, z);
                    indices.push(a, b, m, m, b, d);
                } else {
                    indices.push(a, b, d);
                }

                if (vertical && x + step === -inner) {
                    const m = vertex(x + step, z + step * 0.5);
                    indices.push(b, c, m, b, m, d);
                } else if (horizontal && z + step === -inner) {
                    const m = vertex(x + step * 0.5, z + step);
                    indices.push(b, m, d, m, c, d);
                } else {
                    indices.push(b, c, d);
                }
            }
        }

        inner = outer;
    }

    const geometry = new T.BufferGeometry();
    geometry.setIndex(indices);
    geometry.setAttribute('position', new T.Float32BufferAttribute(coords, 3));

    if (!height) {
        return geometry;
    }

    const normal = new Float32Array(coords.length);

    for (let i = 1; i < normal.length; i += 3) {
        normal[i] = 1;
    }

    geometry.setAttribute('normal', new T.BufferAttribute(normal, 3));

    geometry.setAttribute(
        'uv',
        new T.BufferAttribute(new Float32Array((coords.length / 3) * 2), 2),
    );

    return geometry;
};
