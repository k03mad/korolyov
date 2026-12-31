import * as T from 'three';

import {getPavingMaterial} from '../../../engine/materials/paving.js';
import {createSiteFrame} from '../landmarks/site-frames.js';
import {buildGreenwayStairFlight} from '../parks/greenway/bank-steps.js';
import {buildGreenwayAccess} from '../parks/greenway/crossing-access.js';

const iron = 0x42_44_42,
    steel = 0x77_7e_7b;

const stain = [0x88_44_33, 0x90_49_33, 0xa0_59_3f, 0x84_46_35];

const boardwalk = (builder, r) => {
    const {box, rod, matte, skin} = builder;
    const wood = getPavingMaterial(builder.w, 'cabinwood', 1, 1.411);
    const tint = new T.Color(2.121, 1.693, 1.12);

    const edge = (t, k, h = 0) => {
        const b = r.at(t, k);

        return [
            b.x - builder.x,
            builder.data.land(b.x, b.z) + r.rise(t) + h - builder.y - 0.053,
            b.z - builder.z,
            t,
            k * 0.41 + 1.79,
        ];
    };

    const lines = (k, l, h, col, mat = matte) =>
        skin(
            mat,
            col,
            r.rows.map(({d}) => [edge(d, k, h), edge(d, l, h)]),
        );

    lines(-2.057, 2.057, -0.096, 0x6f_58_42);
    lines(-2.016, 2.016, 0, tint, wood);

    for (const s of [-1, 1]) {
        const x = s * 1.969;

        for (const [off, bottom, top, col] of [
            [2.032, -0.139, 0, 0x72_55_42],
            [1.969, 0.043, 0.125, 0x58_2e_26],
            [1.961, 0.974, 1.011, 0x8b_51_38],
            [1.961, 0.533, 0.548, 0x83_4c_36],
            [1.961, 0.298, 0.311, 0x8b_53_3a],
        ]) {
            skin(
                matte,
                col,
                r.rows.map(({d}) => [edge(d, s * off, bottom), edge(d, s * off, top)]),
                s > 0,
            );
        }

        const cap = 0xcc_80_50;
        lines(x - 0.069, x + 0.069, 1.099, cap);
        lines(x - 0.069, x + 0.069, 1.017, 0x5a_38_2a);

        for (const off of [-0.069, 0.069]) {
            skin(
                matte,
                cap,
                r.rows.map(({d}) => [edge(d, x + off, 1.017), edge(d, x + off, 1.099)]),
                off > 0,
            );
        }

        const count = Math.ceil(r.length / 0.121);

        for (let i = 0; i <= count; i++) {
            const d = (r.length * i) / count;
            const [a, y, b] = edge(d, x);

            box(
                matte,
                stain[(i * 3) % 4],
                a,
                y + 0.513,
                b,
                0.071,
                1.029,
                i % 12 ? 0.046 : 0.074,
                r.at(d).a,
            );
        }

        // steel legs and diagonal bracing underneath the outside stringers
        for (let t = 2.61; t < r.length - 0.86; t += 3.267) {
            const u = Math.min(r.length, t + 3.267);
            const bottom = d => edge(d, x * 0.86, -0.248 - r.rise(d));
            rod(matte, iron, bottom(t), edge(t, x * 0.86, -0.112), 0.138, 0.144, 7);
            rod(matte, iron, edge(t, x * 0.86, -0.124), edge(u, x * 0.86, -0.124), 0.135, 0.121);
            rod(matte, steel, edge(t, -1.933, -0.096), edge(t, 1.933, -0.096), 0.093, 0.138);

            if (r.rise(t) < 0.39) {
                continue;
            }

            rod(matte, iron, bottom(t), edge(u, x * 0.86, -0.122), 0.065, 0.066);
            rod(matte, iron, bottom(u), edge(t, x * 0.86, -0.122), 0.065, 0.064);
        }
    }

    builder.level(91);
    // alternating joins and fasteners break up the reflection on the larch
    const n = Math.ceil(r.length / 0.151);

    for (let i = 0; i <= n; i++) {
        const d = (i * r.length) / n;

        if (i % 3 === 0) {
            rod(matte, 0x88_62_4d, edge(d, -1.915), edge(d, 1.915), 0.007, 0.006);
        }

        if (i % 2 === 0) {
            for (const k of [-1.794, 1.794]) {
                const [x, y, z] = edge(d, k);
                builder.drum(matte, iron, x, y + 0.002, z, 0.012, 0.005, 0.012, 6);
            }
        }
    }
};

const span = (builder, b) => {
    const {w, l, kind} = b;
    const {matte, box, concrete, metal} = builder;
    const start = b.start - builder.y;
    const end = b.end - builder.y;
    const pitch = Math.atan2(end - start, l);
    const length = Math.hypot(l, end - start);
    const height = (start + end) * 0.5;
    const crossing = kind !== 'approach';
    const pipe = kind === 'culvert';

    box(
        concrete,
        pipe ? 0xb7_b1_a0 : 0x86_84_7d,
        0,
        height - 0.106,
        0,
        w,
        0.208,
        length + 0.041,
        0,
        pitch,
    );

    if (!crossing) {
        for (const s of [-1, 1]) {
            const a = s * w * 0.5;
            const face = [];

            for (let i = 0; i <= 12; i++) {
                const t = i / 12;
                const z = l * (0.5 - t);
                const x = a + 0.41 * s;
                const level = builder.data.parkGround(...b.f.at(x, z)) - builder.y - 0.16;

                face.push([
                    [a, start + (end - start) * t - 0.024, z],
                    [x, level, z],
                ]);
            }

            builder.skin(builder.gravel, 0x81_72_60, face, s < 0);
        }

        return;
    }

    for (const s of [-1, 1]) {
        const x = s * (w * 0.5 - 0.057);
        const point = (h, t) => [x, start + h + (end - start) * t, l * (0.5 - t)];
        const n = Math.max(2, Math.round(l / 2.26));

        for (const [h, size, tint] of [
            [1.09, 0.053, iron],
            [0.497, 0.033, 0x68_53_43],
        ]) {
            builder.rod(metal, tint, point(h, 0), point(h, 1), size, size);
        }

        for (let i = 0; i <= n; i++) {
            const t = i / n;
            builder.rod(metal, iron, point(-0.086, t), point(1.11, t), 0.047, 0.047);
            box(metal, steel, ...point(0.012, t), 0.106, 0.02, 0.104);
        }

        if (!pipe) {
            box(matte, 0x65_58_4f, x * 0.935, height - 0.231, 0, 0.131, 0.32, length, 0, pitch);
            box(metal, 0xb0_b0_a7, x, height - 0.018, 0, 0.08, 0.063, length, 0, pitch);
        }
    }

    // the short western crossing carries the path over a concrete drainage pipe
    if (pipe) {
        const y = height - 1.036;
        box(concrete, 0x91_8b_80, 0, y, 0, w - 0.06, 1.827, 3.55);

        builder.pose(
            0,
            y,
            0,
            0,
            () => {
                builder.drum(concrete, 0xa9_a7_9e, 0, 0, 0, 0.842, w + 0.688, 0.842, 25);
                builder.drum(matte, 0x25_25_21, 0, 0, 0, 0.723, w + 0.706, 0.723, 25);
                builder.drum(matte, 0x13_15_10, 0, 0, 0, 0.62, w + 0.72, 0.62, 25);
            },
            1,
            0,
            Math.PI * 0.5,
        );
    }
};

const stairway = (builder, b) => {
    const {l, w, count, side} = b;
    const {box, matte} = builder;
    const top = b.end - builder.y;
    const foot = b.start - builder.y;
    const rise = (top - foot) / count;
    const tread = count === 5 ? 0.377 : 0.329;
    const first = count * tread * 0.5;
    const last = -first;
    const boards = count > 5;
    const tint = boards ? 0x9e_98_90 : 0xb3_b1_a6;
    const coat = boards ? 0x57_51_4b : 0x94_91_86;

    const platform = (y, s) => {
        const run = l * 0.5 - first;

        box(
            builder.concrete,
            0x76_70_64,
            0,
            y - 0.205,
            s * (first + run * 0.5),
            w,
            0.41,
            run + 0.055,
        );
    };

    platform(foot, 1);
    platform(top, -1);

    for (let i = 0; i < count; i++) {
        const h = foot + rise * (i + 1),
            z = first - tread * (i + 0.5);

        const base = foot - 0.783;
        box(matte, coat, 0, (h + base) * 0.5, z, w, h - base, tread + 0.008);
        box(matte, tint, 0, h - 0.021, z, w + 0.023, 0.042, tread + 0.012);
        box(matte, 0x53_51_4d, 0, h - 0.059, z + tread * 0.5, w, 0.019, 0.012);

        if (boards) {
            builder.level(72);

            for (let k = 1; k < 6; k++) {
                box(matte, 0x6a_64_5e, 0, h + 0.002, z + tread * (k / 6 - 0.5), w, 0.005, 0.009);
            }

            for (const sign of [-1, 1]) {
                const x = sign * (w * 0.5 - 0.077);

                for (const offset of [-0.092, 0.092]) {
                    builder.drum(matte, steel, x, h + 0.006, z + offset, 0.014, 0.006, 0.014, 6);
                }
            }

            builder.level();
        }
    }

    for (const s of [-1, 1]) {
        const x = (w * 0.5 - 0.047) * s;

        for (const [h, size] of [
            [1.085, 0.06],
            [0.658, 0.025],
            [0.317, 0.024],
        ]) {
            builder.line(
                matte,
                iron,
                [
                    [x, foot + h, l * 0.5],
                    [x, foot + h, first + 0.12],
                    [x, top + h, last + 0.11],
                    [x, top + h, -l * 0.5],
                ],
                size,
            );
        }

        for (const [z, y] of [
            [l * 0.5 - 0.092, foot],
            [first + 0.128, foot],
            [last + 0.097, top],
            [0.094 - l * 0.5, top],
        ]) {
            box(matte, iron, x, y + 0.488, z, 0.052, 1.21, 0.049);
        }

        // short vertical returns on the rectangular handrails
        box(matte, iron, x, top + 0.971, -l * 0.5, 0.059, 0.285, 0.059);
        box(matte, iron, x, foot + 0.971, l * 0.5, 0.059, 0.285, 0.059);
    }

    // two steel channels for pushchairs with a lip on each side and raised treads
    for (const offset of [0.956, 0.374]) {
        const x = offset * side;
        const a = first + tread;
        const stairwayB = last + tread;
        const length = a - stairwayB;

        const pitch = Math.atan2(top - foot, length);
        const stairwaySpan = Math.hypot(length, top - foot);
        box(matte, iron, x, top + 0.035, stairwayB - 0.389, 0.212, 0.037, 0.79);

        for (const sign of [-1, 1]) {
            box(matte, iron, x + 0.101 * sign, top + 0.041, stairwayB - 0.389, 0.014, 0.078, 0.79);
        }

        builder.pose(
            x,
            (foot + top) * 0.5 + 0.034,
            (a + stairwayB) * 0.5,
            0,
            () => {
                box(matte, iron, 0, 0, 0, 0.21, 0.038, stairwaySpan);

                for (const s of [-1, 1]) {
                    box(matte, iron, 0.102 * s, 0.014, 0, 0.014, 0.078, stairwaySpan);
                }

                builder.level(87);

                for (let j = 0; j < 49; j++) {
                    const z = stairwaySpan * ((j + 0.5) / 49 - 0.5);

                    for (const s of [-1, 1]) {
                        box(matte, 0x20_23_23, 0.043 * s, 0.021, z, 0.056, 0.008, 0.036, 0.34 * s);
                    }
                }

                builder.level();
            },
            1,
            pitch,
        );
    }
};

export const buildPedestrianBridgesAndStairs = (site, cityData) => {
    const {timber, steps, flights} = cityData.greenway;
    buildGreenwayAccess(site, cityData.greenway.access);

    for (const b of flights) {
        site(b.f, p => buildGreenwayStairFlight(p, b), 255);
    }

    const mid = timber.at(timber.length * 0.5);
    site(createSiteFrame(mid.x, mid.z), p => boardwalk(p, timber), 363, 27);

    for (const b of steps) {
        site(b.f, p => (b.kind === 'stairs' ? stairway(p, b) : span(p, b)), 299);
    }
};
