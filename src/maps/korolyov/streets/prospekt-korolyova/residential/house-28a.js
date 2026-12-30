import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../../city/shops/interior-glass.js';
import {buildShopEntranceSteps} from '../../../buildings/shops/storefronts.js';

import {
    RADIAL_SLAB_TOP,
    RADIAL_FRONT,
    RADIAL_LEFT_EDGE,
    RADIAL_RIGHT_EDGE,
    RADIAL_BAY_SPACING,
    radialCourtLamps,
    radialCourtSigns,
    radialPodiumCover,
} from './house-28a-plan.js';
import {buildRadialTower} from './house-28a-tower.js';

const {PI} = Math;
const red = 0xc9_80_63;
const stone = 0x9d_83_74;
const frame = 0x64_3b_33;
const iron = 0x3c_39_36;
const ochre = 0xc0_7d_60;
const redder = 0x9e_40_40;
const grey = 0x55_58_61;
const chalk = 0xe6_e1_d6;
const upper = 7.292;
const sill = 4.681;
const lower = 3.302;
const facade = {width: 0, tile: wallFinish.painted};

const crest = (builder, x) => {
    const {box, metal} = builder;
    box(builder.plaster, red, x, 3.546, -0.086, 1.816, 9.331, 0.596);
    box(builder.concrete, stone, x, -0.163, -0.061, 1.842, 2.411, 0.625);
    box(metal, 0x80_62_53, x, 1.042, 0.224, 1.856, 0.096, 0.102);

    for (const s of [-1, 1]) {
        box(builder.matte, ochre, x + 0.882 * s, 3.979, 0.204, 0.152, 6.079, 0.224);
        box(builder.matte, 0x9b_51_40, x + s * 0.13, 4.087, 0.232, 0.057, 6.071, 0.048);
        box(builder.matte, 0x7d_42_3a, x + s * 0.138, 6.991, 0.239, 0.16, 0.382, 0.036);
    }

    box(metal, 0xb3_6a_59, x, 7.636, 0.067, 1.973, 0.898, 0.171);
    box(builder.matte, 0x91_49_32, x, 7.281, 0.079, 1.868, 0.068, 0.296);
};

const skylight = (builder, w, court, edge = false) => {
    const {box, metal} = builder;
    const base = court ? 4.324 : sill;
    const tint = court ? 0xef_e9_e2 : 0xb2_c6_d1;
    const cols = w > 4.1 ? 4 : 3;
    const half = w * 0.5;
    const h = upper - base;
    buildShopInterior(builder, 6, 0, (upper + base) * 0.5, -0.096, w, h, 0, 0, 3.647, tint);

    for (let i = 0; i <= cols; i++) {
        const u = (w * i) / cols - half;
        box(metal, frame, u, (upper + base) * 0.5, -0.03, 0.099, h + 0.024, 0.151);
    }

    for (const y of [base, base + h * 0.529, upper]) {
        box(metal, frame, 0, y, -0.021, w + 0.046, 0.091, 0.143);
    }

    if (!edge) {
        box(
            metal,
            court ? 0x79_3d_32 : grey,
            0,
            (base + lower) * 0.5 + 0.029,
            -0.141,
            w + 0.112,
            base - lower + 0.024,
            0.629,
        );

        if (court) {
            box(
                builder.matte,
                chalk,
                0,
                (base + lower) * 0.5 + 0.035,
                0.193,
                w * 0.652,
                base - lower - 0.033,
                0.054,
            );
        }

        box(metal, 0x49_33_2e, 0, lower, 0.029, w + 0.118, 0.105, 0.276);
    }

    box(builder.matte, red, 0, upper + 0.27, -0.344, w + 0.614, 0.672, 0.926);
    box(builder.matte, 0x81_38_31, 0, upper - 0.07, -0.339, w + 0.012, 0.112, 0.749);

    box(
        builder.plaster,
        red,
        0,
        (upper + RADIAL_SLAB_TOP) * 0.5,
        -0.718,
        w + 0.771,
        RADIAL_SLAB_TOP - upper + 0.017,
        1.576,
    );
};

// each lower shop sits back from the common line of upper windows
const colonnade = (builder, signs, i, w, court = false) => {
    const {box, matte, metal} = builder;
    const span = w - 1.771;
    let depth;

    if (i === 6) {
        depth = 1.392;
    } else {
        depth = court ? 1.661 : 2.182;
    }

    const y = court ? 0.381 : -0.024 + i * 0.038;
    const glass = court ? 0x83_7a_6e : 0x73_69_62;
    skylight(builder, span, court);

    box(
        builder.concrete,
        0xa5_99_88,
        0,
        lower - 0.09,
        -depth * 0.55,
        span + 0.305,
        0.127,
        depth * 1.214,
    );

    box(
        builder.concrete,
        0x87_82_7b,
        0,
        y - 0.582,
        -depth * 0.47,
        span + 0.038,
        1.119,
        depth * 1.123,
    );

    for (const s of [-1, 1]) {
        const x = (span * 0.5 + 0.082) * s;
        box(builder.plaster, 0xa5_50_42, x, 1.239, -depth * 0.55, 0.223, 4.116, depth * 1.128);
        box(builder.concrete, 0x86_78_66, x, 0.332, -depth * 0.56, 0.258, 1.361, depth * 1.192);

        box(
            builder.lamp,
            builder.light(0xff_e6_ce, 0.731),
            s * 1.123,
            lower - 0.182,
            -0.685,
            0.275,
            0.047,
            0.269,
        );
    }

    if (i === 3 && !court) {
        // covered access through the podium
        const l = 17.961;

        for (const s of [-1, 1]) {
            const x = (span * 0.5 + 0.051) * s;
            box(builder.plaster, 0x82_48_3d, x, 1.212, -l * 0.5, 0.135, 4.172, l);
            box(builder.concrete, 0x88_77_72, x, 0.202, -l * 0.5, 0.162, 1.453, l);
        }

        box(builder.matte, 0x79_6c_5c, 0, 3.362, -l * 0.5, span + 0.153, 0.289, l);

        for (const z of [-2.814, -8.483, -14.148]) {
            box(builder.lamp, builder.light(0xff_ec_c9), 0, 3.116, z, 0.892, 0.061, 0.191);
        }

        for (let j = -2; j < 3; j++) {
            box(metal, iron, j * 0.961, 0.291, -0.14, 0.108, 0.863, 0.113);
            box(matte, chalk, j * 0.961, 0.576, -0.14, 0.117, 0.127, 0.121);
        }

        return;
    }

    builder.pose(0, 0, -depth, 0, () => {
        const busy = i === 4 || i === 6 || i === 8 || i === 10;
        const width = span - 0.213;
        box(matte, busy ? 0x73_2f_28 : 0x85_42_37, 0, 1.178, -0.24, span, 4.236, 0.356);

        if (!busy && i % 3 === 1) {
            box(metal, 0x69_38_30, 0, y + 1.141, 0.017, 1.299, 2.317, 0.089);
            box(metal, 0x95_69_5d, 0.539, y + 1.079, 0.114, 0.044, 0.367, 0.043);
            return;
        }

        const h = busy ? 2.185 : 1.591;

        let shopId;

        if (i === 4) {
            shopId = 15;
        } else {
            shopId = i === 8 ? 9 : 6;
        }

        buildShopInterior(
            builder,
            shopId,
            0,
            y + 2.274 - h * 0.5,
            0.034,
            width,
            h,
            0,
            0,
            2.443,
            glass,
        );

        for (const s of [-1, 0, 1]) {
            box(
                metal,
                frame,
                s * width * 0.491,
                y + 2.284 - h * 0.5,
                0.063,
                0.078,
                h + 0.104,
                0.142,
            );
        }

        if (!busy) {
            return;
        }

        buildRecessedEntry(
            builder,
            i === 8 ? 0.83 : -0.418,
            y + 0.034,
            0.166,
            1.883,
            2.218,
            i === 6 ? 0x83_3e_36 : 0x95_88_76,
        );

        if (i === 6) {
            signs(0, -0.076, 2.724, 0.407, span - 0.261, 0.533);
        } else if (i === 8) {
            signs(1, 0.119, 2.896, 0.419, 4.076, 0.501);
        } else if (i === 10) {
            signs(3, 0.13, 2.829, 0.461, span - 0.191, 0.634);
        } else {
            signs(2, 0, 2.822, 0.331, 4.998, 0.504);
        }
    });
};

const driveFront = (builder, sign) => {
    const {box, metal, matte} = builder;
    const w = RADIAL_RIGHT_EDGE - RADIAL_LEFT_EDGE;

    builder.pose(0, 0, RADIAL_FRONT, 0, () => {
        for (let i = 0; i <= 9; i++) {
            const x = RADIAL_LEFT_EDGE + RADIAL_BAY_SPACING * i;
            crest(builder, x);

            if (i < 9) {
                builder.pose(x + RADIAL_BAY_SPACING * 0.5, 0, 0, 0, () =>
                    colonnade(builder, sign, i, RADIAL_BAY_SPACING),
                );
            }
        }

        box(builder.plaster, red, 34.824, 2.617, -0.72, 1.984, 6.648, 1.499);
        buildShopInterior(builder, 6, 34.751, 5.901, 0.204, 1.461, 2.711, 0, 0, 2.241, 0xad_c2_c7);
        box(metal, frame, 34.751, 5.971, 0.243, 1.513, 0.091, 0.143);
        box(metal, frame, 35.501, 5.941, 0.226, 0.083, 2.865, 0.166);
        box(metal, 0x7d_46_3a, 34.752, 3.997, 0.156, 1.532, 1.163, 0.118);
        box(builder.matte, 0xd1_a9_88, 34.751, 2.915, 0.107, 1.738, 1.111, 0.326);
        box(builder.plaster, red, 0.746, 8.096, -0.567, w + 4.836, 1.559, 1.607);
        box(metal, 0x85_41_38, 0.634, 8.865, 0.044, w + 5.113, 0.138, 0.488);
        box(matte, 0x7e_41_39, 0.636, 7.358, -0.186, w + 4.983, 0.091, 0.63);

        const word = builder.graphic(
            'schoolword',
            1024,
            176,
            (ctx, W, H) => {
                ctx.fillStyle = '#fffcf6';
                ctx.font = 'italic 139px Times New Roman';
                ctx.textBaseline = 'middle';
                ctx.textAlign = 'center';
                ctx.fillText('Смарт Скул', W * 0.5, H * 0.536, W - 25);
            },
            true,
        );

        builder.panel(word, 0x70_37_32, 29.011, 8.052, 0.302, 8.837, 1.078);
        builder.panel(word, builder.light(0xff_f6_eb), 29.058, 8.125, 0.396, 8.823, 1.081);
        addAddressPlate(builder, 'проспект Королёва', '28А', -31.021, 3.139, 0.398);
    });

    // the end nearest the traffic light keeps the old pale window aprons
    const span = RADIAL_FRONT - 0.701,
        step = span / 3;

    builder.pose(35.328, 0, (RADIAL_FRONT - 1.071) * 0.5, -PI * 0.5, () => {
        for (let i = 0; i < 3; i++) {
            builder.pose((i - 1) * step, 0, 0, 0, () =>
                colonnade(builder, sign, i + 9, step, true),
            );
        }

        for (const x of [-1.5, -0.5, 0.5, 1.5]) {
            crest(builder, x * step);
            box(builder.plaster, red, x * step, 1.698, -1.623, 1.774, 5.074, 3.422);
        }
    });
};

const bank = (builder, w, sign) => {
    const {box, metal} = builder;
    // a half-height red mullion above the two glass doors
    box(builder.plaster, redder, 0, 3.911, -0.573, w + 0.011, 9.886, 0.932);
    box(metal, 0x7d_35_2f, 0, 7.757, 0.073, w + 0.023, 1.823, 0.318);
    const width = w - 1.339;

    for (const [a, b, n] of [
        [-0.15, 3.367, 4],
        [3.46, 6.878, 6],
    ]) {
        const y = (a + b) * 0.5;
        buildShopInterior(builder, 11, 0, y, 0.034, width, b - a, 0, 0, 3.11, 0xbe_d0_c4);

        for (let i = 0; i <= n; i++) {
            box(metal, frame, width * (i / n - 0.5), y, 0.096, 0.086, b - a, 0.157);
        }

        for (const v of [a, y, b]) {
            box(metal, frame, 0, v, 0.098, width, 0.09, 0.16);
        }
    }

    box(metal, 0x82_2f_2d, 0, 3.463, 0.123, w - 0.744, 0.206, 0.318);
    buildRecessedEntry(builder, 0, -0.238, 0.217, 1.863, 2.669, 0xb7_32_28);
    buildShopEntranceSteps(builder, 0, -0.166, 2.93, 0.361, 1, {porch: 0.619});
    sign(4, -0.418, 3.616, 0.373, 4.987, 0.983);

    for (const s of [-1, 1]) {
        box(builder.plaster, redder, s * (w * 0.5 - 0.354), 3.493, 0.114, 0.815, 9.349, 0.428);
    }

    buildChannelLetters(builder, 'ИЗИ ПАБ', 2.583, 7.829, 0.29, 2.486, 0.45, 0xf4_c6_54);
};

const pub = (builder, w) => {
    const {box, metal} = builder;
    const y = 0.445;
    box(builder.plaster, redder, 0, 3.79, -0.063, w + 0.169, 10.049, 0.366);

    for (const s of [-1, 1]) {
        box(builder.plaster, 0x9b_37_35, s * w * 0.454, 3.513, 0.091, w * 0.167, 9.523, 0.534);
    }

    const h = 3.352;
    buildShopInterior(builder, 9, 0, 5.336, 0.203, w - 0.93, h, 0, 0, 2.535, 0xca_c0_b2);

    for (let i = -1; i <= 1; i++) {
        box(metal, frame, 0, 5.335 + h * i * 0.5, 0.249, w - 0.846, 0.076, 0.121);
    }

    for (const x of [-1.374, 0, 1.374]) {
        box(metal, frame, x, 5.312, 0.243, 0.119, h, 0.169);
    }

    box(builder.matte, 0x32_28_26, 0.736, 1.528, 0.239, 1.434, 2.486, 0.173);
    box(builder.metal, 0x42_32_2e, 0.736, 1.519, 0.338, 1.226, 2.283, 0.072);
    box(metal, 0xd1_ad_3e, 0.772, 2.101, 0.397, 0.328, 0.19, 0.037);
    box(metal, 0xae_9e_87, 0.296, 1.539, 0.424, 0.036, 0.34, 0.087);
    buildShopEntranceSteps(builder, 0, y, w - 0.703, 0.928, 5, {porch: 1.027, guard: true});
    box(metal, 0x3e_37_31, 0, 3.356, 0.823, w - 0.434, 0.952, 1.898);
    buildChannelLetters(builder, 'ИЗИ ПАБ', 0, 3.369, 1.79, w - 0.91, 0.668, 0xff_cf_25);

    for (const s of [-1, 1]) {
        builder.drum(
            builder.lamp,
            builder.light(0xff_c2_8a),
            s * 0.893,
            2.862,
            0.958,
            0.141,
            0.023,
            0.158,
            10,
        );

        builder.rod(metal, 0x3e_3a_32, [s * 2.013, 3.828, 1.703], [s * 2.013, 4.38, 0.096], 0.057);
    }
};

const service = (builder, w, home, i, sign) => {
    const {level} = builder;
    const {box, metal} = builder;

    const base = -1.047,
        h = RADIAL_SLAB_TOP - base;

    const color = home ? 0xe1_cf_9e : 0xae_61_4d;
    const n = Math.max(Math.round(w / 2.769), 1);

    const options = {
        ...facade,
        base: 0.472,
        h: 3.978,
        w: w + 0.021,
        n,
        rows: 2,
        color,
        width: i === 10 || w < 3.86 ? 0 : 1.444,
        height: 2.022,
        seed: i * 0.181,
    };

    const trim = (x, trimWidth) =>
        box(
            builder.concrete,
            home ? 0x97_86_77 : 0x9d_64_54,
            x,
            0.146,
            0.087,
            trimWidth + 0.024,
            1.627,
            0.304,
        );

    if (i === 6) {
        const c = -8.858;
        buildElevation(builder, {...options, rows: 1, h: 4.579, base: 3.804});

        for (const [l, r] of [
            [-w * 0.5, c - 2.668],
            [c + 2.668, w * 0.5],
        ]) {
            const x = (l + r) * 0.5;
            buildElevation(builder, {...options, rows: 1, x, w: r - l, n: Math.round((r - l) / 3)});
            trim(x, r - l);
        }

        for (let j = -2; j < 3; j++) {
            box(metal, iron, c + j * 0.961, 0.165, 0.074, 0.115, 0.966, 0.113);
            box(builder.matte, chalk, c + j * 0.961, 0.574, 0.074, 0.142, 0.106, 0.144);
        }
    } else {
        buildElevation(builder, options);
        trim(0, w);
    }

    box(builder.matte, color, 0, RADIAL_SLAB_TOP - 0.134, 0.046, w + 0.025, 0.59, 0.185);
    box(metal, 0x83_59_49, 0, RADIAL_SLAB_TOP + 0.002, 0.169, w + 0.031, 0.103, 0.155);

    if (i === 10) {
        const x = -0.491;

        for (const s of [-1, 1]) {
            buildElevation(builder, {
                ...facade,
                x: x + s * 4.697,
                z: 0.071,
                w: 5.201,
                n: 2,
                rows: 2,
                h: 3.938,
                base: 0.471,
                color,
                width: 1.679,
                height: 1.839,
                seed: i * 0.623 + s * 0.354,
            });
        }

        buildEntrance(builder, x, 0.081, 0.013, {door: 0x53_33_2d, index: 1});
        addAddressPlate(builder, 'проспект Королёва', '28А', 2.832, 3.479, 0.166);

        for (const s of [-1, 1]) {
            box(metal, 0xbb_ad_97, x + s * 1.874, 4.114, 0.187, 0.18, h * 0.917, 0.198);
        }

        buildShopInterior(builder, 10, x, 6.096, 0.163, 3.522, 2.918);
    }

    if (i === 6) {
        const width = 3.979;
        box(builder.metal, 0x81_5b_4b, 0, 3.611, 0.224, w, 0.747, 0.35);

        builder.pose(2.77, 0, 0.025, 0, () => {
            box(builder.matte, 0x98_54_44, 0, 1.582, 0.201, width, 3.468, 0.474);
            buildRecessedEntry(builder, 0, 0.139, 0.644, 2.189, 2.517, 0x99_54_4b);
            buildShopInterior(builder, 10, 0, 1.408, 0.507, 2.154, 2.411);
            sign(3, 0.01, 3.151, 0.723, width - 0.233, 0.711);
            buildShopEntranceSteps(builder, 0, 0.129, width, 0.413, 2, {porch: 0.461});
        });
    }

    if (w > 5.04) {
        const x = w * 0.5 - 1.764;

        if (i === 6) {
            const cream = 0xc1_9d_62;
            level(174);
            box(metal, cream, 2.411, 3.985, 0.493, w - 4.794, 0.054, 0.078);

            for (let j = 0; j < 9; j++) {
                box(metal, frame, -5.941 + 2.214 * j, 3.985, 0.331, 0.056, 0.282, 0.312);
            }

            for (const u of [-12.171, -4.571, 6.926, 9.186]) {
                box(metal, frame, u, 3.512, 0.328, 0.112, 6.926, 0.12);

                builder.line(
                    metal,
                    frame,
                    [
                        [u, 6.949, 0.316],
                        [u, 7.567, 0.657],
                        [u, 8.429, 0.666],
                    ],
                    0.126,
                );

                builder.line(
                    metal,
                    frame,
                    [
                        [u, 0.137, 0.327],
                        [u, 0.049, 0.537],
                    ],
                    0.133,
                );

                for (let j = 1; j <= 4; j++) {
                    box(metal, 0xb0_a3_97, u, 0.637 + j * 1.422, 0.183, 0.155, 0.069, 0.407);
                }
            }

            for (const u of [-11.642, -1.152, 8.388]) {
                buildCondenser(builder, u, 4.776, 0.084);
            }

            level();
        }

        buildCondenser(builder, x, 4.307, 0.11);

        if (i === 4 || i === 14) {
            buildCondenser(builder, -x, 4.57, 0.087);
        }

        box(metal, 0x89_6e_5e, -w * 0.5 + 0.186, 3.917, 0.115, 0.149, 8.671, 0.151);
    }
};

const siding = (builder, sign) => {
    for (let i = 1; i < radialPodiumCover.length - 1; i++) {
        const [x, z] = radialPodiumCover[i],
            [u, v] = radialPodiumCover[i + 1],
            w = Math.hypot(u - x, v - z);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            if (i === 1) {
                pub(builder, w);
            } else if (i === 2) {
                bank(builder, w, sign);
            } else {
                service(builder, w, i >= 7 && i < 14, i, sign);
            }
        });
    }

    buildGlassRoof(
        builder,
        radialPodiumCover,
        RADIAL_SLAB_TOP + 0.046,
        0.181,
        0x87_39_36,
        0x69_5a_54,
    );
};

const airPlant = builder => {
    const {box, metal, matte} = builder;
    const y = RADIAL_SLAB_TOP + 0.121;
    box(metal, 0x86_49_39, -17.939, y, -0.089, 20.696, 0.242, 0.246);
    builder.level(708);

    for (const [x, z, n] of [
        [-25.881, 5.694, 3],
        [-13.43, 3.456, 2],
        [29.668, 6.11, 2],
    ]) {
        box(metal, 0x84_78_75, x, y + 0.027, z, n * 1.713, 0.304, 1.746);

        for (let i = 0; i < n; i++) {
            const u = x + (i - (n - 1) * 0.5) * 1.712;
            box(metal, 0xc0_b8_a8, u, y + 0.671, z, 1.495, 1.214, 1.169);
            box(matte, 0x5c_51_48, u, y + 0.669, z + 0.583, 1.212, 0.916, 0.086);

            for (let j = 0; j < 5; j++) {
                box(metal, 0x8c_81_7b, u, y + 0.262 + j * 0.193, z + 0.654, 1.273, 0.051, 0.035);
            }

            builder.drum(metal, 0x55_54_59, u, y + 1.246, z, 0.443, 0.11, 0.46, 9);
            builder.drum(metal, 0x37_3a_38, u, y + 1.311, z, 0.371, 0.038, 0.391, 9);
            box(metal, 0x9d_97_93, u + 0.123, y + 0.218, z + 1.051, 0.198, 0.274, 1.127);
        }

        const a = x < 0 ? -1 : 1;

        box(
            metal,
            0xa6_9b_8c,
            x + a * (n * 0.81 + 0.131),
            y + 0.211,
            z - 0.143,
            0.428,
            0.328,
            3.284,
        );

        for (const s of [-1, 1]) {
            const u = x + s * n * 0.564;
            box(matte, 0x58_4b_41, u, y + 0.469, z - 1.837, 0.524, 1.014, 0.711);
            box(metal, 0x76_6c_65, u, y + 1.028, z - 1.837, 0.869, 0.134, 0.932);
        }
    }

    builder.level();
};

const globes = (builder, x, z) => {
    const {metal, drum, rod} = builder;
    const y = builder.ground(x, z);
    const tone = 0x34_39_36;
    drum(metal, tone, x, y + 1.556, z, 0.068, 3.111, 0.055, 9);
    drum(metal, tone, x, y + 0.318, z, 0.131, 0.656, 0.107, 9);
    drum(metal, 0x81_74_5a, x, y + 0.635, z, 0.143, 0.056, 0.154, 9);
    const glass = builder.matte;

    for (let i = -1; i <= 1; i++) {
        const u = x + i * 0.441;
        const h = y + (i ? 3.11 : 3.58);

        if (i) {
            rod(metal, tone, [x, y + 2.626, z], [u, h - 0.188, z], 0.081, 0.081, 7);
        } else {
            drum(metal, tone, x, h - 0.242, z, 0.053, 0.477, 0.051, 7);
        }

        drum(metal, tone, u, h - 0.197, z, 0.098, 0.111, 0.139, 8);
        builder.orb(glass, 0xf0_f1_e9, u, h, z, 0.209, 0.211, 0.211, 10);
    }
};

const gatehouse = builder => {
    const {box, metal} = builder;

    for (const z of [-6.953, 1.896]) {
        const x = 42.198,
            y = builder.ground(x, z);

        box(metal, iron, x, y + 0.933, z, 0.279, 2.063, 0.296);
        box(metal, iron, x, y + 1.922, z, 0.396, 0.181, 0.389);
        box(builder.lamp, builder.light(0xff_d6_9a), x, y + 2.056, z, 0.197, 0.16, 0.216);
    }

    builder.pose(40.715, builder.ground(40.715, 6.167), 6.167, -PI * 0.5, () => {
        box(metal, iron, 0, 0.426, 0, 2.836, 1.315, 2.594);

        for (let k = 0; k < 4; k++) {
            builder.pose(0, 0, 0, k * PI * 0.5, () => {
                const w = k % 2 ? 2.581 : 2.843;
                const d = k % 2 ? 1.417 : 1.302;
                buildShopInterior(builder, 12, 0, 1.734, d, w, 1.331, 0, 0, 1.611);

                for (let j = -1; j < 2; j++) {
                    box(metal, iron, j * (w * 0.5 - 0.036), 1.718, d + 0.034, 0.074, 1.477, 0.098);
                }
            });
        }

        box(metal, iron, 0, 2.52, 0, 3.226, 0.297, 2.927);

        for (const s of [-1, 1]) {
            const color = grey;
            box(metal, color, 0.769 * s, 2.942, 0, 1.964, 0.141, 3.277, 0, 0, -0.362 * s);
        }
    });
};

export const buildProspektKorolyova28A = builder => {
    const sign = buildStoreStrips(builder, 'radial', [
        ['ЗлатаМира', '602622', 'ffd6ad', 'ЮВЕЛИРНЫЙ САЛОН', 'bold 88px Georgia'],
        ['ВХОДНЫЕ ДВЕРИ', 'ad342c', 'f4eee5', '', 'bold 83px Arial'],
        ['УЧЕБНЫЙ ЦЕНТР', '34464e', 'f2f1e8', '', 'bold 77px Arial'],
        ['ГЕМОТЕСТ', '226444', 'eef3e6'],
        ['отпбанк', '2f4d43', 'bfdc58', '', 'italic bold 109px Arial'],
    ]);

    driveFront(builder, sign);
    siding(builder, sign);
    buildRadialTower(builder);
    airPlant(builder);

    for (const [x, z] of radialCourtLamps) {
        globes(builder, x, z);
    }

    gatehouse(builder);
    buildRoadSignGroup(builder, radialCourtSigns);
};
