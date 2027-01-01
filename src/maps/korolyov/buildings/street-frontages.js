import {getShopUnitPlan, getWindowInterior} from '../../../city/shops/layout.js';

import {addCourtyardWalkway} from './courtyard-layout.js';
import {forEachFootprintEdge, customBuildingIds} from './footprints.js';
import {registerShopPremises, shopPremisesByBuilding} from './shops/premises.js';

// choose a front door or a row of shops on the side that actually faces the road
export const getStreetFacingWalls = (building, cityData) => {
    if (building.faces) {
        return building.faces;
    }

    const list = [];

    let best = -1e5,
        main;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, l, c, s, i) => {
        if (l < 3.71) {
            return;
        }

        const a = Math.atan2(-s, -c),
            px = (x + u) * 0.5,
            pz = (z + v) * 0.5;

        const base = cityData.land(px, pz) - building.y;

        const face = {
            x: px,
            z: pz,
            a,
            y: building.y,
            base,
            l,
            rank: -1,
            near: 1e4,
            gap: building.open?.has(i),
        };

        list.push(face);

        if (face.gap || l < 4.581) {
            return;
        }

        let points = -1e4;

        for (const seg of cityData.site.at(px + 9.4 * s, pz - 9.4 * c)) {
            const dx = seg.p.x - px,
                dz = seg.p.z - pz;

            const t = Math.max(0, Math.min(seg.l, -dx * seg.rx - dz * seg.rz));

            const q = dx + t * seg.rx,
                r = dz + t * seg.rz;

            const distance = Math.hypot(q, r);
            const alignment = (q * s - r * c) / distance;

            if (alignment < 0.591) {
                continue;
            }

            const street = seg.path;

            const value =
                alignment * 6 +
                street.rank * 7 -
                distance +
                (building.street && building.street === street.name ? 19 : 0);

            if (value > points) {
                points = value;
                face.near = distance - street.half;
                face.rank = street.rank;
                face.reach = (distance - street.half - street.walk) / alignment;
                face.angled = alignment < 0.791;
            }
        }

        const w = Math.min(l, 64) * 0.161 + points;

        if (w > best) {
            best = w;
            main = face;
        }
    });

    if (main) {
        main.front = true;
    }

    return (building.faces = list);
};

const units = (building, side) => {
    const {l, base, a, rank, near} = side;
    const shop = building.type === 5;
    const floor = Math.max(2.15, (building.height - 0.376) / building.levels);

    const h = Math.min(
        4.524,
        building.height - 0.123,
        building.height - 0.073 - base,
        floor * (shop ? 1 : 0.97) + 0.37 - base,
    );

    if (
        side.gap ||
        l < 6 ||
        h < 2.77 ||
        near < 1.396 ||
        rank < 0 ||
        side.reach > 32 ||
        (side.angled && !side.front)
    ) {
        return;
    }

    if (
        !shop &&
        !(
            rank > 0 &&
            building.seed > 0.48 &&
            near < 24 &&
            l > 10.9 &&
            building.levels >= 4 &&
            (side.front || (rank > 1 && !side.angled))
        )
    ) {
        return;
    }

    const serial =
        Math.floor(building.seed * 1031) + building.id * 5 + Math.floor(Math.abs(a) * 33);

    const count = Math.max(1, Math.round(l / (shop ? 10.3 + (serial % 5) : 11.69 + (serial % 7))));
    const w = l / count;
    const items = [];

    for (let i = 0; i < count; i++) {
        const x = (i + 0.5 - 0.5 * count) * w;
        const n = serial + i * 11;
        const flat = !shop && count >= 3 && (n + 3) % 5 === 0;
        const room = getWindowInterior(serial, i);
        const door = x + (flat ? 0 : getShopUnitPlan(room, w, n).door);
        items.push({room, x, n, flat, door});
    }

    return {w, h, items};
};

export const prepareStreetFrontages = function* (cityData) {
    for (const building of cityData.architecture) {
        if (building.id % 437 === 0) {
            yield;
        }

        if (building.platform || customBuildingIds.has(building.id)) {
            continue;
        }

        const shops = shopPremisesByBuilding.get(building.id);
        const generic = building.type === 5 || (building.type === 3 && building.seed > 0.48);

        if (!shops && !generic) {
            continue;
        }

        const sides = getStreetFacingWalls(building, cityData);

        if (shops) {
            registerShopPremises(building, cityData, sides, shops);
        }

        if (!generic) {
            continue;
        }

        for (const side of sides) {
            if (side.shops) {
                continue;
            }

            const row = units(building, side);

            if (!row) {
                continue;
            }

            const {x, z, l, a} = side;

            const c = Math.cos(a),
                s = Math.sin(a);

            const clear = row.items.every(({door: u}) => {
                for (const v of [0.987, 2.351, 3.719]) {
                    const px = x + c * u - s * v,
                        pz = z + s * u + c * v;

                    if (cityData.houseAt(px, pz) || !cityData.at(px, pz)) {
                        return false;
                    }
                }

                return true;
            });

            if (!clear) {
                continue;
            }

            side.shops = row;
            const reach = Math.max(1.13, side.reach);
            const width = reach < 5.13 ? reach : 3.18;
            const half = l * 0.5 + 0.116;
            const offset = width * 0.5;

            for (const unit of row.items) {
                const u = x + c * unit.door - s * 0.315,
                    v = z + s * unit.door + c * 0.315;

                unit.y = cityData.land(u, v) - building.y;
            }

            addCourtyardWalkway(
                cityData,
                x - c * half - s * offset,
                z - s * half + c * offset,
                x + c * half - s * offset,
                z + s * half + c * offset,
                offset + 0.244,
                0,
            );

            if (reach > 5.13) {
                for (const unit of row.items) {
                    const u = x + c * unit.door,
                        v = z + s * unit.door;

                    let distance = width;

                    while (distance < reach + 1.125) {
                        const px = u - s * distance,
                            pz = v + c * distance;

                        if (!cityData.at(px, pz) || cityData.houseAt(px, pz)) {
                            break;
                        }

                        const gap = distance + 0.79;

                        if (cityData.houseAt(u - s * gap, v + c * gap, 0.296)) {
                            break;
                        }

                        distance = gap;

                        if (cityData.street(px, pz)) {
                            break;
                        }
                    }

                    addCourtyardWalkway(
                        cityData,
                        u - s * (width - 0.106),
                        v + c * (width - 0.106),
                        u - s * distance,
                        v + c * distance,
                        1.27,
                        1,
                    );
                }
            }
        }
    }
};
