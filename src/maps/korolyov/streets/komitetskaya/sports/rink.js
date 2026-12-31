import {
    buildBasketballHoop,
    createFieldLines,
    mat,
} from '../../../../../city/furniture/sports-ground.js';

import {baskets, cabins, courtLights, rinkBoards, shelters} from './rink-plan.js';

const {PI} = Math;
const ivory = 0xef_eb_d5;
const blue = 0x1d_4c_8e;
const navy = 0x1b_35_61;
const silver = 0x9b_a2_a0;
const rubber = 0x42_65_54;
const red = 0x93_48_41;
const ochre = 0xe6_ac_37;
const seatBlue = 0x17_52_ab;
const sides = [-1, 1];

const courtSurface = builder => {
    const rows = [];

    for (let i = 0; i <= 36; i++) {
        const v = 14 * Math.cos((i * PI) / 36);
        const w = 23 + Math.sqrt(36 - Math.max(0, Math.abs(v) - 8) ** 2);

        rows.push(
            Array.from({length: 36}, (_, j) => {
                const x = w * (j / 17.5 - 1);
                return [x, builder.ground(x, v) + 0.056, v];
            }),
        );
    }

    builder.skin(builder.matte, rubber, rows);
    const {line, arc} = createFieldLines(builder, 0.096);
    line(0, -13.7, 0, 13.7);
    arc(0, 0, 3.257);

    for (const s of sides) {
        line(-24.731, s * 11.531, 24.731, s * 11.531);
        line(s * 26.983, -9.957, s * 26.983, 9.957);
        const start = s > 0 ? PI / 2 : -PI / 2;
        arc(26.983 * s, 0, 5.719, start, start + PI, 0.072, 0xe5_d1_93);
    }

    for (const x of baskets) {
        for (const s of sides) {
            buildBasketballHoop(builder, x, 13.837 * s, s, 0.046);

            mat(
                builder,
                x - 2.147,
                Math.min(7.325 * s, 12.673 * s),
                x + 2.147,
                Math.max(7.325 * s, 12.673 * s),
                red,
                0.077,
            );

            const start = s > 0 ? PI : 0;
            line(x - 7.479, 12.673 * s, x + 7.479, 12.673 * s);
            line(x + 7.479 * s, -12.673, x + 7.479 * s, 12.673);
            line(x - 2.147, 7.325 * s, x + 2.147, 7.325 * s);

            for (const sign of sides) {
                line(x + sign * 2.147, s * 12.673, x + sign * 2.147, s * 7.325);
            }

            arc(x, s * 7.325, 1.763, start, start + PI);
            arc(x, s * 11.762, 6.586, start, start + PI, 0.062);
        }

        line(x - 7.479, 0, x + 7.479, 0);
        arc(x, 0, 1.692);
    }
};

const meshScreen = builder =>
    builder.graphic(
        'komitetskaya-ball-stop',
        384,
        384,
        ctx => {
            ctx.strokeStyle = '#323d50';
            ctx.lineWidth = 1.21;
            ctx.beginPath();

            for (let i = -32; i <= 64; i++) {
                for (const s of sides) {
                    ctx.moveTo(i * 12, 0);
                    ctx.lineTo(i * 12 + 384 * s, 384);
                }
            }

            ctx.stroke();
        },
        true,
    );

const buildBoards = builder => {
    const {box, metal, matte, level, pose, panel} = builder;
    const mesh = meshScreen(builder);

    rinkBoards((x, z, a, w) => {
        const c = Math.cos(a) * w * 0.5,
            s = Math.sin(a) * w * 0.5;

        const hi = builder.ground(x + c, z + s),
            lo = builder.ground(x - c, z - s);

        const n = Math.ceil(w / 2.453);
        const section = w / n;

        pose(
            x,
            (lo + hi) / 2,
            z,
            a,
            () => {
                box(matte, blue, 0, 0.561, 0, w + 0.028, 1.272, 0.124);
                box(matte, ivory, 0, 0.645, 0.076, w + 0.027, 1.079, 0.044);
                box(metal, ochre, 0, 0.146, 0.094, w + 0.023, 0.171, 0.037);
                box(metal, navy, 0, 1.214, 0, w + 0.041, 0.08, 0.189);
                box(metal, navy, 0, 3.383, 0, w + 0.033, 0.059, 0.061);

                for (let i = 0; i <= n; i++) {
                    const u = -w * 0.5 + i * section;
                    box(metal, navy, u, 2.284, -0.014, 0.055, 2.201, 0.066);
                    box(metal, silver, u, 0.586, -0.088, 0.057, 1.223, 0.081);
                }

                level(155);

                for (let i = 0; i < n; i++) {
                    for (const side of [0, PI]) {
                        panel(
                            mesh,
                            0xff_ff_ff,
                            -w * 0.5 + (i + 0.5) * section,
                            2.286,
                            -0.025,
                            section,
                            2.17,
                            side,
                        );
                    }
                }

                level();
            },
            1,
            0,
            Math.atan2(hi - lo, w),
        );
    });
};

const goal = builder => {
    const {box, metal, rod, level} = builder;
    const dark = 0x27_2d_35;

    for (const s of sides) {
        const x = s * 1.541;
        box(metal, ivory, x, 1.036, 0, 0.094, 2.082, 0.094);
        rod(metal, ivory, [x, 2.028, 0], [x, 1.957, -0.691], 0.065);
        rod(metal, ivory, [x, 1.957, -0.691], [x, 0.049, -1.167], 0.046);
        box(metal, ivory, x, 0.065, -0.584, 0.057, 0.063, 1.188);

        for (let i = 0; i < 5; i++) {
            box(metal, dark, x, 0.119 + i * 0.406, 0, 0.099, 0.206, 0.101);
        }
    }

    box(metal, ivory, 0, 2.042, 0, 3.164, 0.089, 0.092);
    box(metal, ivory, 0, 1.96, -0.692, 3.12, 0.059, 0.066);

    for (let i = -3; i <= 3; i++) {
        box(metal, dark, i * 0.405, 2.042, 0, 0.209, 0.097, 0.097);
    }

    level(124);

    for (let i = -12; i <= 12; i++) {
        rod(metal, ivory, [i * 0.127, 0.033, -1.175], [i * 0.127, 1.943, -0.698], 0.012);
    }

    for (let i = 0; i <= 15; i++) {
        box(metal, ivory, 0, 0.052 + i * 0.126, -1.172 + i * 0.031, 3.05, 0.011, 0.013);
    }

    level();
};

// the small red-and-green court beyond the benches still has its older linework
const practiceCourt = builder => {
    const green = 0x60_7e_68;
    const faded = 0xd4_c5_9f;
    mat(builder, -27.223, 24.413, 7.828, 44.917, green, 0.063);
    mat(builder, -17.952, 24.489, -2.564, 44.889, 0xa2_64_54, 0.077);
    const {arc, line} = createFieldLines(builder, 0.094);

    for (const s of sides) {
        const u = -9.698 + s * 16.623;
        line(u, 25.322, u, 44.029, 0.065, faded);
        line(-26.321, 34.676 + 9.354 * s, 6.925, 34.676 + 9.354 * s, 0.065, faded);
        const a = s > 0 ? PI * 0.5 : -PI * 0.5;
        arc(u, 34.676, 5.174, a, a + PI, 0.061, faded);
    }

    line(-9.698, 25.322, -9.698, 44.029, 0.076, faded);
    arc(-9.698, 34.676, 2.499, 0, 2 * PI, 0.069, faded);
};

const seatRow = (builder, n, y, z, step) => {
    const {box, metal, matte, level} = builder;
    box(metal, navy, 0, y + 0.34, z, step * n, 0.142, 0.197);
    level(262);

    for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) * 0.5) * step;
        box(matte, seatBlue, x, y + 0.429, z, 0.456, 0.082, 0.448, 0, 0.044);
        box(matte, seatBlue, x, y + 0.631, z - 0.243, 0.452, 0.424, 0.075, 0, -0.157);
    }

    level();
};

const stand = builder => {
    const {box, metal, matte} = builder;

    for (const s of [0, 1]) {
        const y = 0.261 + s * 0.376,
            z = 0.412 - s * 0.867;

        box(matte, 0x77_65_5b, 0, y * 0.5 - 0.105, z, 20.781, y + 0.203, 0.896);
        seatRow(builder, 38, y, z, 0.523);

        for (let i = -6; i <= 6; i++) {
            box(metal, navy, i * 1.644, y + 0.176, z, 0.085, 0.368, 0.114);
        }
    }

    box(metal, blue, 0, 1.632, -0.935, 20.869, 0.082, 0.082);

    for (let i = -6; i <= 6; i++) {
        box(metal, blue, i * 1.712, 0.796, -0.935, 0.075, 1.687, 0.092);
    }

    for (const s of sides) {
        box(metal, blue, 0, 0.822 + s * 0.309, 1.019, 20.781, 0.067, 0.067);
    }

    for (let i = -6; i <= 6; i++) {
        box(metal, blue, i * 1.712, 0.556, 1.019, 0.055, 1.173, 0.064);
    }
};

const rib = x =>
    Array.from({length: 13}, (_, i) => {
        const a = (i * PI) / 19;
        return [x, 0.693 + 1.452 * Math.sin(a), 0.413 - 1.206 * Math.cos(a)];
    });

const shelter = builder => {
    const {box, metal, skin, level} = builder;
    seatRow(builder, 13, 0.057, 0.081, 0.529);

    for (const s of sides) {
        skin(builder.glass, 0x5d_91_b1, [rib(-3.724), rib(3.724)], s > 0);
    }

    box(metal, blue, 0, 0.357, -0.793, 7.465, 0.707, 0.11);

    for (let i = -2; i <= 2; i++) {
        const x = i * 1.838;
        builder.line(metal, blue, rib(x), 0.079, 0.061);
        box(metal, navy, x, 0.211, 0.119, 0.097, 0.531, 0.114);
    }

    level(230);
    box(metal, navy, 0, 2.03, 0.906, 7.444, 0.074, 0.065);
    level();
};

const portableCabin = builder => {
    const {box, metal} = builder;
    box(metal, 0xef_ec_e2, 0, 1.332, 0, 5.747, 2.688, 2.36);
    box(metal, silver, 0, 2.694, 0, 5.856, 0.109, 2.453);

    for (const x of [-2.793, 2.793]) {
        box(metal, blue, x, 1.332, 0, 0.113, 2.693, 2.411);
    }

    box(metal, blue, 0, 1.372, 1.175, 5.618, 2.503, 0.049);
    box(metal, ivory, -1.851, 1.228, 1.216, 1.014, 2.237, 0.093);
    box(metal, navy, -1.851, 1.23, 1.273, 0.891, 2.124, 0.068);
    box(metal, ivory, 1.072, 1.874, 1.221, 1.559, 1.028, 0.137);
    box(builder.glass, 0x69_7d_8b, 1.072, 1.877, 1.307, 1.436, 0.915, 0.067);
};

export const buildSchoolRink = builder => {
    const {box, pose, metal, ground} = builder;
    courtSurface(builder);
    buildBoards(builder);
    practiceCourt(builder);

    for (const s of sides) {
        pose(s * 27.284, ground(s * 27.284, 0) + 0.057, 0, (s * PI) / 2, () => goal(builder));
    }

    pose(1.273, ground(1.273, -16.091), -16.091, 0, () => stand(builder));

    for (const x of shelters) {
        pose(x, ground(x, 15.872), 15.872, PI, () => shelter(builder));
    }

    for (const z of cabins) {
        pose(-29.632, ground(-29.632, z), z, z > 18 ? 0 : PI, () => portableCabin(builder));
    }

    for (const [x, z] of courtLights) {
        const y = ground(x, z);
        builder.drum(metal, silver, x, y + 5.881, z, 0.145, 12.024, 0.072, 9);
        box(metal, silver, x, y + 11.931, z, 1.458, 0.098, 0.134);

        for (const s of sides) {
            box(
                metal,
                navy,
                x + 0.388 * s,
                y + 12.125,
                z,
                0.616,
                0.484,
                0.248,
                0,
                -0.589 * Math.sign(z),
            );

            box(
                metal,
                ivory,
                x + 0.388 * s,
                y + 12.036,
                z - 0.129 * Math.sign(z),
                0.547,
                0.398,
                0.064,
                0,
                -0.589 * Math.sign(z),
            );
        }
    }
};
