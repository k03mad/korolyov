// plot coordinates are in decimetres and query coordinates in metres
export const isInsideFootprint = (x, z, loop) => {
    let inside = false;

    for (let i = 0, j = loop.length - 2; i < loop.length; j = i, i += 2) {
        if (
            loop[j + 1] > z * 10 !== loop[i + 1] > z * 10 &&
            x * 10 <
                loop[i] +
                    ((loop[j] - loop[i]) * (z * 10 - loop[i + 1])) / (loop[j + 1] - loop[i + 1])
        ) {
            inside = !inside;
        }
    }

    return inside;
};

// use distances to the actual edges, including corners in a recess
export const isNearOutline = (x, z, loop, margin) => {
    const limit = margin * margin * 100;

    for (let i = 0, j = loop.length - 2; i < loop.length; j = i, i += 2) {
        const u = x * 10 - loop[j],
            v = z * 10 - loop[j + 1];

        const dx = loop[i] - loop[j],
            dz = loop[i + 1] - loop[j + 1];

        const d = Math.min(1, Math.max(0, (u * dx + v * dz) / (dx * dx + dz * dz || 1)));

        if ((u - d * dx) ** 2 + (v - d * dz) ** 2 < limit) {
            return true;
        }
    }

    return false;
};
