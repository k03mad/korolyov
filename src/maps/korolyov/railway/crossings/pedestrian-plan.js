import {mix, rect} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {addLeonidovkaPaths, prepareLeonidovkaBridge} from '../footbridges/leonidovka-plan.js';

import {prepareRailGuards} from './approaches.js';

// the outside running rails, the branch to Fryazino and the reversing local share these decks
const decks = [
    // the cycle path, Komitetskaya and the approach to Nesterenko
    ['canal', -2404.8, -1303.6, -0.055, 3.14, [66, 53, 64]],
    ['komitetskaya', -1350.9, -1333, -0.03, 2.62, [61, 67, 73]],
    ['nesterenko', -911.53, -1345, -0.036, 3.08, [70, 72, 76, 73]],
    // between the two shopping arcades at the viaduct
    ['arcade', -660.5, -1431, -0.632, 2.83, [70], null, 1.08],
    // both ends of the island at Bolshevo, then Pervomayskaya
    ['island', -615.24, -1985.5, -1.633, 3.13, [86, 87], 4],
    ['island', -575, -1717.35, -1.504, 3.14, [86, 87], 4],
    ['factory', -315.1, -3510.27, -1.927, 1.75, [120], 5],
    // Valentinovka and Zagoryanskaya
    ['valentinovka', 1409.8, -1200.4, -0.115, 3.04, [115, 116], 2],
    ['chkalovskaya', 1700.92, -1232.7, -0.105, 1.74, [82, 83], 2],
    ['zagoryanskaya', 2919.4, -1371.6, -0.128, 2.54, [82, 83], 3],
    ['zagoryanskaya', 3199.9, -1405.6, -0.108, 2.18, [82, 83], 3],
    ['leonidovka', -4898.3, -1226.79, -0.042, 2.07, [24]],
];

export const addRailwayApproaches = sides => {
    addLeonidovkaPaths(sides);
    // keep the paths on their own side of the main line by Yaroslavskoye
    sides[419][1].splice(4, 6, -44_977, -12_535);
    sides[448][1].splice(4, 8, -42_794, -12_602);
    // the path through the garages ends at the fence along the line
    const garages = sides[2399][1];
    sides.push([1, garages.splice(20)]);
    garages.splice(-4, 4, -3787, -24_108);
    sides.at(-1)[1].splice(0, 2, -3118, -24_315);
    sides[2405][1].splice(0, 2, -1516, -31_028);
    sides[2406][1].splice(-2, 2, -1382, -31_075);
    // the bank path to the Klyazma bridge follows the east side of the embankment
    sides[2444][1].splice(0, 4, -6995, -40_957);
    sides[2452][1].splice(0, 6, -7365, -41_689, -7233, -41_398, -6995, -40_957);
    sides[2462][1].splice(-2, 2, -7365, -41_689);

    // the path from Chkalovskaya meets the bottom tread
    sides[2368][1].splice(-2, 2, 16_996, -12_446);
    sides[2362][1].splice(-2, 2, 17_002, -12_405);

    // the two legs of the passage through Leonidovka park
    sides.push(
        [
            1,
            [
                -48_973, -11_811, -48_973, -11_970, -48_983, -12_268, -49_001, -12_577, -48_963,
                -13_104, -48_849, -13_215,
            ],
            1.26,
        ],
        [1, [-49_001, -12_577, -49_769, -12_552, -50_250, -12_556], 1.24],
        [1, [-48_963, -13_104, -49_409, -13_002, -49_949, -13_073], 1.08],
        [1, [-49_769, -12_552, -49_812, -13_072], 1.22],
        // connect both platforms to the footways at Zagoryanskaya
        [
            1,
            [
                29_142, -14_083, 29_150, -14_018, 29_167, -13_944, 29_179, -13_838, 29_216, -13_550,
                29_209, -13_473, 29_203, -13_371,
            ],
            1.52,
        ],
        [
            1,
            [
                29_216, -13_550, 29_252, -13_595, 29_302, -13_606, 29_367, -13_632, 29_435, -13_641,
                29_461, -13_645, 29_484, -13_621, 29_547, -13_624, 29_571, -13_623, 29_631, -13_636,
                29_634, -13_409,
            ],
            1.21,
        ],
        [
            1,
            [
                29_179, -13_838, 29_499, -13_891, 29_682, -13_902, 30_083, -13_965, 30_545, -14_026,
                30_960, -14_082, 31_355, -14_145, 31_561, -14_186,
            ],
            1.17,
        ],
        [
            1,
            [
                31_596, -14_567, 31_583, -14_457, 31_615, -14_277, 31_583, -14_204, 31_561, -14_186,
                31_987, -14_166, 32_013, -13_941, 31_282, -13_651, 30_483, -13_682, 30_015, -13_678,
                29_997, -13_660, 29_631, -13_636,
            ],
            1.15,
        ],
        [1, [31_282, -13_651, 31_281, -13_799], 1.04],
    );
};

// project the actual track segments into the pedestrian frame, including the two different grades
const cut = (frame, path, limit) => {
    const {rows} = path;

    for (let i = 1; i < rows.length; i++) {
        const p = rows[i - 1],
            q = rows[i];

        if (Math.abs(p.x - frame.x) > limit + 9 || Math.abs(p.z - frame.z) > limit + 9) {
            continue;
        }

        const [u, v] = frame.local(p.x, p.z),
            [x, z] = frame.local(q.x, q.z);

        if (u * x > 0 || Math.abs(x - u) < 0.001) {
            continue;
        }

        const t = -u / (x - u);
        const center = mix(v, z, t);

        if (Math.abs(center) > limit) {
            continue;
        }

        const skew = (z - v) / (x - u);

        return {
            center,
            skew,
            scale: Math.hypot(1, skew),
            y: mix(p.y, q.y, t),
            slope: (q.y - p.y) / (x - u),
            d: mix(p.d, q.d, t),
        };
    }
};

export const preparePedestrianCrossings = cityData => {
    const {trains, add} = cityData;
    prepareLeonidovkaBridge(cityData);

    // no pedestrian paving over the switches at the industrial sidings
    cityData.yardPaths.add(729);
    cityData.yardPaths.add(751);

    // the passages at Podlipki and Bolshevo already have separate bridge and subway models
    for (const id of [858, 859, 880, 2201]) {
        cityData.yardPaths.add(id);
    }

    const paths = [...trains.routes, trains.local.arrive, trains.local.depart];

    const walks = [
        ...decks,
        [
            'chelyuskinskaya',
            -4088.52,
            -4059.75,
            -1.23,
            2.658,
            trains.chelyuskinskaya.map(track => track.id),
            null,
            1.435,
        ],
    ];

    trains.walks = walks.map(([name, x, z, a, width, ids, station, approachLength = 2.27]) => {
        const f = createSiteFrame(x, z, a);
        const hasLights = ['canal', 'komitetskaya', 'nesterenko', 'valentinovka'].includes(name);
        const hasTimber = name === 'factory' || name === 'chkalovskaya';
        const tracks = ids.map(id => cut(f, trains.lines[id], 11));
        const passages = new Map();

        for (const path of paths) {
            const track = cut(f, path, 11);

            if (track) {
                passages.set(path, track.d);
            }
        }

        const stairs = [];

        for (const platform of trains.platforms) {
            if (platform.id !== station) {
                continue;
            }

            for (const sign of [-1, 1]) {
                const p = platform.offset((sign * platform.length) / 2);
                const [u, v] = f.local(p.x, p.z);

                if (Math.abs(u) > 28 || Math.abs(v) > 12) {
                    continue;
                }

                const inward = Math.sign(u);
                const span = 3.18;
                const stairWidth = platform.island ? 3.14 : 2.26;
                const landing = u - inward * span;
                const z0 = platform.island ? v : v + Math.sign(v) * 0.63;
                add(rect(...f.at((u + landing) / 2, v), span, stairWidth, a), 1.31, 'wall');
                stairs.push({u, v, landing, stairWidth, z0, inward});
            }
        }

        const ends = [-1, 1].map(side => {
            const track = side < 0 ? tracks[0] : tracks.at(-1);

            const hasSteps = name === 'chkalovskaya' && side < 0;

            const edge =
                (hasSteps ? -2.49 : 0) +
                track.center +
                side * (2.76 * track.scale + Math.abs(track.skew) * (width / 2 + 0.38));

            const lead = stairs.find(entry => station !== 4 && Math.sign(entry.v) === side);
            const run = lead ? 1.53 : approachLength;
            const length = hasSteps ? 4.12 : run;
            const post = (lead ? -lead.inward : side) * (width / 2 + 0.22);
            const at = edge + side * 0.52;
            add(rect(...f.at(post, at), 0.23, 0.23, a), hasLights ? 3.12 : 1.817, 'rail');

            for (const sign of [-1, 1]) {
                if (name === 'factory') {
                    add(rect(...f.at((sign * width) / 2, at), 0.16, 0.16, a), 0.84, 'rail');
                    continue;
                }

                if (hasSteps && sign === -1) {
                    continue;
                }

                const mid = edge + (side * length) / 2;
                add(rect(...f.at((sign * width) / 2, mid), 0.089, length, a), 1.08, 'rail');
            }

            return {side, edge, length, post, at, hasSteps};
        });

        const walk = {f, name, width, tracks, ends, passages, stairs, hasLights, hasTimber};
        prepareRailGuards(cityData, walk);
        return walk;
    });
};
