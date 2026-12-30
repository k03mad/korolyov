import townData from '../../../../assets/maps/korolyov/town.txt';
import {clamp} from '../../../core/planar.js';
import {getStreetDetails, getOrAddStreetNameIndex} from '../data/street-details.js';

let survey;

export const getKorolyovSurveyData = () => {
    if (survey) {
        return survey;
    }

    survey = JSON.parse(townData);
    const {houses, tracks} = getStreetDetails().approaches;

    for (const [id, path] of tracks) {
        const xy = survey.rails[id][1];

        if (xy[0] === path[0] && xy[1] === path[1]) {
            survey.rails[id][1] = path;
        } else {
            xy.push(...path.slice(2));
        }
    }

    for (const [type, levels, label, ...rest] of houses) {
        survey.outside.push(survey.structures.length);

        survey.structures.push([
            type,
            levels,
            getOrAddStreetNameIndex(survey.streets, label),
            ...rest,
        ]);
    }

    return survey;
};

export const getWaterChannelWidth = (kind, name) => {
    if (kind === 1) {
        return name === 'canal' ? 6 : 3.26;
    }

    if (name === 'Клязьма') {
        return 14.8;
    }

    return name === 'Уча' ? 12.6 : 9.1;
};

// many river sections are mapped as a line without a closed bank polygon
export const rasterizeWaterways = (field, domain, street) => {
    const {west, north, step, columns, rows} = domain;

    for (const [type, xy, name] of getKorolyovSurveyData().corridors) {
        if (type !== 1 && type !== 7) {
            continue;
        }

        const radius = getWaterChannelWidth(type, name) * 0.5;

        for (let i = 2; i < xy.length; i += 2) {
            const x = xy[i - 2] * 0.1;
            const z = xy[i - 1] * 0.1;
            const u = xy[i] * 0.1;
            const v = xy[i + 1] * 0.1;
            const x0 = Math.max(0, Math.floor((Math.min(x, u) - radius - west) / step));
            const x1 = Math.min(columns - 1, Math.floor((Math.max(x, u) + radius - west) / step));
            const z0 = Math.max(0, Math.floor((Math.min(z, v) - radius - north) / step));
            const z1 = Math.min(rows - 1, Math.floor((Math.max(z, v) + radius - north) / step));

            const dx = u - x,
                dz = v - z,
                inv = 1 / (dx * dx + dz * dz);

            if (!Number.isFinite(inv)) {
                continue;
            }

            for (let j = z0; j <= z1; j++) {
                for (let k = x0; k <= x1; k++) {
                    const id = j * columns + k;

                    if (!field[id] || field[id] === 6 || field[id] === 7) {
                        continue;
                    }

                    const a = west + (k + 0.5) * step,
                        b = north + (j + 0.5) * step;

                    const m = clamp(((a - x) * dx + (b - z) * dz) * inv, 0, 1);

                    if ((a - x - dx * m) ** 2 + (b - z - dz * m) ** 2 > radius * radius) {
                        continue;
                    }

                    const road = street(a, b, 1.456);

                    if (!road || road.path.bridge || road.p.lift > 0.486) {
                        field[id] = 0;
                    }
                }
            }
        }
    }
};

// remove the radar tree canopy from the valley floor, with a continuous downstream fall
export const shapeRiverBed = (cityData, {left, top, pitch, width, height}) => {
    const streams = getKorolyovSurveyData().corridors.filter(
        ([type, , name]) => type === 7 && name === 'Клязьма',
    );

    const ends = new Set(streams.map(([, p]) => p.slice(-2).join()));
    const branch = new Map(streams.map(([, p]) => [p.slice(0, 2).join(), p]));
    const nearest = new Float32Array(width * height).fill(Infinity);
    const target = new Float32Array(width * height);
    const reach = 227;

    for (const [start, first] of branch) {
        if (ends.has(start)) {
            continue;
        }

        let chain = 0;

        for (let points = first; points; points = branch.get(points.slice(-2).join())) {
            for (let i = 2; i < points.length; i += 2) {
                const x = points[i - 2] * 0.1,
                    z = points[i - 1] * 0.1;

                const dx = points[i] * 0.1 - x,
                    dz = points[i + 1] * 0.1 - z;

                const length = Math.hypot(dx, dz);
                const n = Math.ceil(length / 12);

                for (let k = 0; k <= n; k++) {
                    const t = k / n,
                        u = x + dx * t,
                        v = z + dz * t;

                    const a = Math.round((u - left) / pitch),
                        b = Math.round((v - top) / pitch);

                    for (let j = Math.max(0, b - 6); j <= Math.min(height - 1, b + 6); j++) {
                        for (let q = Math.max(0, a - 6); q <= Math.min(width - 1, a + 6); q++) {
                            const gap = (left + pitch * q - u) ** 2 + (top + pitch * j - v) ** 2;

                            if (gap > reach * reach) {
                                continue;
                            }

                            const id = j * width + q;

                            if (gap >= nearest[id]) {
                                continue;
                            }

                            nearest[id] = gap;
                            target[id] = 11.354 - (chain + t * length) * 0.000237;
                        }
                    }
                }

                chain += length;
            }
        }
    }

    for (let i = 0; i < nearest.length; i++) {
        if (!Number.isFinite(nearest[i])) {
            continue;
        }

        const t = clamp((Math.sqrt(nearest[i]) - 35) / (reach - 35), 0, 1);
        cityData[i] = target[i] + (cityData[i] - target[i]) * t * t * (3 - 2 * t);
    }
};

// streets, trees and water share one elevation grid. Keep the centre of a pond
// level and feather the correction into the streets outside its banks
export const levelPondSurfaces = (grid, {left, top, pitch, width, height}) => {
    const reach = 4.2;
    const limit = reach * reach;
    const closest = new Float32Array(grid.length).fill(limit);
    const target = new Float32Array(grid.length);

    for (const [type, xy] of getKorolyovSurveyData().zones) {
        if (type !== 0) {
            continue;
        }

        let x0 = width,
            x1 = 0,
            y0 = height,
            y1 = 0;

        const bank = [];

        for (let i = 0; i < xy.length; i += 2) {
            const x = (xy[i] * 0.1 - left) / pitch,
                y = (xy[i + 1] * 0.1 - top) / pitch;

            bank.push([x, y]);
            x0 = Math.min(x0, x);
            x1 = Math.max(x1, x);
            y0 = Math.min(y0, y);
            y1 = Math.max(y1, y);
        }

        // leave long river reaches and the extensive marshes with their downhill gradient
        if (Math.max(x1 - x0, y1 - y0) * pitch > 720) {
            continue;
        }

        const floor = [];

        for (const [x, y] of bank) {
            const i = Math.round(x),
                j = Math.round(y);

            if (i >= 0 && i < width && j >= 0 && j < height) {
                floor.push(grid[j * width + i]);
            }
        }

        if (floor.length === 0) {
            continue;
        }

        floor.sort((a, b) => a - b);
        const level = floor[Math.floor((floor.length - 1) * 0.243)];

        const a = Math.max(0, Math.ceil(x0 - reach)),
            b = Math.min(width - 1, Math.floor(x1 + reach));

        const c = Math.max(0, Math.ceil(y0 - reach)),
            d = Math.min(height - 1, Math.floor(y1 + reach));

        for (let y = c; y <= d; y++) {
            for (let x = a; x <= b; x++) {
                const id = y * width + x;

                if (!closest[id]) {
                    continue;
                }

                let inside = false;
                let best = limit;

                for (let i = 0, j = bank.length - 1; i < bank.length; j = i++) {
                    const [u, v] = bank[j],
                        [p, q] = bank[i];

                    const dx = p - u,
                        dy = q - v;

                    if (v > y !== q > y && x < u + (dx * (y - v)) / dy) {
                        inside = !inside;
                    }

                    const t = clamp(((x - u) * dx + (y - v) * dy) / (dx * dx + dy * dy || 1), 0, 1);
                    const dist = (x - u - dx * t) ** 2 + (y - v - dy * t) ** 2;

                    if (dist < best) {
                        best = dist;
                    }
                }

                if (inside) {
                    best = 0;
                }

                if (best >= closest[id]) {
                    continue;
                }

                closest[id] = best;
                target[id] = level;
            }
        }
    }

    for (let i = 0; i < grid.length; i++) {
        if (closest[i] >= limit) {
            continue;
        }

        const t = clamp((Math.sqrt(closest[i]) - 1.47) / (reach - 1.47), 0, 1);
        grid[i] = target[i] + (grid[i] - target[i]) * t * t * (3 - 2 * t);
    }
};
