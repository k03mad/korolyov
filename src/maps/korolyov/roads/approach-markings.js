import {drawMozzhorinaMarkings} from '../landmarks/squares/mozzhorina-plan.js';
import {drawNorthForecourtMarkings} from '../railway/podlipki-dachnye/north-forecourt-plan.js';
import {drawSouthForecourtMarkings} from '../railway/podlipki-dachnye/south-forecourt-plan.js';
import {drawDzerzhinskogoMarkings} from '../streets/dzerzhinskogo/street-plan.js';

// lines on the short islands where two surveys meet or one road forks
const chalk = [0.979, 0.954, 0.878];

const brushFollow = (road, side, start, end) => {
    const pts = [];
    const n = Math.max(2, Math.ceil(Math.abs(end - start) * 0.676));

    for (let i = 0; i <= n; i++) {
        const p = road.at(start + ((end - start) * i) / n, side);
        pts.push([p.x, p.z]);
    }

    return pts;
};

// bisect corners so both edges of an acute chevron meet at the same vertex
const normal = (dx, dz, span, x, z, next) => {
    const c = -dz / span,
        s = dx / span;

    if (!next) {
        return {c, s};
    }

    const u = next[0] - x,
        v = next[1] - z;

    const d = Math.hypot(u, v);

    if (d < 0.002) {
        return {c, s};
    }

    const sum = d - c * v + s * u;

    if (sum < 0.159 * d) {
        return {c, s};
    }

    return {c: (d * c - v) / sum, s: (d * s + u) / sum};
};

const brush = (markings, strip) => {
    const stroke = (points, width = 0.147, lift = 0.038, ink = chalk) => {
        let prev = null;

        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1],
                [u, v] = points[i];

            const dx = u - x,
                dz = v - z;

            const length = Math.hypot(dx, dz);

            if (length < 0.002) {
                continue;
            }

            const count = Math.ceil(length / 1.76);
            let a = prev || {x, z, c: -dz / length, s: dx / length};

            for (let j = 1; j <= count; j++) {
                const b =
                    j === count
                        ? {x: u, z: v, ...normal(dx, dz, length, u, v, points[i + 1])}
                        : {
                              x: x + (j * dx) / count,
                              z: z + (j * dz) / count,
                              c: -dz / length,
                              s: dx / length,
                          };

                strip(markings, a, b, -width * 0.5, width * 0.5, lift, lift, ink);
                a = b;
            }

            prev = a;
        }
    };

    return {stroke, follow: brushFollow};
};

const university = (roads, {stroke, follow}) => {
    const east = roads[333];
    const west = roads[336];
    const single = roads[450];
    const last = east.length;
    // connect the outer edge lines and draw the centre through the mouth of the fork
    stroke([...follow(east, 3.55, last - 43, last - 1), ...follow(single, 3.78, 0, 24.53)]);

    stroke([
        ...follow(west, 5.25, 43, 9.43),
        [-3300.17, 18.42],
        [-3297.65, 19.97],
        [-3295.58, 21.22],
        [-3293.82, 22.26],
        [-3292.39, 22.82],
        ...follow(single, -3.78, 5, 24.53),
    ]);

    stroke([
        ...follow(west, -5.25, 43, 33),
        [-3324.52, 20.72],
        [-3319.63, 21.63],
        [-3313.28, 23.1],
        [-3306.18, 24.484],
        [-3300.23, 25.54],
        [-3296.49, 26.111],
        [-3290.62, 26.989],
        [-3286.11, 27.635],
    ]);

    stroke([
        ...follow(east, -3.55, last - 43, last - 34),
        [-3324.57, 21.42],
        [-3319.64, 22.326],
        [-3313.29, 23.729],
        [-3306.17, 25.043],
        [-3300.26, 25.987],
        [-3296.47, 26.514],
        [-3290.64, 27.231],
        ...follow(single, 0, 10.38, 24.52),
    ]);

    for (const [road, side, min, max] of [
        [east, 0, last - 44, last - 23],
        [west, 1.75, 16, 44],
        [west, -1.75, 23, 44],
    ]) {
        const lo = road === east ? min - 1.144 : Math.ceil((min - 3.72) / 8.5) * 8.5 + 3.72;

        for (let d = lo; d < max; d += 8.5) {
            stroke(follow(road, side, d - 1.414, d + 1.414));
        }
    }
};

const pin = (x, z) => [x - 2731, z + 95];

// lane transitions on both sides of the new island and the westbound bus lane
const chaikovsky = (roads, {stroke, follow}) => {
    const narrow = roads[450];
    const wide = roads[521];
    const main = roads[517];
    const slip = roads[506];

    const {length} = narrow;

    for (const s of [-1, 1]) {
        const side = s * wide.stripe * 2;
        const verge = follow(narrow, s * 3.78, 389.62, 405);

        for (let d = 406; d < length; d++) {
            const gap = narrow.layBy(d, s),
                offset = 3.78 + gap * 0.825;

            const p = narrow.at(d, s * offset);
            verge.push([p.x, p.z]);
        }

        stroke([...verge, ...follow(wide, side, 0, 9.082)]);
        const start = s < 0 ? 422 : 450;

        for (let d = length - 1; d > start; d -= 8.5) {
            stroke(follow(narrow, s * wide.stripe, d - 2.838, d));
        }

        stroke(follow(wide, s * wide.stripe, 4.18, 7.16));
        stroke([...follow(narrow, 0.154 * s, 446, length), ...follow(wide, 0.154 * s, 0, 11)]);
        // separation and lane markers continue east past the two mouths of the fork
        stroke([...follow(wide, 0.154 * s, 115, wide.length), ...follow(main, 0.154 * s, 0, 18.3)]);

        for (const d of [119.38, 127.88, 136.38, 144.88]) {
            stroke(follow(wide, wide.stripe * s, d - 2.839, d));
        }

        for (const d of [3.72, 12.22]) {
            stroke(follow(main, main.stripe * s, d - 1.42, d + 1.42));
        }
    }

    stroke(follow(narrow, 0, 389.37, 446.113));

    stroke([
        ...follow(wide, wide.stripe * 2, 115, wide.length),
        ...follow(main, main.stripe * 2, 0, 18.357),
    ]);

    stroke([
        ...follow(wide, -wide.stripe * 2, 115, 135),
        pin(22.348, -16.766),
        pin(24.346, -17.937),
    ]);

    stroke([pin(24.346, -17.937), pin(22.843, -17.198), ...follow(slip, -1.911, 12, 30.2)]);

    stroke([
        ...follow(main, -main.stripe * 2, 18.357, 0),
        pin(28.439, -20.8),
        pin(26.321, -20.483),
        ...follow(slip, 1.888, 8, 28.735),
    ]);
};

export const paintJunctionApproaches = (plan, markings, strip) => {
    const tools = brush(markings, strip);
    university(plan.roads, tools);
    drawDzerzhinskogoMarkings(plan.roads, tools);
    chaikovsky(plan.roads, tools);
    drawMozzhorinaMarkings(plan.roads, tools);
    drawNorthForecourtMarkings(tools);
    drawSouthForecourtMarkings(tools);
    // the painted crossing lies between the first two houses, at the end of the forecourt
    const road = plan.roads[520];
    const at = d => road.at(d);
    const start = 33.431;

    for (let i = 0; i < 13; i++) {
        const s = start + i * 0.479;

        strip(
            markings,
            at(s),
            at(s + 0.478),
            -2.788,
            2.869,
            0.023,
            0.023,
            i % 2 ? [0.882, 0.152, 0.096] : [1.096, 1.009, 0.901],
        );
    }
};
