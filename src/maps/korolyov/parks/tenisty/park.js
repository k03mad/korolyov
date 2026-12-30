import {siteLamp, streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';
import {buildParkingBarrier} from '../../../../city/infrastructure/parking-barrier.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    tenistyParkOrigin,
    tenistyFlowerBedCenter,
    tenistyParkBenches,
    tenistyParkLamps,
    tenistyParkGates,
    school12FieldCenter,
    school12GatePosition,
    tenistyParkLanes,
    tenistyCourtyardPlayground,
} from './layout.js';
import {buildTenistyChimney} from './school-12.js';

const {PI} = Math,
    sides = [-1, 1];

const zinc = 0xb3_b4_b1;
const iron = 0x32_33_36;
const blue = 0x26_64_98;
const wood = 0xcb_8d_55;
const steel = 0x6a_6e_6c;
const white = 0xe6_e5_db;

const tenistyBench = builder => {
    const {box, metal, matte} = builder;

    streetPart(builder, 0, 0, 'bench', () => {
        for (const x of [-0.822, 0.822]) {
            builder.line(
                metal,
                iron,
                [
                    [x, -0.116, 0.239],
                    [x, 0.386, 0.168],
                    [x, 0.391, -0.218],
                    [x, -0.101, -0.296],
                ],
                0.095,
                0.079,
            );

            builder.rod(metal, iron, [x, 0.096, -0.291], [x, 0.933, -0.389], 0.07, 0.062);
        }

        const hue = wood;

        for (let i = 0; i < 5; i++) {
            box(matte, hue, 0, 0.445, -0.144 + i * 0.102, 2.035, 0.059, 0.093);

            box(
                matte,
                i % 3 ? wood : 0xb1_6d_3b,
                0,
                0.531 + i * 0.101,
                -0.262 - i * 0.022,
                2.028,
                0.089,
                0.057,
                0,
                -0.214,
            );
        }

        box(metal, iron, 0, 0.24, -0.236, 1.646, 0.062, 0.047);
    });

    streetPart(builder, 1.592, 0.023, 'bin', () => {
        builder.drum(metal, iron, 1.592, 0.33, 0.023, 0.228, 0.742, 0.229, 10);
        builder.drum(metal, 0x15_15_14, 1.592, 0.71, 0.023, 0.187, 0.016, 0.205, 10);

        for (let i = 0; i < 15; i++) {
            const a = (i * PI * 2) / 15;

            box(
                matte,
                0x68_4d_37,
                1.592 + 0.225 * Math.cos(a),
                0.362,
                0.023 + 0.225 * Math.sin(a),
                0.032,
                0.682,
                0.071,
                a,
            );
        }
    });
};

const groveLighting = builder => {
    const {metal, box} = builder;

    for (const [x, z, a] of tenistyParkLamps) {
        siteLamp(builder, x, z, a + PI * 0.5, {side: -1, reach: 1.381, curved: true}, () =>
            builder.pose(x, builder.ground(x, z), z, a, () => {
                builder.drum(metal, zinc, 0, 2.128, 0, 0.102, 4.876, 0.062, 8);
                builder.drum(metal, steel, 0, 0.24, 0, 0.125, 0.648, 0.112, 8);

                builder.line(
                    metal,
                    zinc,
                    [
                        [0, 4.53, 0],
                        [0, 4.823, 0.061],
                        [0, 5.024, 0.213],
                        [0, 5.344, 0.835],
                        [0, 5.478, 1.373],
                    ],
                    0.072,
                    0.076,
                    6,
                );

                box(metal, 0x85_88_89, 0, 5.477, 1.424, 0.284, 0.098, 0.573, 0, -0.108);

                box(
                    builder.lamp,
                    builder.light(0xff_ed_cc, 1.835),
                    0,
                    5.414,
                    1.418,
                    0.224,
                    0.056,
                    0.442,
                    0,
                    -0.108,
                );
            }),
        );
    }
};

// the raised edge is cut into short cast sections to follow the gentle slope in the clearing
const island = builder => {
    const point = (i, r, h) => {
        const x = r * Math.cos((i * PI) / 16),
            z = r * Math.sin((i * PI) / 16);

        return [x, builder.ground(x, z) + h, z];
    };

    for (let i = 0; i < 32; i++) {
        builder.rod(
            builder.concrete,
            0xb3_af_a1,
            point(i, 4.081, 0.039),
            point(i + 1, 4.081, 0.039),
            0.147,
            0.193,
        );

        if (i % 8 > 1 && i % 8 !== 7) {
            builder.rod(
                builder.concrete,
                0xca_c9_be,
                point(i, 6.724, -0.018),
                point(i + 1, 6.724, -0.018),
                0.071,
                0.11,
            );
        }
    }

    const tone = 0x55_44_35;

    builder.skin(
        builder.matte,
        tone,
        [0.01, 2.542, 4.025].map(r =>
            Array.from({length: 33}, (_, i) => point(i, r, 0.201 - 0.052 * r)),
        ),
        true,
    );
};

const parkEdges = builder => {
    for (const [k, lane] of tenistyParkLanes.entries()) {
        for (let i = 1; i < lane.length; i++) {
            const [x, z] = lane[i - 1],
                [u, v] = lane[i];

            const l = Math.hypot(u - x, v - z);
            const half = k === 0 || k === 4 ? 1.011 : 1.211;

            for (const s of sides) {
                const point = d => {
                    const px = x + ((u - x) * d) / l - (s * half * (v - z)) / l,
                        pz = z + ((v - z) * d) / l + (s * half * (u - x)) / l;

                    return [px, builder.ground(px, pz) - 0.055, pz];
                };

                let a = point(1.63);

                for (let d = 5.1; d < l + 2.1; d += 3.471) {
                    const b = point(Math.min(l - 1.752, d));
                    builder.rod(builder.concrete, 0xb6_b4_af, a, b, 0.083, 0.086);
                    a = b;
                }
            }
        }
    }
};

const games = builder => {
    const {box, metal, rod} = builder;

    for (const s of sides) {
        const y = builder.ground(0, s * 20.13);

        for (const x of [-1.868, 1.868]) {
            box(metal, white, x, 1.029 + y, s * 19.536, 0.092, 2.284, 0.093);
            rod(metal, white, [x, 2.086 + y, s * 19.536], [x, 0.05 + y, 20.911 * s], 0.065);
            box(metal, steel, x, 0.037 + y, 20.237 * s, 0.05, 0.077, 1.435);
        }

        box(metal, white, 0, 2.098 + y, 19.536 * s, 3.825, 0.099, 0.098);

        for (let i = -9; i <= 9; i++) {
            rod(metal, zinc, [i * 0.191, y, 20.914 * s], [i * 0.191, 2.06 + y, 19.564 * s], 0.018);
        }

        for (let i = 0; i < 10; i++) {
            box(metal, zinc, 0, y + 0.199 * i, (20.914 - 0.127 * i) * s, 3.711, 0.018, 0.018);
        }
    }

    const pt = (x, z) => [x, builder.ground(x, z) + 0.043, z];

    const strip = (x, z, u, v, count) =>
        builder.line(
            builder.matte,
            white,
            Array.from({length: count + 1}, (_, i) =>
                pt(x + ((u - x) * i) / count, z + ((v - z) * i) / count),
            ),
            0.094,
            0.054,
        );

    for (const s of sides) {
        strip(-10.776, s * 19.505, 10.776, s * 19.505, 6);
        strip(10.776 * s, -19.505, 10.776 * s, 19.505, 10);
    }

    strip(-10.776, 0, 10.776, 0, 6);

    builder.line(
        builder.matte,
        white,
        Array.from({length: 27}, (_, i) =>
            pt(Math.cos((i * PI) / 13) * 3.158, Math.sin((i * PI) / 13) * 3.158),
        ),
        0.074,
        0.039,
    );
};

const wicket = builder => {
    const {box, metal} = builder;

    for (const x of [-1.384, 1.384]) {
        box(metal, 0x30_4d_46, x, 1.091, 0, 0.194, 2.436, 0.224);
        builder.drum(metal, 0x36_49_46, x, 2.335, 0, 0.189, 0.157, 0.041, 4, PI * 0.25);
    }

    for (const y of [0.139, 1.069, 1.921]) {
        box(metal, 0x30_4d_46, 0, y, 0, 2.684, 0.066, 0.059);
    }

    for (let i = -7; i <= 7; i++) {
        box(metal, 0x30_4d_46, 0.171 * i, 0.957, 0, 0.029, 1.884, 0.036);
    }

    box(metal, blue, -0.855, 1.39, 0.075, 0.732, 0.42, 0.055);
    builder.panel(builder.letters('ШКОЛА № 12'), 0xff_ff_ff, -0.852, 1.389, 0.109, 0.639, 0.153);
};

const gardenPlay = builder => {
    const {box, metal, matte} = builder;

    const orange = 0xf5_9a_36,
        yellow = 0xfb_d5_3a;

    const u = -4.95;

    for (const x of [u - 1, u + 1]) {
        for (const z of [-0.962, 0.962]) {
            box(metal, blue, x, 1.259, z, 0.121, 2.833, 0.123);
        }
    }

    box(matte, orange, u, 1.183, 0, 2.068, 0.217, 2.058);
    builder.drum(metal, blue, u, 3.132, 0, 1.911, 0.973, 0.13, 4, PI * 0.25);

    for (const s of sides) {
        box(matte, yellow, u + s, 1.656, 0, 0.073, 0.791, 1.897);

        builder.line(
            metal,
            orange,
            [
                [u + 0.564 * s, 1.391, 0.901],
                [u + 0.564 * s, 0.452, 3.342],
                [u + 0.564 * s, 0.411, 3.86],
            ],
            0.105,
            0.276,
        );
    }

    box(metal, zinc, u, 0.734, 2.11, 1.111, 0.087, 2.631, 0, 0.389);
    box(metal, zinc, u, 0.244, 3.636, 1.117, 0.081, 0.639);

    for (let i = 0; i < 5; i++) {
        box(matte, orange, u, 0.149 + i * 0.23, -2.613 + i * 0.361, 1.192, 0.129, 0.365);
    }

    builder.pose(3.21, 0, 0, 0, () => buildWoodenSwings(builder));
};

export const buildTenistyPark = site => {
    const {x, z} = tenistyParkOrigin,
        f = createSiteFrame(x, z);

    const place = ([u, v, a], fn, range, extent) =>
        site(createSiteFrame(...f.at(u, v), a), fn, range, extent);

    site(f, groveLighting, 346, 146);
    site(f, parkEdges, 247, 146);
    place(tenistyFlowerBedCenter, island, 226, 8);

    for (const q of tenistyParkBenches) {
        place(q, tenistyBench, 158, 3);
    }

    for (const q of tenistyParkGates) {
        place(q, p => buildParkingBarrier(p, -2.899, 0, 0, 5.716), 248, 7);
    }

    place([-225.24, -11.02], buildTenistyChimney, 832, 4);
    place(tenistyCourtyardPlayground, gardenPlay, 243, 11);
    place(school12FieldCenter, games, 297, 27);
    place(school12GatePosition, wicket, 216, 3);
    place([56.97, -159.938, -0.052], gardenPlay, 244, 11);

    place(
        [56.088, -142.47, -0.052],
        builder => {
            builder.pose(3.02, 0, 0, 0, () => buildWoodenSwings(builder, false));

            for (const placeX of [-5.819, -3.213]) {
                for (const s of sides) {
                    builder.drum(
                        builder.metal,
                        blue,
                        placeX,
                        1.15,
                        s * 0.939,
                        0.064,
                        2.464,
                        0.066,
                        8,
                    );

                    builder.box(builder.metal, 0xd5_84_32, placeX, 2.302, 0, 0.086, 0.093, 1.911);
                }
            }

            for (let i = 0; i < 7; i++) {
                builder.box(
                    builder.metal,
                    0x42_7b_ab,
                    -4.516,
                    2.164,
                    (i - 3) * 0.286,
                    2.756,
                    0.047,
                    0.049,
                );
            }
        },
        176,
        9,
    );
};
