import {addParkingShoulder} from './kerbside-parking.js';

// stop id, distance along the direction of travel, extra paved width and the tapers
// on either side of the shelter. Some older kerbs have a second traced footway.
const widened = new Map([
    [20, [0, 3.126, 24.733, 23.582]],
    [26, [-1.474, 3.041, 23.84, 20.47]],
    [27, [0.448, 2.875, 22.641, 23.762]],
    [50, [2.748, 2.948, 17.92, 22.443]],
    [104, [0, 3.284, 21.14, 21.312]],
    [105, [12.175, 3.237, 12.284, 26.813]],
    [121, [4.837, 2.85, 29.178, 27.82]],
    [152, [1.521, 2.926, 17.14, 23.64]],
    [241, [6.089, 3.282, 17.551, 25.13]],
    [242, [-1.827, 3.224, 23.315, 22.44]],
    [252, [2.523, 3.119, 16.829, 23.451]],
    [258, [0.713, 2.761, 23.785, 22.076, 1110]],
    [275, [-8.838, 3.286, 23.548, 17.738]],
    [301, [-2.405, 2.789, 24.488, 22.16]],
    [302, [0, 2.854, 24.264, 24.013, 1199]],
    [321, [3.356, 3.229, 17.126, 22.451, 1229]],
    [412, [0, 3.08, 24, 26]],
    [413, [0, 3.08, 24, 26]],
    [418, [0, 3.339, 24.769, 23.181]],
    [490, [0.53, 2.123, 21.001, 23.467, 1913]],
    [520, [0, 3.249, 20.112, 21.115]],
    [538, [0, 3.027, 21.735, 23.163]],
    [561, [-8.546, 2.937, 23.519, 17.126]],
    [572, [3.914, 3.271, 18.068, 25.837]],
    [742, [6.166, 3.162, 18.329, 24.137]],
    [752, [0, 3.201, 25.47, 23.779]],
    [760, [0.605, 3.117, 17.38, 23.719]],
    [775, [0, 3.166, 21.72, 24.113]],
    [786, [0, 3.296, 23.775, 25.181]],
    [787, [0, 3.18, 23.814, 23.825]],
    [792, [-3.197, 3.114, 25.866, 18.121]],
    [799, [3.731, 3.018, 16.841, 25.337]],
]);

// some stops are on a short slip road or a parallel service drive
const pins = new Map([
    [174, [645, 9.266, 1]],
    [230, [787, 13.28, -1]],
    [246, [813, 23.528, 1]],
    [315, [1030, 21.588, 1]],
    [400, [1312, 73.216, 1]],
    [659, [2294, 3.35, 1]],
    [669, [2302, 14.646, 1]],
    [828, [1216, 121.288, -1]],
    [829, [1515, 467.784, -1]],
    [830, [2302, 297.16, -1]],
]);

const short = new Map([
    [2, -15.58],
    [43, -16.658],
    [67, -1.318],
    [72, -19.462],
    [92, 5.104],
    [175, -11.474],
    [337, -9.6],
    [419, -9.495],
    [492, 16.874],
    [519, 2.695],
    [540, 6.818],
    [555, 16.126],
    [562, -12.739],
    [615, -7.176],
    [638, 7.745],
    [639, 15.238],
    [682, -5.511],
    [749, -10.217],
    [800, 18.144],
]);

const signOnly = new Set([93, 174, 536, 616, 659, 661, 769, 804, 830]);

const distances = new Map([
    [230, 9.831],
    [246, 1.743],
    [281, 1.831],
    [315, 1.733],
    [400, 3.412],
    [490, 2.144],
    [616, 2.091],
    [659, 4.274],
]);

const bin = new Set([
    15, 27, 28, 38, 49, 50, 72, 104, 105, 120, 121, 173, 174, 175, 207, 230, 233, 252, 253, 264,
    280, 281, 301, 302, 321, 337, 342, 365, 366, 384, 394, 397, 400, 412, 413, 479, 480, 485, 486,
    490, 491, 519, 520, 540, 555, 561, 562, 615, 618, 638, 639, 670, 682, 762, 829,
]);

export const prepareBusStopPlatforms = (plan, sides, items) => {
    const stops = new Map();

    for (const [item, [kind, x, z, name]] of items.entries()) {
        // node 810 is the bus position on the road, paired with platform 809
        if (kind !== 3 || item === 810) {
            continue;
        }

        let road;
        let d;
        let side;

        if (pins.has(item)) {
            const [id, dist, dir] = pins.get(item);
            road = plan.roads[id];
            d = dist;
            side = dir;
        } else {
            const p = plan.near(x * 0.1, z * 0.1, q => !q.local && q.rank > 0 && !q.rim && !q.link);

            if (!p || p.dist > 16) {
                continue;
            }

            ({road, d} = p);
            side = road.oneWay || p.r >= 0 ? 1 : -1;
        }

        const [shift, depth = 0, before, after, trace] = widened.get(item) ?? [
            short.get(item) || 0,
        ];

        d = Math.max(0, Math.min(road.length, d + shift * side));
        const offset = distances.get(item) ?? (signOnly.has(item) ? 1.147 : 2.396);

        let span;

        if (item === 670) {
            span = 1.686;
        } else if (item === 682) {
            span = 1.798;
        } else if (item === 49) {
            span = 1.647;
        } else if (item === 27) {
            span = 2.16;
        } else if (item === 615 || item === 230) {
            span = 2.393;
        } else {
            span = item % 3 ? 2.087 : 2.158;
        }

        const isChelyuskinskaya = item === 412 || item === 413;

        const stop = {
            item,
            name,
            road,
            side,
            d,
            depth,
            offset,
            single: signOnly.has(item),
            hasArchedRoof: isChelyuskinskaya,
            canParkScooters: !isChelyuskinskaya,
            bin: bin.has(item),
            span,
        };

        if (depth) {
            const start = Math.max(0, d - (side > 0 ? before : after));
            const end = Math.min(road.length, d + (side > 0 ? after : before));
            const ramp = Math.min(9.577, (end - start) * 0.252, d - start - 4.765, end - d - 4.765);
            stop.bay = {stop: item, side, start, end, depth, ramp, openEnd: item === 121};

            addParkingShoulder(
                road,
                stop.bay,
                trace === null || trace === undefined ? null : sides[trace][1],
            );
        }

        stop.loc = road.at(d, (road.half + depth + offset) * side);

        if (item === 230) {
            // the bakery wall runs at an angle to the bus turning circle
            const a = -Math.PI - 0.029;

            Object.assign(stop.loc, {
                x: -3131.668,
                z: -1316.161,
                a,
                c: Math.cos(a),
                s: Math.sin(a),
            });
        }

        if (item === 175) {
            // the glass shelter faces the southern kiosk row from the diagonal bus lay-by
            const a = 1.644;

            Object.assign(stop.loc, {
                x: -3152.116,
                z: -1182.058,
                a,
                c: Math.cos(a),
                s: Math.sin(a),
            });
        }

        stops.set(item, stop);
    }

    return stops;
};
