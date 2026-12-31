import {getPondBanks} from '../pond-plan.js';

export const cadetsPiers = [63.763, 89.927, 117.347];
export const pierWidth = 2.497;
export const pierDepth = 8.133;
export const deckEdge = 1.327;

export const pondLodges = [
    [-1903.582, -2998.112, 0.247],
    [-1882.741, -2948.632, -0.537],
];

export const pondLoungers = [2.52, 5.51, 18.915, 22.37].map(x => [x, -3.324]);
export const pondSteps = [12.4, 32.56, 52.842];
export const pondTrailer = [129.27, -3.117];

export const prepareCityPond = (
    cityData,
    {estate, frame, block, glow, tiles, path, pad, apron},
) => {
    const banks = getPondBanks(cityData.zones[1195][1], frame);
    cityData.cadetsPond = banks;
    const lamps = [];

    for (const [index, {f, length}] of banks.entries()) {
        const {bench, tree} = estate(f);
        const west = index === 0;
        const south = index === 4;
        const east = index === 3;
        const edge = east ? 0.551 : deckEdge;

        // the deck runs to the waterline, the paved bands stay on dry land
        if (west || south) {
            path(f, 0, -0.853, length, -0.853, 4.217, 1);
            const width = south ? 9.716 : 7.261;

            tiles(f, [
                [0, -width],
                [length, -width],
                [length, -2.083],
                [0, -2.083],
            ]);
        }

        if (index !== 2) {
            const spans = west ? cadetsPiers : [];
            let u = 0;

            for (const x of [...spans, length + pierWidth * 0.5]) {
                const v = x - pierWidth * 0.5;
                block(f, (u + v) * 0.5, edge, v - u, 0.157, 1.321, 'rail');
                u = x + pierWidth * 0.5;
            }
        }

        if (west) {
            for (const x of cadetsPiers) {
                for (const s of [-1, 1]) {
                    block(
                        f,
                        x + s * (pierWidth * 0.5 - 0.082),
                        deckEdge + pierDepth * 0.5,
                        0.139,
                        pierDepth,
                        1.327,
                        'rail',
                    );
                }

                block(f, x, deckEdge + pierDepth - 0.049, pierWidth, 0.144, 1.341, 'rail');
            }

            for (const x of [10.11, 21.28, 37.28, 48.69, 58.74, 69.37, 83.89, 98.33, 105.917]) {
                bench(x, -5.859, 0);
            }

            for (const x of [4.982, 31.261, 35.051, 54.663, 76.928, 103.231]) {
                tree(x, -7.874, 4.472 + Math.cos(x) * 0.81, 0);
            }
        }

        if (south) {
            apron(f, 77.076, -13.216, 96.13, -4.13);
            pad(f, 81.507, -8.156, 0, [1, 1, 1]);

            for (const x of [7.315, 19.564, 37.613, 49.552]) {
                bench(x, -9.178, 0);
            }

            for (const [x, z] of pondLoungers) {
                block(f, x, z, 0.897, 2.283, 1.138);
            }

            for (const x of pondSteps) {
                block(f, x, -3.366, 9.731, 2.139, 0.583);
            }
        }

        if (east) {
            for (const x of [14.61, 33.43, 54.03, 76.5, 95.3, 112.34]) {
                bench(x, -2.83, 0);
            }

            block(f, ...pondTrailer, 3.291, 2.196, 2.793);
        }

        if (index === 2) {
            continue;
        }

        const offset = west ? -6.886 : -2.419;
        const step = south ? 20.686 : 24.531;

        for (let x = 10.677; x < length - 3; x += step) {
            const z = south ? -10.574 : offset;
            const [u, v] = f.at(x, z);

            if (cityData.foot(u, v, 0.33) || cityData.street(u, v, 0.813) || (south && x > 71)) {
                continue;
            }

            const body = block(f, x, z, 0.134, 0.134, 4.83, 'rail');

            if (body) {
                lamps.push([u, v, f.a + Math.PI]);
                glow(f, x, z - 0.631, 4.438, 0xff_e8_d3, body);
            }
        }
    }

    cityData.cadetsPondLamps = lamps;

    for (const [x, z, a] of pondLodges) {
        block(frame(x, z, a), 0, 0, 1.727, 1.626, 1.342);
    }
};
