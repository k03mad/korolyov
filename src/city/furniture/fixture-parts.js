import * as T from 'three';

import {fixture, buildLightPost} from './fixtures.js';

const current = new T.Matrix4(),
    local = new T.Matrix4();

const position = new T.Vector3();
const normal = new T.Vector3();

const dirty = (attr, first, last) => {
    // invisible LODs can accumulate writes before their next draw
    // a range can survive the first GPU upload, which still needs a new buffer version
    attr.needsUpdate = true;
    const ranges = attr.updateRanges;
    const end = ranges.at(-1);

    if (end && end.start <= first && end.start + end.count >= last) {
        return;
    }

    if (ranges.length >= 24) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, attr.array.length);
    } else {
        attr.addUpdateRange(first, last - first);
    }
};

// only the struck parts of a building's baked buffers need private rest vertices
const geometryPart = (group, geometry, first, end, glow) => {
    const vertices = geometry.attributes.position;
    const normals = geometry.attributes.normal;
    let base;
    let directions;
    let origin;
    let inverse;
    let tint;
    let lit = true;

    return matrix => {
        if (!base) {
            base = vertices.array.slice(first, end);
            directions = normals.array.slice(first, end);
            group.updateMatrix();
            origin = group.matrix.clone();
            inverse = origin.clone().invert();

            // a sign can land outside the original bounds of its group
            if (geometry.boundingSphere) {
                geometry.boundingSphere.radius += 37;
            }
        }

        if (glow && lit === Boolean(matrix)) {
            const attr = geometry.attributes.color;
            tint ??= attr.array.slice(first, end);
            lit = !matrix;

            if (lit) {
                attr.array.set(tint, first);
            } else {
                attr.array.fill(0.109, first, end);
            }

            dirty(attr, first, end);
        }

        const dst = vertices.array;
        const axis = normals.array;

        if (matrix) {
            local.multiplyMatrices(inverse, matrix).multiply(origin);

            for (let k = first; k < end; k += 3) {
                position
                    .fromArray(base, k - first)
                    .applyMatrix4(local)
                    .toArray(dst, k);

                normal
                    .fromArray(directions, k - first)
                    .transformDirection(local)
                    .toArray(axis, k);
            }
        } else {
            dst.set(base, first);
            axis.set(directions, first);
        }

        dirty(vertices, first, end);
        dirty(normals, first, end);
    };
};

// the same fixture may have several parts in several batches, including both faces of a sign
const instancesPart = (segments, lamp) => {
    const copies = [];

    for (let i = 0; i < segments.length; i += 3) {
        const {item, shade, bulb} = segments[i];

        const first = segments[i + 1] * 16,
            last = segments[i + 2] * 16;

        copies.push({
            attr: item.instanceMatrix,
            first,
            last,
            base: item.instanceMatrix.array.slice(first, last),
            shade: shade || (lamp && bulb),
        });
    }

    return matrix => {
        for (const {attr, first, last, base, shade} of copies) {
            if (!matrix) {
                attr.array.set(base, first);
            } else if (shade) {
                for (let i = first; i < last; i += 16) {
                    attr.array[i + 13] = -1000;
                }
            } else {
                for (let i = first; i < last; i += 16) {
                    current
                        .fromArray(base, i - first)
                        .premultiply(matrix)
                        .toArray(attr.array, i);
                }
            }

            dirty(attr, first, last);
        }
    };
};

export const buildBreakableParts = () => {
    const stable = new Map();

    let parts = new Map(),
        pending = new Map(),
        ranges = [];

    let serial = 0;

    const bind = (body, apply) => {
        let list = stable.get(body);

        if (!list) {
            stable.set(body, (list = []));
        }

        list.push(apply);
    };

    const baked = (body, group, lens) => (geometry, first, last, material) =>
        bind(body, geometryPart(group, geometry, first, last, Boolean(lens) && material === lens));

    const watch = pool => {
        ranges = [
            pool.rod,
            pool.steel,
            pool.trim,
            pool.bright,
            pool.panels,
            pool.shade,
            pool.trees,
            ...pool.crowns.parts(),
            pool.chair,
            pool.bollard,
            pool.bin,
            pool.pole,
            pool.camera,
        ].map(batch => ({
            ...batch.track(),
            shade: batch === pool.shade,
            bulb: batch === pool.bright,
            planter: batch === pool.rod,
        }));
    };

    const begin = () => {
        pending.clear();
    };

    const open = body => {
        if (body) {
            for (const r of ranges) {
                r.start = r.used();
            }
        }
    };

    const close = body => {
        if (!body) {
            return;
        }

        let list = pending.get(body);

        for (const r of ranges) {
            const end = r.used();

            if (end === r.start || (body.fixture === 'sapling' && r.planter)) {
                continue;
            }

            if (!list) {
                pending.set(body, (list = []));
            }

            list.push(r, r.start, end);
        }
    };

    const publish = () => {
        const old = parts;
        parts = pending;
        pending = old;
        serial++;
    };

    const show = (event, stamp, matrix) => {
        const fresh = event.batch !== serial;

        if (fresh) {
            const group = parts.get(event.body);
            event.draw = group ? instancesPart(group, event.body.fixture === 'lamp') : null;
            event.batch = serial;
        }

        if (!fresh && event.stamp === stamp) {
            return;
        }

        if (event.draw) {
            event.draw(matrix);
        }

        if (event.stamp !== stamp) {
            const list = stable.get(event.body);

            if (list) {
                for (const apply of list) {
                    apply(matrix);
                }
            }
        }

        event.stamp = stamp;
    };

    return {watch, begin, open, close, publish, bind, baked, show};
};

export const fixedLamp = (p, body, build) => {
    if (!p.w.damage || !body) {
        return build();
    }

    p.socket(p.w.damage.parts.baked(body, p.g, p.lamp), build);
};

// the local court lamp and its light source often have different plan coordinates
export const siteLamp = (p, x, z, a, options, build) => {
    const {w: world, data: cityData, f} = p;

    if (!world.damage) {
        return build();
    }

    const [u, v] = f.at(x, z);

    const b = cityData.solids
        .at(u, v)
        .find(
            o =>
                Math.abs(o.x - u) < 0.035 &&
                Math.abs(o.z - v) < 0.035 &&
                o.w < 0.614 &&
                o.l < 0.614 &&
                o.height > 3 &&
                (o.material === 'pole' || o.material === 'rail'),
        );

    if (!b) {
        return build();
    }

    const base = cityData.land(u, v) + (b.layer || 0);
    buildLightPost(b, base, {...options, angle: f.a + a - b.a});

    cityData.registry.around(u, v, 2.658, 'sconce', light => {
        if (!light.body && Math.abs(light.y - base - b.height) < 1.785) {
            world.damage.sources.set(light, b);
        }
    });

    fixedLamp(p, b, build);
};

// signs modelled together with buildings still have individual anchors in the street plan
export const streetPart = (
    builder,
    x,
    z,
    kind,
    build,
    base = builder.ground(x, z),
    provided = null,
    board = null,
) => {
    const {w: world, data: cityData} = builder;

    if (!world.damage) {
        return build();
    }

    const [u, v] = builder.f.at(x, z);

    const body =
        provided ||
        cityData.solids
            .at(u, v)
            .find(
                b =>
                    Math.abs(b.x - u) < 0.027 && Math.abs(b.z - v) < 0.027 && b.material === 'rail',
            );

    if (!body) {
        return build();
    }

    fixture(body, kind, builder.y + base, board);
    builder.socket(world.damage.parts.baked(body, builder.g), build);
};
