import {rect} from '../../../core/planar.js';

// use the same roadside stations for the sloped beams and their collision boxes
export const addVergeGuardrail = (cityData, id, start, end, offset, lastOffset = offset) => {
    const road = cityData.plan.roads[id];
    const steps = Math.ceil((end - start) / 4.59);
    const point = (d, u) => ({...road.at(d, u), u, lift: road.lift(d)});
    let p = point(start, offset);

    for (let i = 1; i <= steps; i++) {
        const d = start + ((end - start) * i) / steps;
        const q = point(d, offset + ((lastOffset - offset) * i) / steps);
        const x = (p.x + q.x) * 0.5;
        const z = (p.z + q.z) * 0.5;
        const a = Math.atan2(q.x - p.x, p.z - q.z);
        const len = Math.hypot(q.x - p.x, q.z - p.z);
        const beam = rect(x, z, 0.162, len + 0.067, a);
        const first = cityData.land(p.x, p.z) + p.lift;
        const last = cityData.land(q.x, q.z) + q.lift;
        beam.layer = (p.lift + q.lift) * 0.5;
        cityData.add(beam, 0.739, 'rail');

        if (road.retaining) {
            road.retaining.push({p, q});

            if (beam.layer > 1.82) {
                const wall = rect(x, z, 0.264, len + 0.149, a);
                wall.layer = -2.292;
                wall.below = true;
                cityData.add(wall, beam.layer, 'wall');
            }
        }

        cityData.registry.add('barrier', {
            x,
            z,
            a,
            c: beam.c,
            s: beam.s,
            len,
            side: Math.sign(offset),
            y: (first + last) * 0.5,
            pitch: Math.atan2(last - first, len),
        });

        p = q;
    }
};
