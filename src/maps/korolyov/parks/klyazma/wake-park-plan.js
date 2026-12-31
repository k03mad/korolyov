import {rect} from '../../../../core/planar.js';
import {setSquarePaths} from '../paths.js';

// the cable runs diagonally across the bay between two narrow clearings
export const wakeClub = [301.88, -2219.67, 0.334];

export const beachAwnings = [
    [321.3, -2228.1, 0.283],
    [338, -2224.1, 0.283],
];

export const cableEnds = [
    [326.3, -2208.4],
    [198.63, -2096.2],
];

export const cableLength = Math.hypot(
    cableEnds[1][0] - cableEnds[0][0],
    cableEnds[1][1] - cableEnds[0][1],
);

export const cableAngle = Math.atan2(
    cableEnds[0][0] - cableEnds[1][0],
    cableEnds[1][1] - cableEnds[0][1],
);

export const addWakeParkPaths = sides => {
    // the entrance is east of the guardrail on Kirova
    sides[2409][1].splice(
        0,
        8,
        3166,
        -23_045,
        3185,
        -22_910,
        3198,
        -22_802,
        3249,
        -22_649,
        3283,
        -22_552,
        3157,
        -22_579,
        3017,
        -22_594,
    );

    sides[2409][1].splice(-4);
    sides[2428][1].splice(0, 2, 3283, -22_552, 3321, -22_440, 3505, -22_402);

    setSquarePaths(sides, {x: 0, z: 0}, [
        [
            null,
            2.079,
            [
                [291.5, -2253.8],
                [292.6, -2241.2],
                [301.7, -2231.2],
                [305.8, -2229.6],
                [303.6, -2224.9],
            ],
            0,
        ],
        [
            null,
            1.763,
            [
                [301.7, -2231.2],
                [311.7, -2239.1],
                [317, -2239.4],
                [332.4, -2235.8],
                [342.1, -2233.6],
            ],
            0,
        ],
    ]);
};

export const prepareWakePark = (cityData, {frame, glow, block}) => {
    const f = frame(...wakeClub);

    for (const s of [-1, 1]) {
        block(f, 2.375 * s, 0, 3.376, 5.463, 3.3);
    }

    block(f, -9.6, -8.031, 6.422, 4.118, 2.87);
    block(f, 9.91, -5.83, 6.82, 1.643, 2.98);
    block(f, 0, 4.868, 7.931, 3.888, 0.32, 'wood');
    glow(f, 0, 1.1, 2.98);

    for (const [x, z, a] of beachAwnings) {
        const shade = frame(x, z, a);
        block(shade, 0, -2.576, 11.616, 0.183, 2.52, 'wood');

        for (const s of [-1, 1]) {
            block(shade, s * 5.611, 2.64, 0.179, 0.179, 2.54, 'wood');
        }

        glow(shade, 0, -1.7, 2.66);
    }

    const tower = frame(...cableEnds[0], cableAngle);

    for (const z of [0, cableLength]) {
        cityData.add(rect(...tower.at(0, z), 1.696, 1.08, tower.a), 9.46, 'rail');
    }
};

export const isWakeParkClearing = (x, z) => {
    if (z > -2111 && z < -2081 && Math.abs(x - 196) < 8) {
        return true;
    }

    return x > 283 && x < 350 && z < -2199 && z > -2242 + (x - 291) * 0.053;
};
