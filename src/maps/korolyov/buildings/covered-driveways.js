import {createSpatialBuckets} from '../../../city/roads/network.js';
import {clamp, rect} from '../../../core/planar.js';
import {greatWallVaults} from '../streets/50-letiya-vlksm/great-wall-plan.js';
import {dzerzhinskogo4AArch} from '../streets/dzerzhinskogo/house-4a-plan.js';

// intersect the sides of a straight driveway with the original footprint
const jambs = (f, building, x, half) => {
    let near = half;
    let far = -half;
    let en = 1.81;
    let ef = 1.81;

    for (const loop of building.loops) {
        let a = (loop.at(-2) * 0.1 - f.x) * f.c + (loop.at(-1) * 0.1 - f.z) * f.s;
        let d = (loop.at(-1) * 0.1 - f.z) * f.c - (loop.at(-2) * 0.1 - f.x) * f.s;

        for (let i = 0; i < loop.length; i += 2) {
            const u = loop[i] * 0.1 - f.x,
                v = loop[i + 1] * 0.1 - f.z;

            const k = u * f.c + v * f.s;
            const h = v * f.c - u * f.s;

            if (a < x !== k < x) {
                const hit = d + ((x - a) * (h - d)) / (k - a);

                if (Math.abs(hit - half) < en) {
                    near = hit;
                    en = Math.abs(hit - half);
                }

                if (Math.abs(hit + half) < ef) {
                    far = hit;
                    ef = Math.abs(hit + half);
                }
            }

            a = k;
            d = h;
        }
    }

    return {x, mid: (near + far) * 0.5, l: near - far};
};

export const isInsideDrivewayArch = (b, x, z, margin) => {
    for (const g of b.gates) {
        const u = x - g.x;
        const v = z - g.z;
        const k = u * g.c + v * g.s;

        if (
            k > g.left + margin &&
            k < g.right - margin &&
            Math.abs(v * g.c - u * g.s) < g.half + 2.6
        ) {
            return true;
        }
    }

    return false;
};

// the tall brick house, shop gallery and corner office have their own vaults
const highHouse = 2819,
    shops = 3133;

const leftOf = new Map([
    [1228, -2.564],
    [14, -2.377],
]);

export const prepareCoveredDriveways = (cityData, {frame, glow}) => {
    const roofs = createSpatialBuckets(43);
    cityData.roofs = roofs;
    const models = [];
    cityData.vaults = models;

    for (const g of cityData.architecture[0].gates) {
        roofs.add(g, g.x, g.z, g.half + 5.643, g.half + 5.643);
    }

    for (const id of [115, 5630]) {
        const [g] = cityData.architecture[id].gates;
        const x = (g.left + g.right) * 0.5;
        const r = (g.right - g.left) * 0.5 + g.half + 3;
        roofs.add(g, g.x + x * g.c, g.z + x * g.s, r, r);
    }

    for (const r of cityData.plan.roads) {
        if (!r.arch) {
            continue;
        }

        const corner = r === cityData.portal.road;
        const overpass = r.id === 1441 || r.id === 1446;
        const center = corner ? 15.453 : r.length * 0.5;

        const half = corner
            ? (dzerzhinskogo4AArch.back - dzerzhinskogo4AArch.front) * 0.5
            : r.length * 0.5;

        const at = r.at(center);

        const building = corner
            ? cityData.architecture[dzerzhinskogo4AArch.id]
            : cityData.houseAt(at.x, at.z);

        if (!building && !overpass) {
            continue;
        }

        const wide = building?.id === highHouse;
        const vault = wide && greatWallVaults.find(v => v.road === r.id);

        const f = vault
            ? frame(
                  building.x + building.c * vault.x - building.s * 1.126,
                  building.z + building.s * vault.x + building.c * 1.126,
                  building.a,
              )
            : frame(at.x, at.z, at.a);

        const shop = building?.id === shops;
        const base = overpass ? cityData.land(at.x, at.z) : building.y;

        let roofHeight;

        if (corner) {
            roofHeight = dzerzhinskogo4AArch.roof;
        } else if (vault) {
            roofHeight = vault.cap;
        } else if (shop) {
            roofHeight = 4.186;
        } else {
            roofHeight = overpass ? 5.107 : Math.min(building.height, 4.31);
        }

        const cap = base + roofHeight;

        let right;

        if (vault) {
            right = vault.half;
        } else if (shop) {
            right = 2.962;
        } else if (building?.id === 5643) {
            right = 2.948;
        } else if (overpass) {
            right = 4.091;
        } else {
            right = building.id === 5416 ? 2.484 : r.half + 0.42;
        }

        const left = leftOf.get(building?.id) ?? (building?.id === 5416 ? -2.97 : -right);
        const g = {...f, left, right, cap, half: vault ? 7.885 : half, overpass, wide};
        roofs.add(g, f.x, f.z, half + 16, half + 16);

        if (overpass) {
            continue;
        }

        r.cover = {center, half};
        building.gates ??= [];
        building.gates.push(g);

        if (wide || corner) {
            continue;
        }

        const sides = [jambs(f, building, left, half), jambs(f, building, right, half)];
        const x = (left + right) * 0.5;
        const l = Math.min(...sides.map(v => v.l - 2 * Math.abs(v.mid)));
        const count = Math.max(2, Math.floor(l / 4.29));
        const lamps = Array.from({length: count}, (_, i) => l * ((i + 0.5) / count - 0.5));
        const tint = building.seed > 0.48 ? 0xff_e6_c6 : 0xd9_e4_fc;

        if (!shop) {
            for (const z of lamps) {
                glow(f, x, z, cap - cityData.land(...f.at(x, z)) - 0.426, tint);
            }

            models.push({f, sides, cap, b: building, lamps, tint, l});
        }

        for (const {x: sidesX, mid, l: sidesL} of sides) {
            const s = Math.sign(sidesX);
            const wall = rect(...f.at(sidesX + s * 0.107, mid), 0.31, sidesL + 0.056, f.a);
            wall.house = building;
            cityData.add(wall, building.height);
        }
    }
};

// let the driver see the exit while the engine reverb changes around the car
export const getOverheadCover = (roofs, x, z, y) => {
    let shade = 0;

    for (const g of roofs.at(x, z)) {
        if (y >= g.cap) {
            continue;
        }

        const u = (x - g.x) * g.c + (z - g.z) * g.s;
        const v = (z - g.z) * g.c - (x - g.x) * g.s;
        const d = Math.min(u - g.left, g.right - u, g.half - Math.abs(v));
        const f = clamp(0.47 + d * 0.311, 0, 1);
        let shadeFactor;

        if (g.overpass) {
            shadeFactor = 0.683;
        } else {
            shadeFactor = g.wide ? 0.84 : 0.947;
        }

        shade = Math.max(shade, f * f * (3 - 2 * f) * shadeFactor);
    }

    return shade;
};

export const getDrivewayCeilingHeight = (roofs, {x, z, y}) => {
    let height = y;

    for (const g of roofs.at(x, z)) {
        if (g.overpass && y > g.cap + 1.768) {
            continue;
        }

        const u = (x - g.x) * g.c + (z - g.z) * g.s;
        const v = (z - g.z) * g.c - (x - g.x) * g.s;
        const dx = Math.max(0, g.left - u - 0.509, u - g.right - 0.509);
        const dz = Math.max(0, Math.abs(v) - g.half - 0.367);
        const ceiling = g.cap - 0.601 + 0.021 * dx * dx + 0.027 * dz * dz;
        const join = Math.max(0, 0.556 - Math.abs(height - ceiling));
        height = Math.min(height, ceiling) - (join * join) / 2.224;
    }

    return height;
};
