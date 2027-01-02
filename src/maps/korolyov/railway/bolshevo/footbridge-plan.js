// the centre of the island landing is the origin. Positive z points to Tsvetaevoy Street
export const bolshevoFootbridgePosition = [-324.04, -1352.12, -0.026];
export const BOLSHEVO_WALKWAY_HEIGHT = 9.117;
export const bolshevoFootbridgeLandings = [-29.239, 0, 27.982, 54.319];
const width = 2.731;
const half = width * 0.5;
const edge = 1.589;
const {PI} = Math;

const length = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);

const between = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// keep the collision envelope, pedestrian paths and the concrete stairs on the same centreline
const crossingLayout = ground => {
    const high = BOLSHEVO_WALKWAY_HEIGHT;
    const south = bolshevoFootbridgeLandings.at(-1);
    const north = bolshevoFootbridgeLandings[0];
    const street = [-9.276, ground(-9.276, 58.589) + 0.038, 58.589];
    const avenue = [-29.691, ground(-29.691, -36.874) + 0.042, -36.874];
    const left = [-28.219, ground(-28.219, -0.404) + 1.296, -0.404];
    const right = [33.397, ground(33.397, 0.568) + 1.296, 0.568];
    const y = street[1] + 3.327;
    const v = avenue[1] + 1.914;
    const flights = [];
    const supports = [];
    const turns = [];
    const links = [];

    const run = (begin, end, count, groups, rests) => {
        const len = length(begin, end);
        const tread = (len - rests.reduce((a, b) => a + b, 0)) / count;

        let d = 0,
            n = 0;

        const points = [begin];

        const add = (addRun, steps) => {
            if (addRun <= 0) {
                return;
            }

            d += addRun;
            n += steps;
            const next = between(begin, end, d / len);
            next[1] = begin[1] + ((end[1] - begin[1]) * n) / count;
            flights.push({a: points.at(-1), b: next, count: steps});
            points.push(next);
        };

        for (let i = 0; i < groups.length; i++) {
            const gap = rests[i] || 0;

            if (i > 0 && gap > 1.8) {
                const [x, , z] = between(begin, end, (d + gap * 0.5) / len);
                const height = begin[1] + ((end[1] - begin[1]) * n) / count;

                if (height > 2.368) {
                    supports.push([x, height, z, Math.atan2(end[2] - begin[2], end[0] - begin[0])]);
                }
            }

            add(gap, 0);
            add(groups[i] * tread, groups[i]);
        }

        add(rests[groups.length] || 0, 0);
        return points;
    };

    const a = [-22.588, y, 58.473],
        b = [-22.545, y, 54.142],
        c = [-29.433, v, -28.345];

    const front = run(street, [a[0] + half, y, a[2]], 21, [10, 11], [1.087, 2.067, 1.479]);
    const back = run(avenue, [c[0], v, c[2] - half], 12, [12], [1.082, 1.456]);

    const streetWalk = run(
        [b[0] + half, y, b[2]],
        [-edge, high, south],
        35,
        [11, 12, 12],
        [1.284, 2.886, 2.113, 0.978],
    );

    const avenueWalk = run(
        [c[0] + half, v, c[2]],
        [-edge, high, north],
        46,
        [11, 12, 11, 12],
        [1.143, 2.613, 2.421, 2.414, 1.629],
    );

    const toWest = run(
        left,
        [-edge, high, 0],
        49,
        [12, 12, 12, 13],
        [1.866, 2.514, 2.368, 2.017, 1.184],
    );

    const toEast = run(
        right,
        [edge, high, 0],
        48,
        [12, 12, 12, 12],
        [3.287, 3.319, 3.194, 3.622, 1.642],
    );

    turns.push([a, b], [c]);
    supports.push([a[0], y, a[2], 0], [b[0], y, b[2], 0], [c[0], v, c[2], 0]);

    for (const z of bolshevoFootbridgeLandings) {
        supports.push([0, high, z, PI * 0.5]);
    }

    for (const [end, x, z] of [
        [left, -39.836, -0.396],
        [right, 39.273, 1.368],
    ]) {
        links.push([end, [x, ground(x, z) + 1.299, z]]);
    }

    const upSouth = [...front, a, b, ...streetWalk, [0, high, south], [0, high, 0]];
    const upNorth = [...back, c, ...avenueWalk, [0, high, north], [0, high, 0]];
    const downWest = [links[0][1], ...toWest];
    const downEast = [links[1][1], ...toEast];
    const downNorth = upNorth.slice(0, -1);
    downWest.reverse();
    downEast.reverse();
    downNorth.reverse();

    const paths = [
        [...upSouth, ...downEast],
        [...upNorth, ...downWest],
        [...upSouth, ...downNorth],
        [...upSouth, ...downWest],
        [...upNorth, ...downEast],
    ];

    return {flights, supports, turns, links, paths, width, edge};
};

export const prepareBolshevoFootbridgeFootings = (cityData, {frame, block, glow, pave}) => {
    const f = frame(...bolshevoFootbridgePosition),
        origin = cityData.land(f.x, f.z);

    const ground = (x, z) => cityData.land(...f.at(x, z)) - origin;
    const layout = crossingLayout(ground);
    cityData.bolshevoWalk = {f, layout, origin};

    // пролёт и оба спуска на островную платформу уже входят в объёмную модель
    for (const id of [2249, 2251, 2252, 2253, 2254]) {
        cityData.yardPaths.add(id);
    }

    const shelter = (x, z, w, d, cap, a = 0) => {
        const [u, v] = f.at(x, z);
        const c = Math.cos(f.a + a);
        const s = Math.sin(f.a + a);
        const r = Math.hypot(w, d) * 0.5 + 3;

        cityData.roofs.add(
            {
                x: u,
                z: v,
                s,
                c,
                a: f.a + a,
                left: -w * 0.5,
                right: w * 0.5,
                half: d * 0.5,
                cap: cap + origin,
                overpass: true,
            },
            u,
            v,
            r,
            r,
        );
    };

    const back = bolshevoFootbridgeLandings[0] - half,
        front = bolshevoFootbridgeLandings.at(-1) + half;

    shelter(0, (front + back) * 0.5, edge * 2, front - back, BOLSHEVO_WALKWAY_HEIGHT - 1.071);

    for (const [x, h, z, a] of layout.supports) {
        for (const s of [-1, 1]) {
            const u = x - 0.821 * s * Math.sin(a),
                v = z + 0.821 * s * Math.cos(a);

            block(f, u, v, 0.646, 0.579, h - ground(u, v), 'wall', a);
        }
    }

    for (const {
        a: [x, h, z],
        b: [u, k, v],
    } of layout.flights) {
        const a = Math.atan2(v - z, u - x),
            l = Math.hypot(u - x, v - z);

        const midX = (x + u) * 0.5,
            midZ = (z + v) * 0.5;

        if (h - ground(x, z) < 3.081) {
            block(f, midX, midZ, l + 0.026, width, k - ground(u, v) + 1.186, 'wall', a);
        } else {
            shelter(midX, midZ, l, width, h - 0.56, a);
        }
    }

    for (const group of layout.turns) {
        const [x, y, z] = group[0];
        const v = group.at(-1)[2];
        const depth = z - v + width;
        block(f, x, (z + v) * 0.5, width, depth, y - ground(x, z), 'wall');
    }

    for (const z of [-28, -12, 1, 13, 28, 42, 53]) {
        glow(f, 0.61, z, BOLSHEVO_WALKWAY_HEIGHT + 2.855, 0xe2_ef_f8);
    }

    for (const [x, z, r] of [
        [-21.964, 55.947, 4.994],
        [-28.841, -29.111, 3.634],
        [-1.987, 53.263, 7.89],
        [-2.138, -30.796, 7.886],
    ]) {
        glow(f, x, z, r, 0xff_e7_c7);
    }

    block(f, -4.949, 52.13, 3.912, 0.721, 0.888, 'rail');
    pave(f, -25.362, 50.92, 1.749, 61.86);
    pave(f, -32.636, -39.425, -24.12, -26.48);
    pave(f, -30.746, -30.168, 2.863, -27.361);
};
