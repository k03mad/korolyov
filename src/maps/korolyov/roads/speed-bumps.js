import {fixture} from '../../../city/furniture/fixtures.js';
import {createSpatialBuckets} from '../../../city/roads/network.js';
import {rect} from '../../../core/planar.js';
import {getRidgeHeight} from '../../../physics/road-shocks.js';
import {getStreetDetails} from '../data/street-details.js';
import {FOREST_WALK_CROSSING} from '../parks/greenway/crossing-access.js';
import {school12Crossing} from '../streets/komsomolskaya/school-crossings.js';

const roadsideSign = (cityData, h, dir, advance, opposite = false) => {
    const {plan, land, touchRoad, occupied, registry, add} = cityData;
    const {r} = h;

    for (const shift of advance ? [46.94, 40.5, 53.42] : [h.run, 0.532, h.run + 1.184, -0.421]) {
        const at = h.d - dir * shift;

        let base = r,
            d = at,
            side = dir;

        if (d < 0 || d > r.length) {
            // many survey nodes split a pair of contiguous carriageway segments
            const q = plan.near(
                h.x - dir * h.s * shift,
                h.z + dir * h.c * shift,
                t => t !== r && t.name === r.name,
            );

            if (
                !q ||
                q.dist > (advance ? 2.84 : 0.732) ||
                Math.abs(q.s * h.s + q.c * h.c) < 0.913
            ) {
                continue;
            }

            base = q.road;
            ({d} = q);
            side = (q.s * h.s + q.c * h.c) * dir > 0 ? 1 : -1;

            if (base.oneWay && side < 0) {
                continue;
            }
        }

        if (
            advance &&
            (base.ridges?.some(other => other !== h && Math.abs(d - other.d) < 41.26) ||
                base.crosses.some(e => Math.abs(e.d - d) < 9 && e.node.edges.length > 2))
        ) {
            continue;
        }

        const extra = base.layBy?.(d, side) || 0;
        const stroiteley = h.r.id === 2222;

        if (extra > 0.3) {
            continue;
        }

        const verge = opposite
            ? -side * (base.half + base.walk + 0.38)
            : side * (base.half + (stroiteley ? 1.539 : 0.759));

        const p = base.at(d, verge);
        const b = rect(p.x, p.z, 0.093, 0.093, p.a);

        if (
            touchRoad(b) ||
            cityData.foot(p.x, p.z, 0.387) ||
            occupied(rect(b.x, b.z, 0.819, 0.741, p.a))
        ) {
            continue;
        }

        const a = side > 0 ? p.a : p.a + Math.PI;
        const y = land(p.x, p.z) + base.lift(d);

        const schoolApproach =
            h.r.id === 1830 && ((h.d < 400 && dir > 0) || (h.d > 550 && dir < 0));

        // на Гражданской перед Школьной две стойки с ограничением со стороны въезда
        const north = h.r.id === 2227 && h.d < 30;
        const south = h.r.id === 2233 && h.d < 48;
        const mainRoad = north && dir < 0 && !advance;
        const warningOnly = south && dir > 0;

        const lyceum = h.r.id === 1206;

        const fluorescent =
            lyceum ||
            h.id === 14_092_377_377 ||
            h.id === -23 ||
            h.r.id === 2236 ||
            schoolApproach ||
            stroiteley ||
            mainRoad ||
            (south && dir < 0);

        const half = fluorescent ? 0.456 : 0.376;
        const signTop = advance ? 3.873 : 2.868 + half;
        const high = mainRoad ? 4.297 : signTop;

        const approachLimit = stroiteley && (h.d < 245 ? dir > 0 : dir < 0);

        const schoolLimit =
            !advance &&
            ((h.id === 347_003_451 && dir < 0) ||
                (lyceum && (h.d < 320 ? dir > 0 : dir < 0)) ||
                schoolApproach ||
                approachLimit ||
                mainRoad ||
                (south && dir < 0));

        const low = advance ? 2.073 : 2.871 - half;
        const limitBoard = fluorescent && !stroiteley && !mainRoad && !lyceum;
        const limitBottom = limitBoard ? 1.442 : 1.797;

        const body = fixture(add(b, high, 'rail'), 'sign', y, {
            a,
            half: advance || mainRoad || warningOnly ? 0.494 : half,
            low: schoolLimit ? limitBottom : low,
            high,
            front: 0.103,
        });

        registry.add('humpSign', {
            x: p.x,
            z: p.z,
            a,
            y,
            body,
            advance,
            mainRoad,
            warningOnly,
            schoolLimit,
            limitBoard,
            fluorescent,
            slow: h.type === 0 || h.r.id === 2683,
        });

        return;
    }
};

// the coordinates in the supplement refer to the unmodified axes, in decimetres
export const prepareKorolyovSpeedBumps = cityData => {
    const {plan, land} = cityData;

    const grid = createSpatialBuckets(17),
        ridges = [];

    const install = (id, road, d, type) => {
        const p = road.at(d);
        const rubber = type === 0;
        const double = road.width > 6.2 || road.id === 928 || road.id === 931;

        let run;

        if (rubber) {
            run = double ? 0.462 : 0.259;
        } else if (type === 2) {
            run = 2.287;
        } else {
            run = road.rank > 1 ? 2.052 : 1.829;
        }

        let h;

        if (rubber) {
            h = double ? 0.061 : 0.051;
        } else {
            h = type === 2 ? 0.071 : 0.065;
        }

        let flat;

        if (rubber) {
            flat = 0;
        } else {
            flat = type === 2 ? 0.861 : 0.054;
        }

        let block;

        if (rubber) {
            block = double ? 0.49 : 0.503;
        } else {
            block = 0.419;
        }

        const room = road.half - (rubber ? 0.267 : 0.071);
        const half = rubber ? Math.floor(((room - 0.14) * 2) / block) * block * 0.5 + 0.14 : room;
        const top = road.lift(d);
        const s = Math.sin(p.a);
        const c = Math.cos(p.a);

        const getPace = () => {
            if (rubber) {
                return 4.897;
            }

            return road.rank > 1 ? 7.891 : 6.087;
        };

        const ridge = {
            x: p.x,
            z: p.z,
            a: p.a,
            s,
            c,
            d,
            r: road,
            id,
            top,
            h,
            type,
            run,
            flat,
            half,
            block,
            y: land(p.x, p.z) + top,
            pace: getPace(),
        };

        const pad = run + half + 7.61;
        grid.add(ridge, p.x, p.z, pad, pad);
        ridges.push(ridge);
        (road.ridges ??= []).push(ridge);
    };

    for (const [id, x, z, type] of getStreetDetails().calming) {
        // две резиновые полосы стоят по сторонам перехода к главному входу лицея № 4
        if (id === 346_991_026 || id === 798_505_065) {
            install(id, plan.roads[1206], id === 346_991_026 ? 347.724 : 290.387, 0);
            continue;
        }

        const q = plan.near(x * 0.1, z * 0.1);

        if (q && q.dist < 2) {
            install(id, q.road, q.d, q.road.id === 1830 || id === 7_973_477_605 ? 1 : type);
        }
    }

    // the city photographs give the street, not the survey chainage
    install(-1, plan.roads[2375], 132.646, 1);
    install(-2, plan.roads[2375], 235.11, 1);
    install(-3, plan.roads[1111], 58.801, 1);
    // west of the zebra at the Tarasovskaya 25 bus stops
    install(-4, plan.roads[1709], 343.467, 1);

    // modular black and yellow strip before the steps at the factory kitchen
    install(-5, plan.roads[326], 58.781, 0);
    // checkerboards on the two asphalt humps on Voroshilova
    install(-6, plan.roads[331], 69.327, 1);
    install(-7, plan.roads[331], 92.441, 1);
    // by the long entrance facade of Komitetsky Les 4
    install(-8, plan.roads[1135], 55.83, 1);
    // asphalt between the birches and the metal gates, then a rubber strip by the school
    install(-9, plan.roads[2318], 412.92, 1);
    install(-10, plan.roads[2318], 495.337, 0);

    // the two raised strips at the gates on Sovetskaya
    install(-11, plan.roads[2683], 906.126, 1);
    install(-12, plan.roads[2683], 993.832, 2);

    install(-13, plan.roads[861], FOREST_WALK_CROSSING - 12.914, 0);
    install(-14, plan.roads[771], school12Crossing - 12.916, 0);
    install(-15, plan.roads[771], 194.113, 1);
    install(-16, plan.roads[762], 219.416, 1);
    install(-17, plan.roads[762], 275.851, 1);
    // перед переходом к детской поликлинике на Карла Маркса
    install(-18, plan.roads[638], 106.393, 0);

    // на односторонней Кооперативной знаки стоят по обе стороны каждой неровности
    install(-19, plan.roads[2236], 247.892, 1);
    install(-20, plan.roads[2236], 339.236, 1);

    // вторая асфальтовая неровность у высотки со стороны Полевого
    install(-21, plan.roads[2222], 266.897, 1);

    // пологая асфальтовая неровность перед поворотом во 2-й Гражданский переулок
    install(-22, plan.roads[2233], 39.348, 1);

    // между домами 18 и 20 на Школьной, сразу за знаком «Дети»
    install(-23, plan.roads[2223], 219.916, 1);

    cityData.ridges = ridges;
    cityData.humpsAt = grid.at;

    cityData.tyreLift = (x, z, y) => {
        let rise = 0;

        for (const ridge of grid.at(x, z)) {
            if (Math.abs(ridge.y - y) > 1.63) {
                continue;
            }

            const dx = x - ridge.x,
                dz = z - ridge.z;

            const v = dx * ridge.s - dz * ridge.c;

            if (Math.abs(v) < ridge.run + 0.148) {
                rise = Math.max(rise, getRidgeHeight(ridge, dx * ridge.c + dz * ridge.s, v));
            }
        }

        return rise;
    };

    for (const h of ridges) {
        if (h.r.local || !h.r.rank) {
            continue;
        }

        for (const dir of h.r.oneWay ? [1] : [1, -1]) {
            const near = grid
                .at(h.x, h.z)
                .some(r => r !== h && (r.x - h.x) ** 2 + (r.z - h.z) ** 2 < 17 ** 2);

            roadsideSign(cityData, h, dir, false);

            if (h.r.id === 2236) {
                roadsideSign(cityData, h, dir, false, true);
            }

            const atShkolnaya =
                (h.r.id === 2227 && h.d < 30 && dir < 0) || h.id === -22 || h.id === -23;

            if (
                !near &&
                h.id !== -3 &&
                h.id !== 14_092_377_377 &&
                h.r.rank > 1 &&
                h.r.id !== 1830 &&
                h.r.id !== 1206 &&
                !atShkolnaya
            ) {
                roadsideSign(cityData, h, dir, true);
            }
        }
    }
};
