import {addParkingShoulder} from './kerbside-parking.js';

// stop id, distance along the direction of travel, extra paved width and the tapers
// on either side of the shelter. Some older kerbs have a second traced footway.
const widened = new Map([
    [15, [0, 3.98, 33.2, 28.661]],
    [16, [0, 4.244, 30.29, 30.55]],
    [28, [0, 2.523, 30.34, 26.895]],
    [29, [0, 4.146, 29.153, 27.788]],
    [443, [0, 3.126, 24.3, 24.64]],
    [446, [0, 3.216, 24.6, 24.42]],
    [479, [0, 4.064, 26.281, 26.319]],
    [480, [0, 4.12, 26.243, 26.514]],
    [485, [0, 3.687, 22.641, 26.35]],
    [486, [0, 3.763, 24.63, 23.14]],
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
    [792, [7.661, 3.105, 11.124, 10.321]],
    [799, [3.731, 3.018, 16.841, 25.337]],
]);

// some stops are on a short slip road or a parallel service drive
const pins = new Map([
    [838, [3134, 27.538, 1]],
    [846, [3132, 31.046, 1]],
    [4, [63, 573.3, -1]],
    [7, [3090, 22.11, -1]],
    [843, [3090, 32.14, 1]],
    [844, [3089, 1542.7, -1]],
    [845, [3089, 1634.6, 1]],
    [10, [3092, 25.9, 1]],
    [37, [3084, 204.36, 1]],
    [38, [3084, 192.093, -1]],
    [789, [3082, 28.1, 1]],
    [15, [43, 140.25, 1]],
    [16, [38, 439.53, 1]],
    [28, [279, 313.3, 1]],
    [29, [216, 49.16, 1]],
    [164, [594, 129.92, 1]],
    [443, [3079, 36.4, 1]],
    [446, [3079, 50.7, -1]],
    [479, [1719, 71.23, 1]],
    [480, [1424, 185.8, 1]],
    [485, [1760, 82.1, 1]],
    [486, [1762, 131.41, 1]],
    [174, [659, 12.954, 1]],
    [230, [787, 13.28, -1]],
    [246, [813, 23.528, 1]],
    [315, [1030, 21.588, 1]],
    [400, [1312, 73.216, 1]],
    [659, [2294, 3.35, 1]],
    [669, [2302, 14.646, 1]],
    [830, [1216, 121.288, -1]],
    [831, [1515, 467.784, -1]],
    [832, [2302, 297.16, -1]],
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
    [487, -6.701],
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

// each carriageway has its own shelter, bench and display case
const signOnly = new Set([
    7, 10, 17, 37, 38, 43, 44, 93, 174, 352, 536, 616, 659, 661, 769, 800, 804, 832, 838, 843, 844,
    845,
]);

const yellow = new Set([4, 5, 126]);
const blue = new Set([767, 775]);
const opaqueBlue = new Set([767]);

const arched = new Set([
    15, 16, 20, 26, 28, 29, 164, 394, 397, 400, 412, 413, 479, 480, 485, 486, 767, 775, 789, 823,
]);

const darkSteel = new Set([20, 26, 789]);

const silver = new Set([
    230, 233, 241, 246, 462, 487, 694, 742, 743, 749, 752, 755, 760, 774, 787, 791, 792, 799, 809,
]);

const sidePoster = new Set([
    2, 27, 92, 152, 173, 175, 206, 207, 236, 241, 253, 275, 280, 281, 365, 366, 383, 384, 408, 430,
    443, 446, 462, 490, 492, 519, 537, 540, 555, 561, 663, 669, 682, 831,
]);

const leftPost = new Set([462, 789]);
const wide = new Set([27, 230, 252, 302, 615]);

const bin = new Set([
    2, 15, 27, 28, 38, 49, 50, 72, 104, 105, 120, 121, 173, 174, 175, 207, 230, 233, 252, 253, 264,
    280, 281, 301, 302, 321, 337, 342, 365, 366, 384, 394, 397, 400, 412, 413, 443, 446, 479, 480,
    485, 486, 487, 490, 491, 519, 520, 538, 540, 555, 561, 562, 574, 581, 615, 618, 630, 638, 639,
    670, 682, 685, 687, 691, 694, 742, 743, 744, 747, 749, 751, 756, 757, 759, 762, 766, 767, 775,
    786, 787, 791, 792, 793, 802, 803, 807, 809, 831, 846,
]);

const shelter = item => {
    const single = signOnly.has(item);
    const hasYellowFrame = yellow.has(item);
    const hasBlueFrame = blue.has(item);
    const hasArchedRoof = hasYellowFrame || hasBlueFrame || arched.has(item);
    let span = 1.798;

    if (single) {
        span = 0.214;
    } else if (item === 789) {
        span = 3.463;
    } else if (item === 670) {
        span = 1.686;
    } else if (item === 49) {
        span = 1.647;
    } else if (item === 615 || item === 230) {
        span = 2.393;
    } else if (wide.has(item)) {
        span = 2.16;
    } else if (hasYellowFrame || hasBlueFrame) {
        span = 2.076;
    } else if (hasArchedRoof) {
        span = 2.081;
    }

    return {
        single,
        span,
        hasArchedRoof,
        hasYellowFrame,
        hasBlueFrame,
        hasBluePanels: opaqueBlue.has(item),
        hasPaleFrame: silver.has(item),
        hasDarkPanels: darkSteel.has(item),
        hasSidePoster: sidePoster.has(item),
        hasRightDisplay: item === 846,
        isLeftPost: leftPost.has(item),
        seatDepth: hasArchedRoof ? 0.313 : 0.187,
        canParkScooters: (!hasArchedRoof && !single) || hasBlueFrame || item === 479,
    };
};

const distances = new Map([
    [174, 6.615],
    [4, 7.654],
    [16, 3.638],
    [164, 3.266],
    [479, 4.146],
    [480, 3.668],
    [486, 3.28],
    [230, 9.831],
    [246, 1.743],
    [281, 1.831],
    [315, 1.733],
    [400, 3.412],
    [490, 2.144],
    [616, 2.091],
    [659, 4.274],
]);

export const prepareBusStopPlatforms = (plan, sides, items) => {
    const stops = new Map();

    for (const [item, [kind, x, z, name]] of items.entries()) {
        // the forest junction at 6 has no stop, the two nodes at the terminus share 809
        if (kind !== 3 || item === 6 || item === 810) {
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

        const stop = {
            item,
            name,
            hasTurnaroundPad:
                item === 4 || item === 10 || item === 230 || item === 174 || item === 175,
            road,
            side,
            d,
            depth,
            offset,
            ...shelter(item),
            bin: bin.has(item) && !signOnly.has(item),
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
            const a = 1.0328;

            Object.assign(stop.loc, {
                x: -3157.282,
                z: -1182.507,
                a,
                c: Math.cos(a),
                s: Math.sin(a),
            });
        }

        stops.set(item, stop);
    }

    return stops;
};
