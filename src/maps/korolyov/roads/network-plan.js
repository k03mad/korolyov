import roadData from '../../../../assets/maps/korolyov/roads.txt';
import {line, buildStreetGrid} from '../../../city/roads/network.js';
import {clamp} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {addNeighbourhoodShopPaths} from '../buildings/shops/neighbourhood-plan.js';
import {addShosseynayaMarketLane} from '../buildings/shops/trading-courts-plan.js';
import {getStreetDetails, getOrAddStreetNameIndex} from '../data/street-details.js';
import {addMillApproaches} from '../districts/pervomaysky/factory/approach.js';
import {addHospitalDrives} from '../districts/pervomaysky/hospital-plan.js';
import {addLapinoDrives} from '../districts/pervomaysky/lapino/estate-drives.js';
import {addManorPaths} from '../districts/pervomaysky/lapino/manor-plan.js';
import {addOldSchoolPaths} from '../districts/pervomaysky/lapino/school-yard.js';
import {addShkolnyDrives} from '../districts/pervomaysky/lapino/shkolny-drives.js';
import {addMillHouseDrives} from '../districts/pervomaysky/mill-houses-plan.js';
import {addRechnayaDrives} from '../districts/pervomaysky/rechnaya/junction.js';
import {addSchool2Paths} from '../districts/pervomaysky/school-2-plan.js';
import {addStadiumPaths} from '../districts/pervomaysky/stadium-plan.js';
import {addWorkersDrives} from '../districts/pervomaysky/workers-houses-plan.js';
import {addStationRoads} from '../districts/zagoryansky/station-roads.js';
import {prepareChaikinaWalkways} from '../parks/chaikina/layout.js';
import {shortenForestDrives} from '../parks/greenway/crossing-access.js';
import {addOuterCanalPaths} from '../parks/greenway/outer-paths.js';
import {adjustGreenwayWidths} from '../parks/greenway/path-plan.js';
import {addGreenwayTrails} from '../parks/greenway/trails-plan.js';
import {prepareRybkhozBanks} from '../parks/klyazma/rybkhoz.js';
import {addWakeParkPaths} from '../parks/klyazma/wake-park-plan.js';
import {adjustCosmonautGardenPaths} from '../parks/pokoriteley-kosmosa/garden-plan.js';
import {preparePondPaths} from '../parks/pond-paths.js';
import {prepareSamarovskoeWalkways} from '../parks/samarovskoe/layout.js';
import {prepareTenistyWalkways} from '../parks/tenisty/layout.js';
import {prepareTorfyankaPaths} from '../parks/torfyanka-plan.js';
import {prepareTsvetaevaWalkways} from '../parks/tsvetaeva/layout.js';
import {prepareVeteransGardenWalkways} from '../parks/veterans/grounds-plan.js';
import {prepareBruyWalkways} from '../parks/yubileyny/bruy-layout.js';
import {prepareCadetsWalkways} from '../parks/yubileyny/cadets-layout.js';
import {prepareOfficersWalkways} from '../parks/yubileyny/officers-layout.js';
import {preparePionerskayaWalkways} from '../parks/yubileyny/pionerskaya-layout.js';
import {alignBusTerminal} from '../railway/bolshevo/forecourt/bus-terminal-plan.js';
import {alignMarketYardLanes} from '../railway/bolshevo/forecourt/market-yard-plan.js';
import {alignBolshevoEntrancePaths} from '../railway/bolshevo/forecourt/plan.js';
import {alignViaductWalks} from '../railway/bolshevo/forecourt/viaduct-parking-plan.js';
import {alignMarketPassage} from '../railway/bolshevo/market/access-plan.js';
import {
    addBolshevoSchoolDrives,
    alignSchoolBend,
} from '../railway/bolshevo/school-quarter/approaches.js';
import {
    alignShkolnayaCorner,
    alignBolshevoVerges,
} from '../railway/bolshevo/station-square-plan.js';
import {addChelyuskinskayaPaths} from '../railway/chelyuskinskaya/approaches.js';
import {addRailwayApproaches} from '../railway/crossings/pedestrian-plan.js';
import {addPodlipkiStationApproaches} from '../railway/podlipki-dachnye/station-square-plan.js';
import {alignShkolnyCorner} from '../streets/1-y-grazhdansky/shkolny-plan.js';
import {
    addCampusRoads,
    addCampusDrives,
    addCampusPaths,
    addInstitutskayaCourts,
} from '../streets/2-ya-institutskaya/campus-roads.js';
import {adjustInstitutskaya26AAccess} from '../streets/2-ya-institutskaya/house-26a-plan.js';
import {addVlksmShopApproach} from '../streets/50-letiya-vlksm/north-plan.js';
import {adjustChaykovskogoJunction} from '../streets/chaykovskogo/pionerskaya-junction.js';
import {connectDzerzhinskogoYards} from '../streets/dzerzhinskogo/house-4a-plan.js';
import {
    alignDzerzhinskogoLanes,
    preserveDzerzhinskogoVerges,
} from '../streets/dzerzhinskogo/street-plan.js';
import {adjustFrunzeRoads} from '../streets/frunze/block-plan.js';
import {adjustGorkogoBankLane} from '../streets/gorkogo/market-plan.js';
import {addPionerAccessRoads} from '../streets/gorkogo/pioner-plan.js';
import {alignStationCourt} from '../streets/grabina/fire-station/forecourt-plan.js';
import {addStationLane} from '../streets/grabina/station-lane/drive-plan.js';
import {addGrabinaDrives} from '../streets/grabina/tower-drives.js';
import {adjustIsaevaDriveways} from '../streets/isaeva/houses-2-10-plan.js';
import {addCentralDrive} from '../streets/kalinina/central-courts/court-plan.js';
import {alignKalininaWalk} from '../streets/kalinina/house-3-plan.js';
import {alignZaryaAccess} from '../streets/kalinina/novaya-zarya-plan.js';
import {alignRoundCourt} from '../streets/kalinina/round-court-plan.js';
import {alignStationFlatsDrive} from '../streets/kalinina/station-flats-plan.js';
import {alignMarksaDrives} from '../streets/karla-marksa/brick-flats-plan.js';
import {alignClinicYard} from '../streets/karla-marksa/clinic/yard-plan.js';
import {alignHistoricCourt} from '../streets/karla-marksa/historic-court/lanes.js';
import {alignMarksaStreet} from '../streets/karla-marksa/north-plan.js';
import {alignGardenDrives} from '../streets/karla-marksa/south-court/court-plan.js';
import {alignGardenGate} from '../streets/karla-marksa/south-court/dachas-plan.js';
import {alignPreschoolParking} from '../streets/karla-marksa/south-court/preschool-plan.js';
import {alignStationYardPaths} from '../streets/karla-marksa/station-yard-plan.js';
import {alignKominterna17} from '../streets/kominterna/house-17-plan.js';
import {alignBirchWalks} from '../streets/komitetskaya/birch-yard/walks.js';
import {alignKomitetskayaCourt} from '../streets/komitetskaya/houses-5-plan.js';
import {alignLyceumBend, prepareLyceumRoad} from '../streets/komitetskaya/lyceum/approach.js';
import {alignCourtPaths} from '../streets/komitetskaya/residential/north-walks.js';
import {alignSidingPaths} from '../streets/komitetskaya/sidings/footpaths.js';
import {prepareKomitetskayaApproach} from '../streets/komitetskaya/sports/approach.js';
import {prepareKaruselDrive} from '../streets/komsomolskaya/karusel-drive.js';
import {prepareKomsomolskayaOval} from '../streets/komsomolskaya/oval-drives.js';
import {addStroiteleyCourts} from '../streets/kooperativny-proezd/apartment-courts-plan.js';
import {addTableTennisGardenPath} from '../streets/kosmonavtov/public-spaces/table-tennis-plan.js';
import {addNumberOneArcadePaths} from '../streets/kosmonavtov/residential/number-one-plan.js';
import {addPrestigeDriveway} from '../streets/kosmonavtov/retail/prestige/grounds.js';
import {adjustLermontovaRoads} from '../streets/lermontova/red-and-blue-towers-plan.js';
import {alignBerezkaPaths} from '../streets/lesnaya/berezka/walkways.js';
import {addLesnyePolyanyPaths} from '../streets/lesnye-polyany/terminal-plan.js';
import {adjustGoldenGatesRoads} from '../streets/pionerskaya/golden-gates-13-plan.js';
import {alignCanalFootway} from '../streets/prospekt-korolyova/residential/canal-houses-plan.js';
import {alignSadovayaShops} from '../streets/sadovaya/shop-house-plan.js';
import {addMarketWalks} from '../streets/sovetskaya/market-plan.js';
import {addServiceDrives} from '../streets/sovetskaya/service-plan.js';
import {alignMatrosovaPaths} from '../streets/stroiteley/matrosova-plan.js';
import {alignStroiteleyExit} from '../streets/stroiteley/west-courts-plan.js';
import {prepareSvobodnayaApproach} from '../streets/svobodnaya/approach.js';
import {alignFirstWalks} from '../streets/tikhomirovoy/first-yard/walks.js';
import {addChamberApproach} from '../streets/trudovaya/chamber-plan.js';
import {addOgonyokAisle} from '../streets/trudovaya/ogonyok-plots.js';
import {alignVestaLane} from '../streets/trudovaya/vesta-plan.js';
import {adjustHospitalDriveways} from '../streets/tsiolkovskogo/hospital-plan.js';
import {adjustHighwayCafeLanes} from '../streets/yaroslavskoe-shosse/drive-through-plan.js';
import {splitStationYardLane} from '../streets/zheleznodorozhnaya/station-houses-plan.js';

import {applyAqueductDetour} from './aqueduct/detour-plan.js';
import {prepareBusStopPlatforms} from './bus-platforms.js';
import {adjustDrivewayEnds} from './driveway-clearance.js';
import {prepareParkingLayBys} from './kerbside-parking.js';
import {prepareLaneArrows} from './lane-markings.js';
import {addOboldinoRoads, addOboldinoCourt} from './oboldino.js';
import {addSettlementTurns} from './settlement-turns.js';
import {adjustSlipRoadGeometry, configureSlipLaneTurns} from './slip-lanes.js';
import {addTarasovkaPaths} from './tarasovka.js';

// the low byte stores road flags, the remaining bits store the forward lane count
const ROAD_FLAGS = {
    ONE_WAY: 1,
    BRIDGE: 2,
    DIRT: 4,
    LINK: 8,
    CIRCLE: 16,
    DRIVEWAY: 32,
    ARCH: 64,
    TURNBACK: 128,
};

const denotation = (r, link, driveway) => {
    if (r === 4) {
        return 'Ярославское шоссе';
    }

    if (link) {
        return 'Съезд';
    }

    if (r >= 2) {
        return 'Городская дорога';
    }

    if (r) {
        return 'Проезд';
    }

    return driveway ? 'Подъезд к дому' : 'Дворовый проезд';
};

// short descriptions of the otherwise unnamed parts of the main approaches
const bearings = new Map();

for (const [name, ...ids] of [
    ['Калининградский проезд', 918],
    ['Болшевское шоссе', 633, 634],
    ['Подъезд к Торфопредприятию', 109],
    ['Лесной въезд', 3, 49, 55, 56, 58, 59, 861],
    ['Проезд у Лосиного острова', 60, 61, 74],
    ['Подъезд к Пионерской', 36, 37, 39, 44, 45, 46, 47, 249],
    ['Болшевский путепровод', 2226, 2237, 2263, 2264, 2274, 2298],
    ['Кооперативный проезд', 2252],
    ['Станционная площадь', 2273, 2285],
    ['1-й Гражданский переулок', 2312],
    ['Вдоль путепровода', 2266, 2267, 2268, 2269, 2270, 2271, 2297],
    ['Дублёр Ярославского шоссе', 1337, 1347],
    ['Тарасовская развязка', 1428, 1429],
    ['Подъезд к Валентиновке', 2371],
]) {
    for (const id of ids) {
        bearings.set(id, name);
    }
}

// interpolate the original way without moving the junctions or introducing loops
const centreline = (xy, stops, rank, twoWay) => {
    const anchors = [],
        rows = [];

    const n = xy.length / 2;

    const move = (x, z) => {
        const p = rows.at(-1);

        if (p) {
            const dx = x - p.x,
                dz = z - p.z;

            const count = Math.ceil(Math.hypot(dx, dz) / (rank > 1 ? 10 : 12));

            for (let j = 1; j < count; j++) {
                rows.push({x: p.x + (dx * j) / count, z: p.z + (dz * j) / count});
            }
        }

        const q = {x, z};
        rows.push(q);
        return q;
    };

    let k = 0;

    for (let i = 0; i < n; i++) {
        const x = xy[i * 2] / 10,
            z = xy[i * 2 + 1] / 10;

        if (i === stops[k]) {
            anchors.push(move(x, z));
            k++;
            continue;
        }

        const ax = xy[i * 2 - 2] / 10 - x,
            az = xy[i * 2 - 1] / 10 - z;

        const bx = xy[i * 2 + 2] / 10 - x,
            bz = xy[i * 2 + 3] / 10 - z;

        const a = Math.hypot(ax, az),
            b = Math.hypot(bx, bz);

        const bend = Math.acos(clamp(-(ax * bx + az * bz) / (a * b), -1, 1));

        if (bend < 0.108 || a < 0.91 || b < 0.91) {
            move(x, z);
            continue;
        }

        if (twoWay && bend > 0.278 && bend < 2.416) {
            // an inside lane can curl back on itself on short quadratic corners
            // approximate a circular centreline with room for two vans to pass
            const left = a * (i - 1 === stops[k - 1] ? 0.911 : 0.485),
                right = b * (i + 1 === stops[k] ? 0.911 : 0.485);

            const cut = Math.min(left, right, 8.732, 5.972 * Math.tan(bend * 0.5));
            const pull = 1 - (4 * Math.tan(bend * 0.25)) / (3 * Math.tan(bend * 0.5));
            const parts = Math.ceil(bend / 0.184);

            for (let j = 0; j <= parts; j++) {
                const t = j / parts;
                const u = 1 - t;
                const l = (u * u * (u + 3 * t * pull) * cut) / a;
                const r = (t * t * (t + 3 * u * pull) * cut) / b;
                move(x + l * ax + r * bx, z + l * az + r * bz);
            }

            continue;
        }

        const cut = Math.min(
            a * 0.39,
            b * 0.39,
            rank > 1 ? 7.68 : 4.7,
            (rank > 1 ? 1.49 : 0.939) / Math.sin(bend * 0.5),
        );

        const m = Math.max(2, Math.ceil(bend / 0.285));

        for (let j = 0; j <= m; j++) {
            const t = j / m;
            const l = ((1 - t) ** 2 * cut) / a;
            const r = (t * t * cut) / b;
            move(x + l * ax + r * bx, z + l * az + r * bz);
        }
    }

    // leave a short tangent on each arm of a right-angled junction
    if (twoWay) {
        const pinned = new Set(anchors);

        for (let i = rows.length - 2; i > 0; i--) {
            const p = rows[i];

            if (!pinned.has(p)) {
                continue;
            }

            const a = rows[i - 1],
                b = rows[i + 1];

            const dx = a.x - p.x,
                dz = a.z - p.z,
                ux = b.x - p.x,
                uz = b.z - p.z;

            const left = Math.hypot(dx, dz),
                right = Math.hypot(ux, uz);

            if (dx * ux + dz * uz < -0.914 * left * right) {
                continue;
            }

            if (right > 3.686) {
                rows.splice(i + 1, 0, {
                    x: p.x + (ux * 2.824) / right,
                    z: p.z + (uz * 2.824) / right,
                });
            }

            if (left > 3.686) {
                rows.splice(i, 0, {x: p.x + (dx * 2.824) / left, z: p.z + (dz * 2.824) / left});
            }
        }
    }

    const path = line(rows);
    path.marks = anchors;

    // a metre of lead in a tight bend mustn't dominate a longer adjacent segment
    for (let i = 1; i < rows.length - 1; i++) {
        const a = rows[i - 1];
        const p = rows[i];
        const b = rows[i + 1];
        const x = (p.x - a.x) / (p.d - a.d) + (b.x - p.x) / (b.d - p.d);
        const z = (p.z - a.z) / (p.d - a.d) + (b.z - p.z) / (b.d - p.d);
        const scale = 1 / Math.hypot(x, z);
        p.s = x * scale;
        p.c = -z * scale;
        p.a = Math.atan2(p.s, p.c);
    }

    return path;
};

// five playable turnarounds outside the city connect the cut ends of divided roads
// these are intentionally separate from the geographic extract
const turnarounds = links => {
    const closed = new Set();
    const sources = new Map();
    const sinks = new Map();

    for (const {4: flags, 5: xy, 6: posts} of links) {
        for (const k of posts) {
            const i = k * 2;
            const x = xy[i];
            const z = xy[i + 1];
            const name = x + 1e6 * z;

            if (!(flags & ROAD_FLAGS.ONE_WAY) || (i && i < xy.length - 2)) {
                closed.add(name);
                continue;
            }

            const dir = i ? 1 : -1;
            const a = Math.atan2(dir * (x - xy[i - dir * 2]), dir * (xy[i + 1 - dir * 2] - z));
            const here = i ? sinks : sources;

            if (!here.has(name)) {
                here.set(name, {x, z, a});
            }
        }
    }

    const starts = [];
    const turnbackFlags = ROAD_FLAGS.ONE_WAY | ROAD_FLAGS.LINK | ROAD_FLAGS.TURNBACK;

    for (const [key, p] of sources) {
        if (!closed.has(key) && !sinks.has(key)) {
            starts.push(p);
        }
    }

    for (const [key, p] of sinks) {
        if (closed.has(key) || sources.has(key)) {
            continue;
        }

        const dist = q => Math.hypot(q.x - p.x, q.z - p.z);
        starts.sort((a, b) => dist(a) - dist(b));
        const [q] = starts;

        if (!q || dist(q) > 1230) {
            continue;
        }

        starts.shift();
        const yaw = Math.atan2(Math.sin(p.a) - Math.sin(q.a), Math.cos(p.a) - Math.cos(q.a));
        const s = Math.sin(yaw);
        const c = Math.cos(yaw);
        const along = (q.x - p.x) * s - (q.z - p.z) * c;
        const across = (q.x - p.x) * c + (q.z - p.z) * s;
        const reach = 146 + Math.max(0, along);
        const xy = [p.x, p.z];

        for (let i = 0; i <= 18; i++) {
            const a = (i / 18) * Math.PI,
                l = reach + Math.abs(across) * 0.56 * Math.sin(a),
                r = across * 0.5 * (1 - Math.cos(a));

            xy.push(Math.round(p.x + s * l + c * r), Math.round(p.z - c * l + s * r));
        }

        xy.push(q.x, q.z);
        links.push([0, 2, 68, 1, turnbackFlags, xy, [0, xy.length / 2 - 1]]);
    }
};

// ease the lane lines and traffic into the one-lane connections at the edge
const tapers = plan => {
    for (const bend of plan.roads) {
        if (!bend.turnback) {
            continue;
        }

        for (const dir of [1, -1]) {
            const head = dir === 1 ? bend.crosses[0] : bend.crosses.at(-1);
            let road = head.node.edges.find(e => e.road !== bend)?.road;

            if (!road?.oneWay || road.lanes < 2) {
                continue;
            }

            const length = road.rim ? 97 : Math.min(road.length, road.lanes > 2 ? 74 : 58);
            let offset = 0;
            const group = {};

            while (offset < length && road) {
                road.taper = {dir, origin: offset + (dir === 1 ? road.length : 0), length, group};
                offset += road.length;

                if (offset >= length) {
                    break;
                }

                const adjacent = dir === 1 ? road.crosses[0] : road.crosses.at(-1);

                if (adjacent.node.edges.length !== 2) {
                    break;
                }

                const current = road;

                road = adjacent.node.edges.find(
                    e => e.road !== current && e.road.rim && e.road.oneWay,
                )?.road;
            }
        }
    }
};

export const prepareKorolyovRoadNetwork = createStagedTask(function* () {
    const {links, names, sides, furniture} = JSON.parse(roadData);
    addPodlipkiStationApproaches(links, sides);
    alignStationFlatsDrive(links);
    alignRoundCourt(links);
    alignZaryaAccess(links, sides);
    alignKominterna17(links);
    alignKalininaWalk(sides);
    alignStationYardPaths(sides);

    // дворовая петля обходит тротуары и крыльца Калинина, 4 и Коминтерна, 16
    const kalininaLane = links[673];
    const kalininaKerb = centreline(kalininaLane[5], kalininaLane[6], 0, false).length;
    kalininaLane[2] = 40;
    kalininaLane[5].splice(2, 2, -32_213, -11_117, -32_288, -10_428, -32_295, -10_415);
    kalininaLane[5].splice(-4, 2, -32_592, -10_487, -32_494, -11_154);
    kalininaLane[6] = [0, 4, 5, 8];

    sides[811][1].splice(
        2,
        4,
        -32_090,
        -10_335,
        -32_100,
        -10_374,
        -32_266,
        -10_394,
        -32_295,
        -10_415,
    );

    turnarounds(links);
    const connect = applyAqueductDetour(links, sides, furniture);
    connectDzerzhinskogoYards(links);
    adjustChaykovskogoJunction(links, sides, furniture);
    adjustLermontovaRoads(links, sides, furniture);
    adjustDrivewayEnds(links);

    // set the footpath behind the two rows of trees along Karla Marksa
    sides[828][1] = [
        -30_147, -7471, -30_159, -7399, -30_263, -6748, -30_244, -6700, -30_260, -6632, -30_368,
        -5952, -30_343, -5925, -30_410, -5391,
    ];

    addNumberOneArcadePaths(sides);
    adjustHospitalDriveways(links);
    addPionerAccessRoads(links, sides);
    addNeighbourhoodShopPaths(sides);
    adjustFrunzeRoads(links, sides);

    // one shared turn between the end walls of Grabina 17 and 19/1
    links[747][5][15] = -14_583;
    links[805][5][1] = -14_583;
    adjustInstitutskaya26AAccess(links);
    adjustGoldenGatesRoads(links);
    adjustGorkogoBankLane(links);
    alignShkolnayaCorner(links);
    alignBolshevoEntrancePaths(sides);
    alignViaductWalks(sides);
    adjustIsaevaDriveways(links, sides);

    // у Челюскинской оба кармана лежат на дублёрах между развилкой и слиянием с шоссе
    links[1330][6][1] = 6;
    links[1337][5].splice(0, 4, -33_040, -35_263, -33_226, -34_676, -33_335, -34_343);
    links[1337][6] = [0, 5, 6, 8, 10];
    links[1329][6][1] = 4;
    links[1347][5].splice(-2, 2, -32_945, -34_311, -32_914, -34_622, -32_808, -35_198);
    links[1347][6] = [0, 3, 4, 5, 6, 11];

    // на Строителей, 15А проезд заканчивается у ворот перед двором центра
    const centreKerb = centreline(links[2218][5], links[2218][6], 0, false).length;
    links[2218][5].splice(0, 2, -2856, -5723);

    // stop the driveway a car nose short of the closed garage shutter
    links[1814][5] = [-1123, 9237, -1175, 9231];
    links[1814][6] = [0, 1];
    // leave the stairs clear outside Vishnyovy Sad and pass the end of the long block to the east
    links[1498][5].splice(4, 4, -21_339, -26_130, -21_323, -26_406);
    links[1525][5].splice(14, 4, -16_123, -28_129, -16_199, -27_268);
    // keep clear of the narrow lattice mast at the end of Severnaya
    links[588][5].splice(0, 2, -34_002, -19_026);
    // clear the college corner and leave room to turn in front of the garage doors
    links[584][5].splice(2, 2, -33_363, -18_298);
    // the eastern cul-de-sac ends at the glass passage between the college wings
    links[584][5].splice(-2, 2, -32_778, -18_240);
    links[631][5].splice(0, 2, -33_932, -15_438);
    // a narrow bend between the entrance to 16А and the back of house 20А
    links[1193][5][2] = -11_145;
    // the one-way drive passes between the store and the pump islands
    links[1354][5].splice(2, 4, -25_236, -21_935, -25_372, -21_738);
    // the road divides into two lanes behind the globe, one for each exit
    links[381][2] = 81;
    links[381][3] = 2;
    links[382][2] = 51;
    links[378][2] = 49;

    // the two traces in front of the university overlap when given their full lane widths
    links[333][5].splice(
        2,
        2,
        -34_141,
        134,
        -33_800,
        177,
        -33_310,
        240,
        -33_180,
        262,
        -33_060,
        267,
    );

    links[333][6][1] = 6;
    links[336][5].splice(2, 4, -33_055, 214, -33_135, 181, -33_290, 143, -33_800, 76, -33_930, 60);
    links[336][6][1] = 6;
    alignBusTerminal(links, sides);
    alignMarketPassage(links, sides, ROAD_FLAGS.ONE_WAY);

    // a lawn and a double row of maples separate the campus path from the main road
    sides[508][1].splice(
        2,
        0,
        -34_185,
        230,
        -34_149,
        258,
        -34_120,
        268,
        -33_107,
        391,
        -33_009,
        388,
        -32_981,
        384,
    );

    adjustGreenwayWidths(sides);
    addVlksmShopApproach(sides);
    addTableTennisGardenPath(sides);
    adjustCosmonautGardenPaths(sides);

    for (const id of [1358, 1330, 1331, 1329, 1388, 1389]) {
        let widthScale;

        if (id === 1358) {
            widthScale = 1.994;
        } else {
            widthScale = id === 1388 ? 1.228 : 1.688;
        }

        sides[id][2] = widthScale;
    }

    // a narrow covered way now runs between the flower kiosk and the shopping gallery
    sides[1333][1].splice(2, 2, -17_024, -7518, -17_007, -7394, -17_004, -7329);
    sides[1333][2] = 0.929;
    // the platform is in front of the pharmacy, west of the marked crossing
    furniture[349] = [3, -17_300, -8024, 'проспект Королёва, 3'];

    furniture.push(
        // the marked crossing outside the chess club connects to the school walk
        [2, ...sides[1414][1].slice(0, 2)],
        // a zebra on the side street links the pavements at the twin crossing by house 18/6
        [2, -13_545, -8046],
        // pedestrian entrances at both ends of Papanin's park
        [2, -11_830, -20_921],
        [2, -12_445, -17_316],
        // two stops of route 19 in Yubileyny, on the way back to Podlipki
        [3, -14_790, -19_988, 'Пушкинская улица'],
        [3, -15_522, -23_209, 'Поликлиника'],
        [3, -1551, -16_034, 'Интернат'],
    );

    // keep the long right-bank path on dry land around the bend by Cherkizovo
    sides[1816][1].splice(
        2,
        2,
        -16_424,
        -49_551,
        -16_135,
        -49_737,
        -15_944,
        -49_849,
        -15_727,
        -50_045,
        -15_547,
        -50_208,
        -15_362,
        -50_481,
    );

    // reconnect the roads on both sides of the rails across the town boundary
    const accessStart = links.length;
    const {approaches} = getStreetDetails();
    links[2925][6].splice(-1, 0, 5);

    for (const [label, ...rest] of approaches.links) {
        links.push([getOrAddStreetNameIndex(names, label), ...rest]);
    }

    // a bollard separates the covered service passage through 30A from the shopping walk
    links.push([0, 0, 49, 1, 64, [-17_082, -25_658, -17_092, -25_490], [0, 1]]);
    // the entrance to the post office is just south of the yellow arcade on Pionerskaya
    links[1545][5].splice(8, 0, -15_109, -25_172);
    links[1545][6] = [0, 4, 7, 9];

    links.push([
        0,
        0,
        49,
        1,
        0,
        [
            -15_109, -25_172, -15_296, -25_186, -15_394, -25_192, -15_443, -25_211, -15_459,
            -25_240, -15_465, -25_301,
        ],
        [0, 5],
    ]);

    addPrestigeDriveway(links, sides);

    for (const id of [2058, 2059, 2063, 2067]) {
        links[id][0] = getOrAddStreetNameIndex(names, 'улица Горького');
    }

    for (const id of [2851, 2852, 2853]) {
        links[id][0] = links[2860][0];
    }

    links[2873][0] = getOrAddStreetNameIndex(names, 'Плотинная улица');

    // Strekalova starts at Kalinina and the bus bays stay on the station square
    for (const id of [648, 651, 661, 662]) {
        links[id][0] = links[746][0];
    }

    for (const id of [657, 658, 659, 660]) {
        links[id][0] = links[639][0];
    }

    // the canal road continues Proezd Tsiolkovskogo past the boulevard junction
    alignCanalFootway(sides);
    links[99][0] = links[98][0];
    links[844][0] = links[1045][0];
    links[899][0] = links[1045][0];
    links[1514][0] = links[1527][0];

    // two-way sections on Tsiolkovskogo and the stretch of Dzerzhinskogo south of Gorkogo
    for (const id of [580, 644, 692, 691, 754, 740, 1828]) {
        links[id][2] = 83;
        links[id][3] = 2;
        links[id][4] = (links[id][4] & 255) | 256;
    }

    // a broken centre stripe separates two running lanes between parking bays on Oktyabrskaya
    links[571][2] = 68;
    links[571][3] = 2;

    // pass clear of the school gym while keeping the junction by Tereshkovoy in place
    links[389][5].splice(
        4,
        4,
        -34_736,
        -4373,
        -34_820,
        -4366,
        -34_928,
        -4368,
        -35_053,
        -4374,
        -35_190,
        -4383,
    );

    links[389][6] = [0, 1, 6];
    adjustHighwayCafeLanes(links);
    prepareVeteransGardenWalkways(sides);
    addShosseynayaMarketLane(links);
    prepareTenistyWalkways(sides, furniture, links);
    prepareTsvetaevaWalkways(sides, furniture, links);
    prepareChaikinaWalkways(sides, furniture, links);
    preparePionerskayaWalkways(sides);
    prepareCadetsWalkways(sides);
    prepareOfficersWalkways(sides);
    prepareBruyWalkways(sides);
    prepareSamarovskoeWalkways(sides);
    alignCourtPaths(sides);
    alignBirchWalks(sides);
    alignFirstWalks(sides);
    prepareRybkhozBanks(sides, links);
    preparePondPaths(sides);
    prepareTorfyankaPaths(sides);

    // the bus stand crosses the north end of the square between the two halves of Pionerskaya
    links.push([
        links[1545][0],
        1,
        84,
        2,
        256,
        [
            ...links[1564][5].slice(-2),
            -14_952,
            -25_667,
            -14_864,
            -25_659,
            -14_435,
            -25_628,
            -14_324,
            -25_617,
            ...links[1565][5].slice(-2),
        ],
        [0, 5],
    ]);

    for (const id of [1548, 1550, 1565]) {
        links[id][0] = links[1545][0];
    }

    sides[1665] = [
        1,
        [-15_061, -25_713, -14_972, -25_745, -14_869, -25_751, -14_702, -25_738],
        0.805,
    ];

    sides[1692] = [
        1,
        [-14_702, -25_738, -14_618, -25_732, -14_378, -25_713, -14_199, -25_714],
        0.805,
    ];

    sides[1693] = [1, [-14_618, -25_732, -14_604, -25_798], 0.845];
    addWakeParkPaths(sides);
    addRailwayApproaches(sides);
    addSettlementTurns(links);
    furniture.push(...approaches.furniture, [2, -15_138, -24_825, '']);
    const institute = addCampusRoads(links, names);
    addCampusPaths(sides, furniture);
    addOboldinoRoads(links, names, sides, furniture);
    addCampusDrives(links, institute);
    addOboldinoCourt(links, sides, names);
    addInstitutskayaCourts(links);
    addTarasovkaPaths(sides);
    addLesnyePolyanyPaths(sides);
    addMarketWalks(sides, links);
    addServiceDrives(sides, links);
    addWorkersDrives(links, sides);
    addSchool2Paths(sides);
    addStadiumPaths(sides);
    addHospitalDrives(links, sides);
    addMillHouseDrives(links, sides);
    addLapinoDrives(links, sides);
    addOldSchoolPaths(sides);
    addManorPaths(sides);
    addShkolnyDrives(links, sides);
    addRechnayaDrives(links, sides);
    addMillApproaches(links, sides);
    addStationRoads(links, names, sides, furniture);
    shortenForestDrives(links);
    const greenwayTrails = addGreenwayTrails(sides);
    const outerCanalPaths = addOuterCanalPaths(sides);
    addChelyuskinskayaPaths(sides);
    prepareSvobodnayaApproach(links);
    prepareKomitetskayaApproach(links, sides, furniture);
    const lyceumVerge = centreline(links[1206][5], links[1206][6], 2, false);
    alignLyceumBend(links, sides, furniture);
    alignSidingPaths(sides);
    alignKomitetskayaCourt(links);
    addGrabinaDrives(links, sides);
    const fireKerb = [625, 626].map(id => centreline(links[id][5], links[id][6], 0, false).length);
    alignStationCourt(links);
    addStationLane(links, sides);
    addChamberApproach(links, sides);
    alignVestaLane(links);
    addOgonyokAisle(links);
    prepareKomsomolskayaOval(links, sides);
    alignSadovayaShops(sides);

    // there is a single unmarked carriageway in front of the entrances on Trudovaya
    links[575][2] = 57;
    links[575][3] = 1;

    // leave room under the colonnade and for the raised landing by the dental surgery
    const colonnadeKerb = centreline(links[767][5], links[767][6], 0, false);
    links[767][2] = 38;
    links[767][5].splice(4, 6, -29_952, -14_598, -29_952, -14_739, -30_475, -14_732);
    // the drive ends at the north corner of Pavlova 2, the post office faces a walk through the trees
    const postOfficeKerb = centreline(links[621][5], links[621][6], 0, false);
    links[621][5].splice(-2);
    links[621][6].pop();
    sides[767][1].splice(0, 2, -33_264, -14_647);
    prepareKaruselDrive(links);
    const courtKerb = centreline(links[642][5], links[642][6], 0, false).length;
    addCentralDrive(links);
    const marksaLanes = [655, 669, 678, 680, 681, 683, 684, 686, 687, 741, 757, 759];

    const marksaKerbs = marksaLanes.map(
        id => centreline(links[id][5], links[id][6], 0, false).length,
    );

    alignMarksaDrives(links);
    alignClinicYard(links, sides);
    alignGardenDrives(links);
    alignGardenGate(links);
    alignPreschoolParking(links);
    alignHistoricCourt(links, sides);
    const marksaVerge = links[638][2] * 0.05;
    alignMarksaStreet(links, sides);
    alignBerezkaPaths(sides);
    // на Гражданских переулках и у гостиницы встречные машины разъезжаются у въездов
    const laneVerges = new Map();

    for (const [id, width] of [
        [2304, 39],
        [2305, 44],
        [2308, 40],
        [2313, 38],
        [2389, 37],
        [2238, 46],
    ]) {
        laneVerges.set(id, links[id][2] * 0.05);
        links[id][2] = width;
        links[id][3] = 1;
    }

    // за 2-м Гражданским переулком идёт узкая асфальтовая дорога без разметки
    const railwayLane = links[2246];
    const railwayVerge = railwayLane[2] * 0.05;
    railwayLane[2] = 39;
    railwayLane[3] = 1;
    railwayLane[4] &= ~ROAD_FLAGS.DIRT;

    const stationAccess = centreline(links[2247][5], links[2247][6], 0, false);
    const stationGateLane = splitStationYardLane(links);
    const deliveryLane = centreline(links[2258][5], links[2258][6], 0, false);
    const courtStart = links.length;

    const westCourts = [2151, 2163].map(id => [
        id,
        centreline(links[id][5], links[id][6], 0, false),
    ]);

    const dzerzhinskogoVerges = alignDzerzhinskogoLanes(links);
    alignStroiteleyExit(links);
    alignMatrosovaPaths(sides);
    addStroiteleyCourts(links);
    alignMarketYardLanes(links);
    alignShkolnyCorner(links, sides, ROAD_FLAGS.DIRT);
    alignSchoolBend(links, sides);
    const [schoolVerge, eastVerge, dirtVerge] = addBolshevoSchoolDrives(links, ROAD_FLAGS.DIRT);
    const courtEnd = links.length;

    const streets = [];

    for (const [id, [ni, rank, w, lanes, flags, points, stops]] of links.entries()) {
        if (id % 115 === 0) {
            yield;
        }

        const oneWay = Boolean(flags & ROAD_FLAGS.ONE_WAY);
        const bridge = Boolean(flags & ROAD_FLAGS.BRIDGE);
        const dirt = Boolean(flags & ROAD_FLAGS.DIRT);
        const link = Boolean(flags & ROAD_FLAGS.LINK);
        const circle = Boolean(flags & ROAD_FLAGS.CIRCLE);
        const driveway = Boolean(flags & ROAD_FLAGS.DRIVEWAY);
        const arch = Boolean(flags & ROAD_FLAGS.ARCH);
        const turnback = Boolean(flags & ROAD_FLAGS.TURNBACK);
        const width = w * 0.1;
        const laneCount = oneWay ? lanes : Math.max(1, flags >> 8);
        const reverseCount = oneWay ? 0 : Math.max(1, lanes - laneCount);
        let stripeOffset;

        if (oneWay) {
            stripeOffset = 1;
        } else {
            stripeOffset = width < 10 ? 0.54 : 1.54;
        }

        const stripe = (width - stripeOffset) / lanes;
        const half = width * 0.5;

        let lane;

        if (oneWay) {
            lane = lanes % 2 ? 0 : stripe * 0.5;
        } else if (lanes === 1 || width < 5.7) {
            lane = 0;
        } else {
            lane = lanes % 2 ? stripe : stripe * 0.5;
        }

        const divide = oneWay || lanes === 1 ? null : stripe * (reverseCount - laneCount) * 0.5;
        const local = !rank || dirt || (width < 5.7 && !oneWay);

        let limit;

        if (turnback) {
            limit = 5.4;
        } else if (circle) {
            limit = 8.7;
        } else {
            limit = link ? 12.4 : [5, 9.81, 13.4, 15.2, 23.41][rank];
        }

        let cost;

        if (dirt) {
            cost = 3.9;
        } else {
            cost = driveway ? 4.52 : [2.91, 1.31, 1.05, 1, 0.95][rank];
        }

        const labelled = !ni && bearings.has(id);

        const name = turnback
            ? 'Разворот'
            : names[ni] || bearings.get(id) || denotation(rank, link, driveway);

        streets.push({
            ...centreline(
                points,
                stops,
                rank,
                rank === 1 && !oneWay && (!local || laneVerges.has(id)),
            ),
            name,
            id,
            ni,
            labelled,
            rank,
            width,
            half,
            local,
            dirt,
            lanes,
            laneCount,
            reverseCount,
            stripe,
            divide,
            lane,
            oneWay,
            bridge,
            turnback,
            limit,
            cost,
            rim: rank === 4,
            link,
            circle,
            arch,
            crosses: [],
        });
    }

    yield;

    for (const [id, axis] of westCourts) {
        streets[id].kerbLength = axis.length;
        streets[id].vergeAt = axis.at;
    }

    streets[2247].kerbLength = stationAccess.length;
    streets[2247].vergeAt = stationAccess.at;
    streets[stationGateLane].kerbLength = 0;
    streets[2258].kerbLength = deliveryLane.length;
    streets[2258].vergeAt = deliveryLane.at;

    for (let id = courtStart; id < courtEnd; id++) {
        streets[id].kerbLength = 0;
    }

    streets[767].kerbLength = colonnadeKerb.length;
    streets[621].kerbLength = postOfficeKerb.length;
    streets[673].kerbLength = kalininaKerb;
    streets[642].kerbLength = courtKerb;
    streets[2218].kerbLength = centreKerb;
    streets[2302].vergeHalf = schoolVerge;
    streets[2223].vergeHalf = eastVerge;
    streets[2303].vergeHalf = dirtVerge;
    streets[638].vergeHalf = marksaVerge;
    streets[2246].vergeHalf = railwayVerge;

    // границы садов лежат за травяной обочиной по обеим сторонам переулка
    for (const [id, half] of laneVerges) {
        streets[id].vergeHalf = half;
        streets[id].gardenHalf = half + 1.482;
    }

    // расстановка за пределами двора не зависит от ширины местных проездов
    for (const id of [683, 688, 689, 690, 723, 735, 741, 759, 760]) {
        streets[id].vergeHalf = 2.55;
    }

    for (const [i, id] of marksaLanes.entries()) {
        streets[id].kerbLength = marksaKerbs[i];
    }

    streets[625].kerbLength = fireKerb[0];
    streets[626].kerbLength = fireKerb[1];
    adjustSlipRoadGeometry(streets);
    connect(streets);
    const plan = buildStreetGrid(streets);
    alignBolshevoVerges(plan);
    prepareLyceumRoad(streets, lyceumVerge);
    preserveDzerzhinskogoVerges(streets, dzerzhinskogoVerges);
    plan.accessStart = accessStart;
    plan.accessEnd = accessStart + approaches.links.length;
    tapers(plan);
    prepareLaneArrows(plan);
    configureSlipLaneTurns(plan);
    prepareParkingLayBys(plan, sides);
    plan.platforms = prepareBusStopPlatforms(plan, sides, furniture);
    return {...plan, names, sides, furniture, greenwayTrails, outerCanalPaths, stationGateLane};
});
