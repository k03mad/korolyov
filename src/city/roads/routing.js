// transition rules belong to the incoming lane group, so two routes entering
// the same intersection can have different legal ways to leave it
const graphs = new WeakMap();

const crossing = (entry, exit) => {
    const at = entry.to;

    if (at === exit.from) {
        return [];
    }

    const q = [{node: at, path: []}],
        seen = new Set([at]);

    // the traffic solver takes one continuous turn. Keep the actual road
    // segments through the junction for painting the same turn on the map
    for (const {node, path} of q) {
        for (const edge of node.edges) {
            if (edge.wrongWay || seen.has(edge.to)) {
                continue;
            }

            if (
                edge.to === exit.from &&
                (edge.across === exit || (at.joint && edge.to.joint === at.joint))
            ) {
                return [...path, edge];
            }

            if (at.joint && edge.to.joint === at.joint) {
                seen.add(edge.to);
                q.push({node: edge.to, path: [...path, edge]});
            }
        }
    }
};

const topology = plan => {
    const cached = graphs.get(plan);

    if (cached) {
        return cached;
    }

    const states = [...plan.links];
    const aliases = new Map();
    const previous = [];
    const sources = [];
    const weights = [];
    const head = Array.from({length: states.length}, () => -1);

    const join = (source, target, price = 0) => {
        previous.push(head[target]);
        head[target] = sources.length;
        sources.push(source);
        weights.push(price);
    };

    for (const edge of plan.links) {
        if (edge.wrongWay) {
            continue;
        }

        if (!edge.moves) {
            for (const next of edge.to.edges) {
                if (next.wrongWay) {
                    continue;
                }

                const reversal = next === edge.reverse && edge.to.edges.length > 1;
                let reversalPenalty;

                if (reversal) {
                    reversalPenalty = edge.road.local ? 97 : 686;
                } else {
                    reversalPenalty = 0;
                }

                join(edge.ordinal, next.ordinal, reversalPenalty);
            }

            continue;
        }

        for (const [exit, lanes] of edge.moves) {
            if (exit.wrongWay || !lanes.some(n => n >= 0)) {
                continue;
            }

            const path = crossing(edge, exit);

            if (!path) {
                continue;
            }

            let source = edge.ordinal;

            // retain the approach through both carriageways. The intermediate
            // states may end at a pin inside the junction, as on any other road
            for (const section of path) {
                const id = states.length;
                states.push(section);
                head.push(-1);

                if (!aliases.has(section)) {
                    aliases.set(section, []);
                }

                aliases.get(section).push(id);
                join(source, id);
                source = id;
            }

            join(source, exit.ordinal);
        }
    }

    const graph = {
        states,
        aliases,
        head: Int32Array.from(head),
        sources: Int32Array.from(sources),
        previous: Int32Array.from(previous),
        weights: Int16Array.from(weights),
    };

    graphs.set(plan, graph);
    return graph;
};

// a way can pass the same point twice, for example on a loop around a courtyard
export const getRouteSpan = (a, b) =>
    a.node.edges.find(e => e.road === a.road && e.start === a.d && e.end === b.d);

// grow a reverse tree only as far as the two approaches to the current position
export const buildRouteTree = (plan, end, a, b) => {
    const {states, aliases, head, sources, previous, weights} = topology(plan);
    const n = states.length;
    const dist = new Float64Array(n).fill(Infinity);
    const cost = new Float64Array(n).fill(Infinity);
    const link = new Int32Array(n);
    const heap = new Int32Array(n + 1);
    const index = new Int32Array(n);
    let size = 0;

    const less = (lessAngle, lessB) =>
        cost[lessAngle] < cost[lessB] || (cost[lessAngle] === cost[lessB] && lessAngle < lessB);

    const put = k => {
        let h = index[k] || ++size;

        while (h > 1) {
            const parent = Math.floor(h / 2);
            const p = heap[parent];

            if (!less(k, p)) {
                break;
            }

            heap[h] = p;
            index[p] = h;
            h = parent;
        }

        heap[h] = k;
        index[k] = h;
    };

    const take = () => {
        if (!size) {
            return;
        }

        const k = heap[1],
            last = heap[size--];

        index[k] = -1;

        if (!size) {
            return k;
        }

        let h = 1;

        while (h * 2 <= size) {
            let j = h * 2;

            if (j < size && less(heap[j + 1], heap[j])) {
                j++;
            }

            const child = heap[j];

            if (!less(child, last)) {
                break;
            }

            heap[h] = child;
            index[child] = h;
            h = j;
        }

        heap[h] = last;
        index[last] = h;
        return k;
    };

    const relax = (k, l, price, next) => {
        for (let i = head[k]; i !== -1; i = previous[i]) {
            const other = sources[i],
                value = price + weights[i];

            if (value >= cost[other]) {
                continue;
            }

            cost[other] = value;
            dist[other] = l;
            link[other] = next;
            put(other);
        }
    };

    const last = getRouteSpan(a, b);

    const finish = k => {
        if (cost[k] === 0) {
            return;
        }

        dist[k] = 0;
        cost[k] = 0;
        link[k] = -1;
        put(k);
    };

    for (const edge of [last, last.reverse]) {
        const length = Math.abs(end.d - edge.start);

        if (length < 0.0001) {
            for (const arm of edge.from.edges) {
                const incoming = arm.reverse;

                if (incoming.wrongWay) {
                    continue;
                }

                finish(incoming.ordinal);

                for (const k of aliases.get(incoming) || []) {
                    finish(k);
                }
            }

            continue;
        }

        if (edge.wrongWay) {
            continue;
        }

        const price = length * (edge.road.cost || 1);
        const stop = edge === last ? -2 : -3;
        relax(edge.ordinal, length, price, stop);

        for (const k of aliases.get(edge) || []) {
            relax(k, length, price, stop);
        }
    }

    const unsettled = ordinal => ordinal >= 0 && index[ordinal] >= 0;

    const start = (road, d, startAngle, startB) => {
        const edge = getRouteSpan(startAngle, startB);

        const left = edge.reverse.wrongWay ? -1 : edge.reverse.ordinal,
            right = edge.ordinal;

        while (unsettled(left) || unsettled(right)) {
            const k = take();

            if (k === undefined) {
                break;
            }

            const e = states[k];
            relax(k, dist[k] + e.length, cost[k] + e.length * (e.road.cost || 1), k);
        }

        const unit = road.cost || 1;
        const l = left < 0 ? Infinity : cost[left] + (d - startAngle.d) * unit;
        const r = cost[right] + (startB.d - d) * unit;

        if (!Number.isFinite(Math.min(l, r))) {
            return null;
        }

        const k = l <= r ? left : right;
        const first = states[k].end;
        return {first, length: Math.abs(first - d) + dist[k], next: link[k], edge: states[k]};
    };

    const trace = (initialIndex, push) => {
        let k = initialIndex;

        while (k >= 0) {
            const edge = states[k];
            push(edge.road, edge.start, edge.end, edge, k >= plan.links.length);
            k = link[k];
        }

        if (k !== -1) {
            push(end.road, k === -2 ? last.start : last.end, end.d, k === -2 ? last : last.reverse);
        }
    };

    return {start, trace};
};
