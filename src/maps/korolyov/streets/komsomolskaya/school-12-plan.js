import {createPromenadeLayout, getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const school12Origin = [-2928.11, -1701.02, -0.0238];
export const school12Sprint = [-2780.1, -1721.6, -0.11867];
export const school12Gate = [12.122, -1.918];
export const school12Flags = [4.996, 7.052, 9.108];
export const school12Stairs = {count: 9, rise: 0.153, landing: 3.353, width: 5.838, side: 1.829};
export const school12Run = school12Stairs.landing + (school12Stairs.count - 1) * 0.326;

export const school12Exits = [
    [0, -3.816],
    [2, 5.334],
    [5, 11.741],
];

export const school12Posts = [
    [3.31, 6.619],
    [3.31, 3.012],
    [9.219, 2.882],
];

const prepareOldSchool = (cityData, {estate, frame, block, glow, apron, kerb, path, tileArea}) => {
    const f = frame(...school12Origin);
    const {railing, tree, plantedBed, bench} = estate(f);
    const school = cityData.architecture[2532];
    const front = getCourtyardEdgeFrame(frame, school, 6);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    const walk = createPromenadeLayout(cityData, 97_113);
    const {width, landing, side} = school12Stairs;
    const steps = school12Run - landing;
    block(front, 0, landing * 0.5, width, landing, 1.392);
    block(front, 0, landing + steps * 0.5, width, steps, 1.214);

    for (const s of [-1, 1]) {
        block(front, s * (width + steps) * 0.5, landing - side * 0.5, steps, side, 1.166);

        for (const [x, z] of school12Posts) {
            block(front, x * s, z, 0.217, 0.227, 4.412, 'rail');
        }

        glow(front, s * 2.366, 2.566, 4.078);
    }

    block(front, -6.286, 4.331, 2.545, 0.608, 0.49, 'rail');

    for (const x of school12Flags) {
        block(front, x, 7.548, 0.128, 0.136, 10.277, 'rail');
    }

    for (const [i, x] of school12Exits) {
        const edge = getCourtyardEdgeFrame(frame, school, i);
        block(edge, x, 1.077, 2.739, 2.167, 1.018);
        apron(edge, x - 1.771, 0, x + 1.771, 5.952, -0.026, cityData.plantingCover);
        glow(edge, x, 0.837, 2.843);
    }

    // the forecourt adjoins a narrow paved circuit around both teaching wings
    pave(11.947, -18.767, 28.647, 0.887);
    pave(3.817, -5.27, 12.573, 0.925);
    tileArea(f, 4.677, -1.037, 11.979, 0.967, 2);
    pave(19.316, -40.264, 23.531, 19.577);
    pave(21.972, -40.264, 103.995, -36.638);
    pave(21.795, 16.064, 104.198, 19.577);
    pave(101.279, -39.919, 105.053, 19.094);
    pave(48.681, -22.177, 52.477, -3.915);
    pave(79.377, -22.744, 83.228, -3.915);
    pave(48.861, -7.16, 83.113, -3.517);
    path(f, 50.482, -20.797, 50.326, -37.461, 1.918);
    path(f, 81.401, -18.881, 81.314, -37.452, 1.774);
    path(f, 104.243, 17.963, 145.039, 35.916, 1.855);
    path(f, 145.039, 35.916, 157.931, 36.153, 1.854);
    path(f, 157.931, 36.153, 157.657, 8.012, 1.824);
    path(f, 102.636, -19.364, 118.414, -19.364, 1.917);
    path(f, 115.614, -19.364, 113.377, -45.411, 1.93);
    path(f, 113.377, -45.411, 145.928, -46.529, 1.892);
    path(f, 145.928, -46.529, 146.012, -42.638, 1.849);
    path(f, 104.364, 6.671, 140.229, 6.891, 2.031);
    path(f, 140.229, 6.891, 150.865, 12.338, 1.92);
    path(f, 150.865, 12.338, 157.671, 12.638, 1.863);
    path(f, 150.865, 12.338, 150.894, 8.521, 1.851);

    path(f, 10.024, 33.632, 6.636, 5.468, 1.751);
    path(f, 6.636, 5.468, 6.861, -29.89, 1.747);
    path(f, 6.861, -29.89, 7.284, -54.196, 1.747);

    for (let i = 0; i < 8; i++) {
        const x = 111.117 + i * 6.353;
        tree(x, 43.676 + 2.318 * Math.cos(i), 14.117 + 3.175 * Math.sin(i), i % 3 === 0 ? 6 : 0);
        tree(x, 49.657 + 1.611 * Math.sin(i), 12.374 + 3.654 * Math.cos(1.71 * i), 0);
        plantedBed(x + 1.676, 46.048, 1.427, 2, 2.964);
    }

    for (let i = 0; i < 10; i++) {
        const z = 34.187 - i * 8.112;

        tree(
            168.547 + 1.518 * Math.sin(i),
            z,
            12.113 + 3.847 * Math.sin(i * 0.717),
            i % 2 === 0 ? 0 : 3,
        );

        plantedBed(165.896, z + 0.226, 1.647, 2, 3.368);
    }

    for (let i = 0; i < 11; i++) {
        const x = 112.731 + i * 4.144;
        tree(x, -51.582 + 1.715 * Math.cos(i), 13.452 + 4.322 * Math.sin(i), i % 3 ? 0 : 6);
    }

    for (const z of [-32.718, -24.767, -15.888, -7.328]) {
        tree(141.731 + 0.094 * z, z, 11.876 + Math.cos(z) * 2.617, 0);
    }

    for (let i = 0; i < 8; i++) {
        tree(
            112.226 + 4.823 * i,
            14.412 + 2.01 * Math.cos(i * 1.78),
            13.416 + 3.174 * Math.cos(i),
            i % 3 === 0 ? 6 : 0,
        );
    }

    walk(f, 107.122, 19.132, 144.819, 35.962, 1);
    walk(f, 7.073, -48.544, 6.716, -7.561, 2);

    kerb(
        f,
        [
            [13.438, -18.792],
            [18.032, -18.792],
            [19.356, -20.299],
            [19.356, -37.968],
            [21.615, -40.307],
            [100.75, -40.307],
        ],
        0.134,
    );

    kerb(
        f,
        [
            [19.423, 2.775],
            [19.347, 16.891],
            [21.59, 19.603],
            [98.547, 19.603],
        ],
        0.132,
    );

    walk(f, 14.014, -3.38, 20.782, -6.944, 1);
    walk(f, 23.111, 17.674, 99.674, 17.674, 2);

    // use the entrance on the school side of the crossing
    cityData.replacedFences.add(291);
    const [gateX, gateZ] = school12Gate;
    const trim = 0xbf_57_29;
    const rail = (x, z, u, v) => railing(x, z, u, v, trim, 1.824, 13);
    rail(13.073, -54.181, gateX, gateZ - 3.175);
    rail(gateX, gateZ + 3.175, 13.469, 28.107);

    for (const z of [-3.175, -0.846, 1.451, 3.175]) {
        block(f, gateX, gateZ + z, 0.165, 0.161, 2.105, 'rail');
    }

    rail(13.469, 28.107, 37.619, 28.114);
    rail(37.619, 28.114, 37.664, 54.914);
    rail(37.664, 54.914, 176.661, 54.408);
    rail(176.661, 54.408, 173.613, -56.971);

    for (const s of [-1, 1]) {
        const mid = s < 0 ? -26.448 : 7.154;
        tree(16.194, mid, s < 0 ? 16.553 : 18.25, 3);
        tree(14.979, mid + 4.332, 11.664, 0);
        tree(9.743, mid + 2.984, 13.414, 3);

        for (let i = 0; i < 5; i++) {
            const z = mid + (i - 2) * 1.945;
            plantedBed(11.282, z, 1.23 + 0.417 * Math.sin(i), 2, 3.311);
            plantedBed(25.414, z, 0.997 + 0.338 * Math.sin(i), 2, 1.814);
        }
    }

    for (let i = 0; i < 13; i++) {
        const x = 17.342 + i * 6.692;
        tree(x, -47.277 + 2.055 * Math.sin(i), 12.587 + 4.721 * Math.cos(i), i % 3 === 0 ? 6 : 0);

        if (i > 2 && i % 2 === 0) {
            tree(x, 23.407 + Math.sin(i * 3), 13.728 + 3.127 * Math.cos(i), 0);
        }

        plantedBed(x + 1.287, -48.539, 2.118, 2, 4.13);
    }

    for (let i = 0; i < 7; i++) {
        tree(
            110.676 + 1.879 * Math.sin(i),
            -39.7 + i * 6.418,
            13.276 + 2.866 * Math.cos(i),
            i % 2 ? 0 : 6,
        );

        if (i % 2 !== 0) {
            bench(107.362, -35.382 + i * 6.418, Math.PI * 0.5);
        }
    }

    for (let i = 0; i < 10; i++) {
        const x = 31.458 + i * 6.718;
        plantedBed(x, 13.473, 1.061 + 0.352 * Math.sin(i), 2, 3.738);

        if (i % 2 === 0) {
            bench(x, 21.144, Math.PI);
        }
    }

    for (const x of [57.943, 67.774, 76.117]) {
        plantedBed(x, -13.795, 1.241, 2, 3.325);
        tree(x, -25.534, 10.283 + Math.cos(x) * 3.042, 0);
    }

    for (let i = 0; i < 9; i++) {
        const z = 2.2 + i * 2.783;
        plantedBed(-6.595, -33.738 - z, 1.48, 2, 3.142);

        if (i % 3 === 0) {
            tree(9.382, -31.214 - z, 13.339 + 3.261 * Math.cos(i), 6);
        }

        plantedBed(10.557, -30.611 - z, 1.371 + 0.241 * Math.sin(i), 2, 2.619);
    }
};

export const house11Steps = [3, 3, 3, 3];

export const house11Doors = b =>
    house11Steps.map((count, i) => [(i - 1.5) * b.w * 0.25, count, 1.372 + 0.326 * (count - 1)]);

const prepareHouse11 = (cityData, {estate, frame, path, apron, block, glow}) => {
    const b = cityData.architecture[2576];
    const {f, tree, plantedBed, bench} = estate(2576);
    const v = b.l * 0.5;
    const walk = createPromenadeLayout(cityData, 97_164);
    const pave = (x, z, u, d) => apron(f, x, z, u, d, -0.024, cityData.plantingCover);
    const corner = frame(...school12Origin);

    // the remaining half of this old survey line was inside the carriageway
    cityData.yardPaths.add(924);
    path(corner, -4.071, -158.197, -6.267, -148.764, 1.724);
    path(corner, -6.267, -148.764, -6.296, -71.626, 1.756);
    path(corner, -6.296, -71.626, -10.511, -58.146, 1.71);
    path(corner, -10.511, -58.146, -10.884, -32.062, 1.674);
    path(corner, -6.294, -150.808, -33.116, -150.921, 1.818);
    const lane = v + 3.414;
    path(f, -40.724, lane, 38.44, lane, 1.772);
    walk(f, -32.332, lane, 31.932, lane, 2);

    for (const [i, [x, count, run]] of house11Doors(b).entries()) {
        block(f, x, v + run * 0.5, 2.261, run, 0.231 + count * 0.157);
        glow(f, x, v + 0.635, 2.641);
        pave(x - 1.269, v, x + 1.269, lane + 0.695);
        path(f, x, lane, x, 17.175 + 0.1 * x, 1.764);

        for (const side of [-1, 1]) {
            plantedBed(x + side * 2.993, v + 1.201, 1.382, 2, 2.12);

            tree(
                x + side * 4.039,
                lane + 1.996,
                13.574 + 3.411 * Math.cos(i + side),
                i % 2 === 0 ? 6 : 0,
            );

            if (i % 2 === 0 && side === 1) {
                bench(x + 4.884, lane - 1.468);
            }
        }
    }

    for (let i = 0; i < 21; i++) {
        const x = -31.001 + 3.082 * i;
        plantedBed(x, -v - 1.134, 1.76 + 0.361 * Math.sin(2.683 * i), 2, 2.829);

        if (i % 2) {
            tree(x, -v - 1.843, 11.326 + 4.616 * Math.cos(i * 0.971), i % 3 ? 0 : 6);
        }
    }
};

export const prepareSchool12 = (cityData, helpers) => {
    prepareOldSchool(cityData, helpers);
    prepareHouse11(cityData, helpers);
};
