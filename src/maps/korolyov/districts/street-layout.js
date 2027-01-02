import {fixture, buildLightPost} from '../../../city/furniture/fixtures.js';
import {hasGrassVerge} from '../../../city/roads/grass-verges.js';
import {createSpatialBuckets} from '../../../city/roads/network.js';
import {rect, random, overlap} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {carLengths} from '../../../traffic/vehicles/passenger-cars.js';
import {isInsideFootprint} from '../buildings/footprint-geometry.js';
import {prepareKorolyovBuildings, getFootprintBounds} from '../buildings/footprints.js';
import {placeFuelStationVehicles} from '../buildings/fuel-stations/site-plan.js';
import {prepareStreetFrontages} from '../buildings/street-frontages.js';
import {prepareKorolyovPowerLines} from '../infrastructure/power-lines.js';
import {prepareCivicSites, createSiteFrame} from '../landmarks/site-frames.js';
import {prepareSportsGrounds} from '../landmarks/sports/grounds.js';
import {FOREST_WALK_CROSSING} from '../parks/greenway/crossing-access.js';
import {placeTerminalVehicles} from '../railway/bolshevo/forecourt/bus-terminal-plan.js';
import {placeMarketYardCars} from '../railway/bolshevo/forecourt/market-yard-plan.js';
import {placeBolshevoForecourtCars} from '../railway/bolshevo/forecourt/plan.js';
import {placeViaductParkingCars} from '../railway/bolshevo/forecourt/viaduct-parking-plan.js';
import {placeMarketParkingCars} from '../railway/bolshevo/market/parking-bays.js';
import {placeBolshevoMarketCars} from '../railway/bolshevo/north-market-plan.js';
import {parkEastCorner} from '../railway/bolshevo/school-quarter/east-corner-plan.js';
import {parkGrazhdanskayaCorner} from '../railway/bolshevo/school-quarter/grazhdanskaya-plan.js';
import {parkStreetGarages} from '../railway/bolshevo/school-quarter/street-plan.js';
import {parkSchoolYards} from '../railway/bolshevo/school-quarter/yard-plan.js';
import {parkBalconyLane} from '../railway/bolshevo/shkolnaya-east/balcony-lane-plan.js';
import {parkGarageCourt} from '../railway/bolshevo/shkolnaya-east/garage-court-plan.js';
import {parkSchoolBend} from '../railway/bolshevo/shkolnaya-east/school-bend-plan.js';
import {placeBolshevoCoaches} from '../railway/bolshevo/station-hall-plan.js';
import {
    prepareBolshevoViaductSupports,
    placeBolshevoViaductCars,
} from '../railway/bolshevo/viaduct-plan.js';
import {prepareRailCrossingGrounds} from '../railway/crossings/grounds.js';
import {placePodlipkiMinibuses} from '../railway/podlipki-dachnye/concourse-plan.js';
import {placePlatformCars} from '../railway/podlipki-dachnye/east-parking-plan.js';
import {placeCrossingCars} from '../railway/podlipki-dachnye/market-plan.js';
import {
    addForecourtCrossing,
    placeNorthMinibuses,
} from '../railway/podlipki-dachnye/north-forecourt-plan.js';
import {
    placeForecourtCars,
    addSouthForecourtCrossing,
} from '../railway/podlipki-dachnye/south-forecourt-plan.js';
import {prepareKorolyovRailNetwork} from '../railway/tracks/network.js';
import {prepareBolshevoApproaches} from '../roads/bolshevo-approaches.js';
import {prepareKorolyovBusRoutes} from '../roads/bus-routes.js';
import {prepareInterchangeApproaches} from '../roads/highway-interchanges.js';
import {isKerbReserved, placeAngledParkingSpaces} from '../roads/kerbside-parking.js';
import {isOboldinoRoad} from '../roads/oboldino.js';
import {
    addPedestrianCrossing,
    prepareCrossingMarkings,
    placeJunctionSigns,
} from '../roads/pedestrian-crossings.js';
import {isTorfTurn} from '../roads/settlement-turns.js';
import {prepareKorolyovSpeedBumps} from '../roads/speed-bumps.js';
import {placeLaneCars} from '../streets/1-y-grazhdansky/gardens-plan.js';
import {parkShkolnyCars, parkAlongPath} from '../streets/1-y-grazhdansky/shkolny-plan.js';
import {parkShkolnyYards} from '../streets/1-y-grazhdansky/shkolny-yards-plan.js';
import {placeWestApproachCars} from '../streets/bolshevskoe-shosse/west-approach-plan.js';
import {placeClinicYardCars} from '../streets/dzerzhinskogo/clinic-plan.js';
import {placeDzerzhinskogoCars} from '../streets/dzerzhinskogo/street-plan.js';
import {placeFrunzeCourtCars} from '../streets/frunze/historic-court/block-plan.js';
import {placeColonnadeCars} from '../streets/grabina/colonnades/grounds.js';
import {placeGrabinaCornerCars} from '../streets/grabina/corners-plan.js';
import {grabinaCrossings} from '../streets/grabina/crossings.js';
import {placeStationCars} from '../streets/grabina/fire-station/forecourt-plan.js';
import {placeGrabinaCourtCars} from '../streets/grabina/houses-13-17-plan.js';
import {placeStationLaneCars} from '../streets/grabina/station-lane/drive-plan.js';
import {placeFrameCars} from '../streets/grabina/station-lane/frame-plan.js';
import {placeGrabina8ACars} from '../streets/grabina/station-lane/house-8a-plan.js';
import {placeMasterCars} from '../streets/grabina/station-lane/master-plan.js';
import {placeStoreCars} from '../streets/grabina/station-lane/store-courts-plan.js';
import {placeGrabinaTowerCars} from '../streets/grabina/tower-courts-plan.js';
import {placeUyutCars} from '../streets/grabina/uyut/grounds.js';
import {placeIsaevaCoveredParking} from '../streets/isaeva/houses-2-10-plan.js';
import {placeCentralCourtCars} from '../streets/kalinina/central-courts/court-plan.js';
import {placeZaryaCars} from '../streets/kalinina/novaya-zarya-plan.js';
import {placeStationFlatsCars} from '../streets/kalinina/station-flats-plan.js';
import {placeKalininaYardCars} from '../streets/kalinina/yard-plan.js';
import {placeKaliningradskyPassageCars} from '../streets/kaliningradskaya/passage-plan.js';
import {placeMarksaCars} from '../streets/karla-marksa/brick-flats-plan.js';
import {placeClinicCars} from '../streets/karla-marksa/clinic/yard-plan.js';
import {placeCornerHouseCars} from '../streets/karla-marksa/historic-court/corner-yard.js';
import {placeHistoricCourtCars} from '../streets/karla-marksa/historic-court/garden-plan.js';
import {placeVillaCars} from '../streets/karla-marksa/historic-court/villa-plan.js';
import {placeGardenCars} from '../streets/karla-marksa/south-court/court-plan.js';
import {placePreschoolCars} from '../streets/karla-marksa/south-court/preschool-plan.js';
import {placeStationYardCars} from '../streets/karla-marksa/station-yard-plan.js';
import {placeKominternaCars} from '../streets/kominterna/house-17-plan.js';
import {parkBirchYardCars} from '../streets/komitetskaya/birch-yard/parking.js';
import {deltaOrigin} from '../streets/komitetskaya/garages/cooperatives-plan.js';
import {placeKomitetskaya3Cars} from '../streets/komitetskaya/house-3-plan.js';
import {placeKomitetskayaCourtCars} from '../streets/komitetskaya/houses-5-plan.js';
import {placeEnergyCars} from '../streets/komitetskaya/lyceum/energy-plan.js';
import {placeLyceumCars} from '../streets/komitetskaya/lyceum/school-plan.js';
import {parkCornerCars} from '../streets/komitetskaya/north-corner/parking.js';
import {addCornerCrossings} from '../streets/komitetskaya/north-corner/walks.js';
import {parkNorthCourtCars} from '../streets/komitetskaya/residential/north-parking.js';
import {parkSouthCourtCars} from '../streets/komitetskaya/residential/south-parking.js';
import {placeSidingVisitors} from '../streets/komitetskaya/sidings/rows-plan.js';
import {parkWorksVisitors} from '../streets/komitetskaya/sidings/works-plan.js';
import {placeGlobusParkingBays} from '../streets/kommunalnaya/globus-plan.js';
import {placeKomsomolskayaYardCars} from '../streets/komsomolskaya/garden-plan.js';
import {placeGymnasiumCars} from '../streets/komsomolskaya/gymnasium-plan.js';
import {placeKaruselCars} from '../streets/komsomolskaya/karusel-plan.js';
import {school12Crossing, gymnasiumCrossing} from '../streets/komsomolskaya/school-crossings.js';
import {placeKomsomolskayaCars} from '../streets/komsomolskaya/square-plan.js';
import {placeStroiteleyCars} from '../streets/kooperativny-proezd/apartment-courts-plan.js';
import {placeKooperativnayaCars} from '../streets/kooperativny-proezd/kooperativnaya-plan.js';
import {placeCentreCars} from '../streets/kooperativny-proezd/learning-centre-plan.js';
import {placePolevoyCars} from '../streets/kooperativny-proezd/polevoy-plan.js';
import {prepareKosmonavtovRoundaboutParking} from '../streets/kosmonavtov/public-spaces/roundabout-plan.js';
import {prepareKosmonavtov11Parking} from '../streets/kosmonavtov/residential/house-11-plan.js';
import {placeTsvetaevoyOfficeCars} from '../streets/mariny-tsvetaevoy/service-plan.js';
import {placeMoskovskayaServiceVans} from '../streets/moskovskaya/crossing-plan.js';
import {placeNesterenkoOfficeCars} from '../streets/nesterenko/office-plan.js';
import {placePostOfficeCars} from '../streets/pavlova/post-office-plan.js';
import {placeOverpassCourtCars} from '../streets/prospekt-korolyova/overpass-court-plan.js';
import {placeSidingCars} from '../streets/prospekt-korolyova/residential/siding-plan.js';
import {placeBrickRowCars} from '../streets/sadovaya/brick-row-plan.js';
import {placeSadovayaCars} from '../streets/sadovaya/courts-plan.js';
import {placeShopHouseCars, crossingByDixy} from '../streets/sadovaya/shop-house-plan.js';
import {placeCornerCars} from '../streets/sadovaya/trudovaya-corner-plan.js';
import {placeAmbulanceYardCars} from '../streets/stroiteley/ambulance-station-plan.js';
import {placeMatrosovaCars} from '../streets/stroiteley/matrosova-plan.js';
import {placeWestCars} from '../streets/stroiteley/west-courts-plan.js';
import {parkFirstYardCars} from '../streets/tikhomirovoy/first-yard/parking.js';
import {placeElaytParkedCars} from '../streets/tikhonravova/elayt-plan.js';
import {placeChamberCars} from '../streets/trudovaya/chamber-plan.js';
import {placeTrudovayaCars} from '../streets/trudovaya/houses-plan.js';
import {placeOgonyokCars, placeTrudovayaRoadCars} from '../streets/trudovaya/ogonyok-plan.js';
import {placeVestaCars} from '../streets/trudovaya/vesta-plan.js';
import {placeRailwayLaneCars} from '../streets/zheleznodorozhnaya/garage-plan.js';
import {placeRailway4Cars} from '../streets/zheleznodorozhnaya/station-houses-plan.js';
import {placeStationHotelCars} from '../streets/zheleznodorozhnaya/station-plan.js';
import {getLandIndex} from '../terrain/rasterization.js';

const {PI} = Math;

const idle = (x, z, a, y, side, k, code, seed) => ({
    x,
    z,
    a,
    y,
    side,
    k,
    code,
    seed,
    s: Math.sin(a),
    c: Math.cos(a),
});

const layout = cityData => {
    const {land, at, site, registry, solids, add, houseAt} = cityData;
    const roads = new WeakMap();

    const touchRoad = (b, skip) => {
        for (const seg of site.at(b.x, b.z)) {
            if (seg.path === skip) {
                continue;
            }

            if (Math.abs((b.layer || 0) - seg.p.lift) > 3.6) {
                continue;
            }

            let r = roads.get(seg);

            if (!r) {
                r = rect(
                    (seg.p.x + seg.q.x) * 0.5,
                    (seg.p.z + seg.q.z) * 0.5,
                    seg.path.width + 0.66,
                    seg.l + 0.452,
                    Math.atan2(seg.rx, -seg.rz),
                );

                roads.set(seg, r);
            }

            if ((r.x - b.x) ** 2 + (r.z - b.z) ** 2 > (r.r + b.r) ** 2) {
                continue;
            }

            if (overlap(r, b)) {
                return true;
            }
        }

        return false;
    };

    const occupied = (box, distance = 0.2, joining = false) => {
        if (houseAt(box.x, box.z, distance) || at(box.x, box.z) === 0) {
            return true;
        }

        for (const b of solids.at(box.x, box.z)) {
            if (joining && b.fence) {
                continue;
            }

            if (Math.abs((box.layer || 0) - (b.layer || 0)) > 3.64) {
                continue;
            }

            if ((b.x - box.x) ** 2 + (b.z - box.z) ** 2 > (box.r + b.r + 0.01) ** 2) {
                continue;
            }

            if (overlap(box, b)) {
                return true;
            }
        }

        return false;
    };

    cityData.rentals = [];

    const place = (code, p, side, k, seed, platform) => {
        const pole = platform?.single;

        let l = 0.27,
            w = 0.22;

        if (pole) {
            w = 0.189;
            l = 0.211;
        } else if (code === 'bus') {
            w = 1.91;
            l = 6.28;
        } else if (code === 'bench') {
            w = 0.837;
            l = 2.96;
        }

        const test = rect(p.x, p.z, w + 0.65, l + 0.71, p.a);

        if (touchRoad(test) || occupied(test)) {
            return false;
        }

        const y = land(p.x, p.z);
        const prop = idle(p.x, p.z, p.a, y, side, k, code, seed);

        if (platform) {
            prop.stop = platform.name;
            prop.platform = platform;
        }

        registry.add('street', prop);
        const length = platform && !pole ? platform.span * 2 + 0.117 : l;

        const body = add(rect(p.x, p.z, w, length, p.a), code === 'bench' ? 1 : 3.1, 'rail');

        if (pole || code === 'sign' || code === 'bench') {
            prop.body = fixture(body, pole ? 'stop' : code, y);
        }

        if (code === 'bench') {
            body.back = side;
        }

        if (code === 'sign') {
            const half = k % 3 === 0 ? 0.415 : 0.39;

            body.board = {
                a: p.a + (side > 0 ? 0 : PI),
                half,
                low: 2.964 - half,
                high: 2.964 + half,
                front: 0.09,
            };
        }

        if (pole) {
            body.board = {
                a: p.a + side * PI * 0.5,
                half: 0.737,
                low: 2.073,
                high: 2.365,
                front: 0.08,
            };
        }

        if (
            (code === 'bus' && !pole && platform.canParkScooters && k % 3 === 0) ||
            (code === 'bench' && k % 7 === 1)
        ) {
            cityData.rentals.push(prop);
        }

        if (platform?.bin) {
            const size = platform.span + 0.634;
            const reach = seed > 0.416 ? 0.784 : -0.317;
            const x = p.x - side * (prop.s * size + prop.c * reach);
            const z = p.z + side * (prop.c * size - prop.s * reach);
            prop.litter = fixture(add(rect(x, z, 0.332, 0.437, p.a), 1.011, 'rail'), 'bin', y);
        }

        return true;
    };

    Object.assign(cityData, {touchRoad, occupied, place});
};

const bridges = cityData => {
    const {plan, land, add, registry, touchRoad} = cityData;

    for (const road of plan.roads) {
        if (
            road.bolshevo ||
            road.retaining ||
            road.diversion ||
            (!road.slopes && !road.rim && !road.turnback)
        ) {
            continue;
        }

        for (let i = 1; i < road.rows.length; i++) {
            const p = road.rows[i - 1],
                q = road.rows[i];

            const d = (p.d + q.d) * 0.5,
                mid = (p.lift + q.lift) * 0.5;

            if (mid < 0.644 && !road.bridge && !road.rim && !road.turnback) {
                continue;
            }

            if (road.crosses.some(e => Math.abs(e.d - d) < 5.4 && e.node.edges.length > 2)) {
                continue;
            }

            for (const side of [-1, 1]) {
                if (
                    road.shoulders?.some(
                        bay => bay.stop && side === bay.side && p.d < bay.end && q.d > bay.start,
                    )
                ) {
                    continue;
                }

                let footpathOffset;

                if (road.id === 2707) {
                    footpathOffset = 0.123;
                } else {
                    footpathOffset = road.walk > 0.6 ? 0.73 : 0.256;
                }

                const u = (road.half + footpathOffset) * side;

                const start = road.merge ? u + side * road.layBy(p.d) : u;
                const end = road.merge ? u + side * road.layBy(q.d) : u;
                const x1 = p.x + p.c * start;
                const z1 = p.z + p.s * start;
                const x2 = q.x + q.c * end;
                const z2 = q.z + q.s * end;

                const a = Math.atan2(x2 - x1, z1 - z2),
                    len = Math.hypot(x1 - x2, z1 - z2);

                if (len < 0.2) {
                    continue;
                }

                const y1 = land(x1, z1) + p.lift,
                    y2 = land(x2, z2) + q.lift;

                const b = rect((x1 + x2) * 0.5, (z1 + z2) * 0.5, 0.293, len + 0.109, a);
                b.layer = mid;

                if (road.id !== 2707 && touchRoad(b, road)) {
                    continue;
                }

                add(b, road.id === 2707 ? 0.82 : 1.08, 'rail');

                if (road.id === 2707 || road.id === 2851) {
                    continue;
                }

                registry.add('barrier', {
                    x: b.x,
                    z: b.z,
                    y: (y1 + y2) * 0.5,
                    side,
                    a,
                    c: b.c,
                    s: b.s,
                    len,
                    wall: mid > 1.82 && road.id !== 2663 && road.id !== 2717,
                    pitch: Math.atan((y2 - y1) / len),
                });
            }
        }
    }
};

const junctions = (cityData, rnd) => {
    const {plan, registry, land, occupied, touchRoad, add} = cityData;
    const lights = new Set();
    const crossings = [];
    const trafficSigns = [];
    const stops = [];
    const paint = [];
    let k = 0;
    cityData.boarding = [];

    for (const [item, [kind, u, v]] of plan.furniture.entries()) {
        // у поликлиники и со стороны Лесной отмечены пересечения тротуара с проездами без зебры
        if (kind > 3 || item === 201 || item === 204) {
            continue;
        }

        if (kind === 3) {
            const platform = plan.platforms.get(item);

            if (!platform) {
                continue;
            }

            const {loc, side, name} = platform;

            if (cityData.place('bus', loc, side, k++, rnd(), platform)) {
                stops.push({x: loc.x, z: loc.z, name});
                cityData.boarding.push(platform);
            }

            continue;
        }

        const x = u * 0.1,
            z = v * 0.1;

        const found = plan.near(
            x,
            z,
            road => !road.local && road.rank > 0 && !road.rim && !road.link,
        );

        if (!found || found.dist > 16) {
            continue;
        }

        const {road, d} = found;

        if (
            kind === 2 &&
            found.dist < road.half + 0.53 &&
            !paint.some(p => (p.x - found.x) ** 2 + (p.z - found.z) ** 2 < 6.2 ** 2)
        ) {
            paint.push({x: found.x, z: found.z, r: road, d, item});
        }

        if (kind !== 1) {
            continue;
        }

        let best = 36,
            center;

        for (const j of road.crosses) {
            if (j.node.edges.length < 3 || j.node.edges.filter(e => e.road.rank > 0).length < 3) {
                continue;
            }

            const diff = Math.abs(j.d - d);

            if (diff < best) {
                best = diff;
                center = j.node;
            }
        }

        if (!center || lights.has(center)) {
            continue;
        }

        lights.add(center);

        const index = lights.size,
            ref = found.a;

        for (const outward of center.edges) {
            const entry = outward.reverse,
                {road: entryRoad, dir} = entry;

            if (entry.wrongWay || entryRoad.local || entry.length < 22) {
                continue;
            }

            const campus = entryRoad.id === 336;
            const island = item === 117;

            let reach;

            if (island) {
                if (entryRoad.id === 521) {
                    reach = dir > 0 ? 10.37 : 21.607;
                } else {
                    reach = entryRoad.id === 436 ? 16.117 : 15.118;
                }
            } else if (entryRoad.id === 2157) {
                reach = 28.153;
            } else {
                reach = campus ? 2.74 : (center.reach ?? center.max + 5.73);
            }

            const p = entryRoad.at(entry.end - reach * dir, (entryRoad.half + 0.972) * dir);
            let phase;

            if (entryRoad.id === 2140) {
                phase = 1;
            } else {
                phase = Math.abs(Math.cos(p.a - ref)) > 0.681 ? 0 : 1;
            }

            const b = rect(p.x, p.z, 0.356, 0.368, p.a);

            if (touchRoad(b) || occupied(b)) {
                continue;
            }

            const arm =
                campus || entryRoad.id === 2157 || (island && entryRoad.id === 521 && dir > 0)
                    ? entryRoad.half + 0.952
                    : 0;

            let poleHeight;

            if (arm) {
                poleHeight = 8.633;
            } else {
                poleHeight = entryRoad.id === 637 ? 5.793 : 5.51;
            }

            add(b, poleHeight, 'rail');

            const next = center.edges.find(
                e => e.road.ni && !e.wrongWay && e.road.ni !== entryRoad.ni,
            );

            const getPhase = () => {
                if (island) {
                    return entryRoad.id === 521 ? 1 : 0;
                }

                return entry.phase ?? phase;
            };

            const signal = {
                ...p,
                entry,
                arm,
                yieldSign: entryRoad.id === 637,
                priority: island,
                phase: getPhase(),
                index: island ? 196 : (entry.control ?? index),
                side: dir,
                large:
                    entryRoad.lanes >= 3 &&
                    Boolean(next) &&
                    entryRoad.id !== 580 &&
                    entryRoad.id !== 644,
                sign: next?.road.id,
                y: land(p.x, p.z) + entryRoad.lift(p.d),
            };

            registry.add('signal', signal);
            trafficSigns.push(signal);
        }
    }

    // add the fourth arm of the divided crossing even if the survey only marks three heads
    for (const entry of plan.links) {
        if (!entry.control || trafficSigns.some(s => s.entry === entry)) {
            continue;
        }

        const {road: r, dir} = entry;

        for (const delta of [11.578, 15.322, 18.792, 22.664, 24.922]) {
            const p = r.at(entry.end - delta * dir, dir * (r.half + 0.916));
            const q = rect(p.x, p.z, 0.356, 0.368, p.a);

            if (touchRoad(q) || occupied(q)) {
                continue;
            }

            add(q, 5.51, 'rail');

            const signal = {
                ...p,
                entry,
                phase: entry.phase,
                index: entry.control,
                side: dir,
                large: true,
                sign: entry.exits.find(e => e.road.ni !== r.ni)?.road.id,
                y: land(p.x, p.z) + r.lift(p.d),
            };

            registry.add('signal', signal);
            trafficSigns.push(signal);
            break;
        }
    }

    // signal heads take precedence over separate crossing posts on the same approach
    addCornerCrossings(plan.roads[1285], crossings);
    addPedestrianCrossing(cityData, crossings, plan.roads[151], 349.46);
    addPedestrianCrossing(cityData, crossings, plan.roads[152], 329.86);
    addPedestrianCrossing(cityData, crossings, plan.roads[157], 5.779);
    addPedestrianCrossing(cityData, crossings, plan.roads[331], 116.354);
    addPedestrianCrossing(cityData, crossings, plan.roads[2687], 113.856);
    addPedestrianCrossing(cityData, crossings, plan.roads[2780], 133.918);
    addPedestrianCrossing(cityData, crossings, plan.roads[2780], 12.739);
    addPedestrianCrossing(cityData, crossings, plan.roads[2683], 612.612);
    addPedestrianCrossing(cityData, crossings, plan.roads[2683], 679.173);
    addPedestrianCrossing(cityData, crossings, plan.roads[2683], 993.832);
    addPedestrianCrossing(cityData, crossings, plan.roads[2731], 18.927);

    // narrow drives on the school block have their own painted crossings
    for (const [id, d] of [
        [3088, 5.27],
        [3087, 5.919],
        [3093, 13.314],
        [3098, 16.001],
        [3101, 16.202],
    ]) {
        addPedestrianCrossing(cityData, crossings, plan.roads[id], d);
    }

    // a pedestrian crossing links the two boarding shelters on the north station lane
    addForecourtCrossing(cityData, crossings);
    addPedestrianCrossing(cityData, crossings, plan.roads[743], 6.629);
    // the public footpath next to the repair shop continues to the bridge stairs
    addPedestrianCrossing(cityData, crossings, plan.roads[2234], 450.204);
    addPedestrianCrossing(cityData, crossings, plan.roads[2629], 8.332);
    addPedestrianCrossing(cityData, crossings, plan.roads[861], FOREST_WALK_CROSSING);

    addPedestrianCrossing(cityData, crossings, plan.roads[762], crossingByDixy);
    addPedestrianCrossing(cityData, crossings, plan.roads[771], school12Crossing);
    addPedestrianCrossing(cityData, crossings, plan.roads[771], gymnasiumCrossing);

    addPedestrianCrossing(cityData, crossings, plan.roads[1212], 9.437, undefined, {
        stripeStep: 0.847,
    });

    // на Комитетской переходы ведут к лицею и к дорожке вдоль гаражей
    addPedestrianCrossing(cityData, crossings, plan.roads[1206], 319.727, undefined, {
        stripeStep: 0.927,
    });

    addPedestrianCrossing(cityData, crossings, plan.roads[1206], 447.512, undefined, {
        stripeStep: 0.932,
    });

    for (const d of grabinaCrossings) {
        addPedestrianCrossing(cityData, crossings, plan.roads[574], d, undefined, {yellow: true});
    }

    // на Строителей маячок у южной обочины, на Матросова стойки стоят по диагонали
    addPedestrianCrossing(cityData, crossings, plan.roads[2222], 246.516, undefined, {
        yellow: true,
        beaconSide: 1,
        stripeStep: 0.766,
    });

    addPedestrianCrossing(cityData, crossings, plan.roads[1831], 8.094, undefined, {
        yellow: true,
        staggered: true,
    });

    // на углу Школьной знаки приоритета стоят над указателями переходов
    addPedestrianCrossing(cityData, crossings, plan.roads[2302], 319.362, undefined, {
        giveWaySide: 1,
        stripeStep: 0.679,
    });

    addPedestrianCrossing(cityData, crossings, plan.roads[2233], 8.484, undefined, {
        prioritySide: -1,
        stripeStep: 0.935,
    });

    for (const {r, d, item} of paint) {
        if (item === 177) {
            addSouthForecourtCrossing(cityData, crossings);
        } else {
            addPedestrianCrossing(cityData, crossings, r, d, item);
        }
    }

    prepareCrossingMarkings(cityData, crossings, trafficSigns);
    Object.assign(cityData, {trafficSigns, crossings, stops});
};

const getRoadPositions = (road, campus) => {
    if (road.id === 521) {
        return [9.639, 46.883, 82.322];
    }

    if (campus) {
        return [15.976, 47.669, 77.136, 102.805, 129.751];
    }

    return road.id === 914 ? [30.182, 54, 93, 136, 172, 209, 246, 278, 313, 350.5, 389, 412] : null;
};

const getBuildingHeight = (classic, tallBow, road) => {
    if (classic) {
        return 5.76;
    }

    if (tallBow) {
        return 9.64;
    }

    if (road.rim) {
        return 11.2;
    }

    return road.rank > 1 ? 9.24 : 7.63;
};

const findDriveway = (road, side, d, clearance) =>
    road.driveways?.find(
        b => b.side === side && d >= b.start - clearance && d <= b.end + clearance,
    );

// slide a lamp to the nearest end of the dropped kerb without blocking a second exit
const clearDriveway = (cityData, road, side, p, vergeOffset) => {
    const drive = findDriveway(road, side, p.d, 0.72);

    if (!drive) {
        return p;
    }

    const ends = [drive.start - 1.11, drive.end + 1.11];

    if (p.d - drive.start > drive.end - p.d) {
        ends.reverse();
    }

    for (const d of ends) {
        if (
            d < 2 ||
            d > road.length - 2 ||
            Math.abs(d - p.d) > 8.62 ||
            findDriveway(road, side, d, 0.72) ||
            road.crosses.some(e => Math.abs(e.d - d) < e.node.max + 3.89)
        ) {
            continue;
        }

        const shift = road.layBy?.(d, side) || 0;
        const q = road.at(d, side * (road.half + shift + vergeOffset));

        if (!cityData.foot(q.x, q.z, 0.272)) {
            return q;
        }
    }

    return p;
};

const roadside = function* (cityData, rnd) {
    const {plan, land, registry, touchRoad, occupied, at, place, add} = cityData;
    const lamps = [];
    let k = 0;

    for (const section of plan.roads) {
        let road = section;

        if (road.id % 106 === 0) {
            yield;
        }

        road.noWalk =
            Boolean(road.gate) ||
            road.local ||
            road.walk < 1.38 ||
            road.rim ||
            road.slopes ||
            road.length < 38;

        if ((road.dirt && !road.gardenHalf) || (!road.rank && (!road.ni || road.length < 120))) {
            continue;
        }

        if (
            isOboldinoRoad(road.id) ||
            road.id === 2246 ||
            road.id === 2707 ||
            road.id === 2851 ||
            road.bolshevo ||
            road.diversion ||
            road.taper?.works
        ) {
            continue;
        }

        // на Дзержинского опоры стоят парами, с отступом от перекрёстков
        const pairedLights = road.id === 1830 || road.id === 2161;
        const wide = road.width > 10 || pairedLights;
        let spacing;

        if (road.rim) {
            spacing = 43;
        } else if (wide) {
            spacing = 39;
        } else {
            spacing = road.rank > 1 ? 31 : 54;
        }

        const campus = road.id === 333;

        if (road.id === 506 || road.id === 518) {
            continue;
        }

        let arcadeSide;

        if (road.id === 2662) {
            arcadeSide = [
                16.49, 49.172, 77.289, 104.316, 133.112, 164.934, 193.774, 238.216, 266.557,
                298.479, 333.447, 367.194, 397.221, 427.134, 464.779, 491.258,
            ];
        } else if (road.id === 2635) {
            arcadeSide = [14.758, 46.693, 76.224, 101.119, 131.942, 168.831, 194.467];
        } else if (road.id === 1526) {
            arcadeSide = [9.193, 37.78, 62.145, 91.341, 118.479, 146.724];
        } else if (road.id === 1488) {
            arcadeSide = [10.108, 34.214];
        } else if (road.id === 1485) {
            arcadeSide = [15.774, 46.337, 74.751];
        } else {
            arcadeSide = road.id === 1484 ? [12.497, 40.021, 69.649, 92.379] : null;
        }

        const along = arcadeSide || getRoadPositions(road, campus);

        const start = road.vergeStart ?? 0;
        const span = (road.vergeEnd ?? road.length) - start;
        const count = along?.length ?? Math.floor((span + 8) / spacing);

        if (road.id === 848) {
            const p = road.at(road.crossing.d + 2.768, road.half + 1.231);
            const b = rect(p.x, p.z, 0.377, 0.377, p.a);

            if (!touchRoad(b) && !occupied(b)) {
                const light = {...p, y: land(p.x, p.z), h: 9.46, side: 1, road};
                lamps.push(light);
                light.body = buildLightPost(add(b, light.h, 'rail'), light.y, light);
                registry.add('light', light);
            }
        }

        for (let j = 0; j < count; j++) {
            road = section;
            // the median opens up for the left turn to Kaliningradskiy proezd
            let d;

            if (road.id === 746 && j === 0) {
                d = 22.435;
            } else if (road.id === 749 && j === 3) {
                d = 197.349;
            } else if ((road.id === 746 && j === 1) || (road.id === 749 && j === 2)) {
                continue;
            } else if (road.id === 2222 && j === 1) {
                // опора на стороне стоянки у дома 3, до выезда со двора
                d = 67.258;
            } else if (road.id === 1178 && j === 0) {
                d = 13.187;
            } else if (along) {
                d = along[j];
            } else {
                d =
                    road.id === 982 && j === count - 1
                        ? 54.876
                        : start + ((j + 0.52) * span) / count;
            }

            if (d < 0 && section.vergeLead) {
                road = section.vergeLead;
                d += road.length;
            }

            if (road.id === 2244 && d < 126) {
                continue;
            }

            if (road.gate && Math.abs(d - road.gate.d) < road.gate.stop + 7.61) {
                continue;
            }

            const hasGardenVerge = road.noWalk && Boolean(road.gardenHalf);
            const clearance = hasGardenVerge || pairedLights ? road.vergeHalf : 0;

            const lightJunctions =
                road.id === 2302 || road.id === 2223 ? road.vergeJunctions : road.crosses;

            if (
                lightJunctions.some(b => Math.abs(d - b.d) < Math.max(b.node.max, clearance) + 3.89)
            ) {
                continue;
            }

            const useRight =
                (!along || campus) &&
                (road.oneWay || j % 2 !== 0) &&
                !(road.id === 2222 && j === 1);

            for (const side of wide ? [-1, 1] : [useRight ? 1 : -1]) {
                // the gate on Pushkinskaya has its own lights and an unobstructed path through the fence
                if (road.id === 1604 && d > 184 && d < 194) {
                    continue;
                }

                if (road.id === 521 && d > 75 && side > 0) {
                    continue;
                }

                if (
                    (road.id === 2181 && side === -1) ||
                    (side === 1 && (road.id === 2157 || road.id === 2180))
                ) {
                    continue;
                }

                if (
                    side > 0 &&
                    (road.id === 2266 ||
                        (road.id === 2267 && d < 62.5) ||
                        (road.id === 2268 && d > 211 && d < 325))
                ) {
                    continue;
                }

                const shift = road.layBy?.(d, side) || 0;
                const postOffice = road.id === 330 && d < 105 && side < 0;

                let vergeOffset;

                if (postOffice) {
                    vergeOffset = 2.36;
                } else if (campus) {
                    vergeOffset = 1.571;
                } else {
                    vergeOffset = road.bridge ? 0.54 : 0.89;
                }

                if (road.id === 59 && d > road.length - 59 && d < road.length - 18) {
                    vergeOffset = 2.75;
                }

                // leave the boarding pavement at Kosmonavtov 9 and the stadium signs clear
                let position = d;

                if (road.id === 2018 && side > 0 && Math.abs(d - 508) < 2) {
                    position += 6.156;
                } else if (road.id === 2683 && side < 0 && Math.abs(d - 824) < 2) {
                    position -= 3.155;
                } else if (road.id === 2269 && side < 0) {
                    // у станции опора стоит за отбойником между двумя автобусами
                    position = 16.445;
                    vergeOffset = 1.518;
                } else if (road.id === 2313 && side < 0 && Math.abs(d - 33.4) < 2) {
                    // у трансформаторной опора стоит за тротуаром
                    position = 78.853;
                    vergeOffset = 2.346;
                }

                const verge = (road.half + shift + vergeOffset) * side;
                let p = road.at(position, verge);

                if (!road.bridge && cityData.foot(p.x, p.z, 0.272)?.type === 3) {
                    const shifted = d < road.length * 0.5 ? d + 5.73 : d - 5.73;

                    if (road.crosses.some(e => Math.abs(e.d - shifted) < e.node.max + 3.89)) {
                        continue;
                    }

                    p = road.at(shifted, verge);

                    if (cityData.foot(p.x, p.z, 0.272)?.type === 3) {
                        continue;
                    }
                }

                p = clearDriveway(cityData, road, side, p, vergeOffset);
                const b = rect(p.x, p.z, 0.43, 0.43, p.a);
                b.layer = road.lift(p.d);

                if (
                    isTorfTurn(p.x, p.z) ||
                    ((road.id === 3083 || road.id === 3084) && cityData.foot(p.x, p.z, 0.395)) ||
                    touchRoad(b, road) ||
                    occupied(b)
                ) {
                    continue;
                }

                const central = p.x < 352 && p.x > -3661 && p.z < 221 && p.z > -1202;

                const tallBow =
                    road.id === 643 ||
                    road.id === 644 ||
                    road.id === 580 ||
                    road.id === 637 ||
                    road.id === 638;

                const classic =
                    !tallBow &&
                    !road.bridge &&
                    road.id !== 930 &&
                    road.id !== 377 &&
                    road.id !== 378 &&
                    road.rank >= 1 &&
                    central &&
                    /Циолковского|Терешковой|Калинина|Фрунзе|Октябрьск|Богомолова|Карла Маркса/.test(
                        road.name,
                    );

                const curved =
                    tallBow ||
                    (!classic &&
                        !road.rim &&
                        !road.bridge &&
                        /проспект Королёва|проспект Космонавтов|улица 50-летия ВЛКСМ/.test(
                            road.name,
                        ));

                const light = {
                    ...p,
                    curved,
                    concrete: campus || road.id === 638 || Boolean(arcadeSide),
                    twin: road.id === 439,
                    y: land(p.x, p.z) + b.layer,
                    h: getBuildingHeight(classic, tallBow, road),
                    classic,
                    side,
                    road,
                    water: false,
                };

                // bespoke street lighting replaces these posts along the station sidings
                const localLights =
                    (road.id === 746 && side < 0 && d < 65) ||
                    road.id === 592 ||
                    (road.id === 631 && side < 0) ||
                    (road.id === 2143 && side > 0) ||
                    road.id === 2147 ||
                    (road.id === 2234 && d > 441 && d < 631) ||
                    (road.id === 2302 && d > 53) ||
                    (road.id === 2233 && side > 0 && d < 56) ||
                    road.id === 2304 ||
                    (road.id === 2305 && d > 46) ||
                    (side > 0 && (road.id === 2267 || (road.id === 2268 && d < 83)));

                if (!localLights && !findDriveway(road, side, p.d, 0.72)) {
                    lamps.push(light);
                    light.body = buildLightPost(add(b, light.h, 'rail'), light.y, light);
                    registry.add('light', light);
                }

                // сохраняем выбор скамеек и знаков за пределами Гражданских переулков
                if (along || (road.noWalk && !hasGardenVerge) || (!central && rnd() < 0.59)) {
                    continue;
                }

                const next = d + (rnd() - 0.5) * 8;

                const q = road.at(
                    next,
                    side * (road.half + 3.149 + (road.layBy?.(next, side) || 0)),
                );

                if (at(q.x, q.z) === 1) {
                    continue;
                }

                const kind = rnd();
                const seed = rnd();
                const index = k++;

                // пропускаем бывшие места киосков, сохраняя порядок знаков и скамеек
                if (
                    hasGardenVerge ||
                    kind < 0.087 ||
                    road.gravelVerge?.(next, side) ||
                    (side > 0 &&
                        (road.id === 455 ||
                            road.id === 637 ||
                            road.id === 1112 ||
                            road.id === 1241 ||
                            road.id === 1202 ||
                            road.id === 1203 ||
                            road.id === 1219 ||
                            road.id === 2156)) ||
                    road.id === 930 ||
                    road.id === 640 ||
                    road.id === 1205 ||
                    road.id === 1229 ||
                    hasGrassVerge(road, side, next)
                ) {
                    continue;
                }

                if (
                    localLights ||
                    (side > 0 && road.id === 2234 && next > 308 && next < 410) ||
                    (side < 0 && road.id === 2302 && next > 14.328 && next < 57.828)
                ) {
                    continue;
                }

                if (
                    (road.id === 1830 && next > 319 && next < 470) ||
                    (road.id === 570 && side > 0 && next < 72) ||
                    (road.id === 1545 && next < 58) ||
                    (road.id === 764 && kind < 0.46) ||
                    (road.id === 439 && next < 93 && side < 0)
                ) {
                    continue;
                }

                if (road.id === 742 && side < 0 && next > 10.9 && next < 49.2) {
                    continue;
                }

                if (road.id === 588 || road.id === 633 || road.id === 634 || road.id === 635) {
                    continue;
                }

                const isSign = kind < 0.46;
                const reach = isSign ? 0 : 1.425;

                if (findDriveway(road, side, q.d, reach + 0.41)) {
                    continue;
                }

                let occupiedPath = false;

                for (let i = -1; i <= 1; i++) {
                    if (cityData.foot(q.x + i * reach * q.s, q.z - i * reach * q.c, 0.45)) {
                        occupiedPath = true;
                        break;
                    }
                }

                if (!occupiedPath) {
                    place(isSign ? 'sign' : 'bench', q, side, index, seed);
                }
            }
        }
    }

    cityData.lamps = lamps;
};

const parking = function* (cityData, rnd) {
    const {plan, add, occupied, registry, land, touchRoad, at, zones, foot, street, houseAt} =
        cityData;

    const bays = [];
    const court = createSpatialBuckets(19);
    const borders = [];
    const reserved = createSpatialBuckets(19);

    for (const {f: frame, half} of cityData.courtPads) {
        reserved.box(rect(...frame.at(0, 0.633), half * 2, 7.408, frame.a), 5);
    }

    for (const {box} of cityData.yardPaving) {
        reserved.box(box, 6);
    }

    // an address can be at the very end of a lane. Leave room beyond the stop for both bumpers
    const ends = createSpatialBuckets(23);

    for (const road of plan.roads) {
        if (road.local) {
            for (const entry of [road.crosses[0], road.crosses.at(-1)]) {
                if (entry.node.edges.length !== 1) {
                    continue;
                }

                const {x, z, a} = road.at(entry.d);
                ends.box(rect(x, z, road.width + 0.18, 5.121, a), 4);
            }
        }
    }

    let count = 0;

    const park = (
        x,
        z,
        a,
        kerb,
        base = kerb ? -0.04 : -0.08,
        marked = false,
        van = false,
        line = null,
        coach = false,
    ) => {
        const k = bays.length,
            kind = k % 3;

        const hasRoute = line !== null && line !== undefined;
        let width;

        if (coach) {
            width = 2.489;
        } else if (hasRoute) {
            width = 2.206;
        } else {
            width = van ? 2.057 : 1.843;
        }

        let length;

        if (coach) {
            length = 11.44;
        } else if (hasRoute) {
            length = 6.088;
        } else {
            length = van ? 6.17 : carLengths[kind];
        }

        if (at(x, z) === 0 || (kerb && foot(x, z, 0.38))) {
            return;
        }

        const test = marked
            ? rect(x, z, width + 0.128, length + 0.122, a)
            : rect(x, z, 2.284, 5.48, a);

        if (kerb && reserved.at(x, z).some(b => overlap(test, b))) {
            return;
        }

        if (!marked && x > -645 && x < -551 && z > -1345 && z < -1186) {
            const cover = plan.near(x, z, road => road.id === 2226 || road.id === 2237);

            if (cover && cover.dist < cover.road.half + 2.826) {
                return;
            }
        }

        if (!marked && ends.at(x, z).some(b => overlap(test, b))) {
            return;
        }

        if (occupied(test) || touchRoad(test)) {
            return;
        }

        const bay = rect(x, z, width, length, a);

        // a car can straddle the footway even when its centre is clear
        for (const p of cityData.paths.at(x, z)) {
            const dx = x - p.x,
                dz = z - p.z;

            const margin = Math.min(0.536, p.r);

            if (Math.abs(dx * p.c - dz * p.s) > bay.r + margin) {
                continue;
            }

            const t = dx * p.s + dz * p.c;

            if (t < -bay.r - margin || t > p.l + bay.r + margin) {
                continue;
            }

            const strip = {
                x: p.x + p.s * p.l * 0.5,
                z: p.z + p.c * p.l * 0.5,
                c: p.c,
                s: -p.s,
                w: 2 * margin,
                l: p.l + 2 * margin,
            };

            if (overlap(bay, strip)) {
                return;
            }
        }

        if (coach) {
            bay.coach = true;
        }

        if (van) {
            bay.van = true;
        }

        if (hasRoute) {
            bay.line = line;
        }

        const p = {x, z, a, k, bay, y: land(x, z), kerb};
        bay.parked = p;
        bay.stance = base;
        let parkingRadius;

        if (coach) {
            parkingRadius = 3.263;
        } else if (hasRoute) {
            parkingRadius = 2.847;
        } else {
            parkingRadius = van ? 2.65 : [1.482, 1.497, 1.704][kind];
        }

        add(bay, parkingRadius, 'car');
        registry.add('parked', p);
        bays.push(p);

        if (kerb) {
            court.box(test, 1);
        }
    };

    // skip paint at paths, oblique boundaries and driveways
    const border = (x, z, c, s, flip = 1) => {
        const dx = c * 1.49 * flip,
            dz = s * 1.49 * flip;

        const px = x + dx,
            pz = z + dz;

        if (street(px, pz, -0.014) || houseAt(px, pz, 0.45)) {
            return;
        }

        for (const dir of [-1, 1]) {
            const u = px + s * 2.418 * dir,
                v = pz - c * 2.418 * dir;

            if (at(u, v) !== 6 || street(u, v, 0.01) || foot(u, v, 0.041) || houseAt(u, v, 0.154)) {
                return;
            }
        }

        borders.push({x: px, z: pz, c, s});
    };

    const boundary = (b, loop) => {
        const {c, s, x, z} = b;
        const mapped = cityData.yardLots.find(p => (p.x - x) ** 2 + (p.z - z) ** 2 < 3.51 ** 2);

        const nx = Math.min(43, Math.floor(b.w / 2.98)),
            nz = Math.min(8, Math.floor(b.l / 7.31));

        for (let i = 0; i < nx; i++) {
            for (let j = 0; j < nz; j++) {
                const filled = rnd() >= 0.568;

                const u = (i + 0.5 - nx * 0.5) * 2.98,
                    v = (j + 0.5 - nz * 0.5) * 7.31;

                const a = x + c * u - s * v,
                    d = z + s * u + c * v;

                if (!isInsideFootprint(a, d, loop)) {
                    continue;
                }

                if (mapped) {
                    if (filled) {
                        rnd();
                        rnd();
                    }

                    continue;
                }

                if (!i || !isInsideFootprint(a - 2.98 * c, d - 2.98 * s, loop)) {
                    border(a, d, c, s, -1);
                }

                border(a, d, c, s);

                if (filled) {
                    park(a, d, b.a + (rnd() < 0.54 ? PI : 0) + 0.07 * (rnd() - 0.5), false);
                }
            }
        }

        // сохраняем порядок машин на остальных парковках при уточнении одного двора
        mapped?.placeCars?.(park);
    };

    for (const [kind, loop] of zones) {
        if (kind !== 6) {
            continue;
        }

        if (++count % 74 === 0) {
            yield;
        }

        const b = getFootprintBounds(loop);
        boundary(b, loop);
    }

    const kalininaSpaces = [];
    let sample = rnd;

    for (const road of plan.roads) {
        // keep the parking pattern beyond the former kindergarten loop independent of its length
        if (road.id === 812) {
            sample = random(1_539_387_411);
        }

        if (road.id === 2223 || road.id === 2233) {
            parkEastCorner(park, createSiteFrame, road.id);
        }

        if (road.id === 2223 || road.id === 2389) {
            parkGarageCourt(park, createSiteFrame, road.id);
        }

        // на повороте к 17А ставим машину во двор и не занимаем узкую обочину
        if (road.id === 2387) {
            parkSchoolBend(park, createSiteFrame);
            sample = random(3_603_370_338);
            continue;
        }

        // у рынка Болшево все места размечены, за выездом сохраняем порядок парковки
        if (road.id === 2273) {
            sample = random(1_283_427_685);
            continue;
        }

        if (road.id === 2302) {
            parkSchoolYards(park, createSiteFrame, true);
            parkGrazhdanskayaCorner(park, createSiteFrame);
        }

        // после двух грунтовых проездов у Школьного продолжаем прежний порядок парковки
        if (road.id === 2304) {
            parkShkolnyCars(park, createSiteFrame);
        }

        if (road.id === 2311) {
            parkAlongPath(park, createSiteFrame);
        }

        if (road.id === 2305) {
            sample = random(1_069_329_634);
        }

        if (road.id === 2312) {
            sample = random(2_925_593_231);
        }

        if (road.id % 276 === 0) {
            yield;
        }

        // сохраняем порядок парковки за пределами двора при изменении длины проезда
        const span = road.kerbLength ?? road.vergeEnd ?? road.length;

        if (
            (!road.local && road.rank > 2) ||
            road.gate ||
            road.slopes ||
            (road.dirt && road.id !== 2303) ||
            road.link ||
            road.id === 2246 ||
            // the lanes under the galleries and along the school have dedicated parking
            road.id === 3154 ||
            road.id === 3155 ||
            road.id === 3156 ||
            road.id === 3157 ||
            road.id === 3158 ||
            road.id === 3161 ||
            road.id === 3164 ||
            road.id === 3165 ||
            span < 24
        ) {
            continue;
        }

        let density;

        if (road.rank === 1) {
            density = 0.182;
        } else if (road.rank === 2) {
            density = 0.118;
        } else {
            density = road.local ? 0.084 : 0.022;
        }

        // одно прежнее место у бордюра входит в ряд напротив дома 3
        if (road.id === 643) {
            placeAngledParkingSpaces([road], (...space) => kalininaSpaces.push(space), borders);

            if (kalininaSpaces.length > 0) {
                park(...kalininaSpaces.pop());
            }
        }

        if (road.id === 642 || road.id === 655) {
            placeCentralCourtCars(park, createSiteFrame, road.id);

            if (road.id === 655) {
                placeGardenCars(park, createSiteFrame, true);
            }
        }

        if (road.id === 673) {
            placeKalininaYardCars(park, createSiteFrame, true);
        }

        if (road.id === 683) {
            placeVillaCars(park, createSiteFrame, true);
            placeCornerHouseCars(park, createSiteFrame, true);
        }

        if (road.id === 743) {
            placeStoreCars(cityData, park, true);
        }

        // одно прежнее место у обочины оставляем у металлической ограды напротив гаражей
        if (road.id === 1217) {
            parkWorksVisitors(park, createSiteFrame, true);
        }

        if (road.id === 2305) {
            placeLaneCars(park, road);
        }

        if (road.id === 747) {
            placeColonnadeCars(cityData, park, createSiteFrame, road.id);
        }

        for (let d = (road.vergeStart ?? 0) + 8.33 + sample() * 8.2; d < span - 7; d += 8.33) {
            if (
                sample() > density ||
                (road.vergeJunctions ?? road.crosses).some(
                    j => Math.abs(j.d - d) < j.node.max + 4.3,
                )
            ) {
                continue;
            }

            const side = sample() < 0.5 ? 1 : -1;
            const p = (road.vergeAt ?? road.at)(d, ((road.vergeHalf ?? road.half) + 1.628) * side);
            const type = road.vergeCover?.get(getLandIndex(p.x, p.z)) ?? at(p.x, p.z);

            if (type !== 12 && type !== 13 && type !== 6 && type !== 11 && type !== 10) {
                continue;
            }

            const yaw = p.a + (side < 0 && !road.oneWay ? PI : 0) + (sample() - 0.5) * 0.032;

            if (d < 0 || hasGrassVerge(road, side, d - 2.7, d + 2.7)) {
                continue;
            }

            if (
                road.shoulders?.some(b => b.side === side && d >= b.start - 2.7 && d < b.end + 2.7)
            ) {
                continue;
            }

            if (findDriveway(road, side, d, 2.74)) {
                continue;
            }

            // leave a turning area at the end of a two-way street
            if (
                !road.oneWay &&
                !road.local &&
                road.crosses.some(
                    e =>
                        Math.abs(e.d - d) < 12.63 &&
                        e.node.edges.every(
                            a => a.road.local || (a.road === road && a.dir * (d - e.d) > 0),
                        ),
                )
            ) {
                continue;
            }

            if (d > road.length) {
                continue;
            }

            if (isKerbReserved(road.id, side, d)) {
                continue;
            }

            park(p.x, p.z, yaw, true, road.walk > 1.412 ? 0.073 : -0.041);
        }

        // два прежних места у дома 32 теперь входят в парковочные карманы
        if (road.id === 1282 || road.id === 1283) {
            parkSouthCourtCars(park, createSiteFrame, road.id);
        }

        if (road.id === 1274) {
            parkBirchYardCars(park, createSiteFrame, true);
        }

        if (road.id === 1275) {
            parkFirstYardCars(park, createSiteFrame, true);
        }

        if (road.id === 1291) {
            // место у дома 28 осталось в прежних координатах на новом покрытии
            park(-1020.291, -1693.741, 4.693629, false, -0.041, true);
        }

        if (road.id === 1287 || road.id === 1288) {
            parkNorthCourtCars(park, createSiteFrame, road.id);
        }

        if (road.id === 1830 || road.id === 2161) {
            placeDzerzhinskogoCars(park, createSiteFrame, road);
        }

        if (road.id === 2163) {
            placeWestCars(park, createSiteFrame, true);
        }

        if (road.id === 2209 || road.id === 2236) {
            placeKooperativnayaCars(park, createSiteFrame, road.id);
        }

        if (road.id === 2185 || road.id === 2196 || road.id === 2252) {
            placePolevoyCars(park, createSiteFrame, road.id);
        }

        // у гимназии переносим обе машины с обочин на парковку, сохраняя порядок остальных
        if (road.id === 2252) {
            placeStroiteleyCars(park, createSiteFrame, true);
        }

        // a former kerb space by the clinic now belongs to the courtyard row
        if (road.id === 575) {
            placeTrudovayaCars(cityData, park, createSiteFrame, true);
        }

        if (road.id === 621) {
            placePostOfficeCars(cityData, park, createSiteFrame, true);
        }

        if (road.id === 655) {
            placeMarksaCars(park, createSiteFrame, true);
        }

        if (road.id === 669 || road.id === 757) {
            placeClinicCars(park, createSiteFrame, road.id);
        }

        if (road.id === 777) {
            placeColonnadeCars(cityData, park, createSiteFrame, road.id);
            placeCornerCars(cityData, park, createSiteFrame, true);
        }

        if (road.id === 798) {
            placeKomitetskaya3Cars(cityData, park);
        }

        // the parking space on the railway side sits in a break between the two garage rows
        if (road.id === 803) {
            const f = createSiteFrame(...deltaOrigin);
            park(...f.at(2.943, 6.328), f.a + PI, false, -0.026, true);
        }
    }

    const row = (x, z, a, rowCount, seed) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        for (let i = 0; i < rowCount; i++) {
            const u = i * 2.98;

            const px = x + c * u,
                pz = z + s * u;

            if (!i) {
                border(px, pz, c, s, -1);
            }

            border(px, pz, c, s);

            if (seed.includes(i)) {
                park(px, pz, i % 2 ? a : a + PI, false);
            }
        }
    };

    row(167.6, -3415.3, 0.102, 11, [0, 3, 5, 6, 9]);
    row(164.8, -3387.2, 0.102, 7, [0, 1, 6]);
    row(168.6, -3378.7, 0.105, 6, [2, 4, 5]);

    for (const {f: frame, used, step, half} of cityData.courtPads) {
        court.box(rect(...frame.at(0, 0.633), half * 2, 7.408, frame.a), 1);

        for (let i = 0; i < used.length; i++) {
            if (!used[i]) {
                continue;
            }

            const x = (i + 0.5 - used.length * 0.5) * step + Math.sin(i + frame.a) * 0.072;
            const z = Math.cos(frame.x * 0.113 + i * 0.737) * 0.185;

            const a =
                frame.a +
                (Math.cos(frame.x + i) < 0.19 ? PI : 0) +
                0.062 * Math.sin(i * 1.793 + frame.z);

            park(...frame.at(x, z), a, false, -0.004, true);
        }
    }

    placeGlobusParkingBays(cityData, park, borders);
    placeSidingCars(cityData, park);

    placeAngledParkingSpaces(
        plan.roads.filter(road => road.shoulders && road.id !== 643 && road.id !== 638),
        park,
        borders,
    );

    placeTrudovayaRoadCars(cityData, park);
    placeKaliningradskyPassageCars(cityData, park);
    placeFuelStationVehicles(cityData, park);
    placePodlipkiMinibuses(cityData, park);
    placeWestApproachCars(cityData, park);
    placeElaytParkedCars(cityData, park);
    placeMoskovskayaServiceVans(cityData, park);
    placeBolshevoViaductCars(cityData, park);
    placeIsaevaCoveredParking(cityData, park);
    placeOverpassCourtCars(cityData, park);
    placeBolshevoCoaches(cityData, park);
    placeTsvetaevoyOfficeCars(cityData, park);
    prepareKosmonavtov11Parking(cityData, park);
    prepareKosmonavtovRoundaboutParking(cityData, park);
    placeBolshevoMarketCars(park);
    placeNesterenkoOfficeCars(cityData, park);
    placeKomitetskayaCourtCars(park);
    placeGrabinaCourtCars(park, createSiteFrame);
    placeGrabinaCornerCars(cityData, park, createSiteFrame);
    placeGrabinaTowerCars(park, createSiteFrame);
    placeKomsomolskayaCars(park, createSiteFrame);
    placeKomsomolskayaYardCars(park, createSiteFrame);
    placeGymnasiumCars(park, createSiteFrame);
    placeKaruselCars(cityData, park, createSiteFrame);
    placeSadovayaCars(cityData, park, createSiteFrame);
    placeShopHouseCars(cityData, park, createSiteFrame);
    placeBrickRowCars(cityData, park, createSiteFrame);
    placeCornerCars(cityData, park, createSiteFrame);
    placeTrudovayaCars(cityData, park, createSiteFrame);
    placeUyutCars(cityData, park, createSiteFrame);
    placeColonnadeCars(cityData, park, createSiteFrame);
    placePostOfficeCars(cityData, park, createSiteFrame);
    placeStationCars(cityData, park, createSiteFrame);
    placeStationLaneCars(cityData, park, createSiteFrame);
    placeChamberCars(park, createSiteFrame);
    placeVestaCars(cityData, park);
    placeOgonyokCars(cityData, park);
    placeNorthMinibuses(cityData, park);
    placePlatformCars(cityData, park);
    placeGrabina8ACars(cityData, park);
    placeFrameCars(cityData, park);
    placeMasterCars(cityData, park);
    placeStoreCars(cityData, park);
    placeForecourtCars(cityData, park);
    placeCrossingCars(park, createSiteFrame);
    placeStationFlatsCars(park, createSiteFrame);
    placeStationYardCars(park, createSiteFrame);

    for (const space of kalininaSpaces) {
        park(...space);
    }

    placeKalininaYardCars(park, createSiteFrame);
    placeZaryaCars(cityData, park, createSiteFrame);
    placeKominternaCars(cityData, park, createSiteFrame);
    placeCentralCourtCars(park, createSiteFrame);
    placeMarksaCars(park, createSiteFrame);
    placeAngledParkingSpaces([plan.roads[638]], park, borders);
    placeClinicCars(park, createSiteFrame);
    placeGardenCars(park, createSiteFrame);
    placePreschoolCars(park, createSiteFrame);
    placeHistoricCourtCars(park, createSiteFrame);
    placeVillaCars(park, createSiteFrame, false);
    placeCornerHouseCars(park, createSiteFrame);
    placeFrunzeCourtCars(park, createSiteFrame);
    placeBolshevoForecourtCars(park, createSiteFrame);
    placeStationHotelCars(park);
    placeRailwayLaneCars(park);
    placeCentreCars(cityData, park, createSiteFrame);
    placeRailway4Cars(cityData, park, createSiteFrame);
    placeStroiteleyCars(park, createSiteFrame);
    placePolevoyCars(park, createSiteFrame);
    placeKooperativnayaCars(park, createSiteFrame);
    placeWestCars(park, createSiteFrame);
    placeClinicYardCars(park, createSiteFrame);
    placeAmbulanceYardCars(park, createSiteFrame);
    placeMatrosovaCars(park, createSiteFrame);
    placeMarketYardCars(park, createSiteFrame);
    parkSchoolYards(park, createSiteFrame);
    parkStreetGarages(park, createSiteFrame);
    parkShkolnyYards(park, createSiteFrame);
    parkBalconyLane(park, createSiteFrame);
    placeViaductParkingCars(cityData, park, borders);
    placeTerminalVehicles(cityData, park);
    placeMarketParkingCars(park, borders);
    placeEnergyCars(park, createSiteFrame);
    placeLyceumCars(park, createSiteFrame);
    placeSidingVisitors(park, createSiteFrame);
    parkWorksVisitors(park, createSiteFrame);
    parkSouthCourtCars(park, createSiteFrame);
    parkNorthCourtCars(park, createSiteFrame);
    parkBirchYardCars(park, createSiteFrame);
    parkFirstYardCars(park, createSiteFrame);
    parkCornerCars(park, createSiteFrame);
    cityData.borders = borders;
    cityData.bays = bays;
    const {hard} = cityData;

    cityData.onParkingPad = (x, z) => {
        for (const b of court.at(x, z)) {
            const dx = x - b.x,
                dz = z - b.z;

            if (
                Math.abs(dx * b.c + dz * b.s) < Math.max(1.53, b.w * 0.5) &&
                Math.abs(dz * b.c - dx * b.s) < Math.max(3.4, b.l * 0.5)
            ) {
                return true;
            }
        }

        return false;
    };

    cityData.hard = (x, z) =>
        hard(x, z) || cityData.courtSurface(x, z) || cityData.onParkingPad(x, z);
};

export const prepareKorolyovDistricts = createStagedTask(function* () {
    const data = yield* prepareKorolyovBuildings.steps();
    const rnd = random(38_922);
    layout(data);
    prepareCivicSites(data);
    yield;
    prepareBolshevoApproaches(data);
    bridges(data);
    yield;
    prepareKorolyovRailNetwork(data);
    prepareRailCrossingGrounds(data);
    yield;
    prepareSportsGrounds(data);
    yield;
    junctions(data, rnd);
    placeJunctionSigns(data);
    prepareKorolyovPowerLines(data);
    prepareBolshevoViaductSupports(data, createSiteFrame);
    prepareInterchangeApproaches(data);
    yield;
    yield* prepareKorolyovBusRoutes(data);
    yield* prepareStreetFrontages(data);
    yield* roadside(data, rnd);
    yield* parking(data, rnd);
    yield;
    prepareKorolyovSpeedBumps(data);
    return data;
});
