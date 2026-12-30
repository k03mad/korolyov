import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const {PI} = Math;

export const moskovskayaBuildings = [
    [8466, PI, 5, 1, 5.742],
    [8507, 0, 4, 1, 4.871],
    [8508, 0, 4, 1, 4.164],
    [8509, PI, 4, 1, 5.017],
    [8482, 0, 5, 2, 7.535],
    [8483, 0, 5, 1, 4.059],
    [8451, PI, 4, 1, 5.278],
    [8644, 0, 4, 2, 9.811],
    [8510, 0, 4, 1, 5.718],
    [8442, PI, 5, 1, 4.183],
    [8584, 0, 5, 3, 11.632],
    [8583, PI, 4, 2, 8.059],
    [8530, PI, 4, 1, 5.147],
    [8531, 0, 4, 1, 5.463],
    [8632, PI, 4, 1, 5.887],
];

const yardScreen = [
    [-52.281, 49.484],
    [-53.529, 25.484],
    [-53.864, 18.586],
    [-55.215, -8.649],
    [-56.173, -27.831],
];

export const moskovskayaCabin = [33.863, 5.03];

const woodland = (cityData, estate) => {
    const rnd = random(835_716);
    const {tree, plantedBed, railing} = estate({x: 0, z: 0, a: 0});

    const grove = (id, side, start, end, near, far, intensity = 1) => {
        const r = cityData.plan.roads[id];

        for (let d = start; d < end; d += (0.917 + rnd() * 1.484) / intensity) {
            const offset = near + (far - near) * rnd();
            const p = r.at(d, side * offset);
            const k = rnd();
            const h = 7.718 + rnd() * 9.578;
            let treeType;

            if (k < 0.204) {
                treeType = 6;
            } else if (k < 0.437) {
                treeType = 0;
            } else if (k < 0.47) {
                treeType = 5;
            } else {
                treeType = k < 0.53 ? 7 : 2;
            }

            tree(p.x, p.z, h, treeType);

            if (rnd() < 0.48) {
                const q = r.at(d + 0.591, side * (near + rnd() * 1.445));
                plantedBed(q.x, q.z, 1.372 + 1.316 * rnd(), 2, 1.85 + 1.201 * rnd());
            }
        }
    };

    // the green strip between the trees and the carriageway disappears near the bus bays
    for (const [side, a, b, min, max, k] of [
        [-1, 85, 96, 10.774, 22.871, 1.4],
        [-1, 97, 145, 9.451, 17.429, 1.24],
        [-1, 146, 183, 8.619, 22.921, 1.71],
        [-1, 194, 203, 8.261, 11.311],
        [-1, 241, 247, 9.678, 17.816],
        [-1, 259, 276, 8.139, 19.732, 1.76],
        [-1, 286, 296, 8.721, 19.775],
        [-1, 320, 327, 20.845, 24.066, 0.51],
        [-1, 335, 393, 8.362, 16.476, 1.173],
        [-1, 399, 422, 13.63, 19.729, 0.56],
        [-1, 437, 475, 8.558, 15.419, 1.326],
        [-1, 478, 495, 8.073, 17.151, 1.651],
        [1, 16, 107, 10.082, 27.226, 1.213],
        [1, 115, 174, 11.49, 26.317, 1.284],
        [1, 178, 209, 8.523, 25.16, 1.886],
        [1, 236, 262, 8.61, 19.316],
        [1, 263, 275, 8.423, 17.61, 0.71],
        [1, 293, 319, 11.933, 19.251],
        [1, 355, 384, 13.812, 24.228, 1.154],
        [1, 390, 428, 9.158, 18.471, 0.489],
        [1, 444, 462, 10.155, 24.457, 0.87],
        [1, 472, 492, 9.822, 16.718, 1.533],
    ]) {
        grove(2662, side, a, b, min, max, k);
    }

    grove(2635, -1, 8, 121, 8.178, 23.364, 1.087);
    grove(2635, 1, 6, 104, 8.854, 24.132, 1.947);
    grove(1610, 1, 5, 66, 8.182, 15.694, 1.531);
    const street = cityData.plan.roads[2662];

    for (const [side, from, to, offset, tint] of [
        [-1, 291, 300, 17.797, 3],
        [-1, 302, 325, 15.384, 4],
        [-1, 326, 343, 15.338, 1],
        [-1, 348, 361, 12.148, 1],
        [-1, 367, 390, 11.608, 3],
        [-1, 395, 406, 11.527, 3],
        [-1, 410, 425, 11.672, 0],
        [-1, 426, 438, 11.262, 0],
        [-1, 440, 454, 10.681, 4],
        [-1, 455, 481, 11.88, 4],
        [-1, 488, 493, 12.322, 2],
        [1, 309, 332, 13.783, 2],
        [1, 335, 348, 13.881, 5],
        [1, 351, 387, 11.433, 0],
        [1, 390, 419, 12.23, 0],
        [1, 420, 426, 12.341, 3],
        [1, 429, 443, 11.871, 3],
        [1, 445, 459, 10.841, 1],
        [1, 464, 478, 9.436, 2],
        [1, 483, 492, 10.88, 0],
    ]) {
        const p = street.at(from, offset * side),
            q = street.at(to, offset * side);

        railing(p.x, p.z, q.x, q.z, tint, 1.713 + 0.512 * rnd(), 8);
    }
};

export const placeMoskovskayaServiceVans = (cityData, park) => {
    const b = cityData.architecture[8530];

    for (const [x, z, r, van] of [
        [-5.649, 26.857, 3.019, true],
        [-9.216, 26.942, -2.899, true],
        [3.856, 25.523, 2.964],
        [26.361, 23.661, 2.912],
    ]) {
        park(
            b.x - b.c * x + b.s * z,
            b.z - b.s * x - b.c * z,
            b.a + PI + r,
            false,
            -0.026,
            true,
            van,
        );
    }
};

const parked = mask => Array.from(mask, s => s === '1');

export const prepareMoskovskayaCrossing = (
    cityData,
    {estate, apron, glow, pad, tiles, path, block, entry, lot},
) => {
    const walk = createPromenadeLayout(cityData, 443_296);

    {
        const {f, railing, tree, plantedBed} = estate(8466, PI);
        // a fenced yard at the corner with a drive to each street
        apron(f, -17.719, -22.727, 4.519, 4.339);
        apron(f, -5.192, -27.416, 3.124, -21.359);
        apron(f, -17.971, 3.06, -12.116, 11.093);

        tiles(
            f,
            [
                [1.372, -21.778],
                [7.019, -21.58],
                [7.876, -11.08],
                [1.268, -10.653],
            ],
            'asphalt',
        );

        entry(2230, 1, 816.91, 828.021);
        entry(2635, -1, 190.137, 199.527);
        glow(f, -0.141, -5.039, 4.391);
        glow(f, -17.564, -2.488, 2.966);
        pad(f, -11.431, -15.273, PI * 0.49, parked('1010'), 2.776);
        lot(f, -8.938, -16.537);
        railing(-6.036, 4.392, 6.506, 5.063, 0x79_3d_28, 2.021, 13);
        railing(6.506, 5.063, 5.114, -10.691, 0x72_36_22, 2.031, 13);
        railing(4.047, -21.385, 3.388, -27.37, 0xc7_99_4f, 1.986, 13);
        railing(-11.597, 3.997, -6.034, 4.392, 0x9d_70_35, 1.932, 13);
        railing(-18.453, 3.544, -26.134, 3.146, 0xb7_80_36, 1.963, 13);
        railing(-26.763, 3.173, -74.938, -0.097, 0x86_3b_33, 1.74, 13);

        for (const [x, z] of [
            [-23.661, -9.288],
            [-27.087, -7.111],
            [-29.357, -2.616],
            [-64.001, -2.936],
            [-72.396, -4.331],
        ]) {
            tree(x, z, 11.61 + 2.571 * Math.sin(x), x < -32 ? 7 : 2);
            plantedBed(x, z + 3.478, 0.91, 2, 2.742);
        }

        for (let i = 0; i < 15; i++) {
            plantedBed(
                -26.653 - 3.136 * i,
                3.88 - 0.196 * i,
                0.795 + Math.sin(i) * 0.397,
                2,
                2.166,
            );
        }

        block(f, 4.874, -10.467, 0.162, 0.166, 3.947, 'rail');
    }

    {
        const {f, tree, plantedBed} = estate(8482);
        apron(f, -13.737, 4.171, 14.379, 8.906);
        apron(f, -28.387, 1.288, -13.454, 7.394);
        path(f, -26.382, 5.799, 12.392, 6.339, 1.734);
        glow(f, 5.477, 4.766, 2.372);
        glow(f, -17.916, 3.637, 2.633);
        cityData.plan.roads[2635].treeGaps = [{side: -1, from: 142, to: 185}];

        for (const x of [-24.66, -18.761, 5.977, 13.553]) {
            tree(x, 10.19, 12.264 - Math.sin(x) * 1.57, x < 0 ? 6 : 2);
            plantedBed(x - 1.715, 9.007, 1.112, 2, 2.421);
        }
    }

    {
        const {f, tree, plantedBed, railing} = estate(8644);

        for (let i = 1; i < yardScreen.length; i++) {
            const [x, z] = yardScreen[i - 1],
                [u, v] = yardScreen[i];

            if (i === 2) {
                railing(x, z, u, v, 0x47_70_63, 2.201, 13);
            } else {
                railing(x, z, u, v, 0x9c_6f_4a, 2.915, 16);
            }
        }

        apron(f, -53.359, 11.623, -41.772, 28.338);
        path(f, -58.176, 37.839, -59.719, 9.761, 1.764);

        for (const z of [-18.361, -6.777, 6.872, 31.261, 47.182]) {
            tree(-49.872, z, 14.391 + 2.971 * Math.sin(z), z < 0 ? 6 : 2);
            plantedBed(-55.376 - z * 0.025, z, 1.051, 2, 2.327);
        }

        glow(f, -53.741, 23.024, 3.317);
        pad(f, -48.071, 13.714, -PI * 0.516, parked('10111'), 2.687);
    }

    {
        const {f, tree} = estate(8442, PI);
        apron(f, -13.368, 7.582, 12.779, 11.982);

        for (const x of [-11.823, -7.916, 4.412, 12.314]) {
            tree(x, 12.577, 13.838 + 0.63 * x, 2);
        }
    }

    {
        const {f, tree, plantedBed, railing} = estate(8584);
        apron(f, -29.667, 6.009, 28.675, 12.2);
        apron(f, 24.221, -18.761, 37.972, 9.116);
        apron(f, 23.139, 8.268, 37.734, 20.161);
        apron(f, -29.722, -18.168, -24.232, 18.931);
        apron(f, -26.737, -21.123, 29.724, -4.837);
        path(f, -24.489, 8.667, 25.119, 8.599, 2.103, 0);
        walk(f, -22.932, 8.461, 22.947, 8.462, 3);
        path(f, 0.943, 8.613, 0.957, 18.218, 1.767, 2);
        glow(f, -3.176, 6.981, 3.089);
        glow(f, 24.824, 2.612, 3.182);
        block(f, ...moskovskayaCabin, 5.296, 4.247, 3.78);
        glow(f, 32.092, 7.332, 2.872);
        entry(2662, -1, 243.405, 257.869);
        entry(2662, -1, 189.782, 195.639);
        railing(36.643, 7.478, 54.755, 6.893, 2, 2.362, 8);
        railing(-28.93, 6.787, -43.743, 6.689, 3, 2.117, 8);

        for (const x of [
            -20.18, -16.473, -14.316, -9.914, -6.818, 4.692, 8.525, 13.112, 15.312, 17.099, 21.786,
            40.122, 45.235,
        ]) {
            const z = 10.569 + 0.197 * Math.sin(x);
            tree(x, z, 12.986 + 2.945 * Math.cos(x), Math.abs(x) > 14 ? 6 : 2, true);
            plantedBed(x + 0.843, z, 0.879, 2, 2.37);
        }

        for (let i = 0; i < 8; i++) {
            plantedBed(-14.495 + 2.181 * i, 7.323, 0.689, 1, 1.931);
        }

        pad(f, -11.31, -11.668, 0, parked('11010101'), 2.634);
        pad(f, 12.411, -12.027, 0, parked('01101111'), 2.737);
    }

    {
        const {f, tree, plantedBed} = estate(8583, PI);
        apron(f, -30.177, 6.386, 27.779, 13.841);
        apron(f, -31.076, -13.643, -21.014, 15.169);
        apron(f, 21.013, -17.945, 26.787, 21.893);

        tiles(
            f,
            [
                [19.681, 20.742],
                [27.043, 20.643],
                [27.487, 28.074],
                [18.484, 28.346],
            ],
            'asphalt',
        );

        glow(f, -18.532, 8.546, 3.296);
        entry(2662, -1, 148.38, 160.978);

        for (let j = 0; j < 20; j++) {
            const x = -29.11 + 2.334 * j,
                z = 14.557 + 3.641 * Math.cos(j * 0.728);

            tree(x, z, 11.254 + 4.659 * Math.cos(x), j % 3 === 0 ? 6 : 2, true);
            plantedBed(x + 0.527, z, 1.29, 2, 2.634);
        }

        pad(f, 17.343, 10.521, 0, parked('110'), 2.699);
    }

    {
        const {f: frame, tree, plantedBed, railing} = estate(8530, PI);
        apron(frame, -12.118, 4.261, 10.868, 28.147);
        apron(frame, 8.045, 22.741, 26.172, 28.571);
        apron(frame, 22.079, 14.979, 45.431, 28.397);

        tiles(
            frame,
            [
                [-12.078, 27.773],
                [8.576, 27.844],
                [10.025, 36.926],
                [-14.224, 37.417],
            ],
            'asphalt',
        );

        tiles(
            frame,
            [
                [27.037, 27.86],
                [45.452, 27.94],
                [46.74, 35.81],
                [26.501, 36.467],
            ],
            'asphalt',
        );

        entry(2672, -1, 30.819, 53.637);
        entry(2672, -1, 72.437, 90.611);
        glow(frame, 1.312, 5.771, 4.245);
        glow(frame, 12.874, 23.876, 4.122);
        glow(frame, 31.826, 16.988, 3.244);
        block(frame, -8.156, 18.42, 9.113, 9.087, 5.183);
        block(frame, 6.137, 19.031, 9.134, 7.648, 4.163);
        const [x, z] = frame.at(-1.014, 21.457);

        cityData.roofs.add(
            {
                x,
                z,
                s: frame.s,
                c: frame.c,
                a: frame.a,
                left: -2.63,
                right: 2.63,
                half: 1.324,
                cap: cityData.land(x, z) + 3.517,
                overpass: true,
            },
            x,
            z,
            13,
            13,
        );

        glow(frame, -1.092, 22.05, 3.435);
        pad(frame, -7.224, 9.811, PI * 0.5, parked('101'), 2.496);
        pad(frame, 32.377, 19.138, 0, parked('011'), 2.668);
        railing(-13.762, 3.03, -13.877, 30.839, 4, 2.266, 8);
        railing(44.862, 2.359, 45.526, 25.199, 5, 2.431, 8);

        for (const [innerX, innerZ] of [
            [-13.876, 8.815],
            [-14.581, 24.386],
            [-11.284, 32.217],
            [23.543, 28.347],
            [41.192, 27.339],
            [45.416, 12.097],
        ]) {
            tree(innerX, innerZ, 12.066 + 3.44 * Math.cos(innerX), innerX < 0 ? 7 : 2, true);
            plantedBed(innerX, innerZ + 0.681, 1.126, 2, 2.437);
        }

        walk(frame, -9.491, 31.049, 5.127, 31.043, 2);
    }

    woodland(cityData, estate);
};
