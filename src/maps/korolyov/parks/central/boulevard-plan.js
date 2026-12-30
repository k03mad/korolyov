import {
    centralParkOrigin,
    createCentralParkFrame,
    centralParkSideGates,
    getCentralParkLaneZ,
    getCentralParkSidewalkZ,
    centralParkIceCreamStands,
    centralParkBoulevardSpans,
} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const wrought = 0x34_37_37;

const enclosure = (cityData, parts) => {
    const {frame, estate, block, glow, tiles} = parts;
    const {f, railing} = estate(centralParkOrigin);
    const draw = (x, z, u, v) => railing(x, z, u, v, wrought, 1.971, 18);
    cityData.replacedFences.add(210);

    for (const [x, z, u, v] of [
        [-263.34, -83.81, -263.43, -72.79],
        [-263.481, -68.011, -264.12, 3.911],
        [-264.12, 3.911, -250.453, 3.892],
        [-245.653, 3.892, -190.32, 3.829],
        [-186.54, 3.821, -7.538, 4.001],
        [0.298, 4.011, 83.52, 4.303],
        [87.907, 4.319, 108.79, 4.434],
        [113.53, 4.461, 210.47, 5.16],
        [216.09, 5.198, 275.617, 5.673],
        [280.963, 5.701, 368.09, 5.46],
        [368.09, 5.46, 370.12, -119.419],
        [370.2, -124.18, 371.14, -189.95],
        [371.14, -189.95, 219.401, -190.945],
        [213.938, -190.977, 2.489, -192.024],
        [-4.139, -192.056, -14.44, -192.07],
        [-14.44, -192.07, -14.501, -162.14],
        [-14.501, -162.14, -178.69, -162.35],
        [-178.69, -162.35, -178.78, -114.927],
        [-178.78, -109.87, -178.699, -104.229],
        [-178.699, -104.229, -209.163, -103.377],
        [-212.896, -103.285, -223.04, -102.97],
    ]) {
        draw(x, z, u, v);
    }

    block(f, -5.226, 4.012, 4.675, 0.146, 2.182, 'rail');

    for (const x of [-7.492, -5.922, -2.945, -0.144]) {
        block(f, x, 4.011, 0.638, 0.26, 2.41, 'rail');
    }

    block(f, -0.461, 2.991, 0.123, 2.084, 2.09, 'rail');

    for (const [i, [x, z, a, r]] of centralParkSideGates.entries()) {
        if (i === 8) {
            continue;
        }

        const g = createCentralParkFrame(frame, x, z, a);

        for (const s of sides) {
            block(g, (i === 0 ? r - 0.31 : r) * s, 0, i === 0 ? 0.89 : 0.252, 0.252, 2.432, 'rail');
            const w = i === 0 ? 2.185 : Math.min(r - 0.174, 2.333);
            block(g, (r - 0.053 - (i === 0 ? 0.677 : 0)) * s, -w * 0.5, 0.106, w, 2.084, 'rail');
        }

        if (i < 2 || i === 3 || i === 4) {
            block(g, -r - 1.228, 0.158, 1.396, 0.25, 2.411, 'rail');
        }

        let left;

        if (i < 2) {
            left = 6.647;
        } else {
            left = i === 4 ? 4.738 : 1.817;
        }

        let right;

        if (i < 2) {
            right = 2.36;
        } else {
            right = i === 4 ? 1.388 : 1.09;
        }

        tiles(
            g,
            [
                [-r + 0.145, -left],
                [r - 0.145, -left],
                [r - 0.145, right],
                [-r + 0.145, right],
            ],
            5,
            -0.029,
        );

        if (i < 2 || i === 4 || i === 5) {
            glow(g, -r + 0.11, 0.026, 2.331);
            glow(g, r - 0.11, 0.026, 2.331);
        }
    }
};

const west = ({estate, hedge, tiles, block, glow}, walk) => {
    const {f, tree, bench, plantedBed} = estate(centralParkOrigin);

    for (const s of sides) {
        const shift = s < 0 ? -5.412 : 2.748;

        for (let i = 0; i < 12; i++) {
            const z = -119.196 - i * 6.852;
            const x = -202.49 - (z + 112.65) * 0.0142 + shift;

            if (s > 0 && (z < -167 || z > -125)) {
                continue;
            }

            tree(x, z, 16.56 + 2.831 * Math.sin(i * s), i % 4 ? 7 : 0, true, true);
            plantedBed(x + 0.135, z - 1.719, 1.371, i % 5 ? 2 : 1);

            if (i % 3 === 0) {
                bench(x - s * 0.419, z - 3.237, s * PI * 0.5);
            }
        }
    }

    for (const [z, d] of [
        [-198, -187],
        [-181, -165],
        [-157, -123],
    ]) {
        hedge(f, -208.24, z, -208.35, d, 0.816, 11);
    }

    for (let i = 0; i < 10; i++) {
        const x = (i === 0 ? -198.394 : -190.314) + i * 6.668,
            z = -201.482 + 0.785 * Math.sin(i * 2.444);

        tree(x, z, 5.172 + 1.141 * Math.sin(i), 0, true);

        if (i >= 1) {
            tree(x + 0.34, -195.772 + 0.174 * Math.cos(i), 9.549 + 2.42 * Math.sin(i), 4, true);
        }

        plantedBed(x + 1.644, z, 1.259 + 0.184 * Math.cos(i), i % 3 ? 0 : 2);
    }

    for (const x of [-176.383, -157.714, -137.441]) {
        bench(x, -204.583, PI);
        hedge(f, x - 2.412, -203.48, x + 2.551, -203.48, 0.624, 11);

        tiles(
            f,
            [
                [x - 2.447, -205.84],
                [x + 2.444, -205.82],
                [x + 2.438, -203.52],
                [x - 2.438, -203.534],
            ],
            4,
            -0.014,
        );
    }

    for (const z of [-126.764, -146.724, -166.713, -187.195]) {
        block(f, -206.61, z, 0.263, 0.268, 4.878, 'rail');
        glow(f, -206.055, z, 4.755);
    }

    for (const [x, z] of [
        [-188.528, -204.558],
        [-247.168, -199.5],
        [-3.977, -201.836],
    ]) {
        block(f, x, z, 1.13, 0.636, 0.99, 'rail');
    }

    walk(f, -257.826, -214.863, -184.238, -213.606, 3, -0.026);
    walk(f, -121.348, -213.167, -27.831, -211.994, 6, -0.012);
};

export const prepareCentralParkBoulevard = (data, parts, walk) => {
    const {estate, tiles, hedge, block, glow, frame} = parts;
    const {f, tree, bench, plantedBed} = estate(centralParkOrigin);
    enclosure(data, parts);
    west(parts, walk);

    // alternating rows keep the entrance crosswalks and the upper cycle lane open
    for (const [j, list] of centralParkBoulevardSpans.entries()) {
        for (const [i, x] of list.entries()) {
            const z = getCentralParkLaneZ(x);
            const l = z - 4.817;
            block(f, x, l, 0.235, 0.234, 4.894, 'rail');
            glow(f, x, l + 0.693, 4.68);
            const b = x + (j === 1 && i === 4 ? -4.116 : 3.789);

            if (i % 3 !== 1) {
                const h = getCentralParkLaneZ(b) - 4.673;
                bench(b, h, 0.018);

                tiles(
                    f,
                    [
                        [b - 2.517, h - 0.94],
                        [b + 2.484, h - 0.883],
                        [b + 2.517, h + 1.341],
                        [b - 2.517, h + 1.288],
                    ],
                    4,
                    -0.027,
                );
            }

            if (i % 3 !== 2) {
                const a = x - 2.872,
                    r = getCentralParkSidewalkZ(a);

                bench(a, r + 1.838, -PI + 0.009);
                const y = r + 1.871;

                tiles(
                    f,
                    [
                        [a - 2.121, y - 1.341],
                        [a + 2.163, y - 1.303],
                        [a + 2.174, y + 0.758],
                        [a - 2.104, y + 0.746],
                    ],
                    4,
                    -0.039,
                );
            }

            if (i % 3 === 2) {
                plantedBed(x - 1.356, l - 0.957, 1.161, 1);
            }
        }
    }

    for (const [a, b] of [
        [8.61, 211.881],
        [226.438, 364.689],
    ]) {
        for (let i = 0, x = a; x < b; x += 6.198, i++) {
            const u = x + Math.sin(x * 0.835) * 1.892;
            const z = getCentralParkLaneZ(u);
            const v = getCentralParkSidewalkZ(u);
            const peak = 16.714 + 2.819 * Math.sin(i * 2.619);

            let treeType;

            if (i % 5 === 1) {
                treeType = 6;
            } else {
                treeType = i % 3 ? 7 : 0;
            }

            tree(u, z - 6.984 + Math.cos(i) * 0.592, peak, treeType, true, true);

            tree(x + 0.26, z - 11.144 + Math.sin(i * 31.49) * 1.013, peak + 1.5, i % 3 ? 0 : 7);

            if (i % 2 !== 1 || x > 94) {
                tree(x + 1.29, (z + v) * 0.5 + 0.173, peak + 0.878, i % 4 === 2 ? 6 : 1, true);
                plantedBed(x + 2.979, (z + v) * 0.5 + 0.218, 0.991, i % 3 ? 0 : 2);
            }

            if (i % 4 === 1) {
                tree(u + 0.244, z - 9.238, 12.754 + 2.24 * Math.sin(z * 0.25), 6);
            }

            const y = -188.729 + x * 0.00563;
            tree(u, y + Math.cos(x) * 0.394, peak + (i % 2 ? 1.417 : -0.416), i % 4 ? 7 : 5, true);
            tree(x + 3.156, y + 5.183, 16.761 + 3.875 * Math.sin(i * 1.961), i % 7 ? 0 : 6);

            if (i % 3 === 0) {
                plantedBed(x + 0.37, z - 9.52, 1.33, 2);
                plantedBed(x + 1.183, z - 8.877, 1.477, 0);
            }
        }

        for (let x = a; x < b - 3; x += 33.681) {
            const u = Math.min(b, x + 24.113);

            hedge(
                f,
                x,
                getCentralParkLaneZ(x) - 5.879,
                u,
                getCentralParkLaneZ(u) - 5.879,
                0.811,
                11,
            );

            hedge(
                f,
                x,
                getCentralParkSidewalkZ(x) + 2.811,
                u,
                getCentralParkSidewalkZ(u) + 2.812,
                0.699,
                11,
            );
        }
    }

    for (let i = 0; i < 4; i++) {
        let left;

        if (i === 0) {
            left = 3.28;
        } else if (i === 1) {
            left = 108.476;
        } else {
            left = i === 2 ? 222.991 : 302.126;
        }

        const end = [103, 212.037, 299.337, 366.279][i];

        walk(
            f,
            left,
            getCentralParkSidewalkZ(left),
            end,
            getCentralParkSidewalkZ(end),
            3 + (i % 2),
        );
    }

    for (const x of [-21.673, -13.343, -7.111]) {
        tree(x, -214.569, 12.31 + 0.631 * Math.sin(x), 0, true);
        tree(x, -219.665, 13.3 + 1.123 * Math.cos(x), 6);
    }

    for (const x of [-24.451, -19.143, -11.278, 6.682, 13.276]) {
        tree(x, -196.615, 11.31 + 0.931 * Math.sin(x), 7, true);
    }

    for (const point of centralParkIceCreamStands) {
        const g = createCentralParkFrame(frame, ...point);
        block(g, 0, 0, 2.624, 1.877, 2.913);

        tiles(
            g,
            [
                [-1.854, -1.367],
                [1.833, -1.367],
                [1.854, 2.927],
                [-1.842, 2.927],
            ],
            3,
            -0.028,
        );

        glow(g, 0, 1.106, 2.281);
    }

    walk(f, 0.07, -223.114, -0.34, -208.323, 2);
    walk(f, 220.331, -220.574, 216.769, -191.446, 2);
};
