import {random} from '../../../../core/planar.js';
import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';
import {
    papaninParkOrigin,
    papaninParkPaths,
    papaninParkLights,
    papaninTeaHousePosition,
    papaninBustPosition,
    papaninStagePosition,
    papaninMainGate,
    papaninParkingGate,
    papaninCabins,
    papaninRangerHut,
    papaninPlayTower,
    papaninToddlerArea,
    papaninTableTennisPositions,
    papaninFitnessArea,
    papaninSwingPositions,
    papaninChessArea,
    papaninDecks,
    papaninDogRun,
    papaninRestArea,
} from '../papanin/layout.js';

const {PI} = Math;

export const papaninParkBuildings = [
    [3199, [4, 2, 9.083]],
    [3288, [4, 1, 5.043]],
];

const getTreeType = rnd => {
    if (rnd() < 0.56) {
        return 5;
    }

    return rnd() < 0.67 ? 6 : 7;
};

const getRowX = z => {
    if (z < -62) {
        return -51;
    }

    return z < 33 ? -108 : -156;
};

export const preparePapaninParkGrounds = (
    cityData,
    {estate, frame, block, glow, pad, entry, tiles, path, apron, hedge},
) => {
    const {f, tree, plantedBed, bench, railing} = estate(papaninParkOrigin);
    const walk = createPromenadeLayout(cityData, 148_727);
    const at = ([x, z, a]) => frame(...f.at(x, z), a);

    const patch = (g, x, z, u, v, k = 2, h = -0.017) =>
        tiles(
            g,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    const court = (q, x, z, t = 2) => {
        const g = at(q);
        patch(g, -x, -z, x, z, t);
        return g;
    };

    const screen = (rows, k = 13, tint = 0xde_da_cc, h = 2.215) => {
        for (let i = 1; i < rows.length; i++) {
            railing(...rows[i - 1], ...rows[i], tint, h, k);
        }
    };

    // the old continuous enclosure includes a separate construction site and the houses at 1A and 1B
    cityData.replacedFences.add(396);

    screen([
        [4.595, -142.919],
        [59.914, -144.985],
        [83.968, -121.884],
        [92.954, 188.318],
        [-47.957, 195.046],
    ]);

    screen([
        [-60.957, 195.661],
        [-139.181, 199.672],
        [-159.129, 180.712],
        [-167.532, 40.392],
    ]);

    screen(
        [
            [-167.532, 40.392],
            [-119.086, 38.326],
            [-108.796, -41.383],
            [-55.86, -78.992],
            [-57.77, -140.591],
        ],
        17,
        0xb7_b8_ad,
        2.433,
    );

    screen([
        [-57.77, -140.591],
        [0.465, -142.758],
    ]);

    screen(
        [
            [-167.532, 40.392],
            [-173.393, -53.435],
            [-176.919, -116.784],
        ],
        17,
        0x45_73_6e,
        2.344,
    );

    screen(
        [
            [-178.241, -127.716],
            [-178.858, -135.964],
            [-103.333, -138.764],
        ],
        14,
        0xb1_b1_a3,
        2.411,
    );

    screen(
        [
            [-97.426, -139.006],
            [-57.77, -140.591],
        ],
        17,
        0x70_61_50,
        2.175,
    );

    screen(
        [
            [-103.173, -138.669],
            [-102.336, -95.482],
        ],
        17,
        0xb2_ac_96,
        2.472,
    );

    screen(
        [
            [-109.532, -42.192],
            [-174.986, -40.17],
        ],
        17,
        0x66_71_5c,
        2.374,
    );

    // separate gate for cars on Mayakovskogo, with two lanes and the pedestrian approach beyond them
    const parking = at(papaninParkingGate);
    apron(parking, -4.228, -24.896, 58.951, 0.079);
    apron(parking, -4.226, -0.093, 4.237, 8.269);
    patch(parking, -5.198, -25.979, 59.919, -24.846);
    patch(parking, -8.832, -23.972, -4.228, 7.194);
    entry(1104, 1, 277.46, 288.373);
    block(parking, 0, -1.152, 0.516, 1.577, 1.363, 'metal');

    for (const z of [-3.884, -21.426]) {
        const face = z < -8 ? 0 : PI;

        pad(
            parking,
            30.546,
            z,
            face,
            Array.from(z < -8 ? '011011101100110110' : '010110010101001110', v => v === '1'),
            2.885,
        );
    }

    const lot = (x, z, u, v) =>
        railing(
            ...f.local(...parking.at(x, z)),
            ...f.local(...parking.at(u, v)),
            0xdd_db_ca,
            2.193,
            13,
        );

    lot(-4.192, 0, -4.188, -24.927);
    lot(-4.188, -24.927, 58.972, -24.936);
    lot(58.972, -24.936, 58.972, 0);
    block(f, -57.954, 194.987, 0.128, 0.147, 0.872, 'rail');
    block(f, -59.975, 195.117, 0.128, 0.147, 0.872, 'rail');

    for (const [x, z] of [
        [1.155, -142.264],
        [3.748, -142.36],
    ]) {
        block(f, x, z, 0.141, 0.161, 0.94, 'rail');
    }

    for (const q of [papaninMainGate, papaninParkingGate]) {
        block(at(q), 4.837, -1.847, 1.121, 0.262, 2.479, 'rail');
        glow(at(q), 2.589, -1.845, 3.664, 0xff_de_9c);
    }

    for (const [width, row] of papaninParkPaths) {
        for (let i = 1; i < row.length; i++) {
            const [x, z] = row[i - 1],
                [u, v] = row[i];

            const l = Math.hypot(u - x, v - z);

            const dx = ((u - x) * 0.714) / l,
                dz = ((v - z) * 0.714) / l;

            path(f, x - dx, z - dz, u + dx, v + dz, width, 1);

            if ((l > 17.383 && width > 3.32) || (l > 24.381 && z < -155)) {
                walk(f, x, z, u, v, l > 35 ? 3 : 2);
            }

            if (l < 23.593 || width < 3.12) {
                continue;
            }

            const a = Math.atan2(v - z, u - x);
            const turn = Math.sin(a);
            const cos = Math.cos(a);
            const reach = width * 0.5 + 1.092;

            const b = x + (u - x) * 0.464 - reach * turn,
                c = z + (v - z) * 0.464 + reach * cos;

            if (
                (b > -41 && b < 39 && c > -58 && c < 18) ||
                (Math.abs(c - 69) < 15 && Math.abs(b + 38) < 14)
            ) {
                continue;
            }

            bench(b, c, a + PI);
            patch(frame(...f.at(b, c), a), -1.837, -1.42, 1.86, 0.846);
        }
    }

    for (const [x, z, a] of papaninParkLights) {
        block(f, x, z, 0.218, 0.221, 4.822, 'rail');
        glow(f, x - 0.844 * Math.sin(a), z + 0.844 * Math.cos(a), 4.439, 0xff_de_b1);
    }

    for (const q of papaninCabins) {
        const g = court(q, 4.881, 3.343);
        block(g, 0, 0, 6.927, 3.654, 3.45);
        glow(g, 0, 2.113, 2.684);
    }

    block(at(papaninRangerHut), 0, 0, 2.779, 3.414, 3.118);
    patch(f, -66.984, 186.16, -60.561, 194.574);
    const cafe = court(papaninTeaHousePosition, 9.581, 9.221, 3);
    block(cafe, -0.238, -0.782, 12.284, 10.837, 5.708);
    block(cafe, -4.196, 5.482, 4.826, 1.914, 3.142);
    block(cafe, 4.134, 5.412, 3.991, 1.336, 3.11);

    for (const x of [-4.86, -1.933, 3.733]) {
        glow(cafe, x, 4.575, 2.93, 0xff_c4_78);
    }

    for (let i = 0; i < 5; i++) {
        plantedBed(-53.683 + Math.cos(i * 0.451) * 1.147, 73.162 + i * 1.561, 1.343, i % 2);
    }

    const bust = at(papaninBustPosition);

    for (let i = 0; i < 16; i++) {
        const polar = (j, r) => [Math.cos((j * PI) / 8) * r, Math.sin((j * PI) / 8) * r];

        tiles(
            bust,
            [polar(i, 0.124), polar(i + 1, 0.124), polar(i + 1, 4.671), polar(i, 4.671)],
            2,
            -0.012,
        );
    }

    block(bust, 0, 0, 1.669, 1.425, 3.267);

    for (const s of [-1, 1]) {
        glow(bust, s * 0.812, 1.239, 0.391, 0xff_dd_a4);
        tree(-43 + 6.84 * s, -117.555, 21.381, 4);
    }

    const stage = court(papaninStagePosition, 9.663, 7.429);
    block(stage, 0, -1.082, 9.171, 5.328, 4.687);

    for (const x of [-3.87, 3.87]) {
        glow(stage, x, 1.271, 3.707);
    }

    patch(f, -28.312, 59.705, -6.519, 75.688, 3);
    patch(f, -27.886, 54.394, -18.802, 59.737);
    block(at(papaninPlayTower), -0.484, -0.125, 7.444, 6.199, 5.883, 'rail');
    patch(at(papaninPlayTower), -14.192, -13.313, 14.185, 11.021, 1);
    const little = court(papaninToddlerArea, 12.111, 6.191);
    block(little, -3.491, -0.24, 2.621, 3.622, 2.756, 'rail');
    block(little, 4.186, 0, 4.291, 1.133, 2.787, 'rail');
    patch(at(papaninFitnessArea), -27.936, -5.782, 30.25, 7.114, 4);

    for (const q of papaninTableTennisPositions) {
        block(at(q), 0, 0, 1.625, 2.866, 0.967, 'rail');
    }

    block(at(papaninFitnessArea), 0, 0, 11.517, 4.429, 2.573, 'rail');

    for (const q of papaninSwingPositions) {
        block(court(q, 5.366, 4.652, 1), 0, 0, 7.393, 2.243, 2.967, 'rail');
    }

    const board = court(papaninChessArea, 4.944, 3.349, 3);

    for (const x of [-2.121, 2.121]) {
        block(board, x, 0, 2.27, 2.381, 0.889, 'rail');
    }

    for (const q of papaninDecks) {
        const g = court(q, 3.627, 2.272);
        block(g, 0, 0, 6.458, 2.131, 2.992, 'rail');
    }

    const pet = at(papaninDogRun);
    patch(pet, -18.31, -17.07, 18.31, 17.07, 'earth');
    const dogRails = estate(pet).railing;

    const perimeter = [
        [-9.347, -17.165],
        [18.371, -17.165],
        [18.371, 17.165],
        [-18.371, 17.165],
        [-18.371, -17.165],
        [-12.062, -17.165],
    ];

    for (let i = 1; i < perimeter.length; i++) {
        dogRails(...perimeter[i - 1], ...perimeter[i], 0x38_48_3a, 1.911, 12);
    }

    const rest = court(papaninRestArea, 6.182, 5.22, 2);
    block(rest, 0, 0.087, 6.881, 5.41, 3.879);

    for (const [x, z] of [
        [-98.885, -104.435],
        [-129.462, -63.946],
        [-76.124, -125.014],
        [-116.395, 93.15],
    ]) {
        tree(x, z, 17.116, 1);
    }

    // the island is mostly lawn, with old pine trunks and small ornamental trees between paths
    const rnd = random(229_498);

    for (let x = -174.922; x < 92; x += 4.217) {
        const z = -165.219 - 0.045 * x + (rnd() - 0.5) * 17;

        if (Math.abs(x - 2) < 4.836 || Math.abs(x + 81.61) < 3.19) {
            continue;
        }

        tree(x, z, 13.47 + rnd() * 11.402, getTreeType(rnd));

        if (rnd() < 0.55 && !cityData.courtSurface(...f.at(x, z))) {
            plantedBed(x, z, 0.823 + 0.91 * rnd(), 2);
        }
    }

    for (let z = -131.427; z < 187; z += 7.823) {
        for (let x = getRowX(z); x < 87; x += 8.214) {
            const u = x + rnd() * 6.811,
                v = z + rnd() * 5.677;

            if (
                (u > -44 && u < 47 && v > -53 && v < 19) ||
                (u > -59 && u < 2 && v > 39 && v < 95)
            ) {
                continue;
            }

            const kind = rnd();

            let treeType;

            if (kind < 0.48) {
                treeType = 5;
            } else if (kind < 0.889) {
                treeType = 6;
            } else {
                treeType = kind < 0.941 ? 7 : 0;
            }

            tree(u, v, 17.743 + rnd() * 11.163, treeType);
        }
    }

    for (const [x, z] of [
        [-5.533, -136.433],
        [7.903, -141.343],
        [24.449, -117.116],
        [-34.523, -50.82],
        [-39.117, -35.543],
        [-13.768, -52.09],
        [-31.914, -27.68],
        [-34.628, -18.275],
        [1.696, -18.553],
        [15.354, -19.927],
        [28.13, -9.41],
        [-49.664, 67.011],
        [-54.386, 79.983],
        [-33.137, 90.315],
        [-8.507, 76.615],
        [-1.193, 59.463],
        [-70.23, 179.325],
    ]) {
        tree(x, z, 18.641 + 5.366 * rnd(), rnd() < 0.449 ? 5 : 6, true);
    }

    hedge(f, -36.517, 74.66, -29.334, 78.91, 0.537, 11);
};
