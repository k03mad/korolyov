import {random} from '../../../../core/planar.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
export const GLOBUS_FRONT = 73.57;

export const globusEntrances = [
    {x: -55.195, z: GLOBUS_FRONT, a: 0, w: 15.432},
    {x: 87.705, z: 68.399, a: -0.7148, w: 15.773},
];

export const globusWalkEdges = [
    [-99.27, GLOBUS_FRONT, 80.14, 80.92],
    [80.14, 61.968, 103.384, 80.637],
    [93.638, -81.55, 97.194, 61.968],
    [-102.93, -10.65, -98.993, 76.818],
];

const west = -PI * 0.5;
const east = PI * 0.5;

export const globusSigns = [
    [-94.381, 79.918, west, 'cross'],
    [-51.016, 80.131, west, 'cross'],
    [-59.342, 89.786, east, 'cross'],
    [89.828, 79.976, west, 'cross'],
    [81.238, 89.646, east, 'cross'],
    [112.172, 73.184, PI, 'cross'],
    [85.786, 79.817, west, 'tow'],
    [110.023, 81.252, 0, 'cross'],
    [-64.593, 91.721, PI, 'access'],
    [-48.028, 91.748, PI, 'access'],
    [79.519, 91.664, PI, 'access'],
    [96.565, 91.541, PI, 'access'],
    [-0.058, 91.917, PI, 'park'],
    [31.974, 91.843, PI, 'park'],
    [-85.759, 160.924, PI, 'park'],
    [-1.126, 161.13, PI, 'park'],
    [47.776, 161.034, PI, 'park'],
    [115.412, 61.885, east, 'park'],
    [-114.051, 47.432, west, 'park'],
    [-113.965, 114.153, west, 'park'],
];

export const globusBicycleSheds = [
    [-37.211, 76.294, 0],
    [79.115, 76.239, 0],
];

export const globusBollards = [];

for (let j = 0; j < 68; j++) {
    const u = -95.512 + j * 2.661;

    if (Math.abs(u + 55.19) < 7.69 || Math.abs(u - 82.391) < 6.519 || Math.abs(u + 2.318) < 3.87) {
        continue;
    }

    globusBollards.push([u, 80.598 - 0.0047 * u]);
}

for (let j = 0; j < 14; j++) {
    globusBollards.push([97.291, 24.22 + 2.621 * j]);
}

export const globusLampPosts = [
    [-85.896, 144.412],
    [-48.12, 147.301],
    [-0.741, 146.918],
    [47.435, 146.624],
    [92.411, 145.658],
    [-84.431, 90.951],
    [-46.576, 90.677],
    [0.584, 90.244],
    [48.281, 90.378],
    [101.481, 90.341],
    [-97.873, 203.894],
    [-63.46, 204.134],
    [-16.457, 226.653],
    [47.228, 202.986],
    [115.1, 74.87],
    [111.639, 14.68],
    [109.493, -33.114],
    [158.169, 73.759],
    [164.184, -32.842],
    [-111.31, 130.23],
    [-111.113, 63.182],
    [-111.413, 28.963],
    [-163.153, 67.188],
    [-163.228, 121.336],
];

export const globusCartShelters = [
    [-88.174, 105.184, PI * 0.5],
    [-48.152, 124.147, -PI * 0.5],
    [-0.872, 121.489, PI * 0.5],
    [47.641, 124.248, -PI * 0.5],
    [79.331, 113.86, PI * 0.5],
    [-33.587, 190.44, -PI * 0.5],
    [-138.427, 47.183, 0],
    [140.377, 59.547, 0],
];

// the outline includes both projecting roofs. The glass entrance walls sit back from the kerb
export const getGlobusCoveredOutline = (b, xy) => {
    const copy = [];

    const a = b.a - PI * 0.5,
        c = Math.cos(a),
        s = Math.sin(a);

    for (let i = 0; i < xy.length; i += 2) {
        const x = xy[i] * 0.1 - b.x,
            z = xy[i + 1] * 0.1 - b.z;

        const u = x * c + z * s,
            v = z * c - x * s;

        if ((u < 0 && v > 81.5) || (u > 95 && v > 60) || (u > 81 && v > 77)) {
            continue;
        }

        copy.push(xy[i], xy[i + 1]);
    }

    return copy;
};

// pairs of nose-to-nose rows follow the changing spacing and angle between successive aisles
const spaces = ({f: frame, spaces: localSpaces, dividers, accessible}) => {
    const rnd = random(324_258);

    const row = (x, z, u, v, count, density, single = false, access = false) => {
        const length = Math.hypot(u - x, v - z);
        const a = Math.atan2(v - z, u - x);

        const c = Math.cos(a),
            s = Math.sin(a);

        const world = (t, p) => frame.at(x + (u - x) * t - s * p, z + (v - z) * t + c * p);
        // three wider bays share the length of four ordinary ones at the ends closest to the entrances
        const ratio = k => (access && k < 4 ? (k * 4) / 3 / count : k / count);

        for (const dir of single ? [0] : [-1, 1]) {
            const push = dir * 2.568;

            for (let j = 0; j <= count; j++) {
                if (access && j === 3) {
                    continue;
                }

                const t = ratio(j);
                const [mx, mz] = world(t, push);

                dividers.push({
                    x: mx,
                    z: mz,
                    c: Math.cos(frame.a + a),
                    s: Math.sin(frame.a + a),
                    shop: true,
                });

                if (j >= count) {
                    continue;
                }

                const n = ratio(j + 0.5);

                if (access && j < 3) {
                    accessible.push([
                        x + (u - x) * n - s * push,
                        z + (v - z) * n + c * push,
                        a + (dir < 0 ? PI : 0),
                    ]);
                }

                const along = n + (0.3 * rnd() - 0.15) / length;
                const [cx, cz] = world(along, push + 0.214 * (rnd() - 0.5));
                const full = rnd() < (access && j < 3 ? 0.172 : density);
                const yaw = frame.a + a + (rnd() < 0.392 ? PI : 0) + 0.054 * (rnd() - 0.5);
                localSpaces.push({x: cx, z: cz, a: yaw, full});
            }
        }
    };

    for (const [x, u, end = 145.153, single] of [
        [-84.698, -85.928],
        [-64.604, -65.766],
        [-47.991, -48.718],
        [-32.29, -33.496, 145.153, true],
        [-16.323, -18.151],
        [-0.086, -1.228],
        [16.18, 16.372],
        [31.951, 32.516, 145.153, true],
        [47.912, 47.525],
        [63.885, 62.928],
        [79.503, 78.345, 139.371],
        [96.552, 96.008, 139.371],
    ]) {
        row(
            x,
            93.169,
            u,
            end,
            Math.round((end - 93.169) / 2.888),
            0.443 + 0.107 * Math.cos(x),
            single,
            globusSigns.some(({0: itemU, 3: k}) => k === 'access' && Math.abs(itemU - x) < 0.25),
        );
    }

    for (const [x, u, end, single] of [
        [-85.977, -86.192, 199.862],
        [-66.313, -65.441, 199.688],
        [-48.979, -48.344, 199.777],
        [-33.842, -33.64, 224.623, true],
        [-18.518, -18.555, 224.522],
        [-1.223, -1.629, 224.449],
        [16.313, 16.271, 220.73],
        [32.658, 32.637, 208.638, true],
        [47.544, 47.531, 193.338],
    ]) {
        row(
            x,
            162.94,
            u,
            end,
            Math.round((end - 162.94) / 2.898),
            0.277 + 0.079 * Math.sin(u),
            single,
        );
    }

    for (const [z, v] of [
        [31.041, 30.373],
        [47.211, 46.552],
        [63.527, 63.213],
        [80.309, 79.983],
        [98.259, 97.816],
        [114.03, 113.876],
        [130.172, 130.238],
    ]) {
        row(-159.636, z, -115.792, v, 15, 0.341);
    }

    for (const [z, v, start = 109.731, stop = 163.54, single] of [
        [-78.781, -75.875],
        [-48.237, -45.212],
        [-31.191, -30.195],
        [-14.248, -14.481],
        [12.274, 12.598, 109.731, 163.54, true],
        [28.688, 27.478, 114.721, 173.042],
        [44.365, 43.369, 116.871, 171.13, true],
        [60.324, 59.742, 117.348, 160.813],
    ]) {
        row(
            start,
            z,
            stop,
            v,
            Math.round((stop - start) / 2.817),
            0.309 + 0.129 * Math.cos(z),
            single,
        );
    }
};

export const prepareGlobusGrounds = (cityData, {estate, pave, apron, lot, block, glow, frame}) => {
    const {f, tree, plantedBed} = estate(2826, -PI * 0.5);

    addBuildingVolumes(cityData.architecture[2826], f, [
        [-98.94, -65.71, 93.65, 73.57, 10.421],
        [63.513, -82.714, 93.652, -65.709, 10.421],
    ]);

    // leave the same asphalt and tyres under all five parts of the site
    for (const [x, z] of [
        [0.18, 119.36],
        [-15.63, 193.71],
        [-137.69, 82.91],
        [141.41, 3.54],
        [141.05, -76.51],
    ]) {
        lot(f, x, z);
    }

    for (const [x, z, u, v] of [
        [-100.154, 81.511, 110.731, 148.793],
        [-101.071, 159.313, 47.453, 202.956],
        [47.102, 160.173, 66.84, 181.742],
        [-54.447, 202.639, 36.64, 214.886],
        [-46.526, 214.549, 23.156, 227.393],
        [-163.548, 16.527, -109.164, 149.676],
        [105.793, -72.736, 166.006, 20.247],
        [109.197, 20.017, 162.476, 78.004],
        [162.043, 20.034, 174.697, 61.415],
        [104.869, -85.043, 165.772, -72.645],
        [-116.013, -78.389, 60.172, -64.631],
        [-115.926, -64.726, -98.314, 5.464],
    ]) {
        apron(f, x, z, u, v, -0.014);
    }

    for (const box of globusWalkEdges) {
        pave(f, ...box);
    }

    for (const {x, z, a} of globusEntrances) {
        const entrance = frame(...f.at(x, z), f.a + a);
        pave(entrance, -8.267, -0.217, 8.336, 7.838);
        block(entrance, 0, 1.911, 10.355, 3.967, 3.767);
        glow(entrance, 0, 6.463, 8.384, 0xff_db_94);

        for (const s of [-1, 1]) {
            block(entrance, s * 5.249, 5.317, 0.918, 1.066, 10.331);
            glow(entrance, s * 5.349, 4.274, 3.866, 0xff_eb_b2);
        }
    }

    for (const [x, z, a] of globusBicycleSheds) {
        block(f, x, z, 6.464, 2.081, 2.291, 'rail', a);
    }

    for (const [x, z] of globusBollards) {
        block(f, x, z, 0.103, 0.119, 0.584, 'rail');
    }

    for (const [x, z] of globusSigns) {
        block(f, x, z, 0.088, 0.088, 3.027, 'rail');
    }

    for (const [x, z] of globusLampPosts) {
        block(f, x, z, 0.261, 0.261, 10.166, 'rail');
        glow(f, x, z, 9.731, 0xff_e6_be);
    }

    for (const [x, z, a] of globusCartShelters) {
        block(f, x, z, 2.937, 6.598, 2.612, 'rail', a);
        glow(f, x, z, 2.436, 0xf5_ed_cd);
    }

    for (const u of [-88.014, -76.741, -48.82, 20.641, 63.916]) {
        glow(f, u, 75.288, 7.662);
    }

    for (const [x, z] of [
        [-98.763, 91.634],
        [-98.717, 94.25],
        [-99.982, 98.848],
        [101.204, 89.234],
    ]) {
        tree(x, z, 4.983 + Math.sin(z), 8);
        plantedBed(x + 1.123, z + 0.131, 0.837, 2);
    }

    const shop = {f, spaces: [], dividers: [], accessible: []};
    cityData.market = shop;
    spaces(shop);
};

export const placeGlobusParkingBays = (cityData, park, borders) => {
    const {spaces: marketSpaces, dividers} = cityData.market;

    for (const p of marketSpaces) {
        if (p.full) {
            park(p.x, p.z, p.a, false, -0.014, true);
        }
    }

    borders.push(...dividers);
};
