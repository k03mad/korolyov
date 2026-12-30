import {addBuildingVolumes} from '../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
export const MEGALIT_PODIUM_HEIGHT = 15.082;
export const MEGALIT_FLOOR_HEIGHT = 3.176;
export const MEGALIT_ROOF_HEIGHT = 1.752;
export const megalitAxis = [-3.16, 2.695, -PI / 4];
export const MEGALIT_TOWER_PITCH = 22.541;
export const MEGALIT_TOWER_OFFSET = -2.219;
export const MEGALIT_TOWER_DEPTH = 22.943;

export const MEGALIT_TOTAL_HEIGHT =
    MEGALIT_PODIUM_HEIGHT + MEGALIT_FLOOR_HEIGHT * 15 + MEGALIT_ROOF_HEIGHT;

export const megalitEndTowers = [
    [-30.784, 48.32, 0],
    [39.814, -22.917, -PI * 0.5],
];

export const MEGALIT_FRONT = 59.55;
export const MEGALIT_EDGE = 48.729;
export const megalitCentre = [36.236, 46.733];

export const megalitColumns = [
    [-14.99, 59.877],
    [-7.841, 60.169],
    [50.889, 1.768],
    [50.913, -6.856],
];

export const megalitBollards = [
    ...Array.from({length: 7}, (_, i) => [-23.34 + 2.736 * i, 63.816]),
    ...Array.from({length: 6}, (_, i) => [54.994, -12.583 + 2.742 * i]),
    ...Array.from({length: 6}, (_, i) => [35.466 + i * 2.813, 65.611]),
    ...Array.from({length: 6}, (_, i) => [55.223, 45.473 + i * 2.776]),
];

// five towers back on to the courtyard. The three centre sections follow the diagonal rather than the street grid
export const prepareMegalitPlaza = (
    cityData,
    {estate, frame, block, glow, tiles, path, apron, hedge},
) => {
    const b = cityData.architecture[23];
    const {f, tree, plantedBed, bench} = estate(b);
    const central = frame(...f.at(megalitAxis[0], megalitAxis[1]), f.a + megalitAxis[2]);

    addBuildingVolumes(b, f, [
        [-51.67, 26.451, -21.5, 59.44, 12.113],
        [-21.5, 26.451, 46.362, 59.4, MEGALIT_PODIUM_HEIGHT],
        [23.9, -52.615, 48.654, 30.577, MEGALIT_PODIUM_HEIGHT],
        [4.042, 8.071, 36, 32, MEGALIT_PODIUM_HEIGHT],
    ]);

    for (const [x, z, a] of megalitEndTowers) {
        const t = frame(...f.at(x, z), f.a + a);
        const [u, v] = t.at(a ? 4.7 : -4.7, -10.475);

        b.volumes.push({
            x: u,
            z: v,
            a: t.a,
            width: 27.628,
            depth: 20.697,
            height: MEGALIT_TOTAL_HEIGHT - MEGALIT_FLOOR_HEIGHT * 2,
        });
    }

    for (const i of [-1, 0, 1]) {
        const [x, z] = central.at(
            MEGALIT_TOWER_OFFSET + MEGALIT_TOWER_PITCH * i,
            MEGALIT_TOWER_DEPTH * 0.5,
        );

        b.volumes.push({
            x,
            z,
            a: central.a,
            width: MEGALIT_TOWER_PITCH,
            depth: MEGALIT_TOWER_DEPTH,
            height: MEGALIT_TOTAL_HEIGHT - MEGALIT_FLOOR_HEIGHT * Math.abs(i),
        });
    }

    const pad = (l, r, padB, f0, style = 3) =>
        tiles(
            f,
            [
                [l, padB],
                [r, padB],
                [r, f0],
                [l, f0],
            ],
            style,
            0.027,
        );

    pad(-54.684, 36.411, 58.727, 64.464);
    pad(36.404, 56.137, 46.54, 67.386);
    pad(48.368, 56.109, -51.778, 46.531);
    pad(-53.393, -49.367, 30.1, 58.722, 2);
    pad(-54.687, -40.104, 64.457, 67.813, 2);
    pad(-38.484, -31.504, 64.457, 67.813, 2);
    pad(-21.841, -14.442, 64.457, 67.799, 2);
    pad(17.288, 36.386, 64.457, 67.54, 2);
    apron(f, 21.101, -63.331, 49.358, -51.811);
    path(central, -38.379, -2.631, 38.351, -2.631, 5.852, 2);

    for (const [x, z] of megalitColumns) {
        block(f, x, z, 0.628, 0.628, 9.362);
    }

    for (const [x, z] of [
        [-11.21, 59.653],
        [41.483, 57.199],
        [46.92, 53.188],
        [50.374, -2.79],
        [47.81, 30.57],
        [-33.273, 58.523],
    ]) {
        glow(f, x, z, 3.396, 0xff_dc_a2);
    }

    const bed = (x, z, u, v, k = 0) => {
        hedge(f, x, z, u, v, 0.53, 11);
        const n = Math.max(2, Math.ceil(Math.hypot(u - x, v - z) / 1.057));

        for (let i = 0; i < n; i++) {
            plantedBed(x + ((u - x) * (i + 0.5)) / n, z + ((v - z) * (i + 0.5)) / n, 0.807, k);
        }
    };

    bed(-31.118, 64.736, -24.737, 64.736);
    bed(-6.105, 64.958, 4.274, 64.958);
    bed(8.405, 64.742, 15.726, 64.742);
    bed(28.316, 64.503, 34.575, 64.503);
    bed(53.415, 15.317, 53.412, 23.446);
    bed(53.414, 25.031, 53.416, 32.916);
    bed(53.476, 35.81, 53.476, 43.694);

    for (const [x, z, h] of [
        [-29.781, 64.704, 7.574],
        [-3.074, 64.967, 8.614],
        [12.776, 64.775, 7.294],
        [29.089, 64.471, 9.582],
        [53.416, 17.886, 11.154],
        [53.418, 27.788, 10.407],
        [53.441, 40.078, 9.46],
        [53.644, -21.595, 8.487],
        [53.651, -32.735, 8.8],
    ]) {
        let treeType;

        if (x < 0 || (x > 51 && z < 31)) {
            treeType = 3;
        } else {
            treeType = z > 63 ? 0 : 2;
        }

        tree(x, z, h, treeType, true);
    }

    for (const x of [-10.44, 10.452]) {
        bench(x, 62.12);
    }

    for (const z of [-38.224, -32.146, -26.136, -20.622]) {
        plantedBed(53.447, z, 1.466, 2);
    }
};
