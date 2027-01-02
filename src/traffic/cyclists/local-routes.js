import {line} from '../../city/roads/network.js';
import {clamp, rect} from '../../core/planar.js';

const smooth = x => x * x * (3 - 2 * x);

// a narrow pavement widens into a turning pocket at either end of the run
const createVergePath = (cityData, id, side, start, finish, vy = 1.546) => {
    // the entrance walk is narrower than a public cycle lane
    if (id === -2566) {
        const b = cityData.architecture[-id];

        const c = -b.c,
            s = -b.s;

        const at = (d, q) => {
            const blend = smooth(clamp((Math.min(d - start, finish - d) - 0.73) / 4.199, 0, 1));

            const x = d - b.w * 0.5,
                z = b.l * 0.5 + 3.038 + (1 - 0.867 * blend) * q;

            return {x: b.x + x * c - z * s, z: b.z + x * s + z * c};
        };

        return {r: 1.04, split: 1.04, side: 1, at, turn: 0.614, floor: () => -0.025};
    }

    if (!side) {
        const points = cityData.plan.sides[id][1];
        const list = [{x: points[0] * 0.1, z: points[1] * 0.1}];

        // a distant corner must not pull the sideways offset out of square at a hairpin
        for (let i = 2; i < points.length; i += 2) {
            const p = list.at(-1),
                x = points[i] * 0.1 - p.x,
                z = points[i + 1] * 0.1 - p.z;

            const n = Math.ceil(Math.hypot(x, z) * 0.4);

            for (let j = 1; j <= n; j++) {
                list.push({x: p.x + (x * j) / n, z: p.z + (z * j) / n});
            }
        }

        const path = line(list);

        const floor = (x, z) => {
            const lane = id === 499 || id === 611 ? cityData.greenway.lines.get(id) : null;
            const base = lane ? lane.surface + 0.003 : -0.059;

            // some of the red cycle strips share the raised pavement beside the road
            if (id !== 599 && id !== 495 && id !== 1910 && id !== 2343) {
                return base;
            }

            if (!cityData.street(x, z, -0.022)) {
                return base;
            }

            return 0.069 - (cityData.kerbs?.drop(x, z) || 0);
        };

        return {
            r: 1.28,
            split: 1.28,
            side: 1,
            at: (d, q) => path.at(d, vy + q),
            turn: 0.614,
            floor,
        };
    }

    const road = cityData.plan.roads[id];
    // у южного края стоянки ТЦ «Болшево» нужно развернуться за отбойником
    const turnaround = id === 2268 ? 3.038 : 1.588;

    const at = (d, q) => {
        const edge = Math.min(d - start, finish - d);
        const t = smooth(clamp((edge - 2.016) / 6.553, 0, 1));
        const shift = road.layBy?.(d, side) || 0;
        const centre = road.half + shift + turnaround + (vy - turnaround) * t;
        return road.at(d, centre * side + q * (1 - 0.921 * t));
    };

    const floor = (x, z) => 0.069 - (cityData.kerbs?.drop(x, z) || 0);
    return {r: 1.15, split: 1.15, side, at, turn: 0.614, floor};
};

const area = t => t * t * t * (1 - 0.5 * t);

// integrate the approach and departure speeds to stop at the exact doorway
const pauseAtDoor = (path, portion, hold) => {
    if (hold <= 0) {
        return path;
    }

    const stop = path.time * portion;

    const brake = 1.869;
    const pull = 2.187;
    const start = stop - brake * 0.5;
    const resume = stop + brake * 0.5 + hold;
    const extra = hold + (brake + pull) * 0.5;
    const time = path.time + extra;

    const at = (t, p) => {
        const cycle = Math.floor(t / time),
            s = t - cycle * time;

        let now = s,
            surge = 1;

        if (s >= resume + pull) {
            now -= extra;
        } else if (s >= resume) {
            const u = (s - resume) / pull;
            surge = smooth(u);
            now = stop + pull * area(u);
        } else if (s >= start + brake) {
            surge = 0;
            now = stop;
        } else if (s >= start) {
            const u = (s - start) / brake;
            surge = 1 - smooth(u);
            now = s - brake * area(u);
        }

        path.at(cycle * path.time + now, p);
        p.surge = surge;
        return p;
    };

    return {...path, at, time};
};

// street, kerb, start and end in metres, offset, rider. Leave driveways and bus bays clear
const verges = [
    [2, -1, 6.96, 638.62, 1.704, 1],
    [16, 1, 6.96, 444.49, 1.704, 1],
    [56, 1, 22.7, 388.52, 1.704, 0],
    [73, 1, 14.93, 225.38, 1.704, 0],
    [73, -1, 820.24, 976.18, 1.704, 1],
    [109, -1, 6.96, 120.92, 1.704, 1],
    [217, 1, 6.96, 128.5, 1.704, 0],
    [220, 1, 56.51, 227.03, 1.704, 2],
    [220, 1, 305.85, 466.16, 1.704, 1],
    [234, 1, 6.96, 62.04, 1.704, 1],
    [281, -1, 21.53, 136.08, 1.704, 3],
    [284, -1, 6.96, 122.09, 1.704, 1],
    [326, 1, 348.6, 478.88, 1.704, 4],
    [330, 1, 55.93, 155.9, 1.704, 4],
    [341, 1, 92.85, 255.75, 1.704, 0],
    [383, 1, 6.96, 135.49, 1.704, 3],
    [439, 1, 370.94, 501.19, 1.704, 1],
    [450, -1, 6.96, 122.67, 1.704, 5],
    [450, -1, 186.91, 340.81, 1.704, 2],
    [455, -1, 105.06, 173.37, 1.704, 4],
    [505, -1, 316.93, 537.86, 1.704, 3],
    [517, 1, 80.61, 174.65, 1.612, 3],
    [521, -1, 14.35, 94.2, 1.704, 1],
    [572, 1, 6.96, 91.19, 1.704, 1],
    [580, 1, 10.65, 149.64, 1.704, 1],
    [580, -1, 222.67, 304.25, 1.704, 0],
    [593, 1, 6.96, 472.47, 1.704, 0],
    [644, -1, 16.04, 216.16, 1.849, 0],
    [740, -1, 31.05, 224.27, 1.704, 2],
    [740, -1, 247.16, 372.19, 1.704, 1],
    [753, 1, 64.68, 222.36, 1.704, 0],
    [754, -1, 90.14, 130.93, 1.704, 5],
    [762, -1, 125.89, 317.97, 1.704, 3],
    [844, -1, 18.96, 765.93, 1.849, 1],
    [849, -1, 16.04, 204.5, 1.849, 2],
    [850, 1, 63.51, 190.88, 1.704, 3],
    [861, 1, 6.96, 895.14, 1.704, 5],
    [902, -1, 14.35, 74.38, 1.704, 1],
    [915, 1, 173.7, 326.14, 1.704, 3],
    [946, 1, 12.21, 199.04, 1.704, 1],
    [981, 1, 6.96, 52.71, 1.704, 2],
    [982, 1, 10.65, 70.36, 1.704, 4],
    [994, 1, 41.36, 193.79, 1.704, 1],
    [1093, 1, 32.03, 182.72, 1.704, 2],
    [1093, 1, 235.69, 308.22, 1.704, 0],
    [1102, -1, 6.96, 265.65, 1.704, 1],
    [1104, 1, 135.8, 385.6, 1.704, 0],
    [1104, -1, 689.07, 807.11, 1.704, 1],
    [1111, 1, 8.71, 63.04, 1.849, 2],
    [1182, 1, 6.96, 81.28, 1.704, 3],
    [1203, 1, 71.5, 124, 1.874, 4],
    [1204, -1, 346.66, 535.53, 1.704, 3],
    [1205, 1, 122.59, 273.82, 1.704, 4],
    [1216, 1, 6.96, 120.92, 1.704, 1],
    [1216, -1, 266, 376.43, 1.704, 4],
    [1230, -1, 189.44, 296.99, 1.704, 0],
    [1242, 1, 230.83, 409.35, 1.849, 5],
    [1242, 1, 437.22, 588.75, 1.704, 2],
    [1428, 1, 6.96, 205.45, 1.704, 1],
    [1430, 1, 18.04, 272.18, 1.704, 1],
    [1444, 1, 14.35, 135.59, 1.704, 0],
    [1492, -1, 26.2, 126.75, 1.704, 5],
    [1492, 1, 470.45, 686.43, 1.704, 2],
    [1492, 1, 842.4, 1053.72, 1.704, 0],
    [1492, -1, 1319.29, 1513.12, 1.704, 0],
    [1545, 1, 100.24, 168.73, 1.704, 2],
    [1549, 1, 6.96, 85.36, 1.704, 5],
    [1605, 1, 561.39, 677.69, 1.704, 5],
    [1625, 1, 6.96, 198.46, 1.704, 0],
    [1632, 1, 14.35, 125.1, 1.704, 4],
    [1709, 1, 181.28, 354.12, 1.704, 3],
    [1709, -1, 659.92, 782.62, 1.704, 2],
    [1716, -1, 203.04, 377.6, 1.704, 0],
    [1809, 1, 7.77, 183.7, 1.704, 0],
    [1826, 1, 49.32, 133.26, 1.704, 1],
    [1830, 1, 165.73, 262.75, 1.704, 1],
    [1830, 1, 363.3, 603.8, 1.704, 1],
    [1836, -1, 271.64, 430.49, 1.704, 5],
    [1986, 1, 6.96, 55.62, 1.704, 0],
    [2018, 1, 285.63, 415.92, 1.704, 5],
    [2018, 1, 520.98, 641.64, 1.704, 0],
    [2023, 1, 339.27, 568.08, 1.704, 1],
    [2023, -1, 764.47, 991.5, 1.704, 2],
    [2023, 1, 1052.86, 1159.83, 1.704, 4],
    [2051, 1, 323.72, 551.92, 1.704, 1],
    [2055, 1, 6.96, 57.37, 1.704, 5],
    [2133, 1, 14.35, 76.71, 1.704, 3],
    [2221, 1, 8.13, 211.28, 1.704, 5],
    [2230, -1, 6.96, 101.68, 1.704, 5],
    [2230, -1, 716.27, 802.55, 1.704, 0],
    // на Гражданской непрерывный тротуар начинается за въездами к домам 27 и 27А
    [2233, -1, 173.751, 254.351, 1.849, 0],
    [2233, 1, 296.52, 521.54, 1.704, 1],
    [2245, 1, 6.96, 239.27, 1.704, 2],
    [2245, 1, 261.34, 366.52, 1.704, 0],
    [2251, 1, 6.96, 143.07, 1.704, 1],
    [2268, 1, 276.836, 358.822, 1.956, 1],
    [2302, -1, 5.348, 208.508, 1.704, 1],
    [2362, -1, 6.96, 125.58, 1.704, 1],
    [2367, 1, 191.19, 503.95, 1.704, 3],
    [2421, -1, 107.24, 313.89, 1.704, 3],
    [2437, -1, 24.45, 142.28, 1.704, 2],
    [2524, -1, 6.96, 197.29, 1.704, 5],
    [2556, 1, 16.87, 95.85, 1.704, 3],
    [2644, 1, 141.63, 227.03, 1.704, 4],
    [2662, -1, 287.38, 487.04, 1.704, 0],
    [2684, -1, 19.21, 216.79, 1.704, 3],
    [2684, -1, 412.15, 579.16, 1.704, 2],
    [2719, -1, 527.19, 693.58, 1.704, 1],
    [2786, -1, 111.9, 329.05, 1.704, 3],
    [2862, 1, 266.98, 438.66, 1.704, 0],
    [2862, -1, 743.87, 858.41, 1.704, 3],
    [2862, 1, 1051.11, 1201.8, 1.704, 1],
    [2913, -1, 126.47, 303.98, 1.704, 0],
    [2949, -1, 6.96, 89.44, 1.704, 4],
    [2951, 1, 6.96, 145.41, 1.704, 1],
    [3046, -1, 6.96, 109.26, 1.704, 1],
    [3048, -1, 6.96, 109.1, 1.849, 3],
    [3049, -1, 6.96, 541.26, 1.704, 2],
    [3055, 1, 6.96, 320.89, 1.704, 0],
];

// separate paths run along the landscaped median, through the squares and past the DK
const paths = [
    [499, 11, 676, 19.337, [2, 1, 0, 3, 0, 0, 1, 0, 0]],
    [599, 5, 269.47, 2.733, [1, 5]],
    [599, 396, 488, 14.209, [0]],
    [611, 10, 78, 10.837, [1]],
    [775, 145.25, 309.947, 21.446, [0]],
    [813, 11, 68, 35.034, [0]],
    [495, 23, 665, 148.66, [0, 4, 0, 1]],
    [1358, 12, 513, 6.907, [1, 5, 0, 1]],
    [1473, 12, 603, 26.103, [0, 1, 3, 0, 1]],
    [1910, 740, 1134, 103.728, [2, 1, 0]],
    [2175, 46.23, 130.489, 16.847, [1]],
    [2193, 19, 411, 58.218, [0, 4, 1]],
    [2343, 18, 446, 124.572, [3, 0]],
    [-2566, 2.669, 55.146, 1.93, [5]],
    [1211, 68, 138, 4.573, [2]],
    [1085, 91, 157, 2.862, [1]],
    [1097, 201, 253, 17.465, [4]],
];

// share the middle with walkers on broad paths, allow room for handlebars at both ends
const allowance = (way, start, finish, narrow) => {
    const n = Math.ceil((finish - start) / 4.92),
        strips = [];

    let p = way.at(start - 1.561, 0);

    for (let i = 1; i <= n; i++) {
        const d = start + ((finish - start) * i) / n;

        const q = way.at(i === n ? finish + 1.561 : d, 0),
            x = q.x - p.x,
            z = q.z - p.z;

        const inner = Math.min(i - 1, n - i);
        let w;

        if (inner === 0) {
            w = 1.927;
        } else {
            w = !narrow || inner === 1 ? 1.522 : 0.42;
        }

        strips.push(
            rect(
                (q.x + p.x) * 0.5,
                (q.z + p.z) * 0.5,
                w,
                Math.hypot(x, z) + 0.137,
                Math.atan2(x, -z),
            ),
        );

        p = q;
    }

    return strips;
};

export const buildLocalCyclistRoutes = function* (data, course) {
    const run = (id, side, a, b, vy, kinds, offset) => {
        const way = createVergePath(data, id, side, a, b, vy);
        const k = Math.floor((Math.abs(id) * 1987 + a * 539.1 + (side + 1) * 31) % 51_037);
        const speed = id === -2566 ? 3.124 : (side ? 4.697 : 5.442) + 0.107 * (k % 11);
        const route = course(way, a, b, speed);
        const delivery = kinds.length === 1 && kinds[0] > 1;
        const hold = delivery ? 5.819 + (k % 17) * 0.41 : 0;
        let stop;

        if (id === -2566) {
            stop = 0.19614;
        } else {
            stop = id === 1111 ? 0.687 : 0.221 + (k % 27) * 0.008;
        }

        const path = pauseAtDoor(route, stop, hold);
        const t = offset ?? (id === 1111 ? 5.266 : (k * 0.47196) % path.time);
        const reserve = allowance(way, a, b, Boolean(side));
        return {path, k, t, kinds, reserve};
    };

    for (const [id, side, a, b, vy, kind] of verges) {
        yield run(id, side, a, b, vy, [kind]);
    }

    for (const [id, a, b, t, kinds] of paths) {
        yield run(id, 0, a, b, 0, kinds, t);
    }
};
