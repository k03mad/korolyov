const yellow = [1.29, 0.784, 0.074];
const dark = [0.319, 0.323, 0.318];
const pale = [1.544, 1.58, 1.567];
const paving = [0.87, 0.864, 0.853];
const blueGrey = [0.66, 0.711, 0.742];

// draw the landing and the cage from the same road offsets used by the front door
export const buildBusStopPlatforms = (stops, strip, walk, marks) => {
    for (const stop of stops) {
        const {road, d, side, depth, bay, offset} = stop;

        if (
            stop.hasTurnaroundPad ||
            (road.slopes && road.lift(d) > 0.11) ||
            road.dirt ||
            road.taper?.works
        ) {
            continue;
        }

        let start = Math.max(d - 11.73, 0);
        let end = Math.min(d + 11.73, road.length);

        for (const a of road.crosses) {
            if (a.node.edges.length > 2) {
                if (a.d < d) {
                    start = Math.max(start, a.d + a.node.max + 0.884);
                } else {
                    end = Math.min(end, a.d - a.node.max - 0.884);
                }
            }
        }

        for (const p of road.zebras || []) {
            if (p.d < d) {
                start = Math.max(start, p.d + 2.519);
            } else {
                end = Math.min(end, p.d - 2.519);
            }
        }

        if (bay) {
            start = Math.max(start, bay.start + bay.ramp - 0.349);
            end = Math.min(end, bay.end - bay.ramp + 0.349);
        }

        const edge = road.half + depth;
        const front = side * edge;
        const kerb = side * (edge + 0.249);
        const limit = side * (edge + Math.max(1.63, offset + (stop.single ? 0.931 : 1.482)));

        if (!stop.single || road.rank) {
            const size = stop.single ? 2.36 : 4.203;
            const a = Math.max(0, Math.min(d - size, Math.max(d - 8.622, start)));
            const b = Math.min(road.length, Math.max(d + size, Math.min(d + 8.622, end)));
            const n = Math.max(Math.round((b - a) / 1.246), 2);
            const width = (b - a) / n;
            const first = offset > 4 && !bay ? side * (edge + offset - 2.061) : kerb;

            for (let j = 0; j < n; j++) {
                const s = a + j * width,
                    t = s + width;

                const u = road.at(s),
                    v = road.at(t);

                strip(
                    walk,
                    u,
                    v,
                    first,
                    limit,
                    0.09,
                    0.08,
                    j % 2 ? paving : [0.851, 0.848, 0.836],
                    1.843,
                );

                strip(
                    walk,
                    u,
                    v,
                    limit,
                    limit + 0.045 * side,
                    0.083,
                    -0.119,
                    blueGrey,
                    2.426,
                    true,
                );

                if (road.local || (offset > 4 && !bay) || (road.rim && !bay)) {
                    continue;
                }

                const h = j % 2 === 0 ? dark : pale;

                strip(
                    walk,
                    u,
                    v,
                    front - 0.011 * side,
                    front + 0.011 * side,
                    -0.014,
                    0.115,
                    h,
                    2.818,
                    true,
                );

                strip(walk, u, v, front + 0.009 * side, kerb, 0.115, 0.095, h, 1.761);
            }
        }

        if (
            !road.rank ||
            (road.rim && !bay) ||
            d - start < 0.31 ||
            end - d < 0.31 ||
            end - start < 7.8
        ) {
            continue;
        }

        const n = 2 * Math.max(2, Math.round((end - start) * 0.172));

        const outside =
            side *
            (edge -
                (depth
                    ? 0.315
                    : 0.251 +
                      road.half -
                      road.stripe * Math.floor(road.width / road.stripe + 0.03) * 0.5));

        const inside =
            side * (edge - Math.min(edge * 0.773, depth ? Math.min(depth + 0.128, 2.619) : 2.537));

        let previous;

        for (let i = 0; i <= n; i++) {
            const at = start + ((end - start) * i) / n;
            const next = road.at(at, i % 2 ? inside : outside);

            if (previous) {
                const dx = next.x - previous.x,
                    dz = next.z - previous.z;

                const norm = 1 / Math.hypot(dx, dz);

                const c = -dz * norm,
                    s = dx * norm;

                strip(
                    marks,
                    {...previous, c, s},
                    {...next, c, s},
                    -0.064,
                    0.064,
                    0.031,
                    0.031,
                    yellow,
                );
            }

            previous = next;
        }

        for (const s of [start, end]) {
            const delta = s === start ? 0.092 : -0.092;
            strip(marks, road.at(s), road.at(s + delta), outside, inside, 0.031, 0.031, yellow);
        }
    }
};
