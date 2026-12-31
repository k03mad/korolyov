import {clamp} from '../../../core/planar.js';

import {korolyovLandGrid} from './rasterization.js';
import {getWaterChannelWidth} from './water.js';

const {west, north, columns, rows, step} = korolyovLandGrid;
const fade = step * 0.875;

// sample only the narrow strip affected by an edge, including the closing edge of an island
const strip = (points, closed, radius, paint) => {
    for (let i = closed ? 0 : 2; i < points.length; i += 2) {
        const prev = i === 0 ? points.length : i;

        const x = points[prev - 2] * 0.1,
            z = points[prev - 1] * 0.1;

        const u = points[i] * 0.1,
            v = points[i + 1] * 0.1;

        const dx = u - x,
            dz = v - z;

        const length2 = dx * dx + dz * dz;

        if (!length2) {
            continue;
        }

        const x0 = Math.max(0, Math.floor((Math.min(x, u) - radius - west) / step)),
            x1 = Math.min(columns - 1, Math.floor((Math.max(x, u) + radius - west) / step));

        const z0 = Math.max(0, Math.floor((Math.min(z, v) - radius - north) / step)),
            z1 = Math.min(rows - 1, Math.floor((Math.max(z, v) + radius - north) / step));

        for (let j = z0; j <= z1; j++) {
            const b = north + (j + 0.5) * step;

            for (let k = x0; k <= x1; k++) {
                const a = west + (k + 0.5) * step;
                const m = clamp(((a - x) * dx + (b - z) * dz) / length2, 0, 1);
                const d = (a - x - dx * m) ** 2 + (b - z - dz * m) ** 2;

                if (d < radius * radius) {
                    paint(j * columns + k, Math.sqrt(d), a, b);
                }
            }
        }
    }
};

// use the red channel of the existing ground texture for the signed distance to the waterline
export const createWaterLayer = ({field, zones, corridors, street}) => {
    const layer = new Uint8Array(field.length * 2);

    for (let i = 0; i < field.length; i++) {
        if (field[i] === 0) {
            layer[i * 2] = 255;
        }
    }

    const edge = (i, d) => {
        const value = Math.round(127.5 * (1 - d / fade));
        const offset = i * 2;

        layer[offset] = field[i]
            ? Math.max(layer[offset], value)
            : Math.min(layer[offset], 255 - value);
    };

    for (const [type, outline, holes] of zones) {
        if (type !== 0) {
            continue;
        }

        strip(outline, true, fade, edge);

        if (holes) {
            for (const hole of holes) {
                strip(hole, true, fade, edge);
            }
        }
    }

    for (const [type, points, name] of corridors) {
        if (type !== 1 && type !== 7) {
            continue;
        }

        // even a brook halfway between two texel centres must stay connected
        const radius = Math.max(step * 0.637, getWaterChannelWidth(type, name) * 0.5);

        strip(points, false, radius + fade, (i, d, x, z) => {
            if (layer[i * 2] === 255 || field[i] === 6 || field[i] === 7) {
                return;
            }

            if (field[i]) {
                const road = street(x, z, 1.456);

                if (road && !road.path.bridge && road.p.lift <= 0.486) {
                    return;
                }
            }

            const value = 127.5 * (1 + (radius - d) / fade);
            layer[i * 2] = Math.max(layer[i * 2], Math.min(255, Math.round(value)));

            if (d <= radius) {
                field[i] = 0;
            }
        });
    }

    return layer;
};

// the tyre wake and the reeds follow the same bilinear samples as the fragment shader
export const getWaterCoverage = ({field, groundLayer}, x, z, planting = false) => {
    const u = (x - west) / step - 0.5,
        v = (z - north) / step - 0.5;

    const i = Math.floor(u),
        j = Math.floor(v);

    if (i < 0 || j < 0 || i >= columns - 1 || j >= rows - 1) {
        return 0;
    }

    const k = columns * j + i;

    if (planting) {
        for (const n of [k, k + 1, k + columns, k + columns + 1]) {
            if (field[n] === 5 || field[n] === 7) {
                return 0;
            }
        }
    }

    const a = 2 * k,
        b = a + columns * 2;

    const dx = u - i,
        dz = v - j;

    const top = groundLayer[a] * (1 - dx) + groundLayer[a + 2] * dx;
    const bottom = groundLayer[b] * (1 - dx) + groundLayer[b + 2] * dx;
    return (top * (1 - dz) + bottom * dz) / 255;
};
