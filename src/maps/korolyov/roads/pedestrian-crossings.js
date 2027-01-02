import {fixture} from '../../../city/furniture/fixtures.js';
import {rect} from '../../../core/planar.js';

// opposite carriageways share a controller. The pair at the shops on Kosmonavtov
// has an offset between crossings to keep the stream moving along the avenue
const phases = new Map([
    [73, 194],
    [103, 180],
    [110, 195],
    [133, 197],
    [347, 181],
    [351, 181],
    [609, 182],
    [613, 182],
    [584, 183],
    [590, 183],
    [678, 184],
    [681, 184],
    [679, 185],
    [680, 185],
    [411, 186],
    [424, 187],
    [447, 188],
    [307, 189],
    [308, 189],
    [666, 190],
]);

const control = (road, d, index) => {
    const item = {d, index};
    road.crossing ??= item;
    (road.controls ??= []).push(item);
};

// the westbound stop line precedes the left turn, the pedestrian crossing follows it
const kaliningradCrossing = (cityData, crossings) => {
    const {plan, land, add, registry, touchRoad, occupied} = cityData;
    const east = plan.roads[848];
    const west = plan.roads[982];
    const after = plan.roads[850];
    const access = plan.roads[866];

    const standard = (r, d, edge, arm = 0, side = 1, verge = 0.709) => {
        const p = r.at(d, (r.half + verge) * edge);
        const b = rect(p.x, p.z, arm ? 0.225 : 0.117, arm ? 0.225 : 0.117, p.a);

        if (touchRoad(b) || occupied(b)) {
            return;
        }

        const base = {...p, side, left: edge !== side, y: land(p.x, p.z) + r.lift(d)};
        add(b, arm ? 8.43 : 3.72, 'rail');

        if (arm) {
            registry.add('signal', {...base, arm, index: 179, phase: 0});
        } else {
            registry.add('zebra', {...base, body: fixture(b, 'cross', base.y)});
        }
    };

    const {d} = east.zebras.find(p => p.d > 242);
    control(east, d, 179);
    control(west, 78.043, 179);
    standard(east, d + 5.865, 1, 5.092);
    standard(east, d - 2.71, -1);
    standard(west, west.crossing.d - 2.71, 1, 7.426);
    standard(after, 3.027, -1);
    standard(after, 3.027, 1);
    // the short frontage lane has its own unsignalled crossing
    const p = {...access.at(107.253), road: access};
    access.zebras = [p];
    crossings.push(p);
    standard(access, 111.581, 1, 0, -1, 0.576);
};

const getLateralOffset = (overhead, item, side) => {
    if (overhead) {
        return 0.083;
    }

    return item === 568 && side > 0 ? 2.104 : 2.71;
};

export const addPedestrianCrossing = (
    cityData,
    crossings,
    road,
    d,
    item,
    {
        yellow = false,
        beaconSide = 0,
        staggered = false,
        stripeStep,
        giveWaySide = 0,
        prioritySide = 0,
    } = {},
) => {
    const {registry, land, add, occupied, touchRoad} = cityData;
    const p = {...road.at(d), road};
    crossings.push(p);
    (road.zebras ??= []).push(p);

    if (item === 128) {
        p.apron = 3;
    }

    if (item === 134) {
        p.skew = 0.441;
    }

    if (
        item === 74 ||
        item === 134 ||
        item === 118 ||
        item === 125 ||
        item === 285 ||
        item === 295
    ) {
        return;
    }

    const index = road.diversion ? 178 : phases.get(item);

    if (index) {
        control(road, d, index);
    }

    const stroiteley = road.id === 2222 && d < 20;

    if (stroiteley || stripeStep) {
        p.stripeStep = stripeStep ?? 0.54;
    }

    const polevoy = road.id === 2185 && item === 650;
    const dzerzhinskogo = road.id === 2161 || (road.id === 1830 && d > 400);
    p.yellow = yellow || index === 182 || polevoy || dzerzhinskogo;
    const both = staggered || (road.oneWay && road.width >= 8 && road.rank > 1);

    for (const edge of road.oneWay && !both ? [1] : [-1, 1]) {
        const side = road.oneWay ? 1 : edge;
        const beacon = polevoy || beaconSide === edge;
        // the corner standard stands between the two zebra crossings at the junction
        const overhead = road.id === 1241 && d < 7 && edge > 0;
        const active = index && edge === side;
        const turnOnly = item === 128 && side < 0;
        const giveWay = (stroiteley && side < 0) || edge === giveWaySide;
        const mainRoad = edge === prioritySide;
        const extraSign = turnOnly || giveWay || mainRoad;
        const priority = Boolean(active) && !road.diversion && item !== 133;
        const arm = priority && road.oneWay ? road.half + 0.831 : 0;
        let post;

        if (overhead) {
            post = 0.221;
        } else {
            post = active ? 0.214 : 0.154;
        }

        const gate = road.id === 330 && d > 716 && d < 720 && edge < 0;
        const kitchen = road.id === 326 && Math.abs(d - 72.45) < 0.5 && side > 0;

        let shifts;

        if (kitchen) {
            shifts = [7.527];
        } else if (gate) {
            shifts = [6.228];
        } else if (item === 228 && side < 0) {
            shifts = [8.643];
        } else {
            shifts = active
                ? [2.71, 3.546, 2.218, -2.631, -3.18]
                : [getLateralOffset(overhead, item, side)];
        }

        for (const delta of shifts) {
            let margin;

            if (item === 228 && side < 0) {
                margin = 5.018;
            } else if (turnOnly) {
                margin = road.layBy(d - delta * side, edge) + 0.633;
            } else if (item === 568 && side > 0) {
                margin = 0.597;
            } else {
                margin = item === 158 && edge > 0 ? 0.533 : 0;
            }

            // the forest zebra starts on a new road ID, the posts stand on the incoming link
            const approach = road.id === 861 && d < 1 ? cityData.plan.roads[59] : road;
            const station = approach === road ? d : approach.length;

            const marker = approach.at(
                station - delta * (staggered ? edge : side),
                edge * (road.half + 0.709 + margin),
            );

            if (!active && !overhead && !turnOnly) {
                // a sign in front of the lantern can hide red and green from the driver
                let mast;

                registry.around(marker.x, marker.z, 7.36, 'signal', (b, gap) => {
                    if (
                        b.entry?.road === road &&
                        b.side === side &&
                        (gap < 3.51 ** 2 || (marker.d - b.d) * side < 0)
                    ) {
                        mast = b;
                    }
                });

                if (mast) {
                    mast.mounted = true;
                    break;
                }
            }

            const b = rect(marker.x, marker.z, post, post, marker.a);

            if (touchRoad(b) || occupied(b)) {
                continue;
            }

            let poleHeight;

            if (arm) {
                poleHeight = 8.633;
            } else if (overhead) {
                poleHeight = 7.46;
            } else if (active) {
                poleHeight = 5.41;
            } else {
                poleHeight = extraSign ? 4.728 : 3.8;

                if (beacon) {
                    poleHeight = 4.986;
                }
            }

            add(b, poleHeight, 'rail');

            const base = {
                ...marker,
                side,
                overhead,
                beacon,
                left: edge !== side,
                y: land(marker.x, marker.z) + approach.lift(marker.d),
            };

            if (active) {
                registry.add('signal', {...base, index, phase: 0, priority, arm});
            } else {
                if (extraSign) {
                    base.turnOnly = turnOnly;
                    base.giveWay = giveWay;
                    base.mainRoad = mainRoad;

                    base.body = fixture(b, 'sign', base.y, {
                        a: marker.a + (side < 0 ? Math.PI : 0),
                        half: 0.481,
                        low: turnOnly ? 1.955 : 2.742,
                        high: 4.728,
                        front: 0.099,
                    });
                } else if (!overhead) {
                    base.body = fixture(b, 'cross', base.y);
                }

                registry.add('zebra', base);
            }

            break;
        }
    }
};

export const prepareCrossingMarkings = (cityData, crossings, trafficSigns) => {
    kaliningradCrossing(cityData, crossings);

    for (const signal of trafficSigns) {
        const e = signal.entry;
        // a separate crossing sign already marks the kerb at many signalised junctions
        const signed = (e.road.zebras || []).some(c => Math.abs(c.d - signal.d) < 11.72);

        if (signed) {
            signal.crosswalk = true;

            cityData.registry.around(signal.x, signal.z, 9.34, 'zebra', post => {
                if (!signal.mounted && Math.abs(Math.cos(post.a - signal.a)) > 0.936) {
                    signal.independent = true;
                }
            });
        }

        let at = e.length - (e.to.reach ?? e.to.max + 5.73) - 1.88;

        if (e.road.id === 336) {
            at = e.length - 10.092;
        }

        for (const p of e.road.zebras || []) {
            const d = (p.d - e.start) * e.dir;

            if (d > 8.34 && d < e.length + 0.026 && Math.abs(d - at) < 13.7) {
                at = Math.min(at, d - 5.22);
            }
        }

        if (signal.index === 196 && e.road.id === 521 && e.dir < 0) {
            at = e.length - 24.324;
        }

        e.stopLine = e.start + e.dir * Math.max(3.15, at);
        signal.line = e.stopLine;
    }
};

// lane and priority signs at junctions without traffic lights
export const placeJunctionSigns = cityData => {
    const {plan, land, add, touchRoad, occupied, registry} = cityData;

    const mount = (id, d, side, u, face, low, high) => {
        const road = plan.roads[id];
        const p = road.at(d, side * u);
        const a = p.a + (side < 0 ? Math.PI : 0);
        const b = rect(p.x, p.z, 0.115, 0.115, a);

        if (occupied(b) || touchRoad(b)) {
            return;
        }

        b.layer = road.lift(d);
        const y = land(p.x, p.z) + b.layer;

        const body = fixture(add(b, high, 'rail'), 'sign', y, {
            a,
            half: 0.511,
            low,
            high,
            front: 0.066,
        });

        registry.add('direction', {...p, a, y, body, face, high});
    };

    mount(plan.stationGateLane, 18.154, 1, 3.574, 'giveWay', 2.241, 3.257);
    mount(1231, 718.493, 1, 5.981, 'giveWay', 2.241, 3.257);
    mount(1283, 11.44, -1, 3.733, 'giveWay', 2.241, 3.257);
    mount(1282, 6.46, -1, 3.678, 'giveWay', 2.241, 3.257);
    mount(1288, 7.52, -1, 3.713, 'giveWay', 2.241, 3.257);
    mount(1280, 123.651, 1, 3.683, 'giveWay', 2.241, 3.257);
    mount(1283, 122.219, 1, 5.553, 'giveWay', 2.241, 3.257);
    mount(2151, 6.744, -1, 3.257, 'giveWay', 2.241, 3.257);
    mount(2252, 6.713, -1, 3.379, 'giveWay', 2.241, 3.257);
    mount(2145, 85.517, 1, 3.718, 'giveWay', 2.241, 3.257);
    mount(622, 9.295, -1, 4.865, 'giveWay', 2.241, 3.257);
    mount(633, 47.214, 1, 8.382, 'deadRight', 2.174, 4.131);
    mount(636, 2.447, -1, 10.214, 'priority', 2.236, 3.352);
    mount(634, 53.263, 1, 8.48, 'splitThree', 2.347, 3.365);
};
