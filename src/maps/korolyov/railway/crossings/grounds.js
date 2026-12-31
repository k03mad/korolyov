import {rect, random} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {rasterizeLandPolygon} from '../../terrain/rasterization.js';
import {leonidovkaFrame} from '../footbridges/leonidovka-plan.js';

// positions are in the frame of the crossing, positive Z toward the first approach
const sites = [
    {
        groves: [
            [12, -121, 62, -8, 97],
            [22, 20, 76, 108, 67],
            [-67, -131, -12, -27, 62],
            [-66, 36, -14, 98, 37],
            [17, 11, 28, 21, 6],
        ],
        rows: [
            [8, -20, 11, -119, 5.3, 14],
            [-9, -39, -18, -154, 6.52, 13],
            [-9, 18, -7, 34, 4.663, 15],
            [17, 64, 5, 142, 6.89, 12],
        ],
        paving: [
            [-32, 4, -13, 15, 6],
            [-20, 19, -9, 36, 6],
            [-33, -18, -5, -3, 6],
        ],
        fencing: [
            [-13.27, 18, -10.62, 46, 2.095, 2],
            [-13.27, 18, -27.1, 13.63, 2.12, 2],
            [-17, 4, -53, 18.3, 2.391, 3, 0x78_77_77],
            [-9, -44, -14, -103, 1.576, 3, 0x64_80_65],
            [9, -29, 12, -114, 2.178, 3, 0x6a_71_60],
        ],
    },
    {
        groves: [
            [13, -119, 75, -23, 76],
            [-62, -181, -15, -28, 96],
            [19, 12, 100, 66, 92],
            [-51, 58, -16, 112, 29],
        ],
        rows: [
            [12, -32, 7, -141, 5.433, 14],
            [-12, -50, -12, -141, 6.841, 12],
            [13, 15, 22, 72, 5.48, 15],
            [-9, 63, -7, 146, 6.45, 12],
        ],
        paving: [[-28, 14, -3, 47, 6]],
        fencing: [
            [-10.186, -8.818, -16, -37.4, 1.967, 3, 0x98_9d_9a],
            [-16, -37.4, -45.37, -31, 2.178, 3, 0x98_9d_9a],
            [-16.18, -41.667, -9.37, -77.7, 2.327, 2],
            [-9.37, -77.7, -8.83, -135.2, 2.327, 3],
            [9.28, -21.6, 8.52, -66, 2.012, 3, 0x59_73_69],
            [8.52, -66, 9.85, -143.6, 2.242, 2],
            [-13.37, 58, -12.1, 95.3, 2.11, 2],
        ],
    },
    {
        groves: [
            [18, 15, 107, 112, 133],
            [-84, 25, -36, 125, 94],
            [21, -122, 106, -19, 101],
            [-69, -127, -24, -48, 66],
        ],
        rows: [
            [28, 18, 269, 29, 5.271, 15],
            [32, 36, 363, 43, 9.863, 14],
            [18, -21, 283, -22, 5.724, 14],
            [-42, 15, -250, 19, 7.263, 12],
            [-47, -20, -224, -22, 7.246, 10],
            [-18, 39, -18, 166, 4.77, 14],
            [5, 46, 9, 147, 6.495, 15],
        ],
        paving: [
            [-14, -36, -8, -14, 6],
            [9, 9, 21, 28, 6],
        ],
        fencing: [[-44, 38, -16.77, 41.25, 1.994, 3]],
    },
];

export const prepareRailCrossingGrounds = cityData => {
    const rnd = random(680_073);
    const {linedTrees, land, add, registry, touchRoad, occupied, trains} = cityData;

    const plant = (x, z, h) => {
        if (
            x > 2814 &&
            x < 3241 &&
            z > -1475 &&
            z < -1254 &&
            (cityData.foot(x, z, 1.21) || cityData.street(x, z, 2.1) || cityData.at(x, z) === 6)
        ) {
            return;
        }

        if (trains.railAt(x, z, 9.483)) {
            return;
        }

        const t = rnd();
        let treeType;

        if (t < 0.096) {
            treeType = 7;
        } else if (t < 0.276) {
            treeType = 6;
        } else {
            treeType = t < 0.682 ? 0 : 1;
        }

        linedTrees.push([x, z, h, treeType, true]);
    };

    for (const [k, {centre}] of trains.crossings.entries()) {
        const {groves, rows, fencing, paving} = sites[k];
        const f = createSiteFrame(centre.x, centre.z, centre.a);

        for (const [x, z, u, v, area] of paving) {
            const xy = [...f.at(x, z), ...f.at(u, z), ...f.at(u, v), ...f.at(x, v)];

            rasterizeLandPolygon(
                xy.map(pointV => pointV * 10),
                null,
                (a, b) => cityData.field.fill(area, a, b),
            );
        }

        for (const [x, z, u, v, n] of groves) {
            for (let i = 0; i < n; i++) {
                plant(...f.at(x + (u - x) * rnd(), z + (v - z) * rnd()), 5.661 + 11.146 * rnd());
            }
        }

        for (const [x, z, u, v, step, top] of rows) {
            const n = Math.ceil(Math.hypot(u - x, v - z) / step);

            for (let i = 0; i < n; i++) {
                const a = i / n;

                const dx = (rnd() - 0.5) * step * 0.573,
                    dz = (rnd() - 0.5) * step * 0.721;

                plant(
                    ...f.at(x + a * (u - x) + dx, z + a * (v - z) + dz),
                    top * (0.648 + 0.528 * rnd()),
                );
            }
        }

        for (const [x, z, u, v, h, style, tint] of fencing) {
            const n = Math.ceil(Math.hypot(u - x, v - z) / 3.793);
            const l = Math.hypot(u - x, v - z) / n;
            const a = f.a + Math.atan2(u - x, z - v);

            for (let i = 0; i < n; i++) {
                const m = (i + 0.5) / n;
                const [cx, cz] = f.at(x + (u - x) * m, z + (v - z) * m);
                const b = rect(cx, cz, 0.148, l, a);

                if (
                    occupied(b, 0.126) ||
                    touchRoad(b) ||
                    cityData.foot(cx, cz, 0.439) ||
                    trains.railAt(cx, cz, 4.112)
                ) {
                    continue;
                }

                const y = land(cx, cz);
                b.fence = true;
                add(b, h, style === 2 ? 'wall' : 'rail');

                const pitch = Math.atan(
                    (land(cx + b.s * l * 0.5, cz - b.c * l * 0.5) -
                        land(cx - b.s * l * 0.5, cz + b.c * l * 0.5)) /
                        l,
                );

                registry.add('fence', {x: cx, z: cz, l, h, a, y, pitch, style, tint});
            }
        }
    }

    // leafy entrances to the neighbouring holiday-home streets
    const {roads, accessStart, accessEnd} = cityData.plan;

    for (const road of roads.slice(accessStart, accessEnd)) {
        for (let d = 9.226; d < road.length; d += 4.927 + rnd() * 6.496) {
            if (road.gate && Math.abs(d - road.gate.d) < 147) {
                continue;
            }

            const dir = rnd() < 0.5 ? 1 : -1;
            const p = road.at(d, dir * (road.half + 2.993 + rnd() * 5.144));
            plant(p.x, p.z, 6.838 + rnd() * 8.337);
        }
    }

    const trees = (x, z, u, v, count) => {
        for (let i = 0; i < count; i++) {
            const a = x + (u - x) * rnd();
            const b = z + (v - z) * rnd();
            const [dx, dz] = leonidovkaFrame.local(a, b);

            if (dx > -34 && dx < 6 && dz > -7 && dz < 64) {
                continue;
            }

            if (
                trains.walks.some(walk => {
                    const [sx, sz] = walk.f.local(a, b);
                    return Math.abs(sx) < 21 && Math.abs(sz) < 13;
                })
            ) {
                continue;
            }

            if (cityData.foot(a, b, 1.31) || cityData.street(a, b, 2.1)) {
                continue;
            }

            plant(a, b, 5.63 + 9.84 * rnd());
        }
    };

    trees(-5032, -1370, -4872, -1244, 315);
    trees(-4889, -1330, -4760, -1246, 113);
    trees(-4941, -1420, -4803, -1367, 72);
    trees(-5008, -1248, -4732, -1196, 136);
    trees(-4814, -1392, -4571, -1268, 153);
    trees(1647, -1260, 1758, -1239, 51);
    trees(1677, -1226, 1742, -1206, 37);
    trees(1351, -1195, 1402, -1151, 42);
    trees(2937, -1411, 3093, -1395, 45);
    trees(3000, -1360, 3239, -1340, 100);
    trees(-367, -3555, -300, -3514, 33);
};
