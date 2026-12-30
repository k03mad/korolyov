import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

export const solarHomeBuildings = [
    [5090, [3, 14, 42.761]],
    [5386, [3, 17, 51.984]],
    [5417, [3, 17, 51.984]],
];

export const solarHomeOutlines = {
    5090: [
        [52.18, 29.36],
        [-57.46, 29.36],
        [-103.88, -15.75],
        [-95.31, -25.55],
        [-50.91, 18.45],
        [49.77, 17.34],
        [94.65, -29.36],
        [103.88, -20.53],
    ],
    5386: [
        [23.014, 36.46],
        [-36.86, 36.46],
        [-36.87, 22.06],
        [22.59, 22.02],
        [22.48, -36.46],
        [36.75, -36.42],
        [36.87, 23.368],
        [31.189, 23.368],
        [31.189, 30.553],
        [23.014, 30.553],
    ],
    5417: [
        [25.11, -24.67],
        [25.02, 8.91],
        [19.79, 8.88],
        [19.84, 18.18],
        [12.46, 18.19],
        [12.47, 24.67],
        [-24.92, 24.58],
        [-25.11, 11.07],
        [13.44, 11.07],
        [13.57, -24.61],
    ],
};

export const getSolarHomeHuts = id =>
    id === 5386
        ? [
              [44.501, -25.846, -1.571],
              [15.758, 41.971, 0],
          ]
        : [[6.119, 29.737, 0]];

export const getSolarHomeCornerOutline = b =>
    solarHomeOutlines[5386].flatMap(([x, z]) => [
        (b.x + x * b.c - z * b.s) * 10,
        (b.z + x * b.s + z * b.c) * 10,
    ]);

export const visitSolarHomeSides = (id, visit) => {
    const loop = solarHomeOutlines[id];

    for (const [i, [u, v]] of loop.entries()) {
        const [x, z] = loop[(i + 1) % loop.length];
        visit(i, (u + x) * 0.5, (v + z) * 0.5, Math.atan2(v - z, u - x), Math.hypot(u - x, v - z));
    }
};

export const getSolarHomeLobbies = (i, w) =>
    Array.from({length: i ? 2 : 4}, (_, j) => {
        const width = w / (i ? 2 : 4);
        let endIndex;

        if (i === 1) {
            endIndex = 8 - j;
        } else {
            endIndex = i === 7 ? 2 - j : 6 - j;
        }

        return [width * (j + (i ? -0.5 : -1.5)), width, endIndex];
    });

// shop centres follow their own wall, including the returns into the courtyards
export const solarHomeShopUnits = {
    5386: {0: [[4.243, 9.744, 0]], 5: [[-25.526, 7.248, 1]], 2: [[-8.093, 5.745, 5]]},
    5417: {
        0: [
            [11.966, 7.962, 2],
            [1.726, 4.657, 3],
        ],
        5: [[3.637, 7.016, 4]],
    },
};

const place = (x, z, a, u, v) => [
    x + Math.cos(a) * u - Math.sin(a) * v,
    z + Math.sin(a) * u + Math.cos(a) * v,
];

export const prepareSolarHomeGrounds = (
    cityData,
    {estate, glow, pad, block, apron, tiles, path},
) => {
    const b = cityData.architecture[5090],
        court = estate(5090);

    const {f: frame} = court,
        walk = createPromenadeLayout(cityData, 52_811);

    addBuildingVolumes(b, frame, [[-54.272, 17.892, 51.506, 29.348, b.height]]);

    const strip = (stripFrame, at, w, d, tone = 2) =>
        tiles(stripFrame, [at(-w, -0.062), at(w, -0.062), at(w, d), at(-w, d)], tone);

    visitSolarHomeSides(5090, (i, x, z, a, w) => {
        if (![0, 1, 7].includes(i)) {
            return;
        }

        const at = (u, v) => place(x, z, a, u, v);

        if (i) {
            const [innerX, innerZ] = frame.at(...at(0, -6.018));

            b.volumes.push({
                x: innerX,
                z: innerZ,
                width: w,
                depth: 12.036,
                a: frame.a + a,
                height: b.height,
            });
        }

        strip(frame, at, w * 0.5, 5.148);

        for (const [u, len, n] of getSolarHomeLobbies(i, w)) {
            block(frame, ...at(u, 1.437), 5.699, 2.911, 4.236, 'wall', a);
            block(frame, ...at(u - 1.833, 3.567), 2.161, 1.671, 0.514, 'wall', a);
            glow(frame, ...at(u - 1.8, 3.094), 2.851);
            court.bench(...at(u + 1.246, 3.313), a);
            path(frame, ...at(u - 1.836, 4.738), ...at(u - 1.836, 9.741), 2.884, 1);

            for (const s of [-1, 1]) {
                const v = u + s * 0.335 * len;
                court.tree(...at(v, 3.445), 9.143 + (n % 3), s > 0 ? 0 : 6, true);

                for (let q = -3; q <= 3; q++) {
                    court.plantedBed(
                        ...at(v + q * 0.892, 4.314 + (q % 2) * 0.311),
                        0.891 + (n % 3) * 0.233,
                        2,
                    );
                }
            }
        }

        walk(frame, ...at(-w * 0.5 + 3, 5.718), ...at(w * 0.5 - 2.311, 5.718), i ? 3 : 6);
    });

    apron(frame, -51.24, 39.156, 45.983, 48.729);

    for (const [x, z, s] of [
        [-43.77, 42.468, '1101'],
        [-26.162, 40.873, '111010'],
        [0.659, 38.987, '1101'],
        [26.04, 39.207, '10111'],
        [42.925, 39.91, '1001'],
    ]) {
        pad(
            frame,
            x,
            z,
            0,
            Array.from(s, c => c === '1'),
            2.734,
        );
    }

    for (const id of [5386, 5417]) {
        const area = estate(id),
            ff = area.f,
            h = 51.984;

        if (id === 5386) {
            addBuildingVolumes(cityData.architecture[id], ff, [
                [-36.86, 22.054, 23.064, 36.457, h],
                [22.514, -36.44, 36.86, 23.356, h],
                [23.012, 23.048, 31.18, 30.556, h],
            ]);
        } else {
            addBuildingVolumes(cityData.architecture[id], ff, [
                [-25.026, 11.067, 12.473, 24.637, h],
                [13.491, -24.648, 25.065, 8.906, h],
                [12.443, 8.776, 19.812, 18.181, h],
            ]);
        }

        visitSolarHomeSides(id, (i, x, z, a, w) => {
            if (w < 25) {
                return;
            }

            const outer = i === 0 || i === 5;
            const at = (u, v) => place(x, z, a, u, v);
            strip(ff, at, w * 0.499, outer ? 4.75 : 3.688);
            const doors = solarHomeShopUnits[id][i] || [];

            for (const [u] of doors) {
                block(ff, ...at(u, 0.951), 2.907, 1.989, 0.503, 'wall', a);
                glow(ff, ...at(u, 1.713), 2.947);
                path(ff, ...at(u, 2.285), ...at(u, 8.751), 3.372, 1);
            }

            if (!outer) {
                const door = w * 0.234;
                area.bench(...at(door + 3.719, 0.771), a);
                glow(ff, ...at(door, 1.68), 2.892);
                path(ff, ...at(door, 1.216), ...at(door, 8.719), 2.913);
            }

            for (let j = 0; j < w / 6 - 1; j++) {
                const u = (j + 0.588) * 6 - w * 0.5;

                if (
                    doors.some(([d, width]) => Math.abs(u - d) < width * 0.5 + 1) ||
                    (!outer && Math.abs(u - w * 0.234) < 2)
                ) {
                    continue;
                }

                area.tree(...at(u, 3.384), 5.712 + ((j * 3 + i * 2) % 7), j % 4 ? 0 : 4, true);

                for (let c = 0; c < 5; c++) {
                    area.plantedBed(
                        ...at(u + (c - 2) * 0.89, 3.991),
                        0.7 + 0.962 * Math.abs(Math.sin(c + i * 7)),
                        c === 2 ? 1 : 2,
                    );
                }
            }

            walk(ff, ...at(-w * 0.45, 5.354), ...at(w * 0.45, 5.354), outer ? 3 : 2);
        });

        for (const [x, z, a] of getSolarHomeHuts(id)) {
            block(ff, x, z, 4.227, 3.442, 4.289, 'wall', a);
            glow(ff, ...place(x, z, a, -0.571, 1.761), 2.528);
        }
    }
};
