import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

// each frontage follows its own surveyed edge, including the two mirrored shop corners
const northYards = [
    [5, 6, [3]],
    [6, 13, [2, 6, 10]],
    [7, 6, [2]],
];

const northRoofs = [
    [0, -10.14, 72.62, 13.09],
    [-29.34, 3.09, 25.64, 13.97, Math.PI / 2],
    [29.21, 3.33, 26.43, 14.19, Math.PI / 2],
];

export const tsiolkovskogoCorners = new Map([
    [
        2403,
        {
            front: 5,
            count: 19,
            entrances: [16],
            yards: [
                [1, 10, [2, 7]],
                [2, 7, [3]],
                [7, 4, [1]],
            ],
            roofs: [
                [-8.05, 11.91, 45.51, 15.07],
                [-24.12, 4.12, 8.86, 13.53, Math.PI / 2],
                [22.69, 0, 38.87, 15.83, Math.PI / 2, 3.14],
            ],
        },
    ],
    [
        2419,
        {
            front: 3,
            count: 15,
            entrances: [6],
            shop: 12,
            side: 2,
            yards: [
                [5, 11, [2, 8]],
                [0, 6, [3]],
            ],
            roofs: [
                [0, -9.27, 49.72, 14.31],
                [-18.02, 4.04, 24.79, 13.63, Math.PI / 2],
            ],
        },
    ],
    [2434, {front: 2, count: 23, entrances: [4, 11, 18], yards: northYards, roofs: northRoofs}],
    [
        2454,
        {
            front: 1,
            count: 15,
            entrances: [8],
            shop: 2,
            side: 2,
            yards: [
                [4, 6, [1, 4]],
                [5, 11, [2, 8]],
                [7, 5, [2]],
            ],
            roofs: [
                [-7.77, 9.99, 52.22, 13.89],
                [-26.62, -3.08, 27.58, 14.31, Math.PI / 2],
                [25.45, 4.87, 16.65, 13.41],
            ],
        },
    ],
    [2484, {front: 2, count: 23, entrances: [4, 11, 18], yards: northYards, roofs: northRoofs}],
]);

export const cornerOpenings = (w, n, index) => w * ((index + 0.5) / n - 0.5);

export const prepareTsiolkovskogoCorners = (
    cityData,
    {estate, frame, path, block, glow, pave, hedge},
) => {
    for (const [id, layout] of tsiolkovskogoCorners) {
        const house = cityData.architecture[id];
        const loop = house.loops[0];

        const facade = (i, n, doors, front = false) => {
            const f = getCourtyardEdgeFrame(frame, house, i);
            const j = (i * 2 + 2) % loop.length;
            const w = Math.hypot(loop[i * 2] - loop[j], loop[i * 2 + 1] - loop[j + 1]) / 10;
            const {tree, bench, plantedBed} = estate(f);
            const depth = id === 2403 ? 4.37 : 5.14;

            if (front) {
                path(f, -w / 2, depth, w / 2, depth, 2.11, 1);
            }

            const openings = [...doors];

            if (front && layout.shop !== undefined) {
                openings.push(layout.shop);
            }

            for (const index of openings) {
                const x = cornerOpenings(w, n, index);
                const isShop = front && index === layout.shop;
                const end = front ? depth + 1 : 3.64;
                block(f, x, 1.16, 2.76, 2.22, 0.43);
                glow(f, x, 1.26, 3.02);
                pave(f, x - 1.65, 0, x + 1.65, end);
                path(f, x, 1.92, x, end, 2.23, 1);

                if (isShop) {
                    const corner = (Math.sign(x) * w) / 2;
                    pave(f, Math.min(x, corner) - 3.2, 0, Math.max(x, corner) + 3.2, depth + 4.15);
                } else if (!front && w > 26) {
                    bench(x - 3.06, 1.31);
                }
            }

            if (front) {
                for (let k = 1; k < n - 1; k++) {
                    if (openings.some(index => Math.abs(index - k) < 1.1)) {
                        continue;
                    }

                    const x = cornerOpenings(w, n, k);
                    hedge(f, x - 1.61, depth - 1.58, x + 1.61, depth - 1.58, 0.63, 11);
                    plantedBed(x, 1.69, 1.07);

                    if (k % 3 === 1) {
                        tree(x, depth + 1.91, 12.84 + Math.cos(k), 6, false, true);
                    }
                }
            }
        };

        facade(layout.front, layout.count, layout.entrances, true);

        for (const yard of layout.yards) {
            facade(...yard);
        }
    }
};
