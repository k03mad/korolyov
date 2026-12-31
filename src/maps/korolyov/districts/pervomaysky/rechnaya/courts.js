import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

import {dairyShop} from './junction.js';
import {porches} from './porches.js';

const serviceCourts = (edge, {frame, estate, block, glow, pad, tileArea, apron}) => {
    const f = frame(0, 0);
    const shop = edge(9658, 0);
    const {tree} = estate(f);

    for (let i = 0; i < 14; i++) {
        const z = -3952.155 + i * 6.456;
        const x = 138.559 - i * 0.221;
        tree(x + Math.cos(i * 1.567) * 1.153, z, 11.548 + (i % 5), i % 2);
        tree(x - 1.228, z - 1.731, 3.535, 6);

        if (i % 3 !== 2) {
            tree(x + 9.742, z - 2.451, 13.234, 0);
        }
    }

    for (const [x, z, h] of [
        [137.424, -3976.918, 12.577],
        [132.18, -3976.028, 9.163],
        [140.869, -3966.677, 12.337],
        [138.799, -3964.17, 3.711],
        [114.87, -4022.947, 9.327],
        [114.743, -4001.873, 11.38],
        [115.062, -3987.478, 12.103],
        [115.322, -3995.721, 3.271],
        [186.235, -4081.899, 9.116],
        [179.987, -4080.829, 11.788],
        [177.625, -4057.414, 8.35],
        [180.676, -4045.326, 11.761],
    ]) {
        tree(x, z, h, h < 5 ? 6 : 0);
    }

    apron(f, 183.663, -4077.141, 194.528, -4043.612);
    apron(f, 185.121, -4055.218, 226.021, -4047.993);
    apron(f, 217.035, -4063.58, 225.612, -4050.118);
    tileArea(shop, -9.455, 0, 9.221, 5.717);
    block(shop, -6.018, 2.483, 5.996, 4.963, 2.149);
    block(shop, 2.828, 1.891, 11.459, 3.257, 1.339);
    block(edge(9658, 9), -7.198, 1.575, 10.367, 3.168, 2.872);
    glow(shop, -5.214, 1.331, 4.517);
    pad(f, 208.121, -4051.791, -0.069, [true, false, true, false, true, true], 2.586);
    const west = edge(9634, 0);
    apron(west, -29.208, 1.604, 30.771, 8.225);
    tileArea(west, -13.3, -0.083, 25.837, 2.968);
    block(west, -7.442, 1.06, 7.896, 2.201, 3.116);
    block(west, -7.442, 3.221, 4.843, 2.343, 3.116);

    for (const [x, s] of [
        [0.379, 1],
        [20.387, -1],
    ]) {
        block(west, x, 1.373, 3.333, 2.722, 2.955);
        block(west, x + s * 4.925, 1.166, 6.609, 1.164, 1.111);
        glow(west, x, 1.759, 2.696);
    }

    pad(west, -20.061, 3.937, 0.011, [false, true, false, true, true]);
    pad(west, 10.415, 4.136, 0.011, [false, true, true, false]);
    pad(west, 25.796, 3.622, 0.011, [true, false, true]);
    tileArea(edge(dairyShop, 3), -5.397, 0, 5.97, 4.955);
    glow(edge(dairyShop, 3), 0.041, 0.642, 2.569);
    const power = edge(9667, 3);
    apron(power, -7.228, 0, 7.133, 9.46);
    apron(power, -12.411, -8.495, -6.841, 8.399);
    pad(power, -1.416, 3.529, 0.068, [true, false, false, false, true]);
    apron(f, 45.758, -4037.46, 57.926, -3981.34);

    pad(
        f,
        49.781,
        -4020.91,
        1.574,
        [true, true, false, true, false, true, true, false, true],
        2.702,
    );

    pad(f, 49.482, -3993.285, 1.592, [false, true, true, false, true, false, true]);
    estate(f).tree(177.722, -4079.514, 13.47, 2);
};

const october = (edge, {estate, frame, block, tileArea, glow, apron, pad}) => {
    const {railing, tree, f} = estate(frame(0, 0));
    const reaches = [8.617, 17.716, 7.033, 13.385, 8.433, 11.582, 5.214, 11.564];
    let index = 0;

    for (const [id, [i, entries]] of porches) {
        const face = edge(id, i);
        const area = estate(face);
        const reach = reaches[index++];

        if (id === 9634) {
            continue;
        }

        for (const [j, x] of entries.entries()) {
            const width = id === 9637 ? 1.246 : 1.817;
            tileArea(face, x - width, -0.141, x + width, reach);

            if (id === 9637) {
                block(face, x, 0.561, 2.373, 1.172, 0.229);
                glow(face, x, 0.821, 2.324);

                for (const s of [-1, 1]) {
                    block(face, x + s * 2.821, 0.539, 2.633, 1.113, 3.047);
                }
            } else {
                area.porch(x, 0);
            }

            if (id !== 9540 && id !== 9639) {
                area.plantedBed(x - 3.525, 3.39, 1.37, j % 4);
                area.bench(x + 3.711, 3.227);
                area.tree(x - 5.325, 4.221, 7.32 + (j % 3), (j + 1) % 3);
            }
        }
    }

    for (const [a, b] of [
        [-3820.817, -3780.916],
        [-3775.657, -3751.339],
    ]) {
        railing(
            114.431 + (a + 3820.8) * -0.023,
            a,
            114.431 + (b + 3820.8) * -0.023,
            b,
            0xe3_de_d3,
            0.698,
            13,
        );
    }

    for (const [x, z] of [
        [110.046, -3814.774],
        [101.466, -3817.14],
        [100.998, -3799.391],
        [106.249, -3787.216],
        [100.26, -3774.427],
        [98.233, -3762.626],
        [109.493, -3767.766],
    ]) {
        tree(x, z, 10.733, 0);
        tree(x - 0.956, z - 1.855, 4.192, 6);
    }

    railing(-21.245, -3954.256, -21.941, -3946.637, 1, 1.967, 8);
    railing(-21.941, -3946.637, -24.241, -3904.331, 0xc0_ad_92, 2.203, 2);
    railing(-24.241, -3904.331, -25.114, -3896.001, 1, 2.016, 7);
    railing(-25.114, -3896.001, -29.152, -3832.165, 3, 1.924, 7);
    apron(f, 0.092, -3825.551, 23.41, -3816.833);
    pad(f, 14.867, -3820.181, 0.037, [true, false, true, true]);
    apron(f, 23.921, -3811.67, 28.119, -3798.089);
    pad(f, 26.279, -3804.752, 1.561, [true, true, false, true]);

    for (const z of [-3929.231, -3905.733, -3876.118, -3853.841]) {
        tree(111.266, z, 9.221, 0);
        tree(109.813, z + 2.791, 3.524, 6);
    }
};

const blue = 0x26_62_a3;

const east = (edge, {estate, frame, block, tileArea, glow, pad, apron}) => {
    const {railing, f} = estate(frame(0, 0));

    for (const [id, i, n, reach] of [
        [9638, 0, 4, 7.852],
        [9638, 2, 2, 18.652],
        [9630, 8, 1, 12.284],
        [9630, 12, 1, 12.935],
    ]) {
        const wall = edge(id, i);
        const segment = (i === 0 ? 105.46 : 51.921) / n;

        for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n * 0.5) * segment;
            const face = frame(...wall.at(x, 0), wall.a);
            const area = estate(face);
            block(face, -0.079, 1.781, 3.799, 3.555, 2.981);
            tileArea(face, -2.16, -0.083, 2.46, reach);

            if (i === 0) {
                block(face, 5.364, 1.342, 7.249, 1.211, 1.256);
            } else {
                block(face, 1.398, 4.411, 1.363, 5.279, 1.302);
                area.bench(-2.951, 6.113, Math.PI * 0.5);
                area.bench(3.045, 7.441, -Math.PI * 0.5);
                area.tree(-5.423, 4.817, 8.289, 0);
                area.plantedBed(4.516, 4.497, 1.657, 0);
            }

            glow(face, 0.11, 1.681, 3.176);

            for (const s of [-1, 1]) {
                if (i === 0 || i === 2) {
                    area.plantedBed(s * 8.437, 3.942, 2.241, 3);
                }
            }
        }
    }

    const slope = edge(9638, 2);
    apron(slope, -16.398, 23.423, 22.764, 29.571);

    pad(slope, 0.043, 26.218, 0.057, [
        true,
        false,
        true,
        true,
        true,
        false,
        true,
        false,
        true,
        true,
    ]);

    const front = edge(9638, 0);
    apron(front, -50.072, 11.047, 51.271, 17.331);

    for (const x of [-36.151, -8.267, 22.147, 42.646]) {
        pad(front, x, 13.606, 0.024, [true, true, false, true, false, true]);
    }

    for (const i of [2, 6]) {
        const face = edge(9725, i);
        tileArea(face, -3.702, 0, 3.723, 8.471);
        block(face, 0, 0.676, 5.935, 1.363, 4.231);
        block(face, 1.025, 1.82, 2.124, 1.473, 0.397);
        const area = estate(face);

        for (const s of [-1, 1]) {
            area.railing(s * 3.823, 1.459, s * 3.823, 7.051, blue, 0.632, 9);
            area.plantedBed(s * 4.752, 3.739, 1.047, 2);
        }

        area.bench(3.126, 4.263, -Math.PI / 2);
        glow(face, 0.297, 1.53, 3.094);
    }

    for (const [x, z, u, v] of [
        [355.334, -3967.453, 370.165, -3969.342],
        [377.379, -3969.534, 392.305, -3970.722],
        [399.753, -3970.982, 409.067, -3971.874],
        [354.66, -3967.307, 349.081, -3951.136],
        [346.578, -3946.415, 349.832, -3940.966],
        [349.832, -3940.966, 381.753, -3942.513],
        [381.753, -3942.513, 412.647, -3945.097],
    ]) {
        railing(x, z, u, v, blue, 0.613, 9);
    }

    estate(f).tree(365.173, -3967.188, 6.831, 2);
};

export const prepareRechnayaCourts = (cityData, helpers) => {
    const edge = (b, i) => getCourtyardEdgeFrame(helpers.frame, cityData.architecture[b], i);
    serviceCourts(edge, helpers);
    october(edge, helpers);
    east(edge, helpers);
};
