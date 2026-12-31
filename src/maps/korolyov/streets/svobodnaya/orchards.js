import {random} from '../../../../core/planar.js';

// rear and side fences inside the gardens between Svobodnaya and Durylina
const dividers = [
    [
        [-538.7, -2181.7],
        [-591, -2186],
    ],
    [
        [-539.6, -2167.9],
        [-572, -2171.7],
        [-590, -2175],
    ],
    [
        [-540.8, -2150],
        [-596, -2154],
    ],
    [
        [-542.7, -2123.8],
        [-563, -2112.3],
    ],
    [
        [-588.1, -2126.4],
        [-602.7, -2108.4],
    ],
    [
        [-571.8, -2107.3],
        [-596.3, -2085],
    ],
    [
        [-560.6, -2094.3],
        [-573.8, -2079.6],
    ],
    [
        [-545.7, -2076.2],
        [-578, -2045.9],
    ],
    [
        [-529.6, -2054.4],
        [-559, -2036.2],
    ],
    [
        [-518, -2054.9],
        [-498, -2079],
        [-470.8, -2071.7],
    ],
    [
        [-531.5, -2073.2],
        [-521.5, -2096],
        [-501, -2100],
    ],
    [
        [-535.3, -2113.1],
        [-502.8, -2116.1],
        [-478.5, -2120],
    ],
    [
        [-476.1, -2148.25],
        [-474.3, -2121],
        [-453.1, -2099.9],
    ],
    [
        [-476.1, -2148.25],
        [-451, -2153.5],
        [-431, -2139],
    ],
    [
        [-477.79, -2171.08],
        [-475.3, -2197.4],
    ],
    [
        [-529.7, -2204],
        [-477.7, -2203],
    ],
    [
        [-515.2, -2203.27],
        [-519.25, -2168.4],
    ],
    [
        [-477.79, -2171.08],
        [-454.6, -2173.26],
        [-434.2, -2149.48],
        [-424.4, -2146.5],
    ],
    [
        [-451.3, -2194.2],
        [-452.1, -2173.26],
    ],
    [
        [-435, -2191.1],
        [-435.45, -2175.45],
    ],
    [
        [-421.7, -2189.4],
        [-422.32, -2155.77],
    ],
    [
        [-419.8, -2139.2],
        [-388.3, -2121.2],
    ],
    [
        [-411.6, -2152.7],
        [-377, -2153.5],
    ],
    [
        [-402.8, -2167],
        [-394.7, -2153.68],
        [-396.25, -2137.62],
    ],
    [
        [-481.75, -2242.1],
        [-482.32, -2205.13],
    ],
    [
        [-453.58, -2238.541],
        [-450.3, -2199.89],
    ],
    [
        [-418, -2241.6],
        [-419.87, -2195],
    ],
    [
        [-573, -2047.42],
        [-589, -2036.2],
    ],
];

const paints = [0x73_7a_64, 0x68_56_48, 0x64_77_69, 0x92_70_58, 0x67_49_35];

export const forEachOrchardFence = visit => {
    for (const [i, points] of dividers.entries()) {
        for (let j = 1; j < points.length; j++) {
            const [x, z] = points[j - 1],
                [u, v] = points[j];

            const w = Math.hypot(u - x, v - z);
            const frame = {x: (x + u) / 2, z: (z + v) / 2, a: Math.atan2(v - z, u - x)};
            visit(frame, w, {kind: 'wood', color: paints[i % paints.length]});
        }
    }
};

// outer edges of the tree cover, in order from the railway towards Stantsionnaya
const gardens = [
    [-2303, -510, -472],
    [-2264, -559, -421],
    [-2211, -589, -368],
    [-2141, -602, -352],
    [-2091, -605, -381],
    [-2061, -598, -394],
    [-2016, -572, -442],
    [-2000, -564, -527],
];

const types = [0, 2, 6, 0, 3, 2, 0, 1, 6, 3, 0, 4, 0, 2, 6];

export const hasGardenPlanting = (x, z) =>
    (x > -536 && x < -474 && z > -2173 && z < -2139) ||
    (x > -550 && x < -525 && z > -2145 && z < -2132) ||
    (x > -544 && x < -519 && z > -2114 && z < -2092);

export const plantGardenLanes = (cityData, estate) => {
    const {tree, plantedBed} = estate({x: 0, z: 0, a: 0});
    const {houseAt, street, foot} = cityData;
    const rnd = random(2630);

    for (let i = 1; i < gardens.length; i++) {
        const [start, w0, e0] = gardens[i - 1];
        const [end, w1, e1] = gardens[i];
        const rows = Math.ceil((end - start) / 7.643);

        for (let j = 0; j < rows; j++) {
            const t = (j + 0.5) / rows;
            const left = w0 + (w1 - w0) * t;
            const right = e0 + (e1 - e0) * t;
            const count = Math.ceil((right - left) / 7.434);

            for (let k = 0; k < count; k++) {
                const x = left + ((right - left) * (k + 0.091 + 0.818 * rnd())) / count;
                const z = start + ((end - start) * (j + 0.093 + 0.814 * rnd())) / rows;
                const h = 7.148 + 10.438 * rnd();
                const type = types[Math.floor(rnd() * types.length)];

                if (
                    hasGardenPlanting(x, z) ||
                    (x > -510 &&
                        x < -426 &&
                        z > -2101 &&
                        z < -2029 &&
                        x + 0.59 * (z + 2101) < -432 &&
                        x + 0.59 * (z + 2101) > -459) ||
                    houseAt(x, z, 2.411) ||
                    street(x, z, 1.836) ||
                    foot(x, z, 1.023)
                ) {
                    continue;
                }

                tree(x, z, h, type);

                if (h > 13.442 && !cityData.courtSurface(x, z, 1.264)) {
                    plantedBed(x, z, 1.26 + rnd() * 0.865, 2, 2.854);
                }
            }
        }
    }
};
