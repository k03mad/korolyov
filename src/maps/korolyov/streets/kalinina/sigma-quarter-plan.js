import {createPromenadeLayout, getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {rasterizeLandPolygon} from '../../terrain/rasterization.js';
import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

import {courtPots, prepareCourtWalls} from './round-court-plan.js';
import {kalininaYard} from './yard-plan.js';

export const sigmaQuarterBuildings = [
    [2226, [3, 9, 28.06]],
    [2229, [3, 4, 12.919]],
    [2392, [5, 4, 18.742]],
    [2272, [3, 14, 43.085]],
    [2273, [3, 14, 43.085]],
    [2393, [3, 14, 43.085]],
];

const {PI} = Math,
    sides = [-1, 1];

const used = s => Array.from(s, c => c === '1');
const iron = 0x34_3d_41;

const square = (tiles, f, x, z, u, v, k = 2, y = -0.022) => {
    tiles(
        f,
        [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ],
        k,
        y,
    );
};

const pt = (t, r) => [Math.cos(t) * r, Math.sin(t) * r];

export const prepareSigmaQuarterGrounds = (
    cityData,
    {estate, frame, tiles, path, apron, hedge, pad, block, glow, lot, pave},
) => {
    const walk = createPromenadeLayout(cityData, 817_984);

    {
        const {f, tree, plantedBed, railing, bench} = estate(2226);
        apron(f, -35.74, 11.583, 38.359, 19.316);
        square(tiles, f, -34.336, 8.113, 34.468, 12.95);
        square(tiles, f, -31.581, -13.343, 31.476, -8.285);
        square(tiles, f, -34.711, -13.214, -31.103, 12.77);
        square(tiles, f, 31.127, -12.331, 34.758, 12.608);
        path(f, -33.132, 12.109, 32.281, 12.142, 1.676, 2);
        path(f, -30.451, -12.809, 31.232, -12.918, 1.304, 2);
        path(f, -33.283, -12.532, -33.38, 12.002, 1.591);
        path(f, 32.203, -12.806, 32.268, 12.284, 1.392);

        for (const s of sides) {
            const x = s * 15.927;
            block(f, x, 9.862, 3.813, 2.898, 0.789);
            block(f, x + 6.573, 9.538, 9.113, 1.161, 0.858, 'metal');
            glow(f, x, 9.661, 3.233);

            for (const u of [19.25, 8.241]) {
                plantedBed(s * u, 11.597, 0.664);
            }
        }

        for (const x of [11.397, -16.855]) {
            block(f, x, -10.217, 3.194, 3.487, 0.838);
            glow(f, x, -10.246, 3.527);
        }

        block(f, -10.276, -9.785, 9.747, 1.324, 0.9, 'metal');

        for (const x of [-27.319, -21.894, 4.676, 17.796, 26.296]) {
            plantedBed(x, -10.786, 1.144);
            railing(x - 2.614, -11.672, x + 2.626, -11.65, 0x59_60_4d, 0.634, 9);
        }

        pad(f, 1.349, 15.433, 0, used('1001101011011'));
        pad(f, -23.595, 15.418, 0, used('10101'));
        pad(f, 26.491, 15.317, 0, used('1101'));
        pad(f, 35.648, 2.416, -PI * 0.5, used('01011'));

        for (let i = 0; i < 6; i++) {
            tree(-37.874 + Math.cos(i) * 1.088, -14.758 + i * 5.857, 12.372, 0, true);
        }

        for (const x of [-24.783, -18.454, 7.991, 13.332, 24.638, 31.012]) {
            tree(x, -21.511, 12.487 + 1.619 * Math.cos(x), 0, true);
        }

        bench(5.542, 10.156, 0);
        bench(-7.661, 10.227, 0);
        walk(f, -29.677, 12.106, 30.153, 12.182, 3);
        walk(f, -28.134, -12.845, 29.348, -12.941, 3);
    }

    {
        const {f, tree, plantedBed, railing, bench} = estate(2229);
        square(tiles, f, -28.851, -12.554, 28.272, -5.588, 1);
        square(tiles, f, -27.933, -6.314, -26.041, 8.619, 1);
        path(f, -28.301, -10.688, 28.259, -10.736, 1.869);
        path(f, -9.836, -11.117, -9.928, -24.648, 1.918);
        path(f, 15.653, -11.105, 15.512, -23.417, 1.927);
        path(f, -21.671, -11.101, -21.724, -24.014, 1.771);
        path(f, -27.993, -10.622, -27.851, 14.112, 1.754);
        path(f, -27.414, 8.96, 24.421, 9.004, 1.782);

        for (const s of sides) {
            block(f, 13.987 * s, -7.645, 2.356, 2.565, 0.695);
            glow(f, 13.987 * s, -7.233, 2.872);
        }

        square(tiles, f, 0.946, -20.127, 13.494, -13.468, 4);
        block(f, 5.641, -17.302, 5.128, 1.21, 2.144, 'metal');
        block(f, 11.164, -17.37, 2.749, 0.534, 0.966, 'metal');

        for (const [x, z, u, v] of [
            [0.913, -20.239, 13.474, -20.243],
            [13.539, -20.236, 13.544, -14.073],
            [10.953, -13.535, 0.917, -13.535],
            [0.917, -13.535, 0.918, -20.238],
        ]) {
            railing(x, z, u, v, 0x39_89_51, 0.654, 9);
        }

        bench(4.976, -18.958, 0);
        bench(7.788, -18.957, 0);
        pad(f, -15.581, -19.571, PI, used('101'));
        pad(f, 21.737, -18.485, PI, used('011'));
        pad(f, -4.478, -19.518, PI, used('010'));

        for (const [x, z, k] of [
            [-25.913, -16.983, 0],
            [-22.394, -14.617, 0],
            [-8.388, -16.541, 7],
            [-5.093, -15.625, 0],
            [0.138, -15.338, 0],
            [13.461, -13.054, 0],
            [18.53, -14.079, 7],
            [23.549, -14.726, 0],
            [-19.295, 12.546, 6],
            [-13.942, 13.657, 7],
            [-8.513, 14.143, 0],
            [15.944, 14.697, 6],
            [24.762, 13.718, 0],
        ]) {
            tree(x, z, 11.584 + Math.cos(x) * 3.264, k, true, true);
            plantedBed(x + 0.313, z + 0.529, 0.713);
        }

        hedge(f, -19.684, 10.751, -6.234, 10.915, 0.789, 11);
        walk(f, -26.782, -10.659, 24.516, -10.735, 3);
    }

    for (const [id, x, z, u, v] of [
        [2272, 18.127, 18.865, -6.475, 7.858],
        [2273, 18.339, 18.219, -6.583, 4.866],
        [2393, 18.403, 18.203, -6.369, 5.619],
    ]) {
        const {f, tree, plantedBed, bench, railing} = estate(id, id === 2272 ? -PI * 0.5 : 0);
        const building = cityData.architecture[id];

        addBuildingVolumes(building, f, [
            [-x, z - 24.223, u, z, 43.085],
            [u, v, 24.223 - x, z, 43.085],
            [-x, -z, u, z - 24.223, 22.197],
            [24.223 - x, v, x, z, 22.197],
        ]);

        const lobby = frame(...f.at(u, v), f.a - PI * 0.75);
        block(lobby, 0, 1.548, 3.643, 3.648, 3.034);
        block(lobby, 1.168, 3.726, 1.293, 0.831, 0.386);
        block(f, u + 0.219, v - 3.611, 0.468, 3.074, 3.213);
        block(f, u + 3.611, v - 0.218, 3.074, 0.466, 3.213);

        if (id !== 2393) {
            block(f, u + 3.173, v - 0.742, 1.447, 1.177, 0.415);

            if (id === 2272) {
                block(f, u + 0.744, v - 3.175, 1.179, 1.446, 0.411);
            }
        }

        glow(lobby, 0, 2.935, 3.108);

        const porch = (porchX, porchZ, a = 0, w = 3.186) => {
            const s = frame(...f.at(porchX, porchZ), f.a + a);
            block(s, 0, 2.214, w, 4.256, 2.081);
            glow(s, 0.066, 1.016, 3.737);
        };

        apron(f, u - 0.338, -z - 0.155, x + 0.261, v + 0.193);

        if (id === 2272) {
            const cover = cityData.plantingCover;
            pave(f, -x - 0.134, z - 0.121, x + 0.521, z + 5.838, 7);
            pave(f, -x - 5.73, -z - 0.292, -x + 0.168, z + 0.041, 7);
            pave(f, -x + 0.233, z + 0.148, x - 0.117, z + 4.443, 2, cover);
            pave(f, -x - 4.555, -z + 0.133, -x - 0.122, z - 0.126, 2, cover);
            square(tiles, f, -x + 0.221, z + 4.387, x + 0.521, z + 5.471);
            square(tiles, f, -x - 5.561, -z + 3.226, -x - 4.362, z - 0.073);

            for (const [a, b, c, e] of [
                [-10.985, z - 0.121, -6.581, z + 4.456],
                [10.421, z - 0.121, 16.817, z + 4.457],
                [-x - 4.531, -z + 0.563, -x + 0.165, -z + 5.475],
                [-x - 4.537, 2.411, -x + 0.143, 5.812],
            ]) {
                square(tiles, f, a, b, c, e);
            }

            for (const [a, b, h, k] of [
                [-20.433, -8.351, 9.951, 0],
                [-21.064, -1.774, 4.224, 3],
                [-21.375, 8.981, 11.971, 6],
                [-20.179, 16.471, 12.12, 0],
                [8.501, 22.047, 6.531, 0],
            ]) {
                tree(a, b, h, k, true);
                plantedBed(a - 0.537, b - 0.351, 1.118);
            }

            for (let i = 0; i < 8; i++) {
                plantedBed(-19.616, -8.197 + i * 1.231, 0.747 + 0.217 * Math.cos(i));
            }
        } else {
            square(tiles, f, -x - 0.134, z - 0.121, x + 0.521, z + 5.838);
            square(tiles, f, -x - 5.73, -z - 0.292, -x + 0.168, z + 0.041);
        }

        square(tiles, f, x - 0.154, v - 0.028, x + 4.486, z + 0.727);
        square(tiles, f, -x - 0.174, -z - 4.424, u + 0.632, -z + 0.091);

        if (id === 2393) {
            path(f, u + 2.831, -z - 0.512, u + 2.858, -z + 4.782, 1.422);
            path(f, u + 2.858, -z + 4.782, u + 3.651, -z + 6.397, 1.426);
            path(f, u + 3.651, -z + 6.397, u + 3.651, v - 3.348, 1.429);
        } else {
            path(f, u + 3.628, -z - 1.026, u + 3.679, v - 3.393, 1.761);
        }

        const raised = id === 2272;
        const passage = raised ? 3.621 : 3.347;
        const depth = raised ? 2.668 : 2.113;
        const span = raised ? 3.361 : 4.063;
        const h = raised ? 1.38 : 0.26;
        path(f, u + 3.653, v - passage, x - 0.616, v - passage, 1.718);
        block(f, u + depth * 0.5, -z + 3.923, depth, span, h);
        block(f, x - 3.923, v - depth * 0.5, span, depth, h);

        if (raised) {
            block(f, u + 1.482, -z + 1.476, 2.388, 1.587, 1.344);
            block(f, x - 1.473, v - 1.481, 1.584, 2.396, 1.344);
        }

        glow(f, u + 1.306, -z + 3.817, 3.017);
        glow(f, x - 3.801, v - 1.348, 3.044);

        for (const d of [4.127, 8.35, 12.419, 16.72, 21.032, 25.351]) {
            if ((id === 2272 && d < 14) || (id === 2273 && d < 13)) {
                continue;
            }

            plantedBed(-x + d, z + 2.661, 0.774, 2);

            if (id === 2273 || id === 2272) {
                continue;
            }

            tree(-x + d, z + 5.81, 10.367 + Math.sin(d), d > 18 ? 6 : 0, true);
        }

        lot(f, u + 3.388, -z + 6.028);

        if (id === 2272) {
            pad(f, 5.673, 0.496, PI, used('1101'));
            pad(f, 0.716, -8.664, -PI * 0.5, used('001'));
        } else if (id === 2273) {
            pad(f, 0.542, -8.349, -PI * 0.5, used('1100'));
            pad(f, 4.916, -0.436, PI, used('00'));
        } else {
            pad(f, 0.996, -9.285, -PI * 0.5, used('101'));
            pad(f, 5.727, -1.299, PI, used('1011'));
        }

        if (id === 2272) {
            for (const [px, pz] of [
                [9.349 - x, z + 1.342],
                [x - 4.421, z + 0.818],
            ]) {
                block(f, px, pz + 0.711, 4.076, 1.988, 2.091);
                block(f, px - 0.786, pz + 2.316, 1.728, 1.417, 1.516);
                glow(f, px, pz + 1.181, 3.543);
            }

            porch(-x - 0.316, -z + 3.267, PI * 0.5);
            block(f, -x - 2.039, 4.173, 4.122, 2.524, 2.096);
            path(f, -x + 3.147, z + 4.852, x - 2.171, z + 4.829, 0.867);
            path(f, -x - 4.739, -z + 5.358, -x - 5.362, z - 1.715, 1.068);
            walk(f, -x + 3.531, z + 4.858, x - 2.474, z + 4.852, 2);
            railing(-14.862, 21.177, -14.921, 23.112, iron, 0.803, 9);

            for (const [a, innerB] of [
                [-16.253, 21.308],
                [-14.211, 21.812],
                [-4.946, 22.353],
                [4.163, 21.941],
            ]) {
                tree(a, innerB, 7.613 + 0.513 * Math.sin(innerB), 0, true);
            }
        } else if (id === 2273) {
            porch(4.487 - x, z + 0.623, 0, 3.688);
            porch(x - 3.277, z + 0.326);
            block(f, 10.391 - x, z + 2.511, 3.215, 3.337, 2.623);
            path(f, -x + 0.056, z + 6.392, x + 0.631, z + 6.328, 1.988);

            for (let j = 0; j < 4; j++) {
                plantedBed(-4.236 + 3.71 * j, z + 3.195, 0.634, 1);
            }

            walk(f, -x + 1.227, z + 6.394, x + 0.279, z + 6.358, 3);
            apron(f, -x - 9.362, -z + 1.519, -x - 4.816, z - 3.276);

            for (let i = 0; i < 5; i++) {
                const w = i * 6.676 - 14.543;
                tree(-23.629, w, 10.756 + Math.cos(i) * 2.113, i % 3 ? 0 : 6, true);
            }
        } else {
            square(tiles, f, -31.387, -14.786, -22.981, 18.149);
            path(f, -24.243, -17.421, -24.438, 30.612, 2.083);
            path(f, -24.433, 23.613, x + 1.149, 23.717, 2.197);
            walk(f, -24.283, -16.251, -24.362, 28.322, 3);

            for (let j = 0; j < 6; j++) {
                const innerV = -15.327 + j * 7.627;
                tree(-28.532, innerV, 11.347 + 3.214 * Math.cos(j), j % 3 ? 0 : 6, true);
                plantedBed(-27.728, innerV - 1.317, 1.473);
            }

            bench(-26.211, 1.091, -PI * 0.5);
            hedge(f, -31.686, -15.483, -31.847, 19.203, 0.922, 11);
            const drive = frame(...kalininaYard);
            // для рассеянных по городу деревьев сохранить прежнюю маску стоянки
            const cover = cityData.plantingCover;

            const formerBays = [
                [-9.35, 49.34],
                [9.059, 49.51],
                [9.013, 56.74],
                [-9.324, 56.726],
            ];

            rasterizeLandPolygon(
                formerBays.flatMap(p => drive.at(...p).map(m => m * 10)),
                null,
                (start, end) => {
                    for (let index = start; index < end; index++) {
                        cover.set(index, 6);
                    }
                },
            );

            apron(drive, 16.128, 39.47, 33.844, 46.336, -0.024, cover);
            apron(drive, 17.425, 49.893, 25.745, 56.372, -0.024, cover);
            pad(drive, 25.194, 42.42, PI, used('111111'), 2.783, cover);
            pad(drive, 21.464, 53.637, 0, used('010'), 2.83, cover);
        }
    }

    {
        // eight ventilation shafts and a ring of cast stone planters on the common deck
        const {f} = estate(2272, -PI * 0.5);
        const centre = frame(...f.at(24.44, -24.06), f.a - 0.068);

        for (let i = 0; i < 12; i++) {
            const a = (i * PI) / 6,
                b = a + PI / 6;

            tiles(
                centre,
                [pt(a, 0.59), pt(a, 24.18), pt(b, 24.18), pt(b, 0.59)],
                'asphalt',
                -0.028,
            );
        }

        apron(centre, -1.23, -1.23, 1.23, 1.23);

        for (let i = 0; i < 8; i++) {
            const a = (i * PI) / 4 + 0.181;
            block(centre, 7.744 * Math.cos(a), 7.744 * Math.sin(a), 1.516, 1.53, 2.121);
        }

        const cover = cityData.plantingCover;

        tiles(
            centre,
            [
                [1.105, -27.447],
                [14.438, -27.447],
                [14.438, -21.054],
                [1.105, -21.054],
            ],
            'asphalt',
            -0.032,
            cover,
        );

        tiles(
            centre,
            [
                [22.367, -9.327],
                [24.487, -9.327],
                [24.487, 3.911],
                [22.367, 3.911],
            ],
            'asphalt',
            -0.041,
            cover,
        );

        apron(centre, 24.477, -9.327, 33.487, 3.911, -0.032, cover);
        prepareCourtWalls(centre, block);

        for (const [x, z] of courtPots) {
            block(centre, x, z, 1.314, 1.315, 0.648);
        }
    }

    {
        const {f, railing, tree, plantedBed} = estate(2392);
        const building = cityData.architecture[2392];
        const entrance = getCourtyardEdgeFrame(frame, building, 3);
        const north = getCourtyardEdgeFrame(frame, building, 2);
        const south = getCourtyardEdgeFrame(frame, building, 4);
        block(entrance, 0, 1.882, 6.58, 3.717, 4.291);
        block(entrance, -7.198, 1.328, 7.981, 1.326, 0.867, 'metal');
        block(entrance, 6.626, 1.328, 6.839, 1.326, 0.867, 'metal');
        block(south, -7.305, 1.429, 3.764, 1.701, 1.649, 'metal');
        block(south, 9.388, 0.739, 2.074, 1.436, 0.205);
        block(south, 13.332, 1.307, 5.186, 2.492, 4.118);
        block(north, -2.116, 1.307, 7.708, 2.492, 4.118);
        block(north, 3.669, 0.739, 2.074, 1.436, 0.205);
        const rear = getCourtyardEdgeFrame(frame, building, 1);
        block(rear, 11.418, 1.596, 5.419, 3.221, 17.74, 'metal');
        block(rear, -15.08, 1.377, 4.817, 2.741, 4.15);
        square(tiles, f, 19.273, -22.582, 26.857, 22.219);
        square(tiles, f, 26.251, -2.16, 35.821, 2.491);
        apron(f, -26.136, 20.62, 25.89, 27.936);
        apron(f, -4.165, -27.819, 26.351, -19.684);
        apron(f, -27.532, 3.97, -20.908, 22.613);

        tiles(
            f,
            [
                [-24.433, 5.072],
                [-2.279, -22.178],
                [3.567, -19.713],
                [-20.81, 10.36],
            ],
            'asphalt',
        );

        path(f, 26.374, -26.716, 26.108, 28.59, 1.771, 2);
        path(f, 24.741, 0.397, 35.364, 0.363, 2.576, 2);
        path(south, -18.385, 4.879, 26.511, 4.903, 1.731);
        path(south, 1.949, 0.467, 1.949, 4.874, 2.237);
        path(south, 6.807, 0.411, 6.807, 4.874, 1.21);
        path(south, 9.388, 1.637, 9.388, 4.874, 1.687);
        lot(f, -11.721, 22.649);
        walk(f, 26.358, -21.352, 26.147, 19.478, 5);
        walk(south, 2.467, 4.889, 19.913, 4.914, 2);

        const lawn = estate(south);
        lawn.railing(10.911, 3.7, 15.782, 3.7, 0x36_68_94, 0.552, 9);

        for (const x of [10.911, 15.782]) {
            lawn.railing(x, 2.628, x, 3.7, 0x36_68_94, 0.552, 9);
        }

        for (const x of [11.578, 12.644, 14.133, 15.21]) {
            lawn.plantedBed(x, 3.213, 0.689, 1);
        }

        for (const s of sides) {
            pad(f, 30.246, 10.691 * s, -PI * 0.5, used(s < 0 ? '11011' : '10110'));
            const z = 16.391 * s;

            for (const u of [21.621, 23.591]) {
                tree(u, z, 4.529 + 1.692 * s, 4, true);
                tree(u, z + 2.361 * s, 4.263, 4, true);
                plantedBed(u, z - 1.933 * s, 0.912);
            }

            railing(21.046, z - 3.398 * s, 24.535, z - 3.398 * s, 0x36_68_94, 0.544, 9);
            railing(24.535, z - 3.398 * s, 24.618, z + 3.711 * s, 0x36_68_94, 0.544, 9);
            glow(entrance, s * 1.381, 1.497, 4.145);
        }

        glow(f, 1.603, 21.129, 3.201);
        glow(f, 4.741, -20.984, 3.148);
    }
};
