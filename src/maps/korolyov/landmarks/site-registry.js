import * as T from 'three';

import {buildStreetBillboard} from '../../../city/furniture/digital-billboards.js';
import {registerFuelStations} from '../../../city/infrastructure/fuel-stations/stations.js';
import {registerMedianBarriers} from '../../../city/roads/median-barriers.js';
import {rect} from '../../../core/planar.js';
import {createGeometryBuilder, getBuildingMaterials} from '../../../engine/geometry/assembly.js';
import {basic, createCanvasTexture, standard} from '../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {registerCarWashBays} from '../buildings/auto-services/car-washes.js';
import {buildCoveredServicePassages} from '../buildings/covered-passages.js';
import {registerCustomBuildingSites} from '../buildings/custom-sites.js';
import {buildPentanStation} from '../buildings/fuel-stations/pentan.js';
import {registerDriveThroughRestaurant} from '../buildings/restaurants/drive-through.js';
import {registerTerraceRestaurant} from '../buildings/restaurants/terrace-and-shops.js';
import {registerUtilityTowers} from '../buildings/utilities/power-grid.js';
import {buildMillQuarter} from '../districts/pervomaysky/mill-quarter.js';
import {buildPedestrianBridgesAndStairs} from '../infrastructure/pedestrian-crossings.js';
import {registerGreenwaySigns} from '../parks/greenway/signs.js';
import {buildKlyazmaRiverfront} from '../parks/klyazma/riverfront.js';
import {registerKorolyovParkSites} from '../parks/site-registry.js';
import {buildVeteransGarden} from '../parks/veterans/garden.js';
import {buildVeteransPlayground} from '../parks/veterans/playground.js';
import {buildKorolyovRailwayStations} from '../railway/stations.js';
import {registerAqueductBridge} from '../roads/aqueduct/temporary-bridge.js';
import {registerHighwayOverpasses} from '../roads/highway-interchanges.js';
import {buildCampusEntrance} from '../streets/2-ya-institutskaya/campus-entrance.js';
import {buildChaykovskogo3VHotel} from '../streets/chaykovskogo/courtyard-hotel.js';
import {chaykovskogoDisplays} from '../streets/chaykovskogo/pionerskaya-junction.js';
import {buildMedveditsaParkingGate} from '../streets/lenina/bolshaya-medveditsa.js';
import {buildNpoItEntrance} from '../streets/pionerskaya/npo-it.js';

import {registerKorolyovChurches} from './churches/sites.js';
import {registerCulturalBuildings} from './culture/museums-and-halls.js';
import {buildEnergiaEntrance} from './energia/entrance.js';
import {buildEnergiaGarden} from './energia/garden.js';
import {buildKalininPalaceSquare} from './kalinin-palace/square.js';
import {buildMarbleMonument} from './monuments/marble-statue.js';
import {buildTorfMemorial} from './monuments/torfopredpriyatie.js';
import {buildSpaceExhibits} from './space/exhibits.js';
import {buildKorolyovStadiums} from './sports/stadiums.js';
import {buildVictorySquare} from './victory-square/memorials.js';

// the city stays in world coordinates throughout a drive. Fixed buildings can retain
// their transforms after the first visit, moving scenery updates only while in range
class Site extends T.Group {
    updateMatrixWorld(force) {
        if (!this.visible || this.placed) {
            return;
        }

        super.updateMatrixWorld(force);

        if (this.fixed) {
            this.placed = true;
        }
    }
}

export const buildKorolyovLandmarks = (world, cityData) => {
    const finishesHere = getBuildingMaterials(world);
    const sites = [];
    const art = new Map();

    const graphic = (name, width, height, draw, glow = false) => {
        if (art.has(name)) {
            return art.get(name);
        }

        const map = createCanvasTexture(width, height, draw);
        const options = {map, vertexColors: true, side: T.FrontSide};

        const m = glow
            ? basic(0xff_ff_ff, {...options, alphaTest: 0.366})
            : applyCityLighting(
                  world,
                  standard(0xff_ff_ff, 0.136, 0.624, {
                      ...options,
                      emissiveMap: map,
                      emissive: 0xff_e6_c6,
                      emissiveIntensity: 0.022,
                  }),
                  'sign',
              );

        art.set(name, m);
        return m;
    };

    const letters = line =>
        graphic(
            line,
            Math.min(1024, Math.max(216, line.length * 61)),
            100,
            (ctx, width) => {
                ctx.fillStyle = '#fffbec';
                ctx.font = '900 92px Arial';
                ctx.textBaseline = 'middle';
                ctx.textAlign = 'center';
                ctx.fillText(line, width * 0.5, 54, width - 8);
            },
            true,
        );

    const site = (frame, render, far = 920, extent = 14) => {
        const y = cityData.land(frame.x, frame.z);
        const g = new Site();
        world.decor.add(g);
        g.position.set(frame.x, y, frame.z);
        g.rotation.y = -frame.a;
        const ground = (x, z) => cityData.land(...frame.at(x, z)) - y;
        const parts = createGeometryBuilder(g);

        const obstacle = (x, z, width, depth, height, a = 0) => {
            const b = rect(...frame.at(x, z), width, depth, frame.a + a);
            b.material = 'wall';
            b.height = height;
            world.sceneryBlocks.box(b, 13);
        };

        const tick = render({
            ...parts,
            ...finishesHere,
            w: world,
            data: cityData,
            f: frame,
            g,
            y,
            ground,
            letters,
            graphic,
            obstacle,
            x: frame.x,
            z: frame.z,
            c: frame.c,
            s: frame.s,
            a: frame.a,
            group: g,
        });

        parts.finish();
        g.fixed = !tick;

        sites.push({
            g,
            x: frame.x,
            z: frame.z,
            show: parts.show,
            extent,
            tick,
            range: far * (world.quality === 0 ? 0.735 : 1),
        });
    };

    buildKalininPalaceSquare(site, cityData);
    site(cityData.energySquare, buildMarbleMonument, 841, 11);
    site(cityData.energySquare, buildMedveditsaParkingGate, 366, 49);
    site(cityData.energySquare, buildEnergiaGarden, 747, 203);
    site(cityData.veterans, buildVeteransPlayground, 541, 41);
    site(cityData.veterans, buildVeteransGarden, 548, 68);
    site(cityData.energySquare, buildEnergiaEntrance, 1310, 218);
    buildNpoItEntrance(site);
    registerKorolyovParkSites(site, cityData);
    registerUtilityTowers(site, world, cityData);
    registerHighwayOverpasses(site, cityData);
    buildSpaceExhibits(site);
    buildVictorySquare(site, cityData);
    buildTorfMemorial(site);
    buildCampusEntrance(site);
    registerKorolyovChurches(site, cityData);
    registerCulturalBuildings(site, cityData);
    buildMillQuarter(site);
    buildKorolyovRailwayStations(site, cityData);
    buildKorolyovStadiums(site, cityData);
    buildKlyazmaRiverfront(site, cityData);
    registerAqueductBridge(site);
    registerMedianBarriers(site, cityData);
    site(cityData.depot, buildChaykovskogo3VHotel, 768, 86);

    site(
        cityData.chaikovsky,
        builder => {
            for (const [x, z, a, k] of chaykovskogoDisplays) {
                buildStreetBillboard(builder, x, builder.ground(x, z), z, a, k, -1.151);
            }
        },
        486,
        94,
    );

    buildPedestrianBridgesAndStairs(site, cityData);
    registerGreenwaySigns(site, cityData);
    registerTerraceRestaurant(site);
    registerCustomBuildingSites(site, cityData);
    buildCoveredServicePassages(site, cityData);
    registerDriveThroughRestaurant(site, cityData);
    registerCarWashBays(site, cityData);
    registerFuelStations(site, cityData, {5020: buildPentanStation});

    return {
        visit(x, z) {
            for (const entry of sites) {
                const d = Math.hypot(entry.x - x, entry.z - z);
                entry.g.visible = d < entry.range;

                if (entry.g.visible) {
                    entry.show(d, d - entry.extent);
                }
            }
        },
        animate(t, car) {
            for (const b of sites) {
                if (b.g.visible && b.tick) {
                    b.tick(t, car);
                }
            }
        },
    };
};
