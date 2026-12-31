import {buildStreetObstacles, createSpatialBuckets} from '../../city/roads/network.js';
import {createFeatureIndex} from '../../city/spatial-index.js';
import {createStreetScene} from '../../city/street-scene.js';
import {createCityLighting} from '../../engine/lighting/daylight.js';
import {createDamageSystem} from '../../physics/breakaway.js';
import {prepareCyclistRoutes} from '../../traffic/cyclists/routes.js';
import {createCyclists} from '../../traffic/cyclists/simulation.js';
import {createPedestrians} from '../../traffic/pedestrians/simulation.js';
import {createTraffic} from '../../traffic/simulation/traffic.js';
import {buildCommuterTrains} from '../../traffic/trains/rolling-stock.js';
import {createTrainSimulation} from '../../traffic/trains/simulation.js';

import {getDrivewayCeilingHeight, getOverheadCover} from './buildings/covered-driveways.js';
import {buildBuildings, prepareBuildingGeometry} from './buildings/standard-houses.js';
import {buildStreetDetails} from './buildings/street-scene.js';
import {getKorolyovMapChart} from './data/map-chart.js';
import {getCityGuide} from './data/visitor-guide.js';
import {buildKorolyovLandmarks} from './landmarks/site-registry.js';
import {paintSportsGrounds} from './landmarks/sports/grounds.js';
import {createRailwayTrackRenderer} from './railway/tracks.js';
import {getSafeDetourSpawn} from './roads/aqueduct/detour-plan.js';
import {buildRoads, prepareRoadGeometry} from './roads/surfaces.js';
import {buildTerrain} from './terrain/surface.js';
import {prepareCityData} from './terrain/vegetation.js';
import {getWaterCoverage} from './terrain/water-mask.js';

// prepare the city between garage frames
const prepareCitySteps = function* () {
    for (const _ of prepareCityData.steps()) {
        yield 0;
    }

    getCityGuide();
    const cityData = prepareCityData();

    for (const _ of prepareCyclistRoutes(cityData)) {
        yield 1;
    }

    for (const _ of prepareRoadGeometry.steps(cityData)) {
        yield 1;
    }

    for (const _ of prepareBuildingGeometry.steps(cityData)) {
        yield 2;
    }
};

const preparation = {steps: prepareCitySteps(), pending: false};

const advancePreparation = limit => {
    for (;;) {
        const step = preparation.steps.next();

        if (step.done) {
            preparation.steps = null;
            return 3;
        }

        if (performance.now() >= limit) {
            return step.value;
        }
    }
};

export const preloadCity = active => {
    if (!preparation.steps || preparation.pending || !globalThis.requestIdleCallback) {
        return;
    }

    preparation.pending = true;

    const tick = idle => {
        if (!active() || !preparation.steps) {
            preparation.pending = false;
            return;
        }

        const spare = idle.timeRemaining();

        if (spare > 6 && !document.hidden) {
            advancePreparation(performance.now() + Math.min(5, spare - 4));
        }

        if (preparation.steps) {
            requestIdleCallback(tick);
        } else {
            preparation.pending = false;
        }
    };

    requestIdleCallback(tick);
};

export const loadCityMap = async active => {
    let limit = performance.now() + 13;

    for (const _ of prepareCityData.steps()) {
        if (performance.now() < limit) {
            continue;
        }

        await new Promise(resolve => setTimeout(resolve, 0));

        if (!active()) {
            return;
        }

        limit = performance.now() + 13;
    }

    const cityData = prepareCityData();

    return {
        capital: getCityGuide(),
        baseMap: getKorolyovMapChart(cityData),
        nearby: cityData.solids.at,
    };
};

export const prepareCity = async progress => {
    const steps = ['Кварталы и леса', 'Дорожная сеть', 'Дома и дворы', 'Свет и тени'];
    const ratio = [0.11, 0.29, 0.414, 0.49];

    while (preparation.steps) {
        const stage = advancePreparation(performance.now() + 44);
        await progress(ratio[stage], steps[stage]);
    }
};

export const buildKorolyov = world => {
    const cityData = prepareCityData();
    const {land, height, solids} = cityData;
    world.capital = getCityGuide();

    world.spawn = world.startPoint
        ? getSafeDetourSpawn(cityData, world.startPoint.spawn)
        : world.capital.starts[world.area];

    world.land = land;
    world.humpsAt = cityData.humpsAt;
    world.tyreLift = cityData.tyreLift;
    world.ceilingAt = camera => getDrivewayCeilingHeight(cityData.roofs, camera);
    world.height = (x, z, y = world.ground) => height(x, z, y);
    world.spawn.y = height(world.spawn.x, world.spawn.z, world.spawn.y);
    world.ground = world.spawn.y;
    world.waterDistance = cityData.waterDistance;

    world.splashAt = (x, z, y) =>
        getWaterCoverage(cityData, x, z) > 0.422 && y - land(x, z) < 0.292;

    world.offMap = cityData.offMap;
    world.outside = car => cityData.offMap(car.x, car.z) || cityData.submerged(car.x, car.z, car.y);
    world.baseMap = getKorolyovMapChart(cityData);
    world.outdoors = createFeatureIndex();
    world.sceneryBlocks = createSpatialBuckets();
    world.damage = createDamageSystem(world, solids.at);
    const trains = createTrainSimulation(world, cityData);
    world.trainStep = trains.move;
    world.arrivals = trains.arrivals;
    world.isTrainApproaching = trains.isTrainApproaching;
    world.nearby = buildStreetObstacles(solids, world.sceneryBlocks, world.blocks, trains.near);

    world.surface = (x, z) => {
        const segment = cityData.street(x, z, -1.69, null, true);
        return segment && !segment.path.dirt ? 0.821 : 1.04;
    };

    world.vergeAt = (x, z) => !cityData.hard(x, z);
    world.woodland = (x, z) => cityData.at(x, z) <= 3 && cityData.at(x, z) > 0;
    createCityLighting(world, cityData, []);
    const ground = buildTerrain(world, cityData);
    const roads = buildRoads(world, cityData);
    const houses = buildBuildings(world, cityData);
    const fields = paintSportsGrounds(world, cityData);
    const rails = createRailwayTrackRenderer(world, cityData);
    const commuters = buildCommuterTrains(world, trains);
    const monuments = buildKorolyovLandmarks(world, cityData);

    const scenery = createStreetScene(world, cityData, (pool, handles, lights) =>
        buildStreetDetails(world, cityData, pool, handles, lights),
    );

    const bikes = createCyclists(world, cityData);
    const crowd = createPedestrians(world, cityData);
    world.flow = createTraffic(world, cityData);

    let cx = Infinity,
        cz = Infinity;

    world.visit = (pose, force) => {
        const {x, z} = pose;
        world.ground = pose.ground ?? pose.y;
        world.shelter = getOverheadCover(cityData.roofs, x, z, world.ground);
        const moved = (cx - x) ** 2 + (cz - z) ** 2;

        if (!force && moved < 18 ** 2) {
            return scenery.advance();
        }

        cx = x;
        cz = z;
        ground(x, z);
        roads(x, z);
        houses(x, z);
        rails(x, z);
        fields(x, z);
        monuments.visit(x, z);
        scenery.load(x, z, force || moved > 49 ** 2);
        crowd.load(x, z);
        bikes.load(x, z);
        world.flow.visit(x, z, force);
    };

    world.animate = (t, car) => {
        world.metroSound = null;
        world.damage.display(t, car);
        commuters(t, car);
        scenery.lights(t);
        monuments.animate(t, car);
        crowd.tick(t, car);
        bikes.tick(t, car);
    };

    world.release = () => {
        world.mapsToDrop.forEach(t => t.dispose());
    };

    world.visit(world.spawn, true);
};
