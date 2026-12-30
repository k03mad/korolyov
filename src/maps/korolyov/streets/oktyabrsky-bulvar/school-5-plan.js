import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

const {PI} = Math;
const green = 0x26_68_5f;
const blue = 0x20_66_9e;

export const mashenkaPlayShelters = [
    [-34.871, -31.276, 0, 0x48_7f_ac],
    [-4.128, -29.965, 0, 0x48_89_88],
    [27.344, -32.382, 0, 0xca_68_47],
    [-31.237, 34.658, PI, 0xbc_6c_43],
    [3.192, 35.371, PI, 0x48_89_88],
    [32.114, 34.092, PI, 0x4c_79_ac],
];

const slide = (block, f, x, z, a, scale = 1) => {
    block(f, x, z, 2.369 * scale, 2.311 * scale, 4.421 * scale, 'rail', a);

    const arm = (u, v, w, d, h) =>
        block(
            f,
            x + (u * Math.cos(a) - v * Math.sin(a)) * scale,
            z + (u * Math.sin(a) + v * Math.cos(a)) * scale,
            w * scale,
            d * scale,
            h * scale,
            'rail',
            a,
        );

    arm(-2.446, 0, 4.487, 1.08, 1.472);
    arm(1.038, 1.2, 2.289, 2.289, 1.191);
    arm(0, -1.811, 1.049, 2.118, 1.122);
};

const avenueSchool = (cityData, {estate, block, glow, pave, path, tiles, apron}, walk) => {
    const {f, railing, tree, plantedBed, bench} = estate(18);
    // the entrance canopy is set back from the northern pedestrian gate
    const x = -67.325 / 22;

    tiles(
        f,
        [
            [-16.314, 21.317],
            [8.627, 21.321],
            [8.426, 32.931],
            [-16.817, 32.876],
        ],
        2,
    );

    path(f, x, 29.251, -1.941, 54.819, 3.825);

    for (const s of [-1, 1]) {
        block(f, x + s * 6.278, 29.882, 0.262, 0.248, 4.261);
        glow(f, x + s * 3.077, 26.29, 3.676, 0xff_e6_c6);

        for (let i = 0; i < 5; i++) {
            const z = 34.412 + 4.218 * i;
            const u = -2.856 + s * (9.733 + 1.79 * Math.cos(i));
            tree(u, z, 9.996 + 4.941 * Math.cos(i + 3), i % 3 ? 6 : 3);

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    u + 1.211 * s,
                    z + 0.88 * j,
                    0.517 + 0.641 * Math.sin(i + 3) * 0.417,
                    j % 2,
                );
            }
        }

        bench(x + s * 4.238, 37.304, s * PI * 0.5);
        bench(x + s * 3.991, 46.214, s * PI * 0.5);
    }

    block(f, x, 23.645, 8.826, 3.396, 0.792);
    block(f, 5.046, 23.137, 7.56, 2.145, 0.759);
    block(f, x - 9.314, 27.977, 0.156, 0.151, 8.349, 'rail');
    block(f, 24.396, -22.913, 2.698, 2.211, 0.772);
    block(f, -11.121, 10.775, 3.967, 2.214, 0.534);
    glow(f, -11.127, 9.714, 3.151);
    glow(f, -32.676, 2.74, 3.15);
    apron(f, -35.332, -3.123, -30.788, 8.544);
    path(f, -39.593, 2.371, -34.482, 2.412, 3.677);
    path(f, 24.316, -24.287, 24.216, -31.79, 2.712);
    path(f, 44.504, -12.552, 48.199, -12.509, 2.11);
    path(f, 38.877, -32.264, 72.11, -32.71, 2.411);
    pave(f, -21.746, -8.332, 8.917, 11.816);

    tiles(
        f,
        [
            [-20.121, -7.95],
            [8.669, -8.175],
            [8.764, 11.58],
            [-20.989, 11.815],
        ],
        2,
    );

    for (const u of [-15.412, -4.785, 3.428]) {
        for (const z of [-3.418, 5.74]) {
            if (z > 0 && u < -12) {
                continue;
            }

            tree(u, z, 4.213 + 0.827 * Math.cos(u + z), 4, true);

            for (let i = 0; i < 5; i++) {
                plantedBed(
                    u + 1.162 * Math.cos(1.2566 * i),
                    z + 1.222 * Math.sin(1.2566 * i),
                    0.478,
                    1,
                );
            }
        }
    }

    for (const z of [-6.746, 9.914]) {
        for (const avenueSchoolX of [-16.275, -4.899, 3.78]) {
            bench(avenueSchoolX, z, z > 0 ? PI : 0);
        }
    }

    for (let i = 0; i < 9; i++) {
        const u = -37.339 + 8.783 * i;
        tree(u, -37.677 + 0.777 * Math.cos(i), 12.716 + 3.782 * Math.sin(5.43 * i), i % 2 ? 6 : 0);

        if (i > 2) {
            tree(
                u,
                -41.343 + 0.986 * Math.sin(i * 2),
                8.663 + 3.173 * Math.cos(i * 3),
                i % 2 ? 3 : 6,
            );
        }
    }

    for (let i = 0; i < 7; i++) {
        const u = 59.221 + i * 12.165;
        tree(u, -30.98 + Math.cos(i), 12.77 + 2.641 * Math.sin(i), i % 2 ? 6 : 7);

        if (i < 3) {
            block(f, 61.61 + i * 7.75, -28.26, 4.763, 0.137, 2.389, 'rail', -0.016);
        }
    }

    for (const s of [-1, 1]) {
        block(f, 92.211 + s * 28.358, -0.226 + s * 0.479, 1.487, 5.081, 2.122, 'rail', 0.016);

        for (let i = 0; i < 4; i++) {
            bench(60.912 + i * 10.267, s > 0 ? 24.261 : -22.191, s > 0 ? PI : 0);
        }
    }

    // follow the surveyed fence including the diagonal edge alongside the track
    cityData.replacedFences.add(341);

    const line = [
        [151.1, 16.3],
        [151.1, -45.8],
        [129.5, -39.7],
        [115.8, -41.7],
        [85.5, -35.4],
        [83.8, -43.4],
        [40.8, -37.5],
        [39.2, -45.3],
        [-46.5, -43.7],
        [-46.712, -13.751],
        [-46.764, -7.946],
        [-47.067, 60.739],
        [-5.142, 51.358],
        [-0.281, 50.273],
        [151.1, 16.3],
    ];

    for (let i = 1; i < line.length; i++) {
        if (i === 10 || i === 13) {
            continue;
        }

        railing(...line[i - 1], ...line[i], i >= 11 ? blue : green, 1.926, i >= 11 ? 13 : 12);
    }

    for (const z of [-13.618, -7.979]) {
        block(f, -46.739, z, 0.29, 0.269, 2.269, 'rail');
    }

    for (const e of [-1, 1]) {
        railing(-65.834 + e * 7.82, 22.657, -65.834 + e * 7.82, 58.948, 0x34_64_58, 2.267, 12);
        railing(-73.723, 40.821 + e * 18.15, -61.352, 40.821 + e * 18.15, 0x34_64_58, 3.713, 12);

        for (const z of [-17.824, 17.824]) {
            railing(-58.044, 40.884 + z, -59.321, 40.884 + z, 0x34_64_58, 2.331, 12);
        }
    }

    for (let j = 0; j < 9; j++) {
        const z = -18.821 - j * 7.251;

        tree(
            -64.112 + 6.382 * Math.sin(j),
            z,
            8.762 + 6.716 * Math.cos(j * 0.815),
            j % 3 === 0 ? 0 : 6,
        );

        for (const u of [-72.781, -50.281]) {
            tree(
                u + 2.163 * Math.sin(3.77 * j),
                z + 2.312 * Math.sin(j),
                14.091 + 3.833 * Math.cos(j),
                j % 4 ? 3 : 6,
            );
        }
    }

    for (let i = 0; i < 8; i++) {
        const u = -81.465 + i * 4.417;
        tree(u, 14.538 + 2.516 * Math.sin(i), 12.441 + 4.155 * Math.cos(i), i % 3 ? 6 : 0);

        if (i % 2) {
            tree(u, 3.552, 13.118 + 4.616 * Math.sin(i), 6);
        }
    }

    path(f, -83.66, -3.68, -47.317, -3.893, 2.528);
    path(f, -80.187, -6.739, -80.029, 61.674, 2.155);
    walk(f, -77.948, -3.676, -51.267, -3.916, 4);
    walk(f, -29.11, 33.12, -29.984, 55.55, 3);
    walk(f, -2.729, 31.277, -2.124, 50.188, 4);
};

const centre = ({estate, block, glow, pave, path, tiles}, walk) => {
    const {f, railing, tree, bench, plantedBed} = estate(3118, PI * 0.5);

    for (const s of [-1, 1]) {
        railing(13.661 * s, 15.863, 13.638 * s, -12.703, 0x35_38_37, 1.979, 13);
        railing(13.663 * s, 15.864, 1.557 * s, 15.864, 0x35_38_37, 1.983, 13);
        railing(s * 1.798, 16.533, s * 1.82, s > 0 ? 28.115 : 32.613, green, 0.516, 9);

        if (s > 0) {
            railing(1.82, 31.157, 1.82, 33.014, green, 0.516, 9);
        }

        for (let j = 0; j < 4; j++) {
            const x = s * (2.889 + 0.744 * Math.cos(j));
            tree(x, 18.447 + j * 5.439, 10.984 + 3.044 * Math.sin(s + j), j % 2 ? 3 : 6);

            if (s > 0) {
                tree(
                    9.147 + 0.514 * Math.cos(j),
                    18.351 + j * 5.164,
                    12.342 + 4.092 * Math.cos(j),
                    6,
                );
            }
        }

        bench(5.469 * s, 14.763, PI);

        for (let i = 0; i < 7; i++) {
            plantedBed(
                (4.314 + 0.873 * i) * s,
                12.68,
                0.514 + 0.16 * Math.cos(i * s),
                i % 3 ? 1 : 2,
            );
        }
    }

    railing(-13.638, -12.703, 13.641, -12.703, 0x35_38_37, 1.981, 13);
    pave(f, -1.391, 10.984, 1.389, 17.317);
    path(f, 0.043, 14.126, 0.017, 36.73, 2.673);
    path(f, 0, 29.746, 11.858, 29.711, 1.922);
    path(f, -12.135, 13.684, -12.151, -2.019, 1.894);
    path(f, -0.527, 13.831, -12.318, 13.859, 2.138);
    block(f, 0.036, 12.316, 1.917, 2.014, 0.523);
    glow(f, 0, 12.123, 3.076, 0xff_de_b7);
    glow(f, -11.13, -1.496, 2.861);

    tiles(
        f,
        [
            [-12.67, 18.261],
            [-4.016, 18.217],
            [-3.716, 29.332],
            [-12.813, 29.374],
        ],
        2,
    );

    slide(block, f, -6.981, 24.778, -0.066);
    railing(-12.781, 29.366, -3.863, 29.366, 0xd4_a6_38, 0.648, 10);
    railing(-3.863, 29.366, -3.863, 22.341, 0xd4_a6_38, 0.641, 10);
    railing(-3.863, 19.975, -3.863, 18.231, 0xd4_a6_38, 0.641, 10);
    bench(-8.414, 19.522);

    for (const [x, z] of [
        [-8.734, 17.402],
        [-10.717, 17.435],
        [5.912, 16.783],
        [9.641, 17.246],
    ]) {
        tree(x, z, 11.548 + Math.cos(x) * 3.922, 6);
    }

    walk(f, 0.116, 14.617, 0.134, 31.823, 2);

    const u = -66.616,
        v = 14.299;

    pave(f, u - 5.341, v - 3.66, u + 5.33, v + 5.87, 9);
    slide(block, f, u, v, -1.417, 0.87);

    for (const s of [-1, 1]) {
        railing(u + s * 5.311, v - 3.632, u + s * 5.319, v + 5.782, blue, 0.61, 9);
    }

    for (const [x, z] of [
        [-6.355, 32.023],
        [-8.688, 31.964],
        [5.139, 22.175],
        [7.434, 22.239],
    ]) {
        bench(x, z, PI);
    }
};

const garden = ({estate, block, glow, path, tiles}) => {
    const {f, railing, tree, plantedBed, bench} = estate(2953);

    const border = [
        [-51.686, 42.272],
        [-51.618, -43.861],
        [41.028, -42.753],
        [41.082, 14.862],
        [41.162, 18.397],
        [41.31, 42.28],
        [-51.686, 42.272],
    ];

    for (let i = 1; i < border.length; i++) {
        if (i !== 4) {
            railing(...border[i - 1], ...border[i], green, 1.764, i % 3 === 2 ? 12 : 13);
        }
    }

    for (const [x, z, dir] of [
        [19.766, 12.966, 1],
        [-13.328, 12.966, 1],
        [-30.711, 8.074, 1],
        [-2.814, -12.02, -1],
        [25.27, -12.964, -1],
    ]) {
        block(f, x, z + dir * 0.912, 2.282, 2.251, 0.663);
        glow(f, x, z + dir * 1.133, 2.986, 0xff_e9_cf);
        path(f, x, z + dir * 2.569, x, dir * 18.436, 2.572);
    }

    for (const z of [-19.295, 18.427]) {
        path(f, -42.45, z, 39.677, z, 2.58);
    }

    path(f, -42.42, -27.183, -42.476, 27.154, 2.616);
    path(f, 39.653, -25.23, 39.57, 26.355, 2.523);
    path(f, 39.039, 16.641, 47.356, 16.643, 2.574);

    for (const z of [-39.684, 39.327]) {
        for (let i = 0; i < 16; i++) {
            const u = -49.441 + i * 5.731;
            tree(u, z + 1.273 * Math.cos(i), 8.811 + 4.841 * Math.sin(i), i % 2 ? 3 : 6);

            if (i % 4) {
                plantedBed(u, z + 2.243, 0.937 + 0.253 * Math.sin(i));
            }
        }
    }

    for (const [x, z, a] of mashenkaPlayShelters) {
        block(f, x, z, 7.362, 4.252, 2.729, 'rail', a);
        const v = z < 0 ? z + 6.489 : z - 6.537;

        tiles(
            f,
            [
                [x - 5.128, v - 3.127],
                [x + 5.126, v - 3.127],
                [x + 5.125, v + 3.128],
                [x - 5.124, v + 3.129],
            ],
            2,
        );

        block(f, x, v, 2.665, 0.641, 0.795, 'rail', a);
        bench(x - 4.483, v, -PI * 0.5);

        for (const u of [x + 6.731, x - 6.268]) {
            tree(u, z, 8.413 + 3.391 * Math.cos(u), 6);
            tree(u, v, 10.773 + 4.183 * Math.cos(v), 0);
        }
    }

    slide(block, f, -14.163, -12.823, PI, 0.77);

    for (let i = 0; i < 9; i++) {
        tree(-46.557 + 1.154 * Math.sin(i), -29.223 + i * 7.098, 10.614 + 3.266 * Math.cos(i), 6);
    }
};

export const prepareSchool5Grounds = (cityData, helpers) => {
    const walk = createPromenadeLayout(cityData, 581_975);
    avenueSchool(cityData, helpers, walk);
    centre(helpers, walk);
    garden(helpers);
};
