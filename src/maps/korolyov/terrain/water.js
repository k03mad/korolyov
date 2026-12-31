import townData from '../../../../assets/maps/korolyov/town.txt';
import {clamp} from '../../../core/planar.js';
import {getStreetDetails, getOrAddStreetNameIndex} from '../data/street-details.js';
import {northernCanalBeds} from '../parks/greenway/north-channel.js';
import {addRybkhozBackwaters} from '../parks/klyazma/rybkhoz.js';
import {addSmallPonds} from '../parks/pond-paths.js';
import {addTorfyankaSand} from '../parks/torfyanka-plan.js';

let survey;

export const getKorolyovSurveyData = () => {
    if (survey) {
        return survey;
    }

    survey = JSON.parse(townData);
    survey.outside.push(1447);
    addRybkhozBackwaters(survey.zones);
    addSmallPonds(survey.zones);
    addTorfyankaSand(survey.zones);

    // small clearing below Ozyornaya on the north-west shore of the Oboldino pond
    survey.zones.push([
        5,
        [24_921, 25_696, 24_965, 25_588, 25_021, 25_543, 25_077, 25_555, 24_982, 25_682],
    ]);

    for (const bed of northernCanalBeds) {
        survey.zones.push([0, bed]);
    }

    // at Volna the paved apron ends at the rear wall, before the dirt track
    survey.volnaParcel = [...survey.zones[881][1]];

    survey.zones[881][1].splice(
        4,
        10,
        -23_226,
        -7033,
        -23_237,
        -7090,
        -23_687,
        -8344,
        -23_874,
        -8882,
        -24_197,
        -9781,
        -24_279,
        -10_023,
        -24_378,
        -10_342,
        -24_471,
        -10_676,
        -24_508,
        -10_844,
        -24_545,
        -11_047,
        -24_561,
        -11_209,
    );

    // the west bank runs just inside the boardwalk on Trofimova
    survey.zones[1195][1].splice(0, 4, -19_581, -29_288, -18_821, -30_304);
    // low spits on the industrial shore stay under the shallows in summer
    const samarovskoe = survey.zones[47][1];

    samarovskoe.splice(
        samarovskoe.indexOf(14_077) + 1,
        24,
        114,
        14_192,
        65,
        14_327,
        23,
        14_411,
        -81,
        14_554,
        -173,
        14_666,
    );

    // the small backwater upstream of the Lyubimovka dyke ends before the channel
    survey.zones[1299][1].splice(0, 6, -10_608, -43_166, -10_649, -43_163);
    survey.zones[1299][1].splice(-4, 4, -10_537, -43_142);

    // follow the bend above the footpath outside the dachas on the Klyazma
    const bend = survey.corridors[219][1];

    bend.splice(
        bend.indexOf(6517),
        6,
        6183,
        -42_964,
        6701,
        -42_956,
        6903,
        -42_941,
        7168,
        -42_836,
        7362,
        -42_704,
        7447,
        -42_530,
    );

    const {houses, tracks} = getStreetDetails().approaches;

    for (const [id, path] of tracks) {
        const xy = survey.rails[id][1];

        if (xy[0] === path[0] && xy[1] === path[1]) {
            survey.rails[id][1] = path;
        } else {
            xy.push(...path.slice(2));
        }
    }

    for (const [type, levels, label, ...rest] of houses) {
        survey.outside.push(survey.structures.length);

        survey.structures.push([
            type,
            levels,
            getOrAddStreetNameIndex(survey.streets, label),
            ...rest,
        ]);
    }

    return survey;
};

export const getWaterChannelWidth = (kind, name) => {
    if (kind === 1) {
        return name === 'canal' ? 6 : 3.26;
    }

    if (name === 'Клязьма') {
        return 14.8;
    }

    return name === 'Уча' ? 12.6 : 9.1;
};

// the sources and the outlet of the Yauza are separated by the upper marsh
const riverGrades = {
    Яуза: [12.431, 0.000098],
    Уча: [8.072, 0.000213],
    Клязьма: [11.354, 0.000237],
};

export const forEachRiverSample = visit => {
    const streams = getKorolyovSurveyData().corridors.filter(([type]) => type === 7);

    // the centre lines stop before the last meanders in the downstream bank polygons
    const extend = (id, knots) => {
        const [, points, name] = getKorolyovSurveyData().corridors[id];
        streams.push([7, [...points.slice(-2), ...knots.flat().map(n => n * 10)], name]);
    };

    extend(668, [
        [4750, -2567],
        [4783, -2517],
        [4769, -2453],
        [4801, -2431],
        [4883, -2443],
        [4956, -2394],
        [5068, -2428],
        [5193, -2360],
        [5280, -2450],
    ]);

    extend(14, [
        [4787, -3971],
        [4875, -3948],
        [4870, -3857],
        [4810, -3742],
        [4855, -3651],
        [4909, -3585],
        [4833, -3482],
        [4886, -3405],
        [5000, -3355],
        [5065, -3277],
        [5069, -3168],
        [5092, -3079],
        [5055, -2958],
        [5199, -3032],
        [5245, -2906],
        [5337, -2863],
    ]);

    const ends = new Set(streams.map(([, p]) => p.slice(-2).join()));
    const branch = new Map(streams.map(([, p]) => [p.slice(0, 2).join(), p]));

    for (const [, first, name] of streams) {
        if (ends.has(first.slice(0, 2).join())) {
            continue;
        }

        const [source, fall] = riverGrades[name];
        let chain = 0;

        if (name === 'Яуза' && first[0] < -50_000) {
            chain = 3310;
        }

        if (name === 'Клязьма' && first[0] < -20_000) {
            chain = -1657;
        }

        for (let points = first; points; points = branch.get(points.slice(-2).join())) {
            for (let i = 2; i < points.length; i += 2) {
                const x = points[i - 2] * 0.1,
                    z = points[i - 1] * 0.1;

                const dx = points[i] * 0.1 - x,
                    dz = points[i + 1] * 0.1 - z;

                const length = Math.hypot(dx, dz);

                if (!length) {
                    continue;
                }

                const n = Math.ceil(length / 7);

                for (let k = 0; k <= n; k++) {
                    const t = k / n;
                    visit(x + t * dx, z + t * dz, source - (chain + t * length) * fall, name);
                }

                chain += length;
            }
        }
    }
};

// remove the radar tree canopy from the valley floor, with a continuous downstream fall
export const shapeRiverBed = (cityData, {left, top, pitch, width, height}) => {
    const nearest = new Float32Array(width * height).fill(Infinity);
    const target = new Float32Array(width * height);
    const reach = 227;
    const radius = Math.ceil(reach / pitch);

    forEachRiverSample((u, v, level) => {
        const a = Math.round((u - left) / pitch),
            b = Math.round((v - top) / pitch);

        for (let j = Math.max(0, b - radius); j <= Math.min(height - 1, b + radius); j++) {
            for (let q = Math.max(0, a - radius); q <= Math.min(width - 1, a + radius); q++) {
                const gap = (left + pitch * q - u) ** 2 + (top + pitch * j - v) ** 2;
                const id = j * width + q;

                if (gap < reach * reach && gap < nearest[id]) {
                    nearest[id] = gap;
                    target[id] = level;
                }
            }
        }
    });

    for (let i = 0; i < nearest.length; i++) {
        if (!Number.isFinite(nearest[i])) {
            continue;
        }

        const t = clamp((Math.sqrt(nearest[i]) - 35) / (reach - 35), 0, 1);
        cityData[i] = target[i] + (cityData[i] - target[i]) * t * t * (3 - 2 * t);
    }
};

// streets, trees and water share one elevation grid. Keep the centre of a pond
// level and feather the correction into the streets outside its banks
export const levelPondSurfaces = (grid, {left, top, pitch, width, height}) => {
    const reach = 4.2;
    const limit = reach * reach;
    const closest = new Float32Array(grid.length).fill(limit);
    const target = new Float32Array(grid.length);

    let canalLevel;

    for (const [zoneId, [type, xy]] of getKorolyovSurveyData().zones.entries()) {
        if (type !== 0) {
            continue;
        }

        let x0 = width,
            x1 = 0,
            y0 = height,
            y1 = 0;

        const bank = [];

        for (let i = 0; i < xy.length; i += 2) {
            const x = (xy[i] * 0.1 - left) / pitch,
                y = (xy[i + 1] * 0.1 - top) / pitch;

            bank.push([x, y]);
            x0 = Math.min(x0, x);
            x1 = Math.max(x1, x);
            y0 = Math.min(y0, y);
            y1 = Math.max(y1, y);
        }

        // leave long river reaches and the extensive marshes with their downhill gradient
        if (zoneId !== 176 && Math.max(x1 - x0, y1 - y0) * pitch > 720) {
            continue;
        }

        const floor = [];

        for (const [x, y] of bank) {
            const i = Math.round(x),
                j = Math.round(y);

            if (i >= 0 && i < width && j >= 0 && j < height) {
                floor.push(grid[j * width + i]);
            }
        }

        if (floor.length === 0) {
            continue;
        }

        floor.sort((a, b) => a - b);
        // the fishpond is impounded at the upstream end of the parallel channel
        let level = zoneId === 176 ? 8.354 : floor[Math.floor((floor.length - 1) * 0.243)];

        if (northernCanalBeds.includes(xy)) {
            canalLevel ??= level;
            level = canalLevel;
        }

        const a = Math.max(0, Math.ceil(x0 - reach)),
            b = Math.min(width - 1, Math.floor(x1 + reach));

        const c = Math.max(0, Math.ceil(y0 - reach)),
            d = Math.min(height - 1, Math.floor(y1 + reach));

        for (let y = c; y <= d; y++) {
            for (let x = a; x <= b; x++) {
                const id = y * width + x;

                if (!closest[id]) {
                    continue;
                }

                let inside = false;
                let best = limit;

                for (let i = 0, j = bank.length - 1; i < bank.length; j = i++) {
                    const [u, v] = bank[j],
                        [p, q] = bank[i];

                    const dx = p - u,
                        dy = q - v;

                    if (v > y !== q > y && x < u + (dx * (y - v)) / dy) {
                        inside = !inside;
                    }

                    const t = clamp(((x - u) * dx + (y - v) * dy) / (dx * dx + dy * dy || 1), 0, 1);
                    const dist = (x - u - dx * t) ** 2 + (y - v - dy * t) ** 2;

                    if (dist < best) {
                        best = dist;
                    }
                }

                if (inside) {
                    best = 0;
                }

                if (best >= closest[id]) {
                    continue;
                }

                closest[id] = best;
                target[id] = level;
            }
        }
    }

    for (let i = 0; i < grid.length; i++) {
        if (closest[i] >= limit) {
            continue;
        }

        const t = clamp((Math.sqrt(closest[i]) - 1.47) / (reach - 1.47), 0, 1);
        grid[i] = target[i] + (grid[i] - target[i]) * t * t * (3 - 2 * t);
    }
};
