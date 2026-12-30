import {stores} from '../../../../city/shops/catalog.js';
import {getShopUnitPlan} from '../../../../city/shops/layout.js';
import {shopEntranceRecords} from '../../data/shop-entrances.js';
import {addCourtyardWalkway} from '../courtyard-layout.js';

// общая таблица для изображения улицы и карты, включая здания с индивидуальной геометрией
export const shopPremisesByBuilding = new Map(shopEntranceRecords);

const limit = (n, min, max) => Math.max(min, Math.min(max, n));
const minSpace = 4.43;

const preferredWidth = (key, n) => {
    const type = stores[key].room;
    const spread = ((n * 341 + 7) % 31) * 0.061;

    if (type === 16 || type === 25) {
        return 15.341 + spread;
    }

    if (type === 17 || type === 3) {
        return 11.214 + spread;
    }

    if (type === 24 || type === 29) {
        return 5.716 + spread;
    }

    return 7.279 + spread;
};

const open = (cityData, x, z) => cityData.at(x, z) && !cityData.houseAt(x, z, 0.117);

// разбиваем контур на свободные отрезки, в том числе по обе стороны от крытых проездов
const segments = (b, data, sides) => {
    const runs = [];

    for (const [index, side] of sides.entries()) {
        if (side.gap || side.l < minSpace || b.height - side.base < 2.642) {
            continue;
        }

        const {x, z, a, l} = side,
            c = Math.cos(a),
            s = Math.sin(a);

        const n = Math.max(5, Math.ceil(l / 1.023)),
            step = l / n;

        let first = -1;

        for (let i = 0; i <= n; i++) {
            const u = (i + 0.5) * step - l * 0.5;
            const px = x + c * u;
            const pz = z + s * u;

            const ok =
                i < n &&
                open(data, px - 0.85 * s, pz + 0.85 * c) &&
                open(data, px - 1.621 * s, pz + 1.621 * c);

            if (ok) {
                if (first < 0) {
                    first = i;
                }

                continue;
            }

            if (first < 0) {
                continue;
            }

            const lo = step * first - l * 0.5 + 0.022;
            const hi = step * i - l * 0.5 - 0.022;

            if (hi - lo >= minSpace) {
                runs.push({side, index, c, s, lo, hi, items: []});
            }

            first = -1;
        }
    }

    return runs;
};

const choices = (runs, [key, x, z, preferred = -1, flags = 0], n) => {
    const localChoices = [];

    for (const run of runs) {
        const {side, c, s, lo, hi} = run;
        const fixed = preferred === run.index;
        const u = x === null || x === undefined ? 0 : (x - side.x) * c + (z - side.z) * s;

        const gap =
            x === null || x === undefined ? 0 : Math.abs((z - side.z) * c - (x - side.x) * s);

        const over = Math.max(lo - u, 0, u - hi);
        const access = limit(side.near, 0, 42);

        const cost =
            Math.hypot(gap, over) +
            over * 0.452 +
            access * 0.079 -
            (side.front ? 1.57 : 0) -
            side.rank * 0.51 +
            (side.angled ? 0.476 : 0) -
            (fixed ? 200 : 0) +
            Math.max(0, 7.27 - hi + lo) * 0.888 +
            (side.near < 1.71 ? 3 : 0);

        localChoices.push({run, cost, target: limit(u, lo, hi)});
    }

    localChoices.sort((a, b) => a.cost - b.cost);
    return {key, n, flags, choices: localChoices, span: preferredWidth(key, n)};
};

const plan = run => {
    const {items, hi, lo, side} = run;

    const room = hi - lo,
        want = items.reduce((sum, e) => sum + e.span, 0);

    const k = Math.min(1, (room - items.length * minSpace) / (want - items.length * minSpace));
    const floor = Math.max(2.513, (run.b.height - 0.376) / run.b.levels);

    const h = limit(
        Math.min(run.b.height - 0.128, Math.min(4.541, floor + 0.239)) - side.base,
        2.715,
        4.469,
    );

    items.sort((a, b) => a.u - b.u || b.span - a.span);
    let right = hi;

    for (let i = items.length - 1; i >= 0; i--) {
        const e = items[i];
        e.w = minSpace + (e.span - minSpace) * k;
        e.limit = right - e.w * 0.5;
        right -= e.w;
    }

    side.shops ??= {items: [], partial: true, h};
    const row = side.shops;
    let left = lo;

    for (const {key, u, w, n, limit: max, flags} of items) {
        // выбираем положение двери до прокладки тропинки, сохраняя порядок соседних вывесок
        let best,
            cost = Infinity;

        for (let j = 0; j < 5; j++) {
            const seed = n + j;
            const offset = getShopUnitPlan(key, w, seed).door;
            const x = limit(u - offset, left + w * 0.5, max);
            const penalty = Math.abs(x + offset - u) + Math.abs(x - u) * 0.151 + j * 0.266;

            if (penalty < cost) {
                best = {key, n: seed, x, w, door: x + offset, flags};
                cost = penalty;
            }
        }

        left = best.x + w * 0.5;
        row.items.push(best);
    }
};

const approach = (b, cityData, side, unit) => {
    const {x, z, a, reach = 3.12} = side,
        c = Math.cos(a),
        s = Math.sin(a);

    const px = x + c * unit.door,
        pz = z + s * unit.door;

    unit.y = cityData.land(px - 0.357 * s, pz + 0.357 * c) - b.y;
    let d = 1.041;
    const end = limit(reach + 0.55, 1.53, 12.84);

    while (d + 0.62 < end) {
        const next = d + 0.62,
            u = px - s * next,
            v = pz + c * next;

        if (!open(cityData, u, v) || cityData.street(u, v)) {
            break;
        }

        d = next;
    }

    const apron = Math.min(d, 2.646),
        half = apron * 0.5,
        span = unit.w * 0.5;

    const u = x - s * half + c * unit.x,
        v = z + c * half + s * unit.x;

    addCourtyardWalkway(
        cityData,
        u - c * span,
        v - s * span,
        u + c * span,
        v + s * span,
        half + 0.126,
        0,
    );

    if (d > apron + 0.641) {
        addCourtyardWalkway(
            cityData,
            px - s * apron,
            pz + c * apron,
            px - s * d,
            pz + c * d,
            1.012,
            1,
        );
    }

    unit.space = d;
};

export const registerShopPremises = (building, data, sides, shops) => {
    const runs = segments(building, data, sides);
    const seed = Math.floor(building.seed * 5571) + building.id * 17;
    const pending = shops.map((entry, i) => choices(runs, entry, seed + i * 13));
    pending.sort((a, b) => b.span - a.span);

    for (const {choices: pendingChoices, span, key, n, flags} of pending) {
        const best = pendingChoices.find(
            ({run: r}) => r.hi - r.lo >= (r.items.length + 1) * minSpace,
        );

        if (!best) {
            continue;
        }

        best.run.items.push({key, n, span, flags, u: best.target});
    }

    for (const r of runs) {
        if (r.items.length > 0) {
            r.b = building;
            plan(r);
        }
    }

    for (const side of sides) {
        if (!side.shops?.partial) {
            continue;
        }

        for (const unit of side.shops.items) {
            approach(building, data, side, unit);
        }
    }
};
