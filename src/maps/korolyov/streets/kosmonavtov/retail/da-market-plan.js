import {rect} from '../../../../../core/planar.js';
import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

export const daMarketBuildingSpecs = [
    [5071, [5, 1, 6.412]],
    [5021, [5, 1, 4.817]],
    [5108, [5, 1, 3.569]],
    [5069, [5, 1, 3.816]],
];

// the high fascia over the entrance projects over both the front and return doors
export const daStoreOutline = [
    [28.83, -12.61],
    [28.87, -7.948],
    [25.531, -7.948],
    [25.531, 9.391],
    [12.464, 9.391],
    [12.464, 12.59],
    [-22.66, 12.61],
    [-22.65, -3.64],
    [-28.87, -3.68],
    [-28.82, -12.61],
];

export const getDaStoreFootprint = b =>
    daStoreOutline.flatMap(([x, z]) => [
        (b.x + x * b.c - z * b.s) * 10,
        (b.z + x * b.s + z * b.c) * 10,
    ]);

export const meatMarketOutline = [
    [-1.38, -8.26],
    [-1.39, -2.14],
    [17.48, -2.05],
    [17.51, 8.28],
    [-17.51, 8.28],
    [-17.43, -8.28],
];

export const daMarketStalls = {
    5108: [
        [-22.841, -12.682, -2.707, 1.732],
        [-9.945, 3.374, -2.314, 1.729],
    ],
    5069: [
        [-12.424, -2.644, -2.199, 2.218],
        [0.474, 12.433, -2.193, 2.217],
    ],
};

const turn = id => (id === 5069 ? Math.PI : 0);

// the shopping rows have open passages from the avenue towards the flats
export const addDaMarketStallColliders = (b, add) => {
    const a = b.a + turn(b.id),
        c = Math.cos(a),
        s = Math.sin(a);

    for (const [left, right, rear, front] of daMarketStalls[b.id]) {
        const u = (left + right) * 0.5,
            v = (rear + front) * 0.5;

        const box = rect(b.x + u * c - v * s, b.z + u * s + v * c, right - left, front - rear, a);
        box.house = b;
        add(box, b.height);
    }
};

export const prepareDaMarketParking = (
    cityData,
    {estate, glow, pave, apron, block, pad, path, tiles},
) => {
    const da = estate(5071),
        {f} = da;

    const walk = createPromenadeLayout(cityData, 11_215);

    addBuildingVolumes(cityData.architecture[5071], f, [
        [-22.619, -12.522, 28.818, 12.586, 6.44],
        [-28.811, -12.574, -22.611, -3.68, 6.4],
    ]);

    apron(f, -29.112, 12.625, 30.526, 31.759);
    apron(f, 28.936, -8.247, 35.124, 15.137);
    apron(f, 34.821, 10.117, 61.483, 28.987);
    apron(f, 32.818, -3.932, 63.231, 5.921);
    apron(f, -30.773, -3.642, -22.464, 18.403);

    tiles(
        f,
        [
            [25.217, -7.888],
            [30.165, -7.848],
            [30.19, 14.861],
            [25.141, 14.895],
        ],
        2,
    );

    tiles(
        f,
        [
            [12.265, 9.036],
            [25.724, 9.007],
            [25.779, 14.869],
            [12.268, 14.927],
        ],
        2,
    );

    block(f, 28.208, 11.816, 1.255, 1.489, 6.428);
    block(f, 25.986, -0.082, 0.917, 8.772, 1.026);

    for (const [x, z] of [
        [17.237, 10.283],
        [24.514, 10.238],
        [26.582, 5.572],
        [26.632, -3.149],
        [-18.397, 13.114],
        [-12.914, -13.373],
    ]) {
        glow(f, x, z, 4.571);
    }

    for (const [x, z, used] of [
        [-13.046, 25.769, '110101010'],
        [6.537, 25.776, '10101'],
        [25.428, 24.145, '0101'],
        [47.314, 20.616, '1001011'],
    ]) {
        pad(
            f,
            x,
            z,
            Math.PI,
            Array.from(used, c => c === '1'),
            2.731,
        );
    }

    pad(f, 53.711, 0.319, 0.013, [true, true, false, true, true], 2.713);
    path(f, 17.063, 14.136, 17.139, 32.397, 3.837, 2);
    path(f, -25.147, 1.122, -25.311, 13.346, 1.585, 2);
    walk(f, 18.026, 13.016, 25.179, 13.069, 2);
    walk(f, 29.672, -3.251, 29.815, 13.292, 3);
    walk(f, 16.334, 15.593, 16.612, 31.466, 2);
    walk(f, -17.436, 14.096, 12.897, 14.059, 3);

    for (let i = 0; i < 5; i++) {
        const u = i * 5.793 - 20.075;

        if (i === 2 || i === 4) {
            da.tree(u, 30.313, i === 2 ? 6.336 : 7.882, 0, true);
        }

        for (let j = 0; j < 4; j++) {
            da.plantedBed(u + 0.746 * j, 30.467, 0.829, 2);
        }
    }

    for (const [x, z] of [
        [26.453, -16.227],
        [-2.645, -18.439],
        [-16.641, -15.025],
        [-25.711, -17.531],
        [-34.146, 16.841],
        [-37.458, 11.255],
    ]) {
        da.tree(x, z, 9.773, 6);
    }

    const meat = estate(5021);
    pave(meat.f, -17.868, 7.982, 17.991, 11.962);
    apron(meat.f, -4.411, -10.813, 17.897, -2.014);
    path(meat.f, 6.636, 11.884, 6.213, 33.551, 2.273, 1);
    path(meat.f, -9.613, 11.252, -9.421, 33.498, 2.307, 1);
    path(meat.f, -9.567, 10.798, 6.762, 10.874, 2.629);

    for (const [x, z] of [
        [6.565, 9.216],
        [-9.616, 9.34],
        [17.977, -0.223],
    ]) {
        glow(meat.f, x, z, 3.117);

        if (x < 15) {
            block(meat.f, x, z, 2.84, 2.024, 0.489);
        }
    }

    for (const [x, z] of [
        [-16.226, 20.868],
        [-12.991, 15.427],
        [-7.781, 28.931],
        [-1.154, 25.012],
        [2.539, 16.647],
        [10.732, 13.724],
        [14.271, 25.974],
    ]) {
        meat.tree(x, z, 6.147 + ((x * 0.58) % 2.7), x > 8 ? 6 : 0, true);

        for (let i = 0; i < 3; i++) {
            meat.plantedBed(x - 0.711 + i * 0.773, z - 0.584, 0.973, i === 1 ? 1 : 2);
        }
    }

    walk(meat.f, -16.713, 11.114, 13.513, 11.241, 2);

    for (const id of [5108, 5069]) {
        const row = estate(id, turn(id));
        const b = cityData.architecture[id];
        const boxes = daMarketStalls[id];

        addBuildingVolumes(
            b,
            row.f,
            boxes.map(([x, u, z, v]) => [x, z, u, v, b.height]),
        );

        const left = boxes[0][0];
        const right = boxes[1][1];
        const centre = (boxes[0][1] + boxes[1][0]) * 0.5;
        pave(row.f, left - 0.668, 1.706, right + 0.826, 5.414);
        path(row.f, centre, -4.629, centre, 6.232, 2.226, 2);

        for (const [x, u] of boxes) {
            glow(row.f, (x + u) * 0.5, 2.653, 2.894);
        }

        walk(row.f, left + 0.238, 3.589, right - 0.355, 3.677, id === 5108 ? 3 : 2);

        if (id === 5069) {
            path(row.f, centre, -4.388, centre, -14.327, 2.378, 1);

            for (const x of [-14.443, 14.651]) {
                row.tree(x, 1.232, 9.573, 0, true);
            }
        }
    }
};
