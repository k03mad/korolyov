import {buildStreetBillboard} from '../../../../city/furniture/digital-billboards.js';
import {fixedLamp} from '../../../../city/furniture/fixture-parts.js';
import {buildExcavator, buildTipper} from '../../../../city/infrastructure/excavator.js';
import {buildTrafficRestrictionSigns} from '../../../../city/roads/restriction-signs.js';
import {random} from '../../../../core/planar.js';

import {aqueductCrossingFrame} from './detour-plan.js';
import {buildAqueductEarthworks} from './earthworks.js';

const iron = 0x5d_68_6e;
const steel = 0x90_99_9f;
const alloy = 0xc6_ce_d0;
const sand = 0xcf_bf_a8;
const coal = 0x23_26_27;
const blue = 0x21_53_92;
const white = 0xec_eb_e0;
const red = 0xd8_38_26;

const underDeck = builder => {
    const {box, rod, concrete, metal, matte, ground, level} = builder;
    const bottom = ground(0, -16.13) + 0.154;
    // six deep flanged beams and the transverse diaphragms under the detour
    level(158);

    const beam = 0x2a_46_63,
        lip = 0x42_57_72;

    for (let i = 0; i < 6; i++) {
        const v = -16.13 + (i - 2.5) * 1.991;
        const y = ground(0, v) + 0.15;
        box(metal, beam, 0, y - 0.167, v, 25.412, 0.427, 0.08, 0, 0, 0.0045);
        box(metal, lip, 0, y - 0.375, v, 25.412, 0.072, 0.326, 0, 0, 0.0045);

        for (const s of [-1, 1]) {
            const u = s * 11.697;
            box(metal, coal, u, y - 0.447 + u * 0.0045, v, 0.489, 0.117, 0.436);
            box(metal, steel, u, y - 0.51 + u * 0.0045, v, 0.657, 0.041, 0.593);
        }
    }

    for (const u of [-9.846, -4.923, 0, 4.923, 9.846]) {
        box(metal, iron, u, bottom - 0.144 + u * 0.0045, -16.13, 0.124, 0.248, 12.078);

        for (let i = 0; i < 5; i++) {
            const v = -16.13 + (i - 2) * 1.991;
            const h = ground(u, v) - 0.04;

            for (const s of [-1, 1]) {
                rod(
                    metal,
                    beam,
                    [u, h + 0.164, v + s * 0.923],
                    [u, h - 0.149, v - s * 0.923],
                    0.043,
                    0.062,
                    4,
                );
            }
        }
    }

    level(278);

    for (const s of [-1, 1]) {
        const x = s * 11.69;
        const h = ground(x, -16.13) - 0.391;
        box(concrete, 0x89_7f_70, x, h - 0.242, -16.13, 2.246, 0.486, 12.711);
        box(concrete, 0x79_6f_63, x, h - 1.865, -16.13, 1.63, 3.126, 12.459);

        for (let i = 0; i < 9; i++) {
            const v = -16.13 + (i - 4) * 1.368;

            box(
                concrete,
                i % 3 ? 0x75_67_55 : 0x89_7c_70,
                s * 10.772,
                h - 1.667,
                v,
                0.226,
                2.512,
                1.357,
            );

            box(matte, 0x65_59_4f, s * 10.641, h - 1.64, v, 0.025, 2.472, 0.043);
        }

        for (const v of [-10.226, -22.034]) {
            box(concrete, 0x7d_74_6a, x, h - 1.589, v, 3.87, 2.857, 0.511);
            box(concrete, 0x9c_90_84, x, h - 0.154, v, 3.941, 0.271, 0.593);
        }
    }

    level();
};

const edge = (l, y = 0) => [l.u, l.y + y, l.v];

const beams = builder => {
    const {metal, matte, skin, box, rod, drum, ground, level, data: cityData} = builder;
    const road = cityData.plan.roads[1043];
    const y = ground(0, -16.13) + road.lift(14.84);

    // straight temporary plate girders sit outside the darker concrete web
    for (const s of [-1, 1]) {
        const v = -16.13 + s * 6.073;
        const a = ground(0, v) + 1.125;

        for (const k of [-12.842, 12.842]) {
            box(builder.granite, 0x92_86_7c, k, ground(k, v) - 0.44, v, 0.783, 1.719, 0.974);
            box(metal, coal, k, ground(k, v) + 0.276, v, 0.735, 0.089, 0.709);
        }

        const roll = 0.00452;
        box(metal, blue, 0, a - 0.582, v + s * 0.142, 29.683, 0.934, 0.174, 0, 0, roll);

        for (const [h, c] of [
            [-0.996, 0x1d_43_73],
            [-0.194, blue],
        ]) {
            box(metal, c, 0, a + h, v + s * 0.153, 29.715, 0.065, 0.341, 0, 0, roll);
        }

        box(matte, sand, 0, a - 0.08, v + s * 0.07, 29.754, 0.185, 0.217, 0, 0, roll);
        level(328);

        for (let i = 0; i < 24; i++) {
            const u = (i - 11.5) * 1.229;
            box(metal, blue, u, a - 0.598 + u * roll, v + s * 0.273, 0.064, 0.814, 0.159);
        }

        level();
    }

    for (const u of [-14.814, 14.814]) {
        box(matte, coal, u, y + 0.015 + u * 0.00452, -16.13, 0.14, 0.012, 8.29, 0, -0.0067);

        for (const s of [-1, 1]) {
            box(
                metal,
                iron,
                u + s * 0.073,
                y + 0.018 + u * 0.00452,
                -16.13,
                0.038,
                0.019,
                8.289,
                0,
                -0.0067,
            );
        }
    }

    for (const {points, s, outer} of cityData.bypass.guards) {
        if (outer) {
            const path = (h, color, width = 0.071) =>
                builder.line(
                    metal,
                    color,
                    points.map(l => edge(l, h)),
                    width,
                    width,
                    6,
                );

            path(1.261, alloy, 0.089);
            path(0.272, steel);
            level(291);

            for (let i = 0; i < points.length; i++) {
                const l = points[i];
                const b = points[i + 1];
                box(metal, alloy, l.u, l.y + 0.639, l.v, 0.102, 1.253, 0.104, l.a);
                box(metal, iron, l.u, l.y + 0.128, l.v, 0.196, 0.093, 0.198, l.a);

                if (!b) {
                    continue;
                }

                for (let j = 1; j < 12; j++) {
                    const t = j / 12;
                    const d = 1 - t;

                    box(
                        metal,
                        alloy,
                        l.u * d + b.u * t,
                        l.y * d + b.y * t + 0.756,
                        l.v * d + b.v * t,
                        0.031,
                        0.986,
                        0.036,
                        l.a,
                    );
                }
            }

            level();
        } else {
            const k = (l, localY, offset) => [
                l.u - Math.cos(l.a) * s * offset,
                l.y + localY,
                l.v - Math.sin(l.a) * s * offset,
            ];

            const profile = [
                [0.456, 0.009],
                [0.494, 0.084],
                [0.548, 0.085],
                [0.623, 0.027],
                [0.697, 0.084],
                [0.746, 0.084],
                [0.779, 0.015],
            ];

            skin(
                metal,
                alloy,
                points.map(l => profile.map(t => k(l, ...t))),
                s < 0,
            );

            for (const [i, l] of points.entries()) {
                const {a} = l;
                box(metal, iron, ...k(l, 0.417, -0.096), 0.113, 0.724, 0.139, a);
                box(metal, steel, ...k(l, 0.532, -0.112), 0.148, 0.568, 0.036, a);
                level(223);
                box(metal, alloy, ...k(l, 0.136, -0.096), 0.222, 0.063, 0.272, a);
                box(metal, alloy, ...k(l, 0.616, -0.022), 0.245, 0.205, 0.152, a);
                drum(metal, iron, ...k(l, 0.782, -0.096), 0.069, 0.026, 0.067, 6);

                for (const beamsY of [0.611, 0.645]) {
                    box(metal, iron, ...k(l, beamsY, 0.054), 0.03, 0.026, 0.038, a);
                }

                if (i % 4 === 0) {
                    box(metal, iron, ...k(l, 0.702, 0.111), 0.143, 0.189, 0.04, a);

                    box(
                        builder.lamp,
                        s > 0 ? 0xc2_b6_aa : 0xf6_50_32,
                        ...k(l, 0.696, 0.119),
                        0.159,
                        0.117,
                        0.034,
                        a,
                    );
                }

                level();
            }

            for (const i of [0, points.length - 1]) {
                const end = points[i];
                const d = i > 0 ? 1 : -1;
                const tip = k(end, 0.368, -0.166);
                tip[0] += Math.sin(end.a) * d * 0.899;
                tip[2] -= Math.cos(end.a) * d * 0.899;
                const wing = k(end, 0.738, 0);
                rod(metal, alloy, wing, tip, 0.188, 0.196, 7);
            }
        }
    }
};

const lighting = builder => {
    const {box, rod, drum, level, lamp, light, metal, data} = builder;

    for (const {u, v, side: s, y, curved, body} of data.bypass.lamps) {
        fixedLamp(builder, body, () => {
            const c = curved ? iron : steel;
            const h = y + (curved ? 9.181 : 8.843);
            drum(metal, c, u, y + 3.714, v, 0.134, 8.072, 0.081, 8);
            drum(metal, iron, u, y + 0.475, v, 0.154, 1.421, 0.145, 8);
            const end = [u, h, v + 2.471 * s];

            if (curved) {
                let a = [u, h - 1.6, v];

                for (let i = 1; i <= 9; i++) {
                    const angle = (i * 1.564) / 9;

                    const b = [
                        u,
                        h - 1.596 + 1.566 * Math.sin(angle),
                        v + s * 1.654 * (1 - Math.cos(angle)),
                    ];

                    rod(metal, c, a, b, 0.101, 0.101, 6);
                    a = b;
                }

                rod(metal, c, a, end, 0.094, 0.094, 6);
            } else {
                rod(metal, alloy, [u, h - 1.248, v], [u, h - 0.969, v], 0.085, 0.085, 6);
                rod(metal, alloy, [u, h - 0.969, v], end, 0.085, 0.085, 6);
            }

            box(metal, iron, ...end, 0.352, 0.163, 0.868, 0, -s * 0.128);

            box(
                lamp,
                light(curved ? 0xff_dd_a3 : 0xff_f0_cc, 0.64),
                u,
                h - 0.102,
                end[2] + s * 0.054,
                0.308,
                0.062,
                0.715,
            );

            level(342);
            box(metal, iron, u, y + 1.086, v + s * 0.127, 0.129, 0.428, 0.079);

            for (const b of [1.617, 6.148, 6.331, 7.284]) {
                drum(metal, alloy, u, y + b, v, 0.123, 0.051, 0.131, 8);
            }

            level();
        });
    }
};

const plastic = builder => {
    const {data, matte, metal, lamp, light, box, rod, ground, drum, level, skin} = builder;

    const mesh = builder.graphic(
        'safety mesh',
        512,
        256,
        (ctx, w, h) => {
            ctx.strokeStyle = '#e65d1c';
            ctx.lineWidth = 4;

            for (let j = 0; j <= 12; j++) {
                ctx.beginPath();

                for (let i = 0; i <= 60; i++) {
                    ctx.lineTo((w * i) / 60, (j * h) / 12 + 4 * Math.sin(i * 0.68 + j * 0.116));
                }

                ctx.stroke();
            }

            for (let i = 0; i <= 30; i++) {
                ctx.beginPath();

                for (let j = 0; j <= 20; j++) {
                    ctx.lineTo((w * i) / 30 + 2 * Math.cos(j * 0.876 + i * 0.59), (h * j) / 20);
                }

                ctx.stroke();
            }

            ctx.fillStyle = '#ff722a';
            ctx.fillRect(0, 0, w, 9);
            ctx.fillRect(0, h - 11, w, 11);
        },
        true,
    );

    const rnd = random(2738);

    for (const l of data.bypass.barriers) {
        const gate = l.style === 'gate',
            net = l.style === 'mesh' || gate,
            steelwork = l.style === 'screen';

        let spacing;

        if (net && !gate) {
            spacing = 2.459;
        } else {
            spacing = steelwork ? 2.274 : 1.885;
        }

        const n = Math.max(1, Math.round(l.l / spacing));
        const width = l.l / n;

        const c = Math.cos(l.a),
            s = Math.sin(l.a);

        const base = i => {
            const u = l.x + c * width * i,
                v = l.z + s * width * i;

            return [u, ground(u, v) + l.lift, v];
        };

        for (let i = 0; i < n; i++) {
            const [x, y, z] = base(i + 0.5);
            const point = (u, h, d) => [x + u * c - d * s, y + h, z + u * s + c * d];

            if (net || steelwork) {
                for (let k = i === 0 ? 0 : 1; k < 2; k++) {
                    const [u, h, v] = base(i + k);

                    drum(
                        metal,
                        steelwork ? iron : 0xcf_7a_37,
                        u,
                        h + (net ? 0.514 : 0.926),
                        v,
                        0.046,
                        net ? 1.267 : 2.373,
                        0.042,
                        6,
                    );

                    if (!gate) {
                        box(matte, iron, u, h + 0.023, v, 0.281, 0.189, 0.611, l.a);
                    }

                    if (net && (i + k) % 4 === 0) {
                        drum(
                            lamp,
                            light(0xef_aa_39, 1.009),
                            u,
                            h + 1.203,
                            v,
                            0.081,
                            0.132,
                            0.066,
                            8,
                        );

                        box(matte, coal, u, h + 1.104, v, 0.165, 0.058, 0.157, l.a);
                    }
                }

                if (net) {
                    const rows = [];
                    const loose = 0.096 + 0.162 * rnd();

                    for (let j = 0; j < 2; j++) {
                        const strip = [];

                        for (let k = 0; k < 8; k++) {
                            const u = k / 7;
                            const d = u * (1 - u) * 4;
                            const h = 0.126 + j * 0.956 - loose * d * (0.345 + 0.597 * j);
                            const a = point((u - 0.5) * width, h, (gate ? 0.313 : 0.099) * d);
                            strip.push([...a, u, j]);
                        }

                        rows.push(strip);
                    }

                    level(276);
                    skin(mesh, 0xff_ef_e0, rows);
                    skin(mesh, 0xff_da_ca, rows, true);
                    level();

                    if (!gate) {
                        continue;
                    }
                } else {
                    box(
                        matte,
                        i === 4 ? 0xcb_c8_bc : 0x68_40_39,
                        x,
                        y + 0.976,
                        z,
                        width - 0.022,
                        2.117,
                        0.067,
                        l.a,
                    );

                    level(209);

                    for (let j = 0; j < 17; j++) {
                        const u = ((j - 8) * width) / 17;

                        box(
                            matte,
                            i === 4 ? 0xad_ae_ac : 0x48_33_31,
                            ...point(u, 0.975, 0),
                            0.049,
                            2.122,
                            0.096,
                            l.a,
                        );
                    }

                    level();
                    continue;
                }
            }

            const col = i % 2 ? white : red,
                span = width - 0.048;

            const roll = (base(i + 1)[1] - base(i)[1]) / width;
            box(matte, col, ...point(0, 0.098, 0), span, 0.25, 0.593, l.a, 0, roll);
            box(matte, col, ...point(0, 0.423, 0), span, 0.648, 0.24, l.a, 0, roll);
            box(matte, col, ...point(0, 0.735, 0), span, 0.101, 0.267, l.a, 0, roll);
            level(185);
            drum(matte, coal, ...point(-span * 0.344, 0.782, 0), 0.046, 0.028, 0.052, 8);

            for (const d of [-1, 1]) {
                box(
                    matte,
                    0x66_59_54,
                    ...point(d * span * 0.318, -0.004, 0),
                    0.237,
                    0.082,
                    0.598,
                    l.a,
                );

                box(
                    matte,
                    i % 2 ? 0xa7_3a_30 : 0xf0_ee_e4,
                    ...point(d * span * 0.284, 0.582, -0.125),
                    0.29,
                    0.072,
                    0.016,
                    l.a,
                );

                for (const u of [-0.357, 0, 0.357]) {
                    rod(
                        matte,
                        col,
                        point(u * span, 0.168, d * 0.264),
                        point(u * span, 0.612, d * 0.099),
                        0.086,
                        0.096,
                    );
                }
            }

            level();
        }
    }
};

export const registerAqueductBridge = site => {
    site(
        aqueductCrossingFrame,
        builder => {
            buildAqueductEarthworks(builder);
            beams(builder);
            underDeck(builder);
            lighting(builder);
            buildTrafficRestrictionSigns(builder);
            plastic(builder);

            buildStreetBillboard(
                builder,
                -23.648,
                builder.ground(-23.648, 9.63),
                9.63,
                1.527,
                0.019,
            );

            builder.pose(23.818, builder.ground(23.818, -0.721) + 0.124, -0.721, 2.388, () =>
                buildTipper(builder),
            );

            return buildExcavator(
                builder,
                11.347,
                builder.ground(11.347, 1.526) + 0.487,
                1.526,
                Math.PI + 0.109,
            );
        },
        671,
    );
};
