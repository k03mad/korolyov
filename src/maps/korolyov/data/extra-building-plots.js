import {addNesterenkoShopPlot} from '../buildings/shops/neighbourhood-plan.js';
import {addKinokvartalPlots} from '../districts/kinokvartal/site-plan.js';
import {addMillHousePlot} from '../districts/pervomaysky/mill-houses-plan.js';
import {addDairyShop} from '../districts/pervomaysky/rechnaya/junction.js';
import {addSchool2Plot} from '../districts/pervomaysky/school-2-plan.js';
import {addWorkersHouse} from '../districts/pervomaysky/workers-houses-plan.js';
import {stationCottages} from '../districts/zagoryansky/cottages.js';
import {addNorthernValvePlots} from '../parks/greenway/northern-plots.js';
import {addBolshevoFruitStand} from '../railway/bolshevo/forecourt/plan.js';
import {addBolshevoMarketWing} from '../railway/bolshevo/forecourt/shop-rows-plan.js';
import {addSecondLaneHalf} from '../railway/bolshevo/school-quarter/garden-plan.js';
import {addCornerPlot} from '../railway/bolshevo/shkolnaya-east/garage-court-plan.js';
import {addSchoolBendPlots} from '../railway/bolshevo/shkolnaya-east/school-bend-plan.js';
import {addBolshevoMarketPlot} from '../railway/bolshevo/warehouse-plan.js';
import {addVodoprovodnayaShops} from '../railway/chelyuskinskaya/vodoprovodnaya-plan.js';
import {addPlatformShed} from '../railway/podlipki-dachnye/east-parking-plan.js';
import {addCrossingPavilion} from '../railway/podlipki-dachnye/market-plan.js';
import {addPodlipkiRestroomPlot} from '../railway/podlipki-dachnye/platform-lane-plan.js';
import {addPodlipkiPavilion} from '../railway/podlipki-dachnye/station-square-plan.js';
import {addWestStairwell} from '../railway/podlipki-dachnye/underpass-plan.js';
import {addFrunzePlots} from '../streets/frunze/block-plan.js';
import {addGrabinaServicePlots} from '../streets/grabina/colonnades/plots.js';
import {addGrabinaMinimarket} from '../streets/grabina/minimarket-plan.js';
import {addGrabina8APlots} from '../streets/grabina/station-lane/house-8a-plan.js';
import {addIsaeva10Plot} from '../streets/isaeva/houses-2-10-plan.js';
import {addCentralSubstation} from '../streets/kalinina/central-courts/court-plan.js';
import {addPaintedSubstation} from '../streets/kalinina/yard-plan.js';
import {addKaliningradskaya9Plots} from '../streets/kaliningradskaya/houses-9-plan.js';
import {addPokoleniePlots} from '../streets/kaliningradskaya/pokolenie-pervykh-plan.js';
import {addMarketWings} from '../streets/karla-marksa/block-plan.js';
import {addClinicSubstations} from '../streets/karla-marksa/clinic/substations-plan.js';
import {addHistoricCourtSubstation} from '../streets/karla-marksa/historic-court/substation-plan.js';
import {addVillaGarage} from '../streets/karla-marksa/historic-court/villa-plan.js';
import {addGardenSubstation} from '../streets/karla-marksa/south-court/court-plan.js';
import {addGardenWing} from '../streets/karla-marksa/south-court/dachas-plan.js';
import {addStationYardSubstation} from '../streets/karla-marksa/station-yard-plan.js';
import {addKomitetskayaGarages} from '../streets/komitetskaya/garages/cooperatives-plan.js';
import {addLyceumBendPlots} from '../streets/komitetskaya/lyceum/bend-plan.js';
import {addSchoolStore} from '../streets/komitetskaya/lyceum/school-plan.js';
import {addSidingGarages} from '../streets/komitetskaya/sidings/rows-plan.js';
import {addWorksPlots} from '../streets/komitetskaya/sidings/works-plan.js';
import {addRitmWorkshop} from '../streets/komsomolskaya/garden-plan.js';
import {addKomsomolskayaSheds} from '../streets/komsomolskaya/square-plan.js';
import {addCentreSubstation} from '../streets/kooperativny-proezd/learning-centre-plan.js';
import {addBerezkaSubstation} from '../streets/lesnaya/berezka/walkways.js';
import {oboldinoCottages} from '../streets/oboldino/cottages.js';
import {addSchool1PrimaryWingPlot} from '../streets/oktyabrskaya/school-1-plan.js';
import {addSadovayaSubstation} from '../streets/sadovaya/courts-plan.js';
import {addSvetlyachokShed} from '../streets/sadovaya/svetlyachok/grounds.js';
import {addServicePlot} from '../streets/shosseynaya/service-yard-plan.js';
import {addMarketPlots} from '../streets/sovetskaya/market-plan.js';
import {addSubstationPlot} from '../streets/sovetskaya/service-plan.js';
import {addAmbulancePlots} from '../streets/stroiteley/ambulance-station-plan.js';
import {addWestSubstation} from '../streets/stroiteley/west-courts-plan.js';
import {addGardenPlots} from '../streets/svobodnaya/gardens-plan.js';
import {addOgonyokPlots} from '../streets/trudovaya/ogonyok-plots.js';
import {addCanalWorkshop} from '../streets/tsiolkovskogo-proezd/canal-plan.js';
import {addKompozitPlots} from '../streets/yaroslavskiy-proezd/kompozit-plan.js';
import {addRailwayGardenPlots} from '../streets/zheleznodorozhnaya/gardens-plan.js';

import {addCottagePlots} from './cottage-plots.js';

// add hand-drawn footprints after the surveyed buildings to keep the IDs of all existing addresses stable
export const addKorolyovBuildingPlots = (structures, individual) => {
    const plots = new Map();

    const add = ({
        origin,
        loop,
        holes,
        kind = 5,
        levels = 1,
        height,
        focus,
        number,
        street,
        entry,
        isCustom = true,
    }) => {
        const id = structures.length;

        const [x, z, a = 0] = origin,
            c = Math.cos(a),
            s = Math.sin(a);

        const at = ([u, v]) => [x + u * c - v * s, z + v * c + u * s];
        const ring = points => points.flatMap(p => at(p).map(n => n * 10));

        structures.push([
            kind,
            levels,
            0,
            number || '',
            ring(loop),
            holes?.map(points => ring(points)),
            isCustom ? 1 : 0,
            height * 10,
        ]);

        if (!isCustom) {
            return;
        }

        individual.add(id);
        const place = {street, entry};

        if (focus) {
            const [addX, addZ] = at(focus);
            place.focus = {x: addX, z: addZ};
        }

        plots.set(id, place);
    };

    addBolshevoMarketPlot(add);
    addKaliningradskaya9Plots(add);
    addPokoleniePlots(add);
    addKinokvartalPlots(add);
    addNesterenkoShopPlot(add);
    addFrunzePlots(add);
    addSchool1PrimaryWingPlot(add);
    addKompozitPlots(add);
    addIsaeva10Plot(add);
    addCanalWorkshop(add);
    addCottagePlots(add, oboldinoCottages);
    addMarketPlots(add);
    addSubstationPlot(add);
    addWorkersHouse(add);
    addSchool2Plot(add);
    addMillHousePlot(add);
    addDairyShop(add);
    addCottagePlots(add, stationCottages);
    addGardenPlots(add);
    addServicePlot(add);
    addNorthernValvePlots(add);
    addVodoprovodnayaShops(add);
    addKomitetskayaGarages(add);
    addGrabinaMinimarket(add);
    addKomsomolskayaSheds(add);
    addRitmWorkshop(add);
    addSadovayaSubstation(add);
    addGrabinaServicePlots(add);
    addSvetlyachokShed(add);
    addOgonyokPlots(add);
    addPodlipkiPavilion(add);
    addPodlipkiRestroomPlot(add);
    addPlatformShed(add);
    addGrabina8APlots(add);
    addWestStairwell(add);
    addCrossingPavilion(add);
    addStationYardSubstation(add);
    addPaintedSubstation(add);
    addCentralSubstation(add);
    addClinicSubstations(add);
    addGardenSubstation(add);
    addGardenWing(add);
    addHistoricCourtSubstation(add);
    addVillaGarage(add);
    addBerezkaSubstation(add);
    addMarketWings(add);
    addBolshevoFruitStand(add);
    addBolshevoMarketWing(add);
    addRailwayGardenPlots(add);
    addCentreSubstation(add);
    addWestSubstation(add);
    addAmbulancePlots(add);
    addSecondLaneHalf(add);
    addCornerPlot(add);
    addSchoolBendPlots(add);
    addLyceumBendPlots(add);
    addSchoolStore(add);
    addSidingGarages(add);
    addWorksPlots(add);
    return plots;
};
