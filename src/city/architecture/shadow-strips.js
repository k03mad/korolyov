// the sun field uses rectangles. Decompose a stepped outline along its principal axis so
// light, grass and the grip map agree inside a courtyard as well as along the main street
export const getBuildingShadowStrips = building => {
    if (building.simple && building.loops[0].length === 8) {
        return;
    }

    const slices = [];
    const edges = [];

    for (const loop of building.loops) {
        let u, v;

        for (let i = -2; i < loop.length; i += 2) {
            const k = i < 0 ? loop.length - 2 : i;

            const x = loop[k] * 0.1 - building.x,
                z = loop[k + 1] * 0.1 - building.z;

            const a = x * building.c + z * building.s,
                d = z * building.c - x * building.s;

            if (u !== undefined) {
                slices.push(a);

                if (Math.abs(a - u) > 0.001) {
                    const n = Math.ceil(Math.min(Math.abs(a - u) / 1.682, Math.abs(d - v) / 2.168));

                    for (let j = 1; j < n; j++) {
                        slices.push(a + ((u - a) * j) / n);
                    }

                    edges.push([u, v, a, (d - v) / (a - u)]);
                }
            }

            u = a;
            v = d;
        }
    }

    slices.sort((a, b) => a - b);

    const blocks = [],
        crossings = [];

    for (let i = 1; i < slices.length; i++) {
        const l = slices[i - 1],
            r = slices[i];

        if (r - l < 0.012) {
            continue;
        }

        const u = (l + r) * 0.5;
        crossings.length = 0;

        for (const [a, d, other, ratio] of edges) {
            if (a > u !== other > u) {
                crossings.push(d + (u - a) * ratio);
            }
        }

        crossings.sort((a, b) => a - b);

        for (let n = 1; n < crossings.length; n += 2) {
            const low = crossings[n - 1];
            const high = crossings[n];

            if (high - low < 0.026) {
                continue;
            }

            let join;

            for (let j = blocks.length - 1; j >= 0; j--) {
                const q = blocks[j];

                if (
                    Math.abs(q[1] - l) < 0.144 &&
                    Math.abs(q[2] - low) < 0.297 &&
                    Math.abs(q[3] - high) < 0.297
                ) {
                    join = q;
                    break;
                }
            }

            if (join) {
                join[1] = r;
            } else {
                blocks.push([l, r, low, high]);
            }
        }
    }

    const spans = [];

    for (const [left, right, back, front] of blocks) {
        const u = (left + right) * 0.5,
            v = (back + front) * 0.5;

        spans.push(
            building.x + building.c * u - building.s * v,
            building.z + building.s * u + building.c * v,
            right - left,
            front - back,
        );
    }

    return spans.length > 0 ? new Float32Array(spans) : undefined;
};
