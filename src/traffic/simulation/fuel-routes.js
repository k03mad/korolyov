import {angle, clamp} from '../../core/planar.js';

import {vector, lanes} from './lane-geometry.js';

// centre lines in the local station frame, with a circular fillet at each change of direction
export const deliveries = [
    {
        site: 7,
        approach: [[850, 22, 1]],
        entry: [850, 179, 1],
        exit: [844, 19, 1],
        stop: [-14.47, -13.04],
        corners: [
            [18.216, -30.16, 9.82],
            [1.18, -13.04, 10.51],
            [-32.61, -13.04, 7.78],
            [-32.61, -0.555, 8.47],
            [-41.92, 10.24, 9.64],
            [-42.468, 37.428, 8.14],
        ],
        side: -1,
        wait: 24.65,
    },
    {
        site: 6,
        approach: [
            [797, 52, -1],
            [796, 17, -1],
            [795, 119, -1],
        ],
        entry: [795, 86, -1],
        exit: [592, 24, -1],
        stop: [0.256, 9.226],
        corners: [
            [35.71, 32.426, 9.63],
            [12.673, 9.226, 9.91],
            [-10.384, 9.226, 8.637],
            [-24.041, 33.276, 8.45],
        ],
        side: 1,
        wait: 26.41,
    },
    {
        site: 3,
        approach: [
            [848, 253, 1],
            [848, 318, 1],
            [984, 8, 1],
        ],
        entry: [984, 20, 1],
        exit: [983, 64, 1],
        stop: [1.746, -14.456],
        corners: [
            [-32.095, 41.588, 7.963],
            [-13.586, 38.116, 11.02],
            [31.304, 32.11, 9.858],
            [26.669, -14.456, 9.163],
            [-21.365, -14.456, 8.562],
            [-23.685, -54.729, 7.752],
            [-38.876, -55.852, 7.539],
        ],
        side: -1,
        wait: 23.64,
    },
];

const roadPose = (plan, [id, d, dir]) => {
    const edge = plan.links.find(
        e => e.road.id === id && dir === e.dir && dir * (d - e.start) >= 0 && dir * (e.end - d) > 0,
    );

    const lane = lanes(edge.road, dir) - 1,
        t = (d - edge.start) * dir;

    return {edge, lane, t, p: vector(edge, t, lane)};
};

export const buildStationRoute = (cityData, recipe) => {
    const {f} = cityData.stations[recipe.site];

    const enter = roadPose(cityData.plan, recipe.entry),
        leave = roadPose(cityData.plan, recipe.exit);

    const legs = recipe.approach.map(r => roadPose(cityData.plan, r));

    for (let i = 1; i < legs.length; i++) {
        legs[i - 1].next = legs[i];
    }

    const points = [
        f.local(enter.p.x, enter.p.z),
        ...recipe.corners,
        f.local(leave.p.x, leave.p.z),
    ];

    const path = [];
    let length = 0;
    let stop = 0;
    let best = Infinity;

    const line = (a, b) => {
        const dx = b[0] - a[0],
            dz = b[1] - a[1];

        const len = Math.hypot(dx, dz);

        if (len < 0.001) {
            return;
        }

        const u = clamp(
            ((recipe.stop[0] - a[0]) * dx + (recipe.stop[1] - a[1]) * dz) / (len * len),
            0,
            1,
        );

        const gap = Math.hypot(a[0] + u * dx - recipe.stop[0], a[1] + u * dz - recipe.stop[1]);

        if (gap < best) {
            best = gap;
            stop = length + u * len;
        }

        const [x, z] = f.at(a[0], a[1]);
        const heading = f.a + Math.atan2(dx, -dz);
        path.push({x, z, heading, start: length, curvature: 0});
        length += len;
    };

    let end = points[0];

    for (let i = 1; i < points.length - 1; i++) {
        const [x, z, r] = points[i],
            a = points[i - 1],
            b = points[i + 1];

        const yaw = Math.atan2(x - a[0], a[1] - z);
        const next = Math.atan2(b[0] - x, z - b[1]);
        const turn = angle(next - yaw);
        const sign = Math.sign(turn);
        const cut = Math.tan(Math.abs(turn) * 0.5) * r;
        const start = [x - cut * Math.sin(yaw), z + cut * Math.cos(yaw)];
        line(end, start);
        const [u, v] = f.at(...start);
        path.push({x: u, z: v, heading: f.a + yaw, start: length, curvature: sign / r});
        length += Math.abs(turn) * r;
        end = [x + cut * Math.sin(next), z - cut * Math.cos(next)];
    }

    line(end, points.at(-1));
    const wait = length - recipe.wait;

    const at = (t, out) => {
        let i = 0;

        while (i + 1 < path.length && path[i + 1].start <= t) {
            i++;
        }

        const {x, z, heading: a, start, curvature: k} = path[i],
            d = t - start;

        out.a = angle(a + k * d);
        out.c = Math.cos(out.a);
        out.s = Math.sin(out.a);
        out.x = x + (k ? (Math.cos(a) - out.c) / k : d * out.s);
        out.z = z + (k ? (Math.sin(a) - out.s) / k : -d * out.c);
        return out;
    };

    const stand = at(stop, {});
    return {recipe, f, enter, leave, legs, at, length, stop, wait, stand};
};
