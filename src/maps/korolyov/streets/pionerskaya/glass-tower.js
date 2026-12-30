import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRoof,
    buildGlassRibbon,
} from '../../../../city/architecture/curtain-wall.js';

import {
    GLASS_TOWER_BASE_HEIGHT,
    GLASS_TOWER_FLOOR_HEIGHT,
    GLASS_TOWER_PODIUM_HEIGHT,
    GLASS_TOWER_WING_HEIGHT,
    GLASS_TOWER_CROWN_HEIGHT,
    GLASS_TOWER_DISC_HEIGHT,
    glassTowerHub,
    glassTowerWestOutline,
    glassTowerFrontCurve,
    glassTowerSideOutline,
} from './glass-tower-plan.js';

const {PI} = Math,
    tau = PI * 2;

const seal = 0x30_3b_48;
const black = 0x1e_29_32;
const steel = 0x83_89_91;
const bright = 0xb6_bd_c2;

const glass = {
    step: 1.393,
    h: GLASS_TOWER_FLOOR_HEIGHT,
    recess: 0.549,
    silver: true,
    tint: 0x34_43_54,
    unit: 3,
};

const loop = points => [...points, points[0]];

const plate = (builder, curve, y, h, tint = seal, thick = 0.152) => {
    for (let i = 1; i < curve.length; i++) {
        const [x, z] = curve[i - 1],
            [u, v] = curve[i];

        builder.box(
            builder.metal,
            tint,
            (x + u) * 0.5,
            y,
            (z + v) * 0.5,
            Math.hypot(u - x, v - z) + 0.061,
            h,
            thick,
            Math.atan2(v - z, u - x),
        );
    }
};

const edge = (builder, x, z, y, h, tint = seal, w = 0.186) => {
    builder.box(builder.metal, tint, x, y + h * 0.5, z, w, h, w);
};

// an open strip of stacked slabs between the curved stair core and the service wing
const recess = builder => {
    const {box, metal, matte, level} = builder;

    box(
        matte,
        0x15_1f_29,
        -16.194,
        (GLASS_TOWER_WING_HEIGHT + GLASS_TOWER_BASE_HEIGHT) * 0.5,
        8.678,
        1.028,
        GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT,
        5.121,
    );

    box(
        metal,
        0x27_39_45,
        -19.475,
        GLASS_TOWER_WING_HEIGHT * 0.5,
        11.601,
        6.113,
        GLASS_TOWER_WING_HEIGHT,
        1.832,
    );

    for (let i = 0; i < 8; i++) {
        const y = GLASS_TOWER_BASE_HEIGHT + i * GLASS_TOWER_FLOOR_HEIGHT;
        box(matte, 0x88_81_77, -20.221, y, 7.823, 7.511, 0.418, 5.336);

        box(
            matte,
            0x1d_21_21,
            -20.105,
            y + GLASS_TOWER_FLOOR_HEIGHT * 0.493,
            7.778,
            0.232,
            GLASS_TOWER_FLOOR_HEIGHT - 0.362,
            5.518,
        );

        box(matte, 0x37_3a_3d, -17.775, y + 0.421, 10.741, 2.833, 0.732, 0.314);
        level(312);
        box(metal, steel, -23.825, y + 0.974, 7.773, 0.069, 0.061, 5.317);

        for (let j = 0; j <= 4; j++) {
            edge(builder, -23.821, 5.142 + j * 1.323, y, 0.972, steel, 0.052);
        }

        for (const s of [-1, 1]) {
            box(
                metal,
                black,
                -23.612,
                y + 2.146,
                7.71 + s * 2.523,
                0.187,
                GLASS_TOWER_FLOOR_HEIGHT,
                0.193,
            );
        }

        level();
    }

    box(metal, seal, -20.519, GLASS_TOWER_WING_HEIGHT - 0.24, 7.66, 7.271, 0.548, 5.736);
    const turn = ellipse(-21.047, 8.703, 3.727, 3.727, PI, -PI, 27);

    buildGlassRibbon(
        builder,
        turn,
        GLASS_TOWER_WING_HEIGHT - 0.161,
        GLASS_TOWER_WING_HEIGHT + 3.777,
        {...glass, n: 14, rows: 1, recess: 0.689},
    );

    builder.drum(
        metal,
        seal,
        -21.047,
        GLASS_TOWER_WING_HEIGHT + 3.778,
        8.703,
        3.798,
        0.493,
        3.798,
        28,
    );

    box(metal, seal, -11.693, GLASS_TOWER_WING_HEIGHT + 3.221, 7.597, 18.652, 1.473, 3.66);
    level(644);

    for (const a of [-1, 1]) {
        box(
            metal,
            steel,
            -11.648,
            GLASS_TOWER_WING_HEIGHT + 3.222,
            7.597 + 1.846 * a,
            18.765,
            0.093,
            0.074,
        );
    }

    plate(builder, turn, GLASS_TOWER_WING_HEIGHT + 5.164, 0.106, steel, 0.101);

    for (let i = 0; i < 27; i += 2) {
        edge(builder, ...turn[i], GLASS_TOWER_WING_HEIGHT + 3.9, 1.293, steel, 0.094);
    }

    for (const [x, z] of [
        [-5.144, 3.482],
        [0.413, 4.285],
        [13.792, 7.38],
    ]) {
        box(metal, 0x4c_53_5e, x, GLASS_TOWER_WING_HEIGHT + 1.1, z, 3.196, 2.286, 6.292);
        box(metal, bright, x, GLASS_TOWER_WING_HEIGHT + 2.302, z, 3.318, 0.153, 6.463);
    }

    level();
};

const observation = builder => {
    const [x, z] = glassTowerHub;
    const {box, drum, matte, metal, level} = builder;
    const r = 12.247;
    const h = 14.603;
    const round = ellipse(x, z, r, r, PI * 0.5, PI * 0.5 - tau, 54);
    const neck = ellipse(x, z, 9.847, 9.847, PI * 0.5, PI * 0.5 - tau, 42);
    drum(metal, seal, x, GLASS_TOWER_PODIUM_HEIGHT + 0.124, z, r, 0.61, r, 54);
    drum(matte, black, x, GLASS_TOWER_PODIUM_HEIGHT - 0.085, z, r - 0.152, 0.236, r - 0.011, 54);

    buildGlassRibbon(builder, round, GLASS_TOWER_PODIUM_HEIGHT, GLASS_TOWER_CROWN_HEIGHT, {
        ...glass,
        n: 54,
        recess: 0.538,
        seed: 0.117,
    });

    plate(builder, round, GLASS_TOWER_CROWN_HEIGHT - 0.071, 0.233);
    drum(metal, black, x, GLASS_TOWER_CROWN_HEIGHT - 0.073, z, r, 0.17, r, 54);
    const raised = GLASS_TOWER_DISC_HEIGHT - 1.446;

    buildGlassRibbon(builder, neck, GLASS_TOWER_CROWN_HEIGHT, raised, {
        ...glass,
        n: 42,
        rows: 2,
        recess: 0.49,
        seed: 0.615,
    });

    plate(builder, neck, GLASS_TOWER_CROWN_HEIGHT + 0.677, 0.447, black, 0.311);
    drum(metal, 0x45_49_54, x, raised - 0.173, z, 11.616, 0.436, h - 0.227, 66);
    drum(metal, 0x87_8a_8d, x, raised + 0.071, z, h, 0.261, h, 66);
    drum(matte, 0x62_66_71, x, GLASS_TOWER_DISC_HEIGHT - 0.69, z, h - 0.164, 1.306, h - 0.224, 66);
    drum(metal, bright, x, GLASS_TOWER_DISC_HEIGHT - 0.089, z, h - 0.112, 0.189, h - 0.153, 66);
    level(584);

    for (let j = 0; j < 54; j++) {
        const a = PI * 0.5 - (j * tau) / 54,
            c = Math.cos(a),
            s = Math.sin(a);

        const radius = 11.823;

        box(
            metal,
            j % 3 ? seal : steel,
            x + c * radius,
            raised - 0.219,
            z + s * radius,
            5.338,
            0.314,
            0.11,
            a,
        );

        if (j % 9 === 0) {
            const k = h - 0.814;

            edge(
                builder,
                x + c * k,
                z + s * k,
                GLASS_TOWER_DISC_HEIGHT - 0.015,
                3.714,
                steel,
                0.065,
            );

            builder.orb(
                builder.lamp,
                builder.light(0xff_3d_26, 0.633),
                x + c * k,
                GLASS_TOWER_DISC_HEIGHT + 0.236,
                z + s * k,
                0.115,
                0.118,
                0.115,
                7,
            );
        }

        if (j % 3 === 0) {
            edge(
                builder,
                ...round[j],
                GLASS_TOWER_PODIUM_HEIGHT,
                GLASS_TOWER_CROWN_HEIGHT - GLASS_TOWER_PODIUM_HEIGHT,
                0x4a_57_66,
                0.082,
            );
        }

        if (j % 2 === 0) {
            box(
                metal,
                0x60_69_74,
                x + (h - 0.087) * c,
                GLASS_TOWER_DISC_HEIGHT - 0.723,
                z + (h - 0.087) * s,
                0.083,
                1.087,
                0.051,
                a,
            );
        }
    }

    level();
};

export const buildPionerskayaGlassTower = builder => {
    const {box, metal, granite, level} = builder;

    const outer = loop(glassTowerWestOutline),
        service = loop(glassTowerSideOutline);

    const curve = [...glassTowerFrontCurve, ...glassTowerWestOutline.slice(7, 21)];
    const low = GLASS_TOWER_BASE_HEIGHT - (GLASS_TOWER_BASE_HEIGHT + 0.674) * 0.5;
    plate(builder, curve, low, GLASS_TOWER_BASE_HEIGHT + 0.674, black, 0.376);

    for (const shape of [outer, service]) {
        plate(builder, shape, low, GLASS_TOWER_BASE_HEIGHT + 0.674, black, 0.685);
        plate(builder, shape, GLASS_TOWER_BASE_HEIGHT - 0.141, 0.714, 0x34_3d_47, 0.779);
    }

    for (const [x, z] of curve) {
        box(granite, 0x75_7b_80, x, low, z, 0.431, GLASS_TOWER_BASE_HEIGHT + 0.587, 0.516);
    }

    buildGlassRibbon(builder, outer, GLASS_TOWER_BASE_HEIGHT, GLASS_TOWER_WING_HEIGHT, {
        ...glass,
        rows: 8,
        seed: 0.409,
    });

    buildGlassRibbon(
        builder,
        glassTowerFrontCurve,
        GLASS_TOWER_BASE_HEIGHT,
        GLASS_TOWER_PODIUM_HEIGHT,
        {...glass, rows: 4, seed: 0.377},
    );

    buildGlassRibbon(
        builder,
        glassTowerSideOutline.slice(3, 7),
        GLASS_TOWER_BASE_HEIGHT,
        GLASS_TOWER_WING_HEIGHT - 1.874,
        {...glass, recess: 0.731, rows: 8, step: 1.41},
    );

    box(
        metal,
        black,
        -21.675,
        (GLASS_TOWER_WING_HEIGHT + GLASS_TOWER_BASE_HEIGHT) * 0.5 - 0.82,
        10.312,
        3.675,
        GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT - 1.614,
        3.178,
    );

    buildGlassRoof(builder, glassTowerWestOutline, GLASS_TOWER_WING_HEIGHT, 0.529, seal);
    buildGlassRoof(builder, glassTowerSideOutline, GLASS_TOWER_WING_HEIGHT - 1.884, 0.573, seal);
    plate(builder, curve, GLASS_TOWER_BASE_HEIGHT + 0.218, 0.383);

    for (const j of [7, 9, 13, 16, 20, 21]) {
        const [x, z] = glassTowerWestOutline[j];

        edge(
            builder,
            x,
            z,
            GLASS_TOWER_BASE_HEIGHT,
            GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT,
            seal,
            j === 16 ? 0.963 : 0.296,
        );
    }

    edge(
        builder,
        1.754,
        -14.722,
        GLASS_TOWER_BASE_HEIGHT,
        GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT,
        seal,
        0.497,
    );

    box(
        metal,
        seal,
        29.872,
        (GLASS_TOWER_WING_HEIGHT + GLASS_TOWER_BASE_HEIGHT) * 0.5,
        10.324,
        0.286,
        GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT,
        1.154,
    );

    box(
        metal,
        seal,
        29.872,
        (GLASS_TOWER_WING_HEIGHT + GLASS_TOWER_BASE_HEIGHT) * 0.5,
        15.344,
        0.369,
        GLASS_TOWER_WING_HEIGHT - GLASS_TOWER_BASE_HEIGHT,
        0.632,
    );

    level(341);

    for (let i = 1; i < 8; i++) {
        plate(
            builder,
            outer,
            GLASS_TOWER_BASE_HEIGHT + i * GLASS_TOWER_FLOOR_HEIGHT,
            0.117,
            0x31_40_57,
            0.213,
        );
    }

    for (let i = 0; i < 2; i++) {
        plate(builder, curve, GLASS_TOWER_BASE_HEIGHT + 0.921 + i * 3.921, 0.157, steel, 0.184);
    }

    for (let i = 5; i <= 8; i++) {
        plate(
            builder,
            outer,
            GLASS_TOWER_BASE_HEIGHT + i * GLASS_TOWER_FLOOR_HEIGHT - 0.623,
            0.053,
            0x63_6e_7b,
            0.147,
        );
    }

    for (let i = 0; i < 11; i++) {
        box(
            metal,
            0x40_46_4e,
            -14.264 + i * 3.981,
            GLASS_TOWER_BASE_HEIGHT - 0.307,
            15.327,
            0.622,
            1.184,
            1.416,
        );
    }

    level();
    recess(builder);
    observation(builder);
};

// the brown brick gable at the bus stop has three unequal window bays and a roof ladder
export const buildPionerskayaOfficeWing = (builder, building) => {
    const {w, l: d} = building;
    const {metal, box, pose, level} = builder;
    const height = 16.171;
    const base = 1.121;
    const h = (height - base) * 0.25;

    const masonry = {
        base,
        h,
        rows: 4,
        height: 2.273,
        color: 0xe1_c3_8f,
        tile: wallFinish.silicate,
        kind: wallStyle.transom,
        seed: 0.386,
    };

    const roof = height + 0.491;
    box(builder.granite, 0x90_84_75, -0.571, 0.167, 0, w + 1.231, 2.074, d + 0.171);
    box(builder.matte, 0x4a_46_42, -0.571, height + 0.249, 0, w + 1.172, 0.529, d + 0.059);
    box(metal, 0x88_56_4a, -0.571, height + 0.146, 0, w + 1.632, 0.354, d + 0.564);
    box(metal, 0x60_61_5c, -0.571, roof, 0, w + 1.887, 0.229, d + 0.761);

    for (const s of [-1, 1]) {
        pose(-0.571, 0, d * 0.5 * s, s < 0 ? PI : 0, () => {
            buildElevation(builder, {
                ...masonry,
                w: w + 1.142,
                width: 2.137,
                n: 35,
                seed: 0.126 + s * 0.463,
            });

            box(metal, 0x76_5d_4f, 0, 15.863, 0.074, w + 1.323, 0.186, 0.211);

            for (let j = 0; j < 7; j++) {
                const x = (j - 3) * 17.834;
                buildRainPipe(builder, x + 2.787, height);

                if ((j + 1) % 3) {
                    buildCondenser(builder, x + 3.478, j % 3 === 0 ? 8.922 : 12.659, 0.124);
                }
            }

            level(226);

            for (let j = 1; j < 4; j++) {
                box(metal, 0x9b_89_64, 0, base + j * h - 0.155, 0.019, w + 1.238, 0.057, 0.058);
            }

            level();
        });

        pose((w * 0.5 + 0.571) * s - 0.571, 0, 0, -s * PI * 0.5, () => {
            if (s > 0) {
                buildElevation(builder, {...masonry, w: d, width: 1.817, n: 4});
            } else {
                const bounds = [-d * 0.5, -3.645, -0.895, 1.951, 4.663, d * 0.5];

                for (let i = 0; i < 5; i++) {
                    const a = bounds[i],
                        t = bounds[i + 1];

                    buildElevation(builder, {
                        ...masonry,
                        w: t - a,
                        x: (a + t) * 0.5,
                        width: [0, 1.016, 1.993, 1.953, 0][i],
                        seed: i * 0.337,
                    });
                }

                for (const y of [5.719, 9.491, 13.245, 15.986]) {
                    box(metal, 0x72_59_47, 0, y, 0.024, d, 0.089, 0.092);
                }

                buildRainPipe(builder, -0.948, height);
                level(268);

                for (const sign of [-1, 1]) {
                    const x = 6.131 + sign * 0.262;
                    box(metal, bright, x, 9.219, 0.418, 0.041, 16.554, 0.05);

                    for (let i = 0; i < 6; i++) {
                        box(metal, steel, x, 2.045 + 2.803 * i, 0.153, 0.045, 0.086, 0.546);
                    }
                }

                for (let j = 0; j < 48; j++) {
                    box(metal, steel, 6.131, 1.827 + j * 0.337, 0.424, 0.552, 0.033, 0.036);
                }

                level();
            }
        });
    }
};
