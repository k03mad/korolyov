import * as T from 'three';

import {TAU} from '../../../../core/planar.js';
import {createExhaust} from '../../../../engine/effects/exhaust.js';
import {createGeometryBuilder, getBuildingMaterials} from '../../../../engine/geometry/assembly.js';
import {createInstances} from '../../../../engine/geometry/instances.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

const iron = 0x50_51_58;
const stone = 0xa7_9f_94;
const dark = 0x37_37_41;

const levels = [
    [4.294, 18.181],
    [5.114, 22.633],
    [3.825, 27.084],
];

const transmission = (frame, metal) => {
    const {rod, box, finish} = createGeometryBuilder(frame);

    const tiers = [
        [0, 2.127],
        [4.98, 1.81],
        [10.27, 1.422],
        [15.829, 0.974],
        [20.163, 0.678],
        [24.487, 0.565],
        [28.378, 0.354],
        [30.871, 0.086],
    ];

    for (let k = 1; k < tiers.length; k++) {
        const [y, s] = tiers[k - 1],
            [h, b] = tiers[k];

        for (const a of [-1, 1]) {
            for (const j of [-1, 1]) {
                const p = [a * s, y, j * s],
                    q = [a * b, h, j * b];

                if (k === 1) {
                    box(metal, stone, a * 2.127, -0.02, j * 2.127, 0.752, 1.452, 0.752);
                    box(metal, dark, a * 2.127, 0.779, j * 2.127, 0.598, 0.147, 0.598);
                }

                rod(metal, 0x71_77_7e, p, q, k < 5 ? 0.199 : 0.147);
                rod(metal, iron, p, [-a * b, h, j * b], 0.114);
                rod(metal, iron, p, [a * b, h, -j * b], 0.106);

                if (a === 1) {
                    rod(metal, 0x71_75_7d, p, [-a * s, y, j * s], 0.105);
                }

                if (j === 1) {
                    rod(metal, 0x79_76_7c, p, [a * s, y, -j * s], 0.109);
                }
            }
        }
    }

    for (const [d, h] of levels) {
        box(metal, iron, 0, h + 1.732, 0, 2 * d + 0.5, 0.245, 0.391);

        for (const s of [-1, 1]) {
            const x = d * s;
            rod(metal, 0x74_74_7a, [0, h + 0.155, 0], [x, h + 1.743, 0], 0.163);
            rod(metal, 0x76_7a_81, [x * 0.449, h + 0.868, 0], [x * 0.539, h + 1.714, 0], 0.105);
            rod(metal, iron, [x, h, 0], [x, h + 1.717, 0], 0.092);

            for (let j = 0; j < 5; j++) {
                box(metal, 0x48_44_41, x, h + 0.19 + 0.299 * j, 0, 0.371, 0.21, 0.376);
            }
        }
    }

    finish();
};

const transmissionLinesPt = (p, u, h) => [
    p.x + p.c * p.breadth * u,
    p.y + h * p.sc,
    p.z + p.s * p.breadth * u,
];

export const buildTransmissionLines = (ironBatch, data) => {
    for (const {p, q, len} of data.power.spans) {
        const dist = Math.min(1, len / 155);
        const sag = Math.min(11.57, len * 0.036);
        const dir = p.c * q.c + p.s * q.s < 0 ? -1 : 1;
        const n = Math.ceil(len / 24);

        const x = (p.x + q.x) * 0.5,
            z = (p.z + q.z) * 0.5;

        ironBatch.add(x, z, ({quad, vertex}) => {
            const cable = (u, h, d) => {
                const [x0, y0, z0] = transmissionLinesPt(p, u, h),
                    [x1, y1, z1] = transmissionLinesPt(q, dir * u, h);

                const height = 0.036 + 0.034 * dist;
                const shade = 0.051;
                let a, b;

                for (let i = 0; i <= n; i++) {
                    const t = i / n;

                    const cableX = x0 + (x1 - x0) * t;
                    const y = y0 + (y1 - y0) * t - d * sag * 4 * t * (1 - t);
                    const cableZ = z0 + (z1 - z0) * t;

                    const cableU = vertex(
                        cableX,
                        y,
                        cableZ,
                        p.c,
                        0,
                        p.s,
                        0,
                        0,
                        shade,
                        shade,
                        shade,
                    );

                    const v = vertex(
                        cableX + 0.052 * p.c,
                        y + height,
                        cableZ + 0.052 * p.s,
                        p.c,
                        0,
                        p.s,
                        0,
                        0,
                        shade,
                        shade,
                        shade,
                    );

                    if (i) {
                        quad(a, b, cableU, v);
                    }

                    a = cableU;
                    b = v;
                }
            };

            cable(0, 30.791, 0.81);

            for (const [u, h] of levels) {
                for (const s of [-1, 1]) {
                    cable(s * u, h, 0.954);
                }
            }
        });
    }
};

// one lattice shared by every tower, including the groups beyond the current district
export const createPylonUpdater = (world, cityData) => {
    const {poles} = cityData.power;
    const root = new T.Group();
    const {metal} = getBuildingMaterials(world);
    transmission(root, metal);

    const grid = createInstances(
        world.decor,
        root.children[0].children[0].geometry,
        metal,
        poles.length,
        false,
    );

    const d = [621, 908, 1135][world.quality] ** 2;

    return (x, z) => {
        grid.clear();

        for (const p of poles) {
            if ((x - p.x) ** 2 + (z - p.z) ** 2 > d) {
                continue;
            }

            grid.put(0xff_ff_ff, p.x, p.y, p.z, p.breadth, p.sc, p.breadth, p.a);
        }

        grid.flush();
        grid.item.frustumCulled = true;

        if (grid.item.visible) {
            grid.item.computeBoundingSphere();
        }
    };
};

const balcony = (builder, y, r, n = 13) => {
    const {rod, metal, drum} = builder;
    drum(metal, dark, 0, y, 0, r, 0.134, r, n);

    const pos = i => [
        r * 0.971 * Math.sin((i * TAU) / n),
        y + 1.061,
        -r * 0.971 * Math.cos((i * TAU) / n),
    ];

    for (let i = 0; i < n; i++) {
        const pt = pos(i);
        rod(metal, iron, [pt[0], y, pt[2]], pt, 0.083);
        rod(metal, iron, pt, pos(i + 1), 0.072);
    }
};

const ladder = (builder, y, top, width) => {
    const {rod, metal, box} = builder;
    const at = (s, v) => [width(v), v, s * 0.32];

    for (const s of [-1, 1]) {
        rod(metal, iron, at(s, y), at(s, top), 0.085);
    }

    for (let v = y; v < top; v += 0.571) {
        box(metal, iron, width(v), v, 0, 0.083, 0.061, 0.752);
    }
};

const boiler = (builder, building) => {
    const {id, h, size} = building;
    const {drum, rod, metal, brick, cream, granite, level} = builder;

    const base = size * 0.521,
        top = base * 0.52;

    const thin = id === 18 || id === 14 || id === 15 || id === 10 || id === 6;
    const radius = t => base - ((base - top) * t) / h;
    const red = thin ? 0xa4_49_38 : 0xb5_67_48;
    drum(granite, stone, 0, 0.638, 0, base * 1.059, 2.778, base * 1.006, 16);
    const cut = h * 0.594;

    let drumColor;

    if (id === 18) {
        drumColor = 0xe8_e5_de;
    } else {
        drumColor = thin ? 0xb7_b9_bb : 0xe8_93_6b;
    }

    drum(thin ? metal : brick, drumColor, 0, cut * 0.5, 0, base, cut, radius(cut), 16);

    const pitch = (h - cut) / 5;

    for (let i = 0; i < 5; i++) {
        const y = cut + pitch * i;

        let drumMaterial;

        if (thin) {
            drumMaterial = metal;
        } else {
            drumMaterial = i % 2 ? cream : brick;
        }

        drum(
            drumMaterial,
            i % 2 || (id === 18 && !i) ? 0xf9_f3_de : red,
            0,
            y + pitch * 0.5,
            0,
            radius(y),
            pitch,
            radius(y + pitch),
            16,
        );
    }

    drum(metal, dark, 0, h, 0, top * 1.083, 0.387, top * 1.097, 16);

    for (const a of [0, TAU * 0.5]) {
        const x = top * Math.cos(a);
        drum(metal, dark, x, h + 0.342, 0, 0.136, 0.536, 0.088, 6);
    }

    level(635);

    for (const t of [0.4, 0.85]) {
        balcony(builder, h * t, radius(h * t) + 0.456);
    }

    level(321);

    for (let j = 0; j < 14; j++) {
        const y = 2.383 + (j * (h - 5.3)) / 14;
        drum(metal, iron, 0, y, 0, radius(y) + 0.062, 0.109, radius(y) + 0.062, 13);
    }

    ladder(builder, 2.763, h - 0.19, y => radius(y) + 0.229);

    for (const s of [-1, 1]) {
        rod(metal, dark, [base, 0.34, 0.741 * s], [top, cut, 0.664 * s], 0.141, 0.163, 7);
    }
};

const tank = (builder, building) => {
    const {drum, metal, matte, glass, brick, cream, box, level} = builder;
    const t = building.h - 6.391;
    const steel = building.id === 0 || building.id === 4;
    const cap = steel ? 0x4e_84_94 : 0x5c_70_6b;

    drum(
        steel ? metal : brick,
        steel ? 0x71_90_99 : 0xe0_96_76,
        0,
        t * 0.5 - 0.34,
        0,
        2.266,
        t + 0.772,
        1.921,
        16,
    );

    drum(metal, dark, 0, 0.372, 0, 2.346, 0.857, 2.346, 16);
    drum(metal, iron, 0, t - 0.192, 0, 2.038, 1.772, 3.546, 16);
    drum(steel ? metal : cream, steel ? cap : 0xf1_d5_94, 0, t + 2.826, 0, 3.541, 4.323, 3.554, 16);
    drum(metal, cap, 0, t + 5.967, 0, 3.982, 2.049, 0.463, 16);
    drum(matte, dark, 0, t + 7.019, 0, 0.428, 0.52, 0.386, 8);
    level(445);
    balcony(builder, t + 0.512, 3.984, 16);

    for (let i = 0; i < 16; i++) {
        const a = (TAU * (i + 0.5)) / 16;

        const x = 3.519 * Math.sin(a),
            z = -3.519 * Math.cos(a);

        if (!steel && i % 2 === 0) {
            box(glass, 0x24_3b_53, x, t + 2.83, z, 0.764, 1.739, 0.103, a);
        } else {
            box(metal, steel ? 0x76_ad_bd : 0xc9_a7_6b, x, t + 2.849, z, 0.092, 4.326, 0.115, a);
        }
    }

    for (const u of [0, 1.126, 3.658, 4.795]) {
        drum(metal, 0xe5_e4_d7, 0, t + u, 0, 3.67, 0.227, 3.67, 16);
    }

    ladder(builder, 0.905, t + 0.573, y => 2.552 + 0.017 * y);
};

const aerial = (builder, building) => {
    const {box, rod, drum, metal} = builder;
    const {h} = building;

    if (building.id === 11) {
        const base = building.roof + 0.074;
        drum(metal, iron, 0, base + 2.61, 0, 1.747, 5.37, 1.167);
        const dish = new T.SphereGeometry(5.1, 19, 6, 0, TAU, 0, 1.061);

        builder.geometry(
            builder.porcelain,
            0xf6_ed_d9,
            dish,
            0,
            base + 9.43,
            0,
            1,
            -1,
            1,
            0.676,
            -0.913,
        );

        rod(metal, iron, [0, base + 5.91, 0], [2.179, base + 9.41, 3.657], 0.084);
        return;
    }

    const pos = (i, t) => {
        const a = (TAU * i) / 3;
        return [Math.sin(a) * (1.831 - t * 1.417), h * t, -Math.cos(a) * (1.831 - t * 1.417)];
    };

    for (let i = 0; i < 3; i++) {
        rod(metal, iron, pos(i, 0), pos(i, 1), 0.216, 0.208);

        for (let k = 0; k < 14; k++) {
            const left = pos(i, k / 14);
            rod(metal, iron, left, pos(i + 1, k / 14), 0.117);
            rod(metal, iron, left, pos(i + 1, (k + 1) / 14), 0.084);
        }
    }

    for (let k = 0; k < 3; k++) {
        const y = h - 5 - 5.06 * k;
        balcony(builder, y, 1.761, 9);

        for (let i = 0; i < 3; i++) {
            const a = (i * TAU) / 3 + 0.61 * k;

            box(
                metal,
                0xde_da_cc,
                1.456 * Math.sin(a),
                y + 2.317,
                -1.456 * Math.cos(a),
                0.469,
                2.465,
                0.318,
                a,
            );
        }
    }
};

export const registerUtilityTowers = (site, w, cityData) => {
    const steam = [];

    for (const b of cityData.power.bases) {
        let build;

        if (b.kind === 'water_tower') {
            build = tank;
        } else {
            build = b.kind === 'tower' ? aerial : boiler;
        }

        site(createSiteFrame(b.x, b.z, 0.411 * b.id), p => build(p, b), 1213);

        if (build === boiler && b.id % 3 === 0) {
            steam.push({
                x: b.x,
                z: b.z,
                y: cityData.land(b.x, b.z) + b.h,
                size: 0.326 + 0.0167 * b.id,
                rate: 0.035 + 0.006 * (b.id % 5),
            });
        }
    }

    if (steam.length > 0) {
        createExhaust({w}, steam);
    }
};
