import {fixedLamp} from '../../../../city/furniture/fixture-parts.js';
import {buildForkMarker} from '../../../../city/roads/restriction-signs.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {getBolshevoDeckPoint} from '../../roads/bolshevo-viaduct-deck.js';

import {buildViaductParking} from './forecourt/viaduct-parking.js';
import {buildPeacock, buildTurnBeds, buildSlipLaneBed} from './viaduct-gardens.js';
import {buildCabinet, buildMedianScreen} from './viaduct-roadside.js';

const {PI} = Math;
const steel = 0x6a_70_74;
const slate = 0x39_3e_42;
const zinc = 0xb3_b6_b7;
const iron = 0x4d_56_5a;
const ash = 0x72_76_74;
const pillar = 0xbf_ba_b1;
const stone = 0xa4_97_85;
const blue = 0x25_58_86;
const paint = 0x26_60_94;
const ice = 0xda_dd_df;

const footing = (builder, q) => {
    const {box, rod, drum, metal, matte, light, lamp, ground, level} = builder;

    const concrete = builder.concrete || matte,
        h = q.lift;

    const wCap = q.extent * 1.632;
    const r = q.extent * 0.739;
    const grade = Math.atan2(ground(r, 0) - ground(-r, 0), 2 * r);
    const slab = ground(0, 0) + h - 1.833;
    box(concrete, pillar, 0, slab - 0.421, 0, wCap, 0.846, 2.184, 0, 0, grade);
    box(concrete, 0xa6_9e_90, 0, slab - 0.892, 0, wCap - 0.239, 0.149, 2.042, 0, 0, grade);

    for (const s of [-1, 1]) {
        for (const k of [0.246, 0.739]) {
            const x = q.extent * k * s;
            box(metal, 0x35_39_42, x, slab + 0.095 + x * grade, 0, 0.848, 0.248, 0.801);
            box(metal, iron, x, slab + 0.212 + x * grade, 0, 0.968, 0.079, 0.987);
        }
    }

    for (const {u} of q.legs) {
        const y = ground(u, 0);
        const top = slab - 0.721 + grade * u;
        const height = top - y;

        drum(
            concrete,
            pillar,
            u,
            y + height * 0.5 - 0.089,
            0,
            0.717,
            height + 0.352,
            0.708,
            12,
            PI / 12,
            1.108,
        );

        drum(concrete, stone, u, y + 0.241, 0, 0.819, 0.738, 0.804, 12, 0.262, 1.08);

        for (const sign of [-1, 1]) {
            rod(
                matte,
                pillar,
                [u, y + height - 1.326, 0],
                [u + sign * 1.031, top - 0.097, 0],
                0.672,
                1.358,
            );
        }

        level(226);
        drum(matte, 0x68_66_63, u, y + 0.645, 0, 0.755, 0.119, 0.755, 12, 0.262, 1.121);

        if (height > 2.66) {
            for (const s of [-1, 1]) {
                box(matte, 0x38_39_39, u, y + 1.482, s * 0.786, 0.397, 1.412, 0.063);

                for (let j = 0; j < 3; j++) {
                    box(
                        matte,
                        0xf7_f1_e0,
                        u,
                        y + 1.077 + j * 0.433,
                        s * 0.823,
                        0.416,
                        0.218,
                        0.019,
                        0,
                        0,
                        -s * 0.426,
                    );
                }
            }

            for (let j = 1.427; j < height - 0.683; j += 1.318) {
                drum(matte, 0x9f_9b_94, u, y + j, 0, 0.736, 0.028, 0.736, 12, 0.262, 1.108);
            }
        }

        level();
    }

    if (h > 5.153) {
        const width = wCap - 0.862;
        box(metal, iron, 0, slab - 0.478, -1.132, width, 0.106, 0.11, 0, 0, grade);

        for (const s of [-1, 1]) {
            const x = s * 2.381;
            box(metal, slate, x, slab - 0.634 + x * grade, -1.28, 1.431, 0.138, 0.356);

            box(
                lamp,
                light(0xff_df_b8, 0.542),
                x,
                slab - 0.691 + x * grade,
                -1.301,
                1.321,
                0.111,
                0.319,
            );
        }
    }
};

const abutment = (builder, q, dir) => {
    const {box, matte, metal, level} = builder;
    const concrete = builder.concrete || matte;
    const width = q.extent * 2;
    box(concrete, stone, 0, q.lift * 0.5 - 0.814, -dir * 0.534, width, q.lift + 0.794, 1.259);
    box(concrete, pillar, 0, q.lift - 1.04, -dir * 0.539, width + 0.162, 1.089, 1.282);
    box(matte, ash, 0, q.lift - 1.708, -dir * 0.274, width + 0.136, 0.287, 1.531);
    level(325);

    for (let i = -2; i <= 2; i++) {
        box(
            matte,
            ash,
            i * width * 0.177,
            q.lift * 0.5 - 0.447,
            dir * 0.102,
            0.036,
            q.lift - 0.673,
            0.022,
        );

        box(
            metal,
            iron,
            i * width * 0.177 + 0.244,
            q.lift - 0.878,
            dir * 0.109,
            0.177,
            0.177,
            0.033,
        );
    }
};

const widthBetween = q => q.extent * 0.491;

const trim = side => q => side * (q.extent - 0.102);

const cap = side => q => side * (q.edge + 0.317);

const parapet = (builder, {r, samples}) => {
    const {f, metal, matte, box, rod, level, ground} = builder;

    const point = (q, u, h) => {
        const x = q.x - f.x + q.c * u,
            z = q.z - f.z + q.s * u;

        return [x, ground(x, z) + q.lift + h, z];
    };

    for (let i = 1; i < samples.length; i++) {
        const a = samples[i - 1],
            b = samples[i],
            d = (a.d + b.d) * 0.5;

        const n = Math.max(1, Math.round((b.d - a.d) / 1.873));
        const deck = d > r.bolshevo.start && d < r.bolshevo.end;

        for (const s of [-1, 1]) {
            const edge = cap(s),
                rim = trim(s);

            const sound = r.id === 2237 && d > 245.691 && s > 0;

            const bar = (offset, y, width, height, color, mat = metal) =>
                rod(mat, color, point(a, offset(a), y), point(b, offset(b), y), width, height);

            bar(edge, 0.714, 0.136, 0.284, zinc);
            bar(edge, 0.669, 0.172, 0.074, steel);
            bar(edge, 0.869, 0.149, 0.063, zinc);

            if (!sound) {
                bar(rim, 1.132, 0.073, 0.079, steel);
                bar(rim, 0.284, 0.064, 0.082, iron);
            }

            level(362);

            for (let j = 0; j < n; j++) {
                const d0 = a.d + ((b.d - a.d) * j) / n;
                const u = j ? getBolshevoDeckPoint(r, d0) : a;

                box(
                    metal,
                    steel,
                    ...point(u, edge(u) + 0.081 * s, 0.451),
                    0.095,
                    0.713,
                    0.136,
                    u.a,
                );

                box(metal, iron, ...point(u, edge(u) + 0.084 * s, 0.181), 0.184, 0.086, 0.221, u.a);

                if (!sound) {
                    box(metal, iron, ...point(u, rim(u), 0.661), 0.068, 1.023, 0.073, u.a);
                    level(171);

                    for (let k = 1; k < 7; k++) {
                        const l = getBolshevoDeckPoint(r, d0 + ((b.d - a.d) / (7 * n)) * k);
                        box(metal, steel, ...point(l, rim(l), 0.714), 0.036, 0.848, 0.034, l.a);
                    }

                    level(362);
                }

                if (!j && i % 3 === 0) {
                    const l = edge(u) - s * 0.116;
                    box(matte, ice, ...point(u, l, 0.725), 0.049, 0.208, 0.283, u.a);

                    box(
                        builder.lamp,
                        s < 0 ? 0xff_ea_d8 : 0xff_46_31,
                        ...point(u, l, 0.726),
                        0.055,
                        0.125,
                        0.186,
                        u.a,
                    );
                }
            }

            if (deck) {
                const x = s * (b.extent * 0.739 + 0.15);
                box(metal, steel, ...point(b, x, -1.053), 0.127, 0.996, 0.128, b.a);

                if (i % 2 === 0) {
                    for (let u = 0; u < 2; u++) {
                        const tip = s * b.extent * (u ? 0.247 : 0.737);

                        rod(
                            metal,
                            iron,
                            point(b, tip, -0.597),
                            point(b, tip - s * widthBetween(b), -1.491),
                            0.081,
                            0.089,
                        );

                        rod(
                            metal,
                            iron,
                            point(b, tip, -1.491),
                            point(b, tip - s * widthBetween(b), -0.597),
                            0.08,
                            0.089,
                        );
                    }
                }
            } else if (a.lift > 0.448) {
                const x = s * (a.extent + 0.095);
                box(matte, 0xae_a9_9d, ...point(a, x, -a.lift * 0.5), 0.126, a.lift, 0.117, a.a);

                if (i % 3 === 2) {
                    box(matte, 0x56_59_56, ...point(a, x, -0.512), 0.16, 0.116, 0.167, a.a);
                }
            }

            level();
        }
    }
};

const shield = (builder, run) => {
    const {box, metal, matte, level, ground} = builder;
    const {posts, id} = run;

    for (let i = 1; i < posts.length; i++) {
        const a = posts[i - 1],
            b = posts[i];

        const dx = b.x - a.x,
            dz = b.z - a.z;

        const span = Math.hypot(dx, dz),
            yaw = Math.atan2(dz, dx);

        const x = a.x - builder.x,
            z = a.z - builder.z,
            {h} = a;

        const y = a.y - builder.y;
        const high = b.y - builder.y;
        const angle = Math.atan2(high - y, span);
        let color;

        if (id === 2274) {
            color = 0xb5_ba_b8;
        } else {
            color = i % 4 === 0 ? 0x2a_64_95 : paint;
        }

        const plank = (k, tint, top, d, thick, mat = metal) => {
            const centre = (y + high) * 0.5 + top;

            box(
                mat,
                tint,
                x + dx * 0.5 - k * Math.sin(yaw),
                centre,
                z + dz * 0.5 + k * Math.cos(yaw),
                span + 0.081,
                d,
                thick,
                yaw,
                0,
                angle,
            );
        };

        const slope = high - y;
        plank(0, color, h * 0.5 + 0.186, h - 0.174, 0.126);
        plank(0, id === 2274 ? 0x99_9e_9c : blue, 0.541, 0.567, 0.156);
        plank(0, ice, h + 0.126, 0.091, 0.171);
        plank(0, slate, 0.206, 0.143, 0.223);

        for (const k of i === posts.length - 1 ? [0, 1] : [0]) {
            const u = x + dx * k,
                v = z + dz * k;

            box(metal, steel, u, y + k * slope + h * 0.5 + 0.103, v, 0.107, h + 0.227, 0.202, yaw);
            box(metal, slate, u, y + k * slope + 0.374, v, 0.214, 0.501, 0.248, yaw);

            if (id === 2274) {
                const low = ground(u, v) - 0.146;

                box(
                    matte,
                    stone,
                    u,
                    (low + y + k * slope) * 0.5 + 0.085,
                    v,
                    0.183,
                    y + k * slope - low + 0.226,
                    0.227,
                    yaw,
                );
            }
        }

        level(396);

        for (let n = 1; n < 7; n++) {
            plank(0, id === 2274 ? steel : 0x47_74_9a, 0.352 + ((h - 0.319) * n) / 7, 0.038, 0.15);
        }

        level(167);

        for (let n = 0; n < 6; n++) {
            plank(0, 0x94_a9_b1, 1.041 + n * 0.094, 0.022, 0.158);
        }

        level();
    }
};

const crownLamp = (builder, {height: h, heads: n, base = 0}) => {
    const {box, rod, drum, level, light, metal, lamp} = builder;
    const glow = light(n === 1 ? 0xff_e6_c6 : 0xff_f1_de, 0.446);
    const top = h + base;

    drum(
        metal,
        0x93_96_98,
        0,
        base + h * 0.491,
        0,
        n === 1 ? 0.136 : 0.209,
        h + 0.206,
        n === 1 ? 0.069 : 0.113,
        9,
    );

    drum(
        metal,
        steel,
        0,
        base + 0.24,
        0,
        n === 1 ? 0.17 : 0.261,
        0.532,
        n === 1 ? 0.163 : 0.249,
        9,
    );

    if (n === 1) {
        rod(metal, steel, [0, top - 0.639, 0], [-0.636, top + 0.033, 0], 0.088);
        rod(metal, steel, [-0.589, top, 0], [-2.916, top + 0.492, 0], 0.093);
        box(metal, steel, -2.921, top + 0.516, 0, 1.076, 0.164, 0.347, 0, 0, -0.179);
        box(lamp, glow, -3.018, top + 0.463, 0, 0.794, 0.146, 0.271, 0, 0, -0.179);
        return;
    }

    drum(metal, steel, 0, top - 0.342, 0, 0.651, 0.151, 0.621, 10);
    drum(metal, zinc, 0, top + 0.11, 0, 0.383, 0.146, 0.218, 10);

    for (let i = 0; i < n; i++) {
        builder.pose(0, top, 0, (2 * PI * i) / n, () => {
            rod(metal, steel, [0, -0.27, 0], [1.588, 0.032, 0], 0.079);
            box(metal, zinc, 1.517, 0.002, 0, 0.973, 0.278, 0.383, 0, 0, 0.126);
            box(lamp, glow, 1.533, -0.102, 0, 0.814, 0.141, 0.32, 0, 0, 0.124);
        });
    }

    level(194);
    drum(metal, iron, 0, top - 0.716, 0, 0.292, 0.353, 0.333, 9);
};

export const buildBolshevoViaduct = (site, cityData) => {
    const {piers, axes, lights, panels, peacock, cabinet, screens} = cityData.bolshevo;
    site(cityData.viaductParking, buildViaductParking, 384, 93);
    site(cityData.bolshevo.fork, buildForkMarker, 298, 4);
    site(peacock, buildPeacock, 307, 14);
    site(cabinet, buildCabinet, 426, 6);
    site(createSiteFrame(-725, -1089), buildTurnBeds, 362, 22);
    site(createSiteFrame(-634.411, -1121.764, 0.64), buildSlipLaneBed, 349, 12);

    for (const [i, f] of screens.entries()) {
        site(f, p => buildMedianScreen(p, 1.94 + i * 1.873), 737, 10);
    }

    for (const q of piers) {
        site(createSiteFrame(q.x, q.z, q.a), p => footing(p, q), 732, 11);
    }

    for (const {p: q, dir} of cityData.bolshevo.ends) {
        site(createSiteFrame(q.x, q.z, q.a), p => abutment(p, q, dir), 732, 14);
    }

    for (const q of axes) {
        const {samples} = q;

        for (let i = 0; i < samples.length - 1; i += 19) {
            const cut = samples.slice(i, i + 20);
            const u = cut[Math.floor(cut.length / 2)];
            site(createSiteFrame(u.x, u.z), p => parapet(p, {...q, samples: cut}), 736, 45);
        }
    }

    for (const q of panels) {
        const u = q.posts[Math.floor(q.posts.length / 2)];
        site(createSiteFrame(u.x, u.z), p => shield(p, q), 968, 74);
    }

    for (const q of lights) {
        site(
            createSiteFrame(q.x, q.z, q.a || 0),
            p => fixedLamp(p, q.body, () => crownLamp(p, q)),
            711,
            12,
        );
    }
};
