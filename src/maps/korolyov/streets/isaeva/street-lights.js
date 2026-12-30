import {siteLamp} from '../../../../city/furniture/fixture-parts.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../kaliningradskaya/courtyard-lighting.js';

import {isaevaSouthLights, getIsaevaApproachRail} from './station-square-plan.js';

const iron = 0x5e_65_68;
const zinc = 0xb3_b6_b3;
const grey = 0x95_9c_9c;

const uv = (pt, u, v) => [...pt, u, v];

const verge = (builder, points) => {
    const {f, ground, rod} = builder;

    const edging = points.map((q, i) => {
        const a = points[Math.max(0, i - 1)],
            b = points[Math.min(i + 1, points.length - 1)];

        const d = Math.hypot(b.x - a.x, b.z - a.z);

        const at = (u, h) => {
            const x = q.x - f.x + (u * (b.z - a.z)) / d,
                z = q.z - f.z - (u * (b.x - a.x)) / d;

            return [x, ground(x, z) + h, z];
        };

        const width = i > 32 && i < 47 ? 1.797 : 1.291;
        return {base: at(-0.147, 0.101), edge: at(width, 0.127), rim: at(width, 0.124)};
    });

    const color = 0x82_9c_41;

    for (let i = 1; i < edging.length; i++) {
        const a = edging[i - 1],
            b = edging[i];

        builder.skin(builder.concrete || builder.matte, color, [
            [uv(a.base, i * 0.517, 0), uv(b.base, (i + 1) * 0.517, 0)],
            [uv(a.edge, i * 0.517, 0.718), uv(b.edge, (i + 1) * 0.517, 0.718)],
        ]);

        rod(builder.matte, 0x93_86_72, a.rim, b.rim, 0.124, 0.152);
    }
};

export const buildIsaevaStreetLights = builder => {
    const {f, ground, metal, matte, light, lamp, box, rod, level} = builder;
    const fixtures = isaevaSouthLights.map(([x, z, a]) => [x - f.x, z - f.z, a]);

    for (const [i, t] of fixtures.entries()) {
        if (i < 3) {
            buildCourtyardLightMast(builder, i + 2, t);
        } else {
            const [x, z, a] = t;

            siteLamp(builder, x, z, a + Math.PI * 0.5, {heads: 2, reach: 1.76, bulb: 0.77}, () =>
                builder.pose(x, ground(x, z), z, a, () => {
                    builder.drum(metal, grey, 0, 4.483, 0, 0.136, 9.174, 0.076, 9);
                    builder.drum(matte, grey, 0, 0.469, 0, 0.225, 1.368, 0.178, 9);

                    for (const y of [2.358, 4.591, 6.677, 8.392]) {
                        builder.drum(metal, iron, 0, y, 0, 0.15, 0.077, 0.15, 9);
                    }

                    for (const shift of [-1, 1]) {
                        const reach = i === 4 ? 1 : shift;
                        const d = i === 3 ? shift * 0.941 : shift * 0.597;
                        const u = reach;
                        const extra = i === 3 ? 1.063 : 0.745;

                        const pts = [
                            [0, 8.386, 0],
                            [d * 0.231, 8.989, 0.369 * u],
                            [d * 0.588, 9.254, 0.969 * u],
                            [d, 9.382, 1.561 * u],
                        ];

                        builder.line(metal, iron, pts, 0.062, 0.059, 6);

                        builder.pose(d, 9.402, 1.561 * u, -Math.atan2(d, u * 1.561), () => {
                            box(metal, iron, 0, 0, 0.135, 0.315, 0.129, 0.711 * extra, 0, -0.077);

                            box(
                                lamp,
                                light(0xff_ef_d7, 0.971),
                                0,
                                -0.046,
                                0.164,
                                0.25,
                                0.082,
                                0.658 * extra,
                                0,
                                -0.077,
                            );
                        });
                    }

                    box(metal, iron, 0, 4.585, 0.142, 0.144, 0.423, 0.291);
                    box(metal, 0xd3_cf_c5, 0, 4.585, 0.254, 0.151, 0.323, 0.078);
                }),
            );
        }

        if (i) {
            buildOverheadLightWire(builder, i - 1, i, 2, i === 5 ? 0.525 : 0.346, fixtures);
        }
    }

    const points = getIsaevaApproachRail(builder.data);
    verge(builder, points);
    const contact = (q, h) => [q.x - f.x, ground(q.x - f.x, q.z - f.z) + h, q.z - f.z];

    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
            b = points[i];

        const first = i <= 2,
            last = i >= points.length - 2;

        const lift = k => Math.min(1, k * 0.5, (points.length - 1 - k) * 0.5);

        const bar = (h, col, w, thick) => {
            const at = k => h + (first || last ? 0.583 * (lift(k) - 1) : 0);
            rod(metal, col, contact(a, at(i - 1)), contact(b, at(i)), w, thick);
        };

        bar(0.668, grey, 0.116, 0.255);
        bar(0.728, zinc, 0.162, 0.065);
        bar(0.602, iron, 0.161, 0.064);
        bar(0.795, zinc, 0.144, 0.058);
        level(238);

        if (i !== points.length - 1) {
            const yaw = Math.atan2(b.z - a.z, b.x - a.x);
            box(metal, iron, ...contact(b, 0.351 * lift(i)), 0.098, 0.718 * lift(i), 0.123, yaw);
            box(metal, grey, ...contact(b, 0.132), 0.181, 0.127, 0.211, yaw);

            if (i % 5 === 1) {
                box(metal, 0xd4_35_2a, ...contact(b, 0.751), 0.077, 0.095, 0.173, yaw);
            }
        }

        level();
    }
};
