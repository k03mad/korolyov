import * as T from 'three';

import {mix} from '../../core/planar.js';

// join only neighbouring lamp posts from the same road, never spanning a crossing
const layouts = new WeakMap();

const planLights = data => {
    if (layouts.has(data)) {
        return layouts.get(data);
    }

    const links = new Map();
    const last = new Map();

    for (const a of data.lamps) {
        if (
            a.road.rim ||
            a.road.fast ||
            a.road.bridge ||
            !(a.road.rank >= 2 || a.road.id === 914 || a.road.id % 3 === 0)
        ) {
            continue;
        }

        const id = 2 * a.road.id + Number(a.side === 1);
        const b = last.get(id);
        last.set(id, a);

        if (
            !b ||
            a.d - b.d > 47.1 ||
            Math.abs((b.y || 0) - (a.y || 0)) > 3.32 ||
            Math.hypot(a.x - b.x, a.z - b.z) > 59
        ) {
            continue;
        }

        if (
            a.road.crosses.some(
                j =>
                    j.d > b.d &&
                    j.d < a.d &&
                    (a.road.id !== 914 ||
                        j.node.edges.some(e => e.road !== a.road && e.road.rank > 0)),
            )
        ) {
            continue;
        }

        links.set(b, a);
    }

    layouts.set(data, links);
    return links;
};

const ribbon = 0x32_36_40;

const overheadWiresArc = (a, b, dip, t) => [
    mix(a[0], b[0], t),
    mix(a[1], b[1], t) - 4 * dip * t * (1 - t),
    mix(a[2], b[2], t),
];

const pole = (l, height) => [l.x, (l.y || 0) + l.h - height, l.z];

export const buildOverheadWires = (world, cityData) => {
    const layout = planLights(cityData);

    // link the insulators after both courtyards on either side of a span have been built
    const support = ([u, , v]) =>
        cityData.solids
            .at(u, v)
            .find(b => b.fixture === 'lamp' && (b.x - u) ** 2 + (b.z - v) ** 2 < 0.77 ** 2);

    const local = world.damage.wires;

    for (const span of local) {
        const {from, to} = span;
        span.x = (from[0] + to[0]) * 0.5;
        span.z = (from[2] + to[2]) * 0.5;
        span.left = support(from);
        span.right = support(to);
    }

    const cable = new T.BufferGeometry();

    const wire = new T.LineSegments(
        cable,
        new T.LineBasicMaterial({
            color: ribbon,
            transparent: true,
            opacity: 0.57,
            depthWrite: false,
        }),
    );

    const filaments = new T.BufferAttribute(new Float32Array(35_840 * 3), 3);
    filaments.setUsage(T.DynamicDrawUsage);
    cable.setAttribute('position', filaments);
    wire.frustumCulled = false;
    wire.renderOrder = 2;
    world.decor.add(wire);
    let n = 0;

    const line = (a, b) => {
        if (n >= filaments.count) {
            return;
        }

        filaments.setXYZ(n++, ...a);
        filaments.setXYZ(n++, ...b);
    };

    const lead = (a, b, dip) => {
        let before = a;

        for (let i = 1; i <= 7; i++) {
            const after = overheadWiresArc(a, b, dip, i / 7);
            line(before, after);
            before = after;
        }
    };

    let x;
    let z;
    let live = false;

    // a released end slips off the hook and settles at the kerb, the next span stays taut
    const end = (body, a, b) => {
        const event = body && world.damage.events.get(body);

        if (!event || event.stamp < 0 || !event.pose) {
            return a;
        }

        const age = world.damage.displayTime - event.start;

        const dx = b[0] - a[0],
            dz = b[2] - a[2];

        const len = Math.max(1, Math.hypot(dx, dz));
        const floor = body.base + 0.131;
        const drop = Math.min(a[1] - floor, 4.905 * age * age);
        const slip = Math.min(1, age * age * 3.1);
        const arc = 0.526 * slip + 0.416 * Math.sin(Math.min(Math.PI, age * 2.822));
        const caught = age < 0.57 ? new T.Vector3(...a).applyMatrix4(event.pose) : null;

        if (age < 1.722) {
            live = true;
        }

        const u = a[0] + (dx / len) * arc;
        const v = a[2] + (dz / len) * arc;
        const h = a[1] - drop;

        if (!caught) {
            return [u, h, v];
        }

        return [mix(caught.x, u, slip), mix(caught.y, h, slip), mix(caught.z, v, slip)];
    };

    const link = (a, b, dip, left, right) => {
        const l = end(left, a, b),
            r = end(right, b, a);

        if (l !== a && r !== b && l[1] <= left.base + 0.132 && r[1] <= right.base + 0.132) {
            return;
        }

        lead(l, r, dip);
    };

    const span = l => {
        const b = layout.get(l);

        if (!b) {
            return;
        }

        link(pole(l, 0.939), pole(b, 0.939), 0.474, l.body, b.body);

        link(
            pole(l, l.curved ? 1.353 : 1.31),
            pole(b, b.curved ? 1.353 : 1.31),
            0.572,
            l.body,
            b.body,
        );
    };

    const refresh = () => {
        if (x === undefined) {
            return;
        }

        n = 0;
        live = false;

        if (world.quality) {
            cityData.registry.around(x, z, 168, 'light', span);
        }

        cityData.registry.around(x, z, world.quality ? 253 : 198, 'highWire', p =>
            link(p.from, p.to, p.dip, p.left, p.right),
        );

        for (const p of local) {
            if ((x - p.x) ** 2 + (z - p.z) ** 2 < 268 ** 2) {
                link(p.from, p.to, p.dip, p.left, p.right);
            }
        }

        cable.setDrawRange(0, n);
        wire.visible = n > 0;
        filaments.clearUpdateRanges();

        if (!n) {
            return;
        }

        filaments.addUpdateRange(0, 3 * n);
        filaments.needsUpdate = true;
    };

    return {
        refresh,
        load(u, v) {
            x = u;
            z = v;
            refresh();
        },
        update() {
            if (live) {
                refresh();
            }
        },
    };
};
