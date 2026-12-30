import * as T from 'three';

import {random, clamp} from '../../../core/planar.js';
import {getBuildingMaterials} from '../../../engine/geometry/assembly.js';
import {standard, createCanvasTexture} from '../../../engine/geometry/primitives.js';
import {createSectors, createSectorDisplay} from '../../../engine/geometry/sectors.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {createPylonUpdater, buildTransmissionLines} from '../buildings/utilities/power-grid.js';

const ballast = () => {
    const map = createCanvasTexture(512, 512, ctx => {
        const seed = random(461_052);
        ctx.fillStyle = '#443b38';
        ctx.fillRect(0, 0, 512, 512);
        const tones = ['#826f66', '#665759', '#887a74', '#635350', '#96857a', '#5a4841'];

        for (let i = 0; i < 38_633; i++) {
            const x = 512 * seed(),
                y = 512 * seed();

            ctx.fillStyle = tones[Math.floor(tones.length * seed())];
            ctx.fillRect(x, y, 1 + seed() * 5.4, 1 + seed() * 4.7);
        }

        for (let j = 0; j < 8; j++) {
            const y = 13 + j * 64;
            ctx.fillStyle = '#261e1d88';
            ctx.fillRect(88, y + 3, 339, 33);
            ctx.fillStyle = '#89827b';
            ctx.fillRect(91, y, 330, 31);
            ctx.fillStyle = '#6c6862';
            ctx.fillRect(117, y + 2, 278, 27);
            ctx.fillStyle = '#68655e';
            ctx.fillRect(206, y + 2, 100, 27);

            for (const x of [159, 353]) {
                ctx.fillStyle = '#35312e';
                ctx.fillRect(x - 19, y + 3, 38, 24);
                ctx.fillStyle = '#826256';
                ctx.fillRect(x - 18, y + 4, 36, 21);
                ctx.fillStyle = '#2c282a';

                for (const s of [-1, 1]) {
                    ctx.fillRect(x + 12 * s - 3, y + 10, 7, 9);
                }
            }
        }

        for (let i = 0; i < 10_784; i++) {
            ctx.fillStyle = i % 2 ? '#fff9ee22' : '#47363333';
            ctx.fillRect(512 * seed(), 512 * seed(), 1 + seed() * 4.6, 1 + seed() * 3.5);
        }

        for (const x of [159, 353]) {
            const gradient = ctx.createLinearGradient(x - 39, 0, x + 28, 0);
            gradient.addColorStop(0, '#1d151000');
            gradient.addColorStop(0.4, '#29170c88');
            gradient.addColorStop(0.56, '#332114ab');
            gradient.addColorStop(1, '#291a0d00');
            ctx.fillStyle = gradient;
            ctx.fillRect(x - 39, 0, 67, 512);
        }
    });

    map.wrapT = T.RepeatWrapping;
    map.wrapS = T.RepeatWrapping;
    map.anisotropy = 8;
    return map;
};

const localY = p => p.top - 0.019 - (1 - p.cross) * 0.217;

const ribbons = cityData => {
    const bed = createSectors(396),
        iron = createSectors(323, {color: 3});

    const bright = [0.47, 0.489, 0.503],
        rust = [0.157, 0.092, 0.057],
        steel = [0.039, 0.044, 0.052];

    for (const path of cityData.trains.lines) {
        const {powered, id, deck, hangers} = path;
        const rows = [];
        let cursor = 0;

        for (const p of path.rows) {
            const q = rows.at(-1);

            if (deck && q && Math.hypot(p.x - deck.x, p.z - deck.z) < 31) {
                // closely spaced samples on the deck let the wheels sit in the flangeways
                const steps = Math.ceil((p.d - q.d) * 1.472);

                for (let i = 1; i < steps; i++) {
                    const v = path.at(q.d + ((p.d - q.d) * i) / steps);
                    v.y = cityData.land(v.x, v.z);
                    rows.push(v);
                }
            }

            if (hangers.length > 0 && q) {
                // a vertex on the girder keeps a short span from missing its suspension point
                while (cursor < hangers.length && hangers[cursor] <= q.d + 0.032) {
                    cursor++;
                }

                while (cursor < hangers.length && hangers[cursor] < p.d - 0.032) {
                    const d = hangers[cursor++];
                    const v = path.at(d);
                    v.y = q.y + ((p.y - q.y) * (d - q.d)) / (p.d - q.d);
                    const place = rows.findLastIndex(r => r.d <= d);

                    if (d - rows[place].d > 0.031 && (rows[place + 1]?.d ?? p.d) - d > 0.031) {
                        rows.splice(place + 1, 0, v);
                    }
                }
            }

            rows.push(p);
        }

        // tie the messenger wire to poles and transverse girders on both sides of each station
        let support = 0;

        const bedHeight = p => {
            // recessed rails in the rubber deck at the road crossings
            let margin;

            if (deck) {
                margin = Math.abs((p.x - deck.x) * deck.c + (p.z - deck.z) * deck.s) - deck.edge;
            } else {
                margin = id === 22 ? Math.abs(p.z + 2.12) - 11.64 : 400;
            }

            const k = clamp(margin / (deck ? 1.747 : 4.3), 0, 1);
            p.cross = 1 - k;
            p.top = p.y + 0.058 + 0.117 * k;
            p.base = p.y + 0.032 + 0.014 * k;
            p.lift = p.y - cityData.land(p.x, p.z);

            if (!powered) {
                return;
            }

            while (support < hangers.length && hangers[support] < p.d) {
                support++;
            }

            const from = support ? hangers[support - 1] : Math.min(0, (hangers[0] ?? 49) - 49);
            const to = hangers[support] ?? Math.max(path.length, from + 49);
            const phase = (p.d - from) / (to - from);
            p.sag = Math.min(0.616, (to - from) ** 2 * 0.000218) * 4 * phase * (1 - phase);
        };

        for (const p of rows) {
            bedHeight(p);
        }

        for (let i = 1; i < rows.length; i++) {
            const a = rows[i - 1],
                b = rows[i];

            const x = (a.x + b.x) * 0.5,
                z = (a.z + b.z) * 0.5;

            bed.add(x, z, ({vertex, quad}) => {
                const point = (p, v, y) =>
                    vertex(
                        p.x + p.c * v,
                        p.base + y,
                        p.z + p.s * v,
                        0,
                        1,
                        0,
                        0.5 + v * 0.25,
                        p.d / 5.02,
                    );

                let m = point(a, -2.324, -0.192),
                    n = point(b, -2.324, -0.192);

                for (const k of [-1.537, 1.537, 2.324]) {
                    const h = k > 2 ? -0.192 : 0;

                    const c = point(a, k, h),
                        d = point(b, k, h);

                    quad(m, c, n, d);
                    m = c;
                    n = d;
                }
            });

            iron.add(x, z, ({vertex, quad}) => {
                const ribbon = (lo, hi, ay, az, by, bz, col, side = 0) => {
                    const pt = (p, u, y) =>
                        vertex(
                            p.x + p.c * u,
                            y,
                            p.z + p.s * u,
                            p.c * side,
                            side ? 0 : 1,
                            p.s * side,
                            0,
                            0,
                            ...col,
                        );

                    quad(pt(a, lo, ay), pt(a, hi, az), pt(b, lo, by), pt(b, hi, bz));
                };

                for (const s of [-1, 1]) {
                    const k = s * 0.76;
                    ribbon(k - 0.045, k + 0.045, a.top, a.top, b.top, b.top, bright);
                    ribbon(k + 0.023, k + 0.026, a.base, a.top, b.base, b.top, rust, 1);

                    if (a.lift > 0.12 || b.lift > 0.12) {
                        ribbon(
                            2.11 * s,
                            2.11 * s,
                            a.y - 1.026,
                            a.y,
                            b.y - 1.026,
                            b.y,
                            [0.169, 0.167, 0.172],
                            s,
                        );

                        ribbon(
                            1.59 * s,
                            2.371 * s,
                            a.y - 0.026,
                            a.y - 0.026,
                            b.y - 0.026,
                            b.y - 0.026,
                            [0.261, 0.254, 0.239],
                        );
                    }
                }

                if (a.cross + b.cross > 0.039) {
                    const cover = [0.069, 0.072, 0.076];

                    for (const [l, h] of [
                        [-2.37, -0.852],
                        [-0.664, 0.664],
                        [0.852, 2.37],
                    ]) {
                        ribbon(l, h, localY(a), localY(a), localY(b), localY(b), cover);
                    }
                }

                if (powered) {
                    const ya = a.y + 6.319,
                        yb = b.y + 6.319;

                    const za = a.y + 7.186 - a.sag,
                        zb = b.y + 7.186 - b.sag;

                    ribbon(0, 0, ya, ya + 0.047, yb, yb + 0.047, steel, 1);
                    ribbon(-0.021, 0.021, ya, ya, yb, yb, steel);
                    ribbon(0, 0, za, za + 0.038, zb, zb + 0.038, steel, 1);

                    if (i % 2 === 0) {
                        const tip = (u, y) =>
                            vertex(a.x + u * a.s, y, a.z - u * a.c, a.c, 0, a.s, 0, 0, ...steel);

                        quad(tip(-0.013, ya), tip(0.013, ya), tip(-0.013, za), tip(0.013, za));
                    }
                }
            });
        }
    }

    const grid = createSectors(589, {color: 3});
    buildTransmissionLines(grid, cityData);
    return {bed: bed.finish(), iron: iron.finish(), grid: grid.finish()};
};

let strips;

export const createRailwayTrackRenderer = (world, cityData) => {
    strips ??= ribbons(cityData);
    const {bed, iron, grid} = strips;
    const map = ballast();

    const rock = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.046, 0.846, {map, bumpMap: map, bumpScale: 0.041}),
        'track-bed',
    );

    const rail = getBuildingMaterials(world).metal;
    const ballastLayer = createSectorDisplay(world, world.floor, bed, rock, 958);
    const lines = createSectorDisplay(world, world.decor, iron, rail, 484);
    const pylonsHere = createPylonUpdater(world, cityData);
    const wires = createSectorDisplay(world, world.decor, grid, rail, 646);

    return (x, z) => {
        ballastLayer(x, z);
        lines(x, z);
        pylonsHere(x, z);
        wires(x, z);
    };
};
