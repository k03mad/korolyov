import * as T from 'three';

import {getPavingMaterial} from '../../../engine/materials/paving.js';
import {createSiteFrame} from '../landmarks/site-frames.js';
import {buildGreenwayStairFlight} from '../parks/greenway/bank-steps.js';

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

const railing = (builder, x, l, start = 0.001, end = 0.001) => {
    const {rod, box, matte} = builder;
    const n = Math.max(2, Math.round(l / 2.826));
    const y = k => start + (end - start) * k;

    for (const [h, w] of [
        [1.117, 0.054],
        [0.775, 0.021],
        [0.389, 0.023],
    ]) {
        rod(matte, iron, [x, start + h, l * 0.5 + 0.02], [x, end + h, -l * 0.5 - 0.02], w, w);
    }

    for (let j = 0; j <= n; j++) {
        box(matte, iron, x, y(j / n) + 0.522, l * (0.5 - j / n), 0.048, 1.173, 0.049);
    }
};

const span = (builder, b) => {
    const {w, l} = b;
    const {matte, box} = builder;

    const height = d => {
        if (d === 0) {
            return 0.054;
        }

        return (d > 0 && b.id === 965) || (d < 0 && b.id === 966) ? 0.157 : -0.039;
    };

    const coat = 0x94_8f_88;
    const section = [l * 0.5, l * 0.5 - 1.11, 1.1 - l * 0.5, -l * 0.5];
    const h = [height(1), height(0), height(0), height(-1)];

    const deck = section.map((z, i) =>
        [-w * 0.5, w * 0.5].map(x => [x, h[i] + builder.ground(x, z), z, x, z]),
    );

    builder.skin(builder.concrete, coat, deck);
    box(matte, 0x5b_55_50, 0, -0.153, 0, w, 0.314, l - 0.889);

    for (const x of [-w * 0.5, w * 0.5]) {
        const y = [height(1), height(-1)];

        for (let i = 1; i < 4; i++) {
            builder.rod(
                matte,
                steel,
                [x, h[i - 1] - 0.061, section[i - 1]],
                [x, h[i] - 0.061, section[i]],
                0.062,
                0.129,
            );
        }

        railing(builder, x, l - 0.133, (y[0] + 0.052) * 0.5, (y[1] + 0.052) * 0.5);
        box(matte, iron, x * 0.966, -0.052, 0, 0.112, 0.205, l);
    }

    builder.level(119);

    for (let z = 1.647 - l * 0.5; z < l * 0.5 - 0.12; z += 2.97) {
        box(matte, 0x4d_46_40, 0, 0.055, z, w, 0.012, 0.025);
    }
};

const stairway = (builder, b) => {
    const {l, w} = b;
    const {box, matte} = builder;
    const top = 1.244;
    const foot = 0.157;
    const count = 7;

    const rise = (top - foot) / count,
        tread = 0.332;

    const first = 1.16,
        last = first - count * tread;

    const tint = 0xc2_bd_b2;

    box(
        matte,
        0x77_75_70,
        0,
        foot - 0.269,
        (l * 0.5 + first) * 0.5,
        w,
        0.535,
        l * 0.5 - first + 0.139,
    );

    box(
        matte,
        0x95_8a_79,
        0,
        top * 0.5 - 0.132,
        (last - l * 0.5) * 0.5,
        w,
        top + 0.248,
        l * 0.5 + last + 0.191,
    );

    box(matte, tint, 0, top - 0.037, (last - l * 0.5) * 0.5, w, 0.074, l * 0.5 + last + 0.169);

    for (let i = 0; i < count; i++) {
        const h = foot + rise * (i + 1),
            z = first - tread * (i + 0.5);

        box(matte, 0x91_8c_84, 0, h * 0.5 - 0.153, z, w, h + 0.304, tread + 0.008);
        box(matte, tint, 0, h - 0.024, z, w + 0.023, 0.048, tread + 0.021);
        box(matte, 0x60_61_5c, 0, h - 0.074, z + tread * 0.5, w, 0.029, 0.012);
    }

    for (const s of [-1, 1]) {
        const x = (w * 0.5 - 0.062) * s;

        for (const [height, size] of [
            [1.131, 0.054],
            [0.801, 0.031],
            [0.422, 0.031],
        ]) {
            const a = foot + height,
                k = top + height;

            builder.line(
                matte,
                iron,
                [
                    [x, a, l * 0.5],
                    [x, a, first + 0.15],
                    [x, k, last + 0.065],
                    [x, k, -l * 0.5],
                ],
                size,
            );
        }

        for (const [z, y] of [
            [l * 0.5 - 0.106, foot],
            [first + 0.133, foot],
            [last + 0.079, top],
            [0.122 - l * 0.5, top],
        ]) {
            box(matte, iron, x, y + 0.514, z, 0.051, 1.207, 0.052);
        }
    }

    // two steel channels for pushchairs with a lip on each side and raised treads
    for (const x of [-0.977, -0.399]) {
        const a = first + tread;
        const stairwayB = last + tread;
        const length = a - stairwayB;

        const pitch = Math.atan2(top - foot, length);
        const stairwaySpan = Math.hypot(length, top - foot);
        box(matte, steel, x, top + 0.035, stairwayB - 0.389, 0.212, 0.037, 0.79);

        for (const side of [-1, 1]) {
            box(matte, iron, x + 0.101 * side, top + 0.041, stairwayB - 0.389, 0.014, 0.078, 0.79);
        }

        builder.pose(
            x,
            (foot + top) * 0.5 + 0.034,
            (a + stairwayB) * 0.5,
            0,
            () => {
                box(matte, steel, 0, 0, 0, 0.21, 0.038, stairwaySpan);

                for (const s of [-1, 1]) {
                    box(matte, iron, 0.102 * s, 0.014, 0, 0.014, 0.078, stairwaySpan);
                }

                for (let j = 0; j < 49; j++) {
                    const z = stairwaySpan * ((j + 0.5) / 49 - 0.5);

                    for (const s of [-1, 1]) {
                        box(matte, iron, 0.043 * s, 0.021, z, 0.056, 0.008, 0.036, 0.34 * s);
                    }
                }
            },
            1,
            pitch,
        );
    }
};

const localSkin = (x, z, h) => [x, h, z, x, z];

const incline = (builder, b) => {
    const {ramp: l, w, dir} = b;
    const top = 1.244;

    builder.pose(0, 0, 0, dir > 0 ? Math.PI : 0, () => {
        const rows = [l * 0.5, l * 0.5 - 0.772, 0.871 - l * 0.5, -l * 0.5];
        const y = [-0.041, 0.107, top - 0.102, top];

        builder.skin(
            builder.concrete,
            0xa6_9b_90,
            rows.map((z, i) => [localSkin(-w * 0.5, z, y[i]), localSkin(w * 0.5, z, y[i])]),
        );

        for (const s of [-1, 1]) {
            const x = w * 0.5 * s;

            builder.skin(
                builder.gravel,
                0x69_60_51,
                rows.map((z, i) => [localSkin(x, z, y[i]), localSkin(x + s * 0.398, z, -0.276)]),
                s < 0,
            );
        }

        builder.box(
            builder.matte,
            0x70_6c_60,
            0,
            top * 0.5 - 0.154,
            -l * 0.5,
            w,
            0.273 + top,
            0.155,
        );
    });
};

export const buildPedestrianBridgesAndStairs = (site, cityData) => {
    const {timber, steps, flights} = cityData.greenway;

    for (const b of flights) {
        site(b.f, p => buildGreenwayStairFlight(p, b), 255);
    }

    const mid = timber.at(timber.length * 0.5);
    site(createSiteFrame(mid.x, mid.z), p => boardwalk(p, timber), 363, 27);

    for (const b of steps) {
        site(b.f, p => (b.g ? stairway(p, b) : span(p, b)), 299);

        if (b.g) {
            site(b.g, p => incline(p, b), 241);
        }
    }
};
