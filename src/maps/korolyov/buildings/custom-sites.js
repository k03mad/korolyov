import {buildCompactPanelBlock} from '../../../city/architecture/apartments/compact-panel-block.js';
import {
    buildBalconies,
    buildCondenser,
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildTowerRoof,
} from '../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../city/architecture/apartments/walls.js';
import {buildKorolyovaWestLowRise} from '../../../city/architecture/low-rise-houses.js';
import {buildRoadSignGroup} from '../../../city/roads/restriction-signs.js';
import {registerKinokvartalSites} from '../districts/kinokvartal/sites.js';
import {registerArzhakovaStopShops} from '../districts/kostino/arzhakova-shops.js';
import {buildKostinoFactoryKitchen} from '../districts/kostino/commune.js';
import {registerDzerzhinskogoClassicalHouses} from '../districts/kostino/dzerzhinskogo-classical-houses.js';
import {
    buildDzerzhinskogo30a,
    buildKostinoSwitchgearBuilding,
} from '../districts/kostino/dzerzhinskogo-tower.js';
import {registerKostinoPalaceQuarterBuildings} from '../districts/kostino/palace-quarter-buildings.js';
import {registerKostinoPondHouses} from '../districts/kostino/pond-houses.js';
import {registerKostinoPondWestBuildings} from '../districts/kostino/strela-factory.js';
import {registerFactory} from '../districts/pervomaysky/factory/houses.js';
import {registerPervomayskyHospital} from '../districts/pervomaysky/hospital.js';
import {registerStadium} from '../districts/pervomaysky/kosmos.js';
import {registerKarusel} from '../districts/pervomaysky/lapino/karusel.js';
import {registerOldSchool} from '../districts/pervomaysky/lapino/old-school.js';
import {registerShkolnyHouses} from '../districts/pervomaysky/lapino/shkolny-houses.js';
import {registerLapinoManor} from '../districts/pervomaysky/lapino/terraces.js';
import {registerMillCorner} from '../districts/pervomaysky/mill-corner.js';
import {registerMillHouses} from '../districts/pervomaysky/mill-houses.js';
import {registerRechnaya} from '../districts/pervomaysky/rechnaya/houses.js';
import {registerSchool2} from '../districts/pervomaysky/school-2.js';
import {registerWorkersHouses} from '../districts/pervomaysky/workers-houses.js';
import {buildYubileynyDocumentsCentre} from '../districts/yubileyny/central-square.js';
import {buildPionerskaya6} from '../districts/yubileyny/pionerskaya-6.js';
import {
    buildPionerskayaFruitStalls,
    buildTikhonravovaOffices,
    buildYubileynyPressKiosk,
    buildLozhkaBakery,
} from '../districts/yubileyny/pionerskaya-market.js';
import {
    buildTikhonravovaCornerStores,
    buildTikhonravovaBrewHouse,
    buildCherryGardenHall,
    buildTikhonravovaCoffeeOffice,
    buildTikhonravova21Offices,
} from '../districts/yubileyny/shops.js';
import {registerZagoryansky} from '../districts/zagoryansky/station-square.js';
import {buildEnergiaSquareKiosk} from '../landmarks/energia/entrance.js';
import {buildFireStation20} from '../landmarks/energia/fire-station-20.js';
import {buildGrabinaEntrance, buildGrabinaWing} from '../landmarks/energia/grabina-entrance.js';
import {createSiteFrame} from '../landmarks/site-frames.js';
import {chaikinaBuildingSpecs} from '../parks/chaikina/grounds-plan.js';
import {buildChaikinaChalet, buildChaikinaGarage} from '../parks/chaikina/houses.js';
import {buildSchool20, buildSchool20PrimaryWing} from '../parks/chaikina/school-20.js';
import {registerValveHouses} from '../parks/greenway/valve-houses.js';
import {buildKraftManorHouse} from '../parks/kraft/manor-house.js';
import {buildPapaninHouse, buildPapaninParkAnnex} from '../parks/papaninskaya-dacha/buildings.js';
import {
    buildBlueYardPlayground,
    buildCourtyardPlayground,
} from '../parks/playgrounds/playground-equipment.js';
import {tenistyBuildings} from '../parks/tenisty/grounds.js';
import {
    buildKomitetskyLesPanelHouse,
    buildKomitetskyLes15,
    buildMayakovskogoTower,
} from '../parks/tenisty/komitetsky-les-houses.js';
import {
    buildPushkinskaya13,
    buildPushkinskaya15,
    buildPushkinskaya21,
} from '../parks/tenisty/pushkinskaya-houses.js';
import {buildPushkinskayaShoppingCenter} from '../parks/tenisty/pushkinskaya-shopping-center.js';
import {
    buildSchool12,
    buildTenistyServiceBuilding,
    buildTenistySteelTank,
    buildTenistyCottage,
} from '../parks/tenisty/school-12.js';
import {registerTsvetaevaGarages} from '../parks/tsvetaeva/garages.js';
import {tsvetaevaBuildingSpecs} from '../parks/tsvetaeva/grounds-plan.js';
import {
    buildTsvetaevaMuseumDacha,
    buildTsvetaevaMuseumLodge,
} from '../parks/tsvetaeva/museum-dacha.js';
import {buildOmegaHouse, buildUritskogo10} from '../parks/tsvetaeva/omega-houses.js';
import {registerBolshevoForecourt} from '../railway/bolshevo/forecourt/pavilions.js';
import {registerEastCorner} from '../railway/bolshevo/school-quarter/east-corner.js';
import {registerGrazhdanskayaCorner} from '../railway/bolshevo/school-quarter/grazhdanskaya.js';
import {registerBolshevoSchoolQuarter} from '../railway/bolshevo/school-quarter/railway-houses.js';
import {registerSchoolGardens} from '../railway/bolshevo/school-quarter/school-gardens.js';
import {registerSchoolStreet} from '../railway/bolshevo/school-quarter/school-street.js';
import {registerSecondTurn} from '../railway/bolshevo/school-quarter/second-turn.js';
import {registerBalconyLane} from '../railway/bolshevo/shkolnaya-east/balcony-lane.js';
import {registerGarageCourt} from '../railway/bolshevo/shkolnaya-east/garage-court.js';
import {registerSchoolBend} from '../railway/bolshevo/shkolnaya-east/school-bend.js';
import {registerWoodLane} from '../railway/bolshevo/shkolnaya-east/wood-lane.js';
import {registerVodoprovodnayaShops} from '../railway/chelyuskinskaya/vodoprovodnaya.js';
import {grabinaHouseIds} from '../railway/podlipki-dachnye/station-square-plan.js';
import {buildValentinovkaTicketOffice} from '../railway/valentinovka/station.js';
import {registerGrazhdanskyLane} from '../streets/1-y-grazhdansky/gardens.js';
import {registerShkolnyCorner} from '../streets/1-y-grazhdansky/shkolny-corner.js';
import {registerInstituteBuildings} from '../streets/2-ya-institutskaya/campus-buildings.js';
import {registerCampusHouses} from '../streets/2-ya-institutskaya/campus-houses.js';
import {registerCampusShops} from '../streets/2-ya-institutskaya/campus-shops.js';
import {buildInstitutskaya26A} from '../streets/2-ya-institutskaya/house-26a.js';
import {registerInstitutskayaYards} from '../streets/2-ya-institutskaya/housing-yards.js';
import {registerLukomorye} from '../streets/2-ya-institutskaya/lukomorye.js';
import {angledBlockIds} from '../streets/50-letiya-vlksm/angled-blocks-plan.js';
import {buildAssortidaBakery} from '../streets/50-letiya-vlksm/assortida.js';
import {buildVlksm13VChizhik} from '../streets/50-letiya-vlksm/chizhik.js';
import {buildVlksm4G} from '../streets/50-letiya-vlksm/crescent-4g.js';
import {buildVlksmGreatWall} from '../streets/50-letiya-vlksm/great-wall.js';
import {buildVlksm2A} from '../streets/50-letiya-vlksm/house-2a.js';
import {buildMegapolisMarketFixtures} from '../streets/50-letiya-vlksm/megapolis-newsstand.js';
import {buildMegapolisCentre, buildMegapolisShops} from '../streets/50-letiya-vlksm/megapolis.js';
import {buildNovyePodlipkiBoilerHouse} from '../streets/50-letiya-vlksm/novye-podlipki-boiler-house.js';
import {buildVlksmPairedBlocks} from '../streets/50-letiya-vlksm/paired-blocks.js';
import {buildRadiusCentre} from '../streets/50-letiya-vlksm/radius.js';
import {buildTermaCentre, buildTersusCentre} from '../streets/50-letiya-vlksm/tersus-and-terma.js';
import {buildVlksm10DSubstationMural} from '../streets/50-letiya-vlksm/woodland-mural.js';
import {
    buildVlksmYouthTower,
    buildVlksmServiceCourt,
} from '../streets/50-letiya-vlksm/youth-court.js';
import {buildVlksmPlayground} from '../streets/50-letiya-vlksm/youth-playground.js';
import {buildGymnasium18} from '../streets/akademika-legostaeva/gymnasium.js';
import {
    buildParadPlanetApartments,
    buildParadPlanetGarage,
    buildParadPlanetSubstation,
} from '../streets/akademika-legostaeva/parad-planet.js';
import {buildLegostaevaPreschool} from '../streets/akademika-legostaeva/preschool.js';
import {buildIsaevBureau} from '../streets/bogomolova/isaev.js';
import {
    buildBoldyrevaOffice,
    buildBoldyrevaFlats,
    buildBoldyrevaWaveGarage,
} from '../streets/boldyreva/houses-and-offices.js';
import {buildBoldyreva5} from '../streets/boldyreva/tower-5.js';
import {buildUltramarinCentre} from '../streets/boldyreva/ultramarin.js';
import {buildWestApproachBillboard} from '../streets/bolshevskoe-shosse/approach-billboards.js';
import {buildDelfinFitnessClub} from '../streets/bolshevskoe-shosse/delfin.js';
import {
    buildDvoryanskoeGnezdoAnnex,
    buildDvoryanskoeGnezdo,
    buildDvoryanskoeGnezdoPier,
} from '../streets/bolshevskoe-shosse/dvoryanskoe-gnezdo.js';
import {
    buildBolshevskoeSauna,
    buildPondWorkshops,
    buildPondsideHouse,
} from '../streets/bolshevskoe-shosse/pond-buildings.js';
import {
    buildTechnicalCollege,
    buildTechnicalCollegeEastWing,
} from '../streets/bolshevskoe-shosse/technical-college.js';
import {
    westApproachBillboards,
    westApproachForecourts,
} from '../streets/bolshevskoe-shosse/west-approach-plan.js';
import {
    buildWestApproachWorkshop,
    buildWestApproachCarWash,
    buildMalinki,
} from '../streets/bolshevskoe-shosse/west-services.js';
import {
    buildBolshevskoeTyreShop,
    buildKaliningradskayaAutoService,
    buildVehicleInspectionBooth,
    buildTikhonravovaGroceryHub,
} from '../streets/bolshevskoe-shosse/yubileyny-turn-shops.js';
import {buildBurkovoMarketStalls} from '../streets/burkovo/market-stalls.js';
import {
    buildDekabristovCornerHouse,
    buildMatrosovaCornerTower,
} from '../streets/dekabristov/corner-houses.js';
import {
    buildDekabristovEastFlats,
    buildKosmonavtov10ADaycare,
    buildKosmonavtov10AYard,
    buildDekabristovKitchen,
} from '../streets/dekabristov/east-blocks.js';
import {buildDekabristovOrangeYard} from '../streets/dekabristov/orange-courtyard.js';
import {
    buildDzerzhinskogoAssemblyHall,
    buildLenina10AProductionWing,
    buildDzerzhinskogo4AOffice,
} from '../streets/dzerzhinskogo-passage/industrial-buildings.js';
import {registerClinicServices} from '../streets/dzerzhinskogo/clinic-services.js';
import {buildDzerzhinskogoClinic} from '../streets/dzerzhinskogo/clinic.js';
import {buildDzerzhinskogo4A} from '../streets/dzerzhinskogo/house-4a.js';
import {registerDzerzhinskogoCorner} from '../streets/dzerzhinskogo/house-9.js';
import {buildFrunze19Corvette} from '../streets/frunze/clinic-19.js';
import {buildFrunze1DK2, buildFrunze1DK1} from '../streets/frunze/colosseum.js';
import {buildFrunze21Notary, buildFrunze21AAvangard} from '../streets/frunze/corner-21.js';
import {buildFrunzeCornerHouse, buildFrunzeVilla} from '../streets/frunze/heritage-houses.js';
import {registerFrunzeCourt} from '../streets/frunze/historic-court/block.js';
import {buildFrunze4Podmoskovie, buildFrunze17Asia} from '../streets/frunze/hotel-and-shops.js';
import {buildOrionBusinessCentre, buildOrionApartments} from '../streets/frunze/orion.js';
import {buildPodlipkiMall} from '../streets/frunze/podlipki-mall.js';
import {buildLeonovUniversityBuilding2} from '../streets/gagarina/leonov-university.js';
import {buildGagarina22RainbowSchool} from '../streets/gagarina/rainbow-school.js';
import {
    buildGorkogo12Flats,
    buildGorkogo14Flats,
    buildGorkogo12AOffice,
} from '../streets/gorkogo/arched-houses.js';
import {
    buildGorkogo3AAtrium,
    buildGorkogoServiceShed,
    buildRomashkaShop,
} from '../streets/gorkogo/atrium-and-shops.js';
import {buildGorkogo64, registerGorkogoCorner} from '../streets/gorkogo/house-64.js';
import {
    buildGorkogo3,
    buildGorkogo4,
    buildGorkogoTwinBlock,
    buildGorkogo4G,
    buildGorkogo25,
} from '../streets/gorkogo/houses.js';
import {buildKometa} from '../streets/gorkogo/kometa.js';
import {buildGorkogo14GMarket, buildGorkogo14VAutoPaintShop} from '../streets/gorkogo/market.js';
import {ATRIUM_FRONT_ANGLE} from '../streets/gorkogo/pioner-plan.js';
import {
    buildPionerCentre,
    buildPionerBackOffice,
    buildGorkogo2A,
} from '../streets/gorkogo/pioner.js';
import {
    buildVesnaCentre,
    buildGorkogoMarketHall,
    buildGorkogo6Zh,
    buildGorkogo6GStalls,
    buildGorkogo6EHealthShops,
} from '../streets/gorkogo/vesna.js';
import {registerColonnades} from '../streets/grabina/colonnades/houses.js';
import {registerGrabinaCorners} from '../streets/grabina/corners.js';
import {registerFireStationQuarter} from '../streets/grabina/fire-station/houses.js';
import {registerGrabinaCourts} from '../streets/grabina/houses-13-17.js';
import {buildGrabinaFlats, buildGrabina14A} from '../streets/grabina/houses.js';
import {registerGrabinaMinimarket} from '../streets/grabina/minimarket.js';
import {registerGrabinaPreschool} from '../streets/grabina/preschool.js';
import {registerStationLane} from '../streets/grabina/station-lane/houses.js';
import {registerGrabinaTowers} from '../streets/grabina/towers.js';
import {registerUyut} from '../streets/grabina/uyut/house.js';
import {buildAlyonka} from '../streets/isaeva/alyonka.js';
import {buildIsaevaCornerShops, buildIsaevaNewsstands} from '../streets/isaeva/corner-shops.js';
import {
    buildIsaeva2AFurHouse,
    buildIsaevaRedArcade,
    buildIsaeva2BDepot,
} from '../streets/isaeva/fur-house.js';
import {isaevaEastRow} from '../streets/isaeva/houses-2-10-plan.js';
import {buildIsaevaPanelHouses} from '../streets/isaeva/houses-2-10.js';
import {buildIsaeva3B, buildIsaeva7} from '../streets/isaeva/north-side.js';
import {buildIsaeva5, buildIsaeva6A} from '../streets/isaeva/polevoy-shops.js';
import {registerCentralCourts} from '../streets/kalinina/central-courts/houses.js';
import {buildKalininaGarage} from '../streets/kalinina/garage-exits.js';
import {garagePosition} from '../streets/kalinina/garage-ramp.js';
import {buildKalininaFlats} from '../streets/kalinina/houses.js';
import {buildMegalitComplex} from '../streets/kalinina/megalit.js';
import {buildNovayaZarya} from '../streets/kalinina/novaya-zarya.js';
import {buildPaintedStation} from '../streets/kalinina/painted-substation.js';
import {registerPostOfficeBlock} from '../streets/kalinina/post-office-block.js';
import {buildSigmaBusinessCenter} from '../streets/kalinina/sigma-center.js';
import {buildStationFlats} from '../streets/kalinina/station-flats.js';
import {buildKalininaTower} from '../streets/kalinina/towers.js';
import {getKalininaTurn, paintedStation, kalininaYard} from '../streets/kalinina/yard-plan.js';
import {buildKalininaPlayground} from '../streets/kalinina/yard-playground.js';
import {buildKaliningradskayaYardFixtures} from '../streets/kaliningradskaya/courtyard-lighting.js';
import {buildHardwareStore} from '../streets/kaliningradskaya/hardware-store.js';
import {buildKaliningradskaya17Block1} from '../streets/kaliningradskaya/house-17-1.js';
import {buildKaliningradskaya17Block2} from '../streets/kaliningradskaya/house-17-2.js';
import {buildKaliningradskaya17Block4} from '../streets/kaliningradskaya/house-17-4.js';
import {registerKaliningradskaya9Sites} from '../streets/kaliningradskaya/houses-9.js';
import {buildKaliningradskyPassage2} from '../streets/kaliningradskaya/kaliningradsky-passage-2.js';
import {buildKaliningradskaya15} from '../streets/kaliningradskaya/medical-centre.js';
import {
    buildKaliningradskyPassageLights,
    buildKaliningradskyHeatingPipe,
} from '../streets/kaliningradskaya/passage-utilities.js';
import {registerPokoleniePervykhSites} from '../streets/kaliningradskaya/pokolenie-pervykh.js';
import {buildKarlaMarksaApartments} from '../streets/karla-marksa/apartments.js';
import {registerMarksaFlats} from '../streets/karla-marksa/brick-flats.js';
import {registerClinicBlock} from '../streets/karla-marksa/clinic/block.js';
import {registerMarketWings} from '../streets/karla-marksa/dom-byta-entrance.js';
import {buildKarlaMarksa1A} from '../streets/karla-marksa/dom-byta.js';
import {registerHistoricCourt} from '../streets/karla-marksa/historic-court/block.js';
import {buildMarksa6A} from '../streets/karla-marksa/house-6a.js';
import {buildStrekalovaKiosks} from '../streets/karla-marksa/market-pavilions.js';
import {registerMarksaNorth} from '../streets/karla-marksa/north-block.js';
import {buildRocketDesignersHouse} from '../streets/karla-marksa/rocket-designers-houses.js';
import {registerSouthCourt} from '../streets/karla-marksa/south-court/block.js';
import {buildStationPlayground} from '../streets/karla-marksa/station-playground.js';
import {stationYard, substationPosition} from '../streets/karla-marksa/station-yard-plan.js';
import {buildStrekalovaShopRow} from '../streets/karla-marksa/strekalova-shops.js';
import {buildSubstation27} from '../streets/karla-marksa/substation-27.js';
import {
    buildKarlaMarksa18,
    buildTsiolkovskogo14,
    buildTsiolkovskogo14A,
} from '../streets/karla-marksa/tsiolkovskogo-corner.js';
import {
    buildKirovaChildrensLibrary,
    buildKirova3AGrocery,
    buildKirovaBrickTower,
} from '../streets/kirova/brick-houses.js';
import {registerShapkinFronts} from '../streets/kirova/shapkin-fronts.js';
import {buildKirova1Market, buildKirova7Shops} from '../streets/kirova/shops-1-7.js';
import {
    buildLenina17,
    buildOktyabrskaya4Office,
    buildGagarinaPostCorner,
    buildKirovaDiagonalHouse,
    buildGagarina15CornerHouse,
} from '../streets/kirova/south-blocks.js';
import {buildAvocadoShop} from '../streets/kominterna/avocado-shop.js';
import {
    buildKominternaDesignersHouse,
    buildKominternaCornerHouse,
    buildTsiolkovskogo4a,
} from '../streets/kominterna/designers-house.js';
import {buildKominterna17} from '../streets/kominterna/house-17.js';
import {buildKominterna10, buildKominterna12} from '../streets/kominterna/houses-10-12.js';
import {
    buildKominternaLeninaFlats,
    buildLenina15AdvocatesHouse,
    buildLenina4Orthopedics,
    buildOktyabrskaya8,
} from '../streets/kominterna/lenina-corner.js';
import {buildKominternaShopRow} from '../streets/kominterna/retail-row.js';
import {
    buildKominternaAuditOffice,
    buildTsiolkovskogoWalkup,
    buildKominterna8aMarket,
} from '../streets/kominterna/shops.js';
import {buildHalvaTeahouse, buildVictoriaShop} from '../streets/kominterna/teahouse-and-shops.js';
import {registerBirchYard} from '../streets/komitetskaya/birch-yard/brick-houses.js';
import {registerKomitetskayaGarages} from '../streets/komitetskaya/garages/cooperatives.js';
import {registerKomitetskaya3} from '../streets/komitetskaya/house-3.js';
import {registerKomitetskayaFlats} from '../streets/komitetskaya/houses-5.js';
import {registerPrecinct} from '../streets/komitetskaya/junction/precinct.js';
import {registerLyceumBend} from '../streets/komitetskaya/lyceum/bend.js';
import {registerEnergy} from '../streets/komitetskaya/lyceum/energy.js';
import {registerLyceum} from '../streets/komitetskaya/lyceum/school.js';
import {registerKomitetskayaCorner} from '../streets/komitetskaya/north-corner/corner-houses.js';
import {registerCourtHouses} from '../streets/komitetskaya/residential/court-houses.js';
import {registerBolshaya32} from '../streets/komitetskaya/residential/house-32.js';
import {registerWorks} from '../streets/komitetskaya/sidings/construction.js';
import {registerSidingGarages} from '../streets/komitetskaya/sidings/garages.js';
import {registerKomitetskayaSports} from '../streets/komitetskaya/sports/complex.js';
import {buildGlobusHypermarket} from '../streets/kommunalnaya/globus.js';
import {buildSuvorova8A, buildKommunalnaya38} from '../streets/kommunalnaya/houses.js';
import {registerKomsomolskayaFlats} from '../streets/komsomolskaya/brick-quartet.js';
import {registerKomsomolskayaYards} from '../streets/komsomolskaya/five-storey-houses.js';
import {registerGymnasium11} from '../streets/komsomolskaya/gymnasium.js';
import {registerGymnasiumPreschool} from '../streets/komsomolskaya/karusel.js';
import {registerSchool12} from '../streets/komsomolskaya/school-12.js';
import {registerStroiteleyFlats} from '../streets/kooperativny-proezd/brick-flats.js';
import {registerStroiteleyYard} from '../streets/kooperativny-proezd/courtyard-playground.js';
import {registerGymnasium9} from '../streets/kooperativny-proezd/gymnasium.js';
import {registerKindergartenYard} from '../streets/kooperativny-proezd/kindergarten-yard.js';
import {buildKooperativnayaKindergarten} from '../streets/kooperativny-proezd/kindergarten.js';
import {registerStroiteleyCentre} from '../streets/kooperativny-proezd/learning-centre.js';
import {registerPolevoyEntrance} from '../streets/kooperativny-proezd/polevoy-entrance.js';
import {registerPolevoyFlats} from '../streets/kooperativny-proezd/polevoy-flats.js';
import {buildKooperativnayaPost} from '../streets/kooperativny-proezd/post-office.js';
import {registerPostYard} from '../streets/kooperativny-proezd/post-yard.js';
import {buildVersal} from '../streets/kooperativny-proezd/versal.js';
import {
    buildStrekalovaLab,
    buildStrekalovaBakery,
    buildStrekalovaRetailOutlet,
} from '../streets/kosmonavta-strekalova/east-shops.js';
import {
    buildStrekalovaRetailRows,
    buildStrekalovaMarket,
    buildFrunzePickupPoint,
    buildFrunzeStorehouse,
    buildFrunzeCarWash,
} from '../streets/kosmonavta-strekalova/market.js';
import {buildKosmonavtovBank} from '../streets/kosmonavtov/public-spaces/bank-office.js';
import {buildCastleKindergarten} from '../streets/kosmonavtov/public-spaces/castle-kindergarten.js';
import {buildKosmonavtov22GorkogoCorner} from '../streets/kosmonavtov/public-spaces/gorkogo-corner.js';
import {buildKosmonavtovMosaicClinic} from '../streets/kosmonavtov/public-spaces/mosaic-clinic.js';
import {
    buildKosmonavtov36ABakery,
    buildKosmonavtov36VMarket,
    buildKosmonavtovNewsstand,
    buildKosmonavtov36BGrocery,
    buildKosmonavtov40A,
    buildAstronautMuralBuilding,
} from '../streets/kosmonavtov/public-spaces/north-end.js';
import {
    buildKosmonavtov1,
    buildKosmonavtov3a,
    buildKosmonavtovLongBlock,
    buildKosmonavtovSubstation,
} from '../streets/kosmonavtov/public-spaces/roundabout-houses.js';
import {buildTableTennisGardens} from '../streets/kosmonavtov/public-spaces/table-tennis-gardens.js';
import {
    buildKosmonavtovArchedHouse,
    buildKosmonavtovRearBlock,
} from '../streets/kosmonavtov/residential/arched-houses.js';
import {kosmonavtovBlueBlocks} from '../streets/kosmonavtov/residential/blue-corners-plan.js';
import {buildKosmonavtovBlueCorner} from '../streets/kosmonavtov/residential/blue-corners.js';
import {buildKosmonavtovBlueEntranceHouse} from '../streets/kosmonavtov/residential/blue-entrance-houses.js';
import {
    blueEntranceBuildings,
    getBlueEntranceRotation,
} from '../streets/kosmonavtov/residential/blue-entrances-plan.js';
import {
    buildKosmonavtov6,
    buildHeatingStation5,
} from '../streets/kosmonavtov/residential/house-6.js';
import {buildKosmonavtov11QuarterFlats} from '../streets/kosmonavtov/residential/house-11-blocks.js';
import {buildKosmonavtov37K1} from '../streets/kosmonavtov/residential/house-37k1.js';
import {
    buildKosmonavtov9,
    buildKosmonavtov5t,
} from '../streets/kosmonavtov/residential/houses-7-9.js';
import {
    buildNumberOneCentre,
    buildKosmonavtov10BCookery,
    buildNumberOneFlowerShop,
} from '../streets/kosmonavtov/residential/number-one.js';
import {buildKosmonavtovP43Tower} from '../streets/kosmonavtov/residential/p43-towers.js';
import {buildRedResidence} from '../streets/kosmonavtov/residential/red-residence/apartments.js';
import {
    buildKosmonavtovRainbowShop,
    buildKosmonavtovTwinKiosk,
    buildKosmonavtovSlab,
    buildKosmonavtovServiceUnit,
} from '../streets/kosmonavtov/residential/slabs-and-kiosks.js';
import {
    buildSolarCourtApartments,
    buildKosmonavtov27Apartments,
} from '../streets/kosmonavtov/residential/solar-homes.js';
import {
    buildStaggeredApartments,
    buildKosmonavtov13,
} from '../streets/kosmonavtov/residential/staggered-houses.js';
import {
    buildKosmonavtov16V,
    buildKosmonavtov48,
    buildKosmonavtov50,
} from '../streets/kosmonavtov/retail/avenue-services.js';
import {
    buildKosmonavtov26BDa,
    buildKosmonavtov26AMeatMarket,
    buildDaMarketFlorists,
} from '../streets/kosmonavtov/retail/da-market.js';
import {buildKosmonavtov20AHelios} from '../streets/kosmonavtov/retail/helios.js';
import {buildKosmonavtov34BJupiter} from '../streets/kosmonavtov/retail/jupiter.js';
import {buildLunokhodCourtyardHouse} from '../streets/kosmonavtov/retail/lunokhod-houses.js';
import {buildKosmonavtov23ALunokhod} from '../streets/kosmonavtov/retail/lunokhod.js';
import {
    buildKosmonavtovPressHouse,
    buildKosmonavtovVerny,
} from '../streets/kosmonavtov/retail/press-and-grocery.js';
import {buildPrestigeCentre} from '../streets/kosmonavtov/retail/prestige/shopping-centre.js';
import {
    buildPrestigeAsianCafe,
    buildPrestigeOzonCorner,
    buildPrestigeFlowerShop,
    buildPrestigeBazaar,
} from '../streets/kosmonavtov/retail/prestige/shops.js';
import {
    buildKosmonavtov33K1,
    buildKosmonavtov41K1Virtus,
} from '../streets/kosmonavtov/retail/retail-33-41.js';
import {buildSaturnCentre, buildSaturnAnnex} from '../streets/kosmonavtov/retail/saturn.js';
import {buildShipCentre} from '../streets/kosmonavtov/retail/ship-centre.js';
import {
    buildKosmonavtov30BShops,
    buildStadionnayaPickupPoint,
} from '../streets/kosmonavtov/retail/shops-30b.js';
import {
    buildStarCentre,
    buildKosmonavtov43BOffice,
    buildKosmonavtovGreenShopRow,
    buildStalingradskoyBitvy18,
} from '../streets/kosmonavtov/retail/star-centre.js';
import {buildLenina27Banks, buildGagarinaOlympiaBlock} from '../streets/lenina/bank-and-olympia.js';
import {
    buildLenina12Bathhouse,
    buildLeninaBathhouseYard,
    buildLenina10ATerrace,
} from '../streets/lenina/bathhouse.js';
import {buildBolshayaMedveditsaOffice} from '../streets/lenina/bolshaya-medveditsa.js';
import {buildLeninaFactoryKitchen} from '../streets/lenina/factory-kitchen.js';
import {buildLenina25B, buildLenina25A, buildLenina25Auchan} from '../streets/lenina/houses-25.js';
import {
    buildLenina2MedicalUnit,
    buildDzerzhinskogoMedicalWing,
} from '../streets/lenina/medical-unit-170.js';
import {
    buildDreamHotel,
    buildLeninaSettlementHouse,
    buildLeninaBrickSubstation,
} from '../streets/lenina/settlement.js';
import {buildLermontova10K2} from '../streets/lermontova/blue-tower.js';
import {buildLermontova10K3} from '../streets/lermontova/green-tower.js';
import {buildLermontova10K1} from '../streets/lermontova/red-tower.js';
import {registerBerezka} from '../streets/lesnaya/berezka/block.js';
import {buildLesnaya20Pizzeria} from '../streets/lesnaya/pizzeria.js';
import {
    buildLesnaya14ShoppingCentre,
    buildLesnaya14Pavilion,
} from '../streets/lesnaya/shopping-centre.js';
import {
    buildVertikalCentre,
    buildLesnaya14ACafe,
    buildAmberHouse,
} from '../streets/lesnaya/vertikal.js';
import {registerTerminal} from '../streets/lesnye-polyany/terminal.js';
import {
    buildStroiteleyApartments,
    buildStroiteley15,
    buildMatrosovaHouse,
} from '../streets/matrosova/houses.js';
import {buildVestaGallery, buildLeninskaya11Garage} from '../streets/mayakovskogo/vesta-gallery.js';
import {
    buildNesterenkoCarWash,
    buildTikhonravovaLawOffice,
    buildMoskovskayaWorkshop,
} from '../streets/moskovskaya/corner-workshops.js';
import {moskovskayaBuildings} from '../streets/moskovskaya/crossing-plan.js';
import {
    buildMoskovskayaWarehouseOffice,
    buildMoskovskayaFurnitureWorks,
    buildMoskovskaya15Grocery,
} from '../streets/moskovskaya/workshops.js';
import {
    buildNesterenkoStores,
    buildNesterenkoVeteransOffice,
    buildNesterenkoDrivingSchool,
} from '../streets/nesterenko/shops.js';
import {registerOboldinoBoard} from '../streets/oboldino/association.js';
import {buildOktyabrskaya6ArtsSchool} from '../streets/oktyabrskaya/arts-school.js';
import {buildOktyabrskayaCornerHouse} from '../streets/oktyabrskaya/corner-houses.js';
import {
    buildOktyabrskaya1Council,
    buildKominterna2Courthouse,
    buildOktyabrskaya3,
} from '../streets/oktyabrskaya/council-and-court.js';
import {buildOktyabrskaya5Shops} from '../streets/oktyabrskaya/dentistry-lane.js';
import {buildOktyabrskaya5Dentistry} from '../streets/oktyabrskaya/dentistry.js';
import {buildMaternityHospital} from '../streets/oktyabrskaya/maternity-hospital.js';
import {buildOldQuarterApartments} from '../streets/oktyabrskaya/old-quarter.js';
import {buildSchool1, buildSchool1PrimaryWing} from '../streets/oktyabrskaya/school-1.js';
import {buildSchool7, buildSchool7Hall} from '../streets/oktyabrskaya/school-7.js';
import {buildSunnyCityKindergarten} from '../streets/oktyabrskaya/sunny-city-kindergarten.js';
import {buildOktyabrskayaTwinHouse} from '../streets/oktyabrskaya/twin-houses.js';
import {CONSTELLATION_ROTATION} from '../streets/oktyabrsky-bulvar/constellation-plan.js';
import {buildOktyabrskiy26Constellation} from '../streets/oktyabrsky-bulvar/constellation.js';
import {buildOktyabrskiy3Europa} from '../streets/oktyabrsky-bulvar/europa.js';
import {buildOktyabrskiy14AFarmersMarket} from '../streets/oktyabrsky-bulvar/farmers-market.js';
import {
    buildOktyabrskiy2Parking,
    buildBoulevardGarageEntrance,
    buildBoulevardTyreShed,
} from '../streets/oktyabrsky-bulvar/parking-garage.js';
import {
    buildSchool5,
    buildMashenkaPreschool,
    buildOrbitaYouthClub,
} from '../streets/oktyabrsky-bulvar/school-5.js';
import {buildSofia} from '../streets/oktyabrsky-bulvar/sofia.js';
import {registerCanalEntrance} from '../streets/ordzhonikidze/canal-entrance.js';
import {buildGuardhouse} from '../streets/ordzhonikidze/guardhouse.js';
import {buildOrdzhonikidze2G} from '../streets/ordzhonikidze/house-2g.js';
import {buildNeptun} from '../streets/ordzhonikidze/neptun.js';
import {buildStorehouse} from '../streets/ordzhonikidze/storehouse.js';
import {pavlovaHouseRow} from '../streets/pavlova/block-plan.js';
import {buildPavlovaHouse} from '../streets/pavlova/houses.js';
import {buildPionerskaya30K9} from '../streets/pionerskaya/arches-30k9.js';
import {
    buildPionerskaya15Block1,
    buildPionerskaya15Block2,
    buildPionerskaya17,
} from '../streets/pionerskaya/blue-centre.js';
import {
    buildPionerskaya13K2Fitness,
    buildPionerskayaPodiumGarage,
} from '../streets/pionerskaya/ego-fitness.js';
import {
    buildPionerskayaGlassTower,
    buildPionerskayaOfficeWing,
} from '../streets/pionerskaya/glass-tower.js';
import {buildPionerskayaGoldenGallery} from '../streets/pionerskaya/golden-galleries.js';
import {buildPionerskaya13Tower} from '../streets/pionerskaya/golden-gates-13.js';
import {buildPionerskaya17And19Tower} from '../streets/pionerskaya/golden-gates-17-19.js';
import {buildLawInstitute} from '../streets/pionerskaya/law-institute.js';
import {buildSkazkaStores, buildSkazkaOffices} from '../streets/pionerskaya/skazka.js';
import {buildTsniimashEntrance, buildTsniimashOffice} from '../streets/pionerskaya/tsniimash.js';
import {buildLeonovTechnologyUniversity} from '../streets/pionerskaya/university.js';
import {buildProspektArcadeApartments} from '../streets/prospekt-korolyova/arcades/arcade-apartments.js';
import {prospektArcadeRows} from '../streets/prospekt-korolyova/arcades/arcade-plan.js';
import {buildKorolyova20And22Arcades} from '../streets/prospekt-korolyova/arcades/arcades-20-22.js';
import {buildKorolyova14GiftsArcade} from '../streets/prospekt-korolyova/arcades/gifts-arcade.js';
import {buildKorolyova6G} from '../streets/prospekt-korolyova/ark-6g.js';
import {buildKorolyova4, buildKorolyova2} from '../streets/prospekt-korolyova/brick-houses.js';
import {buildKorolyova3G, buildKorolyova5V} from '../streets/prospekt-korolyova/corner-houses.js';
import {
    buildProspektSlabBlock,
    buildProspektPointTower,
} from '../streets/prospekt-korolyova/even-side-houses.js';
import {getKorolyova28Wings} from '../streets/prospekt-korolyova/house-28-plan.js';
import {buildKrupskayaLibrary} from '../streets/prospekt-korolyova/krupskaya-library.js';
import {
    buildKorolyovaLowRise,
    buildKorolyova6DOffices,
} from '../streets/prospekt-korolyova/low-rise-and-offices.js';
import {buildOrbitaSportsCentre} from '../streets/prospekt-korolyova/orbita.js';
import {buildPalychMeatShop} from '../streets/prospekt-korolyova/palych.js';
import {registerPreschool4B} from '../streets/prospekt-korolyova/preschool-4b.js';
import {canalSlabs} from '../streets/prospekt-korolyova/residential/canal-houses-plan.js';
import {buildCanalHouse} from '../streets/prospekt-korolyova/residential/canal-houses.js';
import {buildKorolyova11A} from '../streets/prospekt-korolyova/residential/house-11a.js';
import {buildProspektKorolyova28A} from '../streets/prospekt-korolyova/residential/house-28a.js';
import {buildSidingStreetFixtures} from '../streets/prospekt-korolyova/residential/siding-strip.js';
import {buildStatusCentre} from '../streets/prospekt-korolyova/residential/status.js';
import {buildVialDentalClinic} from '../streets/prospekt-korolyova/vial-clinic.js';
import {
    buildPushkinskayaPanelHouse,
    buildLeninskayaRowHouse,
    buildPushkinskayaOffices,
    buildPushkinskayaBrickHouse,
    buildGabledCottage,
    buildPushkinskayaLaneBuilding,
} from '../streets/pushkinskaya/houses.js';
import {buildSadovaya7A} from '../streets/sadovaya/administration.js';
import {registerSadovayaBrickRow} from '../streets/sadovaya/brick-row.js';
import {registerSadovayaCourts} from '../streets/sadovaya/courts.js';
import {buildSadovaya5APreschool} from '../streets/sadovaya/preschool.js';
import {buildCourtyardAwning, buildSadovaya4B} from '../streets/sadovaya/shelters.js';
import {registerShopHouse} from '../streets/sadovaya/shop-house.js';
import {registerSvetlyachok} from '../streets/sadovaya/svetlyachok/houses.js';
import {registerTrudovayaCorner} from '../streets/sadovaya/trudovaya-corner.js';
import {buildShosseynayaMarket} from '../streets/shosseynaya/market.js';
import {registerServiceYard} from '../streets/shosseynaya/service-yard.js';
import {registerMarketShops} from '../streets/sovetskaya/market-shops.js';
import {registerPublicServices} from '../streets/sovetskaya/public-services.js';
import {
    buildRiverParkApartments,
    buildSovetskayaAnnexes,
} from '../streets/sovetskaya/river-park-houses.js';
import {buildRiverParkMall} from '../streets/sovetskaya/river-park-mall.js';
import {registerRomashka} from '../streets/sovetskaya/romashka.js';
import {
    buildBurkovsky52A,
    buildRusskayaIzbaMarket,
    buildSovetskaya36AMarket,
    buildSovetskayaGrill,
} from '../streets/sovetskaya/shops.js';
import {registerStationHouses} from '../streets/stantsionnaya/clinic-court.js';
import {
    buildStantsionnayaCarService,
    buildStantsionnayaBuildersYard,
} from '../streets/stantsionnaya/workshops.js';
import {buildRazina8A, buildRazina6} from '../streets/stepana-razina/houses.js';
import {buildRazina8Supermarket} from '../streets/stepana-razina/supermarket.js';
import {
    buildRazinaMuralBuildings,
    buildRazinaYardUtilityBuilding,
} from '../streets/stepana-razina/yard-murals.js';
import {registerAmbulanceStation} from '../streets/stroiteley/ambulance-station.js';
import {registerMatrosovaCorner} from '../streets/stroiteley/matrosova.js';
import {registerStroiteleyPreschool} from '../streets/stroiteley/preschool.js';
import {registerWestCourts} from '../streets/stroiteley/west-courts.js';
import {registerWestFlats} from '../streets/stroiteley/west-flats.js';
import {suvorovaCourtyardBuildings, suvorovaSlabBlocks} from '../streets/suvorova/block-plan.js';
import {buildSuvorovaBoilerHouse} from '../streets/suvorova/boiler-house.js';
import {
    buildSuvorovaTwoStoreyHouse,
    buildSuvorovaPostwarHouse,
    buildSuvorovaFiveStoreyHouse,
    buildSuvorova7APickupPoint,
} from '../streets/suvorova/courtyard-houses.js';
import {buildSuvorova8Pyaterochka} from '../streets/suvorova/pyaterochka.js';
import {
    buildZhilservisOffice,
    buildSuvorovaHeatingStation,
} from '../streets/suvorova/service-yard.js';
import {buildSuvorova16A, buildSuvorovaSteppedBlock} from '../streets/suvorova/slab-blocks.js';
import {
    buildSuvorovaSocialFund,
    buildSuvorovaYardGarages,
} from '../streets/suvorova/social-fund.js';
import {buildSuvorovaTwinTowers, buildSuvorova17B} from '../streets/suvorova/towers.js';
import {registerGardenHouses} from '../streets/svobodnaya/lane-houses.js';
import {registerDurylinEstate} from '../streets/svobodnaya/museum-estate.js';
import {
    buildTarasovskaya25,
    buildTarasovskayaClinic,
    buildTarasovskayaCottage,
} from '../streets/tarasovskaya/textile-quarter.js';
import {buildTereshkovoy14FlowerShop} from '../streets/tereshkovoy/flower-shop.js';
import {buildTereshkovoy4} from '../streets/tereshkovoy/house-4.js';
import {registerFirstYard} from '../streets/tikhomirovoy/first-yard/five-storey-houses.js';
import {tikhomirovoyHouseRow} from '../streets/tikhomirovoy/housing-plan.js';
import {registerCosmicQuarterSites} from '../streets/tikhonravova/cosmic-quarter.js';
import {
    buildTikhonravova40,
    buildTikhonravova42,
    buildTikhonravova44RetailCentre,
} from '../streets/tikhonravova/east-blocks.js';
import {
    buildTikhonravovaVoentorg,
    buildTikhonravovaPinkTower,
} from '../streets/tikhonravova/elayt-gallery.js';
import {elaytCentreBlocks, tikhonravovaTowerPlots} from '../streets/tikhonravova/elayt-plan.js';
import {buildElaytShoppingCentre} from '../streets/tikhonravova/elayt.js';
import {buildTikhonravova27, buildTikhonravovaAnnex} from '../streets/tikhonravova/house-27.js';
import {buildTikhonravova35Block} from '../streets/tikhonravova/houses-35.js';
import {
    buildMusicSchool,
    buildDistrictMuseum,
    buildBakeryAndFlowers,
} from '../streets/tikhonravova/park-fronts.js';
import {registerTorfShop} from '../streets/torfopredpriyatie/shop.js';
import {registerChamber} from '../streets/trudovaya/chamber.js';
import {registerTrudovayaHouses} from '../streets/trudovaya/houses.js';
import {buildOgonyokGarageGate} from '../streets/trudovaya/ogonyok-garages.js';
import {registerOgonyokRows} from '../streets/trudovaya/ogonyok-rows.js';
import {registerVesta} from '../streets/trudovaya/vesta.js';
import {buildBrickWorkshop} from '../streets/tsiolkovskogo-proezd/brick-workshops.js';
import {canalWorkshops, workshopOrigin} from '../streets/tsiolkovskogo-proezd/canal-plan.js';
import {
    buildCanalFence,
    buildCanalWorkshop,
    buildCanalGarage,
    buildWorkshopGatehouse,
} from '../streets/tsiolkovskogo-proezd/workshops.js';
import {buildTsiolkovskogoArtilleryHouse} from '../streets/tsiolkovskogo/artillery-designers-house.js';
import {buildBelochkaPreschool, buildOktyabrskaya17A} from '../streets/tsiolkovskogo/belochka.js';
import {buildTsiolkovskogo29} from '../streets/tsiolkovskogo/brick-house-29.js';
import {buildTsiolkovskogo24Hospital} from '../streets/tsiolkovskogo/city-hospital.js';
import {
    buildTsiolkovskogoOldClinic,
    buildTsiolkovskogoChildrenWard,
} from '../streets/tsiolkovskogo/clinic-wards.js';
import {tsiolkovskogoCorners} from '../streets/tsiolkovskogo/corner-houses-plan.js';
import {buildTsiolkovskogoCorner} from '../streets/tsiolkovskogo/corner-houses.js';
import {
    buildInfectiousDiseasesWard,
    buildHospitalServiceWard,
    buildHospitalLaboratory,
    buildHospitalYellowWing,
    buildHospitalUtilityBuildings,
} from '../streets/tsiolkovskogo/hospital-services.js';
import {buildTsiolkovskogo10} from '../streets/tsiolkovskogo/house-10.js';
import {buildTsiolkovskogo2AKaskad} from '../streets/tsiolkovskogo/kaskad.js';
import {buildTsiolkovskogoLyceum} from '../streets/tsiolkovskogo/lyceum.js';
import {buildTsiolkovskogo23A} from '../streets/tsiolkovskogo/magnit.js';
import {buildTsiolkovskogo25} from '../streets/tsiolkovskogo/medical-offices.js';
import {buildMedikaMenteClinic} from '../streets/tsiolkovskogo/medika-mente.js';
import {buildTsiolkovskogoNewPolyclinic} from '../streets/tsiolkovskogo/new-polyclinic.js';
import {buildTsiolkovskogo27} from '../streets/tsiolkovskogo/office-building.js';
import {buildTsiolkovskogoPlovCafe} from '../streets/tsiolkovskogo/plov-cafe.js';
import {
    buildTsiolkovskogo6,
    buildKalinina6gServiceHall,
} from '../streets/tsiolkovskogo/prewar-buildings.js';
import {
    buildKompozitEntrance,
    buildKompozitParking,
    buildKompozitShop,
    buildKompozitWorkshop,
} from '../streets/yaroslavskiy-proezd/kompozit.js';
import {buildYaroslavskoe101DriveThrough} from '../streets/yaroslavskoe-shosse/drive-through.js';
import {registerStationHotelBlock} from '../streets/zheleznodorozhnaya/station-block.js';

import {
    buildBolshayaKomitetskaya15,
    buildOrdzhonikidze11AMagnit,
} from './shops/magnit-and-fix-price.js';
import {guardhousePose} from './shops/neighbourhood-plan.js';

const {PI} = Math;

// the stepped pair beside the underpass has three narrow window bays between double balconies
const twins = builder => {
    const h = 2.806;
    const base = 0.814;
    const rows = 12;
    const crown = base + rows * h;
    const top = crown + 1.837;

    const sections = [
        {x: -14.838, z: -4.921, w: 31.202, d: 19.02, color: 0xd1_c9_9e, seed: 0.184},
        {x: 15.592, z: 5.86, w: 29.692, d: 17.117, color: 0xdf_d5_7f, seed: 0.651},
    ];

    for (const [k, part] of sections.entries()) {
        const {x, z, w, d, color, seed} = part;

        const cap = (width, offset = 0) => {
            buildElevation(builder, {
                w: width,
                n: Math.round(width / 1.82),
                x: offset,
                base: crown,
                h: top - crown,
                width: 0,
                tile: wallFinish.tile,
                kind: wallStyle.cornice,
                color,
                seed,
            });
        };

        const stock = {base, rows, h, tile: wallFinish.tile, kind: wallStyle.grout, color};

        const loggia = (loggiaX, width, loggiaSeed, side = false) => {
            buildBalconies(builder, {
                x: loggiaX,
                w: width,
                base: base + h,
                rows: rows - 1,
                depth: side ? 0.939 : 1.034,
                n: side ? 1 : 2,
                h,
                seed: loggiaSeed,
            });
        };

        builder.pose(x, 0, z, 0, () => {
            buildTowerRoof(builder, w, d, top, seed);

            for (const front of [true, false]) {
                builder.pose(0, 0, (front ? 1 : -1) * d * 0.5, front ? 0 : PI, () => {
                    buildPlinth(builder, w, 0, base, -0.934, k ? 0xa3_8c_65 : 0x9b_82_72);
                    cap(w);
                    const bay = w / 9;

                    for (let i = 0; i < 9; i++) {
                        const mid = i === 4,
                            stair = !front && mid;

                        let width;

                        if (stair) {
                            width = 1.562;
                        } else if (mid) {
                            width = 1.778;
                        } else {
                            width = i === 0 || i === 8 ? 1.457 : 1.482;
                        }

                        const span = bay + (mid || i === 0 || i === 8 ? 0.022 : 0);
                        const a = (i - 4) * bay;

                        const entry = {
                            ...stock,
                            x: a,
                            w: span,
                            width,
                            seed: seed + 0.04431 * i + (front ? 0.57319 : 0),
                        };

                        if (stair) {
                            buildElevation(builder, {...entry, width: 0, rows: 1});

                            buildElevation(builder, {
                                ...entry,
                                kind: wallStyle.stairs,
                                base: base + h,
                                height: 2.247,
                                rows: rows - 1,
                            });

                            buildEntrance(builder, 0, 0.03, builder.ground(x, z - d * 0.5), {
                                index: k + 1,
                            });
                        } else if (i === 1 || i === 2 || i === 6 || i === 7) {
                            buildElevation(builder, {...entry, rows: 1});
                        } else {
                            buildElevation(builder, entry);
                        }
                    }

                    for (const s of [-1, 1]) {
                        const a = 2.5 * bay * s;
                        loggia(a, bay * 2 + 0.01, seed + (front ? 0.236 : 0.312) + s * 0.1301);

                        builder.box(
                            builder.matte,
                            0xdb_d1_b4,
                            a,
                            base + h - 0.198,
                            0.191,
                            2 * bay + 0.132,
                            0.312,
                            0.503,
                        );
                    }

                    if (front) {
                        buildCondenser(builder, -bay * 3.47, base + 6.346 * h);
                        buildCondenser(builder, bay * 1.35, base + 10.214 * h, 0.013, -1);
                        buildCondenser(builder, bay * 3.503, base + 4.138 * h);

                        if (!k) {
                            buildCondenser(builder, -1.34 * bay, base + 10.173 * h, 0.011, -1);
                        }

                        if (k) {
                            addAddressPlate(
                                builder,
                                'проезд Циолковского',
                                '7/1',
                                w * 0.5 - 1.566,
                                3.719,
                            );
                        }
                    } else {
                        addAddressPlate(
                            builder,
                            'проезд Циолковского',
                            `7/1к${k + 1}`,
                            2.289,
                            3.716,
                        );

                        buildCondenser(builder, bay * 1.373, base + 7.437 * h, 0.018, -1);
                        buildCondenser(builder, -bay * 3.532, base + 2.271 * h);
                        buildCondenser(builder, bay * 1.363, base + 1.167 * h);
                    }
                });
            }

            for (const s of [-1, 1]) {
                const end = k === 1 ? s === 1 : s < 0;
                let width;

                if (end) {
                    width = d;
                } else {
                    width = k ? 9.833 : 11.698;
                }

                const v = end ? 0 : (k ? 1 : -1) * (d - width) * 0.5;

                builder.pose(w * 0.5 * s, 0, v, -PI * 0.5 * s, () => {
                    buildPlinth(builder, width, 0, base);
                    cap(width);

                    buildElevation(builder, {
                        ...stock,
                        w: width,
                        width: 0,
                        n: Math.round(width / 1.922),
                        seed: seed + 0.432,
                    });

                    if (end) {
                        loggia(0.314, 3.527, seed + 0.246, true);

                        if (k) {
                            addAddressPlate(
                                builder,
                                'проезд Циолковского',
                                '7/1',
                                width * 0.287,
                                3.986,
                            );
                        }
                    }
                });
            }
        });
    }

    // a shallow kerb and the repaired walk from the rear entrance to the drive
    const {box, metal, matte, level, ground} = builder;
    level(279);
    const paving = builder.concrete;
    const tint = 0xa8_a2_97;

    for (const [x, z, n] of [
        [15.592, -2.712, 7],
        [-14.838, -14.442, 2],
    ]) {
        const m = n === 7 ? 8.278 : 5.817;

        for (let i = 0; i < n; i++) {
            const v = z - 2.112 - i * 1.93;
            const y = ground(x, v);
            box(paving, tint, x, y - 0.083, v, m, 0.278, 1.928, 0, 0.01, 0.004);

            for (const s of [-1, 1]) {
                const u = x + s * m * 0.5;
                box(matte, tint, u, ground(u, v) - 0.016, v, 0.154, 0.242, 1.923, 0, 0.01);
            }
        }

        for (const s of [-1, 1]) {
            for (const j of [0, 1]) {
                const u = x + (4.118 + j * 2.347) * s;
                box(paving, tint, u, ground(u, z) - 0.103, z - 1.833, 2.351, 0.337, 3.722);
            }
        }

        for (const j of [-1, 1]) {
            const u = x + 2.18 * j,
                v = z - 2.255;

            builder.drum(matte, 0x53_55_50, u, ground(u, v) + 0.31, v, 0.194, 0.713, 0.281, 8);
            builder.drum(metal, 0x25_23_28, u, ground(u, v) + 0.692, v, 0.231, 0.031, 0.254, 8);
        }
    }

    for (const [u, v] of [
        [10.791, -13.061],
        [20.512, -12.833],
    ]) {
        const y = ground(u, v);

        for (const d of [-1, 1]) {
            box(metal, 0x48_7e_8a, u, y + 0.211, v + 0.714 * d, 0.073, 0.572, 0.077);
        }

        for (let i = -1; i <= 1; i++) {
            box(metal, i ? 0xf0_f0_ee : 0x50_76_82, u, y + 0.437, v + i * 0.476, 0.09, 0.08, 0.473);
        }
    }

    level();
};

// regular residential sites use their survey rectangles as local drawing frames
export const registerCustomBuildingSites = (site, cityData) => {
    const block = (id, fn, rotation = 0, range = 1494) => {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z, b.a + rotation), p => fn(p, b), range, b.w * 0.45);
    };

    registerCanalEntrance(block, site);
    registerCampusShops(block);
    registerBolshevoForecourt(block, site);
    registerGrazhdanskyLane(block, site, createSiteFrame);
    registerShkolnyCorner(block, site, createSiteFrame);
    registerBolshevoSchoolQuarter(block, site, createSiteFrame);
    registerSchoolStreet(block, site, createSiteFrame);
    registerSchoolGardens(block, site, createSiteFrame);
    registerGrazhdanskayaCorner(block, site, createSiteFrame);
    registerEastCorner(block, site, createSiteFrame);
    registerWoodLane(block, site, createSiteFrame);
    registerGarageCourt(block, site, createSiteFrame, cityData);
    registerBalconyLane(block, site, createSiteFrame, cityData);
    registerSchoolBend(block, site, createSiteFrame, cityData);
    registerLyceumBend(block, site, createSiteFrame, cityData);
    registerEnergy(block, site, createSiteFrame);
    registerLyceum(block, site, createSiteFrame);
    registerSidingGarages(site, createSiteFrame);
    registerWorks(block, site, createSiteFrame);
    registerBolshaya32(site, createSiteFrame);
    registerCourtHouses(site, createSiteFrame);
    registerBirchYard(block, site, createSiteFrame);
    registerFirstYard(block, site, createSiteFrame);
    registerKomitetskayaCorner(site, createSiteFrame);
    registerPrecinct(block, site, createSiteFrame, cityData);
    registerSecondTurn(block, site, createSiteFrame);
    registerCampusHouses(block);
    registerInstitutskayaYards(site, createSiteFrame);
    registerInstituteBuildings(block);
    registerTorfShop(block);
    registerOboldinoBoard(block);
    registerLukomorye(block);
    registerTerminal(block, site);
    registerMarketShops(block, site);
    registerPublicServices(block, site);
    registerRomashka(block);
    registerStadium(block, site);
    registerDurylinEstate(block);
    registerGardenHouses(block, site, createSiteFrame, cityData.plan);
    registerStationHouses(block, site, createSiteFrame, cityData);
    registerServiceYard(block);
    registerValveHouses(block, cityData);
    registerVodoprovodnayaShops(block, cityData);
    registerKomitetskayaSports(block, site, cityData.plan.roads[810]);
    registerKomitetskayaGarages(block, site, cityData);
    registerKomitetskayaFlats(block);
    registerKomitetskaya3(block, site);
    registerGrabinaCourts(block, site);
    registerGrabinaMinimarket(site);
    registerGrabinaCorners(block);
    registerGrabinaTowers(block, site, createSiteFrame);
    registerGrabinaPreschool(block);
    registerKomsomolskayaFlats(block, site, createSiteFrame);
    registerKomsomolskayaYards(block);
    registerSchool12(block, site, createSiteFrame);
    registerGymnasium11(block, site, createSiteFrame);
    registerGymnasiumPreschool(block);
    registerSadovayaCourts(block, site, createSiteFrame);
    registerShopHouse(block);
    registerSadovayaBrickRow(block);
    registerTrudovayaCorner(block, site, createSiteFrame);
    registerTrudovayaHouses(block, site, createSiteFrame, cityData);
    registerUyut(block);
    registerColonnades(block, site, createSiteFrame);
    registerSvetlyachok(block);
    registerFireStationQuarter(block, site, createSiteFrame);
    registerStationLane(block, site, createSiteFrame, cityData);
    registerChamber(site, createSiteFrame);
    registerVesta(block);
    registerMarksaFlats(block, site, createSiteFrame);
    registerSouthCourt(block, site, createSiteFrame);
    registerHistoricCourt(block, site, createSiteFrame);
    registerBerezka(block, site, createSiteFrame);
    registerFrunzeCourt(block, site, createSiteFrame);
    registerMarksaNorth(block, site, createSiteFrame);
    registerClinicBlock(block, site, createSiteFrame);
    registerStationHotelBlock(block, site, createSiteFrame);
    registerGymnasium9(block);
    registerStroiteleyCentre(block);
    registerWestFlats(block);
    block(5086, buildDzerzhinskogoClinic, 0, 1621);
    registerClinicServices(block, site, createSiteFrame);
    registerDzerzhinskogoCorner(block, site, createSiteFrame);
    registerWestCourts(block, site, createSiteFrame);
    registerAmbulanceStation(block, site, createSiteFrame);
    registerMatrosovaCorner(site, createSiteFrame);
    registerStroiteleyPreschool(block, site, createSiteFrame);
    registerStroiteleyFlats(block);
    block(5670, buildKooperativnayaPost, Math.PI, 1087);
    registerPostYard(site, createSiteFrame);
    block(5676, buildKooperativnayaKindergarten, 0, 847);
    registerKindergartenYard(site, createSiteFrame);
    registerPolevoyFlats(block);
    block(5690, buildVersal, Math.PI, 1042);
    registerStroiteleyYard(site, createSiteFrame);
    registerPolevoyEntrance(site, createSiteFrame, cityData);
    registerKostinoPalaceQuarterBuildings(block);
    registerCentralCourts(block, site, createSiteFrame);
    registerWorkersHouses(block);
    registerSchool2(block);
    registerPervomayskyHospital(block);
    registerMillHouses(block);
    registerMillCorner(block, site);
    registerKarusel(block, site);
    registerOldSchool(block);
    registerLapinoManor(site);
    registerShkolnyHouses(block, site);
    registerRechnaya(block);
    registerFactory(block, site);
    registerZagoryansky(block, site);
    registerKostinoPondHouses(block);
    registerKostinoPondWestBuildings(block);
    registerDzerzhinskogoClassicalHouses(block);
    block(5106, buildDzerzhinskogo30a, 0, 2239);
    block(4968, buildKostinoSwitchgearBuilding, 0, 584);
    block(4960, buildKostinoFactoryKitchen, 0, 1241);
    registerArzhakovaStopShops(block);
    block(5116, buildKraftManorHouse, PI, 871);

    for (const id of [5411, 5415]) {
        block(id, buildGorkogo12Flats, 0, 1794);
    }

    for (const id of [5365, 5366]) {
        block(id, buildGorkogo14Flats, 0, 1748);
    }

    block(1255, buildSkazkaOffices, 0, 1627);
    block(6, buildSkazkaStores, 0, 1028);

    for (const id of [1288, 1289, 1701]) {
        block(id, buildPionerskaya13Tower, 0, 2116);
    }

    block(1294, buildPionerskaya13K2Fitness, 0, 1158);
    block(4, buildPionerskayaPodiumGarage, 0, 863);
    block(13, buildPionerskaya15Block1, 0, 2159);
    block(1673, buildPionerskaya17, 0, 907);
    block(1646, buildTsniimashEntrance, PI, 1376);
    block(1663, buildTsniimashOffice, PI, 918);
    block(1623, buildIsaevBureau, 0, 1574);
    block(14, buildPionerskaya15Block2, 0, 1328);
    block(4347, buildTarasovskaya25, 0, 2055);
    block(4318, buildTarasovskayaClinic, 0, 962);

    for (const id of [4452, 4453]) {
        block(id, buildTarasovskayaCottage, 0, 711);
    }

    block(1463, buildInstitutskaya26A, 0, 1657);
    block(0, buildParadPlanetApartments, 0, 2345);
    block(5059, buildParadPlanetGarage, PI, 913);

    for (const id of [5058, 802]) {
        block(id, buildParadPlanetSubstation, 0, 834);
    }

    block(7475, buildValentinovkaTicketOffice, PI, 1018);
    block(2613, buildSadovaya4B, 0, 782);

    for (const id of [363, 411, 563, 799, 2607, 3316]) {
        block(id, buildCourtyardAwning, 0, 713);
    }

    block(5427, buildKosmonavtov23ALunokhod, 0, 1441);
    block(5420, buildLunokhodCourtyardHouse, 0, 1524);
    block(5399, buildLunokhodCourtyardHouse, 0, 1524);
    block(5409, buildLunokhodCourtyardHouse, PI, 1524);
    block(5104, buildKosmonavtov20AHelios, 0, 1683);
    block(5418, buildShipCentre, 0, 1678);
    block(5090, buildSolarCourtApartments, 0, 1802);
    block(5386, buildKosmonavtov27Apartments, 0, 1831);
    block(5417, buildKosmonavtov27Apartments, 0, 1846);
    block(5025, buildKosmonavtov30BShops, 0, 894);
    block(5026, buildStadionnayaPickupPoint, 0, 576);

    for (const [id] of blueEntranceBuildings) {
        block(id, buildKosmonavtovBlueEntranceHouse, getBlueEntranceRotation(id), 1531);
    }

    block(5071, buildKosmonavtov26BDa, 0, 936);
    block(5021, buildKosmonavtov26AMeatMarket, 0, 776);
    block(5069, buildDaMarketFlorists, Math.PI, 674);
    block(5108, buildDaMarketFlorists, 0, 819);
    block(5037, buildKosmonavtov34BJupiter, Math.PI, 1491);
    block(5014, buildKosmonavtov36BGrocery, 0, 1174);
    block(5015, buildKosmonavtov40A, Math.PI, 817);
    block(5019, buildKosmonavtov36ABakery, 0, 1075);
    block(5043, buildKosmonavtov36VMarket, Math.PI, 1116);
    block(5040, buildAstronautMuralBuilding, 0, 933);

    for (const id of [5061, 5062, 5063, 5064, 5065, 5066, 5067, 5070]) {
        block(id, buildKosmonavtovNewsstand, id === 5064 || id === 5067 ? Math.PI : 0, 733);
    }

    block(5103, buildStarCentre, 0, 1952);
    block(5251, buildKosmonavtov43BOffice, 0, 968);
    block(5109, buildKosmonavtovGreenShopRow, 0, 1051);
    block(5208, buildStalingradskoyBitvy18, 0, 1017);
    block(5392, buildNumberOneCentre, Math.PI, 1497);
    block(5391, buildKosmonavtov10BCookery, -Math.PI * 0.5, 882);
    block(5446, buildNumberOneFlowerShop, 0, 723);
    block(5395, buildSaturnCentre, -Math.PI * 0.5, 1491);
    block(5396, buildSaturnAnnex, 0, 765);
    block(5397, buildKosmonavtov13, 0, 1675);
    block(5398, buildStaggeredApartments, 0, 1653);
    block(5201, buildStaggeredApartments, 0, 1682);
    block(5998, buildPrestigeCentre, 0, 1688);
    block(5998, buildPrestigeBazaar, 0, 827);
    block(6007, buildPrestigeFlowerShop, 0, 768);
    block(6008, buildPrestigeAsianCafe, PI, 774);
    block(6049, buildPrestigeOzonCorner, PI, 771);
    block(6003, buildKosmonavtovPressHouse, 0, 1185);
    block(5986, buildKosmonavtovVerny, PI * 0.5, 1277);
    block(2508, buildOrionBusinessCentre, PI * 0.5, 1191);
    block(2509, buildOrionApartments, PI, 1627);
    block(2510, buildOrionApartments, PI, 1627);
    block(4004, buildLesnaya20Pizzeria, 0, 877);
    block(400, buildYaroslavskoe101DriveThrough, 0, 873);
    block(2847, buildSofia, 0, 1158);
    block(55, buildOktyabrskiy26Constellation, CONSTELLATION_ROTATION, 2103);
    block(4011, buildLesnaya14ShoppingCentre, 0, 1248);
    block(4010, buildLesnaya14Pavilion, 0, 744);
    block(7736, buildBurkovoMarketStalls, 0, 1166);

    for (const id of [9216, 9217, 9218, 9182, 9177, 9178, 9179]) {
        block(id, buildRiverParkApartments, 0, 2116);
    }

    for (const id of [9220, 9211]) {
        block(id, buildSovetskayaAnnexes, 0, 1146);
    }

    block(8665, buildRiverParkMall, 0, 1373);
    block(6937, buildShosseynayaMarket, 0, 944);
    block(86, buildVertikalCentre, 0, 2082);
    block(4014, buildLesnaya14ACafe, 0, 1324);
    block(4016, buildAmberHouse, 0, 1833);
    block(3995, buildYubileynyDocumentsCentre, 0, 1488);

    for (const id of [1707, 1708, 16, 17]) {
        block(id, buildPionerskaya17And19Tower, 0, 2216);
    }

    for (const id of [1656, 1660, 15]) {
        block(id, buildPionerskayaGoldenGallery, 0, 1694);
    }

    block(1685, buildLenina25B, 0, 2053);
    block(1687, buildLenina27Banks, 0, 2230);
    block(1648, buildLenina25A, 0, 1911);
    block(1700, buildLenina25Auchan, 0, 1292);
    block(1688, buildGagarinaOlympiaBlock, 0, 2274);
    block(1644, buildGagarina22RainbowSchool, 0, 925);
    block(1753, buildDreamHotel, 0, 1064);

    for (const id of [1675, 1682, 1699]) {
        block(id, buildLeninaSettlementHouse, 0, 845);
    }

    for (const id of [1766, 1767, 1709]) {
        block(id, buildLeninaBrickSubstation, 0, 548);
    }

    block(1639, buildKirova1Market, 0, 819);
    block(1729, buildKirova7Shops, 0, 842);
    block(2215, buildKirovaBrickTower, Math.PI, 1546);
    block(1728, buildKirovaBrickTower, 0, 1636);
    block(1642, buildLenina17, 0, 1406);
    block(2216, buildOktyabrskaya4Office, 0, 994);
    block(1641, buildGagarinaPostCorner, 0, 1546);
    block(1643, buildKirovaDiagonalHouse, 0, 1366);
    block(1738, buildKirovaDiagonalHouse, Math.PI, 1366);
    block(1735, buildGagarina15CornerHouse, 0, 1133);
    block(2449, buildNovayaZarya, 0, 1802);
    block(2276, buildKominterna17, 0, 1625);
    block(2268, buildHalvaTeahouse, 0, 842);
    block(2447, buildAvocadoShop, 0, 874);
    block(2271, buildVictoriaShop, 0, 795);

    for (const id of [2241, 2245, 2246, 2247, 2248]) {
        block(id, buildKominternaShopRow, id === 2241 ? Math.PI : 0, 1288);
    }

    block(2399, buildStationFlats, Math.PI, 1212);
    block(2406, buildStationFlats, 0, 1212);

    for (const id of [2390, 2391, 2395, 2232]) {
        block(id, buildKalininaFlats, getKalininaTurn(cityData.architecture[id]), 1212);
    }

    block(2466, buildUltramarinCentre, 0, 1263);
    block(2471, buildBoldyreva5, 0, 2082);
    block(2457, buildFrunze4Podmoskovie, 0, 997);
    block(2467, buildFrunze17Asia, 0, 949);
    block(2472, buildFrunze19Corvette, 0, 879);
    block(2468, buildBoldyrevaOffice, 0, 902);
    block(2469, buildBoldyrevaOffice, 0, 973);
    block(2470, buildBoldyrevaWaveGarage, 0, 732);

    for (const id of [2459, 2460, 2461, 2462, 2463]) {
        block(id, buildBoldyrevaFlats, 0, 1244);
    }

    for (const id of [2480, 2481, 2482]) {
        block(id, buildFrunzeCornerHouse, 0, 1073);
    }

    for (const id of [2485, 2486, 2487, 2488]) {
        block(id, buildFrunzeVilla, 0, 992);
    }

    block(5371, buildKosmonavtov11QuarterFlats, 0, 1824);
    block(5400, buildKosmonavtov11QuarterFlats, 0, 1718);
    block(5981, buildKosmonavtovBank, 0, 1319);
    block(5414, buildGorkogo64, 0, 721);
    registerGorkogoCorner(site);
    registerShapkinFronts(block, site);
    block(1743, buildLawInstitute, 0, 864);
    block(3999, buildPionerskaya6, 0, 1441);
    block(2837, buildKaliningradskaya15, 0, 957);
    block(2714, buildHardwareStore, 0, 904);
    block(5423, buildKometa, 0, 816);
    block(5992, buildAlyonka, 0, 885);
    block(2810, buildNeptun, 0, 915);
    block(5390, buildKosmonavtov16V, 0, 617);
    block(5055, buildKosmonavtov48, 0, 1137);
    block(5054, buildKosmonavtov50, 0, 813);
    block(5096, buildKosmonavtov6, 0, 1718);
    block(5655, buildHeatingStation5, 0, 671);

    for (const id of [5097, 5982, 5091]) {
        block(id, buildKosmonavtovP43Tower, 0, 1829);
    }

    block(5988, buildKosmonavtov9, 0, 1674);
    block(5985, buildKosmonavtov5t, 0, 578);
    block(5984, buildKosmonavtovSubstation, 0, 438);
    block(125, buildKosmonavtov1, 0, 1625);
    block(5980, buildKosmonavtov3a, 0, 1638);
    block(5991, buildKosmonavtovLongBlock, 0, 1657);
    block(5979, buildKosmonavtovLongBlock, 0, 1563);
    block(6004, buildKosmonavtovSubstation, 0, 423);
    block(5993, buildKosmonavtovMosaicClinic, 0, 976);
    block(5996, buildCastleKindergarten, 0, 939);
    block(5987, buildSchool20, 0, 1244);
    block(5379, buildSchool20PrimaryWing, 0, 1325);
    block(6010, buildChaikinaChalet, 0, 812);
    block(6011, buildChaikinaGarage, 0, 561);

    for (const [id, [type]] of chaikinaBuildingSpecs) {
        if (type === 2 && id !== 6010) {
            block(id, buildTenistyCottage, 0, 752);
        }

        if (type === 1 && id !== 6011) {
            block(id, buildPushkinskayaLaneBuilding, 0, 493);
        }
    }

    block(5977, buildUritskogo10, 0, 1925);

    for (const id of [5995, 6005]) {
        block(id, buildOmegaHouse, 0, 2253);
    }

    registerTsvetaevaGarages(block);
    block(6061, buildTsvetaevaMuseumDacha, 0, 793);
    block(6240, buildTsvetaevaMuseumLodge, PI * 0.5, 694);

    for (const [id, [type]] of tsvetaevaBuildingSpecs) {
        if (type === 2 && id !== 6061) {
            block(id, buildTenistyCottage, 0, 714);
        }

        if (type === 1) {
            block(id, buildPushkinskayaLaneBuilding, 0, 451);
        }
    }

    block(2977, buildSchool12, 0, 882);

    for (const id of [3000, 3002, 3034, 3042, 3045]) {
        block(id, buildTenistyServiceBuilding, 0, 544);
    }

    for (const id of [3009, 3010, 3011]) {
        block(id, buildTenistySteelTank, 0, 633);
    }

    for (const id of [3003, 3006, 3008, 3044]) {
        block(id, buildKomitetskyLesPanelHouse);
    }

    block(3036, buildKomitetskyLes15);

    for (const [id, [type]] of tenistyBuildings) {
        if (type === 2) {
            block(id, buildTenistyCottage, 0, 697);
        }

        if (type === 1) {
            block(id, buildPushkinskayaLaneBuilding, 0, 408);
        }

        if (type === 3 && cityData.architecture[id].levels === 17) {
            block(id, buildMayakovskogoTower, 0, 1958);
        }
    }

    block(3847, buildPushkinskaya15, 0, 2157);
    block(3043, buildPushkinskaya21, 0, 2265);
    block(3884, buildPushkinskaya13);

    for (const id of [3197, 2979]) {
        block(id, buildPushkinskayaShoppingCenter, 0, 904);
    }

    block(3199, buildPapaninHouse, 0, 776);
    block(3288, buildPapaninParkAnnex, 0, 514);
    block(68, buildVestaGallery, 0, 2018);
    block(67, buildLeninskaya11Garage, 0, 1207);

    for (const id of [4001, 4065, 4037, 4053, 3186, 4030, 3256, 3285, 3257, 3259, 3203]) {
        block(id, buildPushkinskayaPanelHouse, 0, 1723);
    }

    for (const id of [3183, 3994]) {
        block(id, buildLeninskayaRowHouse, 0, 1534);
    }

    block(4038, buildPushkinskayaOffices, 0, 1241);
    block(3254, buildPushkinskayaBrickHouse, 0, 887);

    for (const id of [4024, 4025, 3202, 3301, 3302, 4059]) {
        block(id, buildGabledCottage, 0, 779);
    }

    for (const id of [4077, 4031, 4062, 3311, 3312, 3313, 3314, 3315]) {
        block(id, buildPushkinskayaLaneBuilding, 0, 494);
    }

    block(5222, buildKosmonavtov37K1, 0, 1734);
    block(5245, buildKosmonavtov33K1, PI, 1177);
    block(5246, buildKosmonavtovArchedHouse, 0, 1476);
    block(5258, buildKosmonavtov41K1Virtus, PI, 1550);
    block(5227, buildKosmonavtovRainbowShop, 0, 1025);
    block(5228, buildKosmonavtovTwinKiosk, 3.96347, 767);

    for (const id of [5211, 5216, 108, 5203, 5212, 5221]) {
        block(id, buildKosmonavtovSlab, id === 108 ? PI : 0, 1922);
    }

    for (const id of [5244, 5247, 5210]) {
        block(id, buildKosmonavtovRearBlock, 0, 1671);
    }

    for (const id of [5207, 5217, 5206]) {
        block(id, buildKosmonavtovServiceUnit, 0, 678);
    }

    for (const id of [5253, 5254]) {
        block(id, buildKosmonavtovNewsstand, 0, 685);
    }

    for (const id of [5195, 5196]) {
        block(id, buildDekabristovCornerHouse, 0, 1947);
    }

    block(5195, buildDekabristovOrangeYard, 0, 800);
    block(5105, buildMatrosovaCornerTower, 0, 2248);

    for (const id of [5186, 5188, 5187, 5189, 5190]) {
        block(id, buildMatrosovaHouse, 0, 1385);
    }

    for (const id of [5664, 5665]) {
        block(id, buildStroiteleyApartments, id === 5665 ? PI : 0, 1283);
    }

    block(5663, buildStroiteley15, PI, 1222);

    for (const id of [5098, 5182, 5199]) {
        block(id, buildDekabristovEastFlats, 0, 1853);
    }

    block(5176, buildKosmonavtov10ADaycare, PI * 0.5, 1267);
    block(5176, buildKosmonavtov10AYard, PI * 0.5, 679);

    for (const id of [5177, 5184, 5197]) {
        block(id, buildDekabristovKitchen, 0, 839);
    }

    block(2415, buildMarksa6A, Math.PI, 929);
    site(createSiteFrame(...substationPosition), buildSubstation27, 481, 6);
    site(createSiteFrame(...stationYard), buildStationPlayground, 338, 19);
    site(createSiteFrame(...paintedStation), buildPaintedStation, 477, 8);
    site(createSiteFrame(...kalininaYard), buildKalininaPlayground, 346, 15);
    site(createSiteFrame(...garagePosition), buildKalininaGarage, 413, 31);
    block(2523, buildKarlaMarksa1A, 0, 1328);
    registerMarketWings(block);

    for (const id of [2521, 2409]) {
        block(id, buildKarlaMarksaApartments, 0, 1354);
    }

    for (const id of [2427, 2428, 2429]) {
        block(id, buildStrekalovaKiosks, 0, 903);
    }

    for (const id of [2490, 2491, 2495, 2496]) {
        block(id, buildStrekalovaShopRow, 0, id === 2490 ? 1274 : 968);
    }

    block(2492, buildStrekalovaLab, 0, 1036);
    block(2518, buildStrekalovaBakery, 0, 886);

    for (const id of [2493, 2494]) {
        block(id, buildStrekalovaRetailOutlet, 0, 864);
    }

    block(3119, buildRazina8Supermarket, 0, 1244);
    block(3145, buildRazina8A, PI * 0.5, 1179);
    block(3131, buildRazina6, 0, 1319);

    for (const id of [3136, 3180]) {
        block(id, buildRazinaMuralBuildings, 0, 898);
    }

    block(3137, buildRazinaYardUtilityBuilding, 0, 686);
    block(5416, buildGorkogo12AOffice, 0, 963);
    block(5408, buildGorkogo14GMarket, 0, 989);
    block(5407, buildGorkogo14VAutoPaintShop, 0, 604);
    block(2505, buildFrunze1DK2, 0, 2037);
    block(2511, buildFrunze1DK1, 0, 1754);
    block(2473, buildFrunze21Notary, 0, 911);
    block(2516, buildFrunze21AAvangard, 0, 821);
    block(2513, buildStrekalovaMarket, 0, 874);
    block(2519, buildStrekalovaRetailRows, PI, 741);
    block(14_998, buildStrekalovaRetailRows, 0, 674);
    block(14_999, buildStrekalovaRetailRows, PI, 674);
    block(2501, buildFrunzeStorehouse, 0, 831);
    block(2512, buildFrunzeCarWash, 0, 642);
    block(2507, buildFrunzePickupPoint, 0, 587);
    block(2502, buildPodlipkiMall, 0, 1051);
    block(2696, buildOktyabrskiy14AFarmersMarket, 0, 884);
    block(669, buildStorehouse, 0, 641);
    block(675, buildOrdzhonikidze11AMagnit, 0, 792);
    site(createSiteFrame(...guardhousePose), buildGuardhouse, 381, 12);
    block(3261, buildBolshayaKomitetskaya15, 0, 937);
    block(1730, buildKirovaChildrensLibrary, 0, 749);
    block(1732, buildKirova3AGrocery, 0, 739);

    for (const id of [1731, 1733]) {
        block(id, buildKirovaBrickTower, 0, 1437);
    }

    for (const id of [8431, 8432]) {
        block(id, buildNesterenkoStores, PI, 774);
    }

    block(8433, buildNesterenkoVeteransOffice, PI, 791);
    block(14_997, buildNesterenkoDrivingSchool, -PI * 0.5, 838);
    block(9861, buildBurkovsky52A, 0, 782);
    block(9655, buildRusskayaIzbaMarket, -PI * 0.5, 715);
    block(9184, buildSovetskaya36AMarket, 0, 917);
    block(9173, buildSovetskayaGrill, PI, 548);
    block(2783, buildOrdzhonikidze2G, PI, 1712);
    registerKaliningradskaya9Sites(site);
    registerPokoleniePervykhSites(site, block);
    registerKinokvartalSites(site);

    for (const id of [3169, 3170, 3159]) {
        block(id, buildSuvorovaTwinTowers);
    }

    block(2820, buildSuvorova17B);

    for (const [id, a] of suvorovaSlabBlocks) {
        block(id, buildSuvorovaSteppedBlock, a);
    }

    block(3160, buildSuvorova16A);

    for (const [id, a, n] of suvorovaCourtyardBuildings) {
        let buildHouse;

        if (n >= 4) {
            buildHouse = buildSuvorovaFiveStoreyHouse;
        } else {
            buildHouse =
                id === 3175 || id === 3176
                    ? buildSuvorovaTwoStoreyHouse
                    : buildSuvorovaPostwarHouse;
        }

        block(id, buildHouse, a, n < 4 ? 772 : 1125);
    }

    block(3179, buildSuvorova7APickupPoint, PI, 627);
    block(47, buildSuvorovaBoilerHouse, 0, 752);
    block(3166, buildSuvorova8Pyaterochka, PI, 663);
    block(3177, buildZhilservisOffice, 0, 723);
    block(3158, buildSuvorovaHeatingStation, PI, 597);
    block(2854, buildRadiusCentre, PI * 0.5, 714);
    block(2821, buildSuvorovaSocialFund, 0, 813);

    for (const id of [3178, 2888]) {
        block(id, buildSuvorovaYardGarages, 0, 594);
    }

    registerCosmicQuarterSites(site, block);
    block(2599, buildDelfinFitnessClub, 0, 845);
    block(3487, buildDvoryanskoeGnezdo, 0, 785);
    block(3487, buildDvoryanskoeGnezdoPier, 0, 414);

    for (const id of [3493, 3494, 3496]) {
        block(id, buildPondsideHouse, 0, 549);
    }

    block(3485, buildDvoryanskoeGnezdoAnnex, 0, 617);
    block(3587, buildPondWorkshops, 0, 521);
    block(3807, buildBolshevskoeSauna, 0, 662);

    const workshops = {
        8466: buildNesterenkoCarWash,
        8482: buildTikhonravovaLawOffice,
        8442: buildMoskovskaya15Grocery,
        8584: buildMoskovskayaWarehouseOffice,
        8583: buildMoskovskayaFurnitureWorks,
        8530: buildStantsionnayaCarService,
        8531: buildStantsionnayaBuildersYard,
        8632: buildStantsionnayaBuildersYard,
    };

    for (const [id, a] of moskovskayaBuildings) {
        block(id, workshops[id] ?? buildMoskovskayaWorkshop, a, id === 8644 ? 785 : 472);
    }

    block(4051, buildTikhonravova40, 0, 1316);
    block(4039, buildTikhonravova42, 0, 1085);
    block(4069, buildTikhonravova44RetailCentre, 0, 737);

    for (const id of [87, 4056, 4075]) {
        block(id, buildTikhonravova35Block, PI, 1684);
    }

    block(4017, buildPionerskayaFruitStalls, 0, 547);
    block(4028, buildLozhkaBakery, 0, 729);
    block(4027, buildYubileynyPressKiosk, 0, 451);

    for (const [id, turn] of tikhonravovaTowerPlots) {
        if ([3809, 3871, 3898].includes(id)) {
            block(id, buildTikhonravovaOffices, turn, 873);
        }
    }

    block(3818, buildCherryGardenHall, 0, 714);
    block(3867, buildTikhonravova21Offices, 0, 668);
    block(3979, buildMusicSchool, Math.PI * 0.5, 977);
    block(3970, buildDistrictMuseum, 0, 554);
    block(3872, buildBakeryAndFlowers, 0, 544);
    block(3895, buildTikhonravova27, 0, 1275);
    block(3966, buildTikhonravovaAnnex, 0, 833);
    block(3852, buildTikhonravovaBrewHouse, 0, 841);
    block(3861, buildTikhonravovaCoffeeOffice, PI, 617);
    block(3863, buildTikhonravovaCornerStores, 0, 719);

    for (const [id, turn] of tikhonravovaTowerPlots) {
        if ([3854, 3892, 4007].includes(id)) {
            block(id, buildTikhonravovaPinkTower, turn, 1491);
        }
    }

    for (const id of [3881, 3901, 4009]) {
        block(id, buildTikhonravovaVoentorg, 0, 877);
    }

    for (const [id, turn] of elaytCentreBlocks) {
        block(id, buildElaytShoppingCentre, turn, 873);
    }

    block(3484, buildBolshevskoeTyreShop, 0, 682);
    block(3806, buildKaliningradskayaAutoService, 0, 718);
    block(3827, buildVehicleInspectionBooth, 0, 424);
    block(3815, buildTikhonravovaGroceryHub, 0, 549);

    for (const [i, [id, turn]] of westApproachForecourts.entries()) {
        block(
            id,
            [buildWestApproachWorkshop, buildWestApproachCarWash, buildMalinki][i],
            turn,
            699,
        );
    }

    for (const board of westApproachBillboards) {
        const {x, z, a} = board;

        site(
            createSiteFrame(x, z, a),
            builder => buildWestApproachBillboard(builder, board),
            468,
            9,
        );
    }

    for (const [id, turn, tint, base] of tikhomirovoyHouseRow) {
        block(
            id,
            (builder, building) => buildCompactPanelBlock(builder, building, tint, base),
            turn,
            951,
        );
    }

    for (const id of grabinaHouseIds) {
        block(id, buildGrabinaFlats, cityData.architecture[id].a > 0 ? -PI * 0.5 : PI * 0.5, 1109);
    }

    for (const [id] of canalSlabs) {
        block(id, buildCanalHouse, 0, 1315);
    }

    block(771, buildLegostaevaPreschool, -PI * 0.5, 782);
    block(803, buildGymnasium18, PI * 0.5, 994);
    registerPreschool4B(block, site, cityData.architecture[2669]);

    const bend = cityData.architecture[5592];
    const {f: bank, signs} = cityData.overpassCourt;
    site(bank, builder => buildRoadSignGroup(builder, signs), 289, 62);

    for (const wing of getKorolyova28Wings(createSiteFrame, bend)) {
        site(wing.f, builder => buildIsaevaPanelHouses(builder, bend, wing), 1260, wing.w * 0.45);
    }

    block(5643, buildIsaeva2AFurHouse, 0, 782);

    const fur = cityData.architecture[5643],
        square = createSiteFrame(fur.x, fur.z, fur.a);

    site(
        createSiteFrame(...square.at(isaevaEastRow[0], isaevaEastRow[1]), fur.a + isaevaEastRow[2]),
        buildIsaevaRedArcade,
        419,
        18,
    );

    block(5642, buildIsaeva2BDepot, 0, 427);
    block(5630, buildIsaevaCornerShops, 0, 611);
    block(115, buildIsaevaNewsstands, 0, 438);
    block(115, buildIsaevaPanelHouses, 0, 1260);
    block(116, buildIsaevaPanelHouses, PI, 1260);
    block(5644, buildIsaevaPanelHouses, PI, 1260);
    block(5645, buildIsaeva6A, 0, 787);
    block(5646, buildIsaeva5, 0, 636);
    block(5647, buildIsaeva3B, 0, 1710);
    block(5706, buildIsaeva7, 0, 1720);
    block(5678, buildIsaevaPanelHouses, 0, 1260);
    block(5705, buildIsaevaPanelHouses, 0, 1260);
    block(15_004, buildIsaevaPanelHouses, PI, 1260);
    block(2615, buildGrabina14A, 0, 824);
    block(23, buildMegalitComplex, 0, 2091);
    block(2091, buildOktyabrskaya6ArtsSchool, PI, 1357);
    block(2416, buildSchool7, 0, 1317);
    block(2448, buildSchool7Hall, 0, 926);

    for (const id of [2418, 2455]) {
        block(id, buildRocketDesignersHouse);
    }

    block(1649, buildLeninaFactoryKitchen, Math.PI, 1383);
    block(1689, buildLenina10ATerrace, Math.PI, 1142);
    block(1690, buildLenina12Bathhouse, Math.PI, 1286);
    block(1691, buildLeninaBathhouseYard, Math.PI, 854);
    block(2182, buildDzerzhinskogoAssemblyHall);
    block(2172, buildDzerzhinskogo4AOffice);
    block(1657, buildLenina10AProductionWing);
    block(2212, buildFireStation20, Math.PI, 1542);
    block(2211, buildEnergiaSquareKiosk, 0, 668);
    block(2363, buildGrabinaEntrance, 0, 997);
    block(2364, buildGrabinaWing, 0, 1128);
    block(2213, buildBolshayaMedveditsaOffice, Math.PI, 1549);
    block(2231, buildKalinina6gServiceHall, 0, 768);
    block(2267, buildMedikaMenteClinic, 0, 1123);
    block(2270, buildTsiolkovskogoLyceum, 0, 1239);
    block(2226, buildKominterna12, 0, 1416);
    block(2229, buildKominterna10, 0, 961);
    block(1640, buildSchool1, PI * 0.5, 1494);
    block(15_000, buildSchool1PrimaryWing, 0, 1312);
    block(15_001, buildKompozitEntrance, PI / 2, 954);
    block(15_002, buildKompozitShop, -PI / 2, 792);
    block(15_003, buildKompozitWorkshop, 0, 1572);

    for (const [id] of canalWorkshops) {
        block(id, buildBrickWorkshop, 0, 966);
    }

    block(15_005, buildCanalWorkshop, PI, 923);
    block(2732, buildWorkshopGatehouse, 0, 661);
    block(2739, buildCanalGarage, 0, 644);
    site(createSiteFrame(...workshopOrigin), buildCanalFence, 840, 182);
    block(599, buildKompozitParking, PI, 1517);
    block(1736, buildLeonovUniversityBuilding2, 0, 1419);
    block(1726, buildTereshkovoy4, 0, 1288);
    block(2235, buildSunnyCityKindergarten, 0, 1278);

    for (const id of [1631, 2236]) {
        block(id, buildOktyabrskayaTwinHouse, 0, 1467);
    }

    block(2392, buildSigmaBusinessCenter, 0, 1438);
    block(2272, buildKalininaTower, -PI * 0.5, 1682);
    block(2273, buildKalininaTower, 0, 1682);
    block(2393, buildKalininaTower, 0, 1682);
    block(2275, buildTsiolkovskogo6, 0, 1082);
    block(2221, buildKominternaDesignersHouse, 0, 1313);
    block(2222, buildKominternaCornerHouse, 0, 1227);
    block(2224, buildTsiolkovskogoWalkup, 0, 1143);
    block(2225, buildKominterna8aMarket, 0, 824);
    block(2227, buildTsiolkovskogoWalkup, 0, 1143);
    block(2228, buildKominternaAuditOffice, 0, 1234);
    block(2230, buildTsiolkovskogo2AKaskad, 0, 2029);
    block(2233, buildTsiolkovskogo4a, 0, 1138);
    block(2257, buildKominternaCornerHouse, 0, 1311);
    block(2170, buildLenina2MedicalUnit, Math.PI, 1486);
    block(2171, buildLenina4Orthopedics, 0, 1331);
    block(2178, buildDzerzhinskogoMedicalWing, 0, 1137);
    block(2214, buildKominterna2Courthouse, 0, 1292);
    block(2217, buildOktyabrskaya8, 0, 1397);

    for (const id of [2218, 2220]) {
        block(id, buildKominternaLeninaFlats, 0, 1293);
    }

    block(2223, buildLenina15AdvocatesHouse, Math.PI, 1233);
    block(2238, buildOktyabrskaya1Council, 0, 1278);
    block(2239, buildOktyabrskaya3, -Math.PI * 0.5, 1228);
    block(2237, buildOktyabrskaya5Shops, 0, 1393);
    block(2240, buildOktyabrskaya5Dentistry, Math.PI, 1527);
    registerPostOfficeBlock(block);
    block(2420, buildBelochkaPreschool, 0, 981);

    for (const id of tsiolkovskogoCorners.keys()) {
        block(id, buildTsiolkovskogoCorner, 0, 1324);
    }

    block(2423, buildTsiolkovskogo10, 0, 1331);
    block(2424, buildTsiolkovskogo14A, 0, 1475);
    block(2425, buildTsiolkovskogo14, 0, 1332);
    block(2426, buildKarlaMarksa18, 0, 1302);
    block(2446, buildOktyabrskaya17A, 0, 657);

    for (const id of [2417, 2072]) {
        block(id, buildOktyabrskayaCornerHouse);
    }

    block(2389, buildOldQuarterApartments, 0, 997);
    block(20, buildPionerskaya30K9, 0, 2124);
    block(36, buildLermontova10K3, 0, 2196);
    block(2167, buildLermontova10K2, 0, 1783);
    block(2165, buildLermontova10K1, 0, 2237);
    block(1710, buildLeonovTechnologyUniversity, 0, 1331);
    block(1755, buildPionerskayaGlassTower, 0, 1871);
    block(1752, buildPionerskayaOfficeWing, 0, 951);
    block(1723, buildOldQuarterApartments, PI, 1037);
    block(1742, buildOldQuarterApartments, 0, 912);
    block(1719, buildOldQuarterApartments, 0, 1073);
    block(1751, buildTereshkovoy14FlowerShop, -PI * 0.5, 611);
    block(3135, buildPalychMeatShop, PI, 592);
    block(3140, buildVialDentalClinic, PI, 836);
    block(3200, buildKrupskayaLibrary, PI, 1472);

    for (const id of [3191, 5619, 5629]) {
        block(id, buildKorolyovaWestLowRise, PI, 1221);
    }

    block(5631, buildDzerzhinskogo4A, 0, 872);
    block(5590, buildKorolyova11A, PI, 1532);
    block(5591, buildProspektKorolyova28A, PI, 1798);
    site(cityData.workshopGate, buildOgonyokGarageGate, 267);
    registerOgonyokRows(block);
    block(2278, buildTechnicalCollege, 0, 1164);
    block(2569, buildTechnicalCollegeEastWing, PI, 1164);
    block(2591, buildSadovaya5APreschool, 0, 913);
    block(2592, buildSadovaya7A, 0, 913);
    site(cityData.playGarden, buildBlueYardPlayground, 369);
    site(cityData.tennisFrame, buildTableTennisGardens, 473, 172);
    block(5364, buildRedResidence, PI, 1872);
    block(5192, buildKosmonavtov22GorkogoCorner, 0, 1826);

    for (const [id, turn] of kosmonavtovBlueBlocks) {
        block(id, buildKosmonavtovBlueCorner, turn, 1761);
    }

    block(2672, buildKaliningradskaya17Block2, 0, 1695);
    site(cityData.sharedCourt, buildKaliningradskayaYardFixtures, 413, 58);
    site(cityData.sharedCourt, buildCourtyardPlayground, 313, 62);
    block(2745, buildKaliningradskyPassage2, PI, 1195);
    block(2745, buildKaliningradskyHeatingPipe, PI, 319);
    block(2824, buildKaliningradskaya17Block4, 0, 1193);
    block(2824, buildKaliningradskyPassageLights, 0, 439);
    block(2836, buildKaliningradskaya17Block1, 0, 1677);

    for (const [id, turn] of pavlovaHouseRow) {
        block(id, buildPavlovaHouse, turn, 1177);
    }

    block(111, buildKommunalnaya38, PI);
    block(112, buildKommunalnaya38);
    block(3163, buildSuvorova8A, PI);
    site(cityData.siding, buildSidingStreetFixtures, 641, 169);

    for (const id of [59, 64]) {
        const b = cityData.architecture[id];

        site(
            createSiteFrame(b.x, b.z, b.a + PI),
            p => buildKorolyova20And22Arcades(p, b),
            1542,
            138,
        );
    }

    block(3128, buildVlksmPlayground, 0, 661);
    block(3121, buildVlksmYouthTower, PI, 1517);
    block(3122, buildVlksmYouthTower, 0, 1518);
    block(3123, buildVlksmYouthTower, 0, 1519);

    for (const id of [3120, 3124]) {
        block(id, buildVlksmServiceCourt, 0, 727);
    }

    block(3128, buildVlksm4G, 0, 1741);
    block(3128, buildMegapolisMarketFixtures, 0, 363);
    block(3125, buildAssortidaBakery, 0, 922);
    block(3127, buildMegapolisCentre, PI, 921);
    block(3130, buildMegapolisCentre, 0, 922);

    for (const id of [3126, 3129]) {
        block(id, buildMegapolisShops, 0, 874);
    }

    for (const id of angledBlockIds) {
        block(id, buildVlksmPairedBlocks, 0, 1661);
    }

    block(46, buildVlksm2A, PI, 1461);
    block(2826, buildGlobusHypermarket, -PI * 0.5, 1156);
    block(2827, buildOktyabrskiy2Parking, PI, 1031);
    block(2846, buildBoulevardGarageEntrance, -PI * 0.5, 726);
    block(2858, buildBoulevardTyreShed, 0, 754);
    block(2896, twins, PI);
    block(2955, buildKorolyova2);
    block(2956, buildKorolyova4);
    block(98, buildGorkogo3, 0, 1890);
    block(5118, buildGorkogo4, 0, 1658);
    block(5159, buildGorkogo25, 0, 1361);
    block(5111, buildGorkogoTwinBlock, 0, 1744);
    block(4964, buildGorkogoTwinBlock, 0, 1744);
    block(4962, buildGorkogo4G, 0, 1821);
    block(5113, buildGorkogo3AAtrium, ATRIUM_FRONT_ANGLE, 992);
    block(5122, buildGorkogoServiceShed, 0, 733);
    block(5123, buildGorkogoServiceShed, 0, 733);
    block(5160, buildRomashkaShop, PI * 0.5, 794);
    block(100, buildPionerCentre, 0, 912);
    block(101, buildPionerBackOffice, 0, 704);
    block(5117, buildGorkogo2A, 0, 903);
    block(5144, buildVesnaCentre, 0, 1152);
    block(5126, buildGorkogoMarketHall, PI, 843);
    block(5148, buildGorkogo6Zh, 0, 773);
    block(96, buildGorkogo6GStalls, 0, 732);
    block(97, buildGorkogo6EHealthShops, PI, 812);
    block(3134, buildStatusCentre, PI, 1794);
    block(3144, buildVlksm13VChizhik, PI * 0.5, 916);
    block(3101, buildTersusCentre, 0, 1511);
    block(3103, buildTermaCentre, 0, 766);
    block(3138, buildNovyePodlipkiBoilerHouse, 0, 1407);
    block(3099, buildVlksm10DSubstationMural, 0, 761);
    block(2819, buildVlksmGreatWall, 0, 1614);
    block(24, buildTsiolkovskogo24Hospital, 0, 1674);
    block(2520, buildTsiolkovskogoNewPolyclinic, Math.PI, 1499);
    block(2500, buildTsiolkovskogo25, Math.PI, 1383);
    block(2905, buildTsiolkovskogoPlovCafe, 0, 894);
    block(2906, buildTsiolkovskogo29, 0, 1186);
    block(2465, buildTsiolkovskogo27, 0, 1325);
    block(2464, buildTsiolkovskogoArtilleryHouse, Math.PI, 1274);
    block(2499, buildTsiolkovskogo23A, Math.PI, 1237);
    block(2064, buildMaternityHospital, Math.PI, 1194);
    block(2062, buildInfectiousDiseasesWard, Math.PI, 984);
    block(2063, buildHospitalLaboratory, -Math.PI * 0.5, 812);
    block(2904, buildHospitalServiceWard, Math.PI, 972);
    block(2691, buildHospitalYellowWing, 0, 842);

    for (const id of [2169, 2452, 2453, 2903, 2930]) {
        block(id, buildHospitalUtilityBuildings, 0, 641);
    }

    block(2450, buildTsiolkovskogoOldClinic, 0, 995);
    block(2451, buildTsiolkovskogoChildrenWard, Math.PI, 1121);
    block(2670, buildOktyabrskiy3Europa);
    block(2952, buildKorolyova3G);
    block(3110, buildKorolyova5V, -PI * 0.5, 751);
    block(2939, buildKorolyovaLowRise, PI, 1035);
    block(2976, buildKorolyovaLowRise, 0, 967);
    block(2940, buildKorolyovaLowRise, PI, 1035);
    block(3111, buildKorolyovaLowRise, 0, 1035);

    for (const id of [2706, 2707, 2708, 2710]) {
        block(id, buildKorolyova6DOffices, 0, 904);
    }

    block(18, buildSchool5, 0, 934);
    block(2953, buildMashenkaPreschool, 0, 805);
    block(3118, buildOrbitaYouthClub, PI * 0.5, 765);
    block(3116, buildOrbitaSportsCentre, 0, 926);
    block(2967, buildKorolyova6G, PI, 1364);

    {
        const b = cityData.architecture[2978];
        site(createSiteFrame(b.x, b.z, b.a + PI), buildKorolyova14GiftsArcade, 1226, 99.81);
    }

    for (const id of [2960, 2961, 2962, 2963]) {
        block(id, buildProspektSlabBlock, id === 2963 ? PI : 0, 1177);
    }

    for (const id of [2964, 2965, 2966, 3117]) {
        block(id, buildProspektPointTower, 0, 1319);
    }

    for (const row of prospektArcadeRows) {
        block(
            row[0],
            (builder, building) => buildProspektArcadeApartments(builder, building, row),
            PI,
            1269,
        );
    }
};
