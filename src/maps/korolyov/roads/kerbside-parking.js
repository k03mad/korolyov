// keep the kerb clear at front doors and on narrow pavements regardless of nearby shops
// road id, side (zero for both), centre of the parked car in metres along the road
const clearKerbs = new Map([
    [294, [-1, 23, 86]],
    [388, [1, 42, 72]],
    [505, [-1, 63, 101]],
    [638, [0, 0, Infinity]],
    [655, [0, 43.5, 151]],
    [669, [0, 0, Infinity]],
    [673, [0, 0, Infinity]],
    [683, [0, 0, 51]],
    [757, [0, 0, Infinity]],
    [792, [0, 0, Infinity]],
    [798, [-1, 50, 102]],
    [924, [1, 6, 43]],
    [1206, [-1, 0, 88]],
    [1213, [1, 293, 341]],
    [1606, [1, 424, 456]],
    [1830, [0, 0, Infinity]],
    [2161, [0, 0, Infinity]],
    [2163, [0, 0, Infinity]],
    [2185, [-1, 139.563, 201.18]],
    [2196, [0, 0, 152.613]],
    [2209, [1, 0, 21.785]],
    [2236, [0, 172.221, 366.965]],
    [2252, [1, 0, 288]],
    [2267, [1, 70, 93]],
    [2281, [0, 0, Infinity]],
    [2282, [0, 0, Infinity]],
    [2284, [0, 0, Infinity]],
    [2305, [0, 110, Infinity]],
    // за 3-м Гражданским переулком слева проезд к воротам у башни
    [2389, [-1, 150.16, 164.51]],
    [2670, [-1, 312, 343]],
    [2704, [-1, 0, 41]],
    [2720, [-1, 592, 606]],
    [2871, [1, 501, 510]],
    [3163, [0, 0, Infinity]],
]);

export const isKerbReserved = (roadId, side, d) => {
    const span = clearKerbs.get(roadId);
    return Boolean(span && (!span[0] || side === span[0]) && d > span[1] && d < span[2]);
};

// measured along a single carriageway, including the two rounded ends of the bay
// road, kerb side, first and last metre, slant away from the perpendicular, empty spaces, parallel footway, depth
// a null slant denotes parallel parking on unmarked asphalt
const aisles = [
    [638, 1, 11.917, 41.153, null, [], null, 2.736],
    [638, -1, 42.223, 89.482, null, [2, 4], null, 2.754],
    [638, -1, 99.071, 114.147, null, [], null, 2.783],
    [638, -1, 123.032, 137.865, 0.055, [], null, 5.482],
    [638, -1, 137.865, 154.923, null, [], null, 2.763],
    [638, -1, 154.923, 176.112, 0.041, [1], null, 5.45],
    [571, -1, 22.129, 57.721, 0.283, [1, 5], 735, 5.742],
    [571, -1, 64.776, 142.592, 0.174, [3, 7, 9, 16, 19], 735, 5.681],
    [571, -1, 148.509, 181.187, 0.336, [3], 735, 5.574],
    [571, -1, 195.257, 235.515, 0.206, [1, 3, 7], 735, 5.653],
    [571, 1, 25.253, 98.226, 0.347, [0, 4, 7, 11, 17], 713, 5.779],
    [571, 1, 110.782, 179.113, 0.391, [1, 6, 9, 15], 713, 5.682],
    [571, 1, 187.483, 251.839, 0.134, [0, 3, 7, 11, 14, 15, 16], 713, 5.781, 3],
    [571, -1, 281.553, 350.813, 0.315, [1, 5, 6, 9, 15, 17], 735, 5.697],
    [571, 1, 277.448, 348.561, null, [1, 4, 9], 713, 2.644],
    [582, -1, 41.737, 71.482, null, [1], null, 2.597],
    [326, -1, 77.613, 110.482, null, [2], null, 2.788],
    [326, -1, 146.271, 205.068, null, [1, 5, 7], null, 2.684],
    [570, -1, 7.759, 49.025, 0.139, [1, 5, 8], 737, 5.741],
    [570, -1, 85.252, 119.784, null, [1], null, 2.77],
    [570, 1, 86.256, 140.761, null, [0, 3, 7], null, 2.721],
    [327, 1, 44.527, 156.71, null, [2, 5, 9, 13, 16], 493, 2.747],
    [327, 1, 194.778, 250.339, null, [1, 5], 493, 2.709],
    [2051, 1, 46.486, 110.364, 0.247, [0, 3, 5, 8, 11, 14], 1910, 5.482],
    [2051, 1, 125.428, 161.617, 0.096, [2, 6], 1910, 5.343],
    [454, 1, 20.738, 69.829, null, [1, 5], null, 2.516],
    [454, 1, 147.847, 207.369, null, [1, 2, 6], null, 2.493],
    [914, -1, 30.612, 69.772, 0.024, [0, 3, 6], null, 5.551],
    [921, -1, 132.512, 166.27, 0.163, [0, 3, 5], null, 5.739],
    [921, -1, 95.219, 120.23, 0.168, [1], null, 5.733],
    [2662, -1, 195.267, 238.791, 0.342, [1, 5, 6, 9], null, 5.368],
    [2662, -1, 291.646, 323.027, 0.417, [1, 4], null, 5.352],
    [2662, 1, 307.615, 349.196, null, [2], null, 2.553],
    [2662, 1, 387.13, 423.648, null, [0, 3], null, 2.589],
    [2662, -1, 454.397, 489.56, null, [2], null, 2.479],
    [1545, 1, 14.831, 46.269, null, [0, 2], null, 2.547],
    [1485, -1, 8.52, 43.285, null, [1], null, 2.582],
    [1485, 1, 16.76, 58.136, null, [0, 3], null, 2.593],
    [1488, -1, 1.816, 36.371, 0.358, [0, 3], null, 5.522],
    [1526, -1, 14.828, 52.118, null, [0, 2], null, 2.631],
    [1526, -1, 58.34, 121.749, null, [1, 5, 7], null, 2.594],
    [1526, -1, 134.374, 157.498, 0.263, [], null, 5.495],
    [439, -1, 12.068, 48.473, null, [0], null, 2.597],
    [472, 1, 7.127, 67.131, null, [1, 5, 6], null, 2.585],
    [472, -1, 10.614, 68.081, null, [2, 6], null, 2.541],
    [524, -1, 11.603, 50.571, null, [1, 3], null, 2.567],
    [377, -1, 56.122, 125.371, null, [0, 3, 7], 533, 2.641],
    [378, 1, 16.142, 82.362, null, [4, 7], null, 2.704],
    [578, -1, 4.59, 54.135, null, [4, 5], null, 2.795],
    [578, -1, 89.77, 132.842, null, [1, 3], null, 2.812],
    [578, -1, 211.508, 240.246, null, [0], null, 2.769],
    [643, -1, 251.956, 323.088, 0.369, [2, 6, 9, 14, 15], null, 5.593],
    [743, -1, 102.417, 149.695, null, [3], null, 2.739],
    [743, -1, 176.291, 209.163, null, [1], null, 2.727],
    [743, -1, 210.238, 250.711, null, [1, 3], null, 2.741],
    [743, 1, 100.797, 155.381, null, [0, 3, 5], null, 2.748],
    [764, -1, 49.178, 81.165, null, [1], null, 2.791],
    [764, -1, 131.135, 193.767, null, [0, 3, 7], null, 2.752],
    [913, 1, 16.367, 54.887, 0.051, [1, 5], null, 5.712],
    [913, 1, 76.735, 115.311, 0.088, [3], null, 5.691],
    [913, 1, 164.836, 198.41, 0.03, [2, 4], null, 5.731],
    [913, 1, 221.182, 248.52, 0.087, [2], null, 5.627],
    [913, 1, 305.27, 331.124, 0.068, [0], null, 5.69],
    [1086, 1, 9.74, 89.43, 0.596, [2, 6, 7, 13, 16], 1354],
    [1086, 1, 148.216, 190.725, 0.426, [1, 5], 1354, 5.877],
    [1086, 1, 198.614, 252.819, 0.378, [2, 6, 9], 1354, 5.893],
    [1087, 1, 1.271, 36.964, 0.341, [1, 5], 1354, 5.871],
    [1112, 1, 33.628, 80.718, 0.216, [1, 6], 1354, 5.746],
    [1112, 1, 99.373, 129.421, 0.142, [2], 1354, 5.621],
    [1112, 1, 143.84, 176.8, 0.312, [2, 4], 1483, 5.674],
    [1112, 1, 208.181, 234.108, 0.049, [1], 1483, 5.712],
    [1112, 1, 281.396, 311.526, 0.018, [3], 1483, 5.737],
    [1241, 1, 22.621, 47.591, 0.172, [2], 1483, 5.79],
    [1241, 1, 59.003, 114.638, 0.312, [2, 4, 5, 7, 9, 13], 1483, 5.856],
    [1203, 1, 56.722, 139.314, 0.495, [2, 6, 9, 10, 14, 17], 1483, 5.916],
    [1219, 1, 7.636, 68.346, 0.487, [1, 5, 8, 10, 13], 1483, 5.94],
    [1219, 1, 87.631, 132.454, 0.184, [1, 3, 7, 9], 1483, 5.687],
    [1219, 1, 141.302, 194.127, 0.106, [2, 4, 5, 11], 1483, 5.879],
    [2156, 1, 10.117, 52.164, 0.591, [1, 5], null, 5.421],
    [2245, 1, 29.724, 88.246, null, [0, 3, 6], null, 2.613],
    [2245, 1, 90.746, 178.923, null, [2, 7, 10], null, 2.715],
    [2267, 1, 6.136, 62.341, null, [1, 4, 5], null, 2.726],
];

const ramp = 7.587;
const ease = u => u * u * (3 - 2 * u);

const bendWalk = (points, road, {side, start, end, ramp: bendWalkRamp}) => {
    const chain = [];
    const cuts = [];

    for (let i = 0; i <= 8; i++) {
        cuts.push(start + (bendWalkRamp * i) / 8);
    }

    for (let i = 8; i >= 0; i--) {
        cuts.push(end - (bendWalkRamp * i) / 8);
    }

    for (let i = 0; i < points.length; i += 2) {
        const x = points[i] * 0.1,
            z = points[i + 1] * 0.1;

        let best = Infinity,
            d = 0;

        for (let j = 1; j < road.rows.length; j++) {
            const a = road.rows[j - 1],
                b = road.rows[j];

            const dx = b.x - a.x,
                dz = b.z - a.z;

            const t = Math.min(
                1,
                Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)),
            );

            const q = (x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2;

            if (q < best) {
                best = q;
                d = a.d + t * (b.d - a.d);
            }
        }

        chain.push({d, i, best});
    }

    const insert = d => {
        const slope = road.layBy(d + 0.5, side) - road.layBy(d - 0.5, side);

        const p = road.at(
            d,
            side * (road.half + 1.328 * Math.hypot(1, slope) + road.layBy(d, side)),
        );

        return [Math.round(p.x * 10), Math.round(p.z * 10)];
    };

    for (let i = chain.length - 1; i > 0; i--) {
        const a = chain[i - 1],
            b = chain[i];

        if (Math.min(a.best, b.best) > 45 ** 2) {
            continue;
        }

        const inside = cuts.filter(
            d => d > Math.min(a.d, b.d) + 0.149 && d < Math.max(a.d, b.d) - 0.149,
        );

        if (a.d > b.d) {
            inside.reverse();
        }

        if (b.d >= start && b.d <= end) {
            points.splice(b.i, 2, ...insert(b.d));
        }

        if (inside.length > 0) {
            points.splice(b.i, 0, ...inside.flatMap(distance => insert(distance)));
        }
    }
};

export const addParkingShoulder = (road, bay, footway) => {
    if (!road.shoulders) {
        road.shoulders = [];
        const mergeWidth = road.layBy;

        road.layBy = (d, sign) => {
            // a query without a side only concerns the running lanes at a merge
            if (mergeWidth) {
                const width = mergeWidth(d);

                if (width || sign === undefined) {
                    return width;
                }
            }

            for (const shouldersBay of road.shoulders) {
                if (
                    sign * shouldersBay.side <= 0 ||
                    d < shouldersBay.start ||
                    d > shouldersBay.end
                ) {
                    continue;
                }

                const t = Math.min(
                    1,
                    Math.min(
                        d - shouldersBay.start,
                        shouldersBay.openEnd ? Infinity : shouldersBay.end - d,
                    ) / shouldersBay.ramp,
                );

                return shouldersBay.depth * ease(t);
            }

            return 0;
        };
    }

    road.shoulders.push(bay);

    if (footway) {
        bendWalk(footway, road, bay);
    }
};

// open the shoulder over the full merge, including its impact barrier
const highwayJoins = grid => {
    for (const node of grid.vertices) {
        const branches = node.edges.filter(e => e.road.rim);

        if (branches.length !== 2) {
            continue;
        }

        let [a, b] = branches;

        if (!a.road.rim || !b.road.rim || a.road.width === b.road.width) {
            continue;
        }

        if (a.road.width > b.road.width) {
            [a, b] = [b, a];
        }

        const {road, dir} = a;
        const radius = b.road.half - road.half;
        const length = Math.min(radius > 2 ? 67.42 : 53.74, a.length * 0.482);

        if (!road.merge) {
            const merge = {from: 0, to: 0, both: b.road.lanes - road.lanes === 2};
            road.merge = merge;

            road.layBy = d => {
                if (merge.from && d < merge.from) {
                    return merge.front * ease(1 - d / merge.from);
                }

                if (merge.to && road.length - d < merge.to) {
                    return merge.end * ease(1 - (road.length - d) / merge.to);
                }

                return 0;
            };
        }

        if (dir > 0) {
            Object.assign(road.merge, {from: length, front: radius});
        } else {
            Object.assign(road.merge, {to: length, end: radius});
        }
    }
};

export const prepareParkingLayBys = (grid, paths) => {
    highwayJoins(grid);
    const widening = grid.roads[450];

    addParkingShoulder(widening, {
        side: 1,
        start: 434.033,
        end: widening.length,
        ramp: 21.09,
        depth: 2.85,
        openEnd: true,
    });

    for (const [id, side, start, end, tilt, empty, trace, depth = 6.097, wide = 0] of aisles) {
        const road = grid.roads[id];
        let taper;

        if (id === 638 && start > 122) {
            taper = 1.521;
        } else if (tilt === null) {
            taper = 3.307;
        } else {
            taper = depth < 6 ? 5.746 : ramp;
        }

        const bay = {
            side,
            start,
            end,
            tilt,
            empty,
            depth,
            wide,
            ramp: Math.min(taper, (end - start) * 0.26),
        };

        addParkingShoulder(
            road,
            bay,
            trace === null || trace === undefined ? null : paths[trace][1],
        );
    }
};

export const getVergeSamples = r => {
    if (!r.shoulders && !r.driveways) {
        return r.rows;
    }

    const samples = [...r.rows];

    for (const {start, end} of r.driveways || []) {
        for (const d of [start, end]) {
            if (d > 0 && d < r.length && !samples.some(p => Math.abs(p.d - d) < 0.048)) {
                samples.push({...r.at(d), lift: r.lift(d)});
            }
        }
    }

    for (const {start, end, ramp: vergeSamplesRamp} of r.shoulders || []) {
        for (let j = 0; j <= 8; j++) {
            for (const d of [
                start + (vergeSamplesRamp * j) / 8,
                end - (vergeSamplesRamp * j) / 8,
            ]) {
                if (samples.some(p => Math.abs(p.d - d) < 0.048)) {
                    continue;
                }

                samples.push({...r.at(d), lift: r.lift(d)});
            }
        }
    }

    samples.sort((a, b) => a.d - b.d);
    return samples;
};

// leave manoeuvring room ahead of and behind each parallel bay
const parallelSpaces = (road, park, {side, start, end, empty, ramp: parallelSpacesRamp, depth}) => {
    const pitch = 6.028;
    const count = Math.floor((end - start - 2 * parallelSpacesRamp - 0.35) / pitch);
    const center = (start + end) * 0.5;

    for (let i = 0; i < count; i++) {
        if (empty.includes(i)) {
            continue;
        }

        const t = i * 0.893 + road.id * 0.271 + start;
        const d = center + (i + 0.5 - count * 0.5) * pitch + Math.sin(t * 7.12) * 0.164;
        const p = road.at(d, side * (road.half + depth * 0.5 + 0.068 + 0.061 * Math.cos(t)));

        const a =
            p.a +
            (road.id !== 638 && Math.sin(t * 1.83) < 0.441 ? Math.PI : 0) +
            0.017 * Math.cos(t * 3.764);

        park(p.x, p.z, a, false, -0.028, true);
    }
};

// use the same local axes for the painted lines, vehicle bodies and collision test
export const paintParkingAccess = ({access, c, s}, paint) => {
    const at = (u, v) => ({x: access.x + c * u + s * v, z: access.z + s * u - c * v});

    const draw = (points, r = 0.052) => {
        let a = at(...points[0]);

        for (const point of points.slice(1)) {
            const b = at(...point),
                dx = b.x - a.x,
                dz = b.z - a.z,
                n = Math.hypot(dx, dz);

            b.c = -dz / n;
            a.c = b.c;
            b.s = dx / n;
            a.s = b.s;
            paint(a, b, r);
            a = b;
        }
    };

    const arc = (x, y, r, a, b, n, l) => {
        draw(
            Array.from({length: n + 1}, (_, i) => {
                const t = a + ((b - a) * i) / n;
                return [x + r * Math.cos(t), y + r * Math.sin(t)];
            }),
            l,
        );
    };

    draw(
        [
            [-0.873, -0.924],
            [-0.873, 0.924],
            [0.873, 0.924],
            [0.873, -0.924],
            [-0.873, -0.924],
        ],
        0.036,
    );

    arc(-0.201, 0.582, 0.089, 0, Math.PI * 2, 10, 0.082);
    arc(-0.151, -0.246, 0.398, 1.838, 6.097, 17, 0.058);

    draw(
        [
            [-0.211, 0.419],
            [-0.142, 0.018],
            [0.286, 0.018],
            [0.504, -0.431],
            [0.697, -0.342],
        ],
        0.068,
    );

    draw([
        [-0.173, 0.232],
        [0.224, 0.232],
    ]);
};

export const placeAngledParkingSpaces = (roads, park, borders) => {
    const {PI} = Math;

    for (const r of roads) {
        if (!r.shoulders) {
            continue;
        }

        for (const bay of r.shoulders) {
            if ((bay.stop !== null && bay.stop !== undefined) || bay.openEnd) {
                continue;
            }

            const {side, start, end, empty, tilt, ramp: bayRamp, depth, wide = 0} = bay;

            if (tilt === null) {
                parallelSpaces(r, park, bay);
                continue;
            }

            const step = 2.736 / Math.cos(tilt);
            const n = Math.floor((end - start - 2 * bayRamp - 3.136) / step);
            const center = (start + end) * 0.5;
            const offset = side * (r.half + depth * 0.5 + (depth < 6 ? 0.265 : 0.3265));
            // three accessible bays by the school take the width of four standard spaces
            const last = wide ? n - 1 : n;

            for (let j = 0; j <= last; j++) {
                const extra = wide ? Math.max(0, j - last + wide) / wide : 0;
                const d = center + (j + extra - 0.5 * n) * step;
                const line = r.at(d, offset);
                const yaw = line.a + side * (PI * 0.5 - tilt);

                borders.push({
                    x: line.x,
                    z: line.z,
                    c: Math.cos(yaw),
                    s: Math.sin(yaw),
                    bay: true,
                    white: r.id === 571 || r.id === 1203 || r.id === 1219 || r.id === 1241,
                });

                if (j === last) {
                    continue;
                }

                if (j >= last - wide) {
                    const p = r.at(d + step * 0.5 * (1 + 1 / wide), offset);
                    borders.at(-1).access = p;
                    continue;
                }

                if (empty.includes(j)) {
                    continue;
                }

                const k = (j * 31 + r.id) * 0.91573;

                const spot = r.at(
                    d + step * 0.5 + Math.cos(k) * 0.073,
                    offset + side * 0.047 * Math.sin(k * 1.72),
                );

                const reversed = Math.sin(k) < -0.57;

                park(
                    spot.x,
                    spot.z,
                    yaw + (reversed ? PI : 0) + 0.032 * Math.sin(k * 0.376),
                    false,
                    0.014,
                    true,
                );
            }
        }
    }
};
