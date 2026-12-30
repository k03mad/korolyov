import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallStyle, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildSchoolVestibule,
    buildSchoolRoof,
    buildCampusFlag,
} from '../../buildings/facades/campus.js';
import {
    tracedWalls,
    casements,
    buildPorticoFlags,
    buildOuterLadder,
} from '../../buildings/facades/civic-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const light = 0xf0_ed_e5;
const grey = 0x9d_97_93;
const coal = 0x41_3b_39;
const copper = 0xaa_78_54;
const buff = 0xe6_c8_93;
const wine = 0x77_37_2e;
const wall = 0xe2_db_cf;
const apricot = 0xc1_96_82;

// the white window panels on Oktyabrskaya have a recessed yellow strip in the middle
const municipalFront = (builder, w) => {
    const {box, metal, matte} = builder;
    const gap = w / 8;
    const door = -w * 0.5 + gap * 1.5;

    for (let i = 0; i < 8; i++) {
        const u = (i - 3.5) * gap;
        const base = i === 1 ? 4.451 : 0.944;

        casements(builder, u, 0.126, gap, i === 1 ? 2 : 3, {
            base,
            h: 3.506,
            n: 2,
            tile: wallFinish.whiteBrick,
            width: i === 1 ? 1.848 : 1.55,
            height: 1.924,
            tint: buff,
            seed: 0.212 * i,
            cap: 0.779,
            plinth: i === 1 ? 0 : wine,
        });

        box(matte, light, u, 3.98, 0.202, gap + 0.006, 0.438, 0.104);

        for (let j = 0; j < 2; j++) {
            const y = 4.46 + j * 3.506;
            box(matte, light, u, y, 0.224, gap * 0.797, 1.601, 0.219);
            box(metal, 0x82_87_87, u, y + 0.742, 0.336, gap * 0.801, 0.123, 0.241);
        }

        for (let j = 0; j <= 2; j++) {
            const y = 1.575 + j * 3.506;

            if (i === 1 && j === 0) {
                continue;
            }

            for (const s of sides) {
                const x = u + s * gap * 0.252;
                box(matte, buff, x + s * 0.949, y + 0.998, 0.209, 0.536, 2.214, 0.157);

                if (j === 0) {
                    builder.level(141);

                    for (let k = -3; k <= 3; k++) {
                        box(metal, coal, x + k * 0.183, y + 0.961, 0.246, 0.022, 1.913, 0.033);
                    }

                    for (let k = 0; k < 4; k++) {
                        box(metal, coal, x, y + 0.237 + k * 0.478, 0.237, 1.472, 0.023, 0.032);
                    }

                    builder.level();
                }
            }

            if (i > 1 && (i * 7 + j) % 4 !== 2) {
                buildCondenser(builder, u + 2.663, y - 0.267, 0.317, -1, 0.736);
            }
        }

        if (i === 1 || i === 4 || i === 7) {
            buildRainPipe(builder, u + gap * 0.467, 12.214, 0.333);
        }
    }

    box(matte, light, 0, 11.947, 0.24, w, 1.204, 0.217);
    box(metal, grey, 0, 12.566, 0.346, w + 0.39, 0.135, 0.316);
    box(matte, buff, door, 2.063, 0.259, 6.287, 4.657, 0.284);

    arch(builder, door, 10.392, 0.463, 1.413, 0.247, {
        rise: 1.071,
        fill: 0x5e_68_66,
        rim: light,
        width: 0.252,
        top: 0x99_94_94,
    });

    for (const s of sides) {
        box(metal, light, door + s * 0.456, 10.818, 0.329, 0.073, 0.884, 0.091);
    }

    for (const s of sides) {
        box(matte, light, door + s * 2.091, 2.158, 2.958, 0.646, 4.506, 0.708);
        box(builder.concrete, grey, door + s * 2.091, 0.239, 2.958, 0.784, 0.733, 0.869);
        box(matte, 0x95_28_33, door + s * 1.621, 2.209, 0.481, 0.686, 0.951, 0.103);
    }

    buildPorticoFlags(builder, door, 4.857, 2.978, 1.084);
    addAddressPlate(builder, 'Октябрьская', '1', -22.01, 4.983, 0.416);
};

export const buildOktyabrskaya1Council = (builder, building) => {
    tracedWalls(
        builder,
        building,
        12.514,
        buff,
        (i, w) => {
            if (i === 4) {
                return municipalFront(builder, w);
            }

            casements(builder, 0, 0.123, w, 3, {
                n: Math.round(w / (i === 5 ? 5.233 : 3.297)),
                h: 3.507,
                base: 0.938,
                cap: 1.079,
                tint: buff,
                tile: wallFinish.whiteBrick,
                plinth: wine,
                width: 1.624,
                units: i === 2 ? 0.37 : 0.179,
                pipe: i % 2 === 0,
                seed: i * 0.143,
            });

            builder.box(builder.matte, light, 0, 11.959, 0.143, w + 0.03, 1.148, 0.122);

            if (i === 2) {
                buildOuterLadder(builder, -w * 0.322, 0.151, 12.444);
            }
        },
        0x85_76_69,
    );

    builder.pose(0, 0, 4.309, 0, () =>
        buildSlateRoof(builder, 49.738, 13.214, 12.557, 1.893, 0x76_68_61, 3),
    );

    builder.pose(-17.649, 0, -1.23, PI * 0.5, () =>
        buildSlateRoof(builder, 19.494, 14.116, 12.55, 1.854, 0x85_67_59, 1),
    );

    buildSchoolVestibule(builder, -15.248, 10.897, 0, {
        steps: 4,
        w: 2.266,
        h: 2.569,
        span: 7.145,
        trims: light,
        roof: 4.772,
        depth: 3.126,
        stoop: 2.833,
    });

    buildCampusFlag(builder, -9.17, 16.365, builder.ground(-9.17, 16.365), 11.848);

    buildSchoolVestibule(builder, 12.717, -1.911, PI, {
        steps: 5,
        roof: 3.882,
        w: 2.231,
        trims: 0x79_6f_63,
        rail: true,
    });
};

const scales = (builder, u, y, z) => {
    const {rod, metal, box} = builder;
    const gold = 0xc3_9a_49;

    const ring = Array.from({length: 19}, (_, i) => [
        u + 0.38 * Math.cos((i * PI) / 9),
        y + 0.38 * Math.sin((i * PI) / 9),
        z,
    ]);

    builder.line(metal, gold, ring, 0.051, 0.041, 6);
    box(metal, gold, u, y, z, 0.041, 0.574, 0.059);
    box(metal, gold, u, y + 0.119, z, 0.489, 0.05, 0.058);

    for (const s of sides) {
        const x = u + s * 0.186;

        for (const k of sides) {
            rod(metal, gold, [x, y + 0.124, z], [x + k * 0.083, y - 0.089, z], 0.019);
        }

        box(metal, gold, x, y - 0.102, z, 0.206, 0.029, 0.048);
    }
};

// the main foot gate is aligned with the porch, the motor gate is set into the left return
const justiceFence = (builder, start, end, z, angle = 0) => {
    const {box, metal, rod} = builder;

    const n = Math.max(1, Math.round((end - start) / 2.956)),
        step = (end - start) / n;

    const dy = builder.ground(start, z);

    const ground = k => builder.ground(start + k * Math.cos(angle), z + k * Math.sin(angle)) - dy;

    builder.pose(start, dy, z, angle, () => {
        for (let i = 0; i <= n; i++) {
            const x = i * step,
                y = ground(x);

            box(metal, coal, x, y + 1.062, 0, 0.112, 2.466, 0.129);
            box(metal, 0x5c_53_50, x, y + 2.273, 0, 0.144, 0.082, 0.148);

            if (i === n) {
                continue;
            }

            const u = x + step * 0.5;
            const h = ground(u);
            box(builder.concrete, 0x9c_90_81, u, h - 0.031, 0, step, 0.461, 0.182);
            box(metal, coal, u, h + 0.326, 0, step, 0.079, 0.081);

            const hoop = [0, 1].map(t =>
                Array.from({length: 13}, (_, j) => {
                    const k = j / 12;
                    const d = x + step * k;
                    return [d, ground(d) + 1.75 + 0.271 * t + 0.337 * Math.sin(k * PI), 0];
                }),
            );

            for (const a of hoop) {
                builder.line(metal, coal, a, 0.049, 0.043);
            }

            for (let j = 1; j < 12; j++) {
                const [v, s] = hoop[1][j];
                rod(metal, coal, [v, ground(v) + 0.171, 0], [v, s + 0.153, 0], 0.033, 0.041);
            }

            if (i % 2 === 0) {
                scales(builder, u, h + 1.18, 0.047);
            }
        }
    });
};

export const buildKominterna2Courthouse = (builder, building) => {
    const {box, metal, matte} = builder;
    const door = -5.311;

    tracedWalls(builder, building, 11.826, wall, (i, w) => {
        if (i === 1) {
            box(matte, apricot, 0, 5.763, 0.071, w, 12.011, 0.188);

            buildGlassRibbon(
                builder,
                [
                    [-1.987, 0.217],
                    [1.979, 0.217],
                ],
                0.91,
                11.344,
                {n: 4, rows: 6, h: 1.745, unit: 2, tint: 0xb5_c2_c6, blue: true, recess: 0.077},
            );

            for (let j = 0; j < 5; j++) {
                const s = j % 2 ? 1 : -1,
                    y = 1.332 + j * 1.814;

                builder.rod(
                    metal,
                    light,
                    [-s * 1.861, y, 0.311],
                    [s * 1.861, y + 1.792, 0.311],
                    0.047,
                );
            }

            return;
        }

        if (i === 7) {
            casements(builder, 0, 0.126, w, 2, {
                base: 4.125,
                h: 3.478,
                n: 10,
                width: 3.117,
                height: 2.194,
                tile: wallFinish.render,
                tint: wall,
                kind: wallStyle.transom,
                seed: 0.78,
                cap: 0.743,
                plinth: 0,
            });

            casements(builder, 0, 0.128, w, 1, {
                base: 0.537,
                h: 3.589,
                n: 10,
                width: 2.674,
                height: 2.278,
                tile: wallFinish.render,
                tint: wall,
                seed: 0.694,
                cap: 0,
                plinth: 0x6a_48_3d,
            });

            for (const s of sides) {
                box(matte, apricot, s * (w * 0.5 - 0.202), 5.829, 0.19, 0.44, 12.026, 0.256);
            }

            return;
        }

        casements(builder, 0, 0.117, w, 3, {
            h: 3.541,
            base: 0.547,
            cap: 0.65,
            tint: wall,
            width: 1.989,
            height: 2.086,
            tile: wallFinish.render,
            pipe: i % 3 === 0,
            seed: 0.267 + i * 0.381,
        });

        if (i === 3) {
            buildOuterLadder(builder, 1.246, 0.155, 11.736);
        }
    });

    buildSchoolRoof(builder, 1.865, 9.588, 35.484, 13.599, 12.024, 4);
    buildSchoolRoof(builder, -9.482, -7.453, 10.312, 17.465, 12.021, 2);

    buildSchoolVestibule(builder, door, 17.53, 0, {
        steps: 4,
        w: 5.339,
        span: 9.236,
        h: 3.219,
        trims: wine,
        shade: 0x6a_41_2d,
        posts: true,
        depth: 3.322,
        roof: 4.626,
        stoop: 2.474,
    });

    box(matte, wine, door, 4.283, 20.981, 9.351, 1.059, 0.229);

    buildChannelLetters(
        builder,
        'КОРОЛЁВСКИЙ ГОРОДСКОЙ СУД',
        door,
        4.284,
        21.127,
        8.782,
        0.453,
        0xf5_df_9b,
        0x47_28_24,
        0.08,
        1.13,
    );

    for (const s of sides) {
        box(matte, wine, door + s * 3.365, 2.318, 17.713, 0.811, 1.061, 0.124);
        box(matte, 0x56_37_2e, door + s * 3.846, 1.883, 20.312, 0.53, 4.287, 0.474);
    }

    buildPorticoFlags(builder, -15.218, 3.328, 18.066, 0.876);
    addAddressPlate(builder, 'Коминтерна', '2', -14.633, 3.161, 17.91);
    justiceFence(builder, -23.76, -6.956, 29.621);
    justiceFence(builder, -3.721, 24.382, 29.621);
    justiceFence(builder, 24.382, 47.211, 29.621, -PI * 0.5);
    justiceFence(builder, -23.76, -15.869, 29.621, -PI * 0.5);
    justiceFence(builder, -23.76, -7.1, 14.186, -PI * 0.5);

    for (const s of sides) {
        const a = door + s * 1.624,
            y = builder.ground(a, 29.62);

        box(metal, coal, a, y + 1.122, 29.62, 0.199, 2.52, 0.194);
        builder.orb(metal, copper, a, y + 2.476, 29.62, 0.119, 0.201, 0.117, 7);
    }
};

export const buildOktyabrskaya3 = (builder, building) => {
    const ochre = 0xf1_d9_9f;

    tracedWalls(builder, building, 13.362, ochre, (i, w) => {
        casements(builder, 0, 0.097, w, 4, {
            h: 3.065,
            base: 0.799,
            cap: 0.29,
            tint: ochre,
            width: i === 6 ? 1.569 : 1.732,
            height: 1.65,
            tile: wallFinish.render,
            kind: wallStyle.flat,
            plinth: 0x63_63_65,
            pipe: i % 3 === 0,
            units: 0.04,
            seed: 0.18 + i * 0.342,
        });

        if (i === 7) {
            buildOuterLadder(builder, 1.405, 0.137, 13.161);
        }
    });

    builder.pose(3.616, 0, -14.661, PI * 0.5, () =>
        buildSlateRoof(builder, 32.13, 14.231, 13.382, 1.812, 0x78_77_77, 1),
    );

    builder.pose(-3.288, 0, 15.596, PI * 0.5, () =>
        buildSlateRoof(builder, 29.442, 15.131, 13.381, 1.863, 0x88_88_82, 2),
    );

    buildSchoolVestibule(builder, 10.529, -13.183, -PI * 0.5, {
        steps: 6,
        w: 1.398,
        roof: 0,
        solid: true,
        rail: true,
        door: 0x5a_37_33,
        stoop: 1.549,
    });

    builder.pose(10.592, 0, -13.166, -PI * 0.5, () => {
        arch(builder, 0, 3.491, 2.416, 1.468, 2.454, {
            rise: 0.679,
            rim: coal,
            top: 0x32_51_48,
            width: 0.049,
            fill: 0,
        });

        for (const s of sides) {
            builder.rod(
                builder.metal,
                coal,
                [s * 1.384, 2.37, 0],
                [s * 1.384, 3.451, 2.366],
                0.055,
            );

            builder.box(builder.metal, coal, s * 1.384, 3.482, 1.15, 0.061, 0.084, 2.473);
        }

        builder.box(builder.matte, 0xab_9c_66, 0, 2.941, 0.398, 0.984, 0.291, 0.043);
        builder.panel(builder.letters('ЛИНГВА МАСТЕР'), 0x45_3e_32, 0, 2.941, 0.431, 0.926, 0.134);
    });

    buildSchoolVestibule(builder, -10.511, 12.926, PI * 0.5, {
        steps: 4,
        w: 1.937,
        roof: 3.824,
        depth: 1.73,
        rail: true,
    });

    builder.box(builder.metal, coal, 7.382, 1.143, 1.624, 1.39, 2.334, 0.178);
    builder.box(builder.metal, grey, 7.827, 1.142, 1.737, 0.06, 0.465, 0.083);
    builder.box(builder.metal, coal, 7.382, 2.562, 1.961, 1.784, 0.097, 1.166);
    addAddressPlate(builder, 'Октябрьская', '3', -9.003, 2.782, 29.834);
};
