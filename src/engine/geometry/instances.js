import * as T from 'three';

// all blocks in the current neighbourhood share the same GPU buffers
const colours = new Map();

const linear = hex => {
    if (typeof hex !== 'number') {
        return hex;
    }

    if (!colours.has(hex)) {
        colours.set(hex, new T.Color(hex));
    }

    return colours.get(hex);
};

export const createInstances = (parent, geometry, mat, capacity, shadow = false, data = false) => {
    const item = new T.InstancedMesh(geometry, mat, capacity);
    item.frustumCulled = false;
    item.castShadow = shadow;
    item.receiveShadow = true;
    item.count = 0;
    item.instanceMatrix.setUsage(T.DynamicDrawUsage);

    item.instanceColor = new T.InstancedBufferAttribute(new Float32Array(capacity * 3), 3).setUsage(
        T.DynamicDrawUsage,
    );

    const detail = data
        ? new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(
              T.DynamicDrawUsage,
          )
        : null;

    if (detail) {
        geometry.setAttribute('detail', detail);
    }

    parent.add(item);
    // keep drawing the last uploaded batch until every part of the next one is ready
    let count = 0;
    let m = item.instanceMatrix.array;

    // a streamed batch can be half written when a sign in the visible batch is hit
    const track = () => {
        if (m === item.instanceMatrix.array) {
            m = new Float32Array(m);
        }

        return {item, used: () => count};
    };

    const put = (col, x, y, z, w, h, d, a = 0, u = 0, v = 0, t = 0, k = 0, tilt = 0) => {
        if (count >= capacity) {
            return;
        }

        const n = count++,
            off = n * 16;

        const c = Math.cos(a),
            s = Math.sin(a);

        m[off] = w * c;
        m[off + 2] = w * s;
        m[off + 5] = h;
        m[off + 8] = -d * s;
        m[off + 10] = d * c;

        if (tilt || m[off + 9]) {
            const f = Math.sin(tilt),
                r = Math.cos(tilt);

            m[off + 4] = -h * s * f;
            m[off + 5] = h * r;
            m[off + 6] = h * c * f;
            m[off + 8] = -d * s * r;
            m[off + 9] = -d * f;
            m[off + 10] = d * c * r;
        }

        m[off + 12] = x;
        m[off + 13] = y;
        m[off + 14] = z;
        m[off + 15] = 1;
        item.setColorAt(n, linear(col));

        if (detail) {
            detail.setXYZW(n, u, v, t, k);
        }
    };

    const flush = () => {
        item.count = count;
        item.visible = item.count !== 0;

        if (!item.visible) {
            return;
        }

        if (m !== item.instanceMatrix.array) {
            item.instanceMatrix.array.set(m.subarray(0, count * 16));
        }

        for (const attr of [item.instanceMatrix, item.instanceColor, detail]) {
            if (attr) {
                attr.clearUpdateRanges();
                attr.addUpdateRange(0, item.count * attr.itemSize);
                attr.needsUpdate = true;
            }
        }
    };

    return {
        item,
        put,
        flush,
        track,
        full: () => count >= capacity,
        clear() {
            count = 0;
        },
    };
};
