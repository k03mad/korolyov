import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const vec = (x, y, z) => new T.Vector3(x, y, z);

export const updateInstances = (attribute, count) => {
    if (!count) {
        return;
    }

    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0, count * attribute.itemSize);
    attribute.needsUpdate = true;
};

export const mesh = (parent, g, m, x = 0, y = 0, z = 0) => {
    const item = new T.Mesh(g, m);
    item.position.set(x, y, z);
    parent.add(item);
    return item;
};

export const box = (parent, m, x, y, z, w, h, d, r = 0) =>
    mesh(
        parent,
        r ? new RoundedBoxGeometry(w, h, d, r < 0.006 ? 1 : 2, r) : new T.BoxGeometry(w, h, d),
        m,
        x,
        y,
        z,
    );

export const tube = (parent, m, path, r = 0.01, n = 6) => {
    const curve = new T.CurvePath();

    for (let i = 1; i < path.length; i++) {
        curve.add(new T.LineCurve3(vec(...path[i - 1]), vec(...path[i])));
    }

    // include exact vertices for bends of uneven length
    curve.getPoint = t => {
        const f = t * curve.curves.length,
            i = Math.min(Math.floor(f), curve.curves.length - 1);

        return curve.curves[i].getPoint(f - i);
    };

    curve.getPointAt = curve.getPoint;
    return mesh(parent, new T.TubeGeometry(curve, path.length - 1, r, n), m);
};

export const surface = (parent, m, rows, flip = false) => {
    const p = [];
    const uv = [];
    const idx = [];
    const w = rows[0].length;

    rows.forEach((row, i) =>
        row.forEach((point, j) => {
            p.push(...point);
            uv.push(j / (w - 1), i / (rows.length - 1));
            const b = i * w + j;

            if (i && j) {
                idx.push(b - w - 1, b - w, b, b - w - 1, b, b - 1);
            }
        }),
    );

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));

    if (flip) {
        idx.reverse();
    }

    geometry.setIndex(idx);
    geometry.computeVertexNormals();
    return mesh(parent, geometry, m);
};

// rounded boxes use an unrolled BoxGeometry. Restore its face indices without
// welding hard normals or the UV edges of the leather and trim
const boxRemaps = new Map();

const topology = geometry => {
    if (geometry.index) {
        return {size: geometry.attributes.position.count, indices: geometry.index.array};
    }

    if (geometry.type === 'RoundedBoxGeometry') {
        const n = geometry.parameters.segments * 2 + 1;

        if (!boxRemaps.has(n)) {
            const flat = new T.BoxGeometry(1, 1, 1, n, n, n);
            const size = flat.attributes.position.count;
            const back = new Uint16Array(size);
            flat.index.array.forEach((v, i) => (back[v] = i));
            boxRemaps.set(n, {indices: flat.index.array, back, size});
        }

        const remap = boxRemaps.get(n);

        if (remap.indices.length === geometry.attributes.position.count) {
            return remap;
        }
    }

    return {size: geometry.attributes.position.count};
};

const repeated = (p, i, j) => {
    const a = i * 3,
        b = j * 3;

    return p[a] === p[b] && p[a + 1] === p[b + 1] && p[a + 2] === p[b + 2];
};

export const mergeMeshes = parent => {
    const batches = new Map();
    // removing meshes mutates parent.children during traversal
    const children = [...parent.children];

    for (const item of children) {
        if (!item.isMesh || item.isInstancedMesh || item.name) {
            continue;
        }

        const {attributes} = item.geometry;

        if (!attributes.normal || !attributes.uv || Object.keys(attributes).length !== 3) {
            continue;
        }

        const m = item.material;

        if (!batches.has(m)) {
            batches.set(m, []);
        }

        item.updateMatrix();
        batches.get(m).push({item, ...topology(item.geometry)});
        parent.remove(item);
    }

    const point = vec();
    const matrix = new T.Matrix3();

    for (const [material, source] of batches) {
        const count = source.reduce((n, part) => n + part.size, 0);
        const length = source.reduce((n, part) => n + (part.indices?.length ?? part.size), 0);
        const geometry = new T.BufferGeometry();
        const pos = new T.BufferAttribute(new Float32Array(count * 3), 3);
        const norm = new T.BufferAttribute(new Float32Array(count * 3), 3);
        const tex = new T.BufferAttribute(new Float32Array(count * 2), 2);
        const index = count > 65_534 ? new Uint32Array(length) : new Uint16Array(length);
        let offset = 0;
        let end = 0;

        for (const {item, back, size, indices} of source) {
            const {normal, position, uv} = item.geometry.attributes;
            matrix.getNormalMatrix(item.matrix);

            for (let j = 0; j < size; j++) {
                const i = back ? back[j] : j,
                    k = offset + j;

                point.fromBufferAttribute(position, i).applyMatrix4(item.matrix);
                pos.setXYZ(k, point.x, point.y, point.z);
                point.fromBufferAttribute(normal, i).applyNormalMatrix(matrix);
                norm.setXYZ(k, point.x, point.y, point.z);
                tex.setXY(k, uv.getX(i), uv.getY(i));
            }

            const n = indices?.length ?? size;

            for (let j = 0; j < n; j += 3) {
                const a = offset + (indices ? indices[j] : j);
                const b = offset + (indices ? indices[j + 1] : j + 1);
                const c = offset + (indices ? indices[j + 2] : j + 2);

                // shell rows can collapse to one point at the wheel cuts
                if (
                    repeated(pos.array, a, b) ||
                    repeated(pos.array, b, c) ||
                    repeated(pos.array, a, c)
                ) {
                    continue;
                }

                index[end++] = a;
                index[end++] = b;
                index[end++] = c;
            }

            offset += size;
        }

        geometry.setAttribute('position', pos);
        geometry.setAttribute('normal', norm);
        geometry.setAttribute('uv', tex);
        geometry.setIndex(new T.BufferAttribute(index.subarray(0, end), 1));
        const part = mesh(parent, geometry, material);
        part.castShadow = !material.transparent;
        part.receiveShadow = true;
    }
};

export const createCanvasTexture = (width, height, draw) => {
    const el = document.createElement('canvas');
    el.width = width;
    el.height = height;
    draw?.(el.getContext('2d'), width, height);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
};

export const decal = (parent, map, x, y, z, w, h, ry = 0) => {
    const item = mesh(
        parent,
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({map, transparent: true, depthWrite: false}),
        x,
        y,
        z,
    );

    item.rotation.y = ry;
    return item;
};

export const standard = (color, metalness = 0, roughness = 0.68, more = {}) =>
    new T.MeshStandardMaterial({color, metalness, roughness, side: T.DoubleSide, ...more});

export const basic = (color, more = {}) =>
    new T.MeshBasicMaterial({color, side: T.DoubleSide, ...more});

export const createGlowTexture = () =>
    createCanvasTexture(128, 128, ctx => {
        const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);

        for (const [n, k] of [
            [0, 1],
            [0.08, 0.72],
            [0.24, 0.32],
            [0.56, 0.075],
            [1, 0],
        ]) {
            gradient.addColorStop(n, `rgba(255,255,255,${k})`);
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 128, 128);
    });

export const glow = (parent, map, color, x, y, z, size, opacity = 0.75) => {
    const obj = new T.Sprite(
        new T.SpriteMaterial({
            map,
            color,
            blending: T.AdditiveBlending,
            opacity,
            transparent: true,
            depthWrite: false,
        }),
    );

    obj.position.set(x, y, z);
    obj.scale.set(size, size, 1);
    parent.add(obj);
    return obj;
};

export const disposeGroup = (group, keep = new Set()) => {
    const items = new Set();

    group.traverse(o => {
        if (o.geometry && !o.isSprite) {
            items.add(o.geometry);
        }

        if (o.isInstancedMesh) {
            items.add(o);
        }

        if (o.customDepthMaterial) {
            items.add(o.customDepthMaterial);
        }

        if (o.material && !keep.has(o.material)) {
            items.add(o.material);

            for (const field of ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'alphaMap']) {
                if (o.material[field]) {
                    items.add(o.material[field]);
                }
            }
        }
    });

    for (const item of items) {
        if (!keep.has(item)) {
            item.dispose();
        }
    }

    group.removeFromParent();
};
