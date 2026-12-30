import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildCashPoint, ramp} from '../../../../../city/architecture/bank-facade.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';
import {buildSteelRail} from '../../../../../city/architecture/mall-parts.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildStoop,
    buildEntryLights,
    buildCargoDoor,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {buildBankVehicleYard} from './bank-yard.js';

const {PI} = Math,
    sides = [-1, 1];

const brass = 0x9b_86_61;
const cream = 0xe8_db_c4;
const limestone = 0xe1_d2_b4;
const edge = 0xbb_b1_9d;
const graphite = 0x3d_3b_39;
const granite = 0x88_82_80;
const zinc = 0xb3_b6_b5;
const white = 0xf5_f2_e7;
const green = 0x14_70_45;

const sberSign = builder => {
    const ring = builder.graphic('sber-symbol', 192, 192, ctx => {
        ctx.lineWidth = 25;
        const grad = ctx.createLinearGradient(51, 171, 122, 22);
        grad.addColorStop(0, '#e6cc3d');
        grad.addColorStop(0.349, '#3cb64e');
        grad.addColorStop(0.628, '#12ac9c');
        grad.addColorStop(1, '#306dcc');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.arc(96, 96, 79, -0.193, 1.739 * PI);
        ctx.stroke();
        ctx.fillStyle = '#129449';
        ctx.beginPath();

        for (const [x, y] of [
            [43, 69],
            [94, 98],
            [162, 48],
            [174, 65],
            [94, 127],
            [43, 98],
        ]) {
            ctx.lineTo(x, y);
        }

        ctx.fill();
    });

    builder.panel(ring, white, -1.774, 15.567, 1.419, 1.366, 1.371);

    buildChannelLetters(
        builder,
        'СБЕР',
        0.826,
        15.608,
        1.375,
        3.456,
        0.777,
        green,
        0x32_57_34,
        0.107,
        1.376,
    );
};

const serviceWindows = (builder, w, lo, hi, amount, seed, shade = 0x92_9c_a6) => {
    const d = w / amount;

    for (let j = 0; j < amount; j++) {
        const x = (j - (amount - 1) * 0.5) * d;
        const b = d * 0.425;

        buildGlassRibbon(
            builder,
            [
                [x - b, 0.094],
                [x + b, 0.094],
            ],
            lo,
            hi,
            {
                n: Math.max(1, Math.floor(d / 0.816)),
                rows: 1,
                tint: shade,
                seed: seed + j * 0.314,
                silver: true,
                split: false,
            },
        );

        for (const s of sides) {
            builder.box(
                builder.metal,
                graphite,
                x + s * b,
                (lo + hi) * 0.5,
                0.128,
                0.096,
                hi - lo + 0.042,
                0.156,
            );
        }

        for (const y of [lo, hi]) {
            builder.box(builder.metal, graphite, x, y, 0.152, b * 2 + 0.047, 0.098, 0.212);
        }

        builder.level(347);
        builder.box(builder.metal, graphite, x, lo + (hi - lo) * 0.396, 0.123, b * 2, 0.062, 0.083);
        builder.box(builder.metal, graphite, x, (lo + hi) * 0.5, 0.129, 0.054, hi - lo, 0.077);
        builder.level();
    }
};

const bay = (builder, w, base, seed) => {
    const {box, metal, matte} = builder;

    for (const [lo, hi, n] of [
        [base + 1.963, base + 4.414, 4],
        [5.909, 8.155, 4],
        [10.732, 12.987, 6],
    ]) {
        serviceWindows(builder, w - 0.639, lo, hi, n, seed + lo);
    }

    for (const [lo, hi, d] of [
        [4.548, 5.786, 0.452],
        [8.294, 10.649, 0.809],
        [13.17, 14.823, 0.491],
    ]) {
        box(matte, limestone, 0, (lo + hi) * 0.5, d * 0.5, w + 0.214, hi - lo, d);
        buildCladding(builder, 0, d + 0.014, w + 0.194, lo, hi, cream, 1.111, 1.163, edge);
        box(metal, 0xb7_af_97, 0, lo + 0.024, d * 0.506, w + 0.203, 0.09, d);
    }

    for (let j = 0; j <= 4; j++) {
        const x = (w - 0.642) * (j * 0.25 - 0.5);
        box(matte, limestone, x, 4.963, 0.417, 0.661, 7.195, 0.869);
        buildCladding(builder, x, 0.866, 0.688, 1.439, 8.336, cream, 0.703, 0.835, edge);
        box(builder.granite, granite, x, 0.696, 0.411, 0.698, 1.566, 0.943);
    }

    for (const x of [-w * 0.384, -w * 0.113, w * 0.162, w * 0.371]) {
        builder.rod(metal, graphite, [x, 14.609, 0.313], [x, 15.126, 1.183], 0.037);
        box(metal, graphite, x, 15.049, 1.203, 0.282, 0.113, 0.132);
        box(builder.lamp, builder.light(0xff_db_9c, 0.699), x, 14.973, 1.192, 0.229, 0.024, 0.094);
    }
};

const arch = (builder, y) => {
    const {box, metal, granite: stone} = builder;

    const path = (r, z) =>
        Array.from({length: 25}, (_, j) => {
            const a = PI * (1 - j / 24);
            return [Math.cos(a) * r, y + Math.sin(a) * r, z];
        });

    builder.skin(stone, granite, [path(1.671, 0.819), path(2.139, 0.819)]);
    builder.skin(stone, 0x67_62_5a, [path(1.671, 0.356), path(1.671, 0.818)]);
    builder.skin(stone, 0x72_6f_68, [path(2.139, 0.819), path(2.139, 0.351)]);
    builder.line(metal, graphite, path(1.679, 0.835), 0.069);

    for (const s of sides) {
        box(stone, granite, s * 1.918, (y + 1.549) * 0.5, 0.556, 0.459, y - 1.477, 0.508);
        box(metal, graphite, s * 1.681, (y + 1.601) * 0.5, 0.786, 0.061, y - 1.545, 0.092);
    }

    builder.level(293);

    for (const [j, t] of path(1.671, 0.829).entries()) {
        if (j % 2) {
            builder.rod(metal, 0x64_61_5a, t, path(2.139, 0.829)[j], 0.021, 0.025);
        }
    }

    builder.level();
};

// a deep portal wraps a dark curtain wall. The two bevels are built as separate reveals
const portal = (builder, w, y) => {
    const {box, matte, metal} = builder;
    const stone = builder.granite;

    const a = 5.666,
        d = 1.301;

    box(matte, limestone, 0, 8.248, 0.074, w + 0.121, 16.365, 0.197);
    box(matte, cream, 0, 15.512, 0.684, w + 0.212, 2.214, 1.242);
    buildCladding(builder, 0, d + 0.019, w + 0.186, 14.356, 16.646, cream, 3.557, 0.324, edge);
    box(metal, 0x99_8e_7a, 0, 16.626, 0.634, w + 0.272, 0.126, 1.471);

    for (const s of sides) {
        box(matte, limestone, s * 7.474, 8.143, 0.749, 2.311, 13.032, 1.171);

        buildCladding(
            builder,
            s * 7.482,
            d + 0.067,
            2.304,
            1.133,
            14.386,
            cream,
            2.38,
            0.326,
            edge,
        );

        box(stone, granite, s * 7.483, 0.737, 0.742, 2.366, 1.459, 1.223);

        for (let i = 0; i < 5; i++) {
            const x = s * (6.427 - i * 0.194),
                z = d - i * 0.182;

            box(
                matte,
                i % 2 ? edge : limestone,
                x,
                7.978,
                z - 0.124,
                0.207,
                12.882 - i * 0.218,
                0.408,
            );

            box(
                matte,
                0xcc_c0_a6,
                0,
                14.332 - i * 0.176,
                z - 0.131,
                13.351 - 0.396 * i,
                0.203,
                0.423,
            );
        }
    }

    buildGlassRibbon(
        builder,
        [
            [-a, 0.268],
            [a, 0.268],
        ],
        1.536,
        13.623,
        {n: 12, rows: 6, split: false, silver: true, tint: 0x9a_a3_ae, seed: 0.246},
    );

    for (let i = 0; i <= 12; i++) {
        box(metal, graphite, (i / 6 - 1) * a, 7.562, 0.316, 0.057, 12.071, 0.098);
    }

    for (let i = 0; i <= 6; i++) {
        box(metal, graphite, 0, 1.567 + i * 2.013, 0.318, a * 2, 0.071, 0.104);
    }

    box(stone, granite, 0, 4.922, 0.481, 11.311, 0.821, 0.247);
    box(stone, 0x90_85_71, 0, 0.775, 0.416, 12.315, 1.591, 0.711);
    box(metal, 0x51_4b_44, 0, 2.931, 0.56, 3.377, 2.721, 0.276);

    buildShopBay(builder, 0, 0.818, 3.136, 1.609, 2.745, {
        n: 4,
        door: 1,
        leaves: 2,
        frame: graphite,
        sill: 0.027,
        id: 6,
        transom: 2.22,
    });

    arch(builder, 6.561);
    builder.panel(builder.letters('СБЕРБАНК'), 0x37_99_61, 0, 4.947, 0.786, 2.755, 0.393);
    sberSign(builder);
    buildEntryLights(builder, 0, 4.514, 0.917, 2.714, 3);
    addAddressPlate(builder, 'проспект Космонавтов', '6А', -7.427, 3.053, 1.487);

    for (const s of sides) {
        box(metal, graphite, s * 2.544, 2.59, 0.839, 0.559, 0.774, 0.071);

        builder.panel(
            builder.letters(s > 0 ? '24' : 'СБЕР'),
            white,
            s * 2.544,
            2.711,
            0.884,
            0.494,
            0.152,
        );

        for (let j = 0; j < 5; j++) {
            box(metal, zinc, s * 2.544, 2.539 - j * 0.045, 0.89, 0.386 - j * 0.036, 0.018, 0.024);
        }
    }

    buildStoop(builder, 0, 0.667, 6.854, y + 1.614, 11, 0.148, 1.432, true);
    ramp(builder, 3.408, 1.929, y + 1.614, 11.381, 1, zinc);

    for (const s of sides) {
        box(stone, granite, s * 4.194, 0.816, 1.271, 1.585, 1.765, 1.987);

        if (s < 0) {
            buildCashPoint(builder, -4.181, 1.97, 1.616, green);
            box(metal, graphite, -4.162, 3.794, 1.693, 1.892, 0.108, 2.114);
        }
    }
};

export const buildKosmonavtovBank = (builder, building) => {
    const {box, metal, matte} = builder;
    const top = 14.837;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        top,
        limestone,
        (i, w, y) => {
            if (i === 39) {
                portal(builder, w, y);
                return;
            }

            buildCladding(
                builder,
                0,
                0.021,
                w + 0.026,
                y + 0.648,
                top - 0.073,
                cream,
                1.137,
                1.111,
                edge,
            );

            box(builder.granite, 0x89_80_77, 0, y + 0.282, 0.088, w + 0.126, 1.276, 0.292);
            box(metal, 0xad_a6_95, 0, top - 0.044, 0.014, w + 0.099, 0.134, 0.217);

            if (i === 37 || i === 41) {
                bay(builder, w, y, i);
                return;
            }

            if (i === 38 || i === 40 || i === 30 || i === 43) {
                return;
            }

            if ([31, 0, 8, 21, 26, 12].includes(i)) {
                for (let j = 0; j < 3; j++) {
                    serviceWindows(
                        builder,
                        w * 0.741,
                        1.967 + j * 4.329,
                        4.344 + j * 4.329,
                        1,
                        i * 0.738 + j * 0.175,
                    );
                }

                return;
            }

            const many = i >= 14 && i <= 19;
            const n = w > 4.6 ? 2 : 1;

            if (i === 4 || i === 29) {
                buildCargoDoor(builder, 0, 0.029, 2.084, 0.238, 2.484, 0x60_4e_40, false);
                box(metal, brass, 0, 3.132, 0.802, 2.986, 0.124, 1.796);
            }

            for (let j = i === 4 || i === 29 ? 1 : 0; j < 3; j++) {
                const lo = 2.026 + j * 4.417;

                serviceWindows(
                    builder,
                    many ? w * 0.978 : w * (i === 42 || i === 36 ? 0.327 : 0.667),
                    lo,
                    lo + (many ? 3.461 : 2.348),
                    n,
                    i * 0.671 + j * 0.117,
                );
            }
        },
        edge,
    );

    const lid = 0x6e_6f_73;
    box(matte, 0xb9_a8_90, 0, 15.486, 6.735, 17.332, 1.772, 18.783);
    box(metal, lid, 0, 16.428, 6.669, 17.654, 0.194, 18.847);

    for (const s of sides) {
        box(matte, 0xd1_c6_b3, s * 13.691, 15.413, 4.572, 3.787, 1.164, 4.827);
        box(metal, lid, s * 13.693, 16.044, 4.574, 4.036, 0.138, 4.979);
        box(metal, 0xb5_b6_b0, s * 21.971, 15.235, 5.689, 2.061, 0.898, 1.767);

        for (let j = 0; j < 3; j++) {
            box(metal, graphite, s * 21.971, 15.369 - 0.093 * j, 6.609, 1.713, 0.054, 0.107);
        }
    }

    buildSteelRail(builder, -8.665, -2.729, 8.667, -2.729, 16.532, 16.532, 0.645, 2.633, zinc);
    buildBankVehicleYard(builder);
};
