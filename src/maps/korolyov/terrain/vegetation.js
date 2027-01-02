import {fixture} from '../../../city/furniture/fixtures.js';
import {halfWidth, random, rect, clamp} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {prepareKorolyovDistricts} from '../districts/street-layout.js';
import {
    sergeyKorolyovMonumentFrame,
    nevskyChapelFrame,
    memorialPlazaFrame,
    npoItFrame,
    palaceMosaicFrame,
    kostinoWoodArchFrame,
    kostinoWaveGateFrame,
} from '../landmarks/site-frames.js';
import {plantGreenwayGroves, isGreenwayClearing} from '../parks/greenway/groves.js';
import {northernCanalBeds} from '../parks/greenway/north-channel.js';
import {getGreenwayRavineCoordinates} from '../parks/greenway/ravine-terrain.js';
import {isWakeParkClearing} from '../parks/klyazma/wake-park-plan.js';
import {isBolshevoMedian} from '../railway/bolshevo/viaduct-plan.js';
import {plantChelyuskinskayaWoods} from '../railway/chelyuskinskaya/woodland.js';
import {aqueductCrossingFrame, isInsideAqueductExcavation} from '../roads/aqueduct/detour-plan.js';
import {prepareNoiseBarriers, plantNorthernGroves} from '../roads/noise-barriers.js';
import {isTorfTurn} from '../roads/settlement-turns.js';
import {isSchoolPitch} from '../streets/komitetskaya/lyceum/playing-fields-plan.js';
import {shosseynayaGardens} from '../streets/shosseynaya/service-yard-plan.js';
import {gardenHouses} from '../streets/svobodnaya/gardens-plan.js';
import {hasGardenPlanting} from '../streets/svobodnaya/orchards.js';

import {
    forEachSurveySegment,
    getLandIndex as index,
    korolyovLandGrid,
    rasterizeLandPolygon,
} from './rasterization.js';
import {getWaterCoverage} from './water-mask.js';

const {west, north, step, columns, rows} = korolyovLandGrid;

// chamfer distance in units of half a map cell, saturated at 255
const distances = function* (field) {
    for (const d of [1, -1]) {
        const stride = d * columns;

        for (let j = 1; j < rows - 1; j++) {
            if (j % 128 === 0) {
                yield;
            }

            let k = d === 1 ? j * columns + 1 : (rows - j) * columns - 2;
            let last = field[k - d];

            for (let i = 1; i < columns - 1; i++, k += d) {
                const up = k - stride;
                const direct = Math.min(last, field[up]) + 2;
                const diagonal = Math.min(field[up - 1], field[up + 1]) + 3;
                last = Math.min(field[k], direct, diagonal);
                field[k] = last;
            }
        }
    }
};

const obstacles = function* (cityData) {
    const {corridors, land, registry, occupied, touchRoad, add} = cityData;
    let serial = 0;

    for (const [id, [kind, xy]] of corridors.entries()) {
        if (kind < 3 || kind > 5) {
            continue;
        }

        if (++serial % 62 === 0) {
            yield;
        }

        if (cityData.replacedFences.has(id)) {
            continue;
        }

        for (let k = 2; k < xy.length; k += 2) {
            // от служебных ворот на Дзержинского до двора за поликлиникой ограда идёт вдоль проездов
            if (id === 530 && k >= 4 && k <= 12) {
                continue;
            }

            // на стороне Строителей ворота разделяют двор подстанции, её гаражи и стоянку
            if (id === 530 && k >= 16 && k <= 24) {
                continue;
            }

            // от рынка до настила через фрязинскую ветку забор идёт вдоль проезда ТЦ «Болшево»
            if (id === 568 && k >= 10 && k <= 24) {
                continue;
            }

            if (id === 162 && (k === 80 || k === 82)) {
                continue;
            }

            if ((id === 466 && k === 2) || (id === 608 && k <= 14) || (id === 367 && k <= 4)) {
                continue;
            }

            // leave a grass verge beside the long enclosures on Kommunalnaya
            const insetFence = id === 372 || id === 384;

            const edge = i => {
                if (!insetFence || (i && (id === 372 ? i < 6 : i < 10))) {
                    return 0;
                }

                return id === 384 && i === 16 ? 4.513 : 1.636;
            };

            const fx = cityData.siding.s,
                fz = -cityData.siding.c;

            const x = xy[k - 2] * 0.1 + fx * edge(k - 2),
                z = xy[k - 1] * 0.1 + fz * edge(k - 2);

            const u = xy[k] * 0.1 + fx * edge(k),
                v = xy[k + 1] * 0.1 + fz * edge(k);

            const len = Math.hypot(u - x, v - z);

            if (len < 0.78) {
                continue;
            }

            // keep the apron in front of the underground parking accessible at the end of the lane
            const inset = id === 380 && k === 2 ? 3.018 : 0;
            const count = Math.ceil((len - inset) / 5.33);
            const a = Math.atan2(u - x, z - v);
            const l = (len - inset) / count;

            const church =
                (Math.abs(x - 748) < 64 && Math.abs(z + 568) < 66) ||
                (Math.abs(x + 278) < 56 && Math.abs(z + 2177) < 51);

            const field =
                (Math.abs(x + 2632) < 127 && Math.abs(z + 208) < 239) ||
                (Math.abs(x + 606) < 105 && Math.abs(z - 528) < 155) ||
                (Math.abs(x + 2083) < 87 && Math.abs(z + 2915) < 106);

            const heritage =
                (x + u) * 0.5 < -1330 && (x + u) * 0.5 > -1444 && z < -4932 && z > -5186;

            const park =
                (Math.abs(x + 3086) < 175 && Math.abs(z + 417) < 146) ||
                (Math.abs(x + 3155) < 202 && Math.abs(z + 455) < 175);

            const concreteBoundary = id === 355 && k === 10;

            let style;

            if (id === 653 && k === 2) {
                style = 7;
            } else if (id === 227 || concreteBoundary) {
                style = 2;
            } else if (id === 526) {
                style = 13;
            } else if (insetFence) {
                style = 13;
            } else if (id === 380) {
                style = 12;
            } else if (kind === 5) {
                style = 5;
            } else if (heritage) {
                style = 6;
            } else if (church || field || park) {
                style = 3;
            } else if (kind === 4) {
                style = 2;
            } else {
                style = serial % 4 === 0 ? 1 : 0;
            }

            for (let i = 0; i < count; i++) {
                const m = (inset + (i + 0.5) * l) / len;

                const cx = x + (u - x) * m,
                    cz = z + (v - z) * m;

                // the bridge carries its own guardrails above the path along the river
                if (id === 464 && cz > -4719.2 && cz < -4643.8) {
                    continue;
                }

                // площадь перед «Композитом» и поворот вдоль цеха
                if (id === 21 && ((k >= 22 && k <= 28) || (k === 30 && cx > -4474))) {
                    continue;
                }

                // у проходной на Пионерской, 4 к1 тротуар идёт вдоль самого фасада
                if (id === 163 && ((k === 20 && cx > -3824) || k === 22)) {
                    continue;
                }

                if (
                    (Math.abs(cx + 3063) < 9.39 && Math.abs(cz + 296) < 9.61) ||
                    (Math.abs(cx + 3041) < 5.56 && Math.abs(cz + 491.4) < 6.31)
                ) {
                    continue;
                }

                if (id === 162 && k === 74) {
                    const [obstaclesU] = cityData.energySquare.local(cx, cz);

                    if (obstaclesU > -125 && obstaclesU < -46.6) {
                        continue;
                    }
                }

                const plant =
                    id === 162
                        ? Math.hypot(cx - cityData.petrolGate.x, cz - cityData.petrolGate.z)
                        : Infinity;

                if (plant < 31.75 && cz < cityData.petrolGate.z + 15.687) {
                    continue;
                }

                const trial = rect(cx, cz, 0.428, l + 0.072, a);

                // adjacent panels share endpoints, leave gaps only where paths and drives cross
                if (
                    occupied(trial, 0.02, true) ||
                    touchRoad(trial) ||
                    cityData.foot(cx, cz, -0.09)
                ) {
                    continue;
                }

                const hoarding = id === 163 && cx > -3684.86 && cx < -3518.55 && cz < 35.28;
                const brickScreen = id === 218 && k >= 76 && k <= 78;
                const schoolyard = (id === 375 && cx < -1237.8) || id === 359;
                const sheet = schoolyard && cx > -1363.6 && cx < -1316;

                let h;

                if (schoolyard) {
                    h = sheet ? 1.875 : 1.817;
                } else if (brickScreen) {
                    h = 2.379;
                } else if (hoarding) {
                    h = 3.032;
                } else if (id === 526) {
                    h = 1.206;
                } else if (style === 13) {
                    h = 1.12;
                } else if (style === 5) {
                    h = 0.748;
                } else if (style === 2) {
                    h = 2.16;
                } else if (style === 6) {
                    h = 2.221;
                } else {
                    h = style === 3 ? 1.942 : 1.75;
                }

                const b = rect(cx, cz, 0.148, l, a);
                b.fence = true;
                add(b, h, style === 2 && !schoolyard ? 'wall' : 'rail');
                const y = land(cx, cz);

                const pitch = Math.atan(
                    (land(cx + b.s * l * 0.5, cz - b.c * l * 0.5) -
                        land(cx - b.s * l * 0.5, cz + b.c * l * 0.5)) /
                        l,
                );

                if (style === 5) {
                    registry.add('barrier', {
                        x: cx,
                        z: cz,
                        a,
                        y,
                        pitch,
                        len: l,
                        c: b.c,
                        s: b.s,
                        side: 1,
                    });
                } else {
                    const getTint = () => {
                        // blue panels flank the entrance to the station on Grabina
                        if (id === 272 || id === 273) {
                            return 0x19_48_9e;
                        }

                        if (style === 7) {
                            return 1;
                        }

                        if (concreteBoundary) {
                            return 0xc2_bd_b6;
                        }

                        if (schoolyard) {
                            return sheet ? 0x2d_68_3a : 0x32_60_52;
                        }

                        if (plant < 56.6) {
                            return 0x2d_4f_92;
                        }

                        if (id === 526) {
                            return 0x35_6c_b3;
                        }

                        if (style === 12) {
                            return 0x6c_97_91;
                        }

                        return style === 13 ? 0x27_48_76 : undefined;
                    };

                    let selectedStyle;

                    if (schoolyard) {
                        selectedStyle = sheet ? 17 : 12;
                    } else if (brickScreen) {
                        selectedStyle = 16;
                    } else {
                        selectedStyle = hoarding ? 14 : style;
                    }

                    registry.add('fence', {
                        x: cx,
                        z: cz,
                        l,
                        h,
                        a,
                        y,
                        pitch,
                        style: selectedStyle,
                        tint: getTint(),
                    });
                }
            }
        }
    }
};

const allowed = road =>
    road.rank < 3 && !road.bridge && !road.link && !road.turnback && !road.slopes;

const customGardenIds = new Set([
    2413, 3295, 4903, 4905, 4906, 5139, 5719, 5720, 5728, 5734, 5848, 5849, 5850, 5851, 5852, 5853,
    5854, 5855, 5856, 5861, 5863, 5901, 5904, 5905, 5906, 5909, 5910, 5942, 5943, 5945, 5946, 5948,
    5950, 6253, 6260, 6267, 6308, 6341, 6355, 6356, 6357, 9653, 9657, 15_097, 15_187, 15_201,
    15_202, 15_203, 15_204, 15_205, 15_206,
]);

const hasCustomGarden = (cityData, id) =>
    cityData.chaikaHomes.has(id) ||
    cityData.poetsHouses.has(id) ||
    gardenHouses.has(id) ||
    shosseynayaGardens.has(id) ||
    customGardenIds.has(id);

// street-facing gardens only, leaving a driveway and the full width of every mapped path
const frontGardens = function* (cityData) {
    const {plan, land, at, occupied, touchRoad, add, registry, foot, houseAt} = cityData;

    const standard = rect(0, 0, 1, 1);

    for (const b of cityData.architecture) {
        if (b.id % 438 === 0) {
            yield;
        }

        if (
            b.type !== 2 ||
            b.platform ||
            b.plot < 48 ||
            b.w > 29 ||
            b.open ||
            b.seed < 0.066 ||
            hasCustomGarden(cityData, b.id)
        ) {
            continue;
        }

        const front = plan.near(b.x, b.z, allowed);

        if (!front || front.dist > 38 || Math.abs(front.r) < front.dist * 0.856) {
            continue;
        }

        const {road, d, s, c, a} = front;
        const side = front.r < 0 ? -1 : 1;
        const inset = (road.gardenHalf ?? road.half + road.walk) + 1.182 + 0.956 * b.seed;
        const span = clamp(halfWidth(b, s, -c) + 3.19, 6, 12.11);
        const gap = Math.abs(front.r) - inset - halfWidth(b, c, s);

        if (gap < 1.53 || d < 5 || road.length - d < 5) {
            continue;
        }

        if (
            road.crosses.some(
                e => Math.abs(e.d - d) < span * 0.66 + e.node.max && e.node.edges.length > 2,
            )
        ) {
            continue;
        }

        const middle = road.at(d, side * inset);
        const timber = Boolean(b.flags & 8);
        const hedge = b.seed > 0.818;
        let style;

        if (hedge) {
            style = 4;
        } else {
            style = timber ? 7 : 8;
        }

        let h;

        if (hedge) {
            h = 1.046 + 0.327 * Math.cos(b.id * 7);
        } else {
            h = timber ? 1.13 + 0.106 * b.seed : 1.687 + 0.334 * b.seed;
        }

        const tint = b.id % 13;
        const reverse = tint % 2 === 0 ? 1 : -1;

        const section = (from, to) => {
            if (Math.abs(to - from) < 1.821) {
                return false;
            }

            const k = (to + from) * 0.5;
            const x = middle.x + s * k;
            const z = middle.z - c * k;
            const l = Math.abs(to - from);
            const trial = rect(x, z, hedge ? 1.04 : 0.576, l + 0.25, a);

            if (occupied(trial, 0.068) || touchRoad(trial)) {
                return false;
            }

            for (let j = 0; j <= Math.ceil(l / 2); j++) {
                const sectionDepth = l * (j / Math.ceil(l / 2) - 0.5);

                const u = x + sectionDepth * s,
                    v = z - sectionDepth * c;

                const kind = at(u, v);

                if (
                    foot(u, v, 0.648) ||
                    houseAt(u, v, 0.73) ||
                    kind === 6 ||
                    kind === 0 ||
                    kind === 17 ||
                    kind === 8 ||
                    kind === 9
                ) {
                    return false;
                }
            }

            const line = rect(x, z, hedge ? 0.619 : 0.172, l, a);
            line.fence = true;
            add(line, h, hedge ? 'wood' : 'rail');

            const pitch = Math.atan(
                (land(x + s * l * 0.5, z - c * l * 0.5) - land(x - s * l * 0.5, z + c * l * 0.5)) /
                    l,
            );

            return registry.add('fence', {x, z, l, h, a, y: land(x, z), pitch, style, tint, side});
        };

        const frontWall = section(-span * reverse, (span * 0.35 - 1.752) * reverse);
        const short = section((span * 0.35 + 2.644) * reverse, span * reverse);
        const head = frontWall || short;

        if (!head) {
            continue;
        }

        head.number = b.number;
        head.gate = frontWall ? reverse : -reverse;
        head.door = true;

        if (b.number && b.street && gap > 3.78) {
            // a birch and an apple tree just behind the side posts, clear of the driveway
            for (const wing of [-1, 1]) {
                if ((wing === reverse && !short) || (wing !== reverse && !frontWall)) {
                    continue;
                }

                const reach = 2.374 + 0.926 * b.seed;
                const v = wing * (span - 1.446);

                const x = middle.x + s * v + side * c * reach,
                    z = middle.z - c * v + side * s * reach;

                if (
                    foot(x, z, 1.121) ||
                    houseAt(x, z, 1.947) ||
                    cityData.courtSurface(x, z, 0.512)
                ) {
                    continue;
                }

                const k = at(x, z);

                if (k !== 12 && k !== 14 && k !== 255) {
                    continue;
                }

                const birch = wing !== reverse;

                cityData.linedTrees.push([
                    x,
                    z,
                    birch ? 10.376 + 4.33 * b.seed : 6.913 + 2.982 * b.seed,
                    birch ? 2 : 0,
                ]);
            }
        }

        if (gap < 2.78) {
            continue;
        }

        // lilac and flower beds behind the garden wall
        const count = Math.floor(head.l / 1.683);

        for (let i = 0; i < count; i++) {
            const n = (i + 0.5 - count * 0.5) * 1.683;

            const x = head.x + side * 1.433 * c + s * n,
                z = head.z + side * 1.433 * s - c * n;

            standard.x = x;
            standard.z = z;

            if (occupied(standard, 0.39) || foot(x, z, 0.49)) {
                continue;
            }

            const plant = (i + tint) % 3;

            registry.add('bed', {
                x,
                z,
                y: land(x, z) - 0.103,
                h: plant === 1 ? 0.851 : 1.231 + 0.491 * Math.cos(i),
                k: plant,
                a: a + 1.576,
            });
        }
    }
};

// small groves at the corners of private lots keep the street and vehicle entrances clear
const orchards = function* (cityData, tree) {
    const {architecture, at, houseAt, foot, street, land, registry} = cityData;

    const gardenRoad = (x, z, margin) => {
        if (street(x, z, margin)) {
            return true;
        }

        // в узких переулках оставляем свободной полосу между асфальтом и садом
        const edge = cityData.plan.near(x, z, road => Boolean(road.gardenHalf));
        return edge && edge.dist < edge.road.gardenHalf + margin;
    };

    // после участков с ручными посадками продолжаем прежнюю последовательность соседних садов
    const gardenSeeds = new Map([
        // Грабина, 8А
        [2561, 3_301_559_787],
        // за двухэтажной пристройкой на Малой Комитетской, 17
        [3286, 2_634_468_738],
        // Малая Комитетская, 11
        [3287, 2_023_398_926],
        // после мансарды дома 15 на Школьной
        [5721, 1_948_219_546],
        // после кирпичной пристройки у дома 14 по Школьной
        [5731, 1_898_065_772],
        // 1-й Гражданский переулок, 13 и 7
        [5819, 4_246_436_631],
        // 1-й Гражданский переулок, 9 и 5
        [5826, 1_660_746_615],
        // участки у пересечения со Школьным переулком
        [5832, 626_834_952],
        [5837, 3_070_471_255],
        // сады за высоким забором у Гражданской
        [5857, 3_201_016_024],
        // Железнодорожная, 7/14 и 8/15
        [5864, 3_752_980_458],
        // участок с кирпичными столбами у дома 8 на Школьной
        [5902, 2_623_679_997],
        // от Школьной, 5/2 до дома 9, затем участки 7 и 3 на Школьном
        [5907, 826_835_382],
        // за смежной оградой дома 22/11
        [5908, 2_089_785_665],
        [5911, 3_480_639_355],
        // 1-й Гражданский переулок, 8 и 6
        [5914, 2_694_823_386],
        // Школьный переулок, 5
        [5919, 3_216_605_696],
        // 1-й Гражданский переулок, 8А и 10
        [5927, 1_146_522_218],
        // 1-й Гражданский переулок, 12
        [5960, 2_916_817_628],
        // от 2-го Гражданского переулка до дома 4А на Школьной
        [5949, 3_100_427_122],
        // бывшая постройка у ворот рынка
        [5967, 881_138_891],
        // после дома 15Б с террасой
        [6255, 3_124_796_867],
        // за дальним домом на Гражданской, 27А
        [6262, 1_778_801_002],
        // после сруба на Школьной, 20
        [6309, 811_267_390],
        [6310, 3_638_915_702],
        // за двором с двойным гаражом и домом 16 на Школьной
        [6361, 1_037_813_990],
    ]);

    let rng = random(803_902);
    const shrubs = rect(0, 0, 0.78, 0.78);

    for (const b of architecture) {
        if (b.id % 438 === 0) {
            yield;
        }

        if (gardenSeeds.has(b.id)) {
            rng = random(gardenSeeds.get(b.id));
        }

        if (
            b.type !== 2 ||
            // the garden behind the workshop at Bolshevskoe 29 shares its street number
            (!b.number && b.id !== 2339) ||
            !b.street ||
            b.open ||
            b.plot < 39 ||
            b.w > 26.7 ||
            (b.flags & 8 && b.seed < 0.27)
        ) {
            continue;
        }

        if (hasCustomGarden(cityData, b.id)) {
            continue;
        }

        const garden = at(b.x, b.z);

        if (garden !== 12 && garden !== 14 && garden !== 255) {
            continue;
        }

        let count = b.seed < 0.32 ? 2 : 3;
        const sign = rng() < 0.5 ? 1 : -1;

        for (let i = 0; i < 6 && count; i++) {
            const side = i % 2 ? 1 : -1;
            const x0 = side * (b.w * 0.5 + 2.01 + rng() * 3.991);

            let direction;

            if (i < 2) {
                direction = sign;
            } else {
                direction = i < 4 ? -sign : 0;
            }

            const z0 = direction * (b.l * 0.5 + 1.329) + (rng() - 0.5) * 5.763;

            const x = b.x + x0 * b.c - z0 * b.s,
                z = b.z + x0 * b.s + z0 * b.c;

            const k = at(x, z);

            if (
                (k !== 12 && k !== 14 && k !== 255) ||
                houseAt(x, z, 2.053) ||
                gardenRoad(x, z, 1.53) ||
                foot(x, z, 0.921)
            ) {
                continue;
            }

            const fruit = rng() < 0.538,
                h = fruit ? 4.754 + 2.574 * rng() : 8.317 + 5.539 * rng();

            let currentTreeType;

            if (fruit) {
                currentTreeType = rng() < 0.637 ? 0 : 3;
            } else {
                currentTreeType = rng() < 0.267 ? 1 : 2;
            }

            const t = tree(x, z, h, currentTreeType);

            if (!t) {
                continue;
            }

            count--;

            if (!fruit) {
                t.trim = 0.798 + 0.192 * rng();
            }

            for (let j = 0; j < 2; j++) {
                const d = (j ? 2.54 : -1.945) * sign;

                const u = x - b.s * d,
                    v = z + b.c * d;

                if (
                    foot(u, v, 0.73) ||
                    gardenRoad(u, v, 1.24) ||
                    houseAt(u, v, 1.1) ||
                    cityData.courtSurface(u, v, 0.37)
                ) {
                    continue;
                }

                shrubs.x = u;
                shrubs.z = v;

                if (cityData.occupied(shrubs, 0.26)) {
                    continue;
                }

                registry.add('bed', {
                    x: u,
                    z: v,
                    y: land(u, v) - 0.072,
                    h: 1.174 + 0.945 * rng(),
                    k: rng() < 0.208 ? 1 : 2,
                    a: b.a + rng(),
                });
            }
        }
    }
};

const offMap = (x, z) => x < west + 138 || x > 5000 || z < north + 79 || z > 5510;

const getBankTreeType = i => {
    if (i % 5 === 1) {
        return 6;
    }

    if (i % 6 === 2) {
        return 2;
    }

    if (i % 7 === 5) {
        return 4;
    }

    return i % 3 === 0 ? 0 : 3;
};

const getWetlandTreeType = (tall, wet) => {
    if (tall) {
        return 7;
    }

    return wet() < 0.46 ? 3 : 2;
};

// wooded banks below the forest tracks and the dacha lanes continue beyond the driving map
const plantPondWoods = (cityData, tree) => {
    const rnd = random(32_818);
    const {at, houseAt, street, foot} = cityData;

    for (const [cx, cz, rx, rz, spacing] of [
        [2911, 1399, 171, 182, 5.38],
        [2426, 2116, 151, 154, 5.78],
        [2243, 2381, 192, 189, 6.161],
        [2508, 1892, 199, 235, 6.217],
        [1894, 1083, 138, 178, 5.317],
        [-3180, 1203, 189, 146, 5.773],
        [-1054, 1788, 124, 141, 5.84],
        [3138, 184, 121, 94, 5.183],
        [4178, 43, 157, 127, 7.68],
        [137, -4424, 152, 91, 5.367],
        [-2800, -2972, 139, 112, 5.873],
        [-2716, -2093, 61, 64, 5.534],
        [1448, 703, 108, 49, 6.183],
        [1657, -354, 72, 78, 5.69],
        [668, 1002, 51, 53, 5.12],
        [1436, -4595, 241, 192, 6.26],
        [-1935, 3641, 268, 152, 5.374],
        [-1776, 3554, 239, 134, 5.811],
        [-2013, 3790, 131, 197, 5.613],
        [-1813, 3925, 191, 39, 5.413],
        [-1536, 3928, 193, 81, 5.615],
    ]) {
        for (let i = -rx; i < rx; i += spacing) {
            for (let j = -rz; j < rz; j += spacing) {
                if ((i / rx) ** 2 + (j / rz) ** 2 > 0.634 + rnd() * 0.497) {
                    continue;
                }

                const x = cx + i + (rnd() - 0.5) * spacing;
                const z = cz + j + (rnd() - 0.5) * spacing;

                // leave the long strip of grass between the forest track and the north shore open
                if (
                    z > 3480 &&
                    z < 3850 &&
                    x > -1908 &&
                    x < -1628 &&
                    z > 3747.2 - 0.617 * (x + 1868)
                ) {
                    continue;
                }

                const kind = at(x, z);

                if (!kind || (kind > 4 && kind !== 255 && kind !== 12 && kind !== 14)) {
                    continue;
                }

                if (street(x, z, 2.411) || foot(x, z, 1.141) || houseAt(x, z, 2.125)) {
                    continue;
                }

                const high = kind === 1 || kind === 2;
                const h = high ? 12.385 + rnd() * 8.633 : 6.113 + 9.711 * rnd();
                tree(x, z, h, getWetlandTreeType(high, rnd));
            }
        }
    }
};

const getAvenueTreeType = i => {
    if (i % 4 === 0) {
        return 6;
    }

    return i % 3 === 0 ? 2 : 0;
};

const getOuterRowTreeType = i => {
    if (i % 3 === 0) {
        return 3;
    }

    return i % 4 === 1 ? 6 : 0;
};

const getGroveTreeType = i => {
    if (i % 7 === 1) {
        return 4;
    }

    if (i % 3 === 0) {
        return 2;
    }

    return i % 3 === 1 ? 0 : 3;
};

const getEdgeTreeType = edge => {
    if (edge() > 0.473) {
        return 1;
    }

    return edge() > 0.37 ? 0 : 2;
};

// seed the citywide scattering pass from the original land parcels so local changes
// to the waterline and garage paving do not move the trees in other districts
const getPlantingCover = ({volnaParcel, plantingCover}) => {
    const cover = new Map(plantingCover);

    const plot = (outline, kind) =>
        rasterizeLandPolygon(outline, null, (start, end) => {
            for (let i = start; i < end; i++) {
                cover.set(i, kind);
            }
        });

    plot(volnaParcel, 11);

    for (const bed of northernCanalBeds) {
        plot(bed, 255);
    }

    return cover;
};

const nature = function* (cityData) {
    const {plan, land, at, occupied, field, registry, add, street, foot, corridors} = cityData;

    const rnd = random(15_437),
        trees = [];

    yield* prepareNoiseBarriers(cityData);
    yield* obstacles(cityData);
    yield* frontGardens(cityData);
    const water = new Uint8Array(field.length);

    for (let i = 0; i < water.length; i++) {
        water[i] = field[i] ? 255 : 0;
    }

    yield* distances(water);
    const arterial = new Uint8Array(field.length).fill(255);

    for (const r of plan.roads) {
        for (const p of r.rows) {
            arterial[index(p.x, p.z)] = 0;
        }
    }

    yield* distances(arterial);
    const tones = [0xd4_df_ce, 0xd7_dc_b8, 0xc0_d2_b2, 0xec_f5_e1, 0xc9_d1_c5, 0xdc_e9_c7];

    // keep sightlines open along entrances, garden paths and the water's edge
    const clearings = [
        [-2678, -1491, -2631, -1394],
        [-4646, -1689, -4629, -1657],
        [-4644, -1589, -4616, -1553],
        [2903.5, 2213, 2917.1, 2225.75],
        [1904.3, 2305.9, 1910.3, 2313.3],
        [-2082, -751, -2054, -711],
        [-3223, -623, -3208, -569],
        [-2114, -2654, -2084, -2591],
        [-1472, -2431, -1428, -2401],
        [-3099, -400, -3082, -286],
        [1425, 655, 1454, 697],
        [-2686, -330, -2648, -303],
        [681, -585, 738, -563],
        [53, -241, 86, -189],
        [1542, -1207, 1559, -1181],
        [-2989, -1915, -2939, -1906],
        [-3076, -337, -3052, -283],
        [-3073, -361, -3042, -328],
        [-3062, -390, -3049, -354],
        [-2441, 20, -2433, 26],
        [-2426, 40, -2401, 49],
        [-835, -223, -813, -181],
        [-839, -1, -828, 46],
        [-706, -4, -666, 47],
        [-3049, -537, -3034, -475],
        [-1378, -5052, -1332, -4997],
        [-126, 1216, -91, 1258],
        [-198, -2258, -145, -2220],
    ];

    const trunk = rect(0, 0, 0.74, 0.74);

    const deckClear = (x, z, reach) => {
        for (const bridge of cityData.footbridges.values()) {
            if (!bridge) {
                continue;
            }

            const {f, width, length} = bridge;

            const dx = x - f.x,
                dz = z - f.z;

            if (
                Math.abs(dx * f.c + dz * f.s) < width * 0.5 + reach &&
                Math.abs(dz * f.c - dx * f.s) < length * 0.5 + reach
            ) {
                return false;
            }
        }

        return true;
    };

    const tree = (x, z, h, initialType, avenue = false, planted = false, washed = false) => {
        let type = initialType;

        if (water[index(x, z)] <= 3 && getWaterCoverage(cityData, x, z) > 0.437) {
            return;
        }

        if (x > 1829 && x < 1973 && z > -2445 && z < -2301) {
            const u = 0.94515 * (x - 1860.6) + 0.32664 * (z + 2448);
            const v = 0.94515 * (z + 2448) - 0.32664 * (x - 1860.6);

            if (u > 5 && u < 121 && v > Math.max(12, 0.384 * u + 0.3) && v < 102) {
                return;
            }
        }

        if (
            x > 307 &&
            x < 370 &&
            z > -3828 &&
            z < -3747 &&
            ((x - 329.494) ** 2 + (z + 3766.161) ** 2 < (x > 329 ? 14.79 : 4.778) ** 2 ||
                (x - 354.314) ** 2 + (z + 3813.81) ** 2 < 5.193 ** 2)
        ) {
            return;
        }

        if (!planted && x > 249 && x < 264 && z > -3849 && z < -3824) {
            return;
        }

        if (
            isWakeParkClearing(x, z) ||
            isBolshevoMedian(x, z) ||
            isGreenwayClearing(x, z) ||
            isSchoolPitch(x, z)
        ) {
            return;
        }

        if (
            !planted &&
            ((x > -239 && x < -133 && z > -3618 && z < -3501) ||
                (x > -134 && x < 95 && z > -3739 && z < -3611))
        ) {
            return;
        }

        if (
            !planted &&
            x > 198 &&
            x < 270 &&
            z > -3832 &&
            z < -3730 &&
            ((x < 230 && z < -3783) || (x > 245 && z > -3760))
        ) {
            return;
        }

        // classrooms, gates and the sports grounds on Legostaeva have their own planting
        if (
            !planted &&
            x > -268 &&
            x < -119 &&
            z > 904 &&
            z < 1218 &&
            ((z < 1010 && x > -218) || (z > 1010 && x > -227 - Math.max(0, z - 1091) * 0.39))
        ) {
            return;
        }

        // the steps leading up the railway bank are visible from Chkalovskaya
        if (x > 1694 && x < 1708 && z > -1254 && z < -1242) {
            return;
        }

        if (x > -679 && x < -471 && z > -1753 && z < -1169) {
            const deck = plan.near(x, z, t => Boolean(t.bolshevo));

            if (deck && deck.dist < deck.road.half + Math.min(6.6, 2.331 + h * 0.222)) {
                return;
            }
        }

        if (!avenue && !planted && Math.abs(x + 957.702) < 4.782 && z > 193 && z < 244) {
            return;
        }

        if (!avenue && x > -1982 && x < -1868 && z > -3051 && z < -2917) {
            const [u, v] = cityData.cadetsPond[0].f.local(x, z);

            if (u > -2 && u < 127 && v > -10.184 && v < 1.971) {
                return;
            }
        }

        // chapel forecourt, parking and the view across the water
        if (!avenue && !planted) {
            if (
                x > -953 &&
                x < -838 &&
                z > 65 &&
                z < 184 &&
                ((z < 122 && x < -876) ||
                    (z > 119 && x < -879) ||
                    (x > -872 && x < -849 && z > 98 && z < 116))
            ) {
                return;
            }

            if (
                x > -937 &&
                x < -749 &&
                z > 168 &&
                z < 319 &&
                (x > -871 || (z < 252 && x < -919) || z > 279)
            ) {
                return;
            }
        }

        // в Костино между яблонями оставляем просветы, убираем самосев с поляны и перед арками
        if (!avenue && !planted && x > -925 && x < -661 && z > -220 && z < 40) {
            const u = x + 800,
                v = z + 100;

            if (u > -113 && u < 79 && v > 32 && v < 131 && v > -1.44 * u - 15) {
                return;
            }

            if (
                (u > 57 && u < 121 && v > 32 && v < 102) ||
                (u > 89 && v > -66 && v < 21) ||
                (u > -20 && u < 15 && v < -16 && v > -60)
            ) {
                return;
            }

            if (u > -46 && u < -5 && v < -53 && v > -116 && Math.abs(u - 0.301 * v - 5.701) < 9.1) {
                return;
            }

            if (type === 4) {
                type = 6;
            }
        }

        if (!planted && x > -3954 && x < -3738 && z > -710 && z < -594) {
            const [u, v] = cityData.energySquare.local(x, z);

            if (u > -21.31 && u < 44.51 && v < 9 && v > -195.263) {
                return;
            }

            if (u < -27.37 && u > -36 && v > -126.646 && v < -103.143) {
                return;
            }
        }

        // preserve views under the high pine crowns and keep the open lawns between play areas
        if (!avenue && x > -1343 && x < -1092 && z > -2122 && z < -1742) {
            if (z < -2081 || (x > -1247 && x < -1136 && z > -1998 && z < -1827)) {
                return;
            }

            if (type === 1) {
                type = 5;
            }
        }

        if (
            cityData.chaikaClearing(x, z, planted) ||
            cityData.poetsClearing(x, z, planted) ||
            cityData.tenistyClearing(x, z) ||
            isInsideAqueductExcavation(x, z) ||
            isTorfTurn(x, z) ||
            cityData.onParkingPad(x, z) ||
            (x + 1813.51) ** 2 + (z - 3777.92) ** 2 < 3.41 ** 2 ||
            (!planted &&
                ((x + 1465.06) ** 2 + (z + 2526.14) ** 2 < 2.71 ** 2 ||
                    (x + 1478.23) ** 2 + (z + 2335.69) ** 2 < 3.141 ** 2)) ||
            (!planted && cityData.courtSurface(x, z, 0.277))
        ) {
            return;
        }

        if (Math.abs(x + 2188) < 21 && Math.abs(z + 715) < 22) {
            const [u, v] = aqueductCrossingFrame.local(x, z);

            if (u > 33 && u < 69.7 && v > -7.1 && v < 9.09) {
                return;
            }
        }

        if (
            (x + 4830) ** 2 + (z + 56) ** 2 < 19 ** 2 ||
            (!planted && (x + 3217) ** 2 + (z + 569) ** 2 < 14.25 ** 2)
        ) {
            return;
        }

        if (
            (x + 3438) ** 2 + (z + 13) ** 2 < 14.3 ** 2 ||
            (!planted && (cityData.victory.lawn(x, z) || cityData.vladimir.lawn(x, z)))
        ) {
            return;
        }

        if (!planted && x > -2534 && x < -2520 && z > 182 && z < 281) {
            return;
        }

        if (!planted && Math.abs(x + 2109) < 71 && Math.abs(z + 728) < 34) {
            const cross =
                (x - sergeyKorolyovMonumentFrame.x) * sergeyKorolyovMonumentFrame.c +
                (z - sergeyKorolyovMonumentFrame.z) * sergeyKorolyovMonumentFrame.s;

            const depth =
                (z - sergeyKorolyovMonumentFrame.z) * sergeyKorolyovMonumentFrame.c -
                (x - sergeyKorolyovMonumentFrame.x) * sergeyKorolyovMonumentFrame.s;

            if (depth < 56.8 && depth > -25.5 && Math.abs(cross + 0.48) < 10.7) {
                return;
            }

            if (depth > 60.3 && depth < 103.6 && Math.abs(cross - 2) < 8.6) {
                return;
            }
        }

        if (!avenue && hasGardenPlanting(x, z)) {
            return;
        }

        if (
            (!avenue && x > -845 && x < -714 && z > 95 && z < 191) ||
            (Math.abs(x + 324) < 4.621 && z > -1384 && z < -1290)
        ) {
            return;
        }

        if (
            (Math.abs(x + 2089) < 16 && Math.abs(z + 2641) < 21) ||
            (Math.abs(x + 719) < 21 && Math.abs(z + 135) < 16)
        ) {
            return;
        }

        if (!avenue) {
            for (const b of clearings) {
                if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) {
                    return;
                }
            }
        }

        const patch = at(x, z);

        if (patch === 8 || patch === 16 || patch === 9) {
            return;
        }

        for (const f of cityData.sports.stadiums) {
            const dx = x - f.x,
                dz = z - f.z;

            if (Math.abs(dx) > 73 || Math.abs(dz) > 102) {
                continue;
            }

            const u = Math.abs(dx * f.c + dz * f.s),
                v = dz * f.c - dx * f.s;

            if ((u < 79 && Math.abs(v) < 46) || (u < 56 && Math.abs(v - f.stand * f.side) < 12)) {
                return;
            }
        }

        const pyramid = type === 10;

        if (pyramid) {
            type = 7;
        }

        let reach;

        if (type === 8) {
            reach = h * 0.705;
        } else {
            reach = type === 9 ? h * 0.439 : 0.83;
        }

        if (
            street(x, z, reach) ||
            foot(x, z, type === 8 ? reach * 0.664 : 0.59) ||
            cityData.trains.railAt(x, z, 5.723)
        ) {
            return;
        }

        if (type > 7 && !deckClear(x, z, reach)) {
            return;
        }

        trunk.x = x;
        trunk.z = z;

        if (occupied(trunk, 1.1)) {
            return;
        }

        if (x < -1820 && z < -1190) {
            const spread = h * (type === 1 || type === 4 || type === 5 ? 0.195 : 0.375);

            for (const q of cityData.solids.at(x, z)) {
                if (q.soundScreen === null || q.soundScreen === undefined) {
                    continue;
                }

                const dx = x - q.x,
                    dz = z - q.z;

                if (
                    Math.abs(dx * q.c + dz * q.s) < spread &&
                    Math.abs(dz * q.c - dx * q.s) < spread + q.l * 0.5
                ) {
                    return;
                }
            }

            if (x > -3528 && x < -3516 && z > -1857 && z < -1848) {
                return;
            }

            if (x > -3441 && x < -3378 && z > -1897 && z < -1883) {
                return;
            }

            if (x > -3300 && x < -3277 && z > -1909 && z < -1881) {
                return;
            }

            if (x > -3254 && x < -3226 && z > -1906 && z < -1890) {
                return;
            }
        }

        const radius = clamp(h * 0.023, 0.188, 0.522);

        if (type > 7) {
            type--;
        } else if (type === 7) {
            type = 1;
        } else if (type === 1) {
            type = Math.sin(x * 0.15 + z * 0.124) > 0.223 ? 5 : 4;
        } else if (type === 2 && Math.cos(x * 0.102 + z * 0.174) > 0.34) {
            type = 6;
        }

        const cut = cityData.valley.depth(x, z);

        if (cut > 0.67) {
            const [, d] = getGreenwayRavineCoordinates(x, z);

            if (d > -700 && d < 868) {
                return;
            }
        }

        const b = {
            x,
            z,
            h,
            type,
            pyramid,
            washed,
            y: land(x, z) - cut,
            tint: tones[Math.abs(Math.round(x * 13 + z * 271)) % tones.length],
        };

        if (planted && type === 5 && cityData.vladimir.lawn(x, z)) {
            b.trim = 0.592 + 0.093 * Math.sin(z * 12.761);
        }

        const stem = add(rect(x, z, radius, radius), h, 'wood');

        if (cut) {
            stem.layer = -cut;
        }

        if (h < 8) {
            b.body = fixture(stem, 'sapling', b.y);
        }

        registry.add('trees', b);
        trees.push(b);
        return b;
    };

    // a pair of tall spruces occupies the narrow garden directly behind the casting
    for (const [u, v, h, k] of [
        [1.688, -11.835, 10.914, 4],
        [0.918, -20.218, 10.273, 4],
        [-3.014, -20.183, 8.773, 4],
        [-2.331, -28.664, 14.319, 7],
        [3.52, -24.735, 8.14, 4],
    ]) {
        tree(...sergeyKorolyovMonumentFrame.at(u, v), h, k, true, true);
    }

    plantNorthernGroves(tree);

    for (const [x, z, h, k, grate, washed, bare] of cityData.linedTrees) {
        const plant = tree(x, z, h, k, true, grate, washed);

        if (plant && bare) {
            plant.hasBareGround = true;
        }
    }

    for (const road of plan.roads) {
        if (road.id % 32 === 0) {
            yield;
        }

        if (
            road.rank < 1 ||
            road.bridge ||
            road.rim ||
            road.link ||
            road.length < 25 ||
            road.slopes
        ) {
            continue;
        }

        const natureStep = road.rank === 1 ? 16.63 : 12.48;
        const junctions = road.vergeJunctions ?? road.crosses;

        const end = road.vergeEnd ?? road.length;

        for (let d = (road.vergeStart ?? 0) + 5 + rnd() * 3; d < end - 3; d += natureStep) {
            if (junctions.some(e => Math.abs(e.d - d) < e.node.max + 4.31)) {
                continue;
            }

            for (const side of [-1, 1]) {
                if (rnd() < 0.281) {
                    continue;
                }

                const p = (road.vergeAt ?? road.at)(
                    d,
                    ((road.gardenHalf ?? (road.vergeHalf ?? road.half) + road.walk) +
                        1.34 +
                        0.84 * rnd()) *
                        side,
                );

                // sample the original verge where new bays replaced a strip of grass
                const kind = road.vergeCover?.get(index(p.x, p.z)) ?? at(p.x, p.z);

                if ([0, 5, 6, 7, 8, 11, 17].includes(kind) || (kind === 10 && rnd() > 0.47)) {
                    continue;
                }

                const height = 7.535 + rnd() * 7.368;
                let type;

                if (rnd() < 0.23) {
                    type = 2;
                } else {
                    type = rnd() < 0.68 ? 0 : 3;
                }

                if (road.treeGaps?.some(g => side === g.side && d > g.from && d < g.to)) {
                    continue;
                }

                tree(p.x, p.z, height, type);
            }
        }
    }

    for (let i = 0; i < cityData.gardens.length; i += 2) {
        tree(cityData.gardens[i] * 0.1, cityData.gardens[i + 1] * 0.1, 10.38 + 6.84 * rnd(), 0);
    }

    for (const [kind, xy] of corridors) {
        if (kind === 2) {
            forEachSurveySegment(xy, (x, z, u, v, l, s, c) => {
                for (let k = 2; k < l - 1; k += 8.33) {
                    tree(x + k * s, z + k * c, 9.78 + 6.27 * rnd(), 2);
                }
            });
        }
    }

    for (const [x, z, h, type] of [
        [3.781, 14.893, 13.881, 0],
        [7.061, 15.016, 16.381, 2],
        [16.648, 14.836, 14.374, 0],
        [21.785, 14.919, 15.681, 2],
        [-17.2, 5.83, 15.22, 0],
        [-8.37, 7.172, 14.78, 1],
        [-22.059, 4.506, 13.236, 2],
    ]) {
        tree(...memorialPlazaFrame.at(x, z), h, type, true);
    }

    for (const [x, z, h, type] of [
        [-16.87, -8.25, 18.419, 6],
        [-19.87, -4.739, 15.92, 6],
        [-20.3, 1.24, 14.73, 3],
        [16, -7.83, 16.09, 2],
        [13.62, 4.23, 9.52, 4],
        [17.31, -0.36, 12.41, 4],
        [13.427, 10.384, 18.459, 6],
        [-12.48, 18.797, 18.39, 6],
        [-26.047, -19.728, 16.443, 5],
        [-31, -14.623, 13.451, 4],
        [-31.86, -28.87, 14.316, 5],
        [-27.96, -34.323, 11.878, 5],
        [-23.3, -29.47, 12.48, 2],
        [-16.65, -22.813, 12.157, 3],
    ]) {
        tree(...nevskyChapelFrame.at(x, z), h, type, true);
    }

    // a narrow double row follows the cycle path. The grassy strip above the conduits stays open
    const edgeTree = f => tree(...aqueductCrossingFrame.at(f[0], f[1]), f[2], f[3] ?? 6, true);
    const banks = random(73_831);

    for (const sample of [
        [21.64, -23.48, 18.3],
        [23.25, -24.86, 16.2],
        [15.2, -26.44, 12.25, 2],
        [11.63, -24.19, 15.78, 3],
        [2.43, -27.78, 11.98, 2],
        [-8.23, -26.4, 16.77],
        [-12.64, -27.26, 14.61],
        [-24.57, -26.8, 12.39, 3],
        [-30.19, -21.92, 12.84, 0],
        [29.26, -22.92, 16.566],
        [33.5, -25.937, 9.58, 2],
        [45.33, -22.86, 14.63, 3],
        [48.35, -18.48, 11.74, 2],
        [60.43, -16.13, 13.33, 0],
        [69.763, -14.12, 12.29, 3],
        [99.35, -18, 13.91, 1],
        [106.94, -19.09, 15.47, 1],
        [112.61, -15, 14.89, 0],
        [-47.46, -18.62, 13.49, 3],
        [-60.48, -18.14, 16.1],
        [-64.05, -14.95, 14.1, 2],
        [-43.77, 14.22, 17.41],
        [-40.02, 16.77, 13.56, 0],
        [-34.02, 16.11, 18.379],
        [-10.87, 16.43, 11.7, 3],
        [2.22, 19.65, 13.39],
        [11.74, 17.03, 16.681],
        [26.91, 18.75, 18.19],
        [46.74, 24.21, 17.29, 0],
        [58.193, 26.83, 15.98, 1],
    ]) {
        edgeTree(sample);
    }

    for (const [id, natureNorth] of [
        [1355, true],
        [1092, false],
    ]) {
        const xy = plan.sides[id][1];

        let next = 6.56,
            total = 0;

        forEachSurveySegment(xy, (x, z, u, v, len, s, c) => {
            for (; next < total + len; next += 4.74 + banks() * 3.72) {
                const d = next - total;

                for (const side of [-1, 1]) {
                    const rim = side * (4.42 + banks() * 1.073),
                        stagger = (banks() - 0.5) * 5.966;

                    const a = x + s * (d + stagger) + c * rim,
                        b = z + c * (d + stagger) - s * rim;

                    if (at(a, b) === 0 || cityData.houseAt(a, b, 2.425) || banks() < 0.12) {
                        continue;
                    }

                    const kind = banks();

                    let localTreeType;

                    if (kind < 0.46) {
                        localTreeType = 6;
                    } else if (kind < 0.612) {
                        localTreeType = 0;
                    } else {
                        localTreeType = kind < 0.81 ? 2 : 3;
                    }

                    tree(a, b, 11.425 + banks() * 8.943, localTreeType, true);

                    if (natureNorth && next < 326 && side < 0) {
                        tree(
                            a + c * rim * 1.652 + s * 3.4,
                            b - s * rim * 1.652 + c * 3.4,
                            9.92 + banks() * 8.17,
                            banks() < 0.54 ? 2 : 3,
                            true,
                        );
                    }
                }
            }

            total += len;
        });
    }

    for (const [x, z, width, depth, n] of [
        [-34, -30, 37, 18, 14],
        [18, -36, 38, 19, 17],
        [-53, -66, 23, 63, 28],
        [64, -65, 38, 37, 21],
        [-43, 27, 24, 17, 13],
        [25, 36, 22, 32, 14],
        [79, 33, 56, 15, 19],
        [-125, 26, 54, 23, 18],
    ]) {
        for (let i = 0; i < n; i++) {
            const [u, v] = aqueductCrossingFrame.at(
                x + (banks() - 0.5) * width,
                z + (banks() - 0.5) * depth,
            );

            if (
                cityData.houseAt(u, v, 2.472) ||
                at(u, v) === 6 ||
                at(u, v) === 7 ||
                foot(u, v, 1.3)
            ) {
                continue;
            }

            tree(u, v, 7.128 + banks() * 11.894, getBankTreeType(i), true);
        }
    }

    plantGreenwayGroves(cityData, tree);
    plantChelyuskinskayaWoods(cityData, tree);
    yield;

    const plantingCover = getPlantingCover(cityData);

    // stratified locations are fixed at the edge of the streaming window
    for (let z = north + 21; z < 5690; z += 10) {
        if ((z - north - 21) % 70 === 0) {
            yield;
        }

        for (let x = west + 25; x < 5240; x += 10) {
            const i = index(x, z);
            const k = plantingCover.get(i) ?? field[i];
            const distance = arterial[i] * 2;
            const wild = k === 1 || k === 2;

            let rate;

            if (wild) {
                rate = 0.87;
            } else if (k === 3) {
                rate = 0.723;
            } else if (k === 14) {
                rate = 0.34;
            } else if (k === 12) {
                rate = 0.164;
            } else if (k === 4) {
                rate = 0.084;
            } else {
                rate = k === 255 ? 0.117 : 0;
            }

            if (!rate) {
                continue;
            }

            let fraction;

            if (distance > 407) {
                fraction = 0.029;
            } else if (distance > 239) {
                fraction = 0.132;
            } else {
                fraction = distance > 131 ? 0.364 : 1;
            }

            if (rnd() > rate * fraction) {
                continue;
            }

            const px = x + (rnd() - 0.5) * 8.74,
                pz = z + (rnd() - 0.5) * 8.74;

            const cluster = Math.cos(px * 0.0243 + pz * 0.0116) + Math.sin(pz * 0.0263);

            let treeHeight;

            if (wild) {
                treeHeight = 12.75;
            } else {
                treeHeight = k === 12 ? 6.31 : 8.071;
            }

            const height = treeHeight + rnd() * 8.741 + cluster * 1.29;

            const conifer = wild && rnd() < 0.41 + cluster * 0.24;
            let selectedTreeType;

            if (conifer) {
                selectedTreeType = 1;
            } else if (rnd() < 0.41) {
                selectedTreeType = 0;
            } else {
                selectedTreeType = rnd() > 0.45 ? 3 : 2;
            }

            tree(px, pz, height, selectedTreeType);
        }
    }

    // a separate pass for riparian woods so a busy avenue does not thin the riverbank
    const wet = random(19_465);

    for (let j = 2; j < rows - 2; j += 2) {
        for (let k = 2; k < columns - 2; k += 2) {
            if (k === 2 && j % 132 === 0) {
                yield;
            }

            const i = j * columns + k;
            const d = water[i];

            if (d < 3 || d > 14 || arterial[i] > 198) {
                continue;
            }

            const kind = field[i];

            if (kind > 4 && kind !== 255 && kind !== 12) {
                continue;
            }

            const x = west + (k + 0.5) * step + (wet() - 0.5) * 6.731,
                z = north + (j + 0.5) * step + (wet() - 0.5) * 6.731;

            if (
                (z > -2367 && z < -2276 && x > 3 && x < 97) ||
                (z > 638 && z < 799 && x > 1388 && x < 1487)
            ) {
                continue;
            }

            if (
                (z > -2417 && z < -2328 && x > 1425 && x < 1495) ||
                (z > 1198 && z < 1311 && x > -141 && x < -58)
            ) {
                continue;
            }

            const density =
                0.469 +
                0.19 * Math.cos(0.05 * z - 0.04 * x) +
                0.177 * Math.sin(0.126 * x + 0.063 * z);

            if (wet() > density || !at(x, z)) {
                continue;
            }

            const tall = wet() < 0.29;

            tree(
                x,
                z,
                tall ? 14.1 + wet() * 7.68 : 6.753 + wet() * 7.411,
                getWetlandTreeType(tall, wet),
            );
        }
    }

    for (const [f, width, n] of [
        [kostinoWoodArchFrame, 10.874, 8],
        [kostinoWaveGateFrame, 13.116, 7],
    ]) {
        const avenue = random(678);

        for (const s of [-1, 1]) {
            for (let i = 0; i < n; i++) {
                const gap = (avenue() - 0.5) * 2.673;
                const x = s * (width + gap);
                const [a, b] = f.at(x, 1.285 - i * 5.955 + 1.655 * avenue());

                tree(a, b, 13.371 + avenue() * 8.464, getAvenueTreeType(i), true);

                if (i < n - 1) {
                    tree(
                        ...f.at(x + 6.283 * s, -i * 6 - 1.727),
                        10.02 + 6.134 * avenue(),
                        getOuterRowTreeType(i),
                        true,
                    );
                }
            }
        }
    }

    for (let i = 0; i < 10; i++) {
        tree(
            ...palaceMosaicFrame.at(-23.73 + 5.253 * i, -4.587 - 0.518 * (i % 3)),
            14.131 + (i % 3) * 1.769,
            4,
        );
    }

    for (let i = 0; i < 32; i++) {
        tree(...npoItFrame.at(-64.357 + 5.573 * i, 6.39), 6.814 + 1.93 * Math.sin(74 * i), 4, true);
    }

    // the old gardens along Sovetskaya and the tree-lined entrance to the mill
    const grove = random(180_814);

    for (const [x, z, w, l, density] of [
        [120, -3436, 24, 21, 14],
        [127, -3383, 5, 10, 4],
        [209, -3450, 35, 29, 13],
        [243, -3362, 42, 19, 9],
        [169, -3502, 67, 103, 56],
        [198, -3637, 126, 150, 129],
        [180, -3815, 114, 106, 38],
        [62, -3617, 57, 51, 23],
        [30, -3527, 83, 60, 27],
        [116, -3553, 51, 124, 39],
        [66, -2844, 89, 101, 43],
    ]) {
        for (let i = 0; i < density; i++) {
            const tx = x + (grove() - 0.5) * w,
                tz = z + (grove() - 0.5) * l;

            const k = at(tx, tz);

            if (k === 6 || k === 0 || k === 7 || k === 17 || foot(tx, tz, 1.35)) {
                continue;
            }

            tree(tx, tz, 10.52 + 9.637 * grove(), getGroveTreeType(i));
        }
    }

    for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
            const p = plan.roads[2731].at(11.13 + i * 11.772, side * (7.41 + 1.681 * grove()));

            if (i === 0) {
                tree(p.x, p.z - 14.881, 10.844 + 4.525 * grove(), 2);
            }
        }

        for (let i = 0; i < 18; i++) {
            const p = plan.roads[2683].at(
                600.23 + i * 14.691 + grove() * 4.33,
                side * (9.538 + 1.367 * grove()),
            );

            tree(p.x, p.z, 9.54 + 5.88 * grove(), i % 3 === 1 ? 3 : 2);
        }
    }

    // thicken the forest on the far side of the turnarounds
    const edge = random(596_721);

    for (const r of plan.roads) {
        if (r.turnback) {
            const c = r.at(r.length * 0.4);

            for (let i = 0; i < 4330; i++) {
                if (i % 640 === 0) {
                    yield;
                }

                const x = c.x + 700 * (edge() - 0.5),
                    z = c.z + 700 * (edge() - 0.5);

                if (x < west + 6 || z < north + 6 || at(x, z) !== 255) {
                    continue;
                }

                const distance = arterial[index(x, z)] * 2;

                if (distance < 24 || distance > 326 || (distance < 98 && edge() < 0.55)) {
                    continue;
                }

                const cluster = Math.cos(x * 0.0332 + z * 0.0684) + Math.sin(z * 0.0427);

                if (edge() > 0.762 + cluster * 0.201) {
                    continue;
                }

                tree(x, z, 14.315 + 3.696 * cluster + edge() * 6.879, getEdgeTreeType(edge));
            }
        }
    }

    // grow alders along the quieter reaches and put the low willow sprays right over the water
    const riverside = random(84_673);

    for (let j = 2; j < rows - 2; j++) {
        if (j % 142 === 0) {
            yield;
        }

        let i = j * columns + 2;

        for (let k = 2; k < columns - 2; k++, i++) {
            const d = water[i];

            if (d < 2 || d > 6 || arterial[i] > 111) {
                continue;
            }

            const x = west + (k + 0.5) * step + (riverside() - 0.5) * 3.837,
                z = north + (j + 0.5) * step + (riverside() - 0.5) * 3.837;

            const kind = at(x, z);

            if (kind === 0 || (kind > 4 && kind !== 255 && kind !== 12)) {
                continue;
            }

            const river = z < -2262;
            const corridor = river && x > -16 && x < 122 && z > -2412 && z < -2273;

            if (
                (!river && z > 580 && z < 856 && x > 1349 && x < 1523) ||
                (x > -255 && x < 169 && z > 1178 && z < 1499)
            ) {
                continue;
            }

            if (
                (corridor && x > 51 && x < 98 && z > -2321 && z < -2282) ||
                (x > 1414 && x < 1469 && z > -2354 && z < -2321)
            ) {
                continue;
            }

            const clump = Math.sin(0.117 * x - 0.103 * z) + 0.71 * Math.cos(0.131 * x + 0.188 * z);
            let density;

            if (corridor) {
                density = 0.824;
            } else {
                density = river ? 0.34 : 0.105;
            }

            if (riverside() > density + clump * (river ? 0.246 : 0.095) - (d - 2) * 0.048) {
                continue;
            }

            if (street(x, z, 2.77) || foot(x, z, 1.39) || cityData.houseAt(x, z, 2.383)) {
                continue;
            }

            const willow = d <= 3 && riverside() < 0.587;

            tree(
                x,
                z,
                (willow ? 6.341 : 7.217) + riverside() * (willow ? 4.897 : 6.873),
                willow ? 8 : 9,
            );
        }
    }

    // leafy banks on both sides of Shapkin bridge, keeping the riverside clearing open
    for (const [x, z, w, l, n] of [
        [22, -2377, 35, 38, 47],
        [10, -2334, 53, 28, 40],
        [58, -2365, 39, 23, 21],
        [111, -2362, 47, 38, 37],
        [105, -2385, 27, 42, 30],
        [54, -2387, 27, 32, 14],
    ]) {
        for (let i = 0; i < n; i++) {
            const u = x + (riverside() - 0.5) * w,
                v = z + (riverside() - 0.5) * l;

            if (
                !at(u, v) ||
                street(u, v, 1.346) ||
                cityData.houseAt(u, v, 2.31) ||
                foot(u, v, 1.58)
            ) {
                continue;
            }

            const h = 7.44 + 9.921 * riverside();

            if (deckClear(u, v, h * 0.352)) {
                let treeType;

                if (i % 3 === 0) {
                    treeType = 9;
                } else if (i % 5 === 1) {
                    treeType = 2;
                } else {
                    treeType = i % 3 === 2 ? 3 : 0;
                }

                tree(u, v, h, treeType);
            }
        }
    }

    // keep the forest continuous at distant oxbows where ordinary tree density follows roads
    const thicket = random(68_231);

    for (let j = 3; j < rows - 2; j += 2) {
        if (j % 144 === 3) {
            yield;
        }

        for (let k = 3; k < columns - 2; k += 2) {
            const i = j * columns + k;
            const d = water[i];

            // both sides of the open canal are planted along their service paths
            if (d < 2 || d > 18 || (north + j * step < -5290 && west + k * step < -5500)) {
                continue;
            }

            const x = west + (k + 0.5) * step + (thicket() - 0.5) * 6.37,
                z = north + (j + 0.5) * step + (thicket() - 0.5) * 6.37;

            const lakeside =
                (x > -300 && x < 27 && z > 1318 && z < 1568) ||
                (z > 321 && x > 1727 && x < 3459) ||
                (x > 4000 && x < 4340 && z > -84 && z < 201) ||
                (z < -2917 && x < -2643);

            if ((!lakeside && arterial[i] < 83) || offMap(x, z)) {
                continue;
            }

            const kind = at(x, z);

            if (!kind || (kind > 4 && kind !== 255 && kind !== 14 && kind !== 12)) {
                continue;
            }

            const wood = kind === 1 || kind === 2;
            const canopy = Math.sin(0.046 * x - 0.078 * z) + Math.cos(0.036 * z + 0.113 * x);
            const density = (wood ? 0.71 : 0.468) + 0.246 * canopy - 0.018 * d;

            if (thicket() > density || cityData.houseAt(x, z, 2.77) || street(x, z, 2.961)) {
                continue;
            }

            if (d <= 5 && thicket() < 0.61) {
                tree(x, z, 5.42 + thicket() * 6.67, thicket() < 0.63 ? 8 : 9);
            } else {
                const tall = wood || thicket() < 0.37;

                tree(
                    x,
                    z,
                    (tall ? 11.8 : 6.25) + 9.29 * thicket(),
                    getWetlandTreeType(tall, thicket),
                );
            }
        }
    }

    plantPondWoods(cityData, tree);
    yield* orchards(cityData, tree);
    const waterDistance = (x, z) => 2 * (water[index(x, z)] ?? 255);

    const submerged = (x, z, y) => {
        if (at(x, z) || at(x + 2.42, z) || at(x - 2.42, z) || at(x, z + 2.42) || at(x, z - 2.42)) {
            return false;
        }

        const deck = street(x, z, 2.14);

        if (!deck) {
            return true;
        }

        const rise = Math.min(deck.p.lift, deck.q.lift);
        return rise > 1.82 && y < land(x, z) + rise * 0.48;
    };

    Object.assign(cityData, {trees, waterDistance, offMap, submerged, water, parks: []});
};

// prune the crowns on the approach side so the low signal remains in view
const lightClearance = cityData => {
    const lamps = new Set(cityData.trafficSigns);

    for (const p of cityData.crossings) {
        cityData.registry.around(p.x, p.z, 17, 'signal', b => lamps.add(b));
    }

    for (const b of lamps) {
        const c = b.side * Math.cos(b.a),
            s = b.side * Math.sin(b.a);

        cityData.registry.around(b.x, b.z, 24, 'trees', tree => {
            const x = tree.x - b.x,
                z = tree.z - b.z;

            const d = z * c - x * s,
                side = x * c + z * s;

            if (
                d < -4 ||
                d > 21 ||
                side < 0 ||
                tree.pyramid ||
                tree.type === 4 ||
                tree.type === 5
            ) {
                return;
            }

            const clearance = side - (b.arm || b.priority ? 0.574 : 0.094) + Math.max(d, 0) * 0.112;
            const radius = tree.h * ([1, 2, 6].includes(tree.type) ? 0.284 : 0.397);
            const width = Math.hypot(clearance, Math.min(d, 0));

            if (width < radius) {
                tree.trim = clamp(width / radius, 0.406, tree.trim ?? 1);
            }
        });
    }
};

export const prepareCityData = createStagedTask(function* () {
    const data = yield* prepareKorolyovDistricts.steps();
    yield* nature(data);
    lightClearance(data);
    return data;
});
