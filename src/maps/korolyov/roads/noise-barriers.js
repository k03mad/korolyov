import {rect} from '../../../core/planar.js';

import {addTarasovkaScreens} from './tarasovka.js';

// short bays on the service road leave three private drives open
const northern = [
    [-34_543, -19_065, -34_171, -19_081],
    [-34_115, -19_084, -34_033, -19_091],
    [-33_955, -19_096, -33_864, -19_101],
];

export const prepareNoiseBarriers = function* (cityData) {
    const {corridors, replacedFences, land, occupied, touchRoad, registry, add, foot} = cityData;

    const screen = (id, xy) => {
        let previous;

        for (let i = 2; i < xy.length; i += 2) {
            const x0 = xy[i - 2] * 0.1,
                z0 = xy[i - 1] * 0.1;

            const dx = xy[i] * 0.1 - x0,
                dz = xy[i + 1] * 0.1 - z0;

            const length = Math.hypot(dx, dz);

            if (length < 0.47) {
                continue;
            }

            const n = Math.max(1, Math.round(length / 3.553));
            const l = length / n;

            const a = Math.atan2(-dx, dz),
                c = Math.cos(a),
                s = Math.sin(a);

            for (let j = 0; j < n; j++) {
                const u = (j + 0.5) / n,
                    x = x0 + dx * u,
                    z = z0 + dz * u;

                const panel = rect(x, z, 0.264, l + 0.014, a);

                if (touchRoad(panel) || occupied(panel, 0.193, true) || foot(x, z, -0.107)) {
                    previous = null;
                    continue;
                }

                const high = id === 254;
                let h;

                if (id < 0) {
                    h = 4.817;
                } else if (high) {
                    h = x < -3696.42 ? 7.326 : 8.422;
                } else {
                    h = 6.406;
                }

                const lo = land(x + s * l * 0.5, z - c * l * 0.5);
                const hi = land(x - s * l * 0.5, z + c * l * 0.5);
                const y = (hi + lo) * 0.5;
                const pitch = Math.atan2(lo - hi, l);
                panel.fence = true;
                panel.soundScreen = id;
                add(panel, h, 'wall');
                const span = {x, z, a, c, s, y, h, lo, hi, l, pitch, high, last: true};

                if (previous && previous.h <= h) {
                    previous.last = false;
                }

                registry.add('soundScreen', span);
                previous = span;

                // a separate crash beam follows the base between the two motorway ramps
                if (!high || x > -3476.7) {
                    continue;
                }

                const u0 = x - c * 1.798,
                    v0 = z - s * 1.798;

                const rail = rect(u0, v0, 0.242, l, a);

                if (touchRoad(rail) || occupied(rail, 0.072, true) || foot(u0, v0)) {
                    continue;
                }

                rail.fence = true;
                add(rail, 0.749, 'rail');

                registry.add('barrier', {
                    x: u0,
                    z: v0,
                    a,
                    y: land(u0, v0),
                    pitch,
                    len: l,
                    c,
                    s,
                    side: -1,
                });
            }
        }
    };

    addTarasovkaScreens(screen, cityData);

    for (const [id, [kind, xy, style]] of corridors.entries()) {
        if (kind !== 4 || style !== 'noise_barrier' || replacedFences.has(id)) {
            continue;
        }

        replacedFences.add(id);
        screen(id, xy);

        if (xy.length > 12) {
            yield;
        }
    }

    for (const [i, xy] of northern.entries()) {
        screen(-i - 1, xy);
    }
};

// the cul-de-sac faces irregular rows of birches and poplars in front of the houses
export const plantNorthernGroves = tree => {
    for (let i = 0; i < 69; i++) {
        const x = -3724.633 + i * 5.204;
        const z = -1900.018 - (x + 3724) * 0.048;
        const h = 14.416 + 2.777 * Math.sin(i * 12.971);
        tree(x, z - Math.cos(i * 1.418) * 1.129, h, i % 3 === 0 ? 2 : 0, true, true);

        if (i % 2 !== 0) {
            tree(x + 2.829, z - 5.253, h + 2.294, i % 7 ? 6 : 3, true, true);
        }
    }

    for (let i = 0; i < 21; i++) {
        const x = -3475.422 + 4.291 * i,
            z = -1915.874 - 1.919 * Math.sin(i * 2.345);

        tree(x, z, 16.371 + 3.915 * Math.cos(i * 0.974), i % 3 === 0 ? 0 : 2, true, true);

        if (i % 4 !== 0) {
            tree(x + 2.196, z - 6.327, 18.792 + Math.cos(i) * 2.354, i % 3 ? 0 : 6, true, true);
        }
    }

    for (let j = 0; j < 2; j++) {
        for (let i = 0; i < 46; i++) {
            const x = -3893.84 + 10.98 * i,
                z = -1830.614 - (x + 3893.84) * 0.035 + 4.316 * j;

            tree(
                x,
                z + 0.549 * Math.sin(i),
                13.677 + 3.211 * Math.cos(i * 1.341 + j * 2.65),
                i % 3 ? 0 : 2,
                true,
            );
        }
    }
};
