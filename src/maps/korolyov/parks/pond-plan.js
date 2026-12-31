// the clockwise outline places the water at positive local z on each bank
export const getPondBanks = (loop, frame) => {
    const edges = [];

    for (let i = 0; i < loop.length; i += 2) {
        const x = loop[i] * 0.1,
            z = loop[i + 1] * 0.1;

        const dx = loop[(i + 2) % loop.length] * 0.1 - x,
            dz = loop[(i + 3) % loop.length] * 0.1 - z;

        edges.push({f: frame(x, z, Math.atan2(dz, dx)), length: Math.hypot(dx, dz)});
    }

    return edges;
};
