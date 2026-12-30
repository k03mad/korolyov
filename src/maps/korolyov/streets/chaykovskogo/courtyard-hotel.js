import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {getConvexMirrorMaterial} from '../../infrastructure/convex-mirror.js';

import {
    chaykovskogoPavilion,
    hotelMirror,
    HOTEL_LEFT,
    HOTEL_RIGHT,
    HOTEL_WING,
    HOTEL_BACK,
    HOTEL_FRONT,
    HOTEL_END,
    hotelPassages,
    HOTEL_SHOP_X,
    HOTEL_LOBBY_X,
    hotelCanopies,
} from './courtyard-hotel-plan.js';

const {PI} = Math;
const tiles = 0xef_ee_ea;
const green = 0x9c_a8_99;
const steel = 0x89_8e_8c;
const dark = 0x34_36_3a;
const cream = 0xe6_e1_d8;
const high = 14.487;
const course = 0.573;
const floor = 3.438;
const sill = 3.946;
const centres = [HOTEL_SHOP_X, -13.523, -7.728, -1.95, 3.831, 9.585, HOTEL_LOBBY_X];
const porcelain = {kind: wallStyle.porcelain, tile: wallFinish.render, color: tiles};

// alternating strips of pale ceramic tiles return around the corners and pilasters
const stripes = (builder, x, w, z = 0, base = 0.514, n = 24) => {
    for (let i = 0; i < n; i += 2) {
        builder.box(
            builder.matte,
            green,
            x,
            base + (i + 0.5) * course,
            z,
            w,
            course - 0.007,
            0.024,
        );
    }
};

const wall = (builder, w, n, seed, side = false) => {
    builder.box(builder.metal, 0x69_71_6c, 0, 0.071, -0.142, w, 1.055, 0.282);
    buildElevation(builder, {...porcelain, w, base: 0.508, h: high - 0.508, n, seed, width: 0});

    buildElevation(builder, {
        ...porcelain,
        w: w - 0.04,
        z: 0.011,
        base: sill,
        h: floor,
        n,
        rows: 3,
        seed,
        width: side ? 1.694 : 1.913,
        height: 1.862,
    });

    buildElevation(builder, {
        ...porcelain,
        w: w - 0.05,
        z: 0.01,
        base: 0.509,
        h: floor,
        n,
        seed: seed + 0.095,
        width: side ? 1.71 : 1.974,
        height: 1.914,
    });

    builder.box(builder.metal, steel, 0, high - 0.199, 0.019, w + 0.324, 0.364, 0.377);
    builder.box(builder.metal, 0x87_8e_88, 0, high - 0.507, 0.028, w + 0.376, 0.294, 0.441);
};

const partyWall = builder => {
    const length = HOTEL_WING - HOTEL_LEFT;

    builder.box(
        builder.metal,
        0x68_6f_6b,
        (HOTEL_WING + HOTEL_LEFT) * 0.5,
        0.071,
        -0.121,
        length,
        1.049,
        0.244,
    );

    buildElevation(builder, {
        ...porcelain,
        x: (HOTEL_WING + HOTEL_LEFT) * 0.5,
        w: length,
        h: high - 0.508,
        base: 0.508,
        width: 0,
    });

    for (const [i, x] of centres.entries()) {
        const last = i === 6;
        const width = i === 5 ? 2.249 : 1.973;
        const h = i === 5 ? 1.08 : 1.91;
        const partyWallCourse = x - 1.355 - HOTEL_LEFT;

        const panes = (pos, w, bay, ht, at = 0) => {
            buildElevation(builder, {
                ...porcelain,
                x: pos,
                z: 0.014,
                w,
                base: sill,
                h: floor,
                rows: 3,
                seed: 0.362 + i * 0.216 + at,
                width: bay,
                height: ht,
                course: pos - w * 0.5 - HOTEL_LEFT,
            });
        };

        panes(x, 2.71, width, h);
        panes(x + 2.442, 1.942, 1.124, 1.914, 0.037);

        if (i === 5 || last) {
            buildElevation(builder, {
                ...porcelain,
                x,
                z: 0.018,
                w: 2.71,
                base: 0.711,
                h: 3.214,
                width,
                height: 0.911,
                course: partyWallCourse,
            });
        } else if (!i || i === 1) {
            for (const delta of i ? [0, 2.449] : [2.449]) {
                const w = delta ? 1.115 : 1.943;
                const u = x + delta;
                builder.box(builder.matte, dark, u, 2.206, 0.027, w + 0.158, 2.159, 0.022);
                buildShopInterior(builder, 16, u, 2.207, 0.042, w, 2.008, 0, 0, 1.688);

                for (const y of [1.207, 3.211]) {
                    builder.box(builder.metal, cream, u, y, 0.117, w + 0.105, 0.081, 0.177);
                }

                for (const dx of [-w * 0.5, w * 0.5, ...(delta ? [] : [0])]) {
                    builder.box(builder.metal, cream, u + dx, 2.207, 0.093, 0.076, 2.069, 0.138);
                }
            }
        } else {
            if (!hotelCanopies.some(g => Math.abs(g - x) < 0.6)) {
                buildElevation(builder, {
                    ...porcelain,
                    x,
                    z: 0.016,
                    w: 2.71,
                    base: 0.509,
                    h: floor,
                    seed: 0.292,
                    width: 1.95,
                    height: 1.842,
                    course: partyWallCourse,
                });
            }

            buildElevation(builder, {
                ...porcelain,
                x: x + 2.442,
                z: 0.016,
                w: 1.942,
                base: 0.509,
                h: floor,
                seed: 0.114,
                width: 1.118,
                height: 1.846,
                course: partyWallCourse + 2.8,
            });
        }

        // a few sashes tilt into the reveal
        if (i === 0 || i === 3 || i === 4) {
            const y = sill + floor * (i === 0 ? 1 : 2) + 1.746;
            builder.box(builder.glass, 0x43_4d_52, x + 2.442, y, 0.048, 0.946, 1.799, 0.052);

            builder.box(
                builder.metal,
                0xe6_e1_d9,
                x + 2.442,
                y + 0.815,
                0.149,
                1.011,
                0.088,
                0.301,
                0,
                0.292,
            );
        }
    }

    stripes(builder, HOTEL_LEFT + 1.068, 2.139, 0.028);
    stripes(builder, HOTEL_WING - 0.83, 1.648, 0.028);

    for (const x of [-15.423, -11.608, -3.881, 0.004, 7.648, 11.507, 19.042]) {
        builder.box(builder.matte, 0xe1_e0_da, x, 7.264, 0.216, 0.507, 13.603, 0.43);
        builder.box(builder.metal, 0x69_6d_61, x, 0.245, 0.224, 0.547, 0.518, 0.473);
        stripes(builder, x, 0.523, 0.436);
    }

    builder.box(
        builder.metal,
        0x6a_6d_71,
        (HOTEL_LEFT + HOTEL_WING) * 0.5,
        high - 0.316,
        0.254,
        length + 0.673,
        0.689,
        0.517,
    );

    builder.box(
        builder.metal,
        steel,
        (HOTEL_LEFT + HOTEL_WING) * 0.5,
        high - 0.232,
        0.308,
        length + 0.7,
        0.382,
        0.619,
    );

    builder.box(
        builder.metal,
        0xb7_b9_b6,
        (HOTEL_LEFT + HOTEL_WING) * 0.5,
        high - 0.631,
        0.323,
        length + 0.705,
        0.091,
        0.597,
    );

    builder.level(171);

    for (const [x, y] of [
        [11.983, 3.753],
        [18.644, 6.742],
    ]) {
        buildCondenser(builder, x, y, 0.515, 1, 0.811);
    }

    for (const x of [-21.374, 20.482]) {
        buildRainPipe(builder, x, high - 0.493, 0.098);
    }

    builder.pose(
        -22.516,
        3.424,
        0.166,
        0,
        () => addAddressPlate(builder, 'улица Чайковского', '3В', 0, 0, 0.068),
        0.52,
    );

    builder.level();
};

const rampRail = (builder, x, z, u, v, y, h) => {
    const n = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 1.066));

    for (let i = 0; i <= n; i++) {
        const s = i / n;

        builder.drum(
            builder.metal,
            steel,
            x + (u - x) * s,
            y + (h - y) * s + 0.45,
            z + (v - z) * s,
            0.022,
            0.911,
            0.022,
            6,
        );
    }

    for (const t of [0.128, 0.636, 0.886]) {
        builder.rod(builder.metal, 0xb6_b8_bf, [x, y + t, z], [u, h + t, v], 0.042, 0.042, 6);
    }
};

const steps = (builder, x, z, width, y, h, n, gap) => {
    for (let i = 0; i < n; i++) {
        const rise = y - (h * (i + 1)) / n;

        builder.box(
            builder.matte,
            0xc0_bc_b2,
            x,
            rise * 0.5 - 0.062,
            z + gap * (i + 0.5),
            width,
            rise + 0.117,
            gap + 0.017,
        );

        builder.box(builder.metal, steel, x, rise - 0.023, z + gap * (i + 1), width, 0.024, 0.038);
    }
};

const grocery = builder => {
    const {box, metal, lamp, light, level} = builder;
    const lip = 0.624;

    box(
        builder.granite,
        0x91_8e_85,
        HOTEL_SHOP_X,
        lip * 0.5 - 0.074,
        1.054,
        3.044,
        lip + 0.148,
        2.108,
    );

    steps(builder, HOTEL_SHOP_X, 2.088, 3.134, lip, 0.382, 3, 0.322);
    buildShopInterior(builder, 16, HOTEL_SHOP_X, 1.974, 0.058, 1.943, 2.795);
    buildRecessedEntry(builder, HOTEL_SHOP_X, lip, 0.128, 1.937, 2.431, 0xe7_e2_d9);

    for (const side of [-1, 1]) {
        box(metal, 0xbc_be_b6, HOTEL_SHOP_X + side * 1.229, 2.028, 1.727, 0.168, 2.882, 0.176);
        box(metal, 0x77_7a_76, HOTEL_SHOP_X + side * 1.229, 0.735, 1.727, 0.235, 0.293, 0.224);
    }

    box(metal, 0x0b_77_3f, HOTEL_SHOP_X, 3.693, 0.939, 2.814, 1.011, 1.878);
    box(builder.matte, cream, HOTEL_SHOP_X, 3.166, 0.932, 2.825, 0.077, 1.876);

    for (const dx of [-0.69, 0, 0.694]) {
        box(lamp, light(0xff_ee_ce), HOTEL_SHOP_X + dx, 3.114, 1.273, 0.453, 0.045, 0.244);
    }

    // return the wheelchair ramp just short of the green awning
    const far = -10.328,
        near = HOTEL_SHOP_X + 1.461;

    builder.rod(
        builder.matte,
        0xa8_a3_99,
        [near, lip - 0.177, 1.244],
        [far, 0.023, 1.244],
        0.354,
        1.436,
    );

    const badge = builder.graphic(
        'shop five',
        752,
        179,
        ctx => {
            ctx.fillStyle = '#fffbf2';
            ctx.beginPath();
            ctx.arc(85, 94, 77, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#bf202c';
            ctx.beginPath();
            ctx.arc(85, 94, 67, 0, 2 * PI);
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.font = 'italic 900 133px Arial';
            ctx.fillText('5', 49, 139);
            ctx.fillStyle = '#76ae3c';
            ctx.beginPath();
            ctx.ellipse(82, 25, 37, 12, -0.373, 0, 2 * PI);
            ctx.fill();
            ctx.font = '900 110px Arial';
            ctx.fillStyle = '#c11635';
            ctx.fillText('Пятёрочка', 167, 135, 572);
        },
        true,
    );

    builder.panel(badge, light(0xff_ef_df, 1.13), -13.623, 4.012, 0.536, 4.641, 0.958);
    level(129);

    for (const z of [0.628, 1.887]) {
        rampRail(builder, near, z, far, z, 0.619, 0.197);
    }

    rampRail(builder, HOTEL_SHOP_X - 1.272, 0.071, HOTEL_SHOP_X - 1.272, 1.712, 0.644, 0.644);

    for (const s of [-1, 1]) {
        rampRail(
            builder,
            HOTEL_SHOP_X + s * 1.223,
            1.858,
            HOTEL_SHOP_X + s * 1.223,
            2.955,
            lip,
            0.274,
        );
    }

    for (let i = 0; i < 6; i++) {
        box(metal, 0x20_5d_36, HOTEL_SHOP_X - 1.393 + 0.557 * i, 3.697, 1.892, 0.015, 0.965, 0.026);
    }

    builder.panel(
        builder.letters('8–23'),
        0xec_e9_e6,
        HOTEL_SHOP_X + 1.241,
        2.238,
        1.827,
        0.188,
        0.095,
    );

    level();
};

// roll formed polycarbonate on two steel hoops
const serviceDoor = (builder, x) => {
    const terrace = 0.464;
    builder.box(builder.granite, 0xb6_b0_a4, x, 0.146, 1.114, 2.788, 0.639, 2.259);
    steps(builder, x, 2.231, 2.735, terrace, 0.295, 2, 0.315);
    builder.box(builder.matte, dark, x, 1.605, 0.06, 1.923, 2.246, 0.077);

    for (const s of [-1, 1]) {
        builder.box(builder.metal, 0x82_90_7c, x + s * 0.441, 1.605, 0.146, 0.871, 2.216, 0.146);
        builder.box(builder.metal, 0x34_34_35, x + s * 0.088, 1.68, 0.271, 0.039, 0.249, 0.066);
        builder.box(builder.metal, 0x4c_58_4a, x + s * 1.283, 1.888, 1.996, 0.069, 2.944, 0.074);
    }

    const arc = z =>
        Array.from({length: 11}, (_, i) => [x + (i - 5) * 0.294, 3.717 - 0.0153 * (i - 5) ** 2, z]);

    const a = arc(0.004),
        b = arc(2.162);

    for (let i = 0; i < 10; i++) {
        builder.rod(
            builder.glass,
            0x15_a8_6c,
            [(a[i][0] + b[i][0]) * 0.5, b[i][1], 1.081],
            [(a[i + 1][0] + b[i + 1][0]) * 0.5, b[i + 1][1], 1.081],
            0.055,
            2.161,
        );
    }

    builder.line(builder.metal, 0x20_6e_4e, a, 0.062);
    builder.line(builder.metal, 0x19_69_46, b, 0.059);

    builder.box(
        builder.lamp,
        builder.light(0x13_91_4b, 0.681),
        x,
        3.316,
        0.088,
        2.774,
        0.471,
        0.068,
    );

    builder.level(137);

    for (const i of [0, 5, 10]) {
        builder.rod(builder.metal, 0x26_74_51, a[i], b[i], 0.047);
    }

    for (const dx of [-1.238, 1.238]) {
        rampRail(builder, x + dx, 0.033, x + dx, 1.954, terrace, terrace);
    }

    builder.box(builder.lamp, builder.light(0x9f_ef_b4), x, 3.188, 0.141, 0.493, 0.123, 0.114);
    builder.level();
};

const hostel = builder => {
    const {box, metal, lamp, light} = builder;
    const lip = 0.529;

    box(
        builder.granite,
        0xab_aa_9f,
        HOTEL_LOBBY_X,
        lip * 0.5 - 0.146,
        1.147,
        5.808,
        lip + 0.289,
        2.296,
    );

    steps(builder, HOTEL_LOBBY_X, 2.262, 5.938, lip, 0.471, 4, 0.312);
    const door = HOTEL_LOBBY_X - 1.865;
    box(builder.matte, 0xf0_f0_ee, HOTEL_LOBBY_X, 2.004, 0.137, 5.348, 3.119, 0.197);
    box(builder.glass, 0x3e_44_4b, door, 1.678, 0.263, 1.551, 2.262, 0.044);
    buildRecessedEntry(builder, door, lip, 0.281, 1.538, 2.337, 0xe2_df_d8);
    box(metal, dark, HOTEL_LOBBY_X - 2.469, 2.079, 2.048, 0.088, 3.133, 0.102);
    box(metal, 0x48_44_41, HOTEL_LOBBY_X, 3.979, 1.407, 5.735, 0.601, 2.771);
    box(metal, 0x8f_68_49, HOTEL_LOBBY_X + 2.42, 2.149, 1.377, 0.388, 3.311, 2.664);
    box(metal, 0x96_6d_42, HOTEL_LOBBY_X, 3.978, 1.422, 5.681, 0.442, 2.794);
    box(builder.matte, 0x66_60_51, HOTEL_LOBBY_X, 3.676, 1.387, 5.692, 0.094, 2.72);

    for (const u of [-1.994, -0.186, 1.886]) {
        box(lamp, light(0xff_dd_aa), HOTEL_LOBBY_X + u, 3.602, 1.461, 0.397, 0.088, 0.197);
    }

    builder.orb(metal, 0x51_63_7a, HOTEL_LOBBY_X - 0.125, 2.329, 0.288, 0.547, 0.547, 0.103, 24);

    builder.orb(
        lamp,
        light(0xbb_d8_ff),
        HOTEL_LOBBY_X - 0.125,
        2.329,
        0.337,
        0.489,
        0.489,
        0.081,
        24,
    );

    builder.panel(
        builder.letters('ЧАЙКОВСКИЙ'),
        0x45_58_89,
        HOTEL_LOBBY_X - 0.126,
        2.283,
        0.424,
        0.753,
        0.11,
    );

    const planter = HOTEL_LOBBY_X + 1.473;
    box(metal, 0x4b_4a_47, planter, 0.764, 0.673, 1.27, 0.493, 0.702);

    for (const j of [-1, 0, 1]) {
        const x = planter + 0.364 * j;
        const h = 1.27 + 0.191 * Math.cos(j * 2.514);

        builder.drum(
            builder.matte,
            j ? 0x33_43_24 : 0x42_52_31,
            x,
            1.017 + h * 0.5,
            0.663,
            0.266,
            h,
            0.067,
            9,
        );
    }

    const doorBin = HOTEL_LOBBY_X + 2.236;
    box(metal, dark, doorBin, 0.858, 1.752, 0.329, 0.675, 0.365);
    const v = lip - 0.032;
    box(builder.granite, 0xca_c5_b9, 9.98, v * 0.5 - 0.098, 1.12, 4.913, v + 0.18, 2.169);
    box(builder.granite, 0xca_c5_b9, 8.489, 0.186, 3.312, 1.928, 0.201, 2.429, 0, 0.187);
    builder.level(132);

    for (let i = 0; i < 64; i++) {
        box(
            metal,
            0xc0_8c_5c,
            HOTEL_LOBBY_X - 2.794 + i * 0.0886,
            3.983,
            2.831,
            0.059,
            0.443,
            0.026,
        );
    }

    for (let j = 0; j < 21; j++) {
        box(metal, 0xbd_8b_63, HOTEL_LOBBY_X + 2.216, 2.126, 0.21 + j * 0.12, 0.028, 3.168, 0.078);
    }

    builder.level();

    for (let j = 0; j < 4; j++) {
        box(metal, dark, 18.205 + 1.142 * j, 1.062, 5.907, 0.096, 2.132, 0.068);
    }

    for (let i = 0; i < 11; i++) {
        box(
            builder.matte,
            i % 3 ? 0x71_4e_35 : 0x83_5b_40,
            19.914,
            0.254 + 0.163 * i,
            5.865,
            3.614,
            0.144,
            0.059,
        );
    }

    box(metal, 0x49_45_3a, 19.954, 1.995, 5.49, 3.731, 0.071, 1.162);

    builder.pose(HOTEL_WING, 0, HOTEL_FRONT + 2.036, PI * 0.5, () => {
        for (const i of [0, 1, 2]) {
            buildCondenser(builder, -1.682 + i * 1.201, 1.669, 0.141, 1, 1.092);
        }
    });
};

const hotel = builder => {
    const {box, pose, metal, matte} = builder;

    const cap = metal,
        color = steel;

    const roof = (x, z, u, v) => {
        const m = (x + u) * 0.5,
            n = (z + v) * 0.5;

        box(matte, 0xaa_a7_9d, m, high * 0.5, n, u - x - 0.221, high - 0.077, v - z - 0.22);
        box(cap, color, m, high + 0.022, n, u - x + 0.622, 0.103, v - z + 0.627);
        box(matte, 0x74_75_7a, m, high + 0.077, n, u - x - 0.557, 0.042, v - z - 0.759);
    };

    roof(HOTEL_LEFT, HOTEL_BACK, HOTEL_WING, HOTEL_FRONT);
    roof(HOTEL_WING, HOTEL_BACK, HOTEL_RIGHT, HOTEL_END);

    pose(0, 0, HOTEL_FRONT, 0, () => {
        partyWall(builder);
        grocery(builder);
        hostel(builder);

        for (const x of hotelCanopies) {
            serviceDoor(builder, x);
        }
    });

    for (const [x, z, u, v, n] of [
        [HOTEL_LEFT, HOTEL_BACK, HOTEL_LEFT, HOTEL_FRONT, 3],
        [HOTEL_WING, HOTEL_FRONT, HOTEL_WING, HOTEL_END, 3],
        [HOTEL_WING, HOTEL_END, HOTEL_RIGHT, HOTEL_END, 2],
        [HOTEL_RIGHT, HOTEL_END, HOTEL_RIGHT, HOTEL_BACK, 6],
        [HOTEL_RIGHT, HOTEL_BACK, HOTEL_LEFT, HOTEL_BACK, 17],
    ]) {
        const len = Math.hypot(u - x, v - z);

        pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            wall(builder, len, n, 0.427 + x * 0.011, true);
            stripes(builder, -len * 0.5 + 0.296, 0.583, 0.032);
            stripes(builder, len * 0.5 - 0.296, 0.583, 0.032);

            if (n > 4) {
                for (let i = 1; i < n; i += 3) {
                    buildCondenser(
                        builder,
                        ((i + 0.394) * len) / n - len * 0.5,
                        3.843 + (i % 4) * floor,
                        0.128,
                    );
                }

                for (let i = 0; i <= n; i += 6) {
                    buildRainPipe(builder, ((i + 0.079) * len) / n - len * 0.5, high - 0.456);
                }
            }
        });
    }

    // corrugated annex beside the service lane
    box(metal, steel, -26.223, 1.486, 0.993, 4.52, 3.117, 5.474);
    box(metal, 0x4c_4d_50, -26.223, 3.136, 0.99, 4.626, 0.259, 5.617);
    box(metal, 0xdd_df_d8, -26.223, 1.521, 3.822, 3.617, 2.83, 0.237);
    box(metal, 0x9e_9d_91, -26.223, 2.843, 3.994, 3.749, 0.238, 0.183);
    builder.level(132);

    for (let i = 0; i < 21; i++) {
        box(metal, 0xad_b0_a7, -26.223, 0.248 + i * 0.121, 3.946, 3.586, 0.027, 0.02);
    }

    for (let i = 0; i < 36; i++) {
        box(metal, steel, -28.494, 1.561, -1.649 + i * 0.151, 0.092, 2.859, 0.047);
    }

    builder.level();
};

const glassShop = builder => {
    const [a, b, x, z] = chaykovskogoPavilion;
    const w = x - a;
    const l = z - b;
    const m = (x + a) * 0.5;
    const n = (z + b) * 0.5;
    const {box, metal, lamp, light} = builder;
    const zinc = 0x33_37_3b;
    const top = 7.712;
    const band = 4.311;
    box(builder.corrugated || metal, zinc, m, 3.737, n, w - 0.152, 7.601, l - 0.147);
    box(metal, 0x35_36_39, m, top - 0.394, n, w + 0.067, 0.791, l + 0.072);
    box(metal, steel, m, top + 0.036, n, w + 0.162, 0.091, l + 0.163);
    box(metal, 0x5b_5c_60, m, top - 0.747, n, w + 0.13, 0.097, l + 0.114);

    for (const [u, v, r, t, num] of [
        [a, b, a, z, 8],
        [a, z, x, z, 28],
        [x, z, x, b, 8],
        [x, b, a, b, 28],
    ]) {
        const len = Math.hypot(u - r, v - t);
        const front = v === t && v === z;
        const side = u === a && r === a;

        builder.pose((u + r) * 0.5, 0, (v + t) * 0.5, Math.atan2(t - v, r - u), () => {
            box(metal, zinc, 0, band, 0.021, len, 0.432, 0.211);
            box(builder.granite, 0x74_70_6b, 0, 0.341, 0.015, len, 1.056, 0.139);

            if (front || side) {
                const pane = (lo, hi, seed) =>
                    buildGlassRibbon(
                        builder,
                        [
                            [-len * 0.5, 0.087],
                            [len * 0.5, 0.087],
                        ],
                        lo,
                        hi,
                        {n: num, split: false, rows: 1, tint: 0xaf_bf_c5, silver: true, seed},
                    );

                pane(0.877, band - 0.187, 0.582);
                pane(band + 0.167, top - 0.732, 0.663);
                const span = len / num;

                for (let i = 0; i <= num; i++) {
                    const innerX = (i - num * 0.5) * span;

                    if (i % 4 === 0) {
                        box(metal, zinc, innerX, 3.856, 0.134, 0.218, 6.212, 0.159);
                    }

                    if (i === 2 || (front && i > 4 && i % 8 === 2)) {
                        const innerU = innerX - span * 0.5;

                        buildShopInterior(
                            builder,
                            8,
                            innerU,
                            2.351,
                            0.18,
                            1.815,
                            2.894,
                            0,
                            0,
                            2.214,
                            0x89_8e_8f,
                        );

                        buildRecessedEntry(builder, innerU, 0.842, 0.224, 1.804, 2.78, 0x41_44_42);
                        box(lamp, light(0xff_e6_c6), innerU, 3.921, 0.277, 1.664, 0.055, 0.091);
                        box(metal, dark, innerU, 4.099, 0.71, 2.614, 0.108, 1.432);
                        box(builder.granite, 0x83_81_82, innerU, 0.467, 0.58, 2.286, 0.726, 1.189);
                        steps(builder, innerU, 1.146, 2.42, 0.825, 0.403, 3, 0.264);
                    }
                }
            } else {
                box(
                    builder.corrugated || metal,
                    0x45_48_4b,
                    0,
                    (top + 0.706) * 0.5,
                    0.015,
                    len,
                    top - 0.754,
                    0.098,
                );

                for (let i = 2; i < num; i += 5) {
                    const innerU = len * (i / num - 0.5);
                    box(builder.glass, 0x6a_78_81, innerU, 1.901, 0.091, 1.718, 2.399, 0.071);
                    box(metal, steel, innerU, 1.903, 0.135, 0.041, 2.362, 0.037);
                    box(metal, steel, innerU, 2.53, 0.125, 1.756, 0.047, 0.048);
                }
            }

            builder.level(219);

            for (let j = 0; j <= num; j += 2) {
                box(metal, steel, len * (j / num - 0.5), top + 0.375, -0.274, 0.053, 0.686, 0.054);
            }

            box(metal, steel, 0, top + 0.715, -0.274, len, 0.056, 0.059);
            builder.level();
        });
    }
};

// the red rim on the convex mirror can be seen from Ostrovskogo
const gates = builder => {
    const {box, metal, ground} = builder;
    const iron = 0x45_47_44;

    for (const [x, u, z, s] of hotelPassages) {
        const m = s > 0 ? u : x;
        const base = ground(m, z);
        box(metal, 0x39_41_47, m, base + 0.568, z, 0.327, 1.133, 0.372);
        box(metal, 0xf1_ee_e1, m, base + 1.037, z, 0.297, 0.102, 0.382);
        const length = (u - x) * 0.871;
        const n = Math.ceil(length / 0.584);
        const a = PI * 0.5 - 0.041;

        for (let i = 0; i < n; i++) {
            const d = ((i + 0.5) * length) / n;

            box(
                metal,
                i % 2 ? 0xa8_2e_26 : 0xf5_eb_ca,
                m - s * d * Math.cos(a),
                base + 0.932 + d * Math.sin(a),
                z + 0.168,
                0.089,
                length / n + 0.003,
                0.078,
                0,
                0,
                s * 0.041,
            );
        }

        const e = s > 0 ? x : u;
        box(metal, iron, e, ground(e, z) + 0.837, z, 0.09, 1.674, 0.097);
    }

    for (const [x, count] of [
        [-18.028, 9],
        [-5.264, 7],
        [5.562, 2],
        [9.985, 2],
    ]) {
        for (let i = 0; i < count; i++) {
            const u = x + i * 0.967;

            box(
                builder.granite,
                i % 2 ? cream : 0x36_69_49,
                u,
                ground(u, 5.845) + 0.045,
                5.845,
                0.948,
                0.175,
                0.172,
            );
        }
    }

    const [u, z] = hotelMirror;

    builder.pose(u, ground(u, z), z, 0.34, () => {
        builder.drum(metal, steel, 0, 1.736, 0, 0.065, 3.509);
        builder.orb(metal, 0xb0_43_2d, 0, 3.357, 0.055, 0.841, 0.841, 0.117, 28);

        builder.orb(
            getConvexMirrorMaterial(builder.w, ...builder.f.at(u, z)),
            0xff_ff_ff,
            0,
            3.357,
            0.117,
            0.764,
            0.764,
            0.199,
            32,
        );
    });
};

export const buildChaykovskogo3VHotel = builder => {
    hotel(builder);
    glassShop(builder);
    gates(builder);
};
