import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const green = 0x2d_59_4a;

export const prepareSchool7Grounds = (
    cityData,
    {estate, block, glow, pave, path, apron, hedge, tiles},
) => {
    const {f, railing, tree, plantedBed, bench} = estate(2416);
    const walk = createPromenadeLayout(cityData, 711_708);
    cityData.replacedFences.add(286);

    const boundary = [
        [-8.531, 19.831],
        [-32.37, 19.798],
        [-31.82, -11.08],
        [-44.23, -11.18],
        [-41.91, -117.56],
        [46.49, -115.5],
        [46.47, -14.8],
        [33.11, -13.5],
        [33.24, 2.053],
        [33.31, 7.131],
        [33.45, 19.91],
        [-4.311, 19.846],
    ];

    for (let i = 1; i < boundary.length; i++) {
        if (i === 9) {
            continue;
        }

        const front = i === 1 || i === boundary.length - 1;
        railing(...boundary[i - 1], ...boundary[i], green, front ? 2.151 : 1.961, front ? 13 : 12);
    }

    for (const s of sides) {
        const x = -6.421 + 2.106 * s;
        block(f, x, 19.84, 0.274, 0.25, 2.535, 'rail');
        railing(x, 19.831, x + 0.082 * s, 17.864, green, 2.117, 13);
    }

    for (const z of [1.961, 7.257]) {
        block(f, 33.262, z, 0.236, 0.227, 2.319, 'rail');
    }

    block(f, 6.831, 17.114, 0.149, 0.153, 12.76, 'rail');
    block(f, -17.85, -16.586, 9.899, 13.243, 5.928);
    block(f, -5.942, 11.834, 10.07, 2.933, 0.534);
    glow(f, -5.941, 11.771, 3.664);

    for (const x of [-21.417, 19.483]) {
        glow(f, x, 10.79, 4.089, 0xff_db_94);
    }

    for (const x of [-8.574, -4.272]) {
        glow(f, x, 19.846, 2.524);
    }

    tiles(
        f,
        [
            [-8.913, 18.678],
            [-3.933, 18.697],
            [-4.596, 34.614],
            [-9.757, 34.611],
        ],
        'asphalt',
        -0.041,
    );

    apron(f, -23.53, 10.188, 23.893, 16.33);
    apron(f, -12.15, 16.311, -0.624, 19.976);
    apron(f, -8.893, -25.83, 6.076, -0.894);
    path(f, -6.523, 20.448, -7.153, 33.823, 4.823);
    path(f, 25.366, 4.253, 34.241, 4.36, 5.012);
    path(f, 25.479, 16.579, 25.166, -74.52, 4.821);
    path(f, 25.478, 15.182, 20.679, 15.358, 3.188);
    path(f, 23.77, -73.468, -30.393, -73.566, 4.526);
    path(f, -5.774, -76.376, -5.546, -22.614, 3.311);
    path(f, -1.837, -13.188, 25.422, -13.686, 2.32);
    path(f, -28.61, -22.501, -28.432, -15.58, 2.61);
    path(f, -28.586, -15.569, -26.215, -15.571, 2.593);
    path(f, -26.21, -15.677, -26.249, 13.559, 2.164);
    path(f, -26.184, 13.526, -22.226, 13.526, 2.165);

    for (const [x, z, u, v] of [
        [-30.966, 21.242, -11.105, 21.282],
        [-2.477, 21.328, 32.024, 21.381],
        [-10.294, 20.431, -10.856, 32.613],
        [-2.491, 20.721, -3.092, 32.661],
        [-29.843, 31.247, -11.281, 31.833],
        [-1.012, 31.896, 34.376, 32.071],
    ]) {
        hedge(f, x, z, u, v, 1.178, 11);
    }

    for (const x of [-29.17, -22.673, -14.418, 0.043, 6.473, 14.197, 21.311, 31.406]) {
        const y = 25.636 + 2.317 * Math.sin(x * 1.168);
        tree(x, y, 12.327 + 2.249 * Math.cos(x), Math.abs(x) % 4 < 1 ? 6 : 0);
        plantedBed(x + 1.676, y + 1.217, 1.614, 2);

        if (x > 0) {
            tree(x - 1.771, 17.928, 7.244 + 0.421 * Math.cos(x), Math.abs(x % 3) < 1 ? 4 : 3);
        }
    }

    for (let i = 0; i < 14; i++) {
        const x = -25 + 3.627 * i;

        if (Math.abs(x + 6.21) < 6.13) {
            continue;
        }

        plantedBed(x, 17.929, 1.19, i % 2 ? 0 : 1);
        plantedBed(x + 1.329, 18.417, 0.818, i % 2 ? 1 : 0);
    }

    for (const x of [-27.072, -13.047, 4.772, 19.228]) {
        bench(x, 30.068);

        if (x > 0) {
            bench(x, 12.127);
        }
    }

    walk(f, -6.271, 14.193, -7.022, 33.842, 2, -0.024);

    for (let i = 0; i < 9; i++) {
        const x = -38 + 10.145 * i;
        tree(x, -114.439 + 0.736 * Math.sin(i), 14.36 + 2.317 * Math.cos(2 * i), i % 4 ? 7 : 6);
    }

    for (let i = 0; i < 12; i++) {
        const z = -17.41 - i * 8.116;

        for (const s of sides) {
            const x = s > 0 ? 42.196 + Math.cos(i * 0.441) : -39.441 + Math.sin(i * 0.775);
            tree(x, z, 12.593 + 3.644 * Math.sin(i * 1.448), i % 5 ? 7 : 6);
            plantedBed(x + s * 0.693, z + 2.771, 1.483, i % 3 ? 0 : 2);
        }

        if (i < 7) {
            tree(18.159, z - 1.251, 10.327 + 2.447 * Math.cos(i), i % 3 ? 6 : 0);

            if (i % 2) {
                bench(20.818, z, -PI * 0.5);
            }
        }
    }

    for (const s of sides) {
        railing(-8.454 + s * 22.951, -112.693, -8.454 + s * 22.951, -78.028, 0x34_64_58, 3.517, 12);
        railing(-31.392, -95.502 + s * 17.209, -9.938, -95.502 + s * 17.209, green, 2.14, 12);
        railing(-6.574, -95.502 + s * 17.209, 14.507, -95.502 + s * 17.209, green, 2.14, 12);

        for (let i = 0; i < 3; i++) {
            bench(17.273, -103.766 + 7.631 * i, PI * 0.5);
        }
    }

    for (let i = 0; i < 4; i++) {
        bench(20.172, -21.387 - i * 11.643, -PI * 0.5);
    }

    walk(f, -5.524, -30.553, -5.802, -72.296, 3);
    walk(f, 26.091, -23.263, 26.134, -72.632, 3);
    // apron beside the school hall and the separate yard behind the main block
    pave(f, -38.546, -70.679, -7.342, -21.32);
    apron(f, -31.648, -70.358, -9.132, -66.716);
    apron(f, 2.144, -57.291, 14.892, -23.564);

    addBuildingVolumes(cityData.architecture[2416], f, [
        [-22.87, -10.25, -8.688, 10.29, 18.37],
        [-8.688, -1.519, 7.227, 10.296, 18.37],
        [7.227, -9.957, 22.842, 10.29, 18.37],
        [-22.798, -23.191, -12.887, -10.143, 5.967],
    ]);
};
