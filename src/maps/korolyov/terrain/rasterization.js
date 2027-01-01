import {clamp} from '../../../core/planar.js';

export const korolyovLandGrid = {west: -6800, north: -5660, step: 4, columns: 3024, rows: 2848};
const {west, north, step, columns, rows} = korolyovLandGrid;

export const forEachSurveySegment = (flat, action) => {
    let x = flat[0] * 0.1,
        z = flat[1] * 0.1;

    for (let k = 2; k < flat.length; k += 2) {
        const u = flat[k] * 0.1,
            v = flat[k + 1] * 0.1;

        const l = Math.hypot(u - x, v - z);

        if (l > 0.08) {
            action(x, z, u, v, l, (u - x) / l, (v - z) / l, k / 2 - 1);
        }

        x = u;
        z = v;
    }
};

// scan conversion with even-odd fill keeps islands inside parks and ponds
export const rasterizeLandPolygon = (xy, holes, paint) => {
    const events = new Map();

    const ring = loop => {
        for (let i = loop.length - 2, j = 0; j < loop.length; i = j, j += 2) {
            const x = (loop[i] * 0.1 - west) / step - 0.5,
                z = (loop[i + 1] * 0.1 - north) / step - 0.5;

            const u = (loop[j] * 0.1 - west) / step - 0.5,
                v = (loop[j + 1] * 0.1 - north) / step - 0.5;

            const first = Math.max(0, Math.ceil(Math.min(z, v))),
                last = Math.min(rows, Math.ceil(Math.max(z, v)));

            if (first >= last) {
                continue;
            }

            const dx = (u - x) / (v - z);
            let value = x + (first - z) * dx;

            for (let y = first; y < last; y++, value += dx) {
                let e = events.get(y);

                if (!e) {
                    events.set(y, (e = []));
                }

                e.push(clamp(Math.ceil(value), 0, columns));
            }
        }
    };

    ring(xy);

    if (holes) {
        for (const h of holes) {
            ring(h);
        }
    }

    for (const [j, ends] of events) {
        ends.sort((a, b) => a - b);

        for (let i = 1; i < ends.length; i += 2) {
            paint(j * columns + ends[i - 1], j * columns + ends[i]);
        }
    }
};

export const getLandIndex = (x, z) =>
    Math.floor((z - north) / step) * columns + Math.floor((x - west) / step);

export const paintLandCover = (field, xy, zone, previousCover = null) => {
    rasterizeLandPolygon(xy, null, (a, b) => {
        if (previousCover) {
            for (let i = a; i < b; i++) {
                if (!previousCover.has(i)) {
                    previousCover.set(i, field[i]);
                }
            }
        }

        field.fill(zone, a, b);
    });
};
