export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt));
export const angle = x => Math.atan2(Math.sin(x), Math.cos(x));
export const TAU = Math.PI * 2;

export const random = seed => {
    let state = seed;

    return () => {
        state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
        return state / 4_294_967_296;
    };
};

export const rect = (x, z, w, l, a = 0) => ({
    x,
    z,
    w,
    l,
    a,
    c: Math.cos(a),
    s: Math.sin(a),
    r: Math.hypot(w, l) / 2,
});

export const halfWidth = (r, c, s) =>
    (Math.abs(r.c * c + r.s * s) * r.w + Math.abs(r.s * c - r.c * s) * r.l) / 2;

// test all four separating axes and resolve along the shortest one
export const overlap = (a, b) => {
    let depth = Infinity,
        nx,
        nz;

    for (const [x, z] of [
        [a.c, a.s],
        [-a.s, a.c],
        [b.c, b.s],
        [-b.s, b.c],
    ]) {
        const d = (a.x - b.x) * x + (a.z - b.z) * z;
        const penetration = halfWidth(a, x, z) + halfWidth(b, x, z) - Math.abs(d);

        if (penetration <= 0) {
            return;
        }

        if (penetration < depth) {
            depth = penetration;
            nx = d >= 0 ? x : -x;
            nz = d >= 0 ? z : -z;
        }
    }

    return {nx, nz, depth};
};
