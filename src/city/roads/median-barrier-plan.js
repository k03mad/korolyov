import {rect} from '../../core/planar.js';
import {fixture} from '../furniture/fixtures.js';

// on a narrow median both the steel and its collision surface follow the gap
// between the running lanes, even if the painted shoulders overlap
export const prepareMedianBarrier = (cityData, id, opposite, start, end, heads = 3) => {
    const {plan, add, registry, land} = cityData;
    const road = plan.roads[id];
    const other = plan.roads[opposite];

    const at = d => {
        const a = road.at(d);
        const b = plan.closest(a.x, a.z, r => r === other);
        const u = road.half + (-b.r - road.half - other.half) * 0.5;
        return road.at(d, -u);
    };

    const n = Math.ceil((end - start) / 2.143);
    const points = [];

    for (let i = 0; i <= n; i++) {
        const p = at(start + ((end - start) * i) / n);

        if (i) {
            const o = points.at(-1);
            const dx = p.x - o.x;
            const dz = p.z - o.z;

            const box = rect(
                (p.x + o.x) * 0.5,
                (p.z + o.z) * 0.5,
                0.293,
                Math.hypot(dx, dz) + 0.022,
                Math.atan2(dx, -dz),
            );

            box.site = true;
            add(box, 0.791, 'rail');
        }

        points.push(p);
    }

    (cityData.dividers ??= []).push(points);

    for (const s of [-1, 1]) {
        if (!(heads & (s === 1 ? 2 : 1))) {
            continue;
        }

        const {x, z, a} = at(s > 0 ? end + 0.616 : start - 0.616);
        const y = land(x, z);
        const angle = a + (s === 1 ? Math.PI : 0);
        const b = add(rect(x, z, 0.113, 0.113, angle), 3.374, 'rail');

        const body = fixture(b, 'sign', y, {
            a: angle,
            half: 0.412,
            low: 2.552,
            high: 3.376,
            front: 0.09,
        });

        registry.add('street', {
            x,
            z,
            y,
            a: angle,
            c: Math.cos(angle),
            s: Math.sin(angle),
            side: 1,
            code: 'sign',
            k: 0,
            body,
            keep: true,
        });
    }
};
