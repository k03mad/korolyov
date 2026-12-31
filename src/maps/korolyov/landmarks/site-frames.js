import {rect} from '../../../core/planar.js';
import {createPromenadeLayout} from '../buildings/courtyard-layout.js';
import {prepareKorolyovEstateGrounds, addGardenRailing} from '../buildings/estate-grounds.js';
import {createCentralParkFrame, centralParkCarouselPosition} from '../parks/central/layout.js';
import {prepareGreenwayPaths} from '../parks/greenway/path-plan.js';
import {cosmonautBenchPose} from '../parks/pokoriteley-kosmosa/garden-plan.js';
import {prepareWoodlandCrossings} from '../parks/woodland-crossings.js';
import {bruyFountain} from '../parks/yubileyny/bruy-layout.js';
import {pionerskayaFountain} from '../parks/yubileyny/pionerskaya-layout.js';
import {prepareBolshevoFootbridgeFootings} from '../railway/bolshevo/footbridge-plan.js';
import {
    preparePodlipkiConstructionSite,
    podlipkiStationAxis,
} from '../railway/podlipki-dachnye/concourse-plan.js';
import {preparePodlipkiStationPaving} from '../railway/podlipki-dachnye/station-square-plan.js';
import {prepareAqueductBypass} from '../roads/aqueduct/detour-plan.js';
import {prepareNpoItBridge} from '../streets/pionerskaya/npo-it-bridge.js';
import {rasterizeLandPolygon} from '../terrain/rasterization.js';

// local coordinates follow the wall of each building, not the compass
export const createSiteFrame = (x, z, a = 0) => {
    const c = Math.cos(a),
        s = Math.sin(a);

    return {
        x,
        z,
        a,
        c,
        s,
        at: (u, v) => [x + c * u - s * v, z + s * u + c * v],
        local: (u, v) => [c * (u - x) + s * (v - z), c * (v - z) - s * (u - x)],
    };
};

export const bolshevoHallFrame = createSiteFrame(103.954, -2851.04, 1.72829);

export const stationEntranceFrames = [
    createSiteFrame(-3187.639, -1224.349, -0.004),
    createSiteFrame(-419.357, -1385.2, 3.1126),
];

export const kalininPalaceFrame = createSiteFrame(-3268.35, -526.8, 0.13691);
export const palaceMosaicFrame = createSiteFrame(-3312.45, -599.1, 0.132);
export const cosmonautBenchFrame = createSiteFrame(...cosmonautBenchPose);
const gardenGate = createSiteFrame(-3063.21, -300.34, 0.126);

export const centralParkCarouselFrame = createCentralParkFrame(
    createSiteFrame,
    ...centralParkCarouselPosition,
);

export const kostinoWoodArchFrame = createSiteFrame(-826.64, -204.116, 2.846);
export const kostinoPergolaFrame = createSiteFrame(-829.96, -3.1, 0.133);
export const kostinoWaveGateFrame = createSiteFrame(-694.3, -99.65, Math.PI + 0.057);
export const npoItFrame = createSiteFrame(-4698.45, 32.75, -Math.PI + 0.003755);
export const npoItBridgeFrame = createSiteFrame(-4589.3, -14.7, -0.00758);
export const cityEntranceSpireFrame = createSiteFrame(-4830.6, -56.2, 0.3);
export const dockingCapsuleFrame = createSiteFrame(-3437.775, -12.243, 0.07822);
export const satelliteMonumentFrame = createSiteFrame(111, -869, 0.12);
export const memorialPlazaFrame = createSiteFrame(-2186.25, -746.6, -0.3478315957);
export const nevskyChapelFrame = createSiteFrame(-2315.5554, -619.7134, -0.33745607);
export const sergeyKorolyovMonumentFrame = createSiteFrame(-2067, -735, Math.PI * 0.5 - 0.131);

export const monumentCrossingGardenFrame = createSiteFrame(
    ...sergeyKorolyovMonumentFrame.at(2.669, 84.176),
    sergeyKorolyovMonumentFrame.a - 0.163,
);

export const factoryExhibitFrame = createSiteFrame(-4030, -737, 0.132);
export const shuttleExhibitFrame = createSiteFrame(-4232, -810, 0.105);

export const kostinoPalaceFrame = createSiteFrame(-748.39, -137, -1.509);
export const officersClubFrame = createSiteFrame(-2089, -2693.55, 0.038);
export const kostinoManorFrame = createSiteFrame(-751.927, 156.699, Math.PI + 0.051237);
export const klyazmaBeachFrame = createSiteFrame(107, -2272, 0.6448);

export const poolSiteFrames = [
    [-3085.8, -414.9, 5.384],
    [-886.9, 237.9, 2.218],
    [pionerskayaFountain.x, pionerskayaFountain.z, 2.795],
    [bruyFountain.x, bruyFountain.z, 3.717],
    [881.9, -1021.2, 2.371],
];

const getOffset = (side, i, v) => {
    if (side) {
        return (Math.floor(i / 20) * 2 - 1) * (v + 0.469) * 1.163;
    }

    return i < 60 ? -11.416 : 11.992;
};

export const prepareCivicSites = cityData => {
    const {land, add, registry, touchRoad} = cityData;
    cityData.plantingCover = new Map();

    const block = (f, u, v, w, l, h = 3, material = 'wall', a = 0) => {
        const [x, z] = f.at(u, v);
        const b = rect(x, z, w, l, f.a + a);

        if (touchRoad(b)) {
            return;
        }

        b.site = true;
        add(b, h, material);
        return b;
    };

    const glow = (f, u, v, h = 3.76, tint = 0xff_db_9c, body = null) => {
        const [x, z] = f.at(u, v);
        registry.add('sconce', {x, z, y: land(x, z) + h, tint, body});
    };

    // a pair of mapped pavements already lives on the deck of Shapkin bridge
    cityData.footbridges = new Map([
        [2410, null],
        [2412, null],
    ]);

    prepareWoodlandCrossings(cityData, createSiteFrame);

    for (const [id, width, span, style] of [
        [1804, 1.81, 31.48, 'truss'],
        [2421, 1.36, 27.28, 'pipe'],
        [2426, 2.14, 20.44, 'park'],
        [2461, 2.06, 15.78, 'park'],
        [2491, 1.94, 36.03, 'burkovo'],
    ]) {
        const xy = cityData.plan.sides[id][1];
        const x = xy[0] * 0.1;
        const z = xy[1] * 0.1;
        const dx = xy.at(-2) * 0.1 - x;
        const dz = xy.at(-1) * 0.1 - z;
        const chord = Math.hypot(dx, dz);
        const trim = style === 'burkovo' ? 1.32 : 0;
        const centre = 0.5 + (0.5 * trim) / chord;
        const f = createSiteFrame(x + dx * centre, z + dz * centre, Math.atan2(-dx, dz));
        const length = chord - trim;
        cityData.footbridges.set(id, {f, width, span, length, style});
        block(f, 0, 0, width + 0.144, length - 0.153, style === 'truss' ? 3.81 : 2.41, 'rail');
    }

    // the same surface mask determines tyre grip, paving and the edge of planting
    const pave = (f, left, near, right, far, zone = 7, previousCover = null) => {
        const xy = [
            ...f.at(left, near),
            ...f.at(right, near),
            ...f.at(right, far),
            ...f.at(left, far),
        ];

        rasterizeLandPolygon(
            xy.map(v => v * 10),
            null,
            (a, b) => {
                if (previousCover) {
                    for (let i = a; i < b; i++) {
                        if (!previousCover.has(i)) {
                            previousCover.set(i, cityData.field[i]);
                        }
                    }
                }

                cityData.field.fill(zone, a, b);
            },
        );
    };

    const hedge = (f, x, z, u, v, h = 1.054, style = 4) => {
        const len = Math.hypot(u - x, v - z);
        const n = Math.ceil(len / 4.2);
        const l = len / n;
        const a = f.a + Math.atan2(u - x, z - v);

        for (let i = 0; i < n; i++) {
            const m = (i + 0.5) / n;
            const [cx, cz] = f.at(x + (u - x) * m, z + (v - z) * m);

            const tilt =
                (land(...f.at(x + ((u - x) * (i + 1)) / n, z + ((v - z) * (i + 1)) / n)) -
                    land(...f.at(x + ((u - x) * i) / n, z + ((v - z) * i) / n))) /
                l;

            registry.add('fence', {
                x: cx,
                z: cz,
                l,
                h,
                a,
                y: land(cx, cz),
                pitch: Math.atan(tilt),
                style,
            });
        }
    };

    cityData.replacedFences = new Set([310, 311, 387]);

    prepareKorolyovEstateGrounds(cityData, {
        frame: createSiteFrame,
        pave,
        hedge,
        block,
        glow,
        palace: kalininPalaceFrame,
    });

    const span = cityData.plan.roads[1043];
    const p = span.at(span.length * 0.5);

    const soffit = {
        ...createSiteFrame(p.x, p.z, p.a),
        cap: cityData.land(p.x, p.z) - 0.244,
        half: 13.12,
        left: -6.113,
        right: 6.113,
        overpass: true,
    };

    cityData.roofs.add(soffit, p.x, p.z, 24, 24);
    prepareAqueductBypass(cityData, block, glow, pave);
    prepareGreenwayPaths(cityData, {frame: createSiteFrame, glow, block});

    cityData.boulevard = (x, z) =>
        x > -2088 && x < -795 && Math.abs(z + 733 + (x + 2064) * 0.14113) < 14.37;

    cityData.mown = (x, z) =>
        cityData.chaikaLawn(x, z) ||
        cityData.poetsLawn(x, z) ||
        cityData.tenistyLawn(x, z) ||
        (x > -3954 && x < -3738 && z > -710 && z < -594) ||
        cityData.boulevard(x, z) ||
        cityData.victory.lawn(x, z) ||
        cityData.vladimir.lawn(x, z) ||
        (Math.abs(x + 3265) < 112 && Math.abs(z + 1658) < 194) ||
        (Math.abs(x + 2626) < 39 && Math.abs(z + 1965) < 28) ||
        (Math.abs(x - nevskyChapelFrame.x) < 38.22 && Math.abs(z - nevskyChapelFrame.z) < 31.84) ||
        (Math.abs(x - memorialPlazaFrame.x) < 31.4 && Math.abs(z - memorialPlazaFrame.z) < 23.96) ||
        (Math.abs(x - sergeyKorolyovMonumentFrame.x) < 44 &&
            Math.abs(z - sergeyKorolyovMonumentFrame.z) < 17) ||
        (Math.abs(x - monumentCrossingGardenFrame.x) < 21 &&
            Math.abs(z - monumentCrossingGardenFrame.z) < 14) ||
        (Math.abs(x - kalininPalaceFrame.x) < 88 && Math.abs(z - kalininPalaceFrame.z) < 61);

    pave(memorialPlazaFrame, -27.654, -15.332, 25.773, 2.102);
    pave(memorialPlazaFrame, -6.782, 1.11, 25.754, 16.891);
    pave(memorialPlazaFrame, -15.326, 1.16, -12.769, 12.665);
    block(memorialPlazaFrame, 26.873, -3.51, 0.091, 7.193, 1.96, 'rail');
    block(memorialPlazaFrame, 29.901, 0.137, 0.092, 0.984, 1.91, 'rail');

    for (const [u, v] of [
        [11.017, 13.932],
        [19.17, 14.141],
        [-14.167, -0.69],
        [-3.69, 6.113],
    ]) {
        block(
            memorialPlazaFrame,
            u,
            v,
            2.729,
            1.585,
            0.419,
            'wall',
            v === 6.113 ? Math.PI * 0.5 : 0,
        );
    }

    for (const [u, v] of [
        [11.01, 15.275],
        [19.23, 15.321],
        [-14.229, 0.101],
        [-4.273, 6.11],
    ]) {
        glow(memorialPlazaFrame, u, v, 3.922, 0xff_db_ac);
    }

    for (const [x, u] of [
        [-25.153, -16.383],
        [-11.481, -5.572],
    ]) {
        hedge(memorialPlazaFrame, x, 14.817 + 0.259 * x, u, 14.817 + 0.259 * u, 1.083);
    }

    for (const [x, u] of [
        [-2.411, 8.953],
        [12.813, 17.114],
        [21.411, 24.163],
    ]) {
        hedge(memorialPlazaFrame, x, 15.383, u, 15.382 - 0.018 * (u - x), 0.878);
    }

    hedge(memorialPlazaFrame, -6.514, 2.911, -6.442, 4.83, 1.091);
    hedge(memorialPlazaFrame, -6.454, 7.605, -6.391, 12.737, 1.021);

    for (const [x, z] of [
        [9.431, 14.378],
        [12.689, 14.428],
        [-3.773, 4.857],
        [-3.773, 7.357],
    ]) {
        const [u, v] = memorialPlazaFrame.at(x, z);

        registry.add('bed', {
            x: u,
            z: v,
            y: land(u, v) + 0.817,
            h: 0.524,
            k: 2,
            a: memorialPlazaFrame.a,
            span: 1.434,
        });
    }

    for (let i = 0; i < 23; i++) {
        const u = -24.823 + i * 0.832;

        if (Math.abs(u + 14.12) < 1.76) {
            continue;
        }

        const [x, z] = memorialPlazaFrame.at(u, 2.943);
        registry.add('bed', {x, z, y: land(x, z) - 0.159, h: 0.953, k: 2, a: memorialPlazaFrame.a});
    }

    const park = nevskyChapelFrame;

    preparePodlipkiConstructionSite(cityData, createSiteFrame(...podlipkiStationAxis), {
        block,
        glow,
        pave,
    });

    preparePodlipkiStationPaving(cityData, {frame: createSiteFrame, pave, block, glow});
    pave(park, -2.62, -14.53, 2.62, 13.33);
    pave(park, -7.172, -4.143, 7.212, 4.323);

    for (const s of [-1, 1]) {
        block(park, s * 11.794 - 0.853, 0.341, 0.13, 26.232, 1.08, 'rail');

        for (const dir of [-1, 1]) {
            const z = dir > 0 ? 13.274 : -12.791;

            const end = dir > 0 ? 1.67 : 2.379,
                x = s * 11.794 - 0.853;

            block(park, (x + s * end) * 0.5, z, Math.abs(x) - end, 0.186, 0.966, 'rail');

            const u = dir > 0 ? 2.36 : 2.927,
                v = dir > 0 ? 7.334 : -5.684;

            block(park, s * u, v, 0.173, 0.176, 3.124, 'rail');
            glow(park, s * u, v, 2.762, 0xff_d6_9f);
        }
    }

    block(park, 0, -3.731, 3.967, 1.627, 0.67);
    block(park, 0, 6.465, 3.889, 2.273, 0.766);

    for (let i = 0; i < 80; i++) {
        const u = i % 20 < 10 ? -1 : 1;
        const side = i < 40;
        const v = i % 10;

        const [x, z] = park.at(
            side ? u * 10.48 - 0.852 : u * (2.846 + v * 0.753),
            getOffset(side, i, v),
        );

        if (!side && u > 0 && v === 9) {
            continue;
        }

        registry.add('bed', {
            x,
            z,
            y: land(x, z) - 0.123,
            h: i % 4 === 0 ? 0.844 : 0.949,
            k: 2,
            a: park.a,
        });
    }

    pave(createSiteFrame(-3172, -1250, -0.021), -87, -61, 103, 42, 17);
    pave(createSiteFrame(-410, -1363, -0.03), -123, -42, 139, 22, 17);
    prepareNpoItBridge(cityData, npoItBridgeFrame, block, pave);
    cityData.plan.roads[239].treeGaps = [{side: 1, from: 244, to: 282}];
    pave(npoItFrame, -112, -0.63, -68, 19.61);
    pave(npoItFrame, -82, 19.5, -76.81, 26.53);
    block(npoItFrame, -89.477, 0.946, 33.96, 2.067, 4.437);
    block(npoItFrame, -89.477, 4.48, 28.77, 5.09, 0.28);

    for (const s of [-1, 1]) {
        block(npoItFrame, -89.477 + s * 15.687, 3.98, 2.739, 4.18, 4.596);
        glow(npoItFrame, -89.477 + s * 6.192, 5.138, 3.97);
    }

    pave(bolshevoHallFrame, -24.76, 9.71, 24.83, 16.76);
    pave(createSiteFrame(191, -3408, 0.116), -35.161, -15.31, 26.357, 43.214, 6);
    pave(createSiteFrame(181, -3379, 0.11), -17.678, -8.179, 16.233, 25.366, 6);
    pave(gardenGate, -7.471, -4.88, 1.215, 6.17);
    pave(centralParkCarouselFrame, -11.6, -11.6, 11.6, 11.6);
    pave(kostinoWoodArchFrame, -6.459, -21, 6.459, 6.68);
    pave(kostinoWoodArchFrame, -1.997, -45, 1.997, -19);
    pave(kostinoPergolaFrame, -2.36, -38, 2.36, 9.5);
    pave(kostinoWaveGateFrame, -5.012, -4.165, 4.458, 5.11);
    pave(kostinoWaveGateFrame, -2.43, -30, 2.43, 5.43);

    for (const s of [-1, 1]) {
        block(kostinoWoodArchFrame, s * 5.015, -8.664, 0.51, 17.92, 4.41);
        block(kostinoWoodArchFrame, s * 3.579, -8.591, 1.416, 19.614, 0.77, 'wood');
        glow(kostinoWoodArchFrame, s * 4.17, -0.573, 2.563, 0xff_bb_78);

        for (let i = 0; i < 8; i++) {
            block(kostinoPergolaFrame, s * 2.066, -i * 3.08, 0.24, 0.221, 3.439, 'wood');
        }

        block(
            kostinoWaveGateFrame,
            s > 0 ? 6.39 : -7.822,
            0,
            s > 0 ? 2.011 : 3.794,
            2.452,
            3.8,
            'rail',
        );

        glow(kostinoWaveGateFrame, s * 4.481, 0, 4.375);

        for (const z of [-3.08, -15.4]) {
            glow(kostinoPergolaFrame, s * 2.065, z, 2.816);
        }
    }

    block(centralParkCarouselFrame, 0, 0, 12.396, 12.396, 5.3);

    for (let i = 0; i < 10; i++) {
        const a = (2 * Math.PI * i) / 10;

        block(
            centralParkCarouselFrame,
            7.416 * Math.sin(a),
            -7.416 * Math.cos(a),
            4.97,
            1.248,
            1.1,
            'rail',
            a,
        );

        if (i % 2 === 0) {
            glow(
                centralParkCarouselFrame,
                5.06 * Math.sin(a),
                -5.06 * Math.cos(a),
                4.58,
                0xff_ae_6d,
            );
        }
    }

    pave(officersClubFrame, -20.6, 30, 21, 40.2);
    pave(kostinoPalaceFrame, -25, 35, 25, 72);
    pave(kostinoPalaceFrame, -44, 39, 49, 56);
    pave(satelliteMonumentFrame, -7, -9, 7, 10);

    for (const [x, z, r] of poolSiteFrames) {
        if (cityData.at(x, z) !== 0) {
            pave(createSiteFrame(x, z), -r - 3, -r - 3, r + 3, r + 3);
        }
    }

    const shapkin = cityData.plan.roads[2707];
    const q = shapkin.at(shapkin.length * 0.5);
    const deck = createSiteFrame(q.x, q.z, q.a);

    for (const z of [-13.84, 13.84]) {
        const b = rect(...deck.at(-4.884, z), 0.199, 0.21, deck.a);
        b.layer = shapkin.lift(shapkin.length * 0.5 - z);
        b.site = true;
        add(b, 9.58, 'rail');
        glow(deck, -2.594, z, 11.844);
    }

    for (const s of [-1, 1]) {
        block(deck, s * 8.789, shapkin.length * 0.5 - 1.276, 7.269, 2.269, 3.988);
        block(deck, 8.168 + s * 0.918, 43.974, 0.127, 0.127, 3.8, 'rail');
    }

    block(klyazmaBeachFrame, 0, -13.7, 6.6, 4.114, 3.319);
    glow(klyazmaBeachFrame, 0, -13.7, 3.29);
    const estate = cityData.architecture[4905];
    const villa = createSiteFrame(estate.x, estate.z, estate.a);
    block(villa, 0, 7.74, 9.054, 3.525, 4.52);
    block(villa, 0, 10.191, 5.13, 1.467, 0.61);
    block(villa, -11.75, 7.28, 5.961, 2.104, 4.24);
    pave(villa, -2.16, 9, 2.16, 26);
    glow(villa, -2.48, 9.313, 2.824);
    glow(villa, 2.48, 9.313, 2.824);
    prepareBolshevoFootbridgeFootings(cityData, {frame: createSiteFrame, block, glow, pave});
    const trinity = createSiteFrame(cityData.architecture[6050].x, cityData.architecture[6050].z);
    block(trinity, -24.68, -0.871, 2.844, 4.84, 5);
    block(kostinoPalaceFrame, 0, 42.079, 26.721, 5.483, 2.4);
    block(kostinoPalaceFrame, 16.067, 44.765, 4.451, 11.538, 1.91, 'rail');
    block(officersClubFrame, 0, 32.39, 20.48, 3.74, 0.879);
    block(officersClubFrame, -14.46, 31.99, 8.53, 1.974, 1.31, 'rail');

    for (const [x, z, r] of poolSiteFrames) {
        if (cityData.at(x, z) === 0) {
            continue;
        }

        block(createSiteFrame(x, z), 0, 0, r * 1.873, r * 1.873, 0.928);
        glow(createSiteFrame(x, z), 0, 0, 2.21, 0x68_cd_ff);
    }

    for (const f of [kostinoPalaceFrame, officersClubFrame]) {
        for (const x of [-8, 0, 8]) {
            glow(f, x, f === kostinoPalaceFrame ? 43.56 : 32.315, 4.279);
        }
    }

    block(kalininPalaceFrame, 0, -1.738, 26.99, 4.59, 14);
    block(kalininPalaceFrame, 0, -5.098, 27.566, 1.937, 0.397);
    block(kalininPalaceFrame, -43.63, 31.272, 61.74, 1.407, 12);
    block(kalininPalaceFrame, -67.243, 30.03, 14.126, 1.431, 0.239);
    block(kalininPalaceFrame, -19.146, 30.03, 9.82, 1.431, 0.239);
    block(palaceMosaicFrame, 0, 0, 53.42, 2.462, 6);
    // a narrow kerb follows the round base, without a solid box across the corners
    block(cosmonautBenchFrame, 0, 0.121, 2.897, 2.048, 1.986);

    for (let i = 0; i < 16; i++) {
        const a = i * Math.PI * 0.125;

        block(
            cosmonautBenchFrame,
            Math.sin(a) * 2.617,
            0.121 - Math.cos(a) * 2.617,
            1.181,
            0.723,
            0.356,
            'wall',
            a,
        );
    }

    for (const id of [9632, 9652]) {
        const b = cityData.architecture[id];
        const f = createSiteFrame(b.x, b.z, b.a);
        const n = Math.round(b.w / 3.473);

        for (const s of [-1, 1]) {
            for (let j = 0; j < n; j++) {
                if (j % 7 !== Math.floor(n / 2) % 7) {
                    continue;
                }

                const u = ((j + 0.5 - 0.5 * n) * b.w) / n;
                block(f, u, s * (b.l * 0.5 + 0.61), 2.859, 1.181, b.height);
                glow(f, u, s * (b.l * 0.5 + 1.858), 2.776);
            }
        }
    }

    block(bolshevoHallFrame, 0, 11.976, 5.888, 3.349, 4.411);
    glow(bolshevoHallFrame, 0, 12.737, 4.247);
    block(cityEntranceSpireFrame, 0, 0, 3.54, 3.54, 31);
    block(dockingCapsuleFrame, 0, 0, 2.926, 2.926, 0.539);
    block(dockingCapsuleFrame, 0, 0, 1.819, 1.801, 5.706);
    block(satelliteMonumentFrame, 0, 0, 5.62, 5.62, 13);
    block(sergeyKorolyovMonumentFrame, 0, 0.04, 4.17, 4.71, 5.667);
    block(sergeyKorolyovMonumentFrame, 0, 0.851, 17.177, 17.861, 0.854);
    block(sergeyKorolyovMonumentFrame, 0, 9.181, 19.926, 6.118, 0.446);
    block(sergeyKorolyovMonumentFrame, -0.388, -9.41, 8.297, 0.349, 0.385);

    for (const u of [-4.431, 3.677]) {
        block(sergeyKorolyovMonumentFrame, u, -12.314, 0.329, 5.808, 0.385);
    }

    for (const s of [-1, 1]) {
        block(sergeyKorolyovMonumentFrame, s * 9.152, -0.169, 1.782, 10.816, 0.453);
    }

    pave(sergeyKorolyovMonumentFrame, -9.41, -9.15, 9.41, 12.85);
    glow(sergeyKorolyovMonumentFrame, -0.704, 1.948, 0.816, 0xff_e3_b2);
    glow(sergeyKorolyovMonumentFrame, 0.704, 1.948, 0.816, 0xff_dc_a9);
    const advice = {x: 11.973, z: 15.893, a: 0.044};

    if (block(sergeyKorolyovMonumentFrame, advice.x, advice.z, 0.127, 0.127, 4.07, 'rail')) {
        cityData.avenueLimit = advice;
    }

    for (const [x, z, u, v] of [
        [-9.569, -9.991, -9.885, -14.53],
        [-9.978, -19.888, -10.174, -33.219],
        [10.727, -9.514, 10.94, -14.982],
        [10.969, -19.911, 11.132, -34.435],
    ]) {
        addGardenRailing(
            cityData,
            block,
            sergeyKorolyovMonumentFrame,
            x,
            z,
            u,
            v,
            0x21_4b_87,
            0.838,
            10,
        );
    }

    block(factoryExhibitFrame, 0, 0, 9.748, 9.748, 36);
    block(shuttleExhibitFrame, 0, 0, 15.75, 8.35, 7);

    for (const light of [-22.47, -11.235, 0, 11.235, 22.47]) {
        glow(palaceMosaicFrame, light, 1.874, 2.34);
    }

    for (const x of [-10.54, 0, 10.54]) {
        glow(kalininPalaceFrame, x, -3.3, 4.154);
    }

    for (const f of [satelliteMonumentFrame, cityEntranceSpireFrame, dockingCapsuleFrame]) {
        glow(f, 0, 2.1, 4.337);
    }

    const furniture = [];

    const furnish = (f, u, v, kind, a = 0) => {
        const lamp = kind === 1,
            plant = kind === 2;

        let blockWidth;

        if (lamp) {
            blockWidth = 0.281;
        } else {
            blockWidth = plant ? 1.87 : 0.719;
        }

        let blockDepth;

        if (lamp) {
            blockDepth = 0.281;
        } else {
            blockDepth = plant ? 1.87 : 3.74;
        }

        const box = block(f, u, v, blockDepth, blockWidth, lamp ? 5 : 1, lamp ? 'rail' : 'wall', a);

        if (!box) {
            return;
        }

        if (lamp) {
            glow(f, u, v, 4.521);
        }

        furniture.push({u, v, kind, a, y: land(box.x, box.z), f, body: box});
    };

    for (const x of [-64, -51, -38, -25, -12, 1, 14, 27, 40]) {
        if (x !== 1) {
            furnish(kalininPalaceFrame, x === 40 ? 42 : x, x === 40 ? -16.6 : -13.7, 1);
        }

        if (x < -22) {
            furnish(kalininPalaceFrame, x - 4.81, -14.5, 0);
        }
    }

    for (const x of [-64, -51, -38, -25, -12, 1, 14, 27]) {
        furnish(kalininPalaceFrame, x, -42.33, 1);
    }

    for (const z of [-3.6, 4.34, 12.28, 20.22]) {
        furnish(kalininPalaceFrame, -17.9, z, 0, -Math.PI * 0.5);
    }

    for (const s of [-1, 1]) {
        furnish(sergeyKorolyovMonumentFrame, s * 7.474, -11.99, 1);
        furnish(sergeyKorolyovMonumentFrame, s * 7.173, -21.536, 1);
        furnish(sergeyKorolyovMonumentFrame, s * 6.844, -15.149, 0, s * Math.PI * 0.5);
    }

    for (const s of [-1, 1]) {
        furnish(kostinoWoodArchFrame, s * 6.529, 1.458, 1);
        furnish(kostinoPergolaFrame, s * 4.17, 0, 1);

        for (const z of [-24.68, -39.848]) {
            furnish(kostinoWoodArchFrame, s * 3.242, z, 1);
            furnish(kostinoWoodArchFrame, s * 3.869, z - 3, 0, s * Math.PI * 0.5);
        }
    }

    // a narrow continuous hedge with a second layer of petunias
    const plant = (f, u, v, h, k = 0, a = 0, base = 0) => {
        const [x, z] = f.at(u, v);
        registry.add('bed', {x, z, y: land(x, z) + base - 0.095, h, k, a: a + f.a});
    };

    for (const s of [-1, 1]) {
        for (let i = 0; i < 30; i++) {
            const v = 1.657 - 0.722 * i;

            plant(
                kostinoWoodArchFrame,
                s * 3.499,
                v,
                1.149 + 0.074 * Math.sin(i * 1.584),
                0,
                1.482,
            );

            plant(
                kostinoWoodArchFrame,
                s * 3.086,
                v,
                0.627 + 0.048 * Math.sin(i * 1.187),
                1,
                1.735,
            );
        }

        for (let i = 0; i < 18; i++) {
            plant(
                kostinoPergolaFrame,
                s * 2.826,
                -0.743 - i * 1.161,
                0.982,
                i % 3 === 0 ? 1 : 2,
                1.227,
            );
        }
    }

    for (let i = 0; i < 42; i++) {
        const a = (Math.PI * i) / 21;

        if (i % 7 !== 0) {
            plant(centralParkCarouselFrame, 8.627 * Math.sin(a), -8.627 * Math.cos(a), 0.812, 1, a);
        }
    }

    const garden = createSiteFrame(-384, -1396, -0.077);

    for (const u of [-8.251, 0, 7.263]) {
        furnish(garden, u, 0.82, 1);
    }

    for (const u of [-8.24, -3.96, 2.964, 7.024]) {
        furnish(garden, u, 4.27, 2);
    }

    furnish(garden, -5.24, 0.82, 0);
    furnish(garden, 3.54, 0.82, 0);
    furnish(stationEntranceFrames[1], 19.576, 2.931, 1);
    furnish(stationEntranceFrames[1], -12.148, 8.558, 2);
    furnish(stationEntranceFrames[1], 13.36, 8.653, 2);

    for (const u of [-18.19, 16.745]) {
        furnish(bolshevoHallFrame, u, 11.288, 2);
        furnish(bolshevoHallFrame, u + 3.508, 11.128, 1);
    }

    const mill = createSiteFrame(202.892, -3405.118, 1.671);

    for (const d of [-1, 1]) {
        furnish(mill, d * 12.911, 1.73, 1);
        furnish(mill, d * 9.564, 1.763, 0);
        furnish(mill, d * 6.964, 1.711, 2);
    }

    cityData.fixtures = furniture;

    cityData.seating = [
        garden,
        ...stationEntranceFrames,
        bolshevoHallFrame,
        mill,
        sergeyKorolyovMonumentFrame,
    ];

    const stroll = createPromenadeLayout(cityData, 8411);
    stroll(kalininPalaceFrame, -80.611, 82.698, 3.295, 82.952, 4);
    stroll(kalininPalaceFrame, -72.5, -8.4, 42, -7.95, 6);
    stroll(kalininPalaceFrame, -70, -25.72, 31, -21.655, 6);
    stroll(kalininPalaceFrame, -63, -52, 32, -51.913, 5);
    stroll(kalininPalaceFrame, -56.6, -53, -54.1, 25.86, 3);
    stroll(kalininPalaceFrame, -69.43, -52, -68.864, 23.996, 3);
    stroll(kalininPalaceFrame, -11, -54, -9, -18.298, 3);
    stroll(kalininPalaceFrame, 18.632, -58, 18.565, 23.49, 4);
    stroll(cosmonautBenchFrame, -5.85, -3.08, -5.85, -81.82, 5);
    stroll(cosmonautBenchFrame, 7.23, -4.88, 7.23, -81.82, 5);
    stroll(cosmonautBenchFrame, -47, 6.42, -9.8, 6.42, 3);
    stroll(palaceMosaicFrame, -22.77, 3.8, 25.43, 4.417, 3);
    stroll(kostinoPalaceFrame, -13.1, 47.41, 12.4, 47.88, 3);
    stroll(officersClubFrame, -11.1, 44.82, 13.42, 44.719, 3);
    stroll(createSiteFrame(123, -2264, 0.622), -51, -2.14, 56, -0.11, 9);
    stroll(createSiteFrame(-415, -1314, -0.014), -22, 7, 67, 6, 6);
    stroll(kostinoWoodArchFrame, 0.03, 3, 0.2, -39.12, 4);
    stroll(kostinoPergolaFrame, 0.02, 3.91, 0.127, -27.86, 3);
    stroll(kostinoWaveGateFrame, 0.1, 4.58, 0.47, -22, 3);
    stroll(gardenGate, -1.558, 6.072, -1.397, -10.916, 2);

    for (const s of [-1, 1]) {
        stroll(centralParkCarouselFrame, 9.57 * s, -11, 9.58 * s, 11.66, 3);
    }

    stroll(createSiteFrame(-355, -1379, -0.009), -25, -8, 26, -9, 6);

    for (const [id, f] of stationEntranceFrames.entries()) {
        for (const s of [-1, 1]) {
            block(f, s * 4.52, 2.417, 0.392, 0.391, 3.06, 'rail');

            if (id) {
                block(f, s * 13.351, 0.817, 0.726, 0.697, 1.52, 'rail');
            }
        }

        const tx = id ? 8.385 : -7.044;
        const timetable = id ? -8.917 : 6.968;
        block(f, tx, 0.917, 4.35, 1.134, 2.79);

        for (const s of [-1, 1]) {
            block(f, timetable + 1.964 * s, 0.817, 0.134, 0.147, 2.785, 'rail');
        }

        glow(f, 0, 2.731, 2.83);
        glow(f, tx, 1.943, 2.69);
    }

    const shop = cityData.architecture[5813];
    const kiosk = createSiteFrame(shop.x, shop.z, shop.a);

    for (const u of [-3.759, 3.804]) {
        block(kiosk, u, 3.565, 0.672, 0.626, 0.967, 'rail');
        plant(kiosk, u, 3.561, 0.843, 1, 1.452, 0.704);
    }

    glow(kiosk, -4.455, 1.722, 2.417, 0xff_ca_93);
    glow(kiosk, 0.735, 3.324, 2.411, 0xff_dd_9d);
    stroll(bolshevoHallFrame, -19.056, 12.41, 19.41, 12.813, 3);
    stroll(mill, -15.937, 4.273, 17.114, 4.258, 4);
    stroll(stationEntranceFrames[1], -12.623, 4.212, 22.443, 5.697, 6);
    stroll(stationEntranceFrames[0], -11.19, 3.086, 38.402, 3.413, 9);

    for (const s of [-1, 1]) {
        stroll(cityData.victory.f, 2.073 * s, 65, 2.055 * s + 0.342, 207.837, 6);
        stroll(cityData.victory.f, 12.4 * s, 24.13, 5.4 * s, 57.554, 2);
    }

    const college = cityData.architecture[1710];
    stroll(createSiteFrame(college.x, college.z, college.a), -72.81, 50.332, 24.794, 50.365, 8);
};
