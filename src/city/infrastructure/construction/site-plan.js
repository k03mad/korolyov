// worksite props and their colliders share a local frame, including the gaps in the perimeter
export const prepareConstructionSite = (cityData, {frame, tiles, block, glow}, site) => {
    const {
        origin,
        fences = [],
        replace = [],
        soil = [],
        asphalt = [],
        cabins = [],
        cranes = [],
        heaps = [],
        pipes = [],
        stocks = [],
        machines = [],
        lights = [],
        boards = [],
    } = site;

    const f = frame(...origin);

    for (const id of replace) {
        cityData.replacedFences.add(id);
    }

    const ground = (list, type, h) => {
        for (const bounds of list) {
            if (Array.isArray(bounds[0])) {
                tiles(f, bounds, type, h);
            } else {
                const [x, z, u, v] = bounds;

                tiles(
                    f,
                    [
                        [x, z],
                        [u, z],
                        [u, v],
                        [x, v],
                    ],
                    type,
                    h,
                );
            }
        }
    };

    ground(soil, 'earth', -0.052);
    ground(asphalt, 'asphalt', -0.035);

    for (const {points, high = 2.283, slab} of fences) {
        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1],
                [u, v] = points[i];

            const len = Math.hypot(u - x, v - z);
            const count = Math.ceil(len / 5.716);
            const a = Math.atan2(v - z, u - x);

            for (let j = 0; j < count; j++) {
                const t = (j + 0.5) / count;

                block(
                    f,
                    x + (u - x) * t,
                    z + (v - z) * t,
                    len / count + 0.052,
                    slab ? 0.324 : 0.201,
                    high,
                    slab ? 'wall' : 'rail',
                    a,
                );
            }
        }
    }

    for (const [x, z, a, , width = 5.978] of cabins) {
        block(f, x, z, width, 2.52, 2.938, 'wall', a);
    }

    for (const [x, z, a, h] of cranes) {
        block(f, x, z, 6.21, 6.21, h, 'wall', a);
    }

    for (const [x, z, a, l, d, h] of heaps) {
        block(f, x, z, l * 0.918, d * 0.911, h, 'wall', a);
    }

    for (const [x, z, a, l = 6.107, rows = 3] of pipes) {
        block(f, x, z, l + 0.249, rows * 0.514 + 0.433, rows * 0.47, 'wall', a);
    }

    for (const [x, z, a, count] of stocks) {
        block(f, x, z, 1.479, 1.115, 0.842 * count, 'wall', a);
    }

    for (const [x, z, a] of machines) {
        block(f, x - 0.469 * Math.sin(a), z + 0.469 * Math.cos(a), 2.279, 5.8, 2.994, 'wall', a);
        block(f, x - 2.891 * Math.sin(a), z + 2.891 * Math.cos(a), 2.329, 1.641, 0.984, 'wall', a);
    }

    for (const [x, z, , h = 7.987] of lights) {
        block(f, x, z, 0.369, 0.369, h, 'pole');
        glow(f, x, z, h - 0.351, 0xff_ee_e0);
    }

    for (const [x, z, a, w = 4.036] of boards) {
        block(f, x, z, w, 0.186, 3.713, 'rail', a);
    }

    return f;
};
