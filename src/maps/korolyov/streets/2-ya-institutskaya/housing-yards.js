import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {buildTableTennisTable} from '../../parks/playgrounds/outdoor-fitness.js';

// the northern houses share the garage courts with the wings behind them
export const yardDoors = new Map([
    [
        1460,
        new Map([
            [3, [-31.688, -9.489, 12.284, 32.815]],
            [4, [0.39]],
        ]),
    ],
    [
        1461,
        new Map([
            [1, [-19.948, 1.311, 25.9]],
            [2, [6.734]],
        ]),
    ],
    [
        1465,
        new Map([
            [2, [-15.497, 9.749]],
            [3, [14.761, -13.534]],
        ]),
    ],
    [
        1464,
        new Map([
            [4, [-26.733, -4.704, 15.322, 32.947]],
            [3, [-5.641]],
        ]),
    ],
    [1423, new Map([[3, [-10.411, 12.735]]])],
]);

const table = [-4298.814, -1744.165, Math.PI * 0.5];

const posts = [
    [-4534.531, -1797.36, 0, 1.819, 21],
    [-4534.69, -1756.887, 0, 1.78, 8],
    [-4409.394, -1710.39, 0, 1.47, 11],
    [-4409.347, -1690.58, 0, 1.44, 6],
    [-4409.465, -1729.032, -1.69, 0, 5],
    [-4398.632, -1801.953, 1.831, 0, 10],
    [-4402.965, -1731.409, 0, -1.527, 10],
    [-4285.239, -1796.637, 1.719, 0, 7],
    [-4252.945, -1692.045, 1.768, 0, 12],
];

const markers = builder => {
    for (const [x, z, dx, dz, count] of posts) {
        for (let i = 0; i < count; i++) {
            const [u, v] = builder.f.local(x + dx * i, z + dz * i);
            const y = builder.ground(u, v);
            builder.drum(builder.metal, 0xd4_a5_2e, u, y + 0.268, v, 0.062, 0.779, 0.062, 7);
            builder.drum(builder.metal, 0xd1_43_32, u, y + 0.571, v, 0.063, 0.071, 0.063, 7);
        }
    }
};

export const registerInstitutskayaYards = (site, createSiteFrame) => {
    site(createSiteFrame(...table), buildTableTennisTable, 192, 3);
    site(createSiteFrame(-4393, -1749, 0), markers, 304, 168);
};

const faceWidth = (house, i) => {
    const loop = house.loops[0];
    const j = 2 * i;
    const k = (j + 2) % loop.length;

    return Math.hypot(loop[k] - loop[j], loop[k + 1] - loop[j + 1]) * 0.1;
};

export const prepareInstitutskayaYards = (
    cityData,
    {estate, frame, block, tileArea, apron, glow, pad, path},
) => {
    const f = frame(0, 0);
    const {railing, tree, plantedBed, bench} = estate(f);
    block(frame(...table), 0, 0, 1.616, 2.833, 0.776);
    tileArea(f, -4303.01, -1747.994, -4294.187, -1740.339, 1);

    for (const [x, z, dx, dz, count] of posts) {
        for (let i = 0; i < count; i++) {
            block(f, x + dx * i, z + dz * i, 0.133, 0.133, 0.675, 'rail');
        }
    }

    for (const [id, faces] of yardDoors) {
        const house = cityData.architecture[id];

        for (const [edge, doors] of faces) {
            const face = getCourtyardEdgeFrame(frame, house, edge);
            const half = faceWidth(house, edge) * 0.5;
            tileArea(face, -half, 0, half, 3.578);

            for (const x of doors) {
                block(face, x, 0.995, 3.221, 2.161, 0.669);
                glow(face, x, 0.936, 3.063);
                tileArea(face, x - 1.6, 3.427, x + 1.597, 5.476);
            }
        }
    }

    for (const rect of [
        [-4499.2, -1770.31, -4408.52, -1751.769],
        [-4501.803, -1751.88, -4465.21, -1731.83],
        [-4434.01, -1752.1, -4413.34, -1729.3],
        [-4502.855, -1734.881, -4476.962, -1726.451],
        [-4371.832, -1765.941, -4281.676, -1755.32],
        [-4373.686, -1756.42, -4358.56, -1710.583],
        [-4369.344, -1734.22, -4326.24, -1703.516],
        [-4247.761, -1759.54, -4198.22, -1752.337],
        [-4249.789, -1752.721, -4238.24, -1718.591],
        [-4211.83, -1752.599, -4198.23, -1716.623],
        [-4240.65, -1724.336, -4208.043, -1713.237],
        [-4246, -1713.45, -4204.68, -1688.491],
        [-4286.393, -1810.533, -4165.953, -1801.843],
        [-4318.62, -1808.19, -4293.165, -1793.1],
    ]) {
        apron(f, ...rect);
    }

    for (const [x, z, count, a = 0] of [
        [-4489.362, -1741.295, 6, Math.PI * 0.5],
        [-4429.38, -1741.132, 7, Math.PI * 0.5],
        [-4328.231, -1755.791, 15],
        [-4362.954, -1737.282, 9, Math.PI * 0.5],
        [-4347.677, -1722.196, 7],
        [-4350.171, -1716.643, 7],
        [-4261.676, -1804.959, 12],
        [-4220.915, -1805.455, 11],
        [-4187.36, -1805.191, 8],
        [-4241.685, -1740.331, 8, Math.PI * 0.5],
        [-4207.446, -1741.332, 8, Math.PI * 0.5],
        [-4225.328, -1754.361, 9],
        [-4226.383, -1722.806, 8],
        [-4239.895, -1706.316, 4],
        [-4229.451, -1691.386, 11],
    ]) {
        pad(
            f,
            x,
            z,
            a,
            Array.from({length: count}, (_, i) => (i + Math.round(z)) % 5 !== 0),
            2.573,
        );
    }

    for (const [x, z, u, v] of [
        [-4535.677, -1800.527, -4521.394, -1741.291],
        [-4416.99, -1716.361, -4409.528, -1667.924],
        [-4402.436, -1793.093, -4398.389, -1716.231],
        [-4581.5, -1812.142, -4554.77, -1807.915],
    ]) {
        tileArea(f, x, z, u, v);
    }

    for (const [x, z, u, v] of [
        [-4400.098, -1789.712, -4400.327, -1749.973],
        [-4226.836, -1802.201, -4209.221, -1802.101],
        [-4205.346, -1802.125, -4193.118, -1802.067],
        [-4444.231, -1748.839, -4435.808, -1748.724],
        [-4426.319, -1740.396, -4426.315, -1733.696],
        [-4252.876, -1689.143, -4237.546, -1689.06],
    ]) {
        railing(x, z, u, v, 0x33_74_59, 0.729, 9);
    }

    for (const [x, z] of [
        [-4411.63, -1715.418],
        [-4398.554, -1749.514],
        [-4398.614, -1756.242],
        [-4398.707, -1781.431],
        [-4426.223, -1726.971],
        [-4386.161, -1698.648],
        [-4443.831, -1719.146],
        [-4456.226, -1718.333],
        [-4461.063, -1749.567],
    ]) {
        tree(x, z, 4.677 + Math.sin(x), 6);

        for (let i = -1; i <= 1; i++) {
            plantedBed(x, z + i * 1.092, 0.878, i ? 2 : 0);
        }
    }

    path(f, -4498.78, -1705.493, -4440.347, -1705.443, 2.534, 1);
    path(f, -4457.473, -1756.614, -4457.297, -1690.263, 1.98, 1);
    path(f, -4490.741, -1727.949, -4490.746, -1705.506, 2.181, 2);

    for (const x of [-4481.939, -4470.78, -4449.192]) {
        bench(x, -1703.347, Math.PI);
    }
};
