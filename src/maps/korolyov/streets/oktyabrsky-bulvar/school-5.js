import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildClassroomWindows,
    buildSchoolRoof,
    buildSchoolVestibule,
    buildCampusFlag,
} from '../../buildings/facades/campus.js';
import {createBrickMuralMaterial} from '../../buildings/murals/railway-art.js';
import {buildHelicalSlide} from '../../parks/playgrounds/playground-equipment.js';
import {buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

import {mashenkaPlayShelters} from './school-5-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const sand = 0xe7_be_96;
const stone = 0xbe_b4_a4;
const cream = 0xef_e9_dc;
const iron = 0x52_53_54;
const wine = 0x80_46_32;
const grey = 0x8a_88_82;

const track = builder => {
    const {box, metal, matte} = builder;
    const site = builder.data.sports.playingFields.find(b => b.i === 979);

    if (!site) {
        return;
    }

    const [x, z] = builder.f.local(site.x, site.z);
    builder.level(451);

    for (const s of [-1, 1]) {
        const u = x + 27.71 * s,
            v = z + s * 0.438;

        builder.pose(u, builder.ground(u, v), v, s * half + 0.017, () => {
            builder.line(
                metal,
                cream,
                [
                    [-2.518, -0.13, 0],
                    [-2.518, 2.073, 0],
                    [2.518, 2.073, 0],
                    [2.518, -0.13, 0],
                ],
                0.081,
                0.081,
                6,
            );

            for (const q of [-1, 1]) {
                builder.line(
                    metal,
                    grey,
                    [
                        [q * 2.507, 2.03, 0],
                        [q * 2.507, 2.022, -0.725],
                        [q * 2.507, 0.136, -1.37],
                        [q * 2.507, 0.13, 0],
                    ],
                    0.053,
                );
            }

            for (let j = 0; j < 25; j++) {
                const a = 0.209 * j - 2.508;

                builder.line(
                    matte,
                    0x89_93_87,
                    [
                        [a, 2.034, 0],
                        [a, 1.932, -0.754],
                        [a, 0.217, -1.373],
                    ],
                    0.014,
                );
            }

            for (let k = 0; k < 10; k++) {
                box(
                    matte,
                    0x89_93_87,
                    0,
                    0.213 + 0.192 * k,
                    -1.37 + 0.066 * k,
                    5.013,
                    0.014,
                    0.013,
                );
            }
        });
    }

    for (const i of [0, 1, 2]) {
        const trackX = 61.61 + i * 7.75,
            trackZ = -28.26;

        builder.pose(trackX, builder.ground(trackX, trackZ), trackZ, -0.016, () => {
            for (let j = 0; j < 4; j++) {
                const q = j * 1.468 - 2.174;
                const height = 2.533 - 0.236 * j;

                builder.drum(
                    metal,
                    0x25_5e_92,
                    q,
                    height * 0.5 - 0.18,
                    0,
                    0.071,
                    height + 0.384,
                    0.072,
                    7,
                );

                builder.drum(metal, 0xe3_9c_30, q, height - 0.136, 0, 0.086, 0.117, 0.086, 7);

                if (j > 0) {
                    box(metal, 0xaf_aa_a4, q - 0.728, height - 0.143, 0, 1.422, 0.066, 0.071);
                }
            }
        });
    }

    builder.level();
};

const schoolWindows = (builder, w, bays, door = 0, poster = false) => {
    const h = 3.384;
    const step = w / bays;

    const common = {
        h,
        color: sand,
        posts: 0xd9_c4_a5,
        plinth: 0xc2_b3_9f,
        cap: 0.654,
        seed: 0.39 + w * 0.06741,
        downpipe: true,
    };

    if (door) {
        const n = door === 1 ? 2 : 3;
        const u = (door === 1 ? 0.5 : -0.5) * step;
        const width = step * n;

        for (const dir of [-1, 1]) {
            const l = dir < 0 ? -w * 0.5 : u + width * 0.5;
            const r = dir < 0 ? u - width * 0.5 : w * 0.5;

            buildClassroomWindows(builder, (l + r) * 0.5, 0, r - l, Math.round((r - l) / step), 3, {
                ...common,
                seed: common.seed + 0.472 * dir,
            });
        }

        buildClassroomWindows(builder, u, 0, width, n, 2, {
            ...common,
            base: 0.613 + h,
            baseWall: false,
        });

        if (door === 1) {
            buildClassroomWindows(builder, u, -2.36, width + 0.019, n, 1, {
                ...common,
                cap: 0,
                width: 1.829,
            });

            builder.box(builder.concrete, stone, u, 3.951, -1.173, width + 0.028, 0.194, 2.41);

            for (let j = 0; j <= n; j++) {
                const x = u + width * (j / n - 0.5);
                builder.box(builder.matte, 0xd6_ac_87, x, 1.82, -0.26, 0.51, 4.418, 0.655);
                builder.box(builder.concrete, stone, x, 0.16, -0.26, 0.58, 1.067, 0.726);

                if (j === 1) {
                    continue;
                }

                builder.pose(x, 0, -1.18, half * (j ? -1 : 1), () => {
                    buildElevation(builder, {
                        w: 2.396,
                        base: -0.543,
                        h: 4.559,
                        width: 0,
                        tile: wallFinish.whiteBrick,
                        color: sand,
                    });
                });
            }
        } else {
            buildElevation(builder, {
                x: u,
                w: width,
                base: -0.72,
                h: 4.717,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: sand,
            });

            builder.box(builder.concrete, 0xb6_ac_a0, u, -0.034, -0.016, width, 1.289, 0.123);
        }
    } else {
        buildClassroomWindows(builder, 0, 0, w, bays, 3, common);
    }

    if (poster) {
        addAddressPlate(builder, 'Октябрьский бульвар', '33', w * 0.5 - 2.184, 3.874, 0.212);
    }
};

// a ring of classrooms encloses a second garden with its own stairwell glazing
export const buildSchool5 = (builder, building) => {
    const {box, metal, matte} = builder;

    const {w} = building,
        d = building.l,
        top = 11.419;

    const front = -w / 22;
    builder.pose(0, 0, d * 0.5, 0, () => schoolWindows(builder, w, 11, 2, true));
    builder.pose(0, 0, -d * 0.5, PI, () => schoolWindows(builder, w, 11));
    builder.pose(-w * 0.5, 0, 0, half, () => schoolWindows(builder, d, 8, 1));
    builder.pose(w * 0.5, 0, 0, -half, () => schoolWindows(builder, d, 8));
    const left = -21.18;
    const right = 8.825;
    const back = -8.415;
    const walk = 11.764;

    const inner = (x, z, a, innerWidth, n) =>
        builder.pose(x, 0, z, a, () => {
            buildClassroomWindows(builder, 0, 0, innerWidth, n, 3, {
                h: 3.384,
                cap: 0.654,
                color: 0xdf_b4_84,
                posts: 0xd3_aa_80,
                seed: 0.461 + x * 0.151,
            });
        });

    for (const s of [-1, 1]) {
        inner((left + right) * 0.5, s > 0 ? walk : back, s > 0 ? PI : 0, right - left, 5);
        inner(s > 0 ? right : left, (walk + back) * 0.5, s * half, walk - back, 4);
    }

    const roof = (l, t, r, v, n) =>
        buildSchoolRoof(builder, (l + r) * 0.5, (t + v) * 0.5, r - l, v - t, top, n);

    roof(-w * 0.5, -d * 0.5, w * 0.5, back, 7);
    roof(-w * 0.5, walk, w * 0.5, d * 0.5, 5);
    roof(-w * 0.5, back, left, walk, 1);
    roof(right, back, w * 0.5, walk, 2);
    box(matte, 0xc0_ad_87, 13.93, top + 0.827, -15.217, 3.588, 2.157, 7.777);
    box(metal, iron, 13.969, top + 1.902, -15.217, 3.881, 0.105, 8.028);
    box(matte, 0x59_53_52, 13.93, top + 0.609, -11.263, 1.341, 1.538, 0.086);

    buildSchoolVestibule(builder, front, d * 0.5, 0, {
        w: 8.512,
        h: 2.998,
        steps: 4,
        ramp: 7.682,
        rail: true,
        roof: 4.445,
        depth: 8.516,
        span: 13.643,
        posts: true,
        trims: 0xe9_e6_d9,
        shade: 0x75_6f_69,
        stoop: 2.115,
    });

    buildSchoolVestibule(builder, -w * 0.5 + 2.271, 2.714, half, {
        w: 3.759,
        h: 2.614,
        steps: 2,
        roof: 0,
    });

    buildSchoolVestibule(builder, -11.121, walk, PI, {
        w: 3.614,
        steps: 3,
        h: 2.481,
        rail: true,
        roof: 3.661,
        depth: 1.66,
    });

    buildSchoolVestibule(builder, 24.396, -d * 0.5, PI, {
        w: 2.391,
        h: 2.479,
        solid: true,
        door: wine,
        steps: 4,
        flights: true,
        rail: true,
    });

    const sign = buildStoreStrips(builder, 'school-5', [
        ['ШКОЛА № 5', '284d7b', 'e9d892', 'городской округ Королёв'],
        ['МЫ ВМЕСТЕ', '295f9e', 'ffffff', 'СПОРТИВНЫЙ КЛУБ'],
    ]);

    sign(0, front - 5.217, 2.374, d * 0.5 + 0.214, 1.27, 0.735);

    builder.pose(-8.619, builder.ground(-8.619, 52.26), 52.26, -0.218, () =>
        sign(1, 0, 1.224, 0.013, 2.811, 0.798),
    );

    buildCampusFlag(builder, front - 9.314, 27.977, 0.147, 8.349);
    builder.level(268);

    for (let i = 0; i < 6; i++) {
        box(metal, 0xe7_b9_30, front, 0.842 - i * 0.129, 24.102 + 0.247 * i, 6.767, 0.027, 0.077);
    }

    for (let i = 0; i < 13; i++) {
        box(metal, 0x75_73_72, front + (i - 6) * 1.03, 3.971, 26.197, 0.027, 0.219, 8.328);
    }

    for (let i = 0; i < 12; i++) {
        box(
            matte,
            i % 2 ? 0xef_ea_dc : 0x42_44_43,
            -0.69 + 5.774 * i,
            11.548,
            -18.478,
            0.032,
            0.417,
            0.031,
        );
    }

    builder.level();

    for (const u of [-15.412, -4.785, 3.428]) {
        for (const z of [-3.418, 5.74]) {
            if (z > 0 && u < -12) {
                continue;
            }

            const base = builder.ground(u, z);
            box(matte, 0x54_42_38, u, base + 0.061, z, 3.116, 0.138, 3.143);

            for (const s of [-1, 1]) {
                box(builder.concrete, stone, u + 1.564 * s, base + 0.14, z, 0.193, 0.317, 3.338);
                box(builder.concrete, stone, u, base + 0.14, z + 1.564 * s, 3.338, 0.317, 0.191);
            }
        }
    }

    track(builder);
};

// stucco archivolt, round attic vents and tall sashes on the youth centre
const clubFace = (builder, front) => {
    const {box, metal, matte} = builder;
    const peak = 7.167;
    const w = 20.836;
    const edge = 3.687;

    buildElevation(builder, {
        w,
        base: -0.723,
        h: edge + 0.735,
        width: 0,
        tile: wallFinish.render,
        color: 0xf9_db_77,
    });

    builder.skin(matte, 0xf3_d6_72, [
        [
            [-w / 2, edge, 0],
            [0, edge, 0],
            [w / 2, edge, 0],
        ],
        [
            [-w / 2, edge, 0],
            [0, peak, 0],
            [w / 2, edge, 0],
        ],
    ]);

    box(builder.concrete, 0x83_74_5e, 0, -0.077, 0.003, w, 0.873, 0.12);

    const windows = [
        [-8.574, 1.51],
        [-5.936, 1.583],
        [-3.059, 2.057],
        [3.059, 2.057],
        [5.936, 1.583],
        [8.574, 1.51],
    ];

    for (const [x, width] of windows) {
        const high = Math.abs(x) < 4;
        const y = high ? 0.399 : 0.218;
        const h = high ? 4.07 : 3.113;

        buildElevation(builder, {
            x,
            z: 0.067,
            w: width + 0.316,
            base: y,
            h,
            width,
            height: high ? 2.846 : 2.089,
            tile: wallFinish.render,
            kind: wallStyle.transom,
            color: 0xf9_dc_74,
            seed: 0.15 * x,
        });

        if (!high) {
            continue;
        }

        for (const s of [-1, 1]) {
            box(matte, cream, x + 1.091 * s, 2.623, 0.106, 0.131, 3.638, 0.213);
            box(matte, cream, x, 2.618 + s * 1.766, 0.142, 2.29, 0.138, 0.261);
        }

        for (let i = -1; i <= 1; i++) {
            box(metal, 0xaf_91_61, x + i * 0.503, 2.441, 0.118, 0.043, 2.891, 0.064);
        }
    }

    for (let i = -1; i <= 1; i++) {
        const x = 2.438 * i,
            y = i ? 5.354 : 6.113;

        builder.pose(x, y, 0.043, 0, () => {
            builder.orb(matte, cream, 0, 0, 0.021, 0.474, 0.474, 0.086, 18);
            builder.orb(metal, 0x4a_47_41, 0, 0, 0.091, 0.314, 0.314, 0.06, 18);

            for (let b = -3; b <= 3; b++) {
                box(
                    metal,
                    0x76_71_6b,
                    0,
                    b * 0.069,
                    0.171,
                    0.596 * Math.cos(b * 0.188),
                    0.042,
                    0.061,
                );
            }
        });
    }

    box(matte, 0xe5_d6_bb, 0, 1.924, 0.094, 2.586, 3.934, 0.191);
    builder.orb(matte, 0xe9_d9_bc, 0, 3.735, 0.02, 1.281, 1.279, 0.133, 24);

    for (const s of [-1, 1]) {
        box(matte, cream, s * 1.305, 1.932, 0.23, 0.184, 3.794, 0.24);
        box(matte, cream, s * 1.313, 3.611, 0.257, 0.311, 0.176, 0.288);
    }

    for (const r of [1.209, 1.38]) {
        builder.line(
            matte,
            cream,
            Array.from({length: 25}, (_, i) => [
                r * Math.cos((i * PI) / 24),
                3.761 + r * Math.sin((i * PI) / 24),
                0.267,
            ]),
            0.126,
            0.165,
            6,
        );
    }

    buildSchoolVestibule(builder, 0, 0.115, 0, {
        w: 1.761,
        h: 2.499,
        solid: true,
        door: 0x35_31_2d,
        steps: 3,
        roof: 0,
    });

    if (front) {
        const sign = buildStoreStrips(builder, 'cvr-orbita', [
            ['ЦЕНТР «ОРБИТА»', '334563', 'f9df97', 'дополнительное образование'],
        ]);

        sign(0, -2.864, 0.597, 0.314, 1.42, 0.498);
        sign(0, 0, 3.346, 0.269, 1.406, 0.487);
        addAddressPlate(builder, 'проспект Королёва', '14Б', 6.243, 3.653, 0.173);
    }
};

export const buildOrbitaYouthClub = builder => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * 11.356, s > 0 ? 0 : PI, () => clubFace(builder, s > 0));

        builder.pose(s * 10.416, 0, 0, -s * half, () => {
            buildClassroomWindows(builder, 0, 0, 22.731, 8, 1, {
                base: 0.224,
                h: 3.373,
                cap: 0.134,
                plinth: 0x89_6a_55,
                width: 1.697,
                height: 2.102,
                color: 0xf6_d8_74,
                tile: wallFinish.render,
            });
        });

        box(metal, 0x69_6b_6b, s * 5.422, 5.424, 0, 11.636, 0.21, 23.767, 0, 0, -s * 0.322);

        for (const side of [-1, 1]) {
            box(
                matte,
                cream,
                s * 5.415,
                5.301,
                side * 11.563,
                11.607,
                0.192,
                0.191,
                0,
                0,
                -s * 0.322,
            );
        }
    }

    box(metal, 0x69_6c_72, 0, 7.191, 0, 0.416, 0.17, 23.769);

    buildSchoolVestibule(builder, -10.416, -1.449, half, {
        w: 1.981,
        h: 2.744,
        steps: 1,
        solid: true,
        roof: 3.241,
        depth: 1.27,
    });

    builder.level(386);

    builder.pose(-6.981, builder.ground(-6.981, 24.778), 24.778, -0.066, () =>
        buildHelicalSlide(builder, true),
    );

    builder.pose(
        -66.616,
        builder.ground(-66.616, 14.299),
        14.299,
        -1.417,
        () => buildHelicalSlide(builder),
        0.87,
    );

    builder.level();
};

// blue sky and the worn rainbow on the end wall of the single-storey wing
const rainbow = (ctx, w, h, rnd) => {
    const disc = (color, x, y, r, t = r) => {
        ctx.beginPath();
        ctx.ellipse(x, y, r, t, 0, 0, 2 * PI);
        ctx.fillStyle = color;
        ctx.fill();
    };

    ctx.fillStyle = '#48acde';
    ctx.fillRect(0, 0, w, h);
    disc('#fbca60', w - 0.334, 0.164, 1.176);
    disc('#f9ad55', w - 0.233, 0.238, 0.918);

    for (const [x, y] of [
        [0.66, 0.497],
        [2.14, 0.763],
        [5.387, 1.251],
        [8.445, 1.783],
    ]) {
        for (let i = 0; i < 5; i++) {
            disc(
                '#dee9de',
                x + (i - 2) * 0.214,
                y - 0.076 * Math.sin(i),
                0.264,
                0.138 + 0.126 * rnd(),
            );
        }
    }

    const inks = ['#d24133', '#e47834', '#fcce4f', '#4ca25e', '#4487aa', '#533666'];

    for (let i = 0; i < inks.length; i++) {
        ctx.strokeStyle = inks[i];
        ctx.lineWidth = 0.159;
        ctx.beginPath();
        ctx.ellipse(3.69, h + 0.751, 5.133 - 0.141 * i, 3.257 - 0.141 * i, 0, 3.578, 5.965);
        ctx.stroke();
    }

    disc('#ede9ce', 3.76, h + 0.812, 4.428, 2.447);

    for (let i = 0; i < 42; i++) {
        disc(
            i % 2 ? '#579278' : '#318367',
            0.05 + (i * w) / 42,
            h + 0.1,
            0.261 + rnd() * 0.233,
            0.462 + rnd() * 0.487,
        );
    }

    for (const i of [1, 2.09, 4, 8.398]) {
        disc('#a47035', i, h - 0.892, 0.046, 0.592);

        for (let j = 0; j < 7; j++) {
            disc(
                j % 2 ? '#60a056' : '#4c956a',
                i + (rnd() - 0.5) * 0.406,
                h - 1.228 + rnd() * 0.363,
                0.243,
            );
        }
    }

    const x = 6.441,
        y = h - 1.236;

    disc('#dbc8a4', x, y - 0.436, 0.324, 0.593);

    for (const s of [-1, 1]) {
        disc('#d3bc98', x + s * 0.162, y - 1.347, 0.118, 0.417);
        disc('#f0c699', x + s * 0.162, y - 1.348, 0.064, 0.263);
        disc('#ebe0ca', x + s * 0.253, y + 0.084, 0.161, 0.124);
    }

    disc('#d5c3a2', x, y - 0.966, 0.416, 0.348);

    for (const s of [-1, 1]) {
        disc('#273942', x + s * 0.161, y - 1.035, 0.04);
    }

    disc('#824343', x, y - 0.883, 0.076, 0.057);

    for (let i = 0; i < 80; i++) {
        disc(i % 2 ? '#faf0ba' : '#ecc553', w * rnd(), h - rnd() * 0.639, 0.041);
    }

    for (let i = 0; i < 50; i++) {
        disc('#bfa58d', w * rnd(), h - 0.161 * rnd(), 0.019 + rnd() * 0.27, 0.24 * rnd());
    }
};

export const buildMashenkaPreschool = (builder, building) => {
    const {box, metal} = builder;

    const loop = building.loops[0],
        pts = [];

    for (let i = 0; i < loop.length; i += 2) {
        pts.push(builder.f.local(loop[i] * 0.1, loop[i + 1] * 0.1));
    }

    const top = 7.781;

    for (let i = 0; i < pts.length; i++) {
        const [x, z] = pts[i],
            [u, v] = pts[(i + 1) % pts.length];

        const w = Math.hypot(u - x, v - z);
        const low = i === 13 || i === 14 || i === 15;

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            const n = Math.max(1, Math.round(w / (low ? 3.381 : 3.757)));

            const options = {
                tile: wallFinish.silicate,
                kind: wallStyle.transom,
                color: 0xe8_de_cf,
                h: 3.286,
                base: 0.855,
                posts: i % 2 ? 0 : 0xca_c1_b2,
                plinth: 0x9d_76_63,
                width: i === 14 ? 0 : Math.min(2.458, w / n - 0.768),
                height: 1.955,
                cap: low ? 0.467 : 0.354,
                downpipe: i % 3 === 0,
                seed: 0.9736 * i,
            };

            if (i === 15) {
                buildClassroomWindows(builder, (w - 5.62) * 0.5, 0, 5.62, 2, 1, options);
                buildClassroomWindows(builder, -2.81, 0, w - 5.62, n - 2, 2, options);
            } else {
                buildClassroomWindows(builder, 0, 0, w, n, low ? 1 : 2, options);
            }

            if (i === 14) {
                const art = createBrickMuralMaterial(builder, 'rainbow-20', w, 3.744, rainbow);
                builder.panel(art, cream, 0, 2.528, 0.215, w - 0.036, 3.744);
                box(metal, 0x76_51_3a, 0, 4.486, 0.157, w + 0.24, 0.122, 0.493);
            }
        });
    }

    // white brick classroom fingers facing the garden, with the low connector facing the street
    for (const [l, t, r, v, y, n] of [
        [-37.86, -11.88, -22.14, 8.065, top, 3],
        [-25.26, 1.549, 32.29, 12.96, top, 5],
        [-9.33, -12.028, 4.978, 1.555, top, 2],
        [17.888, -12.939, 32.315, 1.868, top, 2],
        [32.315, 3.64, 37.849, 12.949, 4.608, 0],
    ]) {
        buildSchoolRoof(builder, (l + r) * 0.5, (t + v) * 0.5, r - l, v - t, y, n);
    }

    builder.pose(32.282, 0, 8.312, -half, () => {
        buildClassroomWindows(builder, 0, 0, 9.418, 3, 1, {
            base: 4.226,
            h: 3.226,
            cap: 0.321,
            baseWall: false,
            width: 0,
            color: 0xe6_d9_cd,
            tile: wallFinish.silicate,
        });
    });

    const doors = [
        [19.766, 12.966, 0],
        [-13.328, 12.966, 0],
        [-30.711, 8.074, 0],
        [-2.814, -12.02, PI],
        [25.27, -12.964, PI],
    ];

    for (const [i, [x, z, a]] of doors.entries()) {
        buildSchoolVestibule(builder, x, z, a, {
            w: 2.069,
            steps: i ? 3 : 4,
            door: i ? 0x5d_65_70 : 0x35_55_7d,
            solid: true,
            h: 2.448,
            roof: 3.388,
            depth: 1.442,
            rail: true,
            shade: 0x7d_7a_71,
        });
    }

    const sign = buildStoreStrips(builder, 'mashenka', [
        ['Детский сад № 20 «Машенька»', 'bab9ac', '8d352b', '', 'bold 64px Arial'],
    ]);

    sign(0, 19.766, 3.061, 13.314, 2.793, 0.381);
    addAddressPlate(builder, 'проспект Королёва', '5Г', 26.328, 3.873, 13.135);

    for (const u of [4.546, 5.116]) {
        box(metal, 0x5c_4c_48, u, 4.181, 13.336, 0.071, 8.466, 0.064);

        for (let i = 0; i < 8; i++) {
            box(metal, 0x5c_4c_48, u, 0.522 + i * 1.024, 13.123, 0.059, 0.054, 0.481);
        }
    }

    for (let i = 0; i < 25; i++) {
        box(metal, 0x62_54_4c, 4.83, 1.225 + i * 0.287, 13.334, 0.61, 0.039, 0.037);
    }

    builder.level(343);

    for (const [x, z, a, tint] of mashenkaPlayShelters) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, tint));
        const play = z < 0 ? z + 6.489 : z - 6.537;

        builder.pose(x, builder.ground(x, play), play, a, () =>
            buildSpringRider(builder, Math.sin(x) * 0.206, tint === 0x48_89_88),
        );
    }

    builder.pose(
        -14.163,
        builder.ground(-14.163, -12.823),
        -12.823,
        PI,
        () => buildHelicalSlide(builder),
        0.77,
    );

    builder.level();
};
