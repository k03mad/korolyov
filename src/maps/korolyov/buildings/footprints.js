import {getBuildingShadowStrips} from '../../../city/architecture/shadow-strips.js';
import {createSpatialBuckets} from '../../../city/roads/network.js';
import {createFeatureIndex} from '../../../city/spatial-index.js';
import {rect, random} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {addKorolyovBuildingPlots} from '../data/extra-building-plots.js';
import {kinokvartalBuildingSpecs} from '../districts/kinokvartal/site-plan.js';
import {dzerzhinskogoBuildingSpecs} from '../districts/kostino/pond-east-plan.js';
import {yubileynySquareBuildings} from '../districts/yubileyny/central-square-plan.js';
import {
    yubileynyFirstQuarterBuildings,
    getYubileynyArcadeWalls,
} from '../districts/yubileyny/first-quarter-plan.js';
import {energiaBuildingSpecs} from '../landmarks/energia/square-plan.js';
import {getCentralParkPizzeriaFootprint} from '../parks/central/layout.js';
import {chaikinaBuildingSpecs} from '../parks/chaikina/grounds-plan.js';
import {papaninParkBuildings} from '../parks/papaninskaya-dacha/grounds.js';
import {tenistyBuildings} from '../parks/tenisty/grounds.js';
import {tsvetaevaBuildingSpecs} from '../parks/tsvetaeva/grounds-plan.js';
import {bolshevoEastBuildings} from '../railway/bolshevo/east-square-plan.js';
import {addBolshevoWorkshopWalls} from '../railway/bolshevo/forecourt/workshops-plan.js';
import {bolshevoHallBuildings} from '../railway/bolshevo/station-hall-plan.js';
import {getBolshevoStationOutline} from '../railway/bolshevo/station-square-plan.js';
import {
    getPodlipkiEntranceOutline,
    grabinaHouseIds,
    grabinaStoreIds,
    podlipkiArcadeBuildings,
} from '../railway/podlipki-dachnye/station-square-plan.js';
import {institutskaya26ABuildingSpecs} from '../streets/2-ya-institutskaya/house-26a-plan.js';
import {angledBlockIds} from '../streets/50-letiya-vlksm/angled-blocks-plan.js';
import {getCrescentFootprint} from '../streets/50-letiya-vlksm/crescent-plan.js';
import {
    greatWallWings,
    greatWallVaults,
    GREAT_WALL_PORTAL,
} from '../streets/50-letiya-vlksm/great-wall-plan.js';
import {
    paradPlanetBuildings,
    addParadPlanetWalls,
} from '../streets/akademika-legostaeva/parad-planet-plan.js';
import {boldyrevaBuildingSpecs} from '../streets/boldyreva/block-plan.js';
import {westApproachForecourts} from '../streets/bolshevskoe-shosse/west-approach-plan.js';
import {
    yubileynyTurnLots,
    getTurnServiceOutline,
    applyBathhouseSetback,
} from '../streets/bolshevskoe-shosse/yubileyny-turn-plan.js';
import {addChaykovskogoHotelBuildings} from '../streets/chaykovskogo/courtyard-hotel-plan.js';
import {dekabristovBuildingSpecs} from '../streets/dekabristov/block-plan.js';
import {frunzeBuildingSpecs} from '../streets/frunze/block-plan.js';
import {orionAndPizzeriaBuildings} from '../streets/frunze/orion-plan.js';
import {
    gorkogoMarketBuildingSpecs,
    getGorkogoMarketOutline,
} from '../streets/gorkogo/market-plan.js';
import {pionerBlockBuildings} from '../streets/gorkogo/pioner-plan.js';
import {addIsaevaPassageColliders} from '../streets/isaeva/houses-2-10-plan.js';
import {addIsaeva3BWalls} from '../streets/isaeva/north-side-plan.js';
import {getIsaevaSquareOutline, isaevaPassageShops} from '../streets/isaeva/station-square-plan.js';
import {centralFlats} from '../streets/kalinina/central-courts/court-plan.js';
import {MEGALIT_TOTAL_HEIGHT as megalitHigh} from '../streets/kalinina/megalit-plan.js';
import {postOfficeBlockBuildings} from '../streets/kalinina/post-office-plan.js';
import {sigmaQuarterBuildings} from '../streets/kalinina/sigma-quarter-plan.js';
import {stationFlats} from '../streets/kalinina/station-flats-plan.js';
import {getKaliningradskaya17Block1Outline} from '../streets/kaliningradskaya/house-17-1-plan.js';
import {getKaliningradskaya17Block2Outline} from '../streets/kaliningradskaya/house-17-2-plan.js';
import {
    getKaliningradskyPassageOutline,
    passage2Ridge,
    PASSAGE4_RIDGE,
} from '../streets/kaliningradskaya/passage-plan.js';
import {
    pokolenieBuildingSpecs,
    getPokolenieOfficeFootprint,
    assignPokolenieAddresses,
} from '../streets/kaliningradskaya/pokolenie-pervykh-plan.js';
import {karlaMarksaBuildings} from '../streets/karla-marksa/block-plan.js';
import {kirovaEndBuildingSpecs} from '../streets/kirova/block-ends-plan.js';
import {kominternaBuildingSpecs} from '../streets/kominterna/block-plan.js';
import {veteransQuarterBuildings} from '../streets/kominterna/veterans-quarter-plan.js';
import {cornerOrigin, frontSections} from '../streets/komitetskaya/north-corner/corner-plots.js';
import {
    addSteppedHouseWalls,
    courtOrigin,
    southSections,
} from '../streets/komitetskaya/residential/apartment-plots.js';
import {getGlobusCoveredOutline} from '../streets/kommunalnaya/globus-plan.js';
import {getPrimarySchoolOutline} from '../streets/kooperativny-proezd/gymnasium-plan.js';
import {bankLots} from '../streets/kosmonavtov/public-spaces/bank-plan.js';
import {kosmonavtovBankQuarterBuildings} from '../streets/kosmonavtov/public-spaces/bank-quarter-plan.js';
import {
    getGorkogoCornerOutline,
    GORKOGO_CORNER_ROOF_HEIGHT,
} from '../streets/kosmonavtov/public-spaces/gorkogo-corner-plan.js';
import {kosmonavtovNorthBuildings} from '../streets/kosmonavtov/public-spaces/north-end-plan.js';
import {kosmonavtovRoundaboutBuildings} from '../streets/kosmonavtov/public-spaces/roundabout-plan.js';
import {
    kosmonavtovBlueBlocks,
    getBlueBlockOutline,
    BLUE_BLOCK_ROOF_HEIGHT,
} from '../streets/kosmonavtov/residential/blue-corners-plan.js';
import {blueEntranceBuildings} from '../streets/kosmonavtov/residential/blue-entrances-plan.js';
import {kosmonavtov11QuarterBuildings} from '../streets/kosmonavtov/residential/house-11-plan.js';
import {kosmonavtov7To9Buildings} from '../streets/kosmonavtov/residential/houses-7-9-plan.js';
import {numberOneCentreBuildings} from '../streets/kosmonavtov/residential/number-one-plan.js';
import {
    getRedResidenceOutline,
    RED_RESIDENCE_MAIN_ROOF,
} from '../streets/kosmonavtov/residential/red-residence/block-plan.js';
import {
    solarHomeBuildings,
    getSolarHomeCornerOutline,
} from '../streets/kosmonavtov/residential/solar-homes-plan.js';
import {staggeredHouseBuildings} from '../streets/kosmonavtov/residential/staggered-houses-plan.js';
import {avenueServiceBuildings} from '../streets/kosmonavtov/retail/avenue-services-plan.js';
import {
    daMarketBuildingSpecs,
    getDaStoreFootprint,
    addDaMarketStallColliders,
} from '../streets/kosmonavtov/retail/da-market-plan.js';
import {heliosBuildingSpecs} from '../streets/kosmonavtov/retail/helios-plan.js';
import {jupiterBuildingSpecs} from '../streets/kosmonavtov/retail/jupiter-plan.js';
import {lunokhodBuildingSpecs} from '../streets/kosmonavtov/retail/lunokhod-plan.js';
import {prestigeBuildings} from '../streets/kosmonavtov/retail/prestige/grounds.js';
import {kosmonavtovRetailBlocks} from '../streets/kosmonavtov/retail/retail-31-41-plan.js';
import {saturnCentreBuildings} from '../streets/kosmonavtov/retail/saturn-plan.js';
import {shipCentreBuildings} from '../streets/kosmonavtov/retail/ship-centre-plan.js';
import {kosmonavtov30BShopBuildings} from '../streets/kosmonavtov/retail/shops-30b-plan.js';
import {starCentreBuildings} from '../streets/kosmonavtov/retail/star-centre-plan.js';
import {factoryKitchenBuildingSpecs} from '../streets/lenina/factory-kitchen-plan.js';
import {leninaResidentialSpecs} from '../streets/lenina/houses-25-27-plan.js';
import {
    getGreenTowerOutline,
    GREEN_TOWER_CROWN_HEIGHT as greenRoof,
} from '../streets/lermontova/green-tower-plan.js';
import {
    getRedTowerOutline,
    RED_TOWER_ROOF_HEIGHT,
    getBlueTowerOutline,
    BLUE_TOWER_ROOF_HEIGHT as blueRoof,
} from '../streets/lermontova/red-and-blue-towers-plan.js';
import {mayakovskogoBuildings} from '../streets/mayakovskogo/vesta-plan.js';
import {moskovskayaBuildings} from '../streets/moskovskaya/crossing-plan.js';
import {getArtsSchoolOutline} from '../streets/oktyabrskaya/arts-school-plan.js';
import {councilBuildingSpecs} from '../streets/oktyabrskaya/council-plan.js';
import {school1CampusBuildings} from '../streets/oktyabrskaya/school-1-plan.js';
import {constellationBuildingSpecs} from '../streets/oktyabrsky-bulvar/constellation-plan.js';
import {pavlovaHouseRow} from '../streets/pavlova/block-plan.js';
import {
    getPionerskaya30K9Outline,
    ARCHES_ROOF_HEIGHT as archTop,
} from '../streets/pionerskaya/arches-30k9-plan.js';
import {pionerskayaCentreBuildings} from '../streets/pionerskaya/blue-centre-plan.js';
import {
    GLASS_TOWER_DISC_HEIGHT,
    getGlassTowerFootprint,
} from '../streets/pionerskaya/glass-tower-plan.js';
import {goldenGatesBuildingSpecs} from '../streets/pionerskaya/golden-gates-13-plan.js';
import {
    goldenGalleryBuildingSpecs,
    adjustGoldenGalleryPassages,
} from '../streets/pionerskaya/golden-gates-17-19-plan.js';
import {skazkaCentreBuildings} from '../streets/pionerskaya/skazka-plan.js';
import {
    prospektArcadeRows,
    getUnderCanopyOutline,
    getRecessedArcadeOutline,
} from '../streets/prospekt-korolyova/arcades/arcade-plan.js';
import {canalSlabs} from '../streets/prospekt-korolyova/residential/canal-houses-plan.js';
import {getRadialTowerOutline} from '../streets/prospekt-korolyova/residential/house-28a-plan.js';
import {
    getVialClinicOutline,
    steppedBlockIds,
    getSteppedBlockOutline,
    STEPPED_BLOCK_ROOF_HEIGHT as steppedRoof,
} from '../streets/prospekt-korolyova/residential/stepped-blocks-plan.js';
import {pushkinskayaBuildings} from '../streets/pushkinskaya/housing-plan.js';
import {sadovayaHouseRow} from '../streets/sadovaya/housing-plan.js';
import {shelterCanopies} from '../streets/sadovaya/shelter-plan.js';
import {razinaBuildingOverrides} from '../streets/stepana-razina/block-plan.js';
import {suvorovaCourtyardBuildings, suvorovaSlabBlocks} from '../streets/suvorova/block-plan.js';
import {textileQuarterBuildings} from '../streets/tarasovskaya/textile-quarter-plan.js';
import {tikhomirovoyHouseRow} from '../streets/tikhomirovoy/housing-plan.js';
import {
    cosmicQuarterBuildingSpecs,
    cosmicQuarterSite,
} from '../streets/tikhonravova/cosmic-quarter-plan.js';
import {tikhonravovaTowerPlots} from '../streets/tikhonravova/elayt-plan.js';
import {getOgonyokOutline} from '../streets/trudovaya/ogonyok-plots.js';
import {canalWorkshops} from '../streets/tsiolkovskogo-proezd/canal-plan.js';
import {belochkaWingHeights} from '../streets/tsiolkovskogo/belochka-plan.js';
import {tsiolkovskogoCorners} from '../streets/tsiolkovskogo/corner-houses-plan.js';
import {tsiolkovskogoLyceumPlots} from '../streets/tsiolkovskogo/lyceum-quarter-plan.js';
import {highwayCafeBuildingSpecs} from '../streets/yaroslavskoe-shosse/drive-through-plan.js';
import {prepareKorolyovLandCover} from '../terrain/land-cover.js';

import {isInsideDrivewayArch} from './covered-driveways.js';
import {getAdjustedBuildingFootprint} from './footprint-corrections.js';
import {isInsideFootprint, isNearOutline} from './footprint-geometry.js';
import {prepareFuelStationPlots} from './fuel-stations/site-plan.js';
import {neighbourhoodShopBuildings} from './shops/neighbourhood-plan.js';
import {tradingCourtBuildings} from './shops/trading-courts-plan.js';

// these buildings supply their own complete volumes as well as detailed street elevations
export const customBuildingIds = new Set([
    3263,
    3266,
    3286,
    3272,
    3271,
    3270,
    3273,
    3278,
    3265,
    3282,
    3277,
    3290,
    3289,
    3264,
    3283,
    3269,
    3284,
    3295,
    3287,
    5854,
    5855,
    5856,
    5927,
    6341,
    6362,
    6260,
    5940,
    5939,
    5719,
    6308,
    6353,
    6253,
    5734,
    6251,
    5727,
    5728,
    6355,
    6267,
    6357,
    6356,
    5848,
    5849,
    5720,
    5850,
    5851,
    5899,
    5900,
    5928,
    5929,
    5852,
    5853,
    5950,
    5901,
    5939,
    5940,
    5941,
    5942,
    5943,
    5944,
    5945,
    5946,
    5948,
    5904,
    5905,
    5906,
    5909,
    5910,
    5917,
    5918,
    5951,
    5952,
    5953,
    5954,
    5955,
    5964,
    5965,
    5963,
    5961,
    5962,
    5957,
    5956,
    5947,
    5803,
    5804,
    5805,
    5807,
    5818,
    5820,
    5825,
    5829,
    5831,
    5835,
    5836,
    5911,
    5912,
    5913,
    5925,
    5970,
    5959,
    5926,
    5823,
    5960,
    5958,
    5967,
    5968,
    5969,
    5094,
    5093,
    5131,
    5707,
    5607,
    5086,
    5092,
    5588,
    5095,
    5134,
    5128,
    5133,
    5609,
    5604,
    5605,
    5606,
    5670,
    5676,
    5675,
    5674,
    5666,
    5690,
    5667,
    5668,
    5669,
    5711,
    5730,
    5739,
    5801,
    5691,
    113,
    5692,
    5861,
    5863,
    5862,
    5930,
    5713,
    5864,
    5810,
    5811,
    2483,
    2517,
    2527,
    2458,
    2430,
    2431,
    2432,
    2433,
    2435,
    2437,
    2438,
    2436,
    2402,
    2412,
    2413,
    2401,
    2405,
    2407,
    2408,
    2411,
    2410,
    2398,
    2400,
    27,
    2343,
    2344,
    2345,
    2346,
    2347,
    2337,
    2332,
    2331,
    2336,
    2333,
    2330,
    2596,
    15_170,
    2589,
    2588,
    2587,
    29,
    2590,
    2277,
    2572,
    2586,
    2584,
    2585,
    2593,
    2573,
    2570,
    2571,
    2632,
    2635,
    2636,
    2637,
    2638,
    2625,
    2532,
    2576,
    2531,
    2577,
    2578,
    2579,
    2580,
    2533,
    2534,
    2594,
    2595,
    2630,
    2616,
    2617,
    2618,
    2619,
    2628,
    2535,
    2626,
    2627,
    2629,
    2623,
    2624,
    2639,
    2640,
    2622,
    2631,
    2633,
    3434,
    674,
    673,
    2726,
    2727,
    2728,
    2528,
    2614,
    2987,
    2988,
    7411,
    7282,
    7382,
    7278,
    7283,
    7275,
    7274,
    7285,
    7300,
    7404,
    7284,
    7279,
    8421,
    8631,
    8445,
    8454,
    8455,
    8456,
    8457,
    8458,
    8459,
    8460,
    8461,
    8462,
    8463,
    8464,
    8465,
    8502,
    8503,
    8504,
    8512,
    8515,
    8572,
    8574,
    8575,
    8647,
    8648,
    8649,
    8446,
    12_248,
    12_411,
    12_497,
    12_499,
    12_501,
    14_799,
    14_876,
    14_877,
    14_878,
    14_879,
    14_880,
    14_881,
    14_882,
    14_883,
    14_902,
    14_904,
    14_905,
    9185,
    9172,
    9183,
    9149,
    9150,
    9658,
    9631,
    9633,
    9634,
    9635,
    9636,
    9637,
    9667,
    9639,
    9540,
    9670,
    9671,
    9630,
    9638,
    9725,
    9645,
    9644,
    9646,
    9663,
    9664,
    9665,
    9650,
    9648,
    9642,
    9641,
    9649,
    9647,
    9668,
    9669,
    9651,
    9653,
    9656,
    9657,
    9672,
    9632,
    9652,
    9463,
    9461,
    9534,
    9460,
    9541,
    9457,
    9654,
    9643,
    8880,
    8639,
    132,
    134,
    8875,
    8876,
    8640,
    8878,
    8641,
    9168,
    9215,
    8642,
    8643,
    9167,
    8637,
    8638,
    9170,
    9171,
    9174,
    9175,
    9219,
    9169,
    9607,
    9615,
    1446,
    1507,
    1116,
    1422,
    1423,
    1425,
    691,
    1460,
    1461,
    1465,
    1464,
    10,
    11,
    1458,
    1462,
    774,
    775,
    776,
    ...school1CampusBuildings.map(t => t[0]),
    ...sigmaQuarterBuildings.map(t => t[0]),
    ...tsiolkovskogoCorners.keys(),
    ...tsiolkovskogoLyceumPlots.map(t => t[0]),
    ...veteransQuarterBuildings.map(t => t[0]),
    ...councilBuildingSpecs.map(t => t[0]),
    ...factoryKitchenBuildingSpecs.map(t => t[0]),
    ...energiaBuildingSpecs.map(t => t[0]),
    2363,
    2364,
    ...belochkaWingHeights.map(t => t[0]),
    ...postOfficeBlockBuildings.map(t => t[0]),
    ...dzerzhinskogoBuildingSpecs.map(t => t[0]),
    // the unified canopy of Podlipki replaces both old roof outlines
    2859,
    1115,
    2876,
    2877,
    2879,
    2881,
    5116,
    5139,
    43,
    44,
    50,
    2871,
    2880,
    2891,
    2818,
    2860,
    2863,
    2865,
    2866,
    5125,
    5132,
    5143,
    5119,
    2597,
    2598,
    2417,
    2072,
    2418,
    2455,
    2416,
    2448,
    2464,
    2499,
    2500,
    2465,
    2905,
    2906,
    24,
    2062,
    2063,
    2064,
    2169,
    2452,
    2453,
    2691,
    2903,
    2904,
    2930,
    2450,
    2451,
    2520,
    2952,
    3110,
    2940,
    3111,
    2670,
    2706,
    2707,
    2708,
    2710,
    2939,
    2976,
    18,
    2953,
    3118,
    ...suvorovaSlabBlocks.map(t => t[0]),
    3160,
    ...suvorovaCourtyardBuildings.map(t => t[0]),
    3179,
    47,
    3166,
    3177,
    3158,
    3169,
    3170,
    3159,
    2820,
    2821,
    3178,
    2888,
    2854,
    137,
    138,
    ...pokolenieBuildingSpecs.map(t => t[0]),
    2783,
    ...cosmicQuarterBuildingSpecs.map(t => t[0]),
    2599,
    ...moskovskayaBuildings.map(t => t[0]),
    ...yubileynyFirstQuarterBuildings.map(t => t[0]),
    ...tikhonravovaTowerPlots.map(t => t[0]),
    ...yubileynyTurnLots.map(t => t[0]),
    ...sadovayaHouseRow.map(t => t[0]),
    ...westApproachForecourts.map(t => t[0]),
    ...bolshevoEastBuildings.map(t => t[0]),
    ...tikhomirovoyHouseRow.map(t => t[0]),
    5751,
    5771,
    5772,
    5775,
    5800,
    5808,
    5973,
    5872,
    5715,
    ...bolshevoHallBuildings.map(t => t[0]),
    115,
    116,
    5630,
    5642,
    5643,
    9022,
    9026,
    9029,
    771,
    803,
    2669,
    ...canalSlabs.map(([id]) => id),
    3895,
    3966,
    3979,
    3970,
    3872,
    5592,
    5644,
    5645,
    5646,
    5647,
    5706,
    5678,
    5705,
    5602,
    5603,
    5636,
    5723,
    ...isaevaPassageShops.map(t => t[0]),
    120,
    5782,
    5710,
    5738,
    5783,
    5736,
    5735,
    5799,
    5755,
    5760,
    5761,
    5762,
    5766,
    5767,
    5776,
    5777,
    5770,
    5813,
    5814,
    5871,
    5826,
    5827,
    ...grabinaHouseIds,
    ...grabinaStoreIds,
    2560,
    ...podlipkiArcadeBuildings.map(t => t[0]),
    2553,
    2564,
    2600,
    2610,
    2615,
    ...skazkaCentreBuildings.map(v => v[0]),
    ...goldenGatesBuildingSpecs.map(v => v[0]),
    ...pionerskayaCentreBuildings.map(v => v[0]),
    ...textileQuarterBuildings.map(v => v[0]),
    ...institutskaya26ABuildingSpecs.map(v => v[0]),
    ...paradPlanetBuildings.map(v => v[0]),
    ...shelterCanopies.map(v => v[0]),
    ...lunokhodBuildingSpecs.map(v => v[0]),
    ...heliosBuildingSpecs.map(v => v[0]),
    ...shipCentreBuildings.map(v => v[0]),
    ...solarHomeBuildings.map(v => v[0]),
    ...kosmonavtov30BShopBuildings.map(v => v[0]),
    ...blueEntranceBuildings.map(v => v[0]),
    ...daMarketBuildingSpecs.map(v => v[0]),
    ...jupiterBuildingSpecs.map(v => v[0]),
    ...kosmonavtovNorthBuildings.map(v => v[0]),
    ...starCentreBuildings.map(v => v[0]),
    ...numberOneCentreBuildings.map(v => v[0]),
    ...saturnCentreBuildings.map(v => v[0]),
    ...staggeredHouseBuildings.map(v => v[0]),
    ...prestigeBuildings.map(v => v[0]),
    ...orionAndPizzeriaBuildings.map(v => v[0]),
    ...highwayCafeBuildingSpecs.map(v => v[0]),
    ...constellationBuildingSpecs.map(v => v[0]),
    ...tradingCourtBuildings.map(v => v[0]),
    ...yubileynySquareBuildings.map(v => v[0]),
    ...goldenGalleryBuildingSpecs.map(v => v[0]),
    599,
    1623,
    1646,
    1663,
    ...leninaResidentialSpecs.map(v => v[0]),
    ...kirovaEndBuildingSpecs.map(v => v[0]),
    ...stationFlats.map(v => v[0]),
    ...centralFlats,
    ...kominternaBuildingSpecs.map(v => v[0]),
    ...boldyrevaBuildingSpecs.map(v => v[0]),
    ...bankLots.map(v => v[0]),
    2847,
    5414,
    1743,
    3999,
    2837,
    2714,
    2732,
    2739,
    ...canalWorkshops.map(([id]) => id),
    5423,
    5992,
    2810,
    ...avenueServiceBuildings.map(([id]) => id),
    ...kosmonavtovBankQuarterBuildings.map(v => v[0]),
    ...kosmonavtov7To9Buildings.map(v => v[0]),
    ...kosmonavtovRoundaboutBuildings.map(v => v[0]),
    ...kosmonavtov11QuarterBuildings.map(v => v[0]),
    ...chaikinaBuildingSpecs.map(v => v[0]),
    ...tsvetaevaBuildingSpecs.map(v => v[0]),
    ...tenistyBuildings.map(v => v[0]),
    ...papaninParkBuildings.map(v => v[0]),
    ...mayakovskogoBuildings.map(v => v[0]),
    ...pushkinskayaBuildings.map(v => v[0]),
    ...kosmonavtovRetailBlocks.map(v => v[0]),
    ...dekabristovBuildingSpecs.map(v => v[0]),
    ...karlaMarksaBuildings.map(v => v[0]),
    ...razinaBuildingOverrides.map(v => v[0]),
    ...gorkogoMarketBuildingSpecs.map(v => v[0]),
    ...frunzeBuildingSpecs.map(v => v[0]),
    ...neighbourhoodShopBuildings.map(v => v[0]),
    ...pionerBlockBuildings.map(v => v[0]),
    2439,
    2440,
    2441,
    2442,
    2443,
    2445,
    2444,
    23,
    1629,
    1630,
    2085,
    2091,
    2092,
    2093,
    2094,
    2095,
    2133,
    2138,
    2139,
    2140,
    2145,
    2389,
    8881,
    4956,
    12_432,
    4931,
    20,
    36,
    2165,
    2167,
    1710,
    1755,
    1752,
    1723,
    1742,
    1719,
    1751,
    46,
    48,
    2185,
    2852,
    2853,
    2819,
    2826,
    2827,
    2846,
    2858,
    2684,
    2894,
    2896,
    2897,
    2955,
    2956,
    2960,
    2961,
    2962,
    2963,
    2964,
    2965,
    2966,
    2967,
    2978,
    3116,
    3117,
    3133,
    3134,
    3135,
    3144,
    3101,
    3103,
    3138,
    3099,
    3140,
    3200,
    5364,
    5192,
    ...kosmonavtovBlueBlocks.map(t => t[0]),
    2278,
    2569,
    2591,
    2592,
    2672,
    2745,
    2824,
    2836,
    ...pavlovaHouseRow.map(r => r[0]),
    3120,
    3121,
    3122,
    3123,
    3124,
    3125,
    3126,
    3127,
    3128,
    3129,
    3130,
    111,
    112,
    3163,
    3191,
    5619,
    5629,
    5631,
    5590,
    5591,
    3921,
    4903,
    4905,
    ...steppedBlockIds,
    ...angledBlockIds,
    ...prospektArcadeRows.map(t => t[0]),
]);

// numbers used on the current street plates, including buildings with more than one map entry
const communalStreet = new Set([3191, 5619, 5629]);

const streetNumbers = new Map([
    [3286, '13'],
    [3272, '2/23'],
    [3269, '27А'],
    [3295, '19/14'],
    [6341, '27'],
    [5849, '13'],
    [5734, '15А'],
    [6251, '18'],
    [6267, '16А'],
    [6355, '16кв2'],
    [5905, '1/7'],
    [5950, '22/11'],
    [5086, '11к2'],
    [5711, '2'],
    [5739, '22А'],
    [5970, '11'],
    [5836, '3А'],
    [5835, '3'],
    [5825, ''],
    [5820, '5'],
    [5911, '6'],
    [5730, '2А'],
    [5691, '15А'],
    [114, '1Б'],
    [119, '1А'],
    [5710, '24'],
    [5813, '1Бс1'],
    [2331, '4А'],
    [2338, '29'],
    [2339, ''],
    [2603, ''],
    [2605, '14 с4'],
    [2622, '2'],
    [2631, '2 с2'],
    [2726, '90к1'],
    [2728, '92'],
    [2727, '94'],
    [7275, '34'],
    [7382, '24Г'],
    [7300, '11/31'],
    [8455, '15'],
    [8456, '17'],
    [8457, '13'],
    [8458, '1'],
    [8459, '6'],
    [8465, '3'],
    [8503, '7'],
    [8572, '9'],
    [8574, '4'],
    [8575, '2'],
    [8647, '11'],
    [8461, '10'],
    [8462, '18'],
    [675, '11А'],
    [671, ''],
    [12_248, '8А'],
    [14_879, '1пом1'],
    [14_905, '1В'],
    [14_881, '1'],
    [14_876, '3'],
    [9633, '6'],
    [9635, '1/2'],
    [9636, '8'],
    [9637, '6'],
    [9670, '14/23'],
    [9671, '16'],
    [9645, '6'],
    [9644, '8'],
    [9663, '6А'],
    [9648, '13'],
    [9668, '15'],
    [9669, '9А'],
    [9654, '18'],
    [9651, '22/25'],
    [9653, '23'],
    [9656, '19'],
    [9657, '22А'],
    [9672, '25А'],
    [9169, '37'],
    [9219, '38А'],
    [1115, '37'],
    [1116, '3'],
    [628, '26'],
    [692, '21А'],
    [694, '56'],
    [11, 'вл1'],
    [1458, '2'],
    [1502, '24Б'],
    [1447, '6А'],
    [5772, '17А'],
    [5642, '2Б'],
    [2440, '2В'],
    [2441, '2Б'],
    [2494, '42'],
    [2564, '10А'],
    [2684, '12А'],
    [3191, '34/7'],
    [2672, '17к2'],
    [2836, '17к1'],
    [2978, '14'],
    [3140, '20к1'],
]);

// floor schedules for distinctive civic buildings in the local extract
const exceptions = new Map([
    [3263, [3, 10, 30.963]],
    [3266, [3, 10, 30.963]],
    [3286, [7, 3, 10.793]],
    [3272, [3, 5, 15.224]],
    [3271, [3, 5, 15.273]],
    [3270, [3, 5, 14.946]],
    [3273, [3, 5, 15.598]],
    [3278, [3, 10, 30.963]],
    [3265, [3, 10, 30.963]],
    [3282, [3, 8, 25.137]],
    [3277, [7, 3, 10.695]],
    [3290, [7, 1, 4.417]],
    [3289, [7, 1, 4.761]],
    [3264, [3, 10, 30.963]],
    [3283, [7, 2, 8.461]],
    [3269, [7, 2, 8.243]],
    [3284, [7, 2, 7.805]],
    [3295, [2, 1, 3.456]],
    [3287, [1, 1, 3.795]],
    [5854, [2, 2, 3.985]],
    [5855, [2, 2, 3.561]],
    [5856, [2, 2, 6.131]],
    [5927, [7, 1, 2.656]],
    [6341, [2, 2, 5.437]],
    [6362, [7, 1, 2.686]],
    [6260, [2, 2, 6.732]],
    [5940, [7, 1, 2.728]],
    [5939, [7, 1, 2.523]],
    [5719, [2, 3, 7.647]],
    [6308, [2, 1, 3.519]],
    [6353, [7, 1, 2.839]],
    [6253, [2, 2, 6.412]],
    [5734, [2, 2, 3.575]],
    [6251, [3, 2, 6.852]],
    [5727, [7, 1, 2.411]],
    [5728, [2, 2, 3.629]],
    [6355, [2, 1, 3.175]],
    [6267, [2, 2, 3.547]],
    [6357, [2, 1, 3.728]],
    [6356, [2, 2, 3.555]],
    [5848, [2, 1, 3.456]],
    [5849, [2, 2, 3.485]],
    [5720, [2, 2, 3.467]],
    [5850, [2, 2, 3.519]],
    [5851, [2, 1, 3.868]],
    [5899, [7, 1, 3.847]],
    [5900, [7, 1, 2.658]],
    [5928, [7, 1, 3.267]],
    [5929, [7, 1, 2.286]],
    [5852, [2, 1, 3.376]],
    [5853, [2, 2, 4.729]],
    [5950, [2, 1, 3.331]],
    [5901, [2, 2, 6.418]],
    [5939, [1, 1, 2.573]],
    [5940, [1, 1, 2.675]],
    [5941, [1, 1, 2.816]],
    [5942, [1, 1, 2.739]],
    [5943, [2, 1, 3.719]],
    [5944, [1, 1, 2.484]],
    [5945, [2, 1, 3.384]],
    [5946, [2, 1, 3.563]],
    [5948, [2, 1, 3.642]],
    [5904, [2, 1, 3.874]],
    [5905, [2, 1, 3.424]],
    [5906, [2, 1, 3.503]],
    [5909, [2, 1, 3.511]],
    [5910, [2, 1, 3.438]],
    [5917, [2, 1, 3.257]],
    [5918, [3, 1, 3.985]],
    [5951, [1, 1, 2.553]],
    [5952, [1, 1, 2.621]],
    [5953, [1, 1, 2.717]],
    [5954, [1, 1, 2.654]],
    [5955, [1, 1, 2.893]],
    [5964, [7, 2, 6.987]],
    [5965, [7, 2, 7.416]],
    [5963, [3, 1, 3.789]],
    [5961, [1, 1, 2.626]],
    [5962, [1, 1, 2.558]],
    [5957, [3, 3, 8.657]],
    [5956, [2, 3, 8.771]],
    [5947, [7, 1, 2.961]],
    [5803, [3, 2, 6.91]],
    [5804, [3, 2, 6.445]],
    [5805, [3, 2, 7.067]],
    [5807, [3, 2, 7.061]],
    [5818, [3, 1, 3.664]],
    [5820, [3, 1, 3.934]],
    [5825, [3, 1, 3.47]],
    [5829, [3, 2, 6.182]],
    [5831, [3, 2, 5.963]],
    [5835, [3, 1, 3.843]],
    [5836, [3, 1, 3.457]],
    [5911, [1, 1, 4.708]],
    [5912, [3, 1, 3.753]],
    [5913, [3, 2, 5.783]],
    [5925, [3, 2, 5.821]],
    [5970, [3, 1, 3.586]],
    [5959, [3, 1, 3.621]],
    [5926, [3, 1, 3.267]],
    [5823, [3, 1, 3.782]],
    [5960, [1, 1, 2.994]],
    [5958, [1, 1, 2.605]],
    [5967, [1, 1, 2.786]],
    [5968, [1, 1, 2.594]],
    [5969, [1, 1, 2.84]],
    [5094, [7, 4, 15.284]],
    [5093, [7, 3, 11.891]],
    [5131, [7, 1, 7.383]],
    [5707, [7, 2, 8.314]],
    [5607, [7, 1, 3.519]],
    [5086, [7, 4, 16.993]],
    [5092, [7, 2, 7.239]],
    [5588, [7, 2, 6.835]],
    [5095, [7, 2, 7.615]],
    [5134, [7, 1, 4.313]],
    [5128, [7, 1, 4.852]],
    [5133, [7, 1, 5.234]],
    [5609, [7, 4, 15.92]],
    [5604, [3, 5, 15.92]],
    [5605, [3, 5, 15.89]],
    [5606, [3, 5, 15.98]],
    [5670, [7, 3, 12.765]],
    [5676, [7, 2, 8.784]],
    [5675, [3, 5, 15.92]],
    [5674, [3, 5, 15.868]],
    [5666, [3, 5, 15.867]],
    [5690, [7, 3, 12.747]],
    [5667, [3, 5, 15.92]],
    [5668, [3, 5, 15.913]],
    [5669, [3, 5, 15.811]],
    [5711, [3, 2, 6.593]],
    [5730, [3, 1, 3.433]],
    [5739, [7, 1, 4.68]],
    [5801, [3, 2, 6.974]],
    [5691, [7, 2, 8.514]],
    [113, [7, 3, 12.12]],
    [5692, [7, 3, 12.378]],
    [5861, [2, 2, 6.254]],
    [5863, [2, 1, 3.647]],
    [5862, [1, 1, 3.59]],
    [5930, [1, 1, 2.767]],
    [5713, [1, 1, 2.822]],
    [5864, [5, 3, 11.31]],
    [5810, [1, 1, 3.985]],
    [5811, [1, 1, 3.617]],
    [2483, [3, 2, 7.597]],
    [2517, [7, 1, 4.087]],
    [2527, [3, 4, 14.792]],
    [2458, [7, 2, 7.833]],
    [2430, [3, 2, 7.621]],
    [2431, [3, 2, 7.53]],
    [2432, [3, 2, 7.577]],
    [2433, [3, 2, 7.531]],
    [2435, [3, 2, 7.416]],
    [2437, [3, 2, 7.526]],
    [2438, [3, 2, 7.351]],
    [2436, [3, 2, 7.473]],
    [2402, [3, 5, 16.56]],
    [2412, [7, 3, 11.538]],
    [2413, [2, 2, 6.927]],
    [2401, [3, 5, 16.56]],
    [2405, [3, 2, 9.614]],
    [2407, [3, 5, 16.132]],
    [2408, [3, 5, 16.123]],
    [2411, [3, 5, 16.192]],
    [2410, [3, 5, 16.192]],
    [2398, [3, 5, 16.106]],
    [2400, [3, 5, 16.106]],
    [2343, [1, 1, 3.187]],
    [2344, [1, 1, 3.025]],
    [2345, [1, 1, 2.978]],
    [2346, [6, 3, 11.195]],
    [2337, [6, 3, 13.964]],
    [2332, [3, 2, 6.693]],
    [2331, [5, 2, 8.273]],
    [2336, [7, 3, 11.154]],
    [2333, [6, 2, 10.583]],
    [2330, [7, 3, 11.154]],
    [2596, [7, 2, 7.99]],
    [15_170, [7, 1, 2.699]],
    [2589, [3, 4, 13.881]],
    [2588, [3, 4, 13.881]],
    [2587, [3, 4, 13.881]],
    [29, [3, 4, 16.3]],
    [2590, [3, 5, 15.95]],
    [2277, [3, 5, 15.95]],
    [2572, [3, 5, 15.87]],
    [2586, [3, 5, 15.897]],
    [2584, [3, 5, 15.913]],
    [2585, [3, 5, 15.943]],
    [2593, [7, 1, 3.319]],
    [2573, [3, 5, 15.945]],
    [2570, [3, 5, 15.687]],
    [2571, [3, 5, 15.692]],
    [2632, [7, 2, 8.627]],
    [2635, [9, 1, 2.722]],
    [2636, [9, 1, 2.719]],
    [2637, [9, 1, 2.716]],
    [2638, [9, 1, 2.713]],
    [2625, [7, 4, 14.971]],
    [2532, [7, 3, 11.967]],
    [2576, [3, 5, 15.731]],
    [2531, [7, 2, 7.959]],
    [2577, [3, 5, 15.557]],
    [2578, [3, 5, 15.418]],
    [2579, [3, 5, 15.603]],
    [2580, [3, 5, 15.584]],
    [2533, [3, 7, 22.857]],
    [2534, [3, 7, 22.857]],
    [2594, [3, 7, 22.857]],
    [2595, [3, 7, 22.857]],
    [2630, [7, 2, 8.07]],
    [2616, [3, 9, 27.87]],
    [2617, [3, 9, 27.87]],
    [2618, [3, 9, 27.87]],
    [2619, [3, 9, 27.87]],
    [2628, [3, 4, 14.34]],
    [2535, [3, 4, 14.34]],
    [2626, [3, 4, 14.34]],
    [2627, [3, 4, 14.34]],
    [2629, [3, 4, 14.34]],
    [2623, [3, 5, 15.46]],
    [2624, [3, 5, 15.46]],
    [2639, [1, 1, 3.128]],
    [2640, [1, 1, 3.128]],
    [2622, [7, 2, 9.429]],
    [2631, [7, 1, 4.264]],
    [2633, [7, 2, 11.958]],
    [3434, [7, 2, 13.139]],
    [674, [7, 2, 11.58]],
    [673, [7, 2, 11.839]],
    [2726, [7, 2, 11.58]],
    [2727, [7, 2, 11.58]],
    [2728, [7, 2, 10.58]],
    [2528, [7, 2, 9.485]],
    [2614, [7, 2, 11.93]],
    [2987, [7, 2, 11.925]],
    [2988, [7, 2, 9.485]],
    [7411, [5, 1, 5.055]],
    [7282, [2, 2, 6.118]],
    [7382, [4, 1, 4.677]],
    [7278, [2, 2, 5.586]],
    [7283, [5, 1, 3.346]],
    [7275, [2, 2, 6.167]],
    [7274, [2, 2, 6.85]],
    [7285, [2, 2, 6.853]],
    [7300, [2, 2, 6.551]],
    [7404, [2, 1, 3.261]],
    [7284, [2, 2, 6.387]],
    [7279, [2, 2, 5.896]],
    [8421, [3, 4, 12.842]],
    [8631, [3, 4, 12.842]],
    [8445, [7, 2, 9.451]],
    [8454, [2, 2, 6.83]],
    [8455, [2, 2, 6.43]],
    [8456, [2, 1, 3.56]],
    [8457, [2, 1, 3.471]],
    [8458, [2, 2, 6.26]],
    [8459, [2, 1, 3.864]],
    [8460, [2, 1, 3.752]],
    [8461, [2, 2, 5.723]],
    [8462, [2, 1, 3.793]],
    [8463, [2, 1, 2.567]],
    [8464, [2, 2, 6.343]],
    [8465, [2, 1, 3.411]],
    [8502, [2, 2, 5.793]],
    [8503, [2, 1, 3.581]],
    [8504, [2, 1, 2.817]],
    [8512, [2, 1, 3.108]],
    [8515, [2, 2, 5.958]],
    [8572, [2, 1, 3.682]],
    [8574, [2, 1, 3.764]],
    [8575, [2, 2, 6.354]],
    [8647, [2, 2, 6.667]],
    [8648, [2, 1, 3.487]],
    [8649, [2, 2, 6.181]],
    [8446, [2, 1, 3.651]],
    [671, [4, 1, 6.178]],
    [12_248, [7, 2, 7.785]],
    [12_411, [6, 2, 8.274]],
    [12_497, [5, 1, 3.535]],
    [12_499, [5, 1, 3.319]],
    [12_501, [5, 1, 3.22]],
    [14_799, [7, 3, 11.386]],
    [14_876, [5, 1, 4.36]],
    [14_877, [5, 1, 4.928]],
    [14_878, [5, 1, 5.013]],
    [14_879, [6, 3, 10.959]],
    [14_880, [5, 1, 5.215]],
    [14_881, [6, 1, 4.322]],
    [14_882, [5, 2, 7.827]],
    [14_883, [5, 1, 4.113]],
    [14_902, [5, 1, 4.485]],
    [14_904, [5, 1, 3.287]],
    [14_905, [5, 1, 3.999]],
    [9185, [3, 4, 15.728]],
    [9172, [6, 3, 11.4]],
    [9149, [4, 2, 10.48]],
    [9658, [5, 2, 8.107]],
    [9631, [3, 10, 31.495]],
    [9633, [3, 5, 15.557]],
    [9634, [3, 9, 28.219]],
    [9635, [3, 3, 10.497]],
    [9636, [3, 5, 15.777]],
    [9637, [3, 5, 15.731]],
    [9667, [7, 1, 4.728]],
    [9639, [3, 2, 7.236]],
    [9540, [3, 2, 7.128]],
    [9670, [2, 2, 6.865]],
    [9671, [2, 2, 6.864]],
    [9630, [3, 9, 28.396]],
    [9638, [3, 9, 28.389]],
    [9725, [3, 11, 34.818]],
    [9645, [3, 4, 12.738]],
    [9644, [3, 4, 12.927]],
    [9646, [3, 3, 10.451]],
    [9663, [2, 1, 3.535]],
    [9664, [2, 1, 3.095]],
    [9665, [2, 1, 3.613]],
    [9650, [2, 1, 3.965]],
    [9648, [7, 3, 10.996]],
    [9642, [5, 1, 4.91]],
    [9641, [7, 2, 8.729]],
    [9649, [7, 2, 6.572]],
    [9647, [7, 2, 8.231]],
    [9668, [3, 2, 6.529]],
    [9669, [2, 1, 3.713]],
    [9651, [3, 2, 7.527]],
    [9653, [2, 1, 4.173]],
    [9656, [3, 2, 7.592]],
    [9657, [2, 1, 4.791]],
    [9672, [5, 1, 5.291]],
    [9632, [3, 2, 7.318]],
    [9652, [3, 2, 7.191]],
    [9463, [7, 3, 12.732]],
    [9461, [7, 2, 9.428]],
    [9534, [7, 2, 9.428]],
    [9460, [7, 1, 4.629]],
    [9541, [7, 1, 4.328]],
    [9457, [5, 1, 5.056]],
    [9654, [2, 1, 4.119]],
    [9643, [7, 2, 10.076]],
    [8880, [3, 4, 15.046]],
    [8639, [3, 3, 10.753]],
    [132, [3, 5, 15.95]],
    [134, [3, 5, 15.95]],
    [8875, [3, 9, 27.936]],
    [8876, [3, 9, 27.936]],
    [8640, [3, 5, 15.869]],
    [8878, [3, 5, 15.811]],
    [8641, [7, 2, 7.979]],
    [9168, [3, 5, 15.92]],
    [9215, [3, 9, 27.977]],
    [8642, [3, 9, 27.95]],
    [8643, [3, 9, 27.95]],
    [9167, [3, 5, 15.92]],
    [8637, [3, 5, 15.775]],
    [8638, [3, 5, 15.775]],
    [9170, [5, 3, 11.548]],
    [9171, [5, 1, 7.144]],
    [9174, [5, 1, 4.282]],
    [9175, [5, 1, 4.88]],
    [9219, [5, 1, 3.966]],
    [9169, [3, 3, 12.436]],
    [9607, [7, 6, 21.577]],
    [9615, [5, 2, 8.19]],
    [1446, [4, 3, 11.947]],
    [1507, [7, 1, 2.894]],
    [1116, [7, 1, 4.838]],
    [1115, [8, 1, 14.621]],
    [1422, [7, 5, 19.533]],
    [1423, [3, 17, 53.221]],
    [1425, [7, 4, 22.45]],
    [691, [5, 1, 6.35]],
    [1460, [3, 17, 53.221]],
    [1461, [3, 17, 53.221]],
    [1465, [3, 17, 53.221]],
    [1464, [3, 17, 53.221]],
    [10, [5, 1, 8.24]],
    [11, [5, 3, 14.18]],
    [1458, [7, 2, 10.58]],
    [1462, [5, 1, 3.187]],
    [774, [7, 2, 16.83]],
    [775, [7, 2, 16.83]],
    [776, [7, 1, 2.994]],
    [5132, [7, 4, 14.18]],
    [2860, [6, 2, 9.295]],
    [2818, [3, 17, 49.51]],
    ...skazkaCentreBuildings,
    ...goldenGatesBuildingSpecs,
    ...pionerskayaCentreBuildings,
    ...textileQuarterBuildings,
    ...institutskaya26ABuildingSpecs,
    ...paradPlanetBuildings,
    ...shelterCanopies,
    ...lunokhodBuildingSpecs,
    ...heliosBuildingSpecs,
    ...shipCentreBuildings,
    ...solarHomeBuildings,
    ...kosmonavtov30BShopBuildings,
    ...blueEntranceBuildings,
    ...daMarketBuildingSpecs,
    ...jupiterBuildingSpecs,
    ...kosmonavtovNorthBuildings,
    ...starCentreBuildings,
    ...numberOneCentreBuildings,
    ...saturnCentreBuildings,
    ...staggeredHouseBuildings,
    ...prestigeBuildings,
    ...orionAndPizzeriaBuildings,
    ...highwayCafeBuildingSpecs,
    ...constellationBuildingSpecs,
    ...tradingCourtBuildings,
    ...yubileynySquareBuildings,
    ...goldenGalleryBuildingSpecs,
    [599, [4, 7, 21.58]],
    [1623, [4, 5, 20.05]],
    [1646, [4, 3, 14.19]],
    [1663, [4, 2, 10.44]],
    ...leninaResidentialSpecs,
    ...kirovaEndBuildingSpecs,
    ...stationFlats,
    ...centralFlats.map(id => [id, [3, 5, 16.106]]),
    ...kominternaBuildingSpecs,
    ...boldyrevaBuildingSpecs,
    ...bankLots,
    [2847, [5, 3, 14.91]],
    [5414, [5, 1, 6.45]],
    [1743, [7, 3, 11.02]],
    [3999, [3, 9, 27.41]],
    [2837, [6, 2, 8.31]],
    [2714, [5, 2, 11.92]],
    [2732, [4, 1, 4.07]],
    [2741, [4, 2, 7.61]],
    [2739, [5, 1, 5.48]],
    ...canalWorkshops,
    [5423, [5, 3, 12.18]],
    [5992, [5, 2, 10.64]],
    [2810, [5, 3, 12.96]],
    ...avenueServiceBuildings,
    ...kosmonavtovBankQuarterBuildings,
    ...kosmonavtov7To9Buildings,
    ...kosmonavtovRoundaboutBuildings,
    ...kosmonavtov11QuarterBuildings,
    ...chaikinaBuildingSpecs,
    ...tsvetaevaBuildingSpecs,
    ...tenistyBuildings,
    ...papaninParkBuildings,
    ...mayakovskogoBuildings,
    ...pushkinskayaBuildings,
    ...kosmonavtovRetailBlocks,
    ...dekabristovBuildingSpecs,
    ...karlaMarksaBuildings,
    ...razinaBuildingOverrides,
    ...gorkogoMarketBuildingSpecs,
    ...frunzeBuildingSpecs,
    ...neighbourhoodShopBuildings,
    ...pionerBlockBuildings,
    [3144, [5, 2, 10.68]],
    [3101, [7, 9, 31.046]],
    [3103, [5, 1, 3.978]],
    [3138, [4, 2, 13.078]],
    [3099, [4, 1, 4.267]],
    ...cosmicQuarterBuildingSpecs,
    ...pokolenieBuildingSpecs,
    ...kinokvartalBuildingSpecs,
    ...tikhomirovoyHouseRow.map(([id]) => [id, [3, 5, 14.861]]),
    ...sadovayaHouseRow.map(([id]) => [id, [3, 5, 14.991]]),
    ...moskovskayaBuildings.map(([id, , type, n, h]) => [id, [type, n, h]]),
    [2599, [5, 2, 12.493]],
    ...yubileynyFirstQuarterBuildings.map(([id, , type, n, h]) => [id, [type, n, h]]),
    ...tikhonravovaTowerPlots.map(([id, , type, n, h]) => [id, [type, n, h]]),
    [5751, [5, 3, 11.504]],
    [5771, [5, 1, 3.857]],
    [5772, [5, 1, 3.936]],
    [5775, [5, 1, 4.466]],
    [5800, [5, 1, 5.824]],
    ...bolshevoEastBuildings.map(([id, type, n, h]) => [id, [type, n, h]]),
    [5808, [5, 1, 8.361]],
    [5973, [3, 16, 50.61]],
    [5872, [5, 2, 7.682]],
    [5715, [7, 3, 12.436]],
    ...bolshevoHallBuildings.map(([id, h]) => {
        let entranceCount;

        if (id === 5740) {
            entranceCount = 9;
        } else {
            entranceCount = id === 5780 || id === 5781 ? 5 : 10;
        }

        return [id, [entranceCount, 1, h]];
    }),
    [5643, [5, 2, 8.294]],
    [5642, [4, 1, 4.369]],
    [5630, [5, 2, 7.772]],
    [115, [3, 12, 36.332]],
    [116, [3, 12, 36.332]],
    [9022, [5, 2, 7.931]],
    [9026, [5, 2, 8.851]],
    [9029, [5, 1, 4.817]],
    [771, [7, 3, 11.57]],
    [803, [7, 4, 16.283]],
    [2669, [7, 2, 7.95]],
    ...canalSlabs.map(([id, , height]) => [id, [3, 9, height]]),
    [5592, [3, 12, 36.332]],
    [5644, [3, 12, 36.332]],
    [5645, [5, 2, 7.79]],
    [5646, [5, 1, 4.54]],
    [5647, [3, 15, 47.15]],
    [5706, [3, 17, 51.62]],
    [5678, [3, 12, 36.332]],
    [5705, [3, 12, 36.332]],
    [15_004, [3, 12, 36.332]],
    [5636, [5, 1, 4.259]],
    [5602, [5, 2, 9.614]],
    [5603, [5, 1, 4.478]],
    [5723, [5, 1, 4.111]],
    ...isaevaPassageShops.map(({0: id, 5: h}) => [id, [5, 1, h]]),
    [5738, [5, 3, 13.94]],
    [5783, [5, 2, 9.264]],
    [120, [5, 1, 4.658]],
    [5782, [5, 1, 3.781]],
    [5710, [5, 1, 4.936]],
    [5736, [5, 4, 13.928]],
    [5735, [7, 3, 11.216]],
    [5799, [1, 1, 3.038]],
    [5755, [1, 2, 7.497]],
    [5760, [5, 4, 17.184]],
    [5761, [5, 1, 5.742]],
    [5762, [1, 1, 3.107]],
    [5766, [5, 1, 6.11]],
    [5767, [1, 1, 3.98]],
    [5776, [5, 1, 4.511]],
    [5777, [5, 1, 3.677]],
    [26, [10, 1, 4.659]],
    [27, [9, 1, 4.641]],
    [28, [10, 1, 4.628]],
    ...grabinaHouseIds.map(i => [i, [3, 9, 27.87]]),
    ...grabinaStoreIds.map(i => [i, [5, 1, 4.114]]),
    ...podlipkiArcadeBuildings.map(([i, h]) => [i, [5, 1, h]]),
    [2560, [7, 2, 6.873]],
    [2600, [5, 2, 9.532]],
    [2610, [5, 2, 7.777]],
    [2615, [3, 2, 7.792]],
    [2553, [5, 2, 8.817]],
    [2564, [5, 1, 4.417]],
    [23, [3, 19, megalitHigh]],
    [2439, [9, 1, 3.437]],
    [2440, [5, 1, 4.293]],
    [2441, [5, 1, 4.056]],
    [2444, [5, 2, 9.331]],
    [2442, [5, 1, 5.173]],
    [2443, [5, 1, 3.904]],
    [2445, [7, 1, 2.117]],
    [2417, [3, 5, 17.607]],
    [2072, [3, 5, 17.607]],
    [2418, [3, 5, 17.625]],
    [2455, [3, 5, 17.625]],
    [2416, [7, 5, 18.271]],
    [2448, [7, 2, 10.494]],
    [2094, [2, 1, 3.874]],
    [2095, [4, 1, 4.717]],
    [2138, [4, 1, 5.632]],
    [2139, [4, 1, 5.87]],
    [2140, [4, 1, 5.87]],
    [2145, [2, 1, 5.389]],
    [1630, [7, 2, 10.392]],
    [2092, [1, 1, 3.89]],
    [2093, [5, 1, 4.724]],
    [2133, [7, 1, 7.901]],
    [2085, [5, 1, 6.34]],
    [2091, [7, 3, 15.419]],
    [2389, [3, 5, 15.431]],
    [8881, [1, 1, 4.378]],
    [4956, [1, 1, 4.133]],
    [12_432, [4, 2, 6.405]],
    [4931, [2, 1, 7.36]],
    [20, [3, 17, archTop]],
    [36, [3, 23, greenRoof]],
    [2165, [3, 26, RED_TOWER_ROOF_HEIGHT]],
    [2167, [3, 19, blueRoof]],
    [1710, [4, 4, 16.364]],
    [1755, [4, 10, GLASS_TOWER_DISC_HEIGHT]],
    [1752, [4, 4, 16.811]],
    ...steppedBlockIds.map(id => [id, [3, 9, steppedRoof]]),
    [111, [3, 9, 27.283]],
    [112, [3, 9, 27.283]],
    [3163, [3, 9, 27.283]],
    [2745, [3, 9, passage2Ridge]],
    [2824, [3, 10, PASSAGE4_RIDGE]],
    [2185, [4, 1, 5.811]],
    [2199, [4, 1, 4.25]],
    [2852, [5, 1, 6.483]],
    [2853, [5, 2, 9.218]],
    [5364, [3, 10, RED_RESIDENCE_MAIN_ROOF]],
    [5192, [3, 14, GORKOGO_CORNER_ROOF_HEIGHT]],
    ...kosmonavtovBlueBlocks.map(([id]) => [id, [3, 16, BLUE_BLOCK_ROOF_HEIGHT]]),
    [2672, [3, 17, 53.354]],
    [2836, [3, 17, 53.354]],
    [2347, [1, 1, 3.557]],
    [2363, [4, 2, 8.53]],
    [2364, [7, 3, 11.11]],
    // utility compounds, shops and small public buildings with unclassified footprints
    ...[5068, 5207, 5239, 5693, 5978].map(id => [id, [1, 1, id === 5207 ? 4.61 : 3.76]]),
    [2773, [4, 1, 5.927]],
    [9627, [4, 1, 5.116]],
    [276, [6, 2, 7.217]],
    ...westApproachForecourts.map(([id, , type, n, h]) => [id, [type, n, h]]),
    [3169, [3, 16, 49.163]],
    [3170, [3, 16, 49.163]],
    [3159, [3, 10, 31.571]],
    [2820, [3, 5, 15.891]],
    ...suvorovaSlabBlocks.map(([id]) => [id, [3, 9, 27.122]]),
    [3160, [3, 12, 36.099]],
    ...suvorovaCourtyardBuildings.map(({0: id, 3: h}) => [id, [3, h < 10 ? 2 : 5, h]]),
    [3179, [5, 1, 4.157]],
    [47, [4, 2, 8.288]],
    [3166, [5, 1, 4.32]],
    [3177, [6, 2, 9.675]],
    [3158, [1, 1, 5.47]],
    [3178, [1, 1, 3.116]],
    [2888, [1, 1, 3.248]],
    [2821, [6, 2, 9.248]],
    [2854, [5, 3, 12.932]],
    ...yubileynyTurnLots.map(([id, , type, n, h]) => [id, [type, n, h]]),
    [3867, [6, 2, 7.832]],
    [4028, [5, 2, 7.65]],
    [8650, [7, 1, 4.857]],
    [5631, [5, 2, 7.647]],
    [5590, [3, 9, 26.96]],
    [5591, [3, 22, 69.46]],
    [3191, [3, 4, 12.773]],
    [5619, [3, 4, 12.773]],
    [5629, [3, 5, 15.557]],
    [3135, [5, 1, 4.101]],
    [3140, [5, 1, 5.018]],
    [3200, [3, 9, 27.54]],
    [3120, [7, 1, 6.214]],
    [3124, [7, 1, 4.17]],
    [3121, [3, 16, 48.392]],
    [3122, [3, 16, 48.392]],
    [3123, [3, 16, 48.392]],
    [3128, [3, 17, 54.177]],
    [3125, [5, 2, 8.953]],
    [3126, [5, 1, 6.127]],
    [3127, [5, 2, 8.223]],
    [3129, [5, 1, 6.127]],
    [3130, [5, 2, 8.223]],
    ...angledBlockIds.map(id => [id, [3, 16, 47.944]]),
    [2826, [5, 2, 10.421]],
    [2827, [5, 2, 10.964]],
    [2846, [9, 1, 4.331]],
    [2858, [2, 1, 3.988]],
    [2500, [3, 5, 18.097]],
    [2465, [3, 4, 15.041]],
    [2905, [5, 1, 4.536]],
    [2906, [3, 5, 16.306]],
    [2464, [3, 5, 18.219]],
    [2499, [3, 9, 27.979]],
    [2062, [7, 3, 11.735]],
    [2063, [7, 2, 9.46]],
    [2904, [7, 3, 10.96]],
    [2691, [7, 1, 3.975]],
    [2169, [1, 1, 2.857]],
    [2452, [1, 1, 3.357]],
    [2453, [1, 1, 3.517]],
    [2903, [1, 1, 3.256]],
    [24, [7, 7, 27.15]],
    [2064, [7, 4, 15.557]],
    [2450, [7, 3, 13.512]],
    [2451, [7, 3, 11.882]],
    [2520, [7, 5, 19.927]],
    [2952, [3, 8, 25.68]],
    [3110, [5, 2, 6.643]],
    [2940, [3, 5, 15.36]],
    [3111, [3, 5, 15.36]],
    [2670, [3, 12, 37.034]],
    [2939, [3, 5, 15.36]],
    [2976, [3, 5, 15.36]],
    [2706, [7, 3, 11.274]],
    [2707, [7, 3, 11.274]],
    [2708, [7, 2, 7.953]],
    [2710, [7, 1, 4.584]],
    [46, [3, 9, 27.311]],
    [48, [7, 1, 4.22]],
    [2819, [3, 12, 37.147]],
    [18, [7, 3, 11.419]],
    [2953, [7, 2, 7.781]],
    [3118, [7, 1, 7.19]],
    [2978, [5, 2, 16.187]],
    [3116, [7, 2, 10.429]],
    [3133, [5, 1, 5.924]],
    ...school1CampusBuildings,
    ...sigmaQuarterBuildings,
    [2403, [3, 5, 19.09]],
    [2419, [3, 4, 15.94]],
    [2434, [3, 4, 15.94]],
    [2454, [3, 4, 15.94]],
    [2484, [3, 4, 15.94]],
    ...tsiolkovskogoLyceumPlots,
    ...veteransQuarterBuildings,
    ...councilBuildingSpecs,
    ...factoryKitchenBuildingSpecs,
    ...energiaBuildingSpecs,
    ...belochkaWingHeights,
    ...postOfficeBlockBuildings,
    ...dzerzhinskogoBuildingSpecs,
    [43, [4, 4, 14.564]],
    [44, [4, 2, 10.43]],
    [50, [7, 4, 15.46]],
    [2880, [4, 2, 10.43]],
    [2871, [3, 9, 27.711]],
    [2891, [7, 3, 13.87]],
    [2859, [8, 2, 17.386]],
    [2876, [7, 2, 7.418]],
    [2877, [7, 3, 10.842]],
    [2879, [7, 2, 7.892]],
    [2881, [7, 2, 8.209]],
    [1629, [7, 3, 14.61]],
    [3890, [7, 3, 13.4]],
    [3895, [4, 5, 15.939]],
    [3966, [4, 2, 9.401]],
    [3979, [7, 3, 12.473]],
    [3970, [7, 1, 3.911]],
    [3872, [5, 1, 3.168]],
    [5119, [7, 3, 17.832]],
    [5116, [7, 1, 4.515]],
    [5139, [2, 1, 4.165]],
    [4903, [2, 1, 3.349]],
    [4905, [2, 2, 7.662]],
    [4906, [2, 2, 6.51]],
    [8523, [8, 2, 7.684]],
    [9464, [8, 1, 3.12]],
    [2684, [8, 1, 7.806]],
    [2894, [8, 1, 14.48]],
    [8516, [8, 2, 9.21]],
    [9180, [7, 2, 9.96]],
    [9150, [4, 2, 10.48]],
    [9183, [4, 4, 14.512]],
    [9030, [1, 1, 2.89]],
    [5871, [1, 1, 3.224]],
    [5813, [5, 1, 3.717]],
    [5814, [5, 1, 3.588]],
    [6050, [8, 3, 14.21]],
    [6055, [8, 1, 4.5]],
]);

export const forEachFootprintEdge = (loop, action) => {
    let x = loop.at(-2) * 0.1,
        z = loop.at(-1) * 0.1;

    for (let i = 0; i < loop.length; i += 2) {
        const u = loop[i] * 0.1,
            v = loop[i + 1] * 0.1;

        const l = Math.hypot(u - x, v - z);

        if (l > 0.062) {
            action(x, z, u, v, l, (u - x) / l, (v - z) / l, i);
        }

        x = u;
        z = v;
    }
};

const area = loop => {
    let sum = 0;

    for (let i = 0, j = loop.length - 2; i < loop.length; j = i, i += 2) {
        sum += loop[j] * loop[i + 1] - loop[i] * loop[j + 1];
    }

    return 0.005 * sum;
};

// positive winding on the exterior, negative inside courtyards
const wind = (loop, positive = true) => {
    if (area(loop) > 0 === positive) {
        return loop;
    }

    const out = [];

    for (let i = loop.length - 2; i >= 0; i -= 2) {
        out.push(loop[i], loop[i + 1]);
    }

    return out;
};

export const getFootprintBounds = xy => {
    let longest = 0;
    let a = 0;

    forEachFootprintEdge(xy, (x, z, u, v, l, c, s) => {
        if (l > longest) {
            a = Math.atan2(s, c);
            longest = l;
        }
    });

    const c = Math.cos(a),
        s = Math.sin(a);

    let x0 = 1e6,
        x1 = -1e6,
        z0 = 1e6,
        z1 = -1e6;

    for (let i = 0; i < xy.length; i += 2) {
        const x = (xy[i] * c + xy[i + 1] * s) * 0.1,
            z = (xy[i + 1] * c - xy[i] * s) * 0.1;

        x0 = Math.min(x, x0);
        x1 = Math.max(x, x1);
        z0 = Math.min(z, z0);
        z1 = Math.max(z, z1);
    }

    const x = (x0 + x1) * 0.5,
        z = (z0 + z1) * 0.5;

    return rect(x * c - z * s, z * c + x * s, x1 - x0, z1 - z0, a);
};

const dimensions = (type, h, seed, y, plot) => {
    let levels = h;

    if (!levels) {
        const villa = plot < 121 || seed < 0.55 ? 1 : 2;

        let slab;

        if (plot > 711 && seed > 0.62) {
            slab = 9;
        } else if (plot < 348 && seed < 0.62) {
            slab = 2;
        } else {
            slab = seed < 0.34 ? 4 : 5;
        }

        levels = [
            0,
            1,
            villa,
            slab,
            plot > 730 ? 2 : 1,
            plot > 970 ? 2 : 1,
            seed > 0.79 ? 6 : 3,
            3,
            2,
            1,
            1,
        ][type];
    }

    const getLevelHeight = () => {
        if (type === 5) {
            return 4.19;
        }

        return type >= 6 ? 3.7 : 3.035;
    };

    let height;

    if (y) {
        height = y * 0.1;
    } else if (type === 9) {
        height = 4.3;
    } else if (type === 1) {
        height = 2.45 + seed * 0.74;
    } else if (type === 8) {
        height = 10.4;
    } else {
        height = type === 4 ? levels * 4.29 + 1.9 : levels * getLevelHeight() + 0.49 + seed * 0.29;
    }

    return [levels, height];
};

// retract the walls below projecting roofs at service lane bends
const marketEaves = (b, loop, left, right, front) => {
    const out = [];

    for (let i = 0; i < loop.length; i += 2) {
        const x = loop[i] * 0.1 - b.x,
            z = loop[i + 1] * 0.1 - b.z;

        const u = x * b.c + z * b.s,
            v = z * b.c - x * b.s;

        const du = u < 0 ? left : -right,
            dv = v > 0 ? -front : 0;

        out.push(loop[i] + 10 * (b.c * du - b.s * dv), loop[i + 1] + 10 * (b.s * du + b.c * dv));
    }

    Object.assign(b, getFootprintBounds(out));
    return out;
};

// where a frontage runs almost on the road centreline, recess it a little
const recess = (b, xy, site) => {
    if (xy.length !== 8) {
        return xy;
    }

    const gap = [0, 0, 0, 0];

    forEachFootprintEdge(xy, (x, z, u, v, l, c, s, i) => {
        const samples = Math.ceil(l / 10);

        for (let j = 0; j < samples; j++) {
            const t = l * ((j + 0.5) / samples);

            for (const seg of site.at(x + t * c, z + t * s)) {
                if (seg.p.lift > 2.7 || Math.abs(c * seg.rx + s * seg.rz) < 0.879) {
                    continue;
                }

                const dx = seg.p.x - x,
                    dz = seg.p.z - z;

                const m = dx * c + dz * s,
                    n = m + seg.x * c + seg.z * s;

                const px = Math.max(0, Math.min(m, n)),
                    qx = Math.min(l, Math.max(m, n));

                if (qx - px < 0.116) {
                    continue;
                }

                const outward = dx * s - dz * c;
                const rate = (seg.x * s - seg.z * c) / (n - m);
                const distance = outward + Math.min((px - m) * rate, (qx - m) * rate);
                const clear = Math.min(3.41, seg.path.half + 0.311);

                if (distance > -1.79 && distance < clear) {
                    gap[i / 2] = Math.max(gap[i / 2], clear - distance);
                }
            }
        }
    });

    if (!gap.some(Boolean)) {
        return xy;
    }

    const out = [...xy];

    forEachFootprintEdge(xy, (x, z, u, v, l, c, s, i) => {
        const deep = Math.abs((xy[(i + 2) % 8] * 0.1 - u) * s - (xy[(i + 3) % 8] * 0.1 - v) * c);
        const inset = Math.min(gap[i / 2], deep * 0.27);

        for (const k of [i, (i + 6) % 8]) {
            out[k] -= s * inset * 10;
            out[k + 1] += c * inset * 10;
        }
    });

    Object.assign(b, getFootprintBounds(out));
    return out;
};

// intersect the facade with the full width of a passage, including bends
const passages = (site, x, z, l, c, s) => {
    let spans;
    const samples = Math.ceil(l / 14);

    for (let j = 0; j < samples; j++) {
        const t = l * ((j + 0.5) / samples);

        for (const seg of site.at(x + t * c, z + t * s)) {
            if (seg.p.lift > 2.7) {
                continue;
            }

            const dx = x - seg.p.x,
                dz = z - seg.p.z;

            const u = dx * seg.rx + dz * seg.rz,
                v = dx * seg.rz - dz * seg.rx;

            const along = c * seg.rx + s * seg.rz;
            const across = c * seg.rz - s * seg.rx;
            const cross = Math.abs(across) > 0.524;

            let half;

            if (seg.path.local) {
                if (cross) {
                    if (seg.path.arch) {
                        half = seg.path.id === 2192 ? 2.948 : seg.path.half + 0.42;
                    } else {
                        half = 2.09;
                    }
                } else {
                    half = 1.54;
                }
            } else {
                half = seg.path.half - seg.path.stripe * 0.5 + (cross ? 1.54 : 1.27);
            }

            let extra;

            if (seg.path.local) {
                extra = cross ? 1.11 : 0.91;
            } else {
                extra = 2.28;
            }

            if (
                Math.min(u, u + along * l) > seg.l + extra ||
                Math.max(u, u + along * l) < -extra ||
                Math.min(v, v + across * l) > half ||
                Math.max(v, v + across * l) < -half
            ) {
                continue;
            }

            let low = 0;
            let high = l;

            if (Math.abs(along) > 0.0001) {
                const p = (-extra - u) / along,
                    q = (seg.l + extra - u) / along;

                low = Math.max(low, Math.min(p, q));
                high = Math.min(high, Math.max(p, q));
            }

            if (Math.abs(across) > 0.0001) {
                const p = (-half - v) / across,
                    q = (half - v) / across;

                low = Math.max(low, Math.min(p, q));
                high = Math.min(high, Math.max(p, q));
            }

            if (low + 0.014 >= high) {
                continue;
            }

            spans ??= [];

            if (!spans.some(p => p.seg === seg)) {
                spans.push({a: low, b: high, seg});
            }
        }
    }

    if (!spans) {
        return;
    }

    spans.sort((a, b) => a.a - b.a);
    const ends = [];

    for (const {a, b} of spans) {
        const low = a < 0.46 ? 0 : a;
        const high = l - b < 0.46 ? l : b;

        if (ends.length > 0 && low <= ends.at(-1) + 0.424) {
            ends[ends.length - 1] = Math.max(ends.at(-1), high);
        } else {
            ends.push(low, high);
        }
    }

    return ends;
};

// use one box for rectangular homes and the real wall segments for courtyards
const walls = (building, site, add) => {
    if (building.id === 5069 || building.id === 5108) {
        return addDaMarketStallColliders(building, add);
    }

    if (building.id === 0) {
        return addParadPlanetWalls(building, add);
    }

    if (building.id === 3264) {
        return addSteppedHouseWalls(building, add, courtOrigin, southSections);
    }

    if (building.id === 3266) {
        return addSteppedHouseWalls(building, add, cornerOrigin, frontSections);
    }

    if (building.id === 5802) {
        return addBolshevoWorkshopWalls(building, add);
    }

    if (building.id === 5647) {
        return addIsaeva3BWalls(building, add);
    }

    if (building.id === 115 || building.id === 5630) {
        return addIsaevaPassageColliders(building, add);
    }

    const faces = [];

    for (const loop of building.loops) {
        forEachFootprintEdge(loop, (x, z, u, v, l, c, s, i) => {
            const holes = passages(site, x, z, l, c, s);

            if (holes) {
                building.open ??= new Map();
                building.open.set(loop === building.loops[0] ? i : -2 - i, holes);
            }

            const length = holes?.length || 0;

            for (let k = 0; k <= length; k += 2) {
                const start = k ? holes[k - 1] : 0;
                const end = k < length ? holes[k] : l;

                if (end - start < 0.166) {
                    continue;
                }

                const d = (start + end) * 0.5;

                faces.push(
                    rect(
                        x + c * d - s * 0.152,
                        z + s * d + c * 0.152,
                        end - start + 0.074,
                        0.281,
                        Math.atan2(s, c),
                    ),
                );
            }
        });
    }

    if (building.id === 2819) {
        // pedestrians pass behind the divider while the vehicle follows the continuous lane
        faces.length = 0;

        for (const {start, end} of greatWallWings) {
            const offset = (start + end) * 0.5;

            faces.push(
                rect(
                    building.x + offset * building.c,
                    building.z + offset * building.s,
                    end - start,
                    building.l,
                    building.a,
                ),
            );
        }

        for (const {x, half, walk} of greatWallVaults) {
            for (const s of [-1, 1]) {
                const width = s === walk ? 0.562 : GREAT_WALL_PORTAL - half;
                const u = x + s * (half + width * 0.5);

                faces.push(
                    rect(
                        building.x + u * building.c,
                        building.z + u * building.s,
                        width,
                        building.l,
                        building.a,
                    ),
                );
            }
        }
    }

    if (building.simple && !building.open) {
        const shape = rect(building.x, building.z, building.w, building.l, building.a);
        shape.house = building;
        add(shape, building.height);
        return;
    }

    for (const f of faces) {
        f.house = building;
        add(f, building.height);
    }
};

const getRoofType = (type, seed, levels) => {
    if (type === 2) {
        return seed > 0.624 ? 3 : 2;
    }

    if (type === 3 && levels <= 5 && seed < 0.58) {
        return 3;
    }

    return type === 10 ? 3 : 0;
};

const getStreet = (i, streets, street) => {
    if (i === 3286) {
        return 'Малая Комитетская улица';
    }

    if (i === 113) {
        return 'Кооперативный проезд';
    }

    if (i === 2440 || i === 2441 || i === 2494) {
        return 'улица Космонавта Стрекалова';
    }

    if (i === 2622 || i === 2631 || i === 3295) {
        return 'Комитетская улица';
    }

    if (i === 2726 || i === 2727 || i === 2728) {
        return 'улица Акуловский гидроузел';
    }

    if (i === 3269) {
        return 'Большая Комитетская улица';
    }

    if (i === 7275) {
        return 'Шоссейная улица';
    }

    if ([8455, 8456, 8457, 8465, 8503, 8572, 8574, 8575, 8647].includes(i)) {
        return 'улица Дурылина';
    }

    if ([8458, 8459, 8461, 8462].includes(i)) {
        return 'Свободная улица';
    }

    if (i === 675) {
        return 'улица Орджоникидзе';
    }

    if (i === 671) {
        return '';
    }

    if (i === 14_876 || i === 14_905) {
        return 'улица Пушкина';
    }

    if (i === 9633) {
        return 'Октябрьская улица';
    }

    if (i === 9644) {
        return 'Речная улица';
    }

    if (i === 9645 || i === 9663) {
        return 'Школьный тупик';
    }

    if (i === 9654 || i === 9672) {
        return 'Первомайская улица';
    }

    if (
        i === 9635 ||
        i === 9636 ||
        i === 9637 ||
        i === 9670 ||
        i === 9671 ||
        i === 9648 ||
        i === 9668 ||
        i === 9669 ||
        i === 9169 ||
        i === 9219 ||
        i === 9651 ||
        i === 9656 ||
        i === 9657
    ) {
        return 'Советская улица';
    }

    if (i === 1115 || i === 1116) {
        return 'Центральная улица (Оболдино)';
    }

    if (i === 628 || i === 692 || i === 694) {
        return 'Торфопредприятие';
    }

    if (i === 1447) {
        return '1-я Институтская улица';
    }

    if (i === 2684) {
        return 'Октябрьский бульвар';
    }

    return communalStreet.has(i) ? 'Коммунальная улица' : streets[street]?.replaceAll('\u200B', '');
};

export const prepareKorolyovBuildings = createStagedTask(function* () {
    const cityData = yield* prepareKorolyovLandCover.steps();
    yield;
    const {land, streets, site} = cityData;
    const {structures, records, stations} = prepareFuelStationPlots(cityData.structures);
    addChaykovskogoHotelBuildings(structures, customBuildingIds);
    const additions = addKorolyovBuildingPlots(structures, customBuildingIds);

    for (const id of records.keys()) {
        customBuildingIds.add(id);
    }

    const registry = createFeatureIndex();
    const solids = createSpatialBuckets(33);
    const blocks = createSpatialBuckets(61);

    const architecture = [],
        randomStyle = random(415_122);

    const add = (b, height = 4.5, material = 'wall') => {
        b.height = height;
        b.material = material;
        solids.box(b, 13);
        return b;
    };

    for (let i = 0; i < structures.length; i++) {
        if (i % 212 === 0) {
            yield;
        }

        const [kind, h, street, number, xy, holes, flags = 0, y = 0] = structures[i];

        let ring;

        if (i === 2095) {
            ring = getCentralParkPizzeriaFootprint();
        } else if (i === 2738) {
            ring = getPokolenieOfficeFootprint();
        } else if (i >= 2343 && i <= 2345) {
            ring = getOgonyokOutline(i, wind(xy));
        } else {
            ring =
                i >= 5600 && i < 5900
                    ? getIsaevaSquareOutline(i, getBolshevoStationOutline(i, wind(xy)))
                    : getPodlipkiEntranceOutline(i, getAdjustedBuildingFootprint(i, xy));
        }

        const building = getFootprintBounds(ring);
        const seed = randomStyle();
        const plot = Math.abs(area(ring));

        const [type, levels, height] = exceptions.get(i) ?? [
            kind,
            ...dimensions(kind, h, seed, y, plot),
        ];

        // the recessed corner of Pionerskaya 13 k3 wraps around the separate 13 k4
        const simple =
            i !== 4 &&
            i !== 2095 &&
            i !== 2091 &&
            i !== 2167 &&
            i !== 2824 &&
            i !== 2967 &&
            !holes?.length &&
            plot >= building.w * building.l * 0.96;

        let roof;

        if (type === 10) {
            roof = 0;
        } else {
            roof =
                type === 8 || (flags & 3) === 1 || height > 19 || !simple
                    ? 0
                    : flags & 3 || getRoofType(type, seed, levels);
        }

        const fuel = records.get(i);

        const loops = [
            simple && !fuel ? recess(building, wind(ring), site) : wind(ring),
            ...(holes?.map(l => wind(l, false)) || []),
        ];

        // у гимназии № 9 навес на колоннах и переход между корпусами открыты снизу
        if (i === 113) {
            loops[0].splice(6, 8);
        }

        if (i === 5692) {
            loops[0] = getPrimarySchoolOutline(building);
        }

        // the bridge at school 20 has clear headroom and the arches are open at ground level
        if (i === 5379) {
            loops[0].splice(6, 8);
        }

        if (i === 5987) {
            loops[0].splice(22, 14);
        }

        if (i === 5071) {
            loops[0] = getDaStoreFootprint(building);
        }

        if (i === 5386) {
            loops[0] = getSolarHomeCornerOutline(building);
        }

        if (i === 5408) {
            loops[0] = getGorkogoMarketOutline(building);
        }

        if (i === 3140) {
            loops[0] = getVialClinicOutline(building);
        }

        if (steppedBlockIds.includes(i)) {
            loops[0] = getSteppedBlockOutline(building, i, architecture);
        }

        if (i === 87) {
            loops[0] = getYubileynyArcadeWalls(building);
        }

        if (i === 3806) {
            loops[0] = getTurnServiceOutline(building);
        }

        if (i === 3587 || i === 3807) {
            loops[0] = applyBathhouseSetback(building, i, loops[0]);
        }

        if (i === 2091) {
            loops[0] = getArtsSchoolOutline(building);
        }

        if (i === 20) {
            loops[0] = getPionerskaya30K9Outline(building);
        }

        if (i === 36) {
            loops[0] = getGreenTowerOutline(building);
        }

        if (i === 2165) {
            loops[0] = getRedTowerOutline(building);
        }

        if (i === 2167) {
            loops[0] = getBlueTowerOutline(building);
        }

        if (i === 1755) {
            loops[0] = getGlassTowerFootprint(building);
        }

        if (i === 5364) {
            loops[0] = getRedResidenceOutline(building);
        }

        if (i === 5192) {
            loops[0] = getGorkogoCornerOutline(building);
        }

        if (i === 5101 || i === 5044 || i === 5045) {
            loops[0] = getBlueBlockOutline(building, i);
        }

        if (i === 2672) {
            loops[0] = getKaliningradskaya17Block2Outline(building);
        }

        if (i === 2824) {
            loops[0] = getKaliningradskyPassageOutline(building);
        }

        if (i === 2836) {
            loops[0] = getKaliningradskaya17Block1Outline(building);
        }

        if (i === 5591) {
            loops[0] = getRadialTowerOutline(building);
        }

        if (i === 3128) {
            loops[0] = getCrescentFootprint(building);
        }

        if (i === 3130) {
            loops[0] = marketEaves(building, loops[0], 2.283, 0, 0.727);
        }

        if (i === 3166) {
            loops[0] = marketEaves(building, loops[0], 0, 1.361, 0);
        }

        if (i === 2826) {
            loops[0] = getGlobusCoveredOutline(building, loops[0]);
        }

        if (i === 15 || i === 1656 || i === 1660) {
            loops[0] = adjustGoldenGalleryPassages(building, i, loops[0]);
        }

        if (i === 2936) {
            loops[0] = getUnderCanopyOutline(building, loops[0]);
        }

        if (i === 2967) {
            loops[0] = getRecessedArcadeOutline(building, loops[0]);
        }

        Object.assign(building, {
            id: i,
            type,
            y: land(building.x, building.z),
            loops,
            plot,
            levels,
            height,
            roof,
            simple,
            seed,
            flags,
            width: building.w,
            depth: building.l,
            street: getStreet(i, streets, street),
            number: streetNumbers.get(i) ?? number,
        });

        if (additions.has(i)) {
            building.place = additions.get(i);
            building.street = building.place.street;
        }

        if (i === 3197) {
            building.street = 'Пушкинская улица';
            building.number = '17';
        }

        if (i === 2865 || i === 2866) {
            building.street = 'улица Аржакова';
        }

        if (i === 1649) {
            building.number = '10/6';
        }

        if (i === 1736) {
            building.street = 'Октябрьская улица';
        }

        if (i === 2413 || i === 2427) {
            building.street = 'улица Карла Маркса';
            building.number = i === 2413 ? '10А' : '3А';
        }

        if (i === 1689) {
            building.number = '10А';
        }

        if (i === 2860) {
            building.number = '8/14';
        }

        if (i === 1639 || i === 1729) {
            building.street = 'улица Кирова';
            building.number = i === 1639 ? '1' : '7';
        }

        if (i === 5635 || i === 5726) {
            building.street = 'улица Марины Цветаевой';
            building.number = i === 5635 ? '1К' : '1М';
        }

        if (i === 3970 || i === 3872) {
            building.street = 'улица Тихонравова';
            building.number = i === 3970 ? '23' : '25';
        }

        if (i === 3861 || i === 3868 || i === 3896 || i === 4026) {
            building.street = 'улица Тихонравова';
        }

        if (i === 3487) {
            building.street = 'Болшевское шоссе';
        }

        if (i === 3806) {
            building.street = 'улица Тихонравова';
            building.number = '1';
        }

        if (i === 5794) {
            building.number = '';
        }

        assignPokolenieAddresses(building);

        if (i === 137) {
            building.place = {entry: [2715, 373.812], focus: {x: 515.419, z: -3113.722}};
        }

        if (i === 138) {
            building.number = '';
        }

        if (i === 2094) {
            building.street = '';
            building.number = '';
        }

        if (i === 5379) {
            building.street = 'проспект Космонавтов';
            building.number = '5А стр. 1';
        }

        if (i === 4087) {
            building.street = cosmicQuarterSite.street;
        }

        if (
            i === 114 ||
            i === 119 ||
            i === 5813 ||
            i === 5800 ||
            i === 5760 ||
            i === 5710 ||
            i === 5782
        ) {
            building.street = 'Станционная площадь';
        }

        if (i === 5970 || i === 5820 || i === 5835 || i === 5911) {
            building.street = '1-й Гражданский переулок';
        }

        if (i === 5734 || i === 5849 || i === 6251 || i === 6267 || i === 6355) {
            building.street = 'Школьная улица';
        }

        if (i === 5950 || i === 6341) {
            building.street = 'Гражданская улица';
        }

        if (i === 5905) {
            building.street = 'Школьный переулок';
        }

        if (i === 5730) {
            building.street = 'Станционная улица';
        }

        if (i === 5711 || i === 5801) {
            building.street = 'Железнодорожная улица';
        }

        if (i === 5227) {
            building.street = 'проспект Космонавтов';
            building.number = '31';
        }

        if (i === 5217) {
            building.number = '37В';
        }

        if (i === 2447) {
            building.street = 'улица Коминтерна';
            building.number = '16Б';
        }

        if (i === 3161) {
            building.street = 'проспект Королёва';
        }

        if (i === 61 || i === 62 || i === 63) {
            building.street = 'улица Суворова';
        }

        if (i === 3174) {
            building.street = 'улица Суворова';
            building.number = '9';
        }

        if (i === 3166) {
            building.street = 'улица Суворова';
            building.number = '8';
        }

        if (i === 2331) {
            building.street = 'улица Грабина';
        }

        if (i === 2530 || i === 2556) {
            building.street = 'улица Грабина';
            building.number = i === 2530 ? '22' : '14';
        }

        if (fuel) {
            building.station = fuel.station;

            if (fuel.owner) {
                building.street = building.station.street;
                building.number = building.station.number;
            }
        }

        building.spans = getBuildingShadowStrips(building);
        architecture.push(building);

        // на расчищенном участке 13 в 1-м Гражданском переулке осталась одна ель
        if (i === 5817 || i === 5966) {
            building.number = '';
            building.street = '';
            building.platform = true;
            continue;
        }

        // на Аржакова контур обозначает навес, на Космонавтов два старых павильона уступили место тротуару
        // у Подлипок на месте двух павильонов теперь стоянка и открытый металлический каркас
        // во дворе Карла Маркса, 4 на месте старого сарая осталась открытая площадка
        if (i === 2414 || i === 2889 || i === 5252 || i === 5238 || i === 2601 || i === 2606) {
            building.platform = true;
            continue;
        }

        blocks.box(building, 3);

        if (type !== 9) {
            walls(building, site, add);
        }

        registry.add('facade', building);
    }

    const houseAt = (x, z, margin = 0) => {
        for (const building of blocks.at(x, z)) {
            const dx = x - building.x,
                dz = z - building.z;

            if (
                Math.abs(dx * building.c + dz * building.s) > building.w * 0.5 + margin ||
                Math.abs(dz * building.c - dx * building.s) > building.l * 0.5 + margin
            ) {
                continue;
            }

            if (building.gates && isInsideDrivewayArch(building, x, z, margin)) {
                continue;
            }

            if (building.simple) {
                return building;
            }

            if (!isInsideFootprint(x, z, building.loops[0])) {
                if (margin > 0 && isNearOutline(x, z, building.loops[0], margin)) {
                    return building;
                }

                continue;
            }

            let court = false;

            for (let i = 1; i < building.loops.length; i++) {
                const loop = building.loops[i];

                if (isInsideFootprint(x, z, loop)) {
                    court = margin <= 0 || !isNearOutline(x, z, loop, margin);
                    break;
                }
            }

            if (!court) {
                return building;
            }
        }
    };

    return {...cityData, architecture, stations, blocks, houseAt, registry, solids, add};
});
