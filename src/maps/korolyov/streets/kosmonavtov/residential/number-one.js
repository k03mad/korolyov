import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {
    buildMallWall,
    buildFascia,
    buildSteelRail,
    buildCurvedLabel,
} from '../../../../../city/architecture/mall-parts.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
    buildStoop,
    buildAirConditioner,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

const {PI} = Math;
const stem = 0x66_3b_39;
const rust = 0x80_36_25;
const ivory = 0xde_da_cc;
const marble = 0xaa_a1_9b;
const iron = 0x45_46_48;
const white = 0xfc_f9_f1;
const shadeTint = 0x59_47_43;
const ink = 0x29_27_2b;
const steel = 0x94_96_97;
const brown = 0x88_55_3a;
const silver = 0xd6_d5_d0;
const marine = 0x19_44_b6;
const gold = 0xf5_c5_53;
const cap = 11.629;
const base = 0.767;

const line = [
    ['COLIZEUM', '201f21', 'e8e7dd', 'CYBERSPORT ARENA'],
    ['ХИМЧИСТКА', '383032', 'fffbfe'],
    ['САЙГОН', '38201c', 'fcdb81', 'РЕСТОРАН'],
    ['КРАСНОДАРСКИЙ ПАРЕНЬ', '241b18', 'fff9e3'],
    ['КОФЕЙНЯ', '332927', 'ffead3'],
    ['Pho-bo', '141b20', '17d2ef', 'ВЬЕТНАМСКАЯ КУХНЯ'],
    ['BUBBLE TEA', '271f2d', 'f145bd'],
    ['Цветы   РОМАШКА', '857b67', 'fbefb6'],
    ['ЗДРАВСИТИ', '03937a', 'fffded', 'АПТЕКА'],
    ['АЛЬФА-БАНК', 'db231c', 'fff7e9'],
    ['ПСБ', '263557', 'f2f4f4', 'БАНК'],
    ['КВАС', 'f3bf37', '46251d'],
    ['ПРОКАТ', '93513c', 'ffffff'],
    ['Детский мир', 'e6e8df', '2954b8'],
    ['ПЕРЕКРЁСТОК', '2e5a56', 'edf2ed'],
    ['СВЕЖАЯ ВЫПЕЧКА', 'ae603c', 'ffeccd'],
    ['ЦВЕТЫ', 'c03a5b', 'fcf9f4'],
];

// a curved bronze reveal casts a shadow on the glass inside each arch
const arch = (builder, x, w, z, n) => {
    const y = 5.237;
    const h = 4.737;

    const path = (width, height, depth) =>
        Array.from({length: 29}, (_, i) => {
            const a = PI * (1 - i / 28);
            return [x + width * 0.5 * Math.cos(a), y + height * Math.sin(a), z + depth, i / 28, 1];
        });

    const spine = path(w, h, 0.116);
    const inner = path(w - 0.941, h - 0.499, 0.157);
    const outer = path(w + 0.085, h + 0.061, 0.063);
    const points = inner.map(([u, , v]) => [u, v - 0.521]);
    const tops = inner.map((t, i) => t[1] + (i === 0 || i === 28 ? 0.056 : 0));

    buildGlassRibbon(builder, points, y, tops, {
        n,
        pitch: 1.591,
        rows: 3,
        unit: n,
        split: false,
        seed: x * 0.316,
    });

    builder.skin(builder.metal, stem, [inner, outer]);

    builder.skin(builder.metal, shadeTint, [
        inner.map(t => [t[0], t[1], t[2] - 0.641, t[3], 0]),
        inner,
    ]);

    builder.skin(builder.metal, ivory, [
        outer,
        outer.map(([u, , v, a]) => [u, cap - 0.66, v, a, 0]),
    ]);

    builder.line(builder.metal, shadeTint, spine, 0.077, 0.131);

    for (let i = 1; i < n; i++) {
        const t = (i / n) * 2 - 1;
        const hh = (h - 0.53) * Math.sqrt(1 - t * t);

        builder.box(
            builder.metal,
            silver,
            x + t * (w - 0.92) * 0.5,
            y + hh * 0.5,
            z - 0.301,
            0.076,
            hh,
            0.093,
        );
    }

    for (const yy of [1.579, 3.111]) {
        builder.box(
            builder.metal,
            silver,
            x,
            y + yy,
            z - 0.256,
            (w - 0.924) * Math.sqrt(1 - (yy / (h - 0.498)) ** 2),
            0.069,
            0.071,
        );
    }

    builder.box(builder.metal, marble, x, y + 2.214, z - 0.102, 0.424, 4.451, 0.217);
    builder.box(builder.metal, ivory, x, y + 0.287, z - 0.047, w - 0.614, 0.539, 0.381);

    for (let i = 0; i < 7; i++) {
        const t = (i / 8) * 2 - 0.75;
        const lo = y + Math.sqrt(1 - t * t) * (h + 0.097);
        const hi = cap - 0.633;

        builder.box(
            builder.metal,
            marble,
            x + t * w * 0.5,
            (lo + hi) * 0.5,
            z + 0.073,
            0.023,
            hi - lo,
            0.035,
        );
    }
};

const arches = (builder, left, right, n, z) => {
    const w = (right - left) / n;

    for (let i = 0; i < n; i++) {
        arch(builder, left + (i + 0.5) * w, w, z, Math.round(w / 1.49));

        builder.box(
            builder.metal,
            rust,
            left + (i + 0.5) * w,
            2.423,
            z - 0.811,
            w + 0.03,
            5.784,
            1.432,
        );
    }

    builder.box(
        builder.metal,
        stem,
        (left + right) * 0.5,
        4.857,
        z + 0.013,
        right - left + 0.01,
        0.871,
        0.373,
    );

    builder.box(
        builder.metal,
        stem,
        (left + right) * 0.5,
        cap - 0.331,
        z + 0.016,
        right - left + 0.039,
        0.735,
        0.422,
    );

    builder.box(
        builder.metal,
        silver,
        (left + right) * 0.5,
        cap + 0.037,
        z + 0.035,
        right - left + 0.176,
        0.06,
        0.465,
    );

    for (let i = 0; i <= n; i++) {
        builder.box(builder.metal, ivory, left + i * w, 7.743, z - 0.053, 0.154, 5.067, 0.144);
    }

    for (let i = 0; i < n; i++) {
        const x = left + (i + 0.5) * w;

        buildGlassRoof(
            builder,
            [
                [x - w * 0.5, z - 2.057],
                [x + w * 0.5, z - 2.057],
                [x + w * 0.5, z + 0.157],
                [x - w * 0.5, z + 0.157],
            ],
            cap,
            0.12,
            silver,
            steel,
        );
    }
};

const entry = (builder, show) => {
    const x = -7.193;
    const z = 11.354;
    const w = 12.437;

    for (const [cx, b] of [
        [-16.711, 6.736],
        [2.25, 6.624],
    ]) {
        buildCladding(builder, cx, 13.911, b, -0.447, cap, ivory, 1.217, 1.131);

        for (const s of [-1, 1]) {
            builder.pose(cx + s * b * 0.5, 0, 12.154, -s * PI * 0.5, () => {
                buildCladding(builder, 0, 0.056, 3.623, -0.418, cap, ivory, 1.224, 1.146);
            });
        }

        buildCladding(builder, cx, 13.999, b, -0.447, 4.591, 0xca_c0_b4, 1.219, 1.047);
        builder.box(builder.metal, steel, cx, 9.346, 13.995, 0.931, 0.477, 0.042);

        for (let i = 0; i < 7; i++) {
            builder.box(
                builder.metal,
                shadeTint,
                cx,
                9.141 + 0.061 * i,
                14.019,
                0.949,
                0.023,
                0.049,
            );
        }

        builder.box(builder.metal, stem, cx, cap - 0.517, 12.731, b + 0.063, 1.053, 2.523);
    }

    show(7, 2.154, 4.236, 14.107, 5.066, 0.809);
    buildCladding(builder, x, z, w, -0.362, cap, stem, 1.345, 1.098);

    buildShopBay(builder, x, z + 0.174, w - 0.288, 0.976, 4.011, {
        n: 12,
        door: 5,
        leaves: 2,
        frame: silver,
        id: 16,
        sill: 0.197,
    });

    for (const u of [-12.031, -8.937, -5.459]) {
        buildShopBay(builder, u, z + 0.259, 2.448, 0.976, 2.968, {
            n: 2,
            door: 0,
            leaves: 2,
            id: 16,
            sill: 0.201,
            frame: steel,
        });
    }

    const hood = Array.from({length: 11}, (_, i) => [
        x + (i - 5) * 1.361,
        14.361 + 0.496 * (1 - ((i - 5) / 5) ** 2),
    ]);

    buildFascia(builder, hood, 5.142, 1.012, stem, 0.163);
    buildFascia(builder, hood, 5.629, 0.061, silver, 0.197);

    buildGlassRoof(
        builder,
        [...hood, [x + 6.823, 11.341], [x - 6.835, 11.341]],
        4.759,
        0.092,
        silver,
        silver,
    );

    builder.box(builder.metal, silver, x, 4.627, 12.884, 13.551, 0.104, 3.257);

    for (const s of [-1, 1]) {
        builder.box(builder.metal, rust, x + 5.416 * s, 2.593, 14.04, 0.597, 4.361, 0.679);
    }

    buildChannelLetters(
        builder,
        'ТЦ',
        x - 0.841,
        8.775,
        z + 0.149,
        2.986,
        2.184,
        white,
        ink,
        0.231,
        0.542,
    );

    buildChannelLetters(builder, '1', x + 1.251, 8.774, z + 0.148, 0.859, 2.174, white, ink, 0.231);
    builder.box(builder.metal, silver, x, 6.733, z + 0.196, 5.548, 1.13, 0.124);

    buildChannelLetters(
        builder,
        'ТОРГОВЫЙ ЦЕНТР',
        x,
        6.743,
        z + 0.264,
        4.434,
        0.353,
        ink,
        steel,
        0.047,
        1.711,
        false,
    );

    buildStoop(builder, x, 11.492, 12.651, 0.967, 6, 0.171, 3.044, false);

    for (const s of [-1, 1]) {
        buildSteelRail(builder, x + s * 5.028, 14.334, x + s * 5.028, 16.167, 0.966, 0.106);
    }

    for (const u of [-4.138, -3.273, -2.324]) {
        builder.box(builder.metal, 0x35_4b_3c, u, 1.192, 12.511, 0.855, 0.636, 0.744);
        buildShowcase(builder, 15, u, 1.719, 12.904, 0.834, 0.579);
    }

    buildEntryLights(builder, x, 4.526, 13.631, 11.712, 6);
};

const south = (builder, show) => {
    arches(builder, -40.389, -20.061, 2, 10.968);

    // the top window at the corner is cut back by a quarter circle
    const block = (x, z, w, flip = false) => {
        buildCladding(builder, x, z, w, -0.521, cap, ivory, 1.27, 1.174);
        const a = flip ? 1 : -1;

        const arc = Array.from({length: 21}, (_, i) => [
            x + a * (w * 0.5 - 0.714) * (1 - Math.cos((PI * i) / 40)) * 2 - a * (w * 0.5 - 0.714),
            z + 0.126,
        ]);

        const heights = arc.map((t, i) => 5.044 + 5.746 * Math.sin((PI * i) / 40));

        if (a < 0) {
            arc.reverse();
            heights.reverse();
        }

        buildGlassRibbon(builder, arc, 4.772, heights, {
            n: 8,
            pitch: 1.532,
            split: false,
            seed: 0.477,
        });

        builder.line(
            builder.metal,
            marble,
            arc.map(([u, v], i) => [u, heights[i], v]),
            0.112,
            0.156,
        );
    };

    block(-48.193, 10.789, 15.786);

    buildShopBay(builder, -49.971, 11.031, 9.073, base, 3.167, {
        id: 5,
        n: 8,
        door: 1,
        leaves: 2,
        frame: steel,
        sill: 0.114,
    });

    buildShopBay(builder, -40.517, 11.117, 8.915, base, 3.274, {
        id: 8,
        n: 7,
        door: 1,
        leaves: 2,
        frame: ivory,
        sill: 0.121,
    });

    buildShopBay(builder, -32.107, 11.11, 7.413, base, 3.256, {
        id: 9,
        n: 6,
        frame: ivory,
        sill: 0.163,
    });

    const front = Array.from({length: 17}, (_, i) => [
        -56.104 + i * 1.033,
        12.004 + 0.255 * Math.sin(i * 0.427),
    ]);

    buildFascia(builder, front, 4.351, 1.165, white, 0.294);

    for (const y of [3.76, 4.961]) {
        buildFascia(builder, front, y, 0.143, marine, 0.315);
    }

    for (const [a, b, t] of [
        [0, 5, 'LETU.RU'],
        [5, 12, 'ЛЭТУАЛЬ'],
        [12, 16, 'LETU.RU'],
    ]) {
        buildCurvedLabel(
            builder,
            front.slice(a, b + 1).map(([x, z]) => [x, z + 0.164]),
            4.364,
            b === 12 ? 0.789 : 0.451,
            t,
            marine,
        );
    }

    builder.box(builder.metal, ivory, -47.841, 3.876, 11.389, 16.54, 0.192, 1.446);

    for (const u of [-55.931, -39.604]) {
        builder.box(builder.metal, rust, u, 2.286, 11.702, 0.421, 3.324, 0.582);
    }

    show(0, -50.879, 3.471, 11.353, 5.982, 0.689);
    show(0, -35.954, 10.648, 11.264, 7.881, 0.758);
    show(1, -37.266, 4.749, 11.329, 4.146, 0.686);

    for (const [x, w, id] of [
        [-28.966, 3.123, 2],
        [-25.158, 4.276, 3],
        [-21.637, 2.523, 4],
    ]) {
        show(id, x, 4.766, 11.316, w, 0.704);

        buildShopBay(builder, x, 11.184, w - 0.18, base, 3.481, {
            n: 3,
            door: id === 2 ? 1 : -1,
            frame: steel,
            sill: 0.243,
            id: 23,
        });
    }

    show(5, -26.189, 2.637, 11.345, 1.327, 2.438);
    show(6, -23.878, 2.627, 11.345, 1.409, 2.277);
    builder.box(builder.concrete, marble, -37.778, 0.218, 13.028, 34.445, 1.087, 4.061);
    builder.box(builder.metal, steel, -37.778, 0.744, 13.026, 34.465, 0.076, 4.197);

    for (const [x, u] of [
        [-54.9, -51.8],
        [-48.74, -30.75],
        [-28.425, -23.94],
    ]) {
        buildSteelRail(builder, x, 14.961, u, 14.961, base);
    }

    for (const x of [-50.3, -29.563, -21.719]) {
        buildStoop(builder, x, 14.313, 2.769, base, 5, 0.164, 0.746, false);
    }

    buildEntryLights(builder, -37.219, 3.733, 11.689, 14.95, 6);
};

const market = (builder, show) => {
    arches(builder, 5.449, 41.052, 3, 11.115);

    for (let i = 0; i < 3; i++) {
        const x = 11.337 + 11.891 * i;

        buildShopBay(builder, x, 11.321, 10.977, base, 3.669, {
            id: 16,
            n: 9,
            sill: 0.078,
            frame: silver,
        });

        builder.box(builder.metal, 0xb5_c4_bf, x, 1.412, 11.49, 10.953, 1.472, 0.053);
        builder.box(builder.metal, 0xb8_a7_97, x, 3.917, 11.489, 10.953, 0.942, 0.053);

        for (let j = 0; j < 10; j++) {
            for (let k = 0; k < 4; k++) {
                const a = k * PI * 0.5 + 0.381;

                builder.orb(
                    builder.matte,
                    k % 2 ? 0x59_72_6d : 0x70_8d_75,
                    x + (j - 4.5) * 1.063 + 0.146 * Math.cos(a),
                    1.389 + 0.146 * Math.sin(a),
                    11.54,
                    0.087,
                    0.082,
                    0.021,
                    5,
                );
            }
        }

        for (const s of [-1, 1]) {
            builder.box(builder.metal, white, x + s * 5.684, 2.626, 11.361, 0.566, 3.753, 0.476);
        }
    }

    builder.box(builder.metal, ink, 23.118, 4.815, 11.399, 10.974, 0.887, 0.171);

    buildChannelLetters(
        builder,
        'ПЕРЕКРЁСТОК',
        21.648,
        4.804,
        11.516,
        5.963,
        0.493,
        white,
        ink,
        0.094,
    );

    for (let i = 0; i < 4; i++) {
        const a = PI * 0.5 * i + 0.212;

        builder.orb(
            builder.lamp,
            builder.light(i % 2 ? 0x41_b6_4c : 0x87_ce_35),
            18.136 + Math.cos(a) * 0.255,
            4.851 + Math.sin(a) * 0.255,
            11.572,
            0.189,
            0.181,
            0.076,
            12,
        );
    }

    buildChannelLetters(
        builder,
        'С ДОСТАВКОЙ',
        26.228,
        4.797,
        11.535,
        2.053,
        0.218,
        0x90_6d_a8,
        ink,
        0.084,
    );

    buildChannelLetters(
        builder,
        'И КАФЕ',
        27.888,
        4.797,
        11.535,
        1.061,
        0.218,
        0x41_b6_4c,
        ink,
        0.084,
    );

    builder.box(builder.concrete, 0xa3_5b_43, 23.142, 0.127, 12.943, 34.804, 1.254, 4.187);

    for (let i = 0; i < 15; i++) {
        builder.box(
            builder.metal,
            0x94_49_2f,
            6.392 + i * 2.381,
            0.211,
            15.054,
            0.037,
            1.149,
            0.058,
        );
    }

    builder.box(builder.metal, silver, 23.142, 0.779, 12.936, 34.846, 0.093, 4.374);

    // four enamel tiles on the skyline, followed by the blue children's store name
    for (let j = 0; j < 4; j++) {
        const x = 10.819 + 1.619 * j;

        builder.box(
            builder.lamp,
            builder.light([0xe9_36_3f, 0xf5_c3_16, 0x31_a6_60, 0x1e_6d_cc][j]),
            x,
            12.088,
            11.094,
            1.407,
            1.399,
            0.366,
            0,
            0,
            (j % 2 ? 1 : -1) * 0.177,
        );

        builder.box(builder.metal, steel, x, 11.962, 10.782, 0.111, 1.601, 0.131);
    }

    for (const x of [18.103, 22.654, 27.866, 33.423]) {
        builder.box(builder.metal, steel, x, 11.98, 10.729, 0.121, 1.673, 0.129);
    }

    buildChannelLetters(
        builder,
        'ДЕТСКИЙ МИР',
        25.629,
        12.104,
        10.875,
        17.119,
        1.306,
        0x18_70_bd,
        0x12_43_6d,
        0.253,
        1.669,
    );

    builder.box(builder.matte, brown, 12.326, 1.186, 13.395, 8.514, 0.614, 2.787);

    for (let j = 0; j < 29; j++) {
        builder.box(
            builder.matte,
            0xa7_53_34,
            8.159 + 0.294 * j,
            1.478,
            14.866,
            0.234,
            1.233,
            0.081,
        );
    }

    buildShowcase(builder, 13, 12.378, 1.574, 14.957, 3.226, 0.828);
    builder.box(builder.metal, 0xe2_bc_48, 39.19, 0.581, 15.281, 2.167, 1.086, 1.267);
    builder.box(builder.metal, 0xe9_c8_62, 39.217, 2.421, 15.333, 2.649, 0.262, 1.987);

    for (const s of [-1, 1]) {
        builder.box(builder.metal, steel, 39.111 + s, 1.679, 15.541, 0.039, 1.614, 0.04);
    }

    show(11, 39.187, 2.219, 16.366, 2.479, 0.546);
};

const restaurant = builder => {
    buildCladding(builder, 48.517, 14.001, 14.995, -0.717, cap, ivory, 1.218, 1.243);
    const path = Array.from({length: 13}, (_, i) => [41.571 + i * 1.155, 14.086]);

    const heights = path.map(
        (_, i) => 10.929 - 5.176 * (1 - Math.sqrt(Math.max(0, 1 - (i / 12) ** 2))),
    );

    buildGlassRibbon(builder, path, 4.953, heights, {
        n: 8,
        pitch: 1.518,
        split: false,
        seed: 0.364,
    });

    builder.line(
        builder.metal,
        marble,
        path.map(([u, v], i) => [u, heights[i], v]),
        0.096,
        0.163,
    );

    buildCladding(builder, 45.822, 14.139, 7.818, -0.382, 3.83, rust, 0.814, 0.751);

    buildShopBay(builder, 44.225, 14.213, 1.751, 0.422, 3.255, {
        id: 0,
        n: 2,
        door: 0,
        leaves: 2,
        frame: silver,
        sill: 0.215,
    });

    buildShopBay(builder, 47.954, 14.243, 1.439, 0.422, 3.251, {
        id: 24,
        n: 2,
        door: 0,
        leaves: 2,
        frame: ink,
        sill: 0.215,
    });

    for (const s of [-1, 1]) {
        const x = 47.94 + s * 1.126;
        builder.drum(builder.matte, shadeTint, x, 1.009, 14.703, 0.277, 1.173, 0.357, 8);

        for (let i = 0; i < 11; i++) {
            builder.drum(
                builder.metal,
                brown,
                x,
                0.545 + i * 0.097,
                14.703,
                0.307 + i * 0.007,
                0.024,
                0.313 + i * 0.007,
                8,
            );
        }

        builder.orb(builder.matte, 0x40_53_22, x, 1.834, 14.711, 0.409, 0.433, 0.378, 9);
    }

    for (const x of [41.722, 49.691, 55.757]) {
        builder.box(builder.metal, rust, x, 1.689, 14.217, 0.798, 3.911, 0.413);
    }

    builder.box(builder.metal, stem, 48.522, 4.11, 14.483, 15.056, 0.914, 1.067);

    buildChannelLetters(
        builder,
        'РЕСТОРАН',
        44.066,
        4.098,
        15.056,
        4.076,
        0.383,
        gold,
        iron,
        0.123,
    );

    const type = builder.graphic(
        'sharden-gold',
        902,
        161,
        (ctx, w, h) => {
            ctx.font = 'bold 142px Georgia';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffde76';
            ctx.fillText('Шардэн', w * 0.5, h * 0.786, w - 26);
        },
        true,
    );

    builder.panel(type, 0xff_ff_ff, 50.474, 4.337, 15.038, 6.846, 1.523);
    buildStoop(builder, 47.285, 14.225, 5.891, 0.431, 3, 0.161, 0.828, false);
    builder.box(builder.matte, 0xc3_ac_85, 52.538, 1.695, 14.829, 5.251, 3.748, 1.672);

    buildShopBay(builder, 50.727, 15.673, 1.298, 0.313, 2.368, {
        id: 0,
        n: 1,
        door: 0,
        frame: marble,
    });

    buildShopBay(builder, 53.188, 15.674, 3.521, 0.74, 2.25, {
        id: 0,
        n: 2,
        frame: ivory,
        sill: 0.011,
    });

    for (let i = 0; i < 9; i++) {
        const x = 54.779 - 0.112 * i;

        builder.rod(
            builder.matte,
            i % 2 ? 0xd4_c0_a3 : 0x93_80_6a,
            [x + 0.047 * i, 0.811, 15.788],
            [x, 2.983, 15.809],
            0.154,
            0.095,
        );
    }

    builder.box(builder.metal, silver, 53.26, 0.786, 15.809, 3.698, 0.081, 0.178);
    buildEntryLights(builder, 46.224, 3.572, 14.69, 8.323, 4);
};

const back = (builder, show) => {
    const loop = [
        [-56.043, -14.041],
        [44.564, -14.041],
        [44.515, -9.821],
        [55.963, -9.821],
        [56.043, 14.037],
        [41.044, 14.019],
        [41.053, 11.047],
        [5.452, 11.047],
        [5.461, 13.863],
        [-0.95, 13.864],
        [-0.95, 11.353],
        [-13.397, 11.353],
        [-13.397, 13.854],
        [-20.011, 13.862],
        [-20.047, 10.779],
        [-55.979, 10.728],
    ];

    buildGlassRoof(builder, loop, cap, 0.119, marble, 0x87_7e_75);

    for (const i of [0, 1, 2, 3, 5, 15]) {
        buildMallWall(builder, loop[(i + 1) % loop.length], loop[i], w => {
            buildCladding(builder, 0, -0.013, w, -0.49, cap, ivory, 1.734, 1.306);

            if (w < 6) {
                return;
            }

            if (i === 3 || i === 15) {
                const edge = i === 3 ? -1 : 1;

                for (let j = 0; j < 3; j++) {
                    const x = (w * (j - 1)) / 3;

                    buildGlassRibbon(
                        builder,
                        [
                            [x - w * 0.139, 0.083],
                            [x + w * 0.139, 0.083],
                        ],
                        4.882,
                        10.882,
                        {n: 4, rows: 4, split: false, seed: 0.71 * j},
                    );
                }

                builder.box(builder.metal, stem, 0, 4.218, 0.169, w, 0.761, 0.479);

                buildShopBay(builder, 0, 0.027, w - 0.733, 0.237, 3.618, {
                    id: i === 3 ? 0 : 2,
                    n: 16,
                    door: 6,
                    leaves: 2,
                    frame: silver,
                    sill: 0.211,
                });

                if (i === 15) {
                    show(8, edge * w * 0.251, 4.251, 0.527, w * 0.416, 0.642);
                }

                return;
            }

            builder.box(builder.metal, stem, 0, 4.131, 0.066, w, 0.836, 0.246);

            for (let j = 0; j < Math.floor(w / 9.663); j++) {
                const x = -w * 0.5 + 5.73 + j * 9.671;

                buildGlassRibbon(
                    builder,
                    [
                        [x - 2.418, 0.062],
                        [x + 2.416, 0.062],
                    ],
                    6.491,
                    8.72,
                    {n: 4, rows: 1, seed: 0.32 * j},
                );

                if (j % 2 === 0) {
                    buildCargoDoor(builder, x, 0.076, 4.109, 0.141, 3.492, steel);
                }

                if (j % 3 !== 0) {
                    buildAirConditioner(builder, x + 2.591, 5.121, 0.108);
                }
            }
        });
    }

    for (const x of [-43.3, -25.1, -19, 7.22, 17.996, 41.773]) {
        builder.box(builder.metal, 0xb1_b5_b4, x, cap + 0.476, -4.674, 4.677, 1.161, 2.37);

        for (const s of [-1, 1]) {
            builder.drum(builder.metal, steel, x + s, cap + 1.069, -4.651, 0.948, 0.231, 0.977, 16);
        }
    }

    builder.pose(-60.334, 0, 9.362, 0, () => {
        builder.box(builder.metal, ivory, 0, 3.074, 0, 6.526, 0.664, 9.878);
        builder.box(builder.concrete, marble, 0, 0.051, 0, 6.022, 0.564, 9.47);

        buildShopBay(builder, 0, 4.692, 5.808, 0.241, 2.568, {
            n: 5,
            id: 25,
            door: 1,
            frame: steel,
            sill: 0.186,
        });

        for (const s of [-1, 1]) {
            builder.pose(2.917 * s, 0, 0, -s * PI * 0.5, () => {
                buildShopBay(builder, 0, 0.036, 9.344, 0.241, 2.562, {
                    n: 7,
                    id: 25,
                    frame: steel,
                    sill: 0.168,
                });

                for (const u of [-4.591, 4.591]) {
                    builder.box(builder.matte, brown, u, 1.437, 0.067, 0.267, 2.91, 0.261);
                }
            });
        }
    });
};

export const buildNumberOneCentre = builder => {
    const show = buildStoreStrips(builder, 'first-shopping', line);
    back(builder, show);
    entry(builder, show);
    south(builder, show);
    market(builder, show);
    restaurant(builder);
    addAddressPlate(builder, 'проспект Космонавтов', '12А', -14.671, 3.743, 14.092);
};

export const buildKosmonavtov10BCookery = builder => {
    const w = 12.981;
    const plinth = 3.412;
    builder.box(builder.matte, brown, 0, 1.467, 0, w, 3.911, 14.792);
    builder.box(builder.metal, 0x84_44_2f, 0, 3.434, 0, w + 0.694, 0.139, 15.669);
    builder.box(builder.matte, 0x6f_45_33, 0, 4.267, -0.624, w - 1.602, 1.881, 13.165);
    builder.box(builder.metal, shadeTint, 0, 5.235, -0.624, w - 1.421, 0.163, 13.631);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, 7.421 * s, s < 0 ? PI : 0, () => {
            builder.box(builder.metal, brown, 0, 3.666, -0.681, w + 0.648, 0.147, 2.351, 0, 0.255);

            for (let i = 0; i < 60; i++) {
                builder.box(
                    builder.metal,
                    i % 2 ? 0xa6_54_31 : 0x9b_44_23,
                    (i - 29.5) * 0.229,
                    3.741,
                    -0.681,
                    0.14,
                    0.109,
                    2.413,
                    0,
                    0.255,
                );

                if (i < 52) {
                    builder.box(
                        builder.matte,
                        0x88_57_3f,
                        (i - 25.5) * 0.218,
                        4.484,
                        -1.471,
                        0.073,
                        1.315,
                        0.096,
                    );
                }
            }

            buildShopBay(builder, 0, 0.014, w - 0.314, 0.281, 2.767, {
                n: 12,
                id: 4,
                door: s > 0 ? 6 : 1,
                leaves: 2,
                frame: white,
                sill: 0.129,
            });

            if (s > 0) {
                buildChannelLetters(
                    builder,
                    'КУЛИНАРИЯ',
                    0,
                    4.524,
                    -1.335,
                    8.231,
                    0.746,
                    gold,
                    iron,
                    0.178,
                );
            }
        });
    }

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            builder.box(
                builder.metal,
                0x94_51_31,
                0,
                plinth + 0.32,
                -0.314,
                15.637,
                0.168,
                1.798,
                0,
                0.329,
            );

            buildShopBay(builder, 0, 0.066, 14.187, 0.333, 2.669, {
                n: 13,
                id: 4,
                frame: silver,
                sill: 0.232,
            });
        });
    }

    buildEntryLights(builder, 1.729, 3.191, 7.753, 7.216, 3);
    buildStoop(builder, 1.237, 7.456, 3.491, 0.295);
    buildShowcase(builder, 13, -1.632, 1.768, 7.563, 1.481, 2.071);
    addAddressPlate(builder, 'проспект Космонавтов', '10Б', 5.061, 3.167, 7.617);
};

export const buildNumberOneFlowerShop = (builder, building) => {
    const {w} = building,
        {l} = building;

    builder.box(builder.metal, 0x7d_8f_6f, 0, 1.418, 0, w, 3.418, l);
    builder.box(builder.metal, 0x6d_73_54, 0, 3.047, 0, w + 0.303, 0.589, l + 0.451);

    buildChannelLetters(
        builder,
        'ЦВЕТЫ',
        0,
        3.047,
        l * 0.5 + 0.262,
        w * 0.695,
        0.359,
        white,
        iron,
        0.084,
    );

    buildShopBay(builder, 0, l * 0.5 + 0.036, w - 0.191, 0.089, 2.568, {
        n: 4,
        id: 8,
        door: 2,
        frame: steel,
        sill: 0.141,
    });

    buildShowcase(builder, 15, -0.885, 1.026, l * 0.5 + 0.153, 1.71, 1.493);

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildShopBay(builder, 0, 0.018, l - 0.073, 0.115, 2.525, {
                n: 2,
                id: 8,
                frame: steel,
                sill: 0.425,
            });
        });
    }
};
