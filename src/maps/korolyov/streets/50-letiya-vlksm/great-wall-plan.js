// the centre lines are those of the three courtyard passages through house 5/16
const arches = [-76.925, 0.201, 59.269];
const ends = [-161.675, ...arches, 161.675];
export const GREAT_WALL_PORTAL = 5.748;

// the shopping gallery continues over the road, the flats start immediately above it
export const greatWallVaults = arches.map((x, i) => {
    let selectedWalk;

    if (i === 1) {
        selectedWalk = 1;
    } else {
        selectedWalk = i === 0 ? -1 : 0;
    }

    return {
        x,
        road: [1162, 1160, 1142][i],
        half: [2.942, 3.073, 2.978][i],
        cap: [3.627, 3.714, 3.594][i],
        walk: selectedWalk,
    };
});

export const greatWallWings = [4, 4, 3, 5].map((n, i) => {
    const left = ends[i],
        right = ends[i + 1],
        step = (right - left) / n;

    const start = left + (i ? GREAT_WALL_PORTAL : 0);
    const end = right - (i === 3 ? 0 : GREAT_WALL_PORTAL);

    return {
        i,
        n,
        start,
        end,
        left,
        right,
        step,
        entrances: Array.from({length: n}, (_, k) => left + (k + 0.5) * step),
    };
});

// ground-floor projections are expressed in the same frame as the arch abutments
export const greatWallShopfronts = [
    [-161.675, -148.312, 10.473],
    [-148.312, -116.123, 10.096],
    [-116.123, -91.614, 9.876],
    [-91.614, -82.673, 9.038],
    [-71.177, -55.574, 9.501],
    [-55.574, -17.052, 10.314],
    [-17.052, -10.709, 9.337],
    [-10.709, -5.547, 8.739],
    [5.949, 17.093, 9.122],
    [17.093, 32.858, 10.224],
    [32.858, 53.521, 10.238],
    [65.017, 94.161, 10.354],
    [94.161, 118.732, 10.179],
    [118.732, 129.783, 9.982],
    [129.783, 161.675, 10.287],
];

export const greatWallEntrances = [
    [-151.478, 2.073],
    [-130.051, 2.106],
    [-103.245, 2.227],
    [-88.319, 1.687],
    [-61.163, 1.662],
    [-28.237, 2.351],
    [-8.467, 1.511],
    [13.016, 1.749],
    [23.601, 1.819],
    [39.174, 1.288],
    [45.323, 1.102],
    [76.838, 1.873],
    [108.374, 1.791],
    [121.183, 1.744],
    [139.016, 1.884],
];

export const prepareGreatWallYard = ({estate, pave, hedge, block, glow, pad}) => {
    const {PI} = Math;
    const {f, tree, plantedBed, bench, porch, railing} = estate(2819);
    pave(f, -164.471, 6.332, 166.274, 16.86);
    pave(f, -163.894, -11.919, 163.714, -6.494);
    pave(f, -164.537, -12.044, -161.374, 9.783);
    pave(f, 161.519, -11.817, 166.624, 8.652);
    pave(f, -78.192, 13.933, 169.488, 22.882);

    for (const {x, cap, half, walk} of greatWallVaults) {
        pave(f, x - GREAT_WALL_PORTAL - 0.136, -19.072, x + GREAT_WALL_PORTAL + 0.138, 18.884);
        glow(f, x, -3.681, cap - 0.017, 0xee_e7_d9);
        glow(f, x, 4.911, cap - 0.071, 0xff_ed_c9);

        for (const s of [-1, 1]) {
            const u = x + s * (GREAT_WALL_PORTAL + 0.423);
            block(f, u, 8.488, 0.849, 3.456, cap);
            const v = x + s * (half + 0.321);
            block(f, v, 7.844, 0.621, 2.219, cap);

            if (s !== walk && !(x < -60 && s > 0)) {
                for (let j = 0; j < 3; j++) {
                    const a = v + s * (0.161 + j * 0.592);
                    plantedBed(a, -8.161, 0.68 + j * 0.113);
                }
            }

            if (s === walk) {
                continue;
            }

            if (s > 0 && x < -60) {
                pave(f, x + half, -15.936, x + 6.516, -6.698);
                block(f, x + 5.623, -7.428, 0.174, 1.724, 3.126);
                continue;
            }

            railing(x + s * 4.43, -8.027, x + s * 4.683, -15.527, 0xe2_70_24, 0.673, 9);
            railing(x + s * 4.683, -15.527, x + s * 7.884, -15.541, 0xe2_70_24, 0.673, 9);
        }
    }

    for (const [x, u, z] of greatWallShopfronts) {
        block(f, (u + x) * 0.5, (z + 6.641) * 0.5, u - x, z - 6.64, 4.306);
    }

    for (const [x, width] of greatWallEntrances) {
        const z = greatWallShopfronts.find(([l, r]) => x >= l && x < r)[2];
        block(f, x, z + 0.889, width + 1.512, 1.834, 0.391);
        glow(f, x, z + 0.397, 3.697, x === 23.601 ? 0xff_ba_70 : 0xff_e6_cd);
    }

    for (const [x, z, w, d, a] of [
        [-33.061, 11.247, 6.167, 1.164, 0.075],
        [71.913, 11.236, 6.113, 1.637, 0.038],
    ]) {
        block(f, x, z, w, d, 0.817, 'rail', a);
    }

    for (const [x, z] of [
        [-16.271, 11.227],
        [-14.691, 11.121],
        [9.262, 11.539],
        [11.03, 11.421],
    ]) {
        block(f, x, z, 0.491, 0.478, 0.222, 'rail');
    }

    for (const {entrances} of greatWallWings) {
        for (const x of entrances) {
            porch(x, -6.742, PI);
            pave(f, x - 1.583, -18.216, x + 1.539, -8.167);

            for (const s of [-1, 1]) {
                if (arches.every(a => Math.abs(a - x - 3.954 * s) > 7.135)) {
                    bench(x + 3.954 * s, -8.263, PI);
                }

                for (let j = 0; j < 3; j++) {
                    const u = x + (5.918 + 0.829 * j) * s;

                    if (arches.every(a => Math.abs(a - u) > GREAT_WALL_PORTAL + 1.27)) {
                        plantedBed(u, -8.074, 0.954 + 0.275 * Math.cos(x + j));
                    }
                }

                const q = x + (4.979 + 1.462 * Math.sin(x)) * s;

                if (arches.every(a => Math.abs(a - q) > GREAT_WALL_PORTAL + 0.657)) {
                    tree(
                        q,
                        -13.159 + 0.592 * Math.cos(q),
                        11.721 + 4.784 * Math.sin(q * 2.176),
                        Math.abs(q) % 5 < 2 ? 6 : 3,
                    );
                }
            }
        }
    }

    // densely planted courtyards, leaving the public-facing walk clear of trees
    for (const [l, r] of [
        [-159.385, -84.17],
        [-68.791, -6.512],
        [7.12, 53.441],
        [65.714, 154.338],
    ]) {
        for (let i = 0; i < Math.floor((r - l) / 4.972); i++) {
            const u = l + i * 4.972 + 1.713 * Math.cos(i);
            const z = -15.784 + 1.661 * Math.sin(u);
            tree(u, z, 12.331 + 5.133 * Math.sin(i + 3.781), i % 4 ? 6 : 0);

            for (let j = 0; j < 3; j++) {
                const q = u + 0.746 * j;

                if (arches.every(a => Math.abs(a - q) > GREAT_WALL_PORTAL + 0.932)) {
                    plantedBed(q, -14.075 + 0.551 * Math.cos(u), 0.988 + 0.287 * Math.cos(u + j));
                }
            }
        }

        for (let i = 0; i < Math.floor((r - l) / 6.43); i++) {
            const x = l + 6.431 * i + Math.sin(l + i) * 1.759;
            tree(x, -32.537 - 2.612 * Math.sin(x), 10.933 + 4.972 * Math.cos(x), i % 4 ? 3 : 6);
        }
    }

    for (let i = 0; i < 12; i++) {
        const x = -159.611 + 6.642 * i;
        tree(x, 18.327 + 0.392 * Math.sin(i), 12.138 + 4.883 * Math.cos(i * 0.882), i % 4 ? 6 : 0);

        if (i === 2 || i === 7) {
            continue;
        }

        for (let j = 0; j < 6; j++) {
            plantedBed(x + 0.977 * j, 18.779 + 0.233 * Math.sin(i), 0.868 + 0.159 * Math.cos(j));
        }
    }

    for (const [a, b] of [
        [-160.981, -147.648],
        [-144.184, -117.391],
        [-110.58, -89.033],
    ]) {
        hedge(f, a, 17.728, b, 17.728, 0.819, 11);
    }

    for (const [u, z] of [
        [-151.063, -11.381],
        [-138.452, -11.416],
        [94.817, -11.876],
        [120.252, -11.818],
    ]) {
        railing(u, z, u + 7.343, z, 0x31_74_61);
    }

    // local access is on the west side, with gaps at each through road
    for (const [x, z, n, gaps] of [
        [-136.327, -19.863, 10, [1, 7]],
        [-110.031, -19.472, 7, [1]],
        [-88.471, -19.087, 4, [2]],
        [-55.123, -19.096, 8, [3, 6]],
        [-23.789, -18.55, 9, [1, 7]],
        [20.283, -17.813, 8, [2, 6]],
        [44.151, -17.492, 5, [0]],
        [79.667, -18.147, 7, [2, 5]],
        [108.591, -19.57, 9, [3, 7]],
        [138.773, -20.873, 7, [1]],
    ]) {
        const a = PI + (x < 60 ? 0.015 : -0.0414);

        pad(
            f,
            x,
            z,
            a,
            Array.from({length: n}, (_, j) => !gaps.includes(j)),
        );
    }
};
