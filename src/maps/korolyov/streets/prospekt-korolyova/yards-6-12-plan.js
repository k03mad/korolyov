// separate paved bays and pedestrian approaches in the courtyards between the two rows of houses
export const prepareKorolyova6To12Yards = (cityData, {estate, pave, hedge, block, glow, pad}) => {
    const {PI} = Math;

    for (const id of [2960, 2961, 2962, 2963]) {
        const {w, l} = cityData.architecture[id];
        const {f, porch, tree, plantedBed, bench} = estate(id, id === 2963 ? PI : 0);

        const lane = [21.87, 19.37, 21.32, 22.43][id - 2960],
            v = l * 0.5;

        const phase = id * 0.44281;
        pave(f, -w * 0.5 - 1.228, v - 0.044, w * 0.5 + 1.395, v + 2.031);

        for (let i = 0; i < 4; i++) {
            const x = (w * (i - 1.5)) / 4;
            porch(x, v);
            pave(f, x - 2.189, v + 0.212, x + 2.184, lane - 0.931);
            bench(x - 4.566, v + 2.47);

            for (let j = 0; j < 4; j++) {
                plantedBed(
                    x + 3.478 + j * 1.516,
                    v + 1.751,
                    0.994 + Math.sin(j * 0.839 + phase) * 0.186,
                );
            }

            for (const s of [-1, 1]) {
                const u = x + s * (6.388 + 1.118 * Math.sin(i + phase));

                tree(
                    u,
                    v + 4.527,
                    11.637 + 4.932 * Math.cos(i * 1.539 + phase),
                    i % 2 === 0 ? 6 : 3,
                );

                tree(u + s * 1.773, v + 3.654, 10.48 + 4.62 * Math.sin(i * 1.714 + phase), 6);
            }

            if (i < 3) {
                const middle = x + w / 8;

                if ((i + id) % 4 === 2) {
                    hedge(f, middle - 5.821, v + 6.116, middle + 5.774, v + 6.311, 0.821);
                    bench(middle, v + 6.84);
                    tree(middle - 4.974, lane - 4.757, 15.294, 6);
                    tree(middle + 4.017, lane - 5.719, 17.264, 1);
                } else {
                    const n = (i + id) % 2 ? 4 : 3;
                    const used = Array.from({length: n}, (_, j) => (i + id + j * 3) % 6 >= 2);
                    pad(f, middle, lane - 6.419, 0, used);
                }
            }
        }

        for (let i = 0; i < 29; i++) {
            const u = -44.826 + i * 3.148;
            const offset = 11.941 + 6.674 * (1.125 + Math.sin(i * 1.712 + phase));
            const h = 13.992 + 4.633 * Math.cos(2.789 * i + phase);
            tree(u, -offset, h, i % 3 ? 6 : 3);

            if (i % 2 === 1) {
                tree(u + 0.812, -offset - 2.686, h * 0.825, 0);
            }

            for (let j = 0; j < (i % 3) + 1; j++) {
                plantedBed(u + Math.cos(i + j), -9.17 - 2.76 * j, 1.121 + 0.225 * Math.sin(i + j));
            }
        }

        for (const s of [-1, 1]) {
            const x = s * (w * 0.5 + 1.144);
            block(f, x, 0, 0.206, 6.248, 3.519);
            pave(f, x - 1.751, -6.78, x + 1.677, 8.753);
        }

        for (let j = 0; j < 8; j++) {
            const u = w * 0.5 + 4.718 + 1.17 * Math.sin(j + phase),
                z = (j - 4) * 3.086;

            tree(u, z, 9.724 + 4.52 * (1 + Math.cos(j * 2.636 + phase)), j % 3 === 0 ? 0 : 6);
        }
    }

    for (const id of [2964, 2965, 2966, 3117]) {
        const {f, tree, plantedBed, bench, porch, railing} = estate(id);

        const x = -0.532,
            z = -11.977;

        if (id === 2966 || id === 3117) {
            for (const s of [-1, 1]) {
                block(f, x + s * 2.489, z - 0.269, 2.664, 0.861, 3.395, 'wall', -s * 0.138);
            }

            if (id === 2966) {
                block(f, x - 2.094, z - 1.199, 2.108, 0.466, 0.39);
            }

            glow(f, x, z - 1.212, 3.104, 0xff_db_ac);
        } else {
            porch(x, z - 0.524, PI);
            block(f, x, z - 0.56, 4.729, 0.983, 3.096);
            glow(f, x, z - 1.99, 2.964, 0xff_db_ac);
        }

        pave(f, x - 2.447, z - 9.633, x + 2.447, z);
        pave(f, -9.821, -10.433, 9.618, -7.649);
        bench(-6.631, -10.163, PI);
        const rail = id === 2965 || id === 2966 ? 0xb5_4b_2b : 0x50_65_48;
        railing(3.683, -10.867, 10.971, -10.867, rail);
        let outer;

        if (id === 2964) {
            outer = 10.418;
        } else {
            outer = id === 2965 ? 11.847 : 12.226;
        }

        railing(outer, -10.811, outer, 11.331, rail);
        railing(-10.457, -10.777, -10.457, 10.148, rail);

        let west;

        if (id === 2964) {
            west = -17.916;
        } else if (id === 3117) {
            west = -14.487;
        } else {
            west = id === 2965 ? -16.023 : -16.414;
        }

        pad(f, west, 1.813, PI * 0.5, [true, false, true, id % 2 === 1, true]);

        if (id !== 2964) {
            pad(f, -9.571, id === 3117 ? -14.31 : -15.58, PI, [id !== 2966, true, true]);
        }

        if (id === 2964) {
            pad(f, 13.711, 3.864, -PI * 0.5, [true, true, false, true]);
        }

        // the birches run along the garden fence, with more mature trees beyond the bend
        for (const [a, b] of [
            [-13.881, -10.51],
            [-10.641, 8.631],
            [11.177, -3.01],
            [10.939, 1.349],
            [12.94, 14.76],
        ]) {
            tree(a, b, 13.754 + 2.831 * Math.sin(a + id), 6);
        }

        for (let i = 0; i < 9; i++) {
            const u = 4.971 + Math.sin(i * 0.47) * 3.669,
                v = -14.81 + i * 0.769;

            if (u > 2.91 && v < -10.517) {
                tree(u, v, 10.139 + 6.139 * Math.cos(i * 0.817 + id), i % 3 === 0 ? 3 : 6);
            }

            if (i < 7) {
                plantedBed(-11.953, -8.038 + i * 1.526, 0.987 + 0.28 * Math.sin(i));
            }

            plantedBed(-8.395 + i * 2.126, 12.775, 0.731 + Math.cos(i) * 0.15);
        }

        for (const [a, b, h, k] of [
            [-12.14, -8.684, 18.181, 6],
            [-11.629, -5.686, 10.471, 2],
            [-12.878, 10.631, 14.119, 6],
            [-10.711, 12.367, 17.61, 2],
            [11.742, -9.517, 10.691, 6],
            [11.214, 7.194, 15.773, 6],
            [9.541, 13.574, 11.846, 0],
            [6.457, 14.716, 12.41, 3],
            [-6.142, 14.225, 15.864, 6],
        ]) {
            tree(a, b, h, k);
        }

        for (let j = 0; j < 6; j++) {
            plantedBed(10.811, 3.169 + j * 1.459, 1.042 + 0.295 * Math.cos(j));
            plantedBed(-11.042, 3.136 + j * 1.561, 1.077 + 0.211 * Math.sin(j));
        }
    }

    const link = (u, v, dip) => {
        const a = cityData.architecture[u],
            b = cityData.architecture[v];

        const from = [a.x - 0.53, a.y + 38.486, a.z - 5.62],
            to = [b.x - 0.53, b.y + 38.486, b.z - 5.62];

        cityData.registry.add('highWire', {
            x: (a.x + b.x) * 0.5,
            z: (a.z + b.z) * 0.5,
            from,
            to,
            dip,
        });
    };

    link(2964, 2965, 1.723);
    link(2965, 2966, 1.981);
    link(2966, 3117, 1.829);
};
