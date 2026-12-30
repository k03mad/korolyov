import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

import {prepareCentralParkBoulevard} from './boulevard-plan.js';
import {prepareCentralParkEast} from './east/grounds-plan.js';
import {
    centralParkOrigin,
    createCentralParkFrame,
    centralParkCosmonautPosition,
    centralParkStagePosition,
    centralParkFoodCartPosition,
    centralParkBoothPosition,
    centralParkFlowerBeds,
    centralParkTreeOffsets,
    centralParkLampOffsets,
    centralParkBenchOffsets,
} from './layout.js';
import {prepareCentralParkPavilions} from './pavilions-plan.js';
import {prepareCentralParkWest} from './west/grounds-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const promenade = (tiles, f, x, z, u, v, material = 3, y = -0.016) => {
    tiles(
        f,
        [
            [x, z],
            [u, z],
            [u, v],
            [x, v],
        ],
        material,
        y,
    );
};

const avenue = ({frame, estate, tiles, glow, hedge, block}, walk) => {
    const {f, tree, plantedBed, bench} = estate(centralParkOrigin);
    const patch = (...a) => promenade(tiles, f, ...a);

    tiles(
        f,
        [
            [-8.801, -11.645],
            [8.874, -11.645],
            [1.257, 3.987],
            [-6.862, 3.987],
        ],
        3,
        -0.016,
    );

    patch(-2.844, 3.986, -0.277, 6.787, 'asphalt');
    patch(-8.801, -94.614, 8.874, -11.636);
    patch(-9.575, -186.132, 9.374, -127.413);
    patch(-4.091, -204.986, 4.104, -186.131, 2);
    patch(-15.879, -127.421, 16.894, -94.613, 2);
    patch(-46.287, -121.398, -15.86, -100.169, 3);
    patch(-41.395, -127.785, -18.635, -121.395);
    patch(-47.39, -132.182, -32.513, -121.395, 2, -0.013);
    patch(-12.343, -70.739, -8.798, -66.119, 2);
    patch(-17.765, -71.313, -12.341, -65.665, 4);

    for (const [x, a, b, w] of centralParkFlowerBeds) {
        patch(x - w * 0.5 - 0.24, b - 0.236, x + w * 0.5 + 0.246, a + 0.209, 5, -0.009);

        for (const s of sides) {
            const curb = x + s * (w * 0.5 + 0.143);
            patch(curb - 0.099, b - 0.196, curb + 0.1, a + 0.216, 5, -0.008);
        }
    }

    for (const s of sides) {
        for (const [z, v] of [
            [-11.616, -41.772],
            [-50.682, -63.324],
            [-74.28, -91.115],
            [-132.39, -154.83],
            [-161.34, -170.41],
        ]) {
            hedge(f, s * 9.739, z, s * 9.831, v, 0.733, 11);

            for (let u = z - 1.383; u > v; u -= 3.384) {
                plantedBed(s * 10.345, u, 1.063, (u + 151) % 9 < 2 ? 2 : 0);
            }
        }

        for (const z of centralParkBenchOffsets) {
            bench(s * 8.373, z, -s * PI * 0.5);
        }

        for (const z of centralParkLampOffsets) {
            block(f, 9.107 * s, z, 0.244, 0.248, 4.813, 'rail');
            glow(f, 8.36 * s, z, 4.728, 0xff_d3_92);
        }

        for (const [i, z] of centralParkTreeOffsets.entries()) {
            tree(
                s * (12.417 + Math.cos(i) * 1.527),
                z + s * 0.383,
                16.939 + Math.sin(z * 1.41) * 3.356,
                i % 3 ? 7 : 0,
                true,
                true,
            );

            tree(
                s * (18.461 + Math.cos(i * 1.647) * 1.427),
                z + 1.828,
                16.117 + Math.sin(z * 2.761) * 4.631,
                i % 5 ? 1 : 6,
                true,
            );

            if (i % 3) {
                tree(s * 23.281, z - 3.871, 17.146 + 3.163 * Math.sin(i), i % 4 ? 7 : 5);
            }
        }

        walk(f, s * 5.897, -10.446, s * 5.993, -94.679, 5);
        walk(f, s * 6.113, -127.256, s * 5.932, -178.672, 4);
    }

    walk(f, -45.567, -102.317, -6.855, -102.146, 3);
    walk(f, -62.313, -118.594, -6.965, -118.764, 4);
    walk(f, -14.989, -93.328, -15.673, -128.052, 2);
    walk(f, -0.269, -178.961, -0.238, -204.987, 3);

    for (const [x, z, a] of [
        [-27.163, -99.682, PI],
        [-38.338, -99.679, PI],
        [-52.101, -112.484, -PI * 0.5],
        [-25.33, -123.481, 0],
        [-13.654, -132.584, 0.983],
        [15.441, -97.408, -2.015],
    ]) {
        bench(x, z, a);
    }

    block(
        createCentralParkFrame(frame, ...centralParkCosmonautPosition),
        0,
        0,
        1.978,
        1.993,
        2.814,
    );

    const stage = createCentralParkFrame(frame, ...centralParkStagePosition);
    block(stage, 0, -0.031, 8.499, 8.512, 4.833);

    for (let i = 3; i < 16; i++) {
        const a = (PI * i) / 9;
        block(stage, 8.671 * Math.sin(a), 8.671 * Math.cos(a), 0.292, 0.292, 3.737, 'rail');
    }

    glow(stage, 0, 3.669, 3.667, 0xae_c4_ff);

    for (const s of sides) {
        glow(stage, s * 3.433, -0.551, 3.448, 0x88_ae_d9);
    }

    const cafe = createCentralParkFrame(frame, ...centralParkFoodCartPosition);
    block(cafe, 0, 0, 5.707, 3.266, 3.327);
    glow(cafe, 0, 1.865, 2.369);
    const ticket = createCentralParkFrame(frame, ...centralParkBoothPosition);
    block(ticket, 0, 0, 4.153, 3.261, 3.218);
    glow(ticket, 0, 1.638, 2.643);

    // a canopy of lime and birch rises behind the amphitheatre and between the alleys
    for (let i = 0; i <= 19; i++) {
        const z = -12.867 - i * 8.224;

        for (const s of sides) {
            const x = s * (25.694 + 6.244 * Math.cos(45 * i + 3 * s));

            if (z > -125 && z < -96 && x < 0) {
                continue;
            }

            tree(x, z, 20.36 + 3.647 * Math.sin(i), i % 4 ? 0 : 6);
            const u = s * (14.633 + 1.946 * Math.sin(i * 9.722));

            if (z < -48 && z > -83 && s < 0) {
                continue;
            }

            tree(u, z + 3.435, 22.276 + 2.613 * Math.sin(i * 3.364), i % 3 ? 0 : 7);
        }
    }

    for (const u of [16.236, 23.347, 29.119]) {
        for (let i = 0; i < 9; i++) {
            const z = -92.164 - i * 4.211;
            const x = u + Math.cos(i * 1.382 + u) * 2.121;
            tree(x, z, 19.373 + 2.648 * Math.sin(u + i), i % 2 ? 7 : 0);
        }
    }

    for (let i = 0; i < 5; i++) {
        const x = -72.441 + i * 4.116;

        for (const s of sides) {
            tree(x, -110.896 + s * 10.231, 17.031 + Math.cos(x) * 3.324, 7, true, true);
        }
    }

    for (const [x, z] of [
        [-19.32, -126.867],
        [-25.12, -135.137],
        [-36.811, -137.285],
        [-43.527, -94.684],
        [20.461, -111.314],
        [19.583, -124.897],
        [18.477, -118.347],
        [-16.348, -93.985],
    ]) {
        tree(x, z, 17.974 + Math.sin(x) * 3.982, Math.abs(z) % 3 < 2 ? 7 : 1, true);
        plantedBed(x + 1.367, z, 1.34, 2);
    }

    for (const x of [-47.46, -18.54]) {
        for (const z of [-96.414, -125.218]) {
            glow(f, x, z, 4.68);
            block(f, x, z, 0.284, 0.272, 4.893, 'rail');
        }
    }
};

export const prepareCentralParkGrounds = (cityData, parts) => {
    const walk = createPromenadeLayout(cityData, 337_225);
    avenue(parts, walk);
    prepareCentralParkBoulevard(cityData, parts, walk);
    prepareCentralParkPavilions(parts, walk);
    prepareCentralParkEast(cityData, parts, walk);
    prepareCentralParkWest(parts, walk);
};
