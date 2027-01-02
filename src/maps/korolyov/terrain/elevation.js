import reliefData from '../../../../assets/maps/korolyov/relief.txt';
import {createSpatialBuckets} from '../../../city/roads/network.js';
import {clamp} from '../../../core/planar.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {prepareGreenwayRavineRelief, greenwayBanks} from '../parks/greenway/ravine-terrain.js';
import {terminalFlowerBank} from '../railway/bolshevo/forecourt/bus-terminal-plan.js';
import {marketTerrace} from '../railway/bolshevo/market/terrace-plan.js';
import {
    createChelyuskinskayaBank,
    chelyuskinskayaBankBounds,
} from '../railway/chelyuskinskaya/line.js';
import {bolshevoViaductGrades} from '../roads/bolshevo-viaduct-deck.js';
import {prepareKorolyovRoadNetwork} from '../roads/network-plan.js';
import {garageDeckLift} from '../streets/kalinina/garage-ramp.js';
import {roundCourtBank} from '../streets/kalinina/round-court-plan.js';
import {marksaBank} from '../streets/karla-marksa/north-plan.js';
import {createCourtBank} from '../streets/komitetskaya/residential/verge.js';
import {createKomitetskayaBank} from '../streets/komitetskaya/sports/approach.js';
import {createKorolyova28Bank} from '../streets/prospekt-korolyova/house-28-bank.js';

import {createLocalRelief} from './local-relief.js';
import {levelWaterGrid} from './pond-levels.js';
import {shapeRiverBed, levelPondSurfaces} from './water.js';

const soft = t => {
    if (t <= 0) {
        return 0;
    }

    return t >= 1 ? 1 : t * t * (3 - 2 * t);
};

// the eastern platform exit descends to Chkalovskaya over a slope narrower than a terrain texel
const valentinovkaBank = (x, z) => {
    const along = x - 1701;
    const cross = z + 1232.7 + along * 0.106;
    const profile = soft((cross + 12.02) / 4.2) * soft((15 - cross) / 10.7);
    return 1.062 * profile * soft((78 - Math.abs(along)) / 66);
};

// the low bank on the survey rises under the new courtyards along Kirova
const filmQuarter = (x, z, original) => {
    const u = x - 480,
        v = z + 3119;

    const west = -85 - Math.max(0, v - 57) * 0.243;

    const edge =
        soft((u - west) / 16) * soft((147 - u) / 93) * soft((v + 155) / 123) * soft((362 - v) / 68);

    const terrace = 13.787 + 0.0026 * u + 2.831 * soft((v - 31) / 274);
    return original + (terrace - original) * edge;
};

// the old estate and its two retaining walls stand on the high side of the bend
const lapinoBank = (x, z, ground) => {
    const bank = 344.1 + clamp((-3771 - z) * 0.27, -13, 15) + 3.62 * soft((-3802 - z) / 24);
    const east = soft((bank - x) / 15.653);
    const west = soft((x - 210) / 67);
    const end = soft((z + 3916) / 71) * soft((-3707 - z) / 49);
    const top = 13.22 - 0.0038 * (x - 286) + 0.33 * soft((-3812 - z) / 37);
    return ground + (top - ground) * east * west * end;
};

const curve = (a, b, c, d, t) =>
    b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));

const terrain = () => {
    const {left, top, pitch, width, height, unit, rows} = JSON.parse(reliefData);
    const data = Float32Array.from(rows, q => q * unit);
    levelPondSurfaces(data, {left, top, pitch, width, height});
    shapeRiverBed(data, {left, top, pitch, width, height});

    const row = (i, t) => curve(data[i - 1], data[i], data[i + 1], data[i + 2], t);

    return (x, z) => {
        const u = clamp((x - left) / pitch, 1, width - 2.001),
            v = clamp((z - top) / pitch, 1, height - 2.001);

        const i = Math.floor(u),
            j = Math.floor(v),
            k = i + j * width,
            r = u - i;

        const y = curve(
            row(k - width, r),
            row(k, r),
            row(k + width, r),
            row(k + 2 * width, r),
            v - j,
        );

        if (x > 119 && x < 236 && z > -3836 && z < -3722) {
            const platform =
                soft((x - 119) / 23) *
                soft((236 - x) / 48) *
                soft((z + 3836) / 25) *
                soft((-3722 - z) / 21);

            return y + (16.976 - 0.0071 * (x - 158) - y) * platform;
        }

        return x > 315 && x < 627 && z > -3274 && z < -2757 ? filmQuarter(x, z, y) : y;
    };
};

// spans in chainage metres across each crossing on the pinned survey
// approaches extend onto the adjoining ways so the wheels don't catch a seam
const spans = [
    [32, 61, 125],
    [33, 77, 145],
    [36, 148, 220],
    [39, 76, 244],
    [44, 155, 338],
    [280, 34, 132, 7.92, 139],
    [290, 27, 135, 7.92, 139],
    [604, 28, 141],
    [1343, 26, 125],
    [1407, 46, 87, 6.17],
    [1450, 79, 118, 6.17],
    [1456, 21, 79],
    ...bolshevoViaductGrades,
    [731, 0.154, 7.412, 0.709, 8.567],
    [4, 8, 12, 0.87, 38],
    [20, 12, 22, 1.52, 84],
    [21, 11, 21, 1.52, 84],
    [1043, 2, 27.7, 1.127, 42.7],
    [1367, 4, 8, 0.64, 32],
    [1679, 12, 24, 1.17, 51],
    // leave headroom on the banks beneath the Tarasovka bridges
    [1727, 4, 72, 4.112, 78],
    [1728, 4, 75, 4.112, 78],
    [1757, 6, 92, 4.265, 87],
    [1761, 14, 108, 4.265, 87],
    [2627, 2, 6, 0.41, 28],
    [2707, 12, 51, 2.939, 88],
    [2796, 6, 26, 0.99, 49],
    [2851, 6, 17, 0.91, 52],
];

const share = (road, lo, hi, rise = 6.9, approach = 112, departure = approach) => {
    const costs = new Map(),
        queue = [];

    const apply = (r, a, b, up, down = up) => {
        r.slopes ??= [];
        r.slopes.push({a, b, rise, up, down});

        for (const {node, d} of r.crosses) {
            const dist = Math.max(0, a - d, d - b);
            const slope = d > b ? down : up;

            if (dist >= slope || dist / slope >= (costs.get(node)?.ratio ?? Infinity)) {
                continue;
            }

            queue.push(node);
            costs.set(node, {dist, slope, ratio: dist / slope});
        }
    };

    apply(road, lo, Math.min(hi, road.length), approach, departure);

    for (const node of queue) {
        const {dist, slope} = costs.get(node);

        for (const {road: r, d} of node.joins) {
            if (r !== road) {
                apply(r, d + dist, d - dist, slope);
            }
        }
    }
};

const grade = roads => {
    for (const [id, ...p] of spans) {
        share(roads[id], ...p);
    }
};

const slopeAt = (r, d) => {
    if (!r.slopes) {
        return 0;
    }

    let y = 0;

    for (const {a, b, rise, up, down} of r.slopes) {
        const slope = d > b ? down : up;
        const x = Math.max(0, a - d, d - b);

        if (x >= slope) {
            continue;
        }

        const t = x / slope;
        y = Math.max(y, rise * (1 - t * t * (3 - 2 * t)));
    }

    return y;
};

const flat = () => 0;

// both arms of the fork on Kolontsova share the pavement until the splitter island
const createGrade = road => {
    if (!road.slopes) {
        return flat;
    }

    if (road.id === 13 || road.id === 14 || road.id === 19) {
        const joint = road.id === 14 ? 0 : road.length;
        const level = slopeAt(road, joint);

        return d => level + (slopeAt(road, d) - level) * soft((Math.abs(d - joint) - 6.35) / 18.7);
    }

    return d => slopeAt(road, d);
};

const raised = seg => seg.p.lift || seg.q.lift;

export const prepareKorolyovElevation = createStagedTask(function* () {
    const plan = yield* prepareKorolyovRoadNetwork.steps();
    yield;
    const groundLevel = levelWaterGrid(terrain(), [chelyuskinskayaBankBounds]);

    const baseLand = (x, z) => {
        const ground = groundLevel(x, z);
        return x > 210 && x < 366 && z > -3916 && z < -3707 ? lapinoBank(x, z, ground) : ground;
    };

    yield;

    const relief = createLocalRelief([
        {bounds: [1623, -1260, 1779, -1204], offset: valentinovkaBank},
        createKorolyova28Bank(plan.roads),
        createKomitetskayaBank(plan.roads),
        createCourtBank(plan.roads),
        createChelyuskinskayaBank(baseLand),
        greenwayBanks,
        roundCourtBank,
        marksaBank,
        terminalFlowerBank,
        marketTerrace,
    ]);

    const land = (x, z) => baseLand(x, z) + relief.at(x, z);
    yield;
    const valley = yield* prepareGreenwayRavineRelief();
    const parkGround = (x, z) => land(x, z) - valley.depth(x, z);
    yield;
    const high = createSpatialBuckets(43);
    grade(plan.roads);

    for (const road of plan.roads) {
        if (road.id % 328 === 0) {
            yield;
        }

        road.lift = createGrade(road);

        road.alt = d => {
            const p = road.at(d);
            return land(p.x, p.z) + road.lift(p.d);
        };

        for (const p of road.rows) {
            p.lift = road.lift(p.d);
            p.y = land(p.x, p.z) + p.lift;
        }
    }

    yield;

    for (const seg of plan.segments) {
        const {p, q, path} = seg;

        if (p.lift < 0.0001 && q.lift < 0.0001) {
            continue;
        }

        const margin = path.half + 2.6;

        high.add(
            seg,
            (p.x + q.x) * 0.5,
            (p.z + q.z) * 0.5,
            margin + 0.5 * Math.abs(seg.x),
            margin + 0.5 * Math.abs(seg.z),
        );
    }

    const nearRamp = point => high.at(point.x, point.z).some(candidate => raised(candidate));

    // a parallel service lane can run close to the foot of a ramp
    for (const seg of plan.segments) {
        const {p, q} = seg;

        if (p.lift || q.lift) {
            continue;
        }

        if (nearRamp(p) || nearRamp(q)) {
            const margin = seg.path.half + 2.6;

            high.add(
                seg,
                (p.x + q.x) * 0.5,
                (p.z + q.z) * 0.5,
                margin + 0.5 * Math.abs(seg.x),
                margin + 0.5 * Math.abs(seg.z),
            );
        }
    }

    const height = (x, z, y) => {
        const base = land(x, z),
            cut = valley.depth(x, z);

        let target = base - cut + garageDeckLift(x, z, (y ?? base) - base);
        let cost = Infinity;

        for (const seg of high.at(x, z)) {
            const dx = x - seg.p.x,
                dz = z - seg.p.z;

            const t = clamp(dx * seg.rx + dz * seg.rz, 0, seg.l);
            const gap = (dx - t * seg.rx) ** 2 + (dz - t * seg.rz) ** 2;

            if (
                gap >= cost ||
                gap > ((seg.path.halfAt?.(seg.p.d + t) ?? seg.path.half) + 1.94) ** 2
            ) {
                continue;
            }

            const lift = seg.path.lift(seg.p.d + t);

            if (
                y !== null &&
                y !== undefined &&
                ((lift + cut > 1.82 && y < base - cut + (cut + lift) * 0.48) ||
                    (y > base + 1.79 && lift < (y - base) * 0.46))
            ) {
                continue;
            }

            target = base + lift;
            cost = gap;
        }

        return target;
    };

    return {plan, baseLand, relief, land, height, valley, parkGround};
});
