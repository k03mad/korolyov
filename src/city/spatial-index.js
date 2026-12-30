// spatial pages shared by static scenery and traffic
export const createFeatureIndex = () => {
    const pages = new Map();
    const length = 114;

    const add = (tag, f) => {
        const i = Math.floor(f.x / length);
        const j = Math.floor(f.z / length);
        const id = i + j * 4096;

        if (!pages.has(id)) {
            pages.set(id, {});
        }

        const page = pages.get(id);
        (page[tag] ??= []).push(f);
        return f;
    };

    const around = (
        x,
        z,
        range,
        tag,
        apply,
        first = Math.floor((x - range) / length),
        last = Math.floor((x + range) / length),
    ) => {
        const d = range * range,
            from = Math.floor((z - range) / length),
            to = Math.floor((z + range) / length);

        for (let i = first; i <= last; i++) {
            for (let j = from; j <= to; j++) {
                const items = pages.get(i + j * 4096)?.[tag];

                if (!items) {
                    continue;
                }

                for (const f of items) {
                    const d2 = (f.x - x) ** 2 + (f.z - z) ** 2;

                    if (d2 < d) {
                        apply(f, d2);
                    }
                }
            }
        }
    };

    const strips = function* (x, z, range, tag, apply) {
        const last = Math.floor((x + range) / length);

        for (let i = Math.floor((x - range) / length); i <= last; i += 2) {
            around(x, z, range, tag, apply, i, Math.min(last, i + 1));

            if (i + 1 < last) {
                yield;
            }
        }
    };

    // a complete tile remains valid until the player crosses the streaming margin
    const patches = (x, z, radius, tag, apply) => {
        const first = Math.floor((x - radius) / length),
            last = Math.floor((x + radius) / length);

        const from = Math.floor((z - radius) / length),
            to = Math.floor((z + radius) / length);

        for (let i = first; i <= last; i++) {
            const dx = Math.max(0, Math.abs((i + 0.5) * length - x) - length * 0.5);

            for (let j = from; j <= to; j++) {
                const dz = Math.max(0, Math.abs((j + 0.5) * length - z) - length * 0.5);

                if (dx * dx + dz * dz > radius * radius) {
                    continue;
                }

                const batch = pages.get(i + j * 4096)?.[tag];

                if (batch) {
                    apply(batch);
                }
            }
        }
    };

    return {add, around, strips, patches};
};
