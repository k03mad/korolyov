import {fixture} from '../../../city/furniture/fixtures.js';
import {random} from '../../../core/planar.js';
import {prepareKinokvartalGardens} from '../districts/kinokvartal/site-plan.js';
import {prepareKostinoPalaceQuarter} from '../districts/kostino/palace-quarter-plan.js';
import {prepareKostinoPondEast} from '../districts/kostino/pond-east-plan.js';
import {prepareKostinoPondWest} from '../districts/kostino/pond-west-plan.js';
import {prepareFactoryGrounds} from '../districts/pervomaysky/factory/grounds.js';
import {preparePervomayskyHospital} from '../districts/pervomaysky/hospital-plan.js';
import {prepareKarusel} from '../districts/pervomaysky/lapino/karusel-plan.js';
import {prepareManor} from '../districts/pervomaysky/lapino/manor-plan.js';
import {prepareOldSchool} from '../districts/pervomaysky/lapino/school-yard.js';
import {prepareShkolnyYards} from '../districts/pervomaysky/lapino/shkolny-plan.js';
import {prepareMillHouses} from '../districts/pervomaysky/mill-houses-plan.js';
import {prepareRechnayaCourts} from '../districts/pervomaysky/rechnaya/courts.js';
import {prepareSchool2} from '../districts/pervomaysky/school-2-plan.js';
import {prepareStadium} from '../districts/pervomaysky/stadium-plan.js';
import {prepareWorkersHouses} from '../districts/pervomaysky/workers-houses-plan.js';
import {prepareYubileynyCentralSquare} from '../districts/yubileyny/central-square-plan.js';
import {prepareYubileynyFirstQuarterGardens} from '../districts/yubileyny/first-quarter-plan.js';
import {preparePionerskaya6} from '../districts/yubileyny/pionerskaya-6-plan.js';
import {prepareStationSquare} from '../districts/zagoryansky/station-plan.js';
import {prepareVladimirChurchyard} from '../landmarks/churches/vladimir-grounds.js';
import {prepareGrabinaEntrance} from '../landmarks/energia/grabina-plan.js';
import {
    prepareEnergiaSquare,
    prepareMedveditsaYards,
    prepareFireStation20Yard,
    prepareEnergiaWorkshopYards,
} from '../landmarks/energia/square-plan.js';
import {prepareTorfMemorial} from '../landmarks/monuments/torfopredpriyatie-plan.js';
import {prepareMozzhorinaSquare} from '../landmarks/squares/mozzhorina-plan.js';
import {prepareVictorySquareGrounds} from '../landmarks/victory-square/grounds.js';
import {prepareCentralParkGrounds} from '../parks/central/grounds.js';
import {prepareChaikinaGrounds} from '../parks/chaikina/grounds-plan.js';
import {prepareValveHouses} from '../parks/greenway/valve-houses-plan.js';
import {prepareDamGrounds} from '../parks/klyazma/dam-plan.js';
import {prepareWakePark} from '../parks/klyazma/wake-park-plan.js';
import {prepareKostinoParkGrounds} from '../parks/kostino/grounds-plan.js';
import {prepareKraftEstateGrounds} from '../parks/kraft/estate-plan.js';
import {preparePapaninParkGrounds} from '../parks/papaninskaya-dacha/grounds.js';
import {
    prepareCosmonautGarden,
    preparePalaceForecourt,
} from '../parks/pokoriteley-kosmosa/garden-plan.js';
import {preparePondFixtures} from '../parks/pond-paths.js';
import {prepareSamarovskoeGrounds} from '../parks/samarovskoe/grounds.js';
import {prepareTenistyGrounds} from '../parks/tenisty/grounds.js';
import {prepareTorfyankaGrounds} from '../parks/torfyanka-plan.js';
import {prepareTsvetaevaGrounds} from '../parks/tsvetaeva/grounds-plan.js';
import {prepareVeteransGardenGrounds} from '../parks/veterans/grounds-plan.js';
import {prepareBruyGrounds} from '../parks/yubileyny/bruy-plan.js';
import {prepareCadetsGrounds} from '../parks/yubileyny/cadets-plan.js';
import {prepareOfficersGrounds} from '../parks/yubileyny/officers-plan.js';
import {preparePionerskayaGrounds} from '../parks/yubileyny/pionerskaya-plan.js';
import {prepareEastCorner} from '../railway/bolshevo/school-quarter/east-corner-plan.js';
import {prepareSchoolGardens} from '../railway/bolshevo/school-quarter/garden-plan.js';
import {prepareGrazhdanskayaCorner} from '../railway/bolshevo/school-quarter/grazhdanskaya-plan.js';
import {prepareSecondTurn} from '../railway/bolshevo/school-quarter/second-turn-plan.js';
import {prepareSchoolStreet} from '../railway/bolshevo/school-quarter/street-plan.js';
import {prepareSchoolYards} from '../railway/bolshevo/school-quarter/yard-plan.js';
import {prepareBalconyLane} from '../railway/bolshevo/shkolnaya-east/balcony-lane-plan.js';
import {prepareGarageCourt} from '../railway/bolshevo/shkolnaya-east/garage-court-plan.js';
import {prepareSchoolBend} from '../railway/bolshevo/shkolnaya-east/school-bend-plan.js';
import {prepareWoodLane} from '../railway/bolshevo/shkolnaya-east/wood-lane-plan.js';
import {prepareBolshevoStationSquare} from '../railway/bolshevo/station-square-plan.js';
import {prepareBolshevoMarketParking} from '../railway/bolshevo/viaduct-plan.js';
import {prepareChelyuskinskayaCourt} from '../railway/chelyuskinskaya/forecourt.js';
import {prepareVodoprovodnayaShops} from '../railway/chelyuskinskaya/vodoprovodnaya-plan.js';
import {preparePodlipkiStationGarden} from '../railway/podlipki-dachnye/station-square-plan.js';
import {prepareValentinovkaTicketOfficeGrounds} from '../railway/valentinovka/station.js';
import {prepareOboldinoTerminus} from '../roads/oboldino.js';
import {prepareSettlementTurns} from '../roads/settlement-turns.js';
import {prepareGrazhdanskyGardens} from '../streets/1-y-grazhdansky/gardens-plan.js';
import {prepareShkolnyCorner} from '../streets/1-y-grazhdansky/shkolny-plan.js';
import {prepareShkolnyLaneYards} from '../streets/1-y-grazhdansky/shkolny-yards-plan.js';
import {
    prepareCampusGrounds,
    prepareCampusParking,
} from '../streets/2-ya-institutskaya/campus-plan.js';
import {prepareInstitutskaya26AGrounds} from '../streets/2-ya-institutskaya/house-26a-plan.js';
import {prepareInstitutskayaYards} from '../streets/2-ya-institutskaya/housing-yards.js';
import {prepareLukomorye} from '../streets/2-ya-institutskaya/lukomorye-plan.js';
import {prepareAngledBlockYards} from '../streets/50-letiya-vlksm/angled-blocks-plan.js';
import {prepareVlksmClinicGrounds} from '../streets/50-letiya-vlksm/clinic-plan.js';
import {prepareGreatWallYard} from '../streets/50-letiya-vlksm/great-wall-plan.js';
import {prepareMegapolisGrounds} from '../streets/50-letiya-vlksm/megapolis-plan.js';
import {prepareVlksmNorthGrounds} from '../streets/50-letiya-vlksm/north-plan.js';
import {prepareVlksmYouthCourt} from '../streets/50-letiya-vlksm/youth-court-plan.js';
import {prepareGymnasium18} from '../streets/akademika-legostaeva/gymnasium-plan.js';
import {prepareParadPlanetGrounds} from '../streets/akademika-legostaeva/parad-planet-plan.js';
import {prepareLegostaevaPreschool} from '../streets/akademika-legostaeva/preschool-plan.js';
import {prepareIsaevEntrance} from '../streets/bogomolova/isaev-plan.js';
import {prepareBoldyrevaGrounds} from '../streets/boldyreva/block-plan.js';
import {prepareDelfinForecourt} from '../streets/bolshevskoe-shosse/delfin-plan.js';
import {prepareWestServiceRoad} from '../streets/bolshevskoe-shosse/west-approach-plan.js';
import {prepareYubileynyTurnGrounds} from '../streets/bolshevskoe-shosse/yubileyny-turn-plan.js';
import {prepareChaykovskogoHotelYard} from '../streets/chaykovskogo/courtyard-hotel-plan.js';
import {prepareChaykovskogoIsland} from '../streets/chaykovskogo/pionerskaya-junction.js';
import {prepareDekabristovGrounds} from '../streets/dekabristov/block-plan.js';
import {prepareClinic} from '../streets/dzerzhinskogo/clinic-plan.js';
import {prepareDzerzhinskogo4AYard} from '../streets/dzerzhinskogo/house-4a-plan.js';
import {prepareDzerzhinskogoCorner} from '../streets/dzerzhinskogo/house-9-plan.js';
import {prepareDzerzhinskogoStreet} from '../streets/dzerzhinskogo/street-plan.js';
import {prepareFrunzeYards} from '../streets/frunze/block-plan.js';
import {prepareFrunzeCourt} from '../streets/frunze/historic-court/block-plan.js';
import {prepareOrionAndPizzeriaGrounds} from '../streets/frunze/orion-plan.js';
import {prepareGorkogo64} from '../streets/gorkogo/house-64-plan.js';
import {prepareKometa} from '../streets/gorkogo/kometa-plan.js';
import {prepareGorkogoMarketGrounds} from '../streets/gorkogo/market-plan.js';
import {preparePionerCourts} from '../streets/gorkogo/pioner-plan.js';
import {prepareColonnades} from '../streets/grabina/colonnades/grounds.js';
import {prepareGrabinaCorners} from '../streets/grabina/corners-plan.js';
import {prepareStationForecourt} from '../streets/grabina/fire-station/forecourt-plan.js';
import {prepareGrabinaCourts} from '../streets/grabina/houses-13-17-plan.js';
import {prepareGrabinaMinimarket} from '../streets/grabina/minimarket-plan.js';
import {prepareGrabinaPreschool} from '../streets/grabina/preschool-plan.js';
import {prepareStationLane} from '../streets/grabina/station-lane/drive-plan.js';
import {prepareGrabina8A} from '../streets/grabina/station-lane/house-8a-plan.js';
import {prepareGrabinaTowers} from '../streets/grabina/tower-courts-plan.js';
import {prepareUyut} from '../streets/grabina/uyut/grounds.js';
import {prepareIsaevaPanelHousesGrounds} from '../streets/isaeva/houses-2-10-plan.js';
import {prepareIsaevaNorthSide} from '../streets/isaeva/north-side-plan.js';
import {prepareCentralCourts} from '../streets/kalinina/central-courts/court-plan.js';
import {prepareGarageExits} from '../streets/kalinina/garage-plan.js';
import {prepareMegalitPlaza} from '../streets/kalinina/megalit-plan.js';
import {preparePostOfficeGrounds} from '../streets/kalinina/post-office-plan.js';
import {prepareSigmaQuarterGrounds} from '../streets/kalinina/sigma-quarter-plan.js';
import {prepareStationFlats} from '../streets/kalinina/station-flats-plan.js';
import {prepareKalininaYard} from '../streets/kalinina/yard-plan.js';
import {prepareKaliningradskaya17Block1Garden} from '../streets/kaliningradskaya/house-17-1-plan.js';
import {prepareKaliningradskaya17Block2Yard} from '../streets/kaliningradskaya/house-17-2-plan.js';
import {prepareKaliningradskaya17SharedCourt} from '../streets/kaliningradskaya/house-17-courtyard.js';
import {prepareKaliningradskaya9Yard} from '../streets/kaliningradskaya/houses-9-plan.js';
import {prepareKaliningradskaya15And19} from '../streets/kaliningradskaya/houses-15-19-plan.js';
import {prepareKaliningradskyPassageCourt} from '../streets/kaliningradskaya/passage-plan.js';
import {preparePokolenieYard} from '../streets/kaliningradskaya/pokolenie-pervykh-plan.js';
import {prepareKarlaMarksaGrounds} from '../streets/karla-marksa/block-plan.js';
import {prepareMarksaFlats} from '../streets/karla-marksa/brick-flats-plan.js';
import {prepareClinicGrounds} from '../streets/karla-marksa/clinic/grounds.js';
import {prepareClinicParking} from '../streets/karla-marksa/clinic/yard-plan.js';
import {prepareHistoricCourt} from '../streets/karla-marksa/historic-court/garden-plan.js';
import {prepareMarksaNorth} from '../streets/karla-marksa/north-plan.js';
import {prepareSouthCourt} from '../streets/karla-marksa/south-court/court-plan.js';
import {prepareGardenHouses} from '../streets/karla-marksa/south-court/dachas-plan.js';
import {preparePreschoolGrounds} from '../streets/karla-marksa/south-court/preschool-plan.js';
import {prepareStationYard} from '../streets/karla-marksa/station-yard-plan.js';
import {prepareKirovaWalks} from '../streets/kirova/block-ends-plan.js';
import {prepareShapkinFronts} from '../streets/kirova/shapkin-plan.js';
import {prepareKominternaGrounds} from '../streets/kominterna/block-plan.js';
import {prepareVeteransQuarterCourtyards} from '../streets/kominterna/veterans-quarter-plan.js';
import {prepareBirchYard} from '../streets/komitetskaya/birch-yard/yard-plan.js';
import {prepareKomitetskayaGarages} from '../streets/komitetskaya/garages/cooperatives-plan.js';
import {prepareKomitetskaya3} from '../streets/komitetskaya/house-3-plan.js';
import {prepareKomitetskayaCourt} from '../streets/komitetskaya/houses-5-plan.js';
import {preparePrecinct} from '../streets/komitetskaya/junction/precinct-plan.js';
import {prepareLyceumBend} from '../streets/komitetskaya/lyceum/bend-plan.js';
import {prepareEnergyYard} from '../streets/komitetskaya/lyceum/energy-plan.js';
import {prepareLyceum} from '../streets/komitetskaya/lyceum/school-plan.js';
import {prepareKomitetskayaCorner} from '../streets/komitetskaya/north-corner/corner-plan.js';
import {prepareCourtHouses} from '../streets/komitetskaya/residential/north-court-plan.js';
import {prepareBolshaya32} from '../streets/komitetskaya/residential/south-court-plan.js';
import {prepareSidingYards} from '../streets/komitetskaya/sidings/driveway.js';
import {prepareWorks} from '../streets/komitetskaya/sidings/works-plan.js';
import {prepareKomitetskayaSports} from '../streets/komitetskaya/sports/complex-plan.js';
import {prepareGlobusGrounds} from '../streets/kommunalnaya/globus-plan.js';
import {prepareKommunalnayaYards} from '../streets/kommunalnaya/residential-yards.js';
import {prepareKomsomolskayaYards} from '../streets/komsomolskaya/garden-plan.js';
import {prepareGymnasium11} from '../streets/komsomolskaya/gymnasium-plan.js';
import {prepareKaruselGrounds} from '../streets/komsomolskaya/karusel-plan.js';
import {prepareSchool12} from '../streets/komsomolskaya/school-12-plan.js';
import {prepareKomsomolskayaFlats} from '../streets/komsomolskaya/square-plan.js';
import {prepareStroiteleyCourts} from '../streets/kooperativny-proezd/apartment-courts-plan.js';
import {prepareGymnasium9} from '../streets/kooperativny-proezd/gymnasium-plan.js';
import {prepareKooperativnaya} from '../streets/kooperativny-proezd/kooperativnaya-plan.js';
import {prepareStroiteleyCentre} from '../streets/kooperativny-proezd/learning-centre-plan.js';
import {preparePolevoy} from '../streets/kooperativny-proezd/polevoy-plan.js';
import {buildBankGrounds} from '../streets/kosmonavtov/public-spaces/bank-plan.js';
import {prepareKosmonavtovBankQuarter} from '../streets/kosmonavtov/public-spaces/bank-quarter-plan.js';
import {prepareGorkogoCornerYard} from '../streets/kosmonavtov/public-spaces/gorkogo-corner-plan.js';
import {prepareKosmonavtovNorthGrounds} from '../streets/kosmonavtov/public-spaces/north-end-plan.js';
import {prepareKosmonavtovRoundaboutGrounds} from '../streets/kosmonavtov/public-spaces/roundabout-plan.js';
import {prepareTableTennisGarden} from '../streets/kosmonavtov/public-spaces/table-tennis-plan.js';
import {prepareKosmonavtovBlueYards} from '../streets/kosmonavtov/residential/blue-corners-plan.js';
import {prepareBlueEntranceYards} from '../streets/kosmonavtov/residential/blue-entrances-plan.js';
import {prepareKosmonavtov11Grounds} from '../streets/kosmonavtov/residential/house-11-plan.js';
import {prepareKosmonavtov7To9Grounds} from '../streets/kosmonavtov/residential/houses-7-9-plan.js';
import {prepareNumberOneGrounds} from '../streets/kosmonavtov/residential/number-one-plan.js';
import {prepareRedResidenceCourt} from '../streets/kosmonavtov/residential/red-residence/block-plan.js';
import {prepareSolarHomeGrounds} from '../streets/kosmonavtov/residential/solar-homes-plan.js';
import {prepareStaggeredHouseGrounds} from '../streets/kosmonavtov/residential/staggered-houses-plan.js';
import {prepareAvenueServices} from '../streets/kosmonavtov/retail/avenue-services-plan.js';
import {prepareDaMarketParking} from '../streets/kosmonavtov/retail/da-market-plan.js';
import {prepareHeliosSquare} from '../streets/kosmonavtov/retail/helios-plan.js';
import {prepareJupiterGrounds} from '../streets/kosmonavtov/retail/jupiter-plan.js';
import {prepareLunokhodSquare} from '../streets/kosmonavtov/retail/lunokhod-plan.js';
import {preparePrestigeGrounds} from '../streets/kosmonavtov/retail/prestige/grounds.js';
import {prepareKosmonavtovRetailYards} from '../streets/kosmonavtov/retail/retail-31-41-plan.js';
import {prepareSaturnCourt} from '../streets/kosmonavtov/retail/saturn-plan.js';
import {prepareShipCentrePlaza} from '../streets/kosmonavtov/retail/ship-centre-plan.js';
import {prepareKosmonavtov30BGrounds} from '../streets/kosmonavtov/retail/shops-30b-plan.js';
import {prepareStarCentreSquare} from '../streets/kosmonavtov/retail/star-centre-plan.js';
import {prepareFactoryKitchenYard} from '../streets/lenina/factory-kitchen-plan.js';
import {prepareLeninaResidentialYards} from '../streets/lenina/houses-25-27-plan.js';
import {prepareGreenTowerYard} from '../streets/lermontova/green-tower-plan.js';
import {prepareLermontovaYards} from '../streets/lermontova/red-and-blue-towers-plan.js';
import {prepareBerezka} from '../streets/lesnaya/berezka/grounds.js';
import {prepareTerminalGrounds} from '../streets/lesnye-polyany/terminal-plan.js';
import {prepareVestaGalleryGrounds} from '../streets/mayakovskogo/vesta-plan.js';
import {prepareMoskovskayaCrossing} from '../streets/moskovskaya/crossing-plan.js';
import {prepareOboldinoGrounds} from '../streets/oboldino/association-plan.js';
import {prepareArtsSchoolYard} from '../streets/oktyabrskaya/arts-school-plan.js';
import {prepareCouncilYards} from '../streets/oktyabrskaya/council-plan.js';
import {prepareOktyabrskayaFoundersQuarter} from '../streets/oktyabrskaya/founders-quarter-plan.js';
import {prepareOldQuarterGardens} from '../streets/oktyabrskaya/old-quarter-gardens.js';
import {prepareSchool1Grounds} from '../streets/oktyabrskaya/school-1-plan.js';
import {prepareSchool7Grounds} from '../streets/oktyabrskaya/school-7-plan.js';
import {prepareConstellationYard} from '../streets/oktyabrsky-bulvar/constellation-plan.js';
import {prepareSchool5Grounds} from '../streets/oktyabrsky-bulvar/school-5-plan.js';
import {prepareSofia} from '../streets/oktyabrsky-bulvar/sofia-plan.js';
import {prepareCanalEntrance} from '../streets/ordzhonikidze/canal-entrance-plan.js';
import {prepareNeptun} from '../streets/ordzhonikidze/neptun-plan.js';
import {preparePavlovaYards} from '../streets/pavlova/block-plan.js';
import {preparePionerskaya30K9Yard} from '../streets/pionerskaya/arches-30k9-plan.js';
import {preparePionerskayaCentrePlaza} from '../streets/pionerskaya/blue-centre-plan.js';
import {prepareGoldenGatesGrounds} from '../streets/pionerskaya/golden-gates-13-plan.js';
import {prepareGoldenGalleryYards} from '../streets/pionerskaya/golden-gates-17-19-plan.js';
import {prepareLawInstitute} from '../streets/pionerskaya/law-institute-plan.js';
import {prepareSkazkaPlaza} from '../streets/pionerskaya/skazka-plan.js';
import {prepareTsniimashForecourt} from '../streets/pionerskaya/tsniimash-plan.js';
import {prepareUniversityCampusWalk} from '../streets/pionerskaya/university-plan.js';
import {
    getPorticoPositions,
    prospektArcadeRows,
    addBuildingVolumes,
} from '../streets/prospekt-korolyova/arcades/arcade-plan.js';
import {prepareKorolyova20And22Grounds} from '../streets/prospekt-korolyova/arcades/arcades-20-22-plan.js';
import {prepareProspektRetailGrounds} from '../streets/prospekt-korolyova/arcades/retail-grounds.js';
import {prepareKorolyovaCornerYards} from '../streets/prospekt-korolyova/corner-plan.js';
import {prepareKorolyova28} from '../streets/prospekt-korolyova/house-28-plan.js';
import {prepareKorolyova24Grounds} from '../streets/prospekt-korolyova/library-plan.js';
import {preparePreschool4B} from '../streets/prospekt-korolyova/preschool-4b-plan.js';
import {prepareCanalHouses} from '../streets/prospekt-korolyova/residential/canal-houses-plan.js';
import {prepareKorolyova11AYard} from '../streets/prospekt-korolyova/residential/house-11a-plan.js';
import {prepareRadialTowerCourt} from '../streets/prospekt-korolyova/residential/house-28a-plan.js';
import {prepareSidingGardens} from '../streets/prospekt-korolyova/residential/siding-plan.js';
import {prepareKorolyova6To12Yards} from '../streets/prospekt-korolyova/yards-6-12-plan.js';
import {preparePushkinskayaWalkways} from '../streets/pushkinskaya/housing-plan.js';
import {prepareBrickRow} from '../streets/sadovaya/brick-row-plan.js';
import {prepareSadovayaCourts} from '../streets/sadovaya/courts-plan.js';
import {prepareSadovayaGardens} from '../streets/sadovaya/housing-plan.js';
import {prepareShelterBases} from '../streets/sadovaya/shelter-plan.js';
import {prepareShopHouse} from '../streets/sadovaya/shop-house-plan.js';
import {prepareSvetlyachok} from '../streets/sadovaya/svetlyachok/grounds.js';
import {prepareTrudovayaCorner} from '../streets/sadovaya/trudovaya-corner-plan.js';
import {prepareServiceYard} from '../streets/shosseynaya/service-yard-plan.js';
import {prepareMarketGrounds} from '../streets/sovetskaya/market-plan.js';
import {prepareRomashka} from '../streets/sovetskaya/romashka-plan.js';
import {prepareServiceGrounds} from '../streets/sovetskaya/service-grounds.js';
import {prepareStationHouses} from '../streets/stantsionnaya/court-plan.js';
import {buildRazinaGrounds} from '../streets/stepana-razina/block-plan.js';
import {prepareAmbulanceStation} from '../streets/stroiteley/ambulance-station-plan.js';
import {prepareMatrosovaCorner} from '../streets/stroiteley/matrosova-plan.js';
import {prepareStroiteleyPreschool} from '../streets/stroiteley/preschool-plan.js';
import {prepareWestCourts} from '../streets/stroiteley/west-courts-plan.js';
import {prepareSuvorovaGardens} from '../streets/suvorova/block-plan.js';
import {prepareGardenLanes} from '../streets/svobodnaya/lane-plan.js';
import {prepareDurylinGrounds} from '../streets/svobodnaya/museum-plan.js';
import {prepareTextileQuarterGrounds} from '../streets/tarasovskaya/textile-quarter-plan.js';
import {prepareFirstYard} from '../streets/tikhomirovoy/first-yard/yard-plan.js';
import {prepareCosmicQuarterGrounds} from '../streets/tikhonravova/cosmic-quarter-plan.js';
import {prepareElaytShoppingWalk} from '../streets/tikhonravova/elayt-plan.js';
import {prepareParkFronts} from '../streets/tikhonravova/park-fronts-plan.js';
import {prepareTorfShop} from '../streets/torfopredpriyatie/shop-plan.js';
import {prepareChamber} from '../streets/trudovaya/chamber-plan.js';
import {prepareTrudovayaHouses} from '../streets/trudovaya/houses-plan.js';
import {prepareOgonyok} from '../streets/trudovaya/ogonyok-plan.js';
import {prepareVesta} from '../streets/trudovaya/vesta-plan.js';
import {prepareCanalDrive} from '../streets/tsiolkovskogo-proezd/canal-plan.js';
import {prepareBelochkaYard} from '../streets/tsiolkovskogo/belochka-plan.js';
import {prepareTsiolkovskogoGrounds} from '../streets/tsiolkovskogo/block-plan.js';
import {prepareTsiolkovskogoCorners} from '../streets/tsiolkovskogo/corner-houses-plan.js';
import {prepareHospitalGrounds} from '../streets/tsiolkovskogo/hospital-plan.js';
import {prepareTsiolkovskogoLyceumYards} from '../streets/tsiolkovskogo/lyceum-quarter-plan.js';
import {prepareKompozitEntrance} from '../streets/yaroslavskiy-proezd/kompozit-plan.js';
import {prepareHighwayCafeGrounds} from '../streets/yaroslavskoe-shosse/drive-through-plan.js';
import {prepareRailwayLane} from '../streets/zheleznodorozhnaya/garage-plan.js';
import {prepareRailwayGardens} from '../streets/zheleznodorozhnaya/gardens-plan.js';
import {prepareRailwayHouseYards} from '../streets/zheleznodorozhnaya/station-houses-plan.js';
import {prepareStationHotelBlock} from '../streets/zheleznodorozhnaya/station-plan.js';

import {createCourtyardLayout} from './courtyard-layout.js';
import {prepareCoveredDriveways} from './covered-driveways.js';
import {prepareFuelStationGrounds} from './fuel-stations/site-plan.js';
import {prepareNeighbourhoodShopCourts} from './shops/neighbourhood-plan.js';
import {prepareTradingCourts} from './shops/trading-courts-plan.js';

export const addGardenRailing = (
    cityData,
    block,
    f,
    x,
    z,
    u,
    v,
    tint = 0xb4_54_35,
    h = 0.716,
    style = 9,
) => {
    const {registry, land} = cityData;
    const length = Math.hypot(u - x, v - z);
    const n = Math.max(1, Math.round(length / (style === 18 ? 3.256 : 2.712)));

    const l = length / n,
        turn = Math.atan2(u - x, z - v);

    for (let i = 0; i < n; i++) {
        const d = (i + 0.5) / n;

        const a = x + (u - x) * d,
            b = z + (v - z) * d;

        const panel = block(f, a, b, 0.073, l, h, 'rail', turn);

        if (!panel) {
            continue;
        }

        const {x: cx, z: cz, c, s} = panel;
        const from = land(cx - s * l * 0.5, cz + c * l * 0.5);
        const to = land(cx + s * l * 0.5, cz - c * l * 0.5);
        const y = land(cx, cz);
        const body = style === 15 ? fixture(panel, 'hoop', y) : null;

        registry.add('fence', {
            x: cx,
            z: cz,
            l,
            h,
            a: f.a + turn,
            y,
            pitch: Math.atan((to - from) / l),
            style,
            tint,
            body,
        });
    }
};

const getRowTreeType = i => {
    if (i % 3 === 0) {
        return 6;
    }

    return i % 5 === 1 ? 0 : 3;
};

const getCourtyardTreeType = i => {
    if (i % 5 === 0) {
        return 6;
    }

    return i % 3 === 1 ? 0 : 3;
};

const getTreeType = rnd => {
    if (rnd() < 0.34) {
        return 6;
    }

    return rnd() < 0.617 ? 0 : 3;
};

// the survey supplies the footprint, the front and back gardens share the local axes of the house
export const prepareKorolyovEstateGrounds = (
    cityData,
    {frame, pave, hedge, block, glow, palace},
) => {
    const planted = [];
    cityData.linedTrees = planted;
    const {architecture, registry, land} = cityData;

    const estate = (id, turn = 0) => {
        const b = typeof id === 'number' ? architecture[id] : id;
        const f = frame(b.x, b.z, b.a + turn);

        const tree = (x, z, h, k = 0, grate = false, washed = false, bare = false) =>
            planted.push([...f.at(x, z), h, k, grate, washed, bare]);

        const plantedBed = (x, z, h = 1.124, k = 2, span = null) => {
            const [u, v] = f.at(x, z);

            if (cityData.street(u, v, 0.512 * h, undefined, true)) {
                return;
            }

            registry.add('bed', {
                x: u,
                z: v,
                y: land(u, v) - 0.155,
                h,
                k,
                span,
                a: f.a + x * 0.136,
            });
        };

        const bench = (x, z, a = 0) => {
            const [u, v] = f.at(x, z);
            cityData.place('bench', {x: u, z: v, a: f.a + a - Math.PI * 0.5}, 1, 2, 0.538);
        };

        const porch = (x, z, a = 0) => {
            const step = frame(...f.at(x, z), f.a + a);
            block(step, 0, 1.091, 4.236, 1.902, 2.994);
            block(step, 0, 2.314, 2.926, 0.57, 0.291);
            glow(step, 0.022, 0.78, 2.874, 0xff_db_9c);
            pave(step, -2.62, -0.064, 2.62, 4.955);
        };

        const railing = (...args) => addGardenRailing(cityData, block, f, ...args);
        return {f, tree, plantedBed, bench, porch, railing};
    };

    const {PI} = Math;
    const pads = [];
    cityData.courtPads = pads;

    const pad = (f, x, z, a, used, step = 2.83, previousCover = null) => {
        const axes = frame(...f.at(x, z), f.a + a);
        const half = used.length * step * 0.5 + 0.336;
        pads.push({f: axes, half, used, step});
        pave(axes, -half - 0.412, -3.22, half + 0.415, 4.121, 6, previousCover);
    };

    const helpers = {
        estate,
        frame,
        pave,
        hedge,
        block,
        glow,
        pad,
        ...createCourtyardLayout(cityData, pave),
    };

    prepareKaliningradskaya9Yard(cityData, helpers);
    preparePokolenieYard(cityData, helpers);
    prepareKinokvartalGardens(cityData, helpers);
    prepareSuvorovaGardens(cityData, helpers);
    prepareHospitalGrounds(cityData, helpers);
    prepareTsiolkovskogoGrounds(cityData, helpers);
    prepareTsiolkovskogoCorners(cityData, helpers);
    prepareCanalDrive(cityData, helpers);
    prepareCentralParkGrounds(cityData, helpers);
    prepareSchool7Grounds(cityData, helpers);
    prepareOktyabrskayaFoundersQuarter(cityData, helpers);
    prepareSchool5Grounds(cityData, helpers);
    prepareKorolyovaCornerYards(cityData, helpers);
    prepareCosmicQuarterGrounds(cityData, helpers);
    prepareSadovayaGardens(cityData, helpers);
    prepareDelfinForecourt(cityData, helpers);
    prepareYubileynyTurnGrounds(cityData, helpers);
    prepareElaytShoppingWalk(cityData, helpers);
    prepareYubileynyFirstQuarterGardens(cityData, helpers);
    prepareWestServiceRoad(cityData, helpers);
    prepareIsaevaPanelHousesGrounds(cityData, helpers);
    prepareIsaevaNorthSide(cityData, helpers);
    prepareCanalHouses(cityData, helpers);
    preparePreschool4B(cityData, helpers);
    prepareParkFronts(cityData, helpers);
    prepareKorolyova28(cityData, helpers);
    prepareBolshevoMarketParking(cityData, helpers);
    prepareBolshevoStationSquare(cityData, helpers);
    preparePodlipkiStationGarden(cityData, helpers);
    prepareMegalitPlaza(cityData, helpers);
    preparePalaceForecourt(helpers, palace);
    const tower = estate(1755).f;

    addBuildingVolumes(architecture[1755], tower, [
        [-24.819, 5.417, -12.941, 16.443, 41.597],
        [-16.374, -10.711, 3.124, 10.451, 38.218],
        [-9.852, -14.921, 29.845, 15.57, 38.295],
        [7.28, -18.589, 30.683, 4.181, 43.04],
        [9.141, -16.981, 28.682, 2.701, 51.631],
    ]);

    prepareMozzhorinaSquare(cityData, helpers);
    prepareOldQuarterGardens(cityData, helpers);
    prepareUniversityCampusWalk(cityData, helpers);
    prepareTsniimashForecourt(cityData, helpers);
    prepareIsaevEntrance(cityData, helpers);
    prepareChaykovskogoIsland(cityData, helpers);
    prepareChaykovskogoHotelYard(cityData, helpers);
    prepareLermontovaYards(cityData, helpers);
    prepareGreenTowerYard(cityData, helpers);
    preparePionerskaya30K9Yard(cityData, helpers);
    prepareKorolyova20And22Grounds(cityData, helpers);
    prepareKorolyova24Grounds(cityData, helpers);
    prepareSidingGardens(cityData, helpers);
    prepareKommunalnayaYards(cityData, helpers);
    prepareDzerzhinskogo4AYard(cityData, helpers);
    prepareRadialTowerCourt(cityData, helpers);
    prepareTrudovayaHouses(cityData, helpers);
    preparePavlovaYards(cityData, helpers);
    prepareOgonyok(cityData, helpers);
    prepareKaliningradskaya17Block2Yard(cityData, helpers);
    prepareKaliningradskaya17Block1Garden(cityData, helpers);
    prepareKaliningradskaya17SharedCourt(cityData, helpers);
    prepareKosmonavtovBlueYards(cityData, helpers);
    prepareGorkogoCornerYard(cityData, helpers);
    prepareRedResidenceCourt(cityData, helpers);
    prepareTableTennisGarden(cityData, helpers);
    prepareKaliningradskyPassageCourt(cityData, helpers);
    prepareCoveredDriveways(cityData, helpers);
    prepareCosmonautGarden(cityData, helpers);
    prepareEnergiaSquare(cityData, helpers);
    prepareGrabinaEntrance(cityData, helpers);
    prepareKompozitEntrance(cityData, helpers);
    prepareMedveditsaYards(cityData, helpers);
    prepareFireStation20Yard(helpers);
    prepareEnergiaWorkshopYards(cityData, helpers);
    prepareFactoryKitchenYard(cityData, helpers);
    prepareCouncilYards(cityData, helpers);
    prepareVeteransGardenGrounds(cityData, helpers);
    prepareVeteransQuarterCourtyards(cityData, helpers);
    prepareTsiolkovskogoLyceumYards(cityData, helpers);
    prepareSigmaQuarterGrounds(cityData, helpers);
    prepareSchool1Grounds(cityData, helpers);
    preparePostOfficeGrounds(cityData, helpers);
    prepareBelochkaYard(cityData, helpers);
    prepareMoskovskayaCrossing(cityData, helpers);
    prepareArtsSchoolYard(cityData, helpers);
    prepareVictorySquareGrounds(cityData, helpers);
    prepareVladimirChurchyard(cityData, helpers);
    prepareFuelStationGrounds(cityData, helpers);
    prepareVlksmYouthCourt(cityData, helpers);
    prepareMegapolisGrounds(cityData, helpers);
    prepareAngledBlockYards(cityData, helpers);
    prepareVlksmClinicGrounds(cityData, helpers);
    prepareGlobusGrounds(cityData, helpers);
    prepareKorolyova6To12Yards(cityData, helpers);
    prepareKorolyova11AYard(cityData, helpers);
    prepareProspektRetailGrounds(cityData, helpers);
    prepareVlksmNorthGrounds(cityData, helpers);
    preparePionerCourts(cityData, helpers);
    prepareNeighbourhoodShopCourts(cityData, helpers);
    prepareFrunzeYards(cityData, helpers);
    prepareSkazkaPlaza(cityData, helpers);
    prepareGoldenGatesGrounds(cityData, helpers);
    preparePionerskayaCentrePlaza(cityData, helpers);
    prepareTextileQuarterGrounds(cityData, helpers);
    prepareInstitutskaya26AGrounds(cityData, helpers);
    prepareParadPlanetGrounds(cityData, helpers);
    prepareGymnasium18(cityData, helpers);
    prepareLegostaevaPreschool(cityData, helpers);
    prepareDamGrounds(cityData, helpers);
    prepareShapkinFronts(cityData, helpers);
    prepareWakePark(cityData, helpers);
    preparePondFixtures(helpers);
    prepareTorfyankaGrounds(helpers);
    prepareTorfMemorial(cityData, helpers);
    prepareSettlementTurns(cityData, helpers);
    prepareLyceumBend(cityData, helpers);
    prepareEnergyYard(cityData, helpers);
    prepareLyceum(cityData, helpers);
    prepareSidingYards(cityData, helpers);
    prepareWorks(cityData, helpers);
    prepareBolshaya32(cityData, helpers);
    prepareCourtHouses(cityData, helpers);
    prepareBirchYard(cityData, helpers);
    prepareFirstYard(cityData, helpers);
    prepareKomitetskayaCorner(cityData, helpers);
    preparePrecinct(cityData, helpers);
    prepareStroiteleyCentre(cityData, helpers);
    prepareStroiteleyCourts(cityData, helpers);
    prepareWestCourts(cityData, helpers);
    prepareAmbulanceStation(cityData, helpers);
    prepareMatrosovaCorner(cityData, helpers);
    prepareStroiteleyPreschool(cityData, helpers);
    prepareDzerzhinskogoStreet(cityData, helpers);
    prepareDzerzhinskogoCorner(cityData, helpers);
    prepareClinic(cityData, helpers);
    preparePolevoy(cityData, helpers);
    prepareKooperativnaya(cityData, helpers);
    prepareGymnasium9(cityData, helpers);
    prepareStationHotelBlock(cityData, helpers);
    prepareRailwayLane(cityData, helpers);
    prepareRailwayGardens(cityData, helpers);
    prepareRailwayHouseYards(cityData, helpers);
    prepareClinicGrounds(cityData, helpers);
    prepareMarksaNorth(cityData, helpers);
    prepareVesta(cityData, helpers);
    prepareChamber(cityData, helpers);
    prepareStationLane(cityData, helpers);
    prepareGrabina8A(helpers);
    prepareStationForecourt(cityData, helpers);
    prepareSvetlyachok(cityData, helpers);
    prepareColonnades(cityData, helpers);
    prepareUyut(cityData, helpers);
    prepareSadovayaCourts(cityData, helpers);
    prepareShopHouse(cityData, helpers);
    prepareBrickRow(cityData, helpers);
    prepareTrudovayaCorner(cityData, helpers);
    prepareGymnasium11(cityData, helpers);
    prepareKaruselGrounds(cityData, helpers);
    prepareSchool12(cityData, helpers);
    prepareKomsomolskayaYards(cityData, helpers);
    prepareKomsomolskayaFlats(cityData, helpers);
    prepareGrabinaPreschool(cityData, helpers);
    prepareGrabinaTowers(cityData, helpers);
    prepareGrabinaCorners(cityData, helpers);
    prepareGrabinaCourts(cityData, helpers);
    prepareGrabinaMinimarket(cityData, helpers);
    prepareKomitetskaya3(cityData, helpers);
    prepareKomitetskayaCourt(cityData, helpers);
    prepareKomitetskayaSports(cityData, helpers);
    prepareKomitetskayaGarages(cityData, helpers);
    prepareValveHouses(cityData, helpers);
    prepareChelyuskinskayaCourt(cityData, helpers);
    prepareVodoprovodnayaShops(cityData, helpers);
    prepareServiceYard(cityData, helpers);
    prepareDurylinGrounds(cityData, helpers);
    prepareGardenLanes(cityData, helpers);
    prepareStationHouses(cityData, helpers);
    prepareGrazhdanskyGardens(cityData, helpers);
    prepareShkolnyCorner(cityData, helpers);
    prepareSchoolYards(cityData, helpers);
    prepareSchoolStreet(cityData, helpers);
    prepareSchoolGardens(cityData, helpers);
    prepareGrazhdanskayaCorner(cityData, helpers);
    prepareEastCorner(cityData, helpers);
    prepareWoodLane(cityData, helpers);
    prepareGarageCourt(cityData, helpers);
    prepareBalconyLane(cityData, helpers);
    prepareSchoolBend(cityData, helpers);
    prepareSecondTurn(cityData, helpers);
    prepareShkolnyLaneYards(cityData, helpers);
    prepareWorkersHouses(cityData, helpers);
    prepareSchool2(cityData, helpers);
    prepareStadium(cityData, helpers);
    preparePervomayskyHospital(cityData, helpers);
    prepareMillHouses(cityData, helpers);
    prepareKarusel(cityData, helpers);
    prepareOldSchool(cityData, helpers);
    prepareManor(cityData, helpers);
    prepareShkolnyYards(cityData, helpers);
    prepareRechnayaCourts(cityData, helpers);
    prepareFactoryGrounds(cityData, helpers);
    prepareStationSquare(cityData, helpers);
    prepareRomashka(cityData, helpers);
    prepareServiceGrounds(cityData, helpers);
    prepareMarketGrounds(cityData, helpers);
    prepareTerminalGrounds(cityData, helpers);
    prepareLukomorye(cityData, helpers);
    prepareOboldinoGrounds(cityData, helpers);
    prepareTorfShop(cityData, helpers);
    prepareCampusGrounds(cityData, helpers);
    prepareCampusParking(cityData, helpers);
    prepareInstitutskayaYards(cityData, helpers);
    prepareCanalEntrance(cityData, helpers);
    prepareOboldinoTerminus(helpers);
    prepareSamarovskoeGrounds(cityData, helpers);
    prepareShelterBases(cityData, helpers);
    prepareValentinovkaTicketOfficeGrounds(helpers);
    prepareLunokhodSquare(cityData, helpers);
    prepareHeliosSquare(cityData, helpers);
    prepareShipCentrePlaza(cityData, helpers);
    prepareSolarHomeGrounds(cityData, helpers);
    prepareKosmonavtov30BGrounds(cityData, helpers);
    prepareBlueEntranceYards(cityData, helpers);
    prepareDaMarketParking(cityData, helpers);
    prepareJupiterGrounds(cityData, helpers);
    prepareKosmonavtovNorthGrounds(cityData, helpers);
    prepareStarCentreSquare(cityData, helpers);
    prepareNumberOneGrounds(cityData, helpers);
    prepareSaturnCourt(cityData, helpers);
    prepareStaggeredHouseGrounds(cityData, helpers);
    preparePrestigeGrounds(cityData, helpers);
    prepareOrionAndPizzeriaGrounds(cityData, helpers);
    prepareHighwayCafeGrounds(cityData, helpers);
    prepareConstellationYard(cityData, helpers);
    prepareSofia(cityData, helpers);
    prepareTradingCourts(cityData, helpers);
    prepareYubileynyCentralSquare(cityData, helpers);
    prepareGoldenGalleryYards(cityData, helpers);
    prepareLeninaResidentialYards(cityData, helpers);
    prepareKirovaWalks(cityData, helpers);
    prepareKominternaGrounds(cityData, helpers);
    prepareStationFlats(cityData, helpers);
    prepareBoldyrevaGrounds(cityData, helpers);
    preparePapaninParkGrounds(cityData, helpers);
    prepareTenistyGrounds(cityData, helpers);
    preparePionerskayaGrounds(cityData, helpers);
    prepareCadetsGrounds(cityData, helpers);
    prepareOfficersGrounds(cityData, helpers);
    prepareBruyGrounds(cityData, helpers);
    prepareTsvetaevaGrounds(cityData, helpers);
    prepareChaikinaGrounds(cityData, helpers);
    prepareKosmonavtov11Grounds(cityData, helpers);
    prepareKosmonavtovRoundaboutGrounds(cityData, helpers);
    prepareKosmonavtov7To9Grounds(cityData, helpers);
    buildBankGrounds(cityData, helpers);
    prepareKosmonavtovBankQuarter(cityData, helpers);
    prepareAvenueServices(cityData, helpers);
    prepareKostinoParkGrounds(cityData, helpers);
    prepareKraftEstateGrounds(cityData, helpers);
    prepareKostinoPondWest(cityData, helpers);
    prepareKostinoPondEast(cityData, helpers);
    prepareKostinoPalaceQuarter(cityData, helpers);
    prepareVestaGalleryGrounds(cityData, helpers);
    preparePushkinskayaWalkways(cityData, helpers);
    prepareKosmonavtovRetailYards(cityData, helpers);
    prepareDekabristovGrounds(cityData, helpers);
    prepareKarlaMarksaGrounds(cityData, helpers);
    prepareClinicParking(cityData, helpers);
    prepareStationYard(cityData, helpers);
    prepareMarksaFlats(cityData, helpers);
    prepareSouthCourt(cityData, helpers);
    prepareGardenHouses(cityData, helpers);
    preparePreschoolGrounds(cityData, helpers);
    prepareHistoricCourt(cityData, helpers);
    prepareBerezka(cityData, helpers);
    prepareFrunzeCourt(cityData, helpers);
    prepareKalininaYard(cityData, helpers);
    prepareCentralCourts(cityData, helpers);
    prepareGarageExits(cityData, helpers);
    buildRazinaGrounds(cityData, helpers);
    prepareGorkogo64(cityData, helpers);
    prepareLawInstitute(cityData, helpers);
    preparePionerskaya6(cityData, helpers);
    prepareKaliningradskaya15And19(cityData, helpers);
    prepareKometa(cityData, helpers);
    prepareNeptun(cityData, helpers);
    prepareGorkogoMarketGrounds(cityData, helpers);
    prepareGreatWallYard(helpers);

    for (const id of [2955, 2956]) {
        const red = id === 2956;
        const {w, l} = architecture[id];
        const {f, tree, plantedBed, bench, porch} = estate(id);
        const n = red ? 4 : 5;
        const z = red ? l * 0.5 : -l * 0.5;
        const side = red ? 1 : -1;
        const rnd = random(5239 + id);
        const v = z + side * 2.016;

        for (let i = 0; i < n; i++) {
            const x = w * ((i + 0.5) / n - 0.5);
            porch(x, z, red ? 0 : PI);
            bench(x + 3.777, v, red ? 0 : PI);

            if (!red) {
                pave(f, x - 2.214, z - 9.17, x + 2.214, z);
                bench(x - 4.067, v, PI);
                tree(x + 6.476, z - 4.319, 12.423 + 3.39 * rnd(), i % 2 ? 0 : 6);
                tree(x - 6.282, z - 5.323, 11.419 + 4.712 * rnd(), 3);
            }

            tree(x - 6.117, v, 10.36 + 6.367 * rnd(), i % 2 ? 6 : 2);
            tree(x + 8.213, v, 11.36 + 5.73 * rnd(), i % 2 ? 3 : 6);

            for (const s of [-1, 1]) {
                for (let j = 0; j < 4; j++) {
                    plantedBed(x + (5.786 + j) * s, v - side * 0.921, 0.747 + 0.433 * rnd());
                }
            }
        }

        if (red) {
            const gate = ((1.5 + 0.246) * w) / 4;
            block(f, gate, -7.458, 3.456, 1.888, 1.32);
            block(f, gate, -8.713, 3.427, 0.812, 0.287);
            glow(f, gate, -7.743, 3.09, 0xff_ee_e2);
            pave(f, gate - 4.72, -17.796, w * 0.5 + 1.6, -6.29);
            pave(f, gate - 7.9, -24.313, w * 0.5 + 11.37, -12.739);
            pave(f, -w * 0.5 - 0.788, -9.41, gate + 1.643, -6.314);

            for (let i = 0; i < 15; i++) {
                const x = -45.626 + i * 4.966 + rnd() * 0.783;

                tree(x, -12.127 + 0.958 * Math.cos(x), 11.14 + rnd() * 7.43, getRowTreeType(i));

                if (i % 5 === 0) {
                    tree(x + 1.357, -10.511, 15.947 + rnd() * 2.961, 6);
                }

                for (let j = 0; j < 4; j++) {
                    plantedBed(x + j * 1.182, -10.432, 0.897 + 0.483 * rnd());
                }
            }
        } else {
            // leave a sight line from the approach to the panel on the north-west corner
            for (let i = 0; i < 60; i++) {
                const x = -59.72 + rnd() * 125.719;
                const innerZ = 10.88 + rnd() * 23.77;

                if (x > 51 && innerZ > 13.561) {
                    continue;
                }

                tree(x, innerZ, 9.44 + rnd() * 8.531, getCourtyardTreeType(i));

                if (i % 3 === 1) {
                    tree(x - 1.833, innerZ + 1.774, 10.274 + rnd() * 8.133, 6);
                }
            }

            for (const [x, innerZ, h, k] of [
                [-60.131, 11.863, 14.16, 6],
                [-57.404, 19.621, 16.407, 6],
                [-53.817, 19.65, 13.674, 0],
                [-46.63, 34.415, 16.69, 3],
            ]) {
                tree(x, innerZ, h, k);
            }

            hedge(f, -60.496, 11.683, -32.175, 11.722, 0.921);
        }
    }

    for (const [id, core, left, right] of prospektArcadeRows) {
        const {f, tree, plantedBed, bench, porch} = estate(id, PI);
        const b = architecture[id];
        const sub = [left, right].filter(Boolean);
        addBuildingVolumes(b, f, [[...core, 27.56], ...sub.map(v => [...v, 4.118])]);
        const [x0, z0, x1, z1] = core;
        const rnd = random(925 + id);
        const row = getPorticoPositions(core);

        for (const [i, x] of row.entries()) {
            porch(x, z0, PI);
            pave(f, x - 1.42, z0 - 7.822, x + 1.423, z0 - 1.15);
            bench(x + 3.958, z0 - 1.51, PI);
            tree(x - 5.06, z0 - 2.396, 10.81 + rnd() * 6.479, i % 3 ? 6 : 0);

            for (let j = 0; j < 4; j++) {
                plantedBed(x - 6.427 - j * 1.173, z0 - 1.235, 0.76 + 0.564 * rnd());
            }

            for (let j = 0; j < 3; j++) {
                plantedBed(x + 6.475 + j * 1.215, z0 - 1.416, 0.741 + 0.453 * rnd());
            }
        }

        const a = left ? left[2] : x0,
            c = right ? right[0] : x1;

        for (const v of sub) {
            const [x, z, u, r] = v;
            pave(f, x - 1.788, r - 1.61, u + 1.482, r + 6.483);
            const outer = v === left ? x - 2.06 : u + 2.06;
            pave(f, outer - 2.239, z - 2.863, outer + 2.239, r + 4.257);
            const middle = v === left ? x0 : x1;
            const end = v === left ? x : u;

            pave(
                f,
                Math.min(middle, end) - 0.137,
                z - 7.41,
                Math.max(middle, end) + 0.024,
                z + 1.018,
            );

            for (const s of [-1, 1]) {
                const lightX = (middle + end) * 0.5;
                const l = (middle + end) * 0.5 + s * 2.569;
                block(f, l, z - 0.931, 4.056, 1.072, 1.15);
                glow(f, lightX + s * 5.81, r + 1.098, 3.21, s > 0 ? 0xff_be_6e : 0xf9_d4_91);
            }
        }

        for (let i = 0; i < 33; i++) {
            const u = a + 2.526 + ((c - a - 5.076) * (i + rnd() * 0.783)) / 33;
            const v = z1 + 2.293 + rnd() * 10.856;

            if (cityData.foot(...f.at(u, v), 1.27)) {
                continue;
            }

            tree(u, v, 10.4 + rnd() * 8.979, getTreeType(rnd));

            if (i % 4 === 0) {
                tree(u + 0.751, v + 1.317, 11.646 + rnd() * 6, 6);
            }
        }

        for (let i = 0; i < (c - a) * 0.228; i++) {
            const u = a + 3.479 + rnd() * (c - a - 6.91),
                z = 5.1 + rnd() * 5.28;

            if (cityData.foot(...f.at(u, z), 2.167)) {
                continue;
            }

            for (let j = 0; j < 5; j++) {
                plantedBed(
                    u + Math.cos(j * 2.18) * 1.561,
                    z + Math.sin(j * 0.994) * 1.817,
                    1.344 + rnd() * 0.419,
                );
            }
        }

        for (let i = 0; i < 9; i++) {
            const u = a + 1.46 + (i * (c - a - 2.98)) / 9;

            if (u > a + 3.487 && u < c - 3.237 && !cityData.foot(...f.at(u, z1 + 2.125), 2.639)) {
                hedge(f, u - 3.2, z1 + 2.14, u + 3.036, z1 + 2.141, 0.732 + 0.175 * rnd());
            }
        }
    }

    {
        const {f, tree, plantedBed, bench, porch} = estate(2896, PI);

        for (const [x, z] of [
            [-14.838, -14.435],
            [15.592, -2.72],
        ]) {
            porch(x, z, PI);
            bench(x + 4.312, z - 1.785, PI);
            bench(x - 4.348, z - 1.744, PI);

            for (let j = 0; j < 5; j++) {
                plantedBed(
                    x - 6.427 - j * 1.391,
                    z - 1.414,
                    1.17 + 0.293 * Math.sin(j + z),
                    j === 1 ? 1 : 2,
                );
            }

            for (let j = 0; j < 4; j++) {
                plantedBed(x + 7.395 + j * 1.263, z - 1.475, 1.28 + 0.3 * Math.cos(j + z));
            }
        }

        pave(f, 11.38, -17.811, 19.564, -6.27);

        for (const [x, z] of [
            [10.791, -13.061],
            [20.512, -12.833],
        ]) {
            block(f, x, z, 0.097, 1.482, 0.599, 'rail');
        }

        hedge(f, 11.182, -7.967, 10.987, -12.143, 0.881);
        hedge(f, 20.18, -7.916, 20.222, -11.673, 0.914);

        for (const s of [-1, 1]) {
            for (let i = 0; i < 5; i++) {
                plantedBed(15.615 + s * 3.672, -7.816 - i * 0.88, 0.571, i % 2 ? 1 : 0);
            }
        }

        for (const [x, z, h, k] of [
            [-25.33, -16.592, 12.81, 3],
            [-7.87, -16.566, 14.864, 6],
            [-4.08, -17.231, 12.763, 0],
            [4.72, -8.619, 15.148, 2],
            [9.297, -6.196, 12.411, 3],
            [23.817, -6.864, 13.631, 0],
            [26.446, -11.559, 15.813, 0],
            [6.523, -11.437, 10.821, 1],
            [7.129, -13.775, 6.422, 4],
            [-26.814, 12.243, 14.561, 2],
            [-24.32, 15.688, 16.381, 0],
            [-21.234, 8.468, 12.33, 4],
            [-16.279, 16.847, 16.133, 3],
            [-11.357, 10.917, 9.01, 4],
            [-8.23, 11.653, 15.33, 2],
            [-7.41, 19.813, 12.45, 0],
            [-4.683, 15.326, 13.84, 0],
            [1.658, 19.028, 14.116, 5],
            [19.237, 18.922, 12.331, 4],
            [22.993, 19.431, 13.879, 0],
            [27.781, 18.13, 15.471, 3],
            [32.955, 14.65, 14.585, 2],
            [34.751, 11.114, 13.472, 4],
            [36.434, 3.664, 14.718, 6],
            [33.631, -2.05, 15.893, 0],
            [33.643, -6.672, 14.874, 2],
            [34.199, -10.835, 15.848, 6],
        ]) {
            tree(x, z, h, k);
        }

        for (let i = 0; i < 30; i++) {
            const x = -25.118 + i * 1.872;

            plantedBed(
                x,
                x < 0 ? 6.816 + Math.sin(i) : 16.924 + 1.184 * Math.cos(i),
                1.217 + 0.34 * Math.cos(3 * i),
            );
        }
    }

    return helpers;
};
