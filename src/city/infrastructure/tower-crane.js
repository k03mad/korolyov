const steel = 0x34_3b_40;
const silver = 0x7d_8b_8e;
const chalk = 0xe6_e5_db;
const glass = 0x44_56_63;
const red = 0xc0_29_19;

// the four lattice faces share their diagonal nodes along the mast and the jib
export const buildTowerCrane = (
    builder,
    x,
    z,
    a,
    h = 72,
    length = 58,
    paint = 0xe5_9b_22,
    hook = 0.63,
    drop = 11.6,
) => {
    const {pose, box, rod, line, metal, matte, skin, lamp, light, level} = builder;

    const back = Math.min(17.6, length * 0.312),
        crest = Math.min(8.107, length * 0.156);

    const beacon = (beaconX, y, beaconZ) =>
        box(lamp, light(0xff_35_16, 1.754), beaconX, y, beaconZ, 0.218, 0.268, 0.218);

    const wire = (from, to, r = 0.057) => rod(matte, steel, from, to, r);

    const truss = (n, point, col, thick) => {
        const rows = [];

        for (let i = 0; i <= n; i++) {
            rows.push([point(i / n, i % 2, -thick), point(i / n, i % 2, thick)]);
        }

        skin(matte, col, rows);
    };

    pose(x, builder.ground(x, z), z, a, () => {
        box(builder.concrete, 0xa5_99_86, 0, 0.209, 0, 6.21, 0.817, 6.21);
        box(matte, steel, 0, 0.792, 0, 4.14, 0.381, 4.14);

        const n = Math.max(2, Math.round((h - 0.996) / 1.952) * 2),
            r = 0.931;

        for (const e of [-1, 1]) {
            for (const q of [-1, 1]) {
                box(matte, paint, r * e, (h + 0.958) * 0.5, r * q, 0.173, h - 0.918, 0.173);
                rod(metal, steel, [e * 1.916, 0.926, q * 1.916], [r * e, 3.98, r * q], 0.216);
            }

            truss(n, (u, b, k) => [r * e, 1 + (h - 1) * u + k, r * (b ? 1 : -1)], paint, 0.119);
            truss(n, (u, b, k) => [r * (b ? -1 : 1), 1 + (h - 1) * u + k, r * e], paint, 0.119);
        }

        level(514);

        for (let i = 6; i < n; i += 6) {
            const y = 1 + (i * (h - 1)) / n;

            for (const side of [-1, 1]) {
                box(matte, paint, 0, y, side * r, 2.1, 0.123, 0.149);
                box(matte, paint, side * r, y, 0, 0.162, 0.133, 2.11);
            }

            if (i % 18 === 6) {
                box(metal, silver, 0, y - 0.024, 0, 1.68, 0.083, 1.73);
            }
        }

        for (const side of [-1, 1]) {
            box(metal, silver, side * 0.226, (h + 0.424) * 0.5, -0.221, 0.056, h - 0.13, 0.047);
        }

        level();
        box(matte, paint, 0, h - 0.23, 0, 2.443, 0.52, 2.443);
        builder.drum(metal, steel, 0, h + 0.164, 0, 1.236, 0.361, 1.184, 14);
        box(matte, paint, -0.724, h + 0.544, 0.23, 4.258, 0.309, 3.914);
        box(matte, paint, 0.165, h + 1.524, 0, 2.136, 1.726, 2.11);
        const y = h + 2.406;
        box(matte, chalk, 1.117, h + 1.74, 1.766, 2.442, 2.174, 1.436);
        box(builder.glass, glass, 1.247, h + 1.993, 1.766, 2.283, 1.384, 1.517);
        box(metal, steel, 1.165, h + 2.835, 1.74, 2.561, 0.122, 1.711);

        for (const e of [-1, 1]) {
            box(matte, paint, 0, y + crest * 0.5, e * 0.542, 0.273, crest, 0.237);
            rod(matte, paint, [-1.137, y, e * 0.89], [0, y + crest, e * 0.1], 0.186);
            rod(matte, paint, [1.077, y, e * 0.89], [0, y + crest, e * 0.1], 0.186);
            box(matte, paint, -back * 0.5, y, e * 0.852, back, 0.316, 0.231);
            box(matte, paint, length * 0.5, y, e * 0.812, length, 0.162, 0.178);
            const m = Math.round(length / 1.697) * 2;

            truss(
                m,
                (t, q, k) => [length * t, y + q * 1.316 + k, (1 - q) * e * 0.812],
                paint,
                0.097,
            );

            wire([0, y + crest, 0], [length * 0.839, y + 1.31, e * 0.09]);
            wire([0, y + crest, 0], [-back + 0.646, y + 0.62, e * 0.836], 0.089);
        }

        box(matte, paint, length * 0.5, y + 1.31, 0, length, 0.183, 0.182);
        wire([0, y + crest, 0], [length * 0.459, y + 1.31, 0], 0.084);
        wire([length - 0.32, y + 0.341, 0], [-back + 1.34, y + 0.937, 0]);

        truss(
            Math.round(length / 1.792) * 2,
            (t, q, k) => [length * t + k, y, q ? 0.798 : -0.798],
            paint,
            0.081,
        );

        truss(
            Math.round(crest / 0.934) * 2,
            (t, q, k) => [q ? -0.587 : 0.587, y + crest * t + k, 0.17],
            paint,
            0.105,
        );

        box(matte, paint, -back * 0.5, y - 0.027, 0, back, 0.184, 1.861);

        for (let j = 0; j < 5; j++) {
            box(
                builder.concrete,
                0xa6_a3_9c,
                -back + 0.513 + j * 0.722,
                y - 0.546,
                0,
                0.68,
                2.217,
                2.258,
            );
        }

        box(matte, chalk, -back * 0.51, y + 0.573, 0, 4.392, 1.229, 1.574);
        box(matte, paint, length - 0.341, y + 0.361, 0, 0.683, 0.87, 1.776);
        const trolley = length * hook;
        box(matte, paint, trolley, y - 0.159, 0, 1.341, 0.519, 1.934);

        for (const q of [-1, 1]) {
            wire([trolley + q * 0.378, y - 0.168, 0], [trolley + q * 0.147, y - drop, 0], 0.04);

            wire(
                [trolley + q * 0.42, y - 0.168, 0.53],
                [trolley + q * 0.147, y - drop, 0.19],
                0.034,
            );
        }

        box(matte, red, trolley, y - drop, 0.084, 0.646, 0.787, 0.344);
        box(matte, chalk, trolley, y - drop + 0.094, 0.09, 0.667, 0.185, 0.366);

        line(
            matte,
            steel,
            [
                [trolley, y - drop - 0.335, 0.1],
                [trolley - 0.061, y - drop - 0.724, 0.1],
                [trolley + 0.071, y - drop - 0.841, 0.1],
                [trolley + 0.191, y - drop - 0.792, 0.1],
                [trolley + 0.241, y - drop - 0.664, 0.1],
            ],
            0.096,
        );

        beacon(0, y + crest + 0.107, 0);
        beacon(length - 0.134, y + 0.844, 0);
        beacon(-back + 0.44, y + 0.671, 0);
        level(634);

        for (const q of [-1, 1]) {
            box(matte, silver, -back * 0.5, y + 0.995, q * 1.023, back, 0.065, 0.067);

            for (let j = 0; j < 9; j++) {
                box(metal, silver, (-back * j) / 8, y + 0.518, q * 1.023, 0.066, 0.991, 0.058);
            }

            box(metal, steel, 1.383, h + 1.986, 1.77 + q * 0.767, 0.093, 1.464, 0.066);
            box(metal, steel, 2.377, h + 1.975, 1.766 + q * 0.659, 0.064, 1.461, 0.097);
            box(matte, silver, 0.71, h + 0.719, q * 1.696, 3.312, 0.117, 0.091);
            box(matte, steel, 1.086, h + 0.328, q * 1.507, 0.777, 0.424, 0.359, 0, -0.183);

            box(
                lamp,
                light(0xff_e6_c6),
                1.086,
                h + 0.105,
                q * 1.519,
                0.639,
                0.044,
                0.288,
                0,
                -0.183,
            );
        }

        level();
    });
};
