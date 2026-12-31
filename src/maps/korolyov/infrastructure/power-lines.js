import {rect, clamp} from '../../../core/planar.js';

const getTowerHeight = (water, id, radio) => {
    if (water) {
        return 22 + (id % 4);
    }

    if (radio) {
        return 41 + (id % 6);
    }

    return id === 18 ? 45.67 : 29 + ((id * 17) % 43);
};

// join surveyed power lines at a shared mast and keep its footings off the carriageway
export const prepareKorolyovPowerLines = cityData => {
    const {corridors, land, houseAt, touchRoad, trains, add} = cityData;
    const bases = [];
    const poles = [];
    const spans = [];
    const post = new Map();

    const place = (x, z, w, l, a, height, mat) => {
        const b = rect(x, z, w, l, a);

        if (touchRoad(b) || cityData.occupied(b, 0.13) || trains.railAt(x, z, 1.15 + 0.46 * w)) {
            return;
        }

        b.site = true;
        add(b, height, mat);
        return true;
    };

    const towers = [...cityData.towers, ['tower', 1412, -41_031, 39.526]];

    for (const [id, [kind, u, v, rise]] of towers.entries()) {
        if (id === 2) {
            continue;
        }

        const x = 0.1 * u;
        const z = 0.1 * v;
        const building = houseAt(x, z);
        const water = kind === 'water_tower';
        const radio = kind === 'tower';
        let size;

        if (water) {
            size = 4.8;
        } else if (radio) {
            size = 2.54;
        } else {
            size = id % 3 ? 3.83 : 5.11;
        }

        const h = rise || getTowerHeight(water, id, radio);

        if (!building && !place(x, z, size, size, 0, h, 'wall')) {
            continue;
        }

        bases.push({x, z, id, h, size, kind, roof: building?.height || 0});
    }

    for (const [kind, path] of corridors) {
        if (kind !== 6) {
            continue;
        }

        let prev = null;

        for (let i = 0; i < path.length; i += 2) {
            const key = path[i] + path[i + 1] * 1e6;
            let mast = post.get(key);

            if (!mast) {
                const endOfLane = path[i] === -33_952 && path[i + 1] === -18_904;

                const x = endOfLane ? -3394.751 : path[i] * 0.1,
                    z = endOfLane ? -1901.513 : path[i + 1] * 0.1;

                const j = Math.max(0, i - 2),
                    k = Math.min(path.length - 2, i + 2);

                const dx = 0.1 * (path[k] - path[j]),
                    dz = 0.1 * (path[k + 1] - path[j + 1]);

                const a = Math.atan2(dx, -dz);

                const sc = endOfLane
                    ? 0.955
                    : clamp(0.731 + Math.hypot(dx, dz) * 0.000832, 0.757, 1.322);

                const breadth = endOfLane ? 0.372 : sc;

                const c = Math.cos(a),
                    s = Math.sin(a);

                for (const offset of [0, 2.4, -2.4, 5.1, -5.1, 8.4, -8.4]) {
                    const u = x + c * offset,
                        v = z + s * offset;

                    if (
                        cityData.at(u, v) === 0 ||
                        houseAt(u, v, 1.94) ||
                        cityData.foot(u, v, 0.654)
                    ) {
                        continue;
                    }

                    if (!place(u, v, 5.12 * breadth, 5.12 * breadth, a, 30 * sc, 'rail')) {
                        continue;
                    }

                    mast = {x: u, y: land(u, v), z: v, a, c, s, sc, breadth};
                    post.set(key, mast);
                    poles.push(mast);
                    break;
                }
            }

            if (!mast || mast === prev) {
                continue;
            }

            if (prev) {
                const len = Math.hypot(prev.x - mast.x, prev.z - mast.z);

                if (len > 5.34 && len < 659) {
                    spans.push({p: prev, q: mast, len});
                }
            }

            prev = mast;
        }
    }

    cityData.power = {poles, spans, bases};
};
