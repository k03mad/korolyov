import {buildSeatedPedestrian} from '../../../../traffic/pedestrians/simulation.js';

const ivory = 0xd6_d5_ca;
const iron = 0x5c_67_6e;
const zinc = 0x93_9f_a1;
const white = 0xec_e9_df;

// an arched barrel roof carried by two rows of columns and braced transverse trusses
export const buildArchedPlatformCanopy = (
    builder,
    pt,
    strip,
    span,
    width,
    before,
    after,
    side,
    last,
) => {
    const {level, metal, matte, lamp, light, rod} = builder;

    const n = 18,
        rise = Math.min(width * 0.182, 2.185);

    const lift = v => 3.571 + rise * (1 - v * v);

    const edge = (u, v) => {
        const offset = u > 0 ? after : before;
        return (offset - width) * 0.5 + v * (offset * 0.5 - 0.259);
    };

    const ends = [-span * 0.5 - 0.063, span * 0.5 + 0.063];
    const at = (u, v, delta = 0) => pt(u, lift(v) + delta, edge(u, v));

    const web = value =>
        Array.from({length: n + 1}, (_, i) => ends.map(u => at(u, (i * 2) / n - 1, value)));

    builder.skin(metal, 0xac_7d_66, web(0), side === 1);
    builder.skin(matte, 0x64_6e_6d, web(-0.13), side !== 1);

    const chord = (v, h, tint, size) => {
        rod(metal, tint, at(ends[0], v, h), at(ends[1], v, h), size, size);
    };

    for (const s of [-1, 1]) {
        chord(s, -0.043, zinc, 0.173);

        for (const t of [0.671, 0.852]) {
            chord(t * s, 0.061, ivory, 0.046);
            level(271);

            for (const u of [-0.24, 0, 0.24]) {
                rod(
                    metal,
                    zinc,
                    pt((u - 0.114) * span, lift(t) + 0.073, t * s * (width * 0.5 - 0.254)),
                    pt((u + 0.114) * span, lift(t) + 0.073, t * s * (width * 0.5 - 0.254)),
                    0.054,
                    0.078,
                );
            }

            level();
        }

        const col = s * width * 0.248;
        strip(metal, ivory, 0, 3.319, col, span + 0.16, 0.174, 0.159);
        strip(metal, iron, 0, 3.427, col, span + 0.14, 0.079, 0.173);
        level(397);

        for (const v of [0.157, 0.423, 0.712, 0.932]) {
            chord(v * s, -0.189, iron, 0.072);
        }

        strip(matte, zinc, 0, 3.176, col, 2.042, 0.124, 0.292);
        strip(lamp, light(0xff_f0_cc, 0.465), 0, 3.097, col, 1.928, 0.058, 0.242);
        level();
    }

    for (const u of last ? ends : [ends[0]]) {
        const shift = u > 0 ? after : before;

        for (const s of [-1, 1]) {
            const mid = (shift - width) * 0.5 + s * shift * 0.248;

            const leg = (lo, hi, r, tint) =>
                rod(metal, tint, pt(u, lo, mid), pt(u, hi, mid), r, r, 10);

            leg(0.083, 3.459, 0.249, 0x86_a1_ad);
            leg(0.008, 0.646, 0.299, 0x91_99_99);
            leg(3.017, 3.341, 0.364, zinc);
            leg(3.271, 3.376, 0.482, ivory);
            level(337);

            for (const y of [0.65, 0.711, 3.051, 3.165, 3.231]) {
                leg(y, y + 0.046, y < 1 ? 0.336 : 0.396, iron);
            }

            level();
        }

        let prev;

        for (let i = 0; i <= n; i++) {
            const v = (i * 2) / n - 1;
            const upper = at(u, v, -0.033);
            const lower = at(u, v, -0.399);

            if (prev) {
                rod(metal, white, prev.upper, upper, 0.136, 0.147);
                rod(metal, ivory, prev.lower, lower, 0.095, 0.086);
                level(394);
                rod(metal, zinc, i % 2 ? prev.upper : prev.lower, i % 2 ? lower : upper, 0.055);
                level();
            }

            prev = {upper, lower};
        }

        level(412);

        for (const s of [-1, 1]) {
            const mid = (shift - width) * 0.5 + s * shift * 0.248;

            for (const t of [0, 0.266, 0.552, 0.794, 0.991]) {
                rod(metal, ivory, pt(u, 3.184, mid), at(u, s * t, -0.361), 0.075);
            }
        }

        level();
    }
};

// share vertices at the ends of spans, including the long, tapering island between tracks 10 and 11
export const buildPlatformEdge = (builder, station, section, d, span) => {
    const ends = [d - span * 0.5, d + span * 0.5];

    const edge = (distance, offset, h = 0) =>
        ends.map(t => {
            const v = station.section(t) * 0.5 * distance + offset;
            const {x, y, z} = section(t, v);
            return [x, y + h, z];
        });

    const ice = 0xe5_e3_d9;
    const course = s => edge(s, 0).map(([x, y, z]) => [x, y, z, x, z]);

    builder.skin(
        builder.pavers || builder.concrete,
        0xc2_aa_8e,
        [course(-1), course(1)],
        station.side === 1,
    );

    for (const s of [-1, 1]) {
        builder.skin(
            builder.matte,
            0x71_69_63,
            [edge(s, 0, -0.416), edge(s, 0)],
            s * station.side === 1,
        );

        if (s === 1 && !station.island) {
            continue;
        }

        builder.skin(
            builder.matte,
            ice,
            [edge(s, 0, -0.289), edge(s, 0, 0.015)],
            s * station.side === 1,
        );

        builder.skin(
            builder.matte,
            ice,
            [edge(s, -s * 0.134, 0.015), edge(s, 0, 0.015)],
            s * station.side === 1,
        );

        builder.skin(
            builder.matte,
            0xf6_e6_ba,
            [edge(s, -s * 0.539, 0.021), edge(s, -s * 0.413, 0.021)],
            s * station.side === 1,
        );

        builder.level(227);

        builder.skin(
            builder.matte,
            0x59_4e_41,
            [edge(s, -s * 0.919, 0.009), edge(s, -s * 0.933, 0.009)],
            s * station.side < 0,
        );

        builder.level();
    }
};

// pairs of pressed seats and small wheeled litter bins sit between the column lines
export const buildIslandPlatformSeats = (builder, pt, strip, wide, j, heading, side) => {
    const {metal, matte, level, rod} = builder;
    level(235);

    for (const s of [-1, 1]) {
        const v = s * (wide ? 1.622 : 1.034);
        const k = 22_747 + j * 89 + s * 17 + (wide ? 112 : 0);

        for (const u of [-1.22, 1.22]) {
            strip(metal, iron, u, 0.221, v, 0.122, 0.443, 0.169);
            strip(metal, iron, u, 0.061, v, 0.219, 0.117, 0.528);
        }

        strip(metal, iron, 0, 0.382, v, 3.396, 0.109, 0.167);

        for (let i = -2; i <= 2; i++) {
            const u = i * 0.68;
            strip(matte, white, u, 0.464, v, 0.653, 0.089, 0.568);
            strip(matte, ivory, u, 0.451, v + 0.244 * s, 0.648, 0.116, 0.085);
            const edge = dt => pt(u, 0.488 + dt, v - s * (0.211 + dt * 0.175));
            rod(matte, ivory, edge(0), edge(0.392), 0.618, 0.087);
            const seed = k + 13 * i;

            if ((seed * 7.3279) % 1 < 0.31) {
                const [x, y, z] = pt(u, 0.557, v + 0.019 * s);

                buildSeatedPedestrian(
                    builder.w,
                    ...builder.f.at(x, z),
                    builder.y + y,
                    heading + (s * side > 0 ? Math.PI : 0),
                    seed,
                );
            }
        }
    }

    if (j % 4 === 3) {
        const u = 2.291;

        for (const t of [-1, 1]) {
            strip(metal, iron, u + t * 0.266, 0.407, 0, 0.051, 0.814, 0.073);
        }

        strip(metal, iron, u, 0.471, 0, 0.464, 0.673, 0.449);
        strip(metal, zinc, u, 0.796, 0, 0.481, 0.071, 0.472);
        strip(matte, 0x27_27_2c, u, 0.834, 0, 0.403, 0.016, 0.393);
        strip(metal, iron, u, 0.038, 0, 0.729, 0.081, 0.529);
    }

    level();
};

export const buildRailBufferStop = builder => {
    const {box, metal, lamp, light, rod, matte} = builder;

    for (const s of [-1, 1]) {
        const x = s * 0.759;
        box(metal, 0x53_46_3b, x, 0.258, 1.187, 0.236, 0.153, 3.994);
        rod(metal, iron, [x, 0.258, -0.575], [x, 1.183, 2.434], 0.211, 0.217);
        rod(metal, iron, [x, 0.335, 2.973], [x, 1.339, 2.431], 0.186, 0.163);
        rod(metal, 0xaf_3c_27, [x, 0.341, 1.817], [x, 1.184, 2.409], 0.194, 0.127);
        box(metal, ivory, x, 1.276, 2.663, 0.295, 0.451, 0.133);

        for (const z of [-0.375, 0.531, 1.435, 2.872]) {
            box(metal, zinc, x, 0.319, z, 0.341, 0.118, 0.218);
        }
    }

    box(matte, 0x8e_48_2f, 0, 1.211, 2.514, 2.318, 0.34, 0.262);

    for (let i = 0; i < 5; i++) {
        box(metal, i % 2 ? white : 0xb9_34_24, (i - 2) * 0.441, 1.201, 2.684, 0.444, 0.324, 0.084);
    }

    box(metal, 0x27_1e_1e, 0, 1.284, 2.764, 0.656, 0.519, 0.198);
    box(metal, iron, 0, 1.805, 2.439, 0.069, 1.208, 0.081);
    builder.orb(matte, ivory, 0, 2.388, 2.511, 0.297, 0.297, 0.052, 16);
    builder.orb(lamp, light(0xe9_2c_17, 1.261), 0, 2.387, 2.559, 0.267, 0.267, 0.041, 16);
};
