import {hasGrassVerge} from '../../../city/roads/grass-verges.js';
import {createSpatialBuckets} from '../../../city/roads/network.js';
import {clamp} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {prepareCentralParkFootpaths} from '../parks/central/layout.js';
import {isForestShoulder} from '../parks/greenway/crossing-access.js';
import {isOboldinoRoad} from '../roads/oboldino.js';

import {prepareKorolyovElevation} from './elevation.js';
import {forEachSurveySegment, korolyovLandGrid, rasterizeLandPolygon} from './rasterization.js';
import {createWaterLayer} from './water-mask.js';
import {getKorolyovSurveyData} from './water.js';

const {west, north, step, columns, rows} = korolyovLandGrid;
const order = [12, 10, 11, 14, 13, 15, 4, 1, 2, 3, 5, 16, 8, 9, 7, 6, 17, 0];
const radius = [0.77, 1.05, 2.11, 1.34];
export const getRoadVergeWidth = (type, half) => half ?? radius[type];

const cover = function* () {
    const raw = getKorolyovSurveyData();
    const field = new Uint8Array(columns * rows).fill(255);

    for (const k of order) {
        yield;

        for (const [type, xy, holes] of raw.zones) {
            if (type === k) {
                rasterizeLandPolygon(xy, holes, (a, b) => field.fill(k, a, b));
            }
        }
    }

    const at = (x, z) => {
        const i = Math.floor((x - west) / step),
            j = Math.floor((z - north) / step);

        return i < 0 || j < 0 || i >= columns || j >= rows ? 255 : field[i + j * columns];
    };

    return {...raw, field, at};
};

const channelsMargin = (road, cross, d) => {
    if (road.gravelVerge?.(d, -cross)) {
        return 0.53;
    }

    if ((cross > 0 && road.flowerIsland) || hasGrassVerge(road, -cross, d)) {
        return 0.106;
    }

    return road.walk;
};

const channels = function* (plan, land) {
    const site = createSpatialBuckets(36);
    const paths = createSpatialBuckets(32);
    let count = 0;

    for (const seg of plan.segments) {
        if (++count % 4600 === 0) {
            yield;
        }

        const {p, q, path} = seg;
        const margin = path.half + 10;

        site.add(
            seg,
            (p.x + q.x) * 0.5,
            (p.z + q.z) * 0.5,
            margin + 0.5 * Math.abs(seg.x),
            margin + 0.5 * Math.abs(seg.z),
        );
    }

    for (const road of plan.roads) {
        const mid = road.rows[Math.floor(road.rows.length / 2)];
        const wooded = land.at(mid.x, mid.z) === 1;

        if (road.id === 2313) {
            // между платформой и гостиницей поднятый тротуар есть только со стороны путей
            road.walk = 2.033;
            road.greenRight = [0, 125.116];
            road.walkSurface = 'asphalt';
        } else if (
            road.dirt ||
            isOboldinoRoad(road.id) ||
            road.id === 63 ||
            road.id === 109 ||
            road.id === 115 ||
            road.id === 2246 ||
            road.gardenHalf ||
            road.id === 3081 ||
            road.id === 3082 ||
            road.id === 2798 ||
            road.id === 2797 ||
            road.id === 2801 ||
            road.rim ||
            road.link ||
            road.turnback ||
            (road.ramp && road.length < 235)
        ) {
            road.walk = 0;
        } else if (road.rank >= 2) {
            road.walk = wooded ? 1.39 : 2.398;
        } else if (road.rank === 1) {
            road.walk = wooded ? 0.46 : 1.482;
        } else {
            road.walk = 0.317;
        }

        if (road.bridge) {
            road.walk = road.rim ? 0.23 : Math.min(1.09, road.walk);
        }

        if (road.diversion) {
            road.walk = road.oneWay ? 1.336 : 1.961;
        }

        if (road.bolshevo) {
            road.walk = 0.921;
        }

        // у северного съезда за газоном идёт откос, тротуары только вдоль магазинов
        if (
            road.id === 2268 ||
            road.id === 2267 ||
            road.id === 2266 ||
            road.id === 2261 ||
            road.id === 2269
        ) {
            road.greenLeft = [0, road.length];
        }

        if (road.id === 2261 || road.id === 2297 || road.id === 2269) {
            road.greenRight = [0, road.length];
        }

        if (road.id === 59) {
            road.gravelVerge = () => true;
        }

        if (road.id === 861) {
            road.walk = 2.073;
            road.gravelVerge = isForestShoulder;
        }

        if (road.id === 333) {
            road.walk = 0.277;
        }

        if (road.id === 2367) {
            road.walk = 0.392;
        }

        if (road.id === 2318 || road.id === 2319) {
            road.walk = 1.371;
        }

        if (road.id === 1205 || road.id === 1229 || road.id === 640) {
            road.greenLeft = [0, road.length];
        }

        // grass reaches the crash barriers on both sides of the approaches to the Bolshevo overpass
        if (
            road.id === 2142 ||
            road.id === 2143 ||
            road.id === 2144 ||
            road.id === 2146 ||
            road.id === 2158 ||
            road.id === 2176 ||
            road.id === 2177
        ) {
            road.greenLeft = [0, road.length];
            road.greenRight = [0, road.length];
        }

        // on Sadovaya both walking routes are set back behind the planted strips
        if (road.id === 762) {
            road.greenLeft = [158.241, 446.264];
            road.greenRight = [158.241, 446.264];
        }

        if (road.id === 2156) {
            road.greenRight = [74.25, road.length];
        }

        if (road.id === 455) {
            road.greenRight = [15.14, 88.68];
        }

        // по обеим сторонам Карла Маркса тротуар идёт за газоном
        if (road.id === 638) {
            road.greenRight = [10.572, 419.129];
            road.greenLeft = [12.572, 419.129];
        }

        if (road.id === 643) {
            road.greenRight = [143.227, 329.413];
        }

        if (road.id === 637) {
            road.greenRight = [15.225, 82.809];
        }

        if ([1042, 1045, 1047, 1049, 2292, 2293, 2295, 2296, 2297].includes(road.id)) {
            road.flowerIsland = true;
        }
    }

    for (const [id, [type, xy, half]] of plan.sides.entries()) {
        if (++count % 857 === 0) {
            yield;
        }

        const trail = plan.greenwayTrails.get(id);

        forEachSurveySegment(xy, (x, z, u, v, l, s, c, index) => {
            const dirt = trail && index >= trail.start && index < trail.end;

            const r = dirt ? trail.radius : getRoadVergeWidth(type, half),
                range = Math.max(3, r + 1.6);

            paths.add(
                {x, z, s, c, l, r, type: dirt ? 0 : type},
                (x + u) * 0.5,
                (z + v) * 0.5,
                Math.abs(u - x) * 0.5 + range,
                Math.abs(v - z) * 0.5 + range,
            );
        });
    }

    const foot = (x, z, m = 0) => {
        let trail;

        for (const p of paths.at(x, z)) {
            const dx = x - p.x,
                dz = z - p.z,
                t = clamp(dx * p.s + dz * p.c, 0, p.l);

            if ((dx - t * p.s) ** 2 + (dz - t * p.c) ** 2 < (m + p.r) ** 2) {
                if (p.type) {
                    return p;
                }

                trail = p;
            }
        }

        return trail;
    };

    // same per-way widths for asphalt, curbs, vegetation and each tyre
    const street = (x, z, m = 0, skip = null, ignoreWalk = false) => {
        for (const seg of site.at(x, z)) {
            const road = seg.path;

            if (road === skip) {
                continue;
            }

            let reach = road.half + m + (ignoreWalk ? 0 : road.walk);

            const dx = x - seg.p.x,
                dz = z - seg.p.z;

            const cross = dx * seg.rz - dz * seg.rx;

            if (Math.abs(cross) > reach && !road.layBy) {
                continue;
            }

            const t = dx * seg.rx + dz * seg.rz;

            if (
                road.layBy ||
                road.halfAt ||
                (!ignoreWalk &&
                    (road.greenRight || road.greenLeft || road.flowerIsland || road.gravelVerge))
            ) {
                const d = seg.p.d + clamp(t, 0, seg.l);

                reach =
                    (road.halfAt?.(d) ?? road.half) +
                    m +
                    (ignoreWalk ? 0 : channelsMargin(road, cross, d)) +
                    (road.layBy?.(d, -cross) ?? 0);

                if (Math.abs(cross) > reach) {
                    continue;
                }
            }

            if (
                (t < 0 && t * t + cross * cross > reach * reach) ||
                (t > seg.l && (t - seg.l) ** 2 + cross * cross > reach * reach)
            ) {
                continue;
            }

            return seg;
        }
    };

    const hard = (x, z) => {
        for (const seg of site.at(x, z)) {
            const road = seg.path;

            if (road.dirt) {
                continue;
            }

            const dx = x - seg.p.x,
                dz = z - seg.p.z,
                t = clamp(dx * seg.rx + dz * seg.rz, 0, seg.l);

            const bay = road.layBy?.(seg.p.d + t, dz * seg.rx - dx * seg.rz) || 0;
            const walk = channelsMargin(road, dx * seg.rz - dz * seg.rx, seg.p.d + t);

            if (
                (dx - t * seg.rx) ** 2 + (dz - t * seg.rz) ** 2 <=
                ((road.halfAt?.(seg.p.d + t) ?? road.half) + walk + bay + 0.17) ** 2
            ) {
                return true;
            }
        }

        const p = foot(x, z);

        if (p && p.type) {
            return true;
        }

        const k = land.at(x, z);
        return k === 6 || k === 7 || k === 11 || k === 17;
    };

    return {site, paths, foot, street, hard};
};

export const prepareKorolyovLandCover = createStagedTask(function* () {
    const base = yield* prepareKorolyovElevation.steps();
    const covering = yield* cover();
    prepareCentralParkFootpaths(base.plan);
    const paths = yield* channels(base.plan, covering);
    const cityData = {...base, domain: korolyovLandGrid, ...paths, ...covering};
    yield;
    cityData.groundLayer = createWaterLayer(cityData);
    return cityData;
});
