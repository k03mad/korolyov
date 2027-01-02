import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {buildersFence, lyceumPosts, nesterenkoGarages, vehicleBays} from './bend-plan.js';
import {registerBrickRows, buildGate} from './brick-rows.js';
import {buildOpenRoof} from './open-roof.js';
import {buildBlueVan, buildRecoveryTruck, buildWaterBarrier} from './work-vehicles.js';

const iron = 0x75_5a_44;
const zinc = 0x90_99_9b;

const buildBarrierLine = ({box, metal, rod, level, ground}, height, points, mesh) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const w = Math.hypot(u - x, v - z);
        const a = Math.atan2(v - z, u - x);

        const count = Math.ceil(w / 2.871);

        const pt = (t, h) => {
            const m = x + (u - x) * t,
                n = z + (v - z) * t;

            return [m, ground(m, n) + h, n];
        };

        for (let j = 0; j <= count; j++) {
            rod(metal, iron, pt(j / count, -0.12), pt(j / count, height + 0.065), 0.071, 0.071, 6);
        }

        if (mesh) {
            level(145);

            for (let j = 0; j < 7; j++) {
                const y = 0.125 + j * 0.17;
                rod(metal, iron, pt(0, y), pt(1, y), 0.012, 0.013, 4);
            }

            const n = Math.ceil(w / 0.201);

            for (let j = 1; j < n; j++) {
                rod(metal, iron, pt(j / n, 0.122), pt(j / n, height - 0.064), 0.011, 0.011, 4);
            }

            level();
            continue;
        }

        const [cx, cy, cz] = pt(0.5, height * 0.461);
        const dy = ground(u, v) - ground(x, z);
        const slope = Math.atan2(dy, w);
        box(metal, zinc, cx, cy, cz, w + 0.014, height + 0.073, 0.055, a, 0, slope);
        level(152);
        const ridges = Math.ceil(w / 0.174);

        if (height > 1.3) {
            for (let j = 0; j < ridges; j++) {
                const t = (j + 0.5) / ridges;
                const [m, y, n] = pt(t, height * 0.476);

                box(
                    metal,
                    0x82_8b_8c,
                    m - Math.sin(a) * 0.039,
                    y,
                    n + Math.cos(a) * 0.039,
                    0.044,
                    height + 0.014,
                    0.049,
                    a,
                );
            }
        } else {
            for (let j = 0; j < 5; j++) {
                const y = 0.135 + j * 0.177;
                rod(metal, 0x76_7e_7e, pt(0, y), pt(1, y), 0.074, 0.069, 5);
            }
        }

        level();
    }
};

export const registerLyceumBend = (block, site, frame, cityData) => {
    block(
        15_207,
        (builder, b) => {
            buildOpenRoof(builder, b);

            for (const [i, [height, points]] of buildersFence.entries()) {
                buildBarrierLine(builder, height, points, i === 1);
            }
        },
        0,
        669,
    );

    registerBrickRows(block);
    const f = frame(...nesterenkoGarages);
    site(frame(...f.at(31.813, 1.14), f.a), buildGate, 346, 5.571);

    const r = cityData.plan.roads[1206];

    const along = (d, offset, turn) => {
        const p = r.at(d, offset);
        return frame(p.x, p.z, p.a + turn);
    };

    for (const [d, offset, type] of lyceumPosts) {
        site(
            along(d, offset, offset < 0 ? Math.PI : 0),
            builder => buildRoadSignGroup(builder, [[0, 0, 0, type]]),
            248,
            4.573,
        );
    }

    for (const [i, [d, offset, angle]] of vehicleBays.entries()) {
        const vehicle = along(d, offset, angle);
        const draw = i === 0 ? buildBlueVan : buildRecoveryTruck;

        site(
            vehicle,
            builder => {
                const t = Math.atan2(builder.ground(0, -1.842) - builder.ground(0, 1.842), 3.684);
                builder.pose(0, builder.ground(0, 0) + 0.017, 0, 0, () => draw(builder), 1, t);
            },
            365,
            5.157,
        );
    }

    site(along(221.452, -5.095, Math.PI * 0.5), buildWaterBarrier, 231, 1.221);
};
