import * as T from 'three';

import {createSpatialBuckets} from '../../../city/roads/network.js';
import {rect, random} from '../../../core/planar.js';
import {paintLandCover} from '../terrain/rasterization.js';

import {isInsideFootprint, isNearOutline} from './footprint-geometry.js';

// keep the ground plan aligned with arcadeShell even when the facade is oblique
export const getCourtyardEdgeFrame = (frame, building, i) => {
    const loop = building.loops[0],
        n = loop.length;

    const x = loop[i * 2];
    const z = loop[i * 2 + 1];
    const u = loop[(i * 2 + 2) % n];
    const v = loop[(i * 2 + 3) % n];
    return frame(0.05 * (x + u), 0.05 * (z + v), Math.atan2(z - v, x - u));
};

export const addFenceColliders = (f, block, points, height) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        block(
            f,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z) + 0.048,
            0.163,
            height,
            'rail',
            Math.atan2(v - z, u - x),
        );
    }
};

// keep the exact width of paths under the feet of walkers and clear of trees
export const addCourtyardWalkway = (cityData, x, z, u, v, r, tone) => {
    const l = Math.hypot(u - x, v - z);

    if (l < 0.614) {
        return;
    }

    const s = (u - x) / l;
    const c = (v - z) / l;
    const path = {x, z, s, c, l, r, type: tone === 2 || tone === 'dirt' ? 0 : 1, tone};
    const m = Math.max(3, r + 1.6);

    cityData.paths.add(
        path,
        (x + u) * 0.5,
        (z + v) * 0.5,
        Math.abs(u - x) * 0.5 + m,
        Math.abs(v - z) * 0.5 + m,
    );

    cityData.access.push(path);
};

// plaza and station approaches use the same obstacle checks as the main pavements
export const createPromenadeLayout = ({registry}, seed) => {
    const rnd = random(seed);

    return function (f, x, z, u, v, count, base = -0.056, deck = false) {
        const [px, pz] = f.at(x, z),
            [tx, tz] = f.at(u, v);

        const length = Math.hypot(tx - px, tz - pz);
        const c = (pz - tz) / length;
        const s = (tx - px) / length;
        const a = Math.atan2(s, c);

        const road = {
            at: (d, offset) => ({x: px + s * d + c * offset, z: pz - c * d + s * offset, a, s, c}),
        };

        const walkers = [];

        for (let i = 0; i < count; i++) {
            walkers.push({
                seed: Math.floor(rnd() * 18_083),
                offset: rnd() * length * 2,
                speed: 0.724 + 0.611 * rnd(),
                pair: rnd() > 0.694 ? 1 : 0,
                s: rnd() * 1.832 - 0.976,
            });
        }

        registry.add('walk', {
            x: (px + tx) * 0.5,
            z: (pz + tz) * 0.5,
            length,
            walkers,
            road,
            d: 0,
            inset: 0,
            side: 1,
            base,
            deck,
        });
    };
};

// cut the kerb where a driveway leaves the street. Keep its asphalt continuous up to the bays
export const createCourtyardLayout = (cityData, pave) => {
    cityData.access = [];

    const path = (f, x, z, u, v, width, tone = 0) =>
        addCourtyardWalkway(cityData, ...f.at(x, z), ...f.at(u, v), width * 0.5, tone);

    const patches = [];
    cityData.yardPaving = patches;
    const manual = [];
    cityData.yardLots = manual;
    const painted = new Set();
    cityData.yardPaths = painted;
    const areas = createSpatialBuckets(24);

    const paved = (x, z, extra = 0) => {
        for (const b of areas.at(x, z)) {
            if (b.loop) {
                if (
                    isInsideFootprint(x, z, b.loop) ||
                    (extra > 0 && isNearOutline(x, z, b.loop, extra))
                ) {
                    return true;
                }

                continue;
            }

            if (b.right) {
                let lo = Infinity;
                let hi = -Infinity;

                for (const e of b.right) {
                    const k = (z - e.z) * e.c - (x - e.x) * e.s;
                    lo = Math.min(lo, k);
                    hi = Math.max(hi, k);
                }

                if (lo >= -extra || hi <= extra) {
                    return true;
                }

                continue;
            }

            const dx = x - b.x,
                dz = z - b.z;

            if (
                Math.abs(dx * b.c + dz * b.s) < b.w * 0.5 + extra &&
                Math.abs(dz * b.c - dx * b.s) < b.l * 0.5 + extra
            ) {
                return true;
            }
        }

        return false;
    };

    cityData.courtSurface = paved;

    const apron = (frame, x, z, u, v, level = -0.024, previousCover = null) => {
        const box = rect(...frame.at((x + u) * 0.5, (z + v) * 0.5), u - x, v - z, frame.a);
        patches.push({f: frame, x, z, u, v, level, box});
        areas.box(box, 3);
        pave(frame, x, z, u, v, 6, previousCover);
    };

    const entry = (id, side, start, end) => {
        const road = cityData.plan.roads[id];
        road.driveways ??= [];
        road.driveways.push({side, start, end});
    };

    const lot = (f, x, z, lotPath, placeCars) => {
        const [u, v] = f.at(x, z);
        manual.push({x: u, z: v, placeCars});

        if (lotPath !== null && lotPath !== undefined) {
            painted.add(lotPath);
        }
    };

    // a trapezoid can follow a skewed frontage without squaring off the lawn or the drive
    const squares = [];
    cityData.courtTiles = squares;

    const tiles = (f, corners, pattern = false, level = -0.023, previousCover = null) => {
        const points = corners.map(v => f.at(...v));
        const [xs, zs] = [0, 1].map(i => points.map(v => v[i]));
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minZ = Math.min(...zs);
        const maxZ = Math.max(...zs);

        const loop = points.flat().map(v => v * 10);

        const right =
            points.length === 4
                ? points.map(([x, z], i) => {
                      const [u, v] = points[(i + 1) % points.length];
                      const d = Math.hypot(u - x, v - z) || 1;
                      return {x, z, c: (u - x) / d, s: (v - z) / d};
                  })
                : null;

        const surface = {points, pattern, level, right, loop: right ? null : loop};
        squares.push(surface);

        areas.add(
            surface,
            (minX + maxX) * 0.5,
            (minZ + maxZ) * 0.5,
            (maxX - minX) * 0.5 + 3,
            (maxZ - minZ) * 0.5 + 3,
        );

        paintLandCover(cityData.field, loop, pattern === 'asphalt' ? 6 : 7, previousCover);
    };

    // a cast kerb through a sweeping junction or around an access to a shop
    cityData.walkEdges = [];

    const kerb = (f, points, width) => {
        const chain = points.map(t => f.at(...t));
        const rows = [];

        for (let i = 0; i < chain.length; i++) {
            const [x, z] = chain[i];

            const [u, v] = chain[Math.max(0, i - 1)],
                [a, b] = chain[Math.min(i + 1, chain.length - 1)];

            const d = Math.hypot(a - u, b - v) || 1;
            rows.push({x, z, c: (v - b) / d, s: (a - u) / d, d: i});
        }

        for (let i = 1; i < rows.length; i++) {
            const a = rows[i - 1],
                b = rows[i],
                r = width * 0.5;

            addCourtyardWalkway(
                cityData,
                a.x + a.c * r,
                a.z + a.s * r,
                b.x + b.c * r,
                b.z + b.s * r,
                Math.abs(r),
                3,
            );
        }

        cityData.walkEdges.push({rows, width});
    };

    const tileArea = (f, x, z, u, v, pattern = 2) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            pattern,
        );

    return {apron, entry, lot, path, tiles, tileArea, kerb};
};

// small patches follow the measured slope from the road to the entrance
export const buildDrivewaySurfaces = (cityData, road) => {
    for (const {f, x, z, u, v, level} of cityData.yardPaving) {
        const count = Math.ceil((u - x) / 4.3),
            depth = Math.ceil((v - z) / 4.3);

        const sx = (u - x) / count,
            sz = (v - z) / depth;

        const across = u - x > v - z,
            half = Math.min(u - x, v - z) * 0.5;

        road.add(f.x, f.z, ({vertex, quad}) => {
            const put = (i, j) => {
                const [a, b] = f.at(x + i * sx, z + j * sz);
                // align the paving texture with the longer edge
                const stripe = (across ? j * sz : i * sx) - half;
                const distance = across ? i * sx : j * sz;

                return vertex(
                    a,
                    cityData.land(a, b) + level,
                    b,
                    0,
                    1,
                    0,
                    a * 0.123,
                    b * 0.123,
                    stripe,
                    distance,
                    half + 0.372,
                    1.61,
                    1.61,
                    3.47,
                    -55,
                    0,
                );
            };

            const line = Array.from({length: count + 1}, (_, i) => put(i, 0));

            for (let j = 1; j <= depth; j++) {
                let previous = put(0, j);

                for (let i = 1; i <= count; i++) {
                    const point = put(i, j);
                    quad(previous, point, line[i - 1], line[i]);
                    line[i - 1] = previous;
                    previous = point;
                }

                line[count] = previous;
            }
        });
    }
};

const mix = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

const courtyardPavingLength = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

const GRID_STEP = 4.126;

const buildCourtyardGrid = ([a, b, c, d], put, quad) => {
    const nx = Math.ceil(
        Math.max(courtyardPavingLength(a, b), courtyardPavingLength(c, d)) / GRID_STEP,
    );

    const nz = Math.ceil(
        Math.max(courtyardPavingLength(a, d), courtyardPavingLength(b, c)) / GRID_STEP,
    );

    // use the longer axis for tyre tracks, including the angled patches at each turn
    const sx = (courtyardPavingLength(a, b) + courtyardPavingLength(c, d)) * 0.5,
        sz = (courtyardPavingLength(a, d) + courtyardPavingLength(b, c)) * 0.5;

    const span = Math.min(sx, sz);
    const run = Math.max(sx, sz);

    let prev;

    for (let j = 0; j <= nz; j++) {
        const left = mix(a, d, j / nz),
            right = mix(b, c, j / nz);

        const row = [];

        for (let i = 0; i <= nx; i++) {
            const [x, z] = mix(left, right, i / nx);
            const across = (sx > sz ? j / nz : i / nx) - 0.5;
            const station = sx > sz ? i / nx : j / nz;
            row.push(put(x, z, across * span, station * run, span));

            if (j && i) {
                quad(row[i - 1], row[i], prev[i - 1], prev[i]);
            }
        }

        prev = row;
    }
};

// keep the same subdivision count and tyre track axes across the internal diagonals
const buildCourtyardPolygon = (points, put, index) => {
    const contour = points.map(([x, z]) => new T.Vector2(x, z));
    const triangles = T.ShapeUtils.triangulateShape(contour, []);
    const size = new T.Box2().setFromPoints(contour).getSize(new T.Vector2());
    const n = Math.ceil(size.length() / GRID_STEP);
    const axis = new T.Vector2();

    for (const [i, p] of contour.entries()) {
        const next = contour[(i + 1) % contour.length];

        if (p.distanceToSquared(next) > axis.lengthSq()) {
            axis.subVectors(next, p);
        }
    }

    axis.normalize();
    const projected = contour.map(p => axis.cross(p));

    const lo = Math.min(...projected);
    const hi = Math.max(...projected);

    const center = (hi + lo) * 0.5;

    for (const [a, b, c] of triangles) {
        let prev;

        for (let j = 0; j <= n; j++) {
            const row = [];

            for (let i = 0; i <= j; i++) {
                const x = (points[a][0] * (n - j) + points[b][0] * (j - i) + points[c][0] * i) / n;
                const z = (points[a][1] * (n - j) + points[b][1] * (j - i) + points[c][1] * i) / n;

                row.push(
                    put(x, z, axis.x * z - axis.y * x - center, axis.x * x + axis.y * z, hi - lo),
                );

                if (i) {
                    index.push(row[i - 1], prev[i - 1], row[i]);

                    if (i < j) {
                        index.push(row[i], prev[i - 1], prev[i]);
                    }
                }
            }

            prev = row;
        }
    }
};

export const buildCourtyardPaving = (cityData, walk, road) => {
    for (const {points, level, pattern} of cityData.courtTiles) {
        let color;

        if (pattern === 8) {
            color = [2.52, 1, 1.053];
        } else if (pattern === 7) {
            color = [2.36, 1.018, 1.033];
        } else if (pattern === 6) {
            color = [1.734, -1.498, 1.18];
        } else if (pattern === 5) {
            color = [0.442, -0.478, 0.572];
        } else if (pattern === 4) {
            color = [1.627, -1.571, 1.429];
        } else if (pattern === 3) {
            color = [1.04, -0.967, 0.935];
        } else if (pattern === 2) {
            color = [0.928, 0.912, 0.886];
        } else {
            color = pattern ? [1.076, 1.08, -1.052] : [0.842, 0.825, 0.81];
        }

        const pitch = pattern === 2 ? 1.847 : 0.361;

        const clearing = pattern === 'clearing';

        const dirt = clearing || pattern === 'earth',
            paved = pattern === 'asphalt' || dirt;

        const surface = paved ? road : walk;

        surface.add(...points[0], ({vertex, quad, index}) => {
            const put = (x, z, across, station, span) => {
                const y = cityData.land(x, z) + level;

                if (dirt) {
                    return vertex(
                        x,
                        y,
                        z,
                        0,
                        1,
                        0,
                        x * 0.123,
                        z * 0.123,
                        x + 0.089 * z,
                        z - 0.089 * x,
                        4,
                        -5,
                        -5,
                        3.54,
                        -56,
                        clearing ? -3 : -2,
                    );
                }

                if (paved) {
                    return vertex(
                        x,
                        y,
                        z,
                        0,
                        1,
                        0,
                        x * 0.123,
                        z * 0.123,
                        across,
                        station,
                        span * 0.5 + 0.372,
                        1.61,
                        1.61,
                        3.47,
                        -55,
                        0,
                    );
                }

                return vertex(x, y, z, 0, 1, 0, x * pitch, z * pitch, ...color);
            };

            if (points.length === 4) {
                buildCourtyardGrid(points, put, quad);
            } else {
                buildCourtyardPolygon(points, put, index);
            }
        });
    }
};
