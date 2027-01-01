import * as T from 'three';

import {random} from '../../../core/planar.js';
import {createGeometryBuilder} from '../../../engine/geometry/assembly.js';
import {forEachFootprintEdge} from '../buildings/footprints.js';
import {createSiteFrame} from '../landmarks/site-frames.js';
import {buildKanyonShoppingCentre, buildGrabinaOverheadWire} from '../streets/grabina/kanyon.js';
import {buildGrabinaShop} from '../streets/grabina/shops.js';
import {registerGrabinaBinYards} from '../streets/grabina/station-lane/bin-yards.js';
import {buildFrameStudio} from '../streets/grabina/station-lane/frame.js';
import {registerStoreDelivery} from '../streets/grabina/station-lane/store-courts.js';
import {registerFrameLane} from '../streets/grabina/station-lane/trade-carts.js';
import {buildIsaevaShoppingPassage} from '../streets/isaeva/shopping-passage.js';
import {buildIsaevaStationFair} from '../streets/isaeva/station-fair.js';
import {
    zodiacBuildingPose,
    isaevaPassagePose,
    isaevaSquarePose,
} from '../streets/isaeva/station-square-plan.js';
import {
    buildIsaevaSquareShops,
    buildIsaevaShashlikKiosks,
} from '../streets/isaeva/station-square-shops.js';
import {buildIsaevaStreetLights} from '../streets/isaeva/street-lights.js';
import {buildZodiacCentre} from '../streets/isaeva/zodiac.js';
import {buildTsvetaevoyOffices} from '../streets/mariny-tsvetaevoy/offices.js';
import {buildTsvetaevoyServiceCentre} from '../streets/mariny-tsvetaevoy/service-centre.js';
import {tsvetaevoyRepairShopPosition} from '../streets/mariny-tsvetaevoy/service-plan.js';
import {buildSputnikTower} from '../streets/mariny-tsvetaevoy/sputnik.js';
import {buildNesterenko25} from '../streets/nesterenko/office-centre.js';

import {buildBolshevoDairy, buildBolshevoOrchardFencesAndMasts} from './bolshevo/dairy.js';
import {bolshevoEastBuildings, bolshevoWashBayPose} from './bolshevo/east-square-plan.js';
import {buildBolshevoEastOutbuildings} from './bolshevo/east-square.js';
import {buildBolshevoFarmersMarket} from './bolshevo/farmers-market.js';
import {buildBolshevoFootbridge} from './bolshevo/footbridge.js';
import {buildBolshevoMarketGarage} from './bolshevo/market-garage.js';
import {bolshevoDairyPosition, bolshevoMarketPosition} from './bolshevo/north-market-plan.js';
import {
    buildBolshevoConstructionMarket,
    buildBolshevoProduceMarket,
} from './bolshevo/north-market.js';
import {buildPodmoskovyeRetailComplex} from './bolshevo/podmoskovye.js';
import {buildBolshevoMarketLights, buildShkolnayaShops} from './bolshevo/shkolnaya-shops.js';
import {buildChildhoodAcademy, buildBolshevoGoodsYard} from './bolshevo/south-side.js';
import {bolshevoHallBuildings} from './bolshevo/station-hall-plan.js';
import {buildBolshevoStationHall} from './bolshevo/station-hall.js';
import {buildBolshevoStationLane} from './bolshevo/station-lane.js';
import {bolshevoWarehousePosition} from './bolshevo/warehouse-plan.js';
import {buildBolshevoWarehouseSite} from './bolshevo/warehouse-site.js';
import {buildChelyuskinskayaSection} from './chelyuskinskaya/platforms.js';
import {registerChelyuskinskayaStation} from './chelyuskinskaya/station.js';
import {buildRailGuards} from './crossings/approaches.js';
import {registerRailCrossingGatehouses} from './crossings/gatehouses.js';
import {buildPedestrianDeck} from './crossings/pedestrian-decks.js';
import {buildPedestrianSignals} from './crossings/pedestrian-signals.js';
import {leonidovkaFrame} from './footbridges/leonidovka-plan.js';
import {buildLeonidovkaBridge} from './footbridges/leonidovka.js';
import {registerFryazinoFlyunder} from './fryazino/branch-flyunder.js';
import {
    buildArchedPlatformCanopy,
    buildPlatformEdge,
    buildRailBufferStop,
    buildIslandPlatformSeats,
} from './platforms/arched-canopy.js';
import {buildPlatformRailing, buildPlatformRoof, buildPlatformLamp} from './platforms/fixtures.js';
import {buildPlatformStair} from './platforms/side-stairs.js';
import {buildParkingCanopy} from './podlipki-dachnye/east-parking.js';
import {buildPodlipkiFootbridge} from './podlipki-dachnye/footbridge.js';
import {buildPodlipkiStationMarket} from './podlipki-dachnye/market.js';
import {buildPlatformClock} from './podlipki-dachnye/platform-clock.js';
import {buildPodlipkiShopGallery} from './podlipki-dachnye/shop-gallery.js';
import {buildPodlipkiShoppingArcade} from './podlipki-dachnye/shopping-arcade.js';
import {
    podlipkiMarketPosition,
    grabinaStoreIds,
    kanyonPosition,
    podlipkiArcadeBuildings,
} from './podlipki-dachnye/station-square-plan.js';
import {buildPodlipkiStationSquare} from './podlipki-dachnye/station-square.js';
import {buildStationStairs, buildStationSeats} from './podlipki-dachnye/underpass.js';
import {buildPodlipkiHotel} from './podlipki-dachnye/vesta-hotel.js';
import {buildPodlipkiVesta} from './podlipki-dachnye/vesta.js';
import {buildPodlipkiTurnstileHall} from './podlipki/turnstiles.js';
import {registerStationConcourses, buildDepartureBoard} from './stations/concourses.js';
import {registerCatenaryGantries} from './tracks/gantries.js';
import {buildValentinovkaCanopyWing} from './valentinovka/station.js';

const {PI} = Math;
const red = 0xb6_33_2e;
const clay = 0x59_49_41;
const blue = 0x22_51_8a;
const steel = 0x59_60_68;
const iron = 0x3c_47_4f;
const ice = 0xd4_d8_da;
const grey = 0x9c_a4_a7;
const chalk = 0xf5_f2_e7;

const crossing = (builder, gate, side) => {
    const controlled = Boolean(gate);

    const {
        w: world,
        g,
        box,
        rod,
        drum,
        level,
        metal,
        matte,
        light,
        lamp,
        panel,
        letters,
        ground,
    } = builder;

    const x = controlled ? gate.ends[side].right : 6.533;
    const base = ground(x, 0);
    const stop = letters('СТОП');
    const road = x - 0.614;

    box(
        matte,
        chalk,
        road * 0.5,
        ground(road * 0.5, 3.669) + 0.046,
        3.669,
        road - 0.263,
        0.013,
        0.412,
    );

    drum(metal, grey, x, base + 2.01, 0, 0.087, 4.52, 0.087, 8);

    for (const a of [-0.49, 0.49]) {
        box(metal, red, x, base + 3.696, 0, 1.52, 0.225, 0.083, 0, 0, a);
        box(matte, chalk, x, base + 3.696, a > 0 ? 0.051 : 0.064, 1.306, 0.127, 0.056, 0, 0, a);
    }

    box(matte, iron, x, base + 1.806, 0.067, 1.048, 0.448, 0.096);
    box(matte, chalk, x, base + 1.806, 0.124, 1.014, 0.408, 0.056);
    panel(stop, 0x29_32_3a, x, base + 1.791, 0.163, 0.878, 0.302);

    for (const s of [-1, 1]) {
        const u = x + s * 0.281;
        rod(matte, 0x14_19_1c, [u, base + 2.74, -0.08], [u, base + 2.74, 0.116], 0.516, 0.516, 16);
        rod(matte, 0x27_13_11, [u, base + 2.74, 0.122], [u, base + 2.74, 0.181], 0.32, 0.32, 16);
        box(metal, iron, u, base + 2.973, 0.214, 0.443, 0.078, 0.426);
    }

    if (!controlled) {
        return;
    }

    const hinge = new T.Group();
    const beam = createGeometryBuilder(hinge);
    g.add(hinge);
    hinge.position.set(x, base + 0.964, -1.301);
    const {span} = gate.ends[side];
    beam.box(matte, chalk, -span * 0.5, 0.014, 0, span, 0.176, 0.136);

    for (let i = 0; i < 5; i++) {
        beam.box(metal, red, (-span * (i + 0.731)) / 5, 0.014, 0, 0.426, 0.184, 0.146);
    }

    beam.box(matte, iron, 0.343, 0.014, 0, 1.093, 0.261, 0.227);

    for (const n of [1.451, 2.964, 4.441]) {
        beam.box(metal, iron, -n, 0.158, 0, 0.117, 0.133, 0.137);
        beam.box(lamp, light(0xf2_2c_1a, 1.45), -n, 0.156, 0.078, 0.093, 0.092, 0.012);
    }

    beam.finish();
    box(metal, ice, x, base + 0.557, -1.301, 0.452, 1.136, 0.546);
    box(metal, red, x, base + 0.721, -1.301, 0.476, 0.253, 0.581);
    rod(metal, iron, [x, base + 0.964, -1.394], [x, base + 0.964, -1.024], 0.348, 0.348, 12);
    level(204);

    for (let i = 0; i < 6; i++) {
        box(matte, iron, x, base + 0.146 + i * 0.074, -1.019, 0.31, 0.033, 0.024);
    }

    const bulbs = [];

    for (const s of [-1, 1]) {
        const group = new T.Group();

        const m = createGeometryBuilder(group),
            u = x + 0.281 * s;

        m.rod(
            lamp,
            light(0xff_18_0a, 4.121),
            [u, base + 2.74, 0.182],
            [u, base + 2.74, 0.204],
            0.31,
            0.31,
            18,
        );

        m.panel(builder.shadow, light(0xff_26_05, 3.721), u, base + 2.74, 0.218, 1.439, 1.439);
        m.finish();
        bulbs.push(group);
        g.add(group);
    }

    return time => {
        const state = world.gates[gate.key];
        hinge.rotation.z = -1.477 * (1 - state.down);
        hinge.rotation.y = state.arms[side].swing(time);

        for (let i = 0; i < 2; i++) {
            bulbs[i].visible = state.red && i === Math.floor(time * 2.236) % 2;
        }
    };
};

const trainsStopHere = (builder, station) => {
    const {offset, length, name, side, id} = station;

    const {
        data: cityData,
        w,
        f,
        box,
        rod,
        matte,
        metal,
        lamp,
        panel,
        letters,
        light,
        level,
    } = builder;

    const rnd = random(8040 + id + Math.round(station.center));

    const n = station.sectionCount,
        span = length / n;

    const city = id < 2 || id === 6;
    const bolshevo = id === 1 || id === 6;
    let poster;

    const mountPodlipkiClock = () => {
        poster = buildPlatformClock(builder);
    };

    const mountBoard = () => {
        for (const x of [-1.828, 1.828]) {
            box(metal, steel, x, 4.277, 0, 0.092, 2.117, 0.089);
        }

        poster = buildDepartureBoard(builder, id, 0, 0, 3.163);
    };

    const section = (d, across = 0) => {
        const c = offset(d, across);

        const x = c.x - f.x,
            z = c.z - f.z;

        const h = cityData.land(c.x, c.z) + 1.285;

        return {
            x: x * f.c + z * f.s,
            z: z * f.c - x * f.s,
            y: h - builder.y,
            a: c.a - PI * 0.5 - f.a,
            at: c,
            h,
        };
    };

    for (let j = 0; j < n; j++) {
        const d = (j + 0.5 - n * 0.5) * span;
        const {x, z, y, a, at} = section(d);
        const width = station.section(d);
        const nearBridge = id === 0 && at.z > -1271 && at.x > -3254.6 && at.x < -3212.8;
        const sideStair = station.sideStairs?.has(j);

        const stair =
            nearBridge || sideStair || (station.island && id === 1 && Math.abs(at.x + 324) < 34);

        const pod = id === 0;
        const north = pod && at.z < -1275;

        let range;

        if (id === 2) {
            range = [1551.19, 1581.484];
        } else if (id === 6) {
            range = [-626.43, -588.13];
        } else if (id === 1) {
            range = station.island ? [-423.161, -391.11] : [-392.108, -359.71];
        } else {
            range = null;
        }

        let shed;

        if (range) {
            shed = at.x >= range[0] && at.x <= range[1];
        } else if (pod) {
            shed = north ? at.x > -3205 && at.x < -3131 : at.x > -3213 && at.x < -3108;
        } else {
            shed = Math.abs(d) < 23;
        }

        const building = cityData.houseAt(at.x, at.z, 0.764);
        const roof = shed && !stair && (Boolean(range) || !building);
        const slope = Math.atan((section(d + span * 0.5).y - section(d - span * 0.5).y) / span);

        const c = Math.cos(a),
            s = Math.sin(a);

        const pt = (u, h, v) => [
            x + u * c - s * side * v,
            y + h + slope * u,
            z + s * u + c * side * v,
        ];

        const strip = (m, col, u, h, v, l, b, k) =>
            box(m, col, ...pt(u, h, v), l, b, k, a, 0, slope);

        if (id === 7) {
            buildChelyuskinskayaSection(builder, station, pt, strip, j, span, a);
            continue;
        }

        const depth = width * 0.5;

        if (bolshevo) {
            buildPlatformEdge(builder, station, section, d, span);
        } else {
            let stripColor;

            if (pod) {
                stripColor = j % 2 ? 0xa8_94_82 : 0xa7_94_82;
            } else {
                stripColor = 0x9c_97_8e;
            }

            strip(matte, stripColor, 0, -0.183, 0, span + 0.021, 0.358, width);

            strip(matte, ice, 0, -0.131, -depth + 0.069, span + 0.013, 0.329, 0.163);

            strip(
                matte,
                id === 2 ? 0xe6_bf_6c : 0xf6_e6_ba,
                0,
                0.013,
                -depth + 0.476,
                span + 0.012,
                0.018,
                id === 2 ? 0.291 : 0.137,
            );
        }

        if (city) {
            strip(matte, 0x71_69_63, 0, -0.397, 0, span + 0.021, 0.232, width - 0.93);
            strip(matte, 0x60_54_47, 0, -1.311, 0, span + 0.021, 0.061, width - 0.578);
        } else {
            strip(matte, clay, 0, -0.673, 0, span + 0.029, 0.879, width - 1.189);
        }

        level(329);

        for (const trainsStopHereSide of [-1, 1]) {
            const u = trainsStopHereSide * 1.95;
            strip(matte, grey, u, -0.817, 0, 0.394, 1.454, width - 0.362);

            if (city) {
                strip(matte, 0x76_6f_64, u, -0.97, 0, 0.477, 0.094, width - 0.29);
                strip(matte, grey, u, -0.488, 0, 0.576, 0.229, width - 0.124);
            }
        }

        strip(matte, 0x60_54_48, -span * 0.5, 0.002, 0.107, 0.016, 0.019, width - 0.324);
        strip(matte, ice, 0, -0.353, depth - 0.061, span + 0.063, 0.196, 0.137);
        const fence = !station.island && (!nearBridge || at.x < -3228.8) && !building;

        if (sideStair) {
            buildPlatformStair(builder, pt, strip, span, depth);
        } else if (city && fence) {
            buildPlatformRailing(builder, pt, strip, span, depth - 0.069);
        } else if (fence) {
            const v = depth - 0.071;

            for (const h of [0.202, 1.21]) {
                strip(metal, id === 2 && h > 1 ? red : grey, 0, h, v, span + 0.074, 0.076, 0.066);
            }

            const bars = Math.ceil(span / 0.61);

            for (let i = 0; i < bars; i++) {
                const u = ((i + 0.5 - bars * 0.5) * span) / bars;
                strip(metal, ice, u, 0.632, v, 0.059, 1.239, 0.061);
            }
        }

        level();

        if (pod && Math.abs(at.x - (north ? -3109.372 : -3200.448)) < span * 0.5) {
            builder.pose(...pt(1.919, 0, 0), a + PI * 0.5, mountPodlipkiClock);
        }

        if (city) {
            if (roof && range) {
                const next = offset(d + span);
                const last = next.x < range[0] || next.x > range[1];

                buildArchedPlatformCanopy(
                    builder,
                    pt,
                    strip,
                    span,
                    width,
                    station.section(d - span * 0.5),
                    station.section(d + span * 0.5),
                    side,
                    last,
                );

                if (width > 6.594 && station.island && j % 2 === 1) {
                    buildIslandPlatformSeats(builder, pt, strip, width > 9.51, j, f.a + a, side);
                }

                if (last && id === 6) {
                    builder.pose(...pt(span * 0.5, 0, 0), a - PI * 0.5, mountBoard);
                }
            } else if (roof) {
                buildPlatformRoof(builder, pt, strip, span, width, a, slope, side, pod);
            }

            if (
                !stair &&
                !building &&
                j % 3 === 1 &&
                (!roof || north) &&
                !(station.island && width < 5.4 && j % 6 === 1)
            ) {
                buildPlatformLamp(
                    builder,
                    pt,
                    strip,
                    depth,
                    roof,
                    id === 6 && width > 8 ? -depth + 1.822 : undefined,
                );
            }
        } else if (roof && id === 2) {
            const next = offset(d + span);

            buildValentinovkaCanopyWing(
                builder,
                pt,
                strip,
                span,
                side,
                next.x < range[0] || next.x > range[1],
            );
        } else if (roof) {
            strip(matte, grey, 0, 3.995, 0, span + 0.048, 0.142, width + 0.464);

            strip(
                matte,
                bolshevo ? 0x20_8b_9f : ice,
                0,
                3.866,
                -depth - 0.186,
                span + 0.061,
                0.289,
                0.096,
            );

            strip(matte, steel, 0, 3.808, 0, 0.165, 0.254, width + 0.231);
            strip(metal, steel, 0, 1.925, 0.273, 0.196, 3.855, 0.223);

            for (const trainsStopHereSide of [-1, 1]) {
                rod(
                    metal,
                    grey,
                    pt(0, 2.884, 0.273),
                    pt(0, 3.793, trainsStopHereSide * (depth - 0.036)),
                    0.107,
                );
            }

            strip(lamp, light(0xff_f0_d7, 0.531), 0, 3.703, -0.439, 2.572, 0.057, 0.164);
        } else if (!stair && j % 3 === 1 && !cityData.houseAt(at.x, at.z, 1.24)) {
            strip(metal, grey, 0, 2.831, 0.538, 0.117, 5.712, 0.121);
            strip(matte, grey, 0, 5.681, 0, 0.342, 0.166, 2.06);
            strip(lamp, light(0xff_f0_d1), 0, 5.585, 0, 0.271, 0.115, 1.738);
        }

        level(323);

        if (!stair && j % 6 === 1 && !cityData.houseAt(at.x, at.z, 1.251)) {
            const sign = Math.min(5.96, 2.27 + 0.281 * name.length);
            let pole;

            if (station.island) {
                pole = width < 5.4 ? 0 : depth - 1.026;
            } else {
                pole = depth - 0.39;
            }

            for (const u of [-sign * 0.376, sign * 0.376]) {
                strip(metal, steel, u, 1.334, pole, 0.088, 2.798, 0.088);
            }

            strip(matte, bolshevo ? 0x25_63_77 : iron, 0, 2.543, pole, sign, 0.867, 0.128);
            strip(matte, bolshevo ? 0x6b_bd_ce : red, 0, 2.146, pole, sign, 0.08, 0.157);

            for (const r of [-1, 1]) {
                const v = pole + r * 0.079;

                panel(
                    letters(name),
                    light(chalk, 0.89),
                    ...pt(0, 2.563, v),
                    sign * 0.921,
                    0.416,
                    a + (r * side > 0 ? 0 : PI),
                );
            }
        }

        if (
            !stair &&
            !(bolshevo && roof) &&
            (!station.island || width > 5.231) &&
            j % 5 === 3 &&
            !cityData.houseAt(at.x, at.z, 1.082)
        ) {
            for (const h of [0.533, 0.868, 1.049]) {
                strip(matte, 0x8c_5e_40, 1.373, h, 0.695, 2.311, 0.121, h < 0.6 ? 0.573 : 0.176);
            }

            for (const u of [0.52, 2.167]) {
                strip(metal, steel, u, 0.531, 0.719, 0.086, 1.11, 0.132);
            }
        }

        if (station.island && !bolshevo) {
            strip(matte, ice, 0, -0.131, depth - 0.069, span + 0.013, 0.329, 0.163);
            strip(matte, 0xf6_e6_ba, 0, 0.013, depth - 0.476, span + 0.012, 0.018, 0.137);
        }

        level();

        if (stair || rnd() > (city ? 0.667 : 0.374)) {
            continue;
        }

        for (let m = 0; m < 1 + 2 * rnd(); m++) {
            const point = section(d - 2.643 + 0.912 * m, -depth + 1.042 + 0.316 * rnd());
            const {x: innerX, z: innerZ, a: innerAngle} = point.at;
            const hall = cityData.houseAt(innerX, innerZ, 0.343);

            if (hall && hall.type !== 9) {
                continue;
            }

            w.outdoors.add('visitor', {
                x: innerX,
                z: innerZ,
                y: point.h,
                k: Math.floor(16_127 * rnd()),
                a: innerAngle - side * 1.234 + rnd() - 0.5,
            });
        }
    }

    return poster;
};

const spanOverRiver = builder => {
    const {box, rod, metal, matte, granite, ground, level} = builder;
    const deck = 14.382 - builder.y;

    for (const x of [-2.083, 2.083]) {
        box(metal, 0x6a_72_6e, x, deck - 0.655, 0, 0.485, 1.412, 59.15);

        for (let j = -14; j <= 14; j++) {
            box(metal, iron, x, deck + 0.48, j * 2.025, 0.086, 1.116, 0.104);
        }

        for (const k of [0.48, 1.04]) {
            box(metal, steel, x, deck + k, 0, 0.081, 0.087, 58.556);
        }

        for (let j = -7; j <= 7; j++) {
            box(metal, iron, x, deck - 0.655, j * 3.911, 0.603, 1.355, 0.126);
        }
    }

    for (const z of [-27.77, 27.77]) {
        const x = ground(0, z);
        box(granite, grey, 0, (deck + x) * 0.5 - 1.112, z, 5.216, deck - x + 1.073, 1.49);
        box(matte, grey, 0, deck - 1.153, z, 5.402, 0.672, 1.85);
    }

    for (let j = -6; j <= 6; j++) {
        const z = j * 4.29;
        box(metal, steel, 0, deck - 0.951, z, 4.279, 0.641, 0.317);
        level(286);

        for (const s of [-1, 1]) {
            rod(
                metal,
                iron,
                [-2 * s, deck - 0.684, z - 2.136],
                [2 * s, deck - 0.684, z + 2.136],
                0.108,
            );
        }

        level();
    }
};

const ticketHall = (builder, building) => {
    const {box, rod, panel, light, metal, lamp, glass, matte, letters, level} = builder;
    const podlipki = building.x < -2000;
    const theme = podlipki ? blue : 0x18_75_86;
    const band = podlipki ? grey : 0x61_b9_c9;
    const station = podlipki ? 'ПОДЛИПКИ-ДАЧНЫЕ' : 'БОЛШЕВО';
    const h = building.height;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, length, c, s) => {
        const a = Math.atan2(-s, -c);

        const at = (l, y, d) => [
            (x + u) * 0.5 - building.x - c * l + s * d,
            y,
            (z + v) * 0.5 - building.z - s * l - c * d,
        ];

        const strip = (m, col, l, y, d, b, stripHeight, w) =>
            box(m, col, ...at(l, y, d), b, stripHeight, w, a);

        let ground;

        if (podlipki && building.id === 26) {
            ground = 0.946;
        } else {
            ground =
                building.id === 118 ||
                building.id === 123 ||
                building.id === 124 ||
                building.id === 27
                    ? 1.287
                    : 0;
        }

        const platform =
            (building.id === 26 && c > 0) ||
            (building.id === 28 && c < 0) ||
            (building.id === 114 && c < 0);

        if (building.id === 28 && s > 0.95) {
            ground = 1.219;
        }

        const base = platform ? 1.251 : ground;

        if (platform && podlipki && building.id !== 27 && length > 16) {
            const [dx, , dz] = at(0, 0, 0.4),
                atDoor = builder.ground(dx, dz) + 1.285;

            builder.pose(...at(0, 0, 0), a, () =>
                buildPodlipkiTurnstileHall(builder, length, atDoor, h),
            );

            return;
        }

        const front = length > 8;
        strip(matte, ice, 0, h - 0.496, 0.063, length + 0.073, 1.173, 0.243);
        strip(metal, band, 0, h + 0.129, 0.107, length + 0.224, 0.128, 0.372);
        strip(matte, grey, 0, base + 0.279, 0.089, length + 0.128, 0.59, 0.19);

        if (!front) {
            return;
        }

        strip(matte, theme, 0, h - 0.721, 0.206, length - 0.132, 0.807, 0.168);
        strip(metal, ice, 0, h - 1.153, 0.402, length + 0.054, 0.116, 0.987);

        const count = Math.floor(length / 2.117),
            span = length / count;

        const windowHeight = h - 1.372 - base;

        for (let i = 0; i < count; i++) {
            const l = (i + 0.5 - 0.5 * count) * span;
            const door = Math.abs(l) < 2.978;
            const start = door ? 0.058 : 0.656;
            const y = base + (windowHeight + start) * 0.5;
            const k = windowHeight - start;

            if (k < 0.493) {
                continue;
            }

            strip(metal, iron, l, y, 0.128, span - 0.149, k + 0.078, 0.22);

            strip(
                glass,
                door ? 0x2a_45_54 : 0x33_44_50,
                l,
                y,
                0.206,
                span - 0.222,
                k - 0.055,
                0.081,
            );

            level(179);

            if (door) {
                strip(metal, grey, l, y, 0.253, 0.057, k, 0.057);
                strip(metal, grey, l, y - 0.231, 0.269, 0.392, 0.052, 0.086);
                strip(lamp, light(0xff_e6_c6, 0.071), l, h - 1.227, 0.624, 1.61, 0.043, 0.144);
            } else {
                for (let j = 0; j < 3; j++) {
                    const dx = l + (span * (j - 1)) / 3;

                    for (const d of [-1, 1]) {
                        rod(
                            metal,
                            grey,
                            at(dx - d * 0.256, y - 0.417 * k, 0.261),
                            at(dx + d * 0.256, y + 0.417 * k, 0.261),
                            0.029,
                        );
                    }
                }
            }

            level();
        }

        const label = station;
        const width = Math.min(length * 0.869, label.length * 0.412);
        panel(letters(label), light(chalk, 0.928), ...at(0, h - 0.729, 0.305), width, 0.569, a);

        if (length > 17) {
            for (const dir of [-1, 1]) {
                const innerX = dir * (length * 0.5 - 1.128);
                strip(matte, 0xe9_eb_ea, innerX, h - 0.724, 0.305, 1.451, 0.616, 0.059);

                panel(
                    letters(dir < 0 ? 'КАССЫ' : 'ВХОД'),
                    0x22_38_43,
                    ...at(innerX, h - 0.731, 0.34),
                    1.179,
                    0.313,
                    a,
                );
            }
        }
    });
};

export const buildKorolyovRailwayStations = (site, cityData) => {
    registerStationConcourses(site, cityData);
    registerChelyuskinskayaStation(site, cityData);
    registerCatenaryGantries(site, cityData);
    site(createSiteFrame(...tsvetaevoyRepairShopPosition), buildTsvetaevoyServiceCentre, 527, 35);
    const tower = cityData.architecture[5973];
    const office = cityData.architecture[5872];
    site(createSiteFrame(tower.x, tower.z, tower.a + PI), buildSputnikTower, 1084, 32);

    site(
        createSiteFrame(office.x, office.z, office.a),
        p => buildTsvetaevoyOffices(p, office),
        558,
        22,
    );

    for (const {0: id, 4: turn} of bolshevoEastBuildings) {
        const b = cityData.architecture[id];

        site(
            id === 5802
                ? createSiteFrame(...bolshevoWashBayPose)
                : createSiteFrame(b.x, b.z, b.a + turn),
            p => buildBolshevoEastOutbuildings(p, b),
            446,
            b.w * 0.75,
        );
    }

    const grill = cityData.architecture[5723];
    site(createSiteFrame(grill.x, grill.z, grill.a - PI), buildIsaevaShashlikKiosks, 417, 21);
    site(createSiteFrame(...isaevaSquarePose), buildIsaevaSquareShops, 554, 52);
    site(createSiteFrame(...isaevaPassagePose), buildIsaevaStationFair, 324, 26);
    site(createSiteFrame(...isaevaPassagePose), buildIsaevaShoppingPassage, 546, 119);
    site(createSiteFrame(-538, -1176), buildIsaevaStreetLights, 548, 109);
    site(createSiteFrame(...zodiacBuildingPose), buildZodiacCentre, 728, 34);
    site(createSiteFrame(-511, -1465), buildBolshevoMarketLights, 428, 131);

    for (const id of [5738, 5783]) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z), p => buildPodmoskovyeRetailComplex(p, b), 696, b.w * 0.542);
    }

    for (const id of [120, 5782, 5710]) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z), p => buildShkolnayaShops(p, b), 434, b.w * 0.512);
    }

    for (const id of [5766, 5767, 5776, 5777]) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z), p => buildBolshevoStationLane(p, b), 477, b.w * 0.511);
    }

    const market = cityData.architecture[5760];
    site(createSiteFrame(market.x, market.z), p => buildBolshevoFarmersMarket(p, market), 874, 57);
    const garage = cityData.architecture[5736];
    site(createSiteFrame(garage.x, garage.z), p => buildBolshevoMarketGarage(p, garage), 880, 53);
    site(cityData.podlipki, buildPodlipkiFootbridge, 984, 42);
    site(cityData.podlipki, buildParkingCanopy, 616, 243);

    for (const entrance of cityData.podlipkiStairs) {
        site(entrance.f, p => buildStationStairs(p, entrance), 422, 14);
    }

    site(cityData.podlipki, p => buildStationSeats(p, cityData.podlipkiSeats), 231, 102);
    site(createSiteFrame(...kanyonPosition), buildKanyonShoppingCentre, 745, 34);
    const annex = cityData.architecture[2610];
    site(createSiteFrame(annex.x, annex.z), p => buildFrameStudio(p, annex), 601, 22);
    registerFrameLane(site, createSiteFrame, cityData.podlipki);
    registerGrabinaBinYards(site, createSiteFrame, cityData.podlipki);
    registerStoreDelivery(site, createSiteFrame, cityData.podlipki);
    site(cityData.podlipki, buildGrabinaOverheadWire, 669, 381);

    for (const [id] of podlipkiArcadeBuildings) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z), p => buildPodlipkiShoppingArcade(p, b), 441, b.w * 0.577);
    }

    for (const id of grabinaStoreIds) {
        const b = cityData.architecture[id];
        site(createSiteFrame(b.x, b.z), p => buildGrabinaShop(p, b), 541, b.w * 0.64);
    }

    site(cityData.podlipki, buildPodlipkiVesta, 649, 124);
    site(cityData.podlipki, buildPodlipkiHotel, 649, 78);
    site(cityData.podlipki, buildPodlipkiStationSquare, 659, 103);
    site(cityData.podlipki, buildPodlipkiShopGallery, 711, 180);
    site(createSiteFrame(...podlipkiMarketPosition), buildPodlipkiStationMarket, 422, 24);
    site(cityData.bolshevoWalk.f, buildBolshevoFootbridge, 752, 61);
    site(createSiteFrame(...bolshevoWarehousePosition), buildBolshevoWarehouseSite, 532, 83);
    site(cityData.bolshevoWalk.f, buildBolshevoGoodsYard, 611, 176);
    const town = cityData.architecture[5751];
    site(createSiteFrame(town.x, town.z, town.a), buildNesterenko25, 549, 26);
    site(createSiteFrame(...bolshevoDairyPosition), buildBolshevoDairy, 526, 27);
    site(createSiteFrame(...bolshevoDairyPosition), buildBolshevoOrchardFencesAndMasts, 443, 274);
    site(createSiteFrame(...bolshevoMarketPosition), buildBolshevoConstructionMarket, 582, 95);
    const produce = cityData.architecture[5775];

    site(
        createSiteFrame(produce.x, produce.z, produce.a),
        p => buildBolshevoProduceMarket(p, produce),
        566,
        42,
    );

    const school = cityData.architecture[5715];
    site(createSiteFrame(school.x, school.z, school.a), buildChildhoodAcademy, 649, 77);
    const rooms = new Set(bolshevoHallBuildings.map(t => t[0]));

    for (const b of cityData.architecture) {
        if (rooms.has(b.id)) {
            site(
                createSiteFrame(b.x, b.z, b.a),
                p => buildBolshevoStationHall(p, b),
                541,
                b.w * 0.622,
            );
        } else if (b.type === 10) {
            site(createSiteFrame(b.x, b.z), p => ticketHall(p, b), 434);
        }
    }

    const {platforms, crossings} = cityData.trains;

    for (const id of [68, 98]) {
        const line = cityData.trains.lines[id];
        const bufferPosition = line.length - 0.132;
        const c = line.at(bufferPosition);
        site(createSiteFrame(c.x, c.z, c.a), buildRailBufferStop, 426, 4);
    }

    for (const station of platforms) {
        const p = station.offset(0);

        site(
            createSiteFrame(p.x, p.z, p.a - PI * 0.5),
            parts => trainsStopHere(parts, station),
            652,
        );
    }

    for (const gate of crossings) {
        for (const [i, p] of gate.ends.entries()) {
            site(
                createSiteFrame(p.x - 1.301 * p.s, p.z + 1.301 * p.c, p.a),
                parts => crossing(parts, gate, i),
                421,
            );
        }
    }

    for (const s of [-1, 1]) {
        const r = cityData.plan.roads[s > 0 ? 217 : 220];
        const q = r.at((s > 0 ? 143.85 : 562.27) - 9.8);
        site(createSiteFrame(q.x, q.z, q.a), parts => crossing(parts, false), 349);
    }

    site(leonidovkaFrame, buildLeonidovkaBridge, 843, 66);

    for (const walk of cityData.trains.walks) {
        site(
            walk.f,
            builder => {
                buildPedestrianDeck(builder, walk);
                buildRailGuards(builder, walk);
                return buildPedestrianSignals(builder, walk);
            },
            367,
            24,
        );
    }

    registerRailCrossingGatehouses(site, cityData);
    registerFryazinoFlyunder(site, cityData);
    site(createSiteFrame(-798.49, -4296, -0.381), spanOverRiver, 847);
};
