// use the measured distance along the footprint for doors, shop bays, lights and collision shapes
export const buildCurvedFrontage = (points, breaks = []) => {
    const n = points.length;
    const chain = [0];
    const smooth = [];

    for (let i = 1; i < n; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        chain.push(chain[i - 1] + Math.hypot(u - x, v - z));
    }

    for (let i = 0; i < n; i++) {
        const l = Math.max(0, i - 1),
            r = Math.min(n - 1, i + 1);

        smooth.push(
            breaks.includes(i)
                ? null
                : points[l].map((x, k) => (points[r][k] - x) / (chain[r] - chain[l])),
        );
    }

    const length = chain.at(-1);

    const point = d => {
        let hi = 1;

        while (hi < n - 1 && chain[hi] < d) {
            hi++;
        }

        const lo = hi - 1;
        const a = points[lo];
        const b = points[hi];
        const span = chain[hi] - chain[lo];

        if (d <= 0 || d >= length) {
            return a.map((q, k) => q + ((b[k] - q) * (d - chain[lo])) / span);
        }

        const t = (d - chain[lo]) / span;
        const r = 1 - t;

        return a.map((x, k) => {
            const u = smooth[lo] ? smooth[lo][k] * span : b[k] - x;
            const v = smooth[hi] ? smooth[hi][k] * span : b[k] - x;

            return (
                x * r * r * (1 + 2 * t) + b[k] * t * t * (1 + 2 * r) + u * t * r * r - v * t * t * r
            );
        });
    };

    const at = (d, offset = 0) => {
        const [x, z] = point(d),
            [a, b] = point(d - 0.061),
            [u, v] = point(d + 0.061);

        const angle = Math.atan2(v - b, u - a);
        return [x - Math.sin(angle) * offset, z + Math.cos(angle) * offset, angle];
    };

    const curve = (
        start,
        end,
        offset = 0,
        count = Math.max(1, Math.ceil(Math.abs(end - start) / 1.681)),
    ) =>
        Array.from({length: count + 1}, (_, i) =>
            at(start + ((end - start) * i) / count, offset).slice(0, 2),
        );

    const pose = (builder, d, offset, draw) => {
        const [x, z, a] = at(d, offset);
        builder.pose(x, 0, z, a, draw);
    };

    return {length, chain, at, curve, pose};
};
