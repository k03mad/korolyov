import {clamp, rect, overlap} from '../../core/planar.js';

// nearest free positions, in fractions of a badge diameter
const offsets = [[0, 0]];

for (let i = 1; i <= 29; i++) {
    const n = 2 * i + 4;

    for (let j = 0; j < n; j++) {
        const a = ((j + i * 0.382) * Math.PI * 2) / n;
        offsets.push([i * 0.3334 * Math.cos(a), i * 0.3334 * Math.sin(a)]);
    }
}

export const projectPlaces = (items, active, pixels, scale, width, height, obstacles, coarse) => {
    const views = [];
    const compact = Math.min(width, height) < 400;
    const size = clamp(11 + Math.log2(scale * 6), compact ? 8 : 9.5, 15);
    const radius = size + (coarse ? 3.5 : 2.5);

    const place = item => {
        const target = item.focus || item;
        const [u, v] = pixels(target.x, target.z);

        if (u < 0 || v < 0 || u > width || v > height) {
            return;
        }

        const selected = item === active;
        const d = radius * 2;

        for (const [a, b] of offsets) {
            const x = u + d * a,
                y = v + d * b;

            if (x < radius || y < radius || x > width - radius || y > height - radius) {
                continue;
            }

            if (views.some(p => (p.x - x) ** 2 + (p.y - y) ** 2 < d * d)) {
                continue;
            }

            if (
                obstacles.some(
                    t =>
                        Math.abs(t.x - x) < radius + t.w / 2 &&
                        Math.abs(t.z - y) < radius + t.l / 2,
                )
            ) {
                continue;
            }

            views.push({x, y, u, v, size, item, selected});
            break;
        }
    };

    if (active) {
        place(active);
    }

    for (const item of items) {
        if (item !== active) {
            place(item);
        }
    }

    const occupied = views.map(p => rect(p.x, p.y, radius * 2, radius * 2));

    const fits = tag =>
        !occupied.some(
            b => (b.x - tag.x) ** 2 + (b.z - tag.z) ** 2 < (b.r + tag.r) ** 2 && overlap(b, tag),
        );

    return {views, fits};
};
