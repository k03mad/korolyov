import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildStreetPoles} from '../../../../city/architecture/tower-cladding.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawPyaterochkaLogo} from '../../../../city/shops/retail-logos.js';
import {buildFoodCourt} from '../../buildings/restaurants/food-court.js';

import {
    MEGALIT_FRONT,
    MEGALIT_EDGE,
    MEGALIT_PODIUM_HEIGHT,
    megalitCentre,
    megalitColumns,
    megalitBollards,
} from './megalit-plan.js';
import {buildMegalitTowers} from './megalit-towers.js';

const {PI} = Math;
const steel = 0x9c_a5_a7;
const pale = 0xe0_e0_d9;
const white = 0xf5_f2_ea;
const gold = 0xd6_ac_53;
const ash = 0x45_49_54;
const stone = 0xc4_c5_c1;
const navy = 0x19_57_a9;
const [cx, cz] = megalitCentre;

const corner = ellipse(
    cx,
    cz,
    MEGALIT_EDGE - cx - 0.718,
    MEGALIT_FRONT - cz - 0.674,
    PI * 0.5,
    0,
    18,
);

const lo = 2.691;
const hi = 9.178;
const mid = 7.108;

const lowWall = (builder, l, r, height, base, tint, z = 0) => {
    builder.box(
        builder.matte,
        tint,
        (l + r) * 0.5,
        (height + base) * 0.5,
        z - 0.27,
        r - l + 0.01,
        height - base,
        0.54,
    );
};

const megalitSign = (builder, x) => {
    const y = 13.608,
        z = 0.556;

    buildChannelLetters(
        builder,
        'МЕГАЛИТ',
        x + 1.794,
        y,
        z,
        8.666,
        1.128,
        navy,
        0x24_3b_6b,
        0.266,
        1.195,
    );

    const tint = builder.light(0x17_62_c0, 1.113);

    for (const s of [-1, 1]) {
        const u = x - 4.451 + s * 0.536;

        builder.pose(
            u,
            y,
            z + 0.124,
            0,
            () => {
                builder.box(builder.metal, 0x1c_3e_73, 0, 0, 0, 2.486, 0.796, 0.324);
                builder.panel(builder.lamp, tint, 0, 0, 0.168, 2.505, 0.806);
            },
            1,
            0,
            -s * 0.762,
        );
    }

    builder.level(341);

    for (const d of [-0.349, 0.32]) {
        builder.box(builder.metal, steel, x, y + d, 0.294, 11.917, 0.093, 0.147);
    }

    builder.level();
};

const shopBoard = (builder, x) => {
    const board = builder.graphic('megastore', 896, 448, (ctx, w, h) => {
        ctx.fillStyle = '#babcb8';
        ctx.fillRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 110px Arial';
        ctx.fillStyle = '#af2927';
        ctx.fillText('Пятёрочка', 489, 81, 648);
        ctx.save();
        ctx.translate(5, 2);
        drawPyaterochkaLogo(ctx);
        ctx.restore();
        ctx.font = '900 146px Arial';
        ctx.fillStyle = '#ec6615';
        ctx.fillText('DDX', 194, 229, 318);
        ctx.fillStyle = '#067e99';
        ctx.fillText('FITNESS', 608, 229, 482);
        ctx.font = '900 113px Arial';
        ctx.fillStyle = '#008945';
        ctx.fillText('ВКУСВИЛЛ', 446, 369, 828);
    });

    builder.box(builder.metal, stone, x, 4.873, 0.204, 7.218, 3.737, 0.332);
    builder.panel(board, 0xff_ff_ff, x, 4.873, 0.379, 7.132, 3.616);
    builder.level(253);

    builder.box(
        builder.lamp,
        builder.light(0xff_e6_c6, 0.541),
        x,
        2.971,
        0.27,
        7.227,
        0.061,
        0.166,
    );

    builder.level();
};

const pilasters = (builder, l, r, y, h, z = 0.211, interval = 0.379) => {
    const n = Math.max(2, Math.round((r - l) / interval));
    builder.level(418);

    for (let i = 0; i <= n; i++) {
        builder.box(builder.metal, white, l + (i * (r - l)) / n, y + h * 0.5, z, 0.083, h, 0.267);
    }

    builder.level();
};

const mainWall = (builder, n, side, y) => {
    const x = t => side * t;

    const slab = (a, b, h, base, tint, z) =>
        lowWall(builder, Math.min(x(a), x(b)), Math.max(x(a), x(b)), h, base, tint, z);

    const win = (a, b, base, h, z = -0.077, seed = 0.743, silver = true) => {
        const l = Math.min(x(a), x(b)),
            r = Math.max(x(a), x(b));

        buildGlassRibbon(
            builder,
            [
                [l, z],
                [r, z],
            ],
            base,
            h,
            {silver, split: false, rows: 1, step: 1.519, seed},
        );
    };

    slab(0, n, MEGALIT_PODIUM_HEIGHT, hi, stone, 0.108);

    builder.box(
        builder.metal,
        white,
        x(n * 0.5),
        MEGALIT_PODIUM_HEIGHT - 0.13,
        0.166,
        n,
        0.195,
        0.213,
    );

    pilasters(
        builder,
        Math.min(0, x(n)),
        Math.max(0, x(n)),
        hi,
        MEGALIT_PODIUM_HEIGHT - hi - 0.166,
    );

    megalitSign(builder, x(7.624));

    if (side === 1) {
        win(0.384, 7.806, mid, hi);
        buildFoodCourt(builder, 16.312, mid, hi);
        win(24.818, n, mid, hi);
    } else {
        win(0.384, n, mid, hi);
    }

    slab(0.018, 0.582, MEGALIT_PODIUM_HEIGHT, 2.7, pale, 0.134);
    slab(0.512, n, mid, lo, 0xcd_cb_c4, 0.04);
    builder.box(builder.metal, steel, x(n * 0.5), lo + 0.042, 0.053, n, 0.158, 0.131);
    slab(0.524, n * 0.62 + 0.177, lo, -1.989, ash, -0.051);
    win(n * 0.62, n, -1.019, lo, -0.083, 0.317 + side * 0.074, false);
    const door = x(n - 5.984);
    buildRecessedEntry(builder, door, y, -0.021, 3.127, 2.447, ash, 3);
    shopBoard(builder, door);
    builder.box(builder.metal, 0x55_59_5c, x(0.315), 4.221, -0.152, 0.66, 9.558, 0.344);
    builder.box(builder.metal, pale, x(n), 8.167, -0.254, 0.166, 13.494, 0.628);
    builder.box(builder.metal, white, x(n * 0.5), hi + 0.041, 0.265, n, 0.105, 0.313);
    builder.level(253);

    for (const at of [0.204, 0.957, 1.879, 2.37]) {
        builder.box(
            builder.metal,
            0x33_36_40,
            x(n * 0.314),
            at - 0.61,
            0.019,
            n * 0.618,
            0.023,
            0.04,
        );
    }

    for (let i = 1; i < Math.floor(n / 1.557); i++) {
        const u = 1.557 * i;

        builder.box(
            builder.metal,
            0x92_92_8d,
            x(u),
            (lo + mid) * 0.5,
            0.049,
            0.028,
            mid - lo,
            0.024,
        );

        if (i % 3 === 0) {
            builder.box(builder.metal, pale, x(u), 4.834, 0.081, 0.162, 3.451, 0.145);
            builder.box(builder.metal, 0x76_7c_7c, x(u), 6.61, 0.12, 0.128, 0.097, 0.171);
        }
    }

    for (const u of [1.32, n * 0.413]) {
        builder.box(builder.metal, 0xb7_b6_ac, x(u), lo + 0.17, 0.201, 0.107, 0.144, 0.217);
    }

    builder.box(
        builder.lamp,
        builder.light(0xff_e6_cc, 0.571),
        x(n * 0.5),
        lo - 0.048,
        0.067,
        n - 0.26,
        0.036,
        0.083,
    );

    builder.level();
};

const rotunda = builder => {
    const halo = ellipse(
        cx,
        cz,
        MEGALIT_EDGE - cx + 0.148,
        MEGALIT_FRONT - cz + 0.152,
        PI * 0.5,
        0,
        18,
    );

    buildGlassRibbon(builder, corner, -0.966, lo, {rows: 1, n: 18, split: false, seed: 0.382});

    buildGlassRibbon(builder, corner, lo, MEGALIT_PODIUM_HEIGHT - 0.311, {
        rows: 3,
        n: 18,
        silver: true,
        recess: 0.374,
        seed: 0.524,
        tint: 0xd9_d3_c3,
    });

    buildGlassRoof(
        builder,
        [...halo, [cx - 0.484, cz - 0.512]],
        MEGALIT_PODIUM_HEIGHT - 0.179,
        0.234,
        0xb6_b8_bd,
        ash,
    );

    for (let i = 0; i < halo.length; i++) {
        const [x, z] = halo[i],
            a = (-PI * i) / 36;

        builder.pose(x, 0, z, a, () => {
            const top = MEGALIT_PODIUM_HEIGHT + 1.394;
            const h = top - lo;
            builder.box(builder.metal, 0x9b_74_2d, 0, lo + h * 0.5, -0.4, 0.175, h, 0.997);
            builder.box(builder.gold, gold, 0, lo + h * 0.5, 0.087, 0.202, h, 0.094);
            builder.level(422);

            builder.box(
                builder.lamp,
                builder.light(0xff_d4_84, 0.837),
                0,
                lo + h * 0.5,
                0.135,
                0.048,
                h,
                0.036,
            );

            builder.box(builder.metal, 0x98_71_2d, 0, top - 0.026, -0.289, 0.198, 0.087, 0.855);

            builder.box(
                builder.lamp,
                builder.light(0xff_d3_97, 1.03),
                0,
                lo + 0.158,
                0.11,
                0.102,
                0.164,
                0.111,
            );

            builder.level();
        });

        if (i > 0) {
            const [u, v] = halo[i - 1];

            builder.rod(
                builder.lamp,
                builder.light(0xff_e6_bb, 0.799),
                [u, lo - 0.005, v],
                [x, lo - 0.005, z],
                0.081,
                0.146,
            );
        }
    }

    for (const side of [-1, 1]) {
        const a = PI * 0.25 + side * 0.093;

        const x = cx + 11.939 * Math.sin(a),
            z = cz + 12.283 * Math.cos(a);

        builder.pose(x, 0, z, -a, () =>
            buildRecessedEntry(builder, 0, -0.806, 0.249, 2.133, 2.844, ash),
        );
    }
};

const collar = (builder, l, r, reach, d) => {
    const arc = Array.from({length: 25}, (_, i) => [
        l + ((r - l) * i) / 24,
        reach * (1 - ((i - 12) / 12) ** 2),
    ]);

    const inner = arc.map(([x, z]) => [x, z - 0.32]);
    const low = hi - 0.196;
    const h = MEGALIT_PODIUM_HEIGHT - low;
    const band = (y, a = inner) => a.map(([x, z]) => [x, y, z]);
    builder.skin(builder.metal, 0x94_74_43, [band(low), band(MEGALIT_PODIUM_HEIGHT)]);

    builder.skin(builder.gold, 0xc0_a0_66, [
        band(MEGALIT_PODIUM_HEIGHT - 0.093),
        band(MEGALIT_PODIUM_HEIGHT + 0.071, arc),
    ]);

    builder.skin(builder.lamp, builder.light(0xff_dc_98, 0.817), [
        band(low, arc),
        band(low + 0.115, arc),
    ]);

    const back = [
        [l, -3.744],
        [r, -3.744],
    ];

    builder.skin(builder.matte, 0xab_a9_a4, [
        back.map(([x, z]) => [x, low, z]),
        [
            [l, low, 0],
            [r, low, 0],
        ],
    ]);

    buildGlassRoof(
        builder,
        [...arc, [r, -4.06], [l, -4.06]],
        low + 0.148,
        0.214,
        0x83_68_35,
        0xc5_c5_b7,
    );

    const count = Math.ceil((r - l) / 0.364);
    builder.level(539);

    for (let i = 0; i <= count; i++) {
        const k = i / count,
            x = l + (r - l) * k,
            z = reach * (1 - (2 * k - 1) ** 2);

        builder.box(
            builder.gold,
            0xd7_b4_62,
            x,
            low + h * 0.5,
            z,
            0.135,
            h,
            0.491,
            Math.atan2(reach * (1 - 2 * k) * 4, r - l),
        );
    }

    builder.level();

    for (let i = 1; i < 7; i++) {
        const x = l + ((r - l) * i) / 7;

        builder.box(
            builder.metal,
            0xaf_af_ac,
            x,
            MEGALIT_PODIUM_HEIGHT - 0.148,
            -0.936,
            0.144,
            0.207,
            6.712,
        );
    }

    const glass = [
        [l, 0.043],
        [l + 2.356, -d],
        [r - 2.068, -d],
        [r, 0.019],
    ];

    buildGlassRibbon(builder, glass, -1.116, low, {
        rows: 3,
        recess: 0.285,
        step: 1.51,
        tint: 0xb8_bf_c1,
        seed: 0.592,
    });

    buildRecessedEntry(builder, (l + r) * 0.5, -0.126, -d + 0.156, 4.119, 2.474, ash, 4);
};

const wingWall = (builder, l, r, y, side) => {
    const c = (l + r) * 0.5,
        top = 11.995;

    const run = [
        [l, 0.041],
        [r, 0.041],
    ];

    buildGlassRibbon(builder, run, mid, top, {
        silver: true,
        rows: 1,
        step: 1.398,
        recess: 0.553,
        seed: 0.564,
    });

    buildGlassRibbon(builder, run, -1.024, lo, {rows: 1, step: 1.437, seed: 0.365, split: false});
    pilasters(builder, l, r, lo, top - lo, 0.164, 0.442);
    lowWall(builder, l, r, mid, lo, 0xd6_d5_d0, 0.078);
    builder.box(builder.metal, pale, c, top - 0.207, 0, r - l, 0.588, 0.491);
    builder.box(builder.metal, steel, c, lo + 0.109, 0, r - l, 0.252, 0.476);
    builder.box(builder.metal, white, c, top, -5.612, r - l + 0.083, 0.231, 11.391);
    const u = c - side * 4.181;
    buildRecessedEntry(builder, u, y, 0.12, 3.121, 2.544, ash, 3);
    builder.level(221);

    builder.box(
        builder.lamp,
        builder.light(0xff_e1_b5, 0.94),
        c,
        lo + 0.025,
        0.253,
        r - l - 0.337,
        0.042,
        0.054,
    );

    builder.box(builder.metal, 0xaf_ae_ac, u, 2.626, 0.682, 4.192, 0.134, 1.383);
    builder.level();
};

const streetBase = builder => {
    builder.pose(2.396, 0, MEGALIT_FRONT, 0, () => mainWall(builder, cx - 2.396, 1, -0.798));

    builder.pose(MEGALIT_EDGE, 0, 10.039, -PI * 0.5, () =>
        mainWall(builder, cz - 10.039, -1, -0.584),
    );

    rotunda(builder);

    builder.pose(0, 0, MEGALIT_FRONT, 0, () => {
        collar(builder, -21.673, 2.399, 2.325, 2.413);
        wingWall(builder, -51.693, -21.674, -0.701, 1);
        addAddressPlate(builder, 'улица Калинина', '11', 0.965, 2.54, 0.259);
    });

    builder.pose(MEGALIT_EDGE, 0, 0, -PI * 0.5, () => {
        collar(builder, -10.045, 15.675, 3.11, 1.363);
        wingWall(builder, 15.662, 52.437, 0.351, -1);
        lowWall(builder, 38.081, 52.441, lo, -0.891, ash, 0.075);
    });

    for (const [x, z] of megalitColumns) {
        const y = builder.ground(x, z);
        const h = hi - y;
        builder.drum(builder.metal, 0xa0_a1_9d, x, (hi + y) * 0.5, z, 0.31, h, 0.31, 12);
        builder.drum(builder.gold, gold, x, hi - h * 0.429, z, 0.337, 0.862 * h, 0.337, 12);
        builder.drum(builder.metal, 0x6e_6f_72, x, y + 0.151, z, 0.38, 0.362, 0.38, 12);
    }

    const outline = [
        [-21.644, 55.915],
        [2.399, 55.965],
        [2.399, MEGALIT_FRONT],
        [cx, MEGALIT_FRONT],
        ...corner,
        [MEGALIT_EDGE, cz],
        [MEGALIT_EDGE, 10.039],
        [43.973, 10.039],
        [43.976, -15.675],
        [24, -15.675],
        [-21.644, 29.921],
    ];

    buildGlassRoof(builder, outline, MEGALIT_PODIUM_HEIGHT - 0.018, 0.287, steel, 0x81_86_8a);
    builder.box(builder.matte, stone, 10.326, 5.887, 36.308, 47.216, 15.386, 33.529);
    builder.box(builder.matte, stone, 32.214, 5.871, 17.814, 21.944, 15.394, 58.676);
    builder.box(builder.matte, 0xc9_ca_c7, -35.921, 5.062, 42.965, 31.336, 13.794, 30.125);
    builder.box(builder.matte, 0xc9_ca_c7, 35.713, 5.087, -33.574, 25.162, 13.769, 37.594);

    builder.pose(-51.633, 0, 0, PI * 0.5, () =>
        wingWall(builder, 26.421, MEGALIT_FRONT, -0.457, 1),
    );

    builder.pose(0, 0, -52.434, PI, () => wingWall(builder, -48.732, -22.172, 0.683, -1));
    // access ramp on the lower end of the east wing
    builder.box(builder.matte, 0xc4_c3_bf, 30.523, 1.374, -55.492, 16.676, 4.148, 8.199);
    builder.box(builder.metal, 0x77_7e_84, 30.523, 3.541, -55.492, 16.824, 0.231, 8.347);
    builder.box(builder.matte, 0x29_2c_33, 30.631, 1.789, -59.631, 9.786, 2.991, 0.099);
    builder.level(186);

    for (let i = 0; i < 15; i++) {
        builder.box(builder.metal, steel, 30.631, 0.778 + i * 0.154, -59.68, 9.673, 0.094, 0.084);
    }

    builder.level();
};

export const buildMegalitComplex = builder => {
    streetBase(builder);
    buildMegalitTowers(builder);
    buildStreetPoles(builder, megalitBollards, 0.737);
};
