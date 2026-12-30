import {rect} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {
    paradPlanetPassages,
    paradPlanetSections,
    paradPlanetPerimeter,
    paradPlanetDoors,
} from './parad-planet-outline.js';

export const PARAD_PLANET_FLOOR_HEIGHT = 3.012;
export const PARAD_PLANET_ARCADE_HEIGHT = 4.315;

export const getParadPlanetFloorLevel = i =>
    PARAD_PLANET_ARCADE_HEIGHT + (i - 1) * PARAD_PLANET_FLOOR_HEIGHT;

export const paradPlanetBuildings = [
    [0, [3, 17, getParadPlanetFloorLevel(17) + 0.768]],
    [5059, [1, 1, 5.363]],
    [5058, [1, 1, 3.664]],
    [802, [1, 1, 3.337]],
];

export const paradPlanetPortals = paradPlanetPassages.map(([x, z, u, v, r, k]) => {
    const a = Math.atan2(x - u, v - z),
        half = 0.5 * Math.hypot(u - x, v - z);

    return {x: (x + u) * 0.5, z: (z + v) * 0.5, c: Math.cos(a), s: Math.sin(a), a, r, k, half};
});

const edge = ([x, z], [u, v]) => {
    const w = Math.hypot(u - x, v - z);

    return {
        x: (x + u) * 0.5,
        z: (z + v) * 0.5,
        w,
        c: (x - u) / w,
        s: (z - v) / w,
        a: Math.atan2(z - v, x - u),
    };
};

export const getParadPlanetEdges = loop => loop.map((q, i) => edge(q, loop[(i + 1) % loop.length]));

export const getWidestParadPlanetEdge = loop =>
    getParadPlanetEdges(loop).reduce((widest, current) =>
        current.w > widest.w ? current : widest,
    );

const inside = (loop, x, z) => {
    let yes = false;

    for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
        const [u, v] = loop[i],
            [a, d] = loop[j];

        if (v > z !== d > z && x < u + ((a - u) * (z - v)) / (d - v)) {
            yes = !yes;
        }
    }

    return yes;
};

// use the same cuts for the colonnade, the upper storeys and solid walls
const cuts = e => {
    const {x, z, c, s, w} = e;
    const ends = [-w * 0.5, w * 0.5];
    const spans = [];

    for (const g of paradPlanetPortals) {
        const t = c * g.c + s * g.s;

        if (Math.abs(t) < 0.542) {
            continue;
        }

        const base = ((g.x - x) * g.c + (g.z - z) * g.s) / t;

        if (Math.abs(base) > w * 0.5 + g.r / Math.abs(t)) {
            continue;
        }

        const d = (z + s * base - g.z) * g.c - (x + c * base - g.x) * g.s;

        if (Math.abs(d) > g.half + 1.663) {
            continue;
        }

        const r = g.r / Math.abs(t);

        for (const k of [base - r, base + r]) {
            if (Math.abs(k) < w * 0.5 - 0.007) {
                ends.push(k);
            }
        }

        spans.push({lo: base - r, hi: base + r, g});
    }

    ends.sort((a, b) => a - b);

    return ends.slice(1).map((right, i) => {
        const mid = (ends[i] + right) * 0.5;

        return {
            ...e,
            x: x + c * mid,
            z: z + s * mid,
            w: right - ends[i],
            gate: spans.find(v => v.lo < mid && v.hi > mid)?.g,
        };
    });
};

// skip shared floors, retaining only the exposed portion of each party wall
export const getParadPlanetExposedWalls = part => {
    const [id, k, loop] = part;

    return getParadPlanetEdges(loop).flatMap(e => {
        const other = paradPlanetSections.find(
            v => v !== part && inside(v[2], e.x + 0.104 * e.s, e.z - 0.104 * e.c),
        );

        if (other && other[1] >= k) {
            return [];
        }

        return cuts(e).map(q => ({
            ...q,
            high: k,
            low: Math.max(other?.[1] || 1, q.gate?.k || 1, id === 58 ? 4 : 1),
            party: Boolean(other),
        }));
    });
};

const fronts = () => {
    // merge almost straight edges without losing corners of the round ends
    const ring = paradPlanetPerimeter
        .filter((_, i) => i !== 43 && i !== 44)
        .filter(([x, z], i) => {
            const [a, d] =
                paradPlanetPerimeter[
                    (i + paradPlanetPerimeter.length - 1) % paradPlanetPerimeter.length
                ];

            const [u, v] = paradPlanetPerimeter[(i + 1) % paradPlanetPerimeter.length];

            return (
                Math.abs((x - a) * (v - d) - (z - d) * (u - a)) > 0.048 * Math.hypot(u - a, v - d)
            );
        });

    const walls = [];

    for (const e of getParadPlanetEdges(ring)) {
        for (const span of cuts(e)) {
            if (span.gate || span.w < 0.04) {
                continue;
            }

            const n = Math.max(1, Math.round(span.w / 6.276));
            const w = span.w / n;

            for (let j = 0; j < n; j++) {
                const d = (j + 0.5 - n * 0.5) * w;

                const x = span.x + span.c * d,
                    z = span.z + span.s * d;

                walls.push({...span, x, z, w, inset: 1.482});
            }
        }
    }

    return walls;
};

export const paradPlanetArcadeBays = fronts();

// use each entrance only once including those which fall exactly on a change of bearing
export const findNearestParadPlanetEntrance = (x, z) => {
    let best = Infinity;
    let at;

    for (const wall of paradPlanetArcadeBays) {
        const d = Math.hypot(x - wall.x, z - wall.z);

        if (d < best) {
            best = d;
            at = wall;
        }
    }

    return at;
};

for (const [x, z, no] of paradPlanetDoors) {
    findNearestParadPlanetEntrance(x, z).no = no;
}

export const addParadPlanetWalls = (b, add) => {
    const at = (x, z) => [b.x + b.c * x - b.s * z, b.z + b.s * x + b.c * z];

    const wall = (x, z, w, d, a, h) => {
        const r = rect(...at(x, z), w, d, a + b.a);
        r.house = b;
        add(r, h);
    };

    b.gates = [];

    for (const {x, z, c, s, a, r, k, half} of paradPlanetPortals) {
        const [u, v] = at(x, z),
            dir = b.a + a;

        b.gates.push({
            x: u,
            z: v,
            a: dir,
            c: Math.cos(dir),
            s: Math.sin(dir),
            half,
            left: -r,
            right: r,
            cap: b.y + getParadPlanetFloorLevel(k),
        });

        for (const q of [-1, 1]) {
            wall(
                x + c * q * (r + 0.107),
                z + s * q * (r + 0.107),
                0.237,
                2 * half - 1.071,
                a,
                getParadPlanetFloorLevel(k),
            );
        }
    }

    for (const {x, z, c, s, w, inset, a} of paradPlanetArcadeBays) {
        wall(x + s * inset, z - c * inset, w + 0.162, 0.284, a, b.height);

        if (w > 2.43) {
            wall(
                x - c * (w * 0.5 - 0.304) + s * 0.411,
                z - s * (w * 0.5 - 0.304) - c * 0.411,
                0.595,
                0.783,
                a,
                PARAD_PLANET_ARCADE_HEIGHT,
            );
        }
    }

    b.volumes = [];

    for (const part of paradPlanetSections) {
        const [, k, loop] = part;
        const e = getWidestParadPlanetEdge(loop);

        const u = loop.map(([x, z]) => x * e.c + z * e.s),
            v = loop.map(([x, z]) => z * e.c - x * e.s);

        const a = (Math.max(...u) + Math.min(...u)) * 0.5,
            d = (Math.max(...v) + Math.min(...v)) * 0.5;

        const [x, z] = at(a * e.c - d * e.s, d * e.c + a * e.s);

        b.volumes.push({
            x,
            z,
            width: Math.max(...u) - Math.min(...u),
            depth: Math.max(...v) - Math.min(...v),
            a: b.a + e.a,
            height: getParadPlanetFloorLevel(k),
        });
    }
};

export const prepareParadPlanetGrounds = (
    cityData,
    {estate, frame, glow, tiles, path, block, lot, pad},
) => {
    const {f, plantedBed, bench, tree} = estate(0);
    const walk = createPromenadeLayout(cityData, 39_146);

    for (const {x, z, w, no, a, s, c} of paradPlanetArcadeBays) {
        const g = frame(...f.at(x, z), f.a + a),
            r = w * 0.5;

        tiles(
            g,
            [
                [-r - 0.127, -1.815],
                [r + 0.128, -1.815],
                [r + 0.271, 2.567],
                [-r - 0.27, 2.567],
            ],
            1,
            -0.027,
        );

        if (no || Math.cos(x * 3.583 + z) > 0.873) {
            glow(f, x - s * 0.413, z + c * 0.413, 3.257, no ? 0xfe_f5_d6 : 0xff_e6_bc);
        }
    }

    for (const {x, z, a, r, k, half} of paradPlanetPortals) {
        const g = frame(...f.at(x, z), f.a + a);
        const w = half + 3.073;

        tiles(
            g,
            [
                [-r, -w],
                [r, -w],
                [r, w],
                [-r, w],
            ],
            2,
            -0.019,
        );

        path(g, 0, -w, 0, w, 2 * r);
        walk(g, 0, -w + 0.2, 0, w - 0.2, k > 1 ? 3 : 2);

        if (k === 1) {
            glow(g, 0, 0, 3.447, 0xff_f0_d7);
        }
    }

    for (const [x, z, u, v, count] of [
        [-111, -51.14, 80, -50.375, 15],
        [-60, 18.262, 61, 47.78, 10],
        [-65, -28.609, 78, -28.58, 18],
        [-71, -7.207, 69, 26.313, 14],
        [-118, -2.14, -79, -26.863, 5],
    ]) {
        walk(f, x, z, u, v, count);
    }

    for (const [x, z, a] of [
        [99, 56.84, 0.02],
        [104, 55.291, -0.255],
        [109, 53.01, -0.512],
        [114, 50.02, -0.512],
        [77.574, 6.718, 0.933],
        [69.547, 8.35, 1.079],
        [78, -19.813, 0.56],
        [-38, -15.381, -1.207],
        [27, 4.244, -0.617],
        [59, -14.55, -1.31],
    ]) {
        bench(x, z, a);
    }

    for (const [x, z] of [
        [71, -17.412],
        [73, -15.528],
        [65, -18.715],
        [46, -23.458],
        [1, -10.51],
        [-7, -18.46],
        [-59, -11.678],
        [-48, -9.843],
        [-57, -20.636],
        [97, 11.332],
        [119, 41.66],
        [113, 45.818],
        [129, -33.919],
    ]) {
        const h = Math.abs(Math.sin(x));
        tree(x, z, 3.5 + h * 2.675, h > 0.7 ? 6 : 0, true);

        for (let i = 0; i < 5; i++) {
            plantedBed(x + Math.sin(i * 1.257), z + Math.cos(i * 1.257), 1.523 + h * 0.42, 2);
        }
    }

    // recesses in the service drive along both schools and the eastern edge of the block
    for (const [x, z, u, v, a, row] of [
        [-54.6, -66.45, -54.554, -67.094, 0.011, '110010101110101'],
        [18.63, -66.05, 18.547, -66.197, 0.003, '10011010110101100101'],
        [-102.22, 24.86, -102.36, 25.518, 3.377, '101011101111'],
        [-56.68, 36.44, -56.719, 36.763, 3.376, '0111011'],
        [0.07, 50.31, 0.064, 50.632, 3.376, '01101101111001110101011011'],
        [75.9, 68.52, 75.791, 68.91, 3.376, '1010110011110101100011'],
    ]) {
        lot(f, x, z);

        pad(
            f,
            u,
            v,
            a,
            Array.from(row, t => t === '1'),
            2.744,
        );
    }

    pad(f, 121.741, -53.027, 3.165, [true, false, false, true], 2.713);
    pad(f, 115.762, 65.134, 0.236, [true, true, false, true, false, true, true, true], 2.741);

    for (const x of [65.21, 74.29]) {
        block(f, x, -11.284, 2.071, 2.51, 2.514);
    }
};
