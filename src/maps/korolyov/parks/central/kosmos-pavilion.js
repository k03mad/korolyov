import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildHandrail,
    buildClinicSteps,
    buildClinicRamp,
} from '../../buildings/facades/hospital.js';

const {PI} = Math,
    sides = [-1, 1];

const blue = 0x46_52_5f;
const black = 0x29_2f_38;
const pearl = 0xf2_f1_e9;
const warm = 0xeb_e7_df;
const platinum = 0xb6_b8_bf;
const ash = 0x87_89_89;
const wing = 0.343;
const left = -10.187;
const corner = 3.665;
const back = -13.661;
const c = Math.cos(wing);
const s = Math.sin(wing);
const depth = 14.457;
const end = 14.466;
const cross = (x, z) => [corner + c * x - s * z, s * x + c * z];

// constant-width inset around the angled auditorium and its rounded end
const ring = d => {
    const out = [];

    const arc = (x, z, r, a, b, n = 5) => {
        for (let i = 0; i <= n; i++) {
            const t = a + ((b - a) * i) / n;
            out.push([x + (r - d) * Math.cos(t), z + (r - d) * Math.sin(t)]);
        }
    };

    arc(left + 1.554, back + 1.554, 1.554, PI, PI * 1.5);
    out.push([corner + Math.tan(wing / 2) * (depth - d), back + d]);
    arc(...cross(end - 1.446, -depth + 1.446), 1.446, wing - PI / 2, wing);
    arc(...cross(end - 1.447, -1.447), 1.447, wing, wing + PI * 0.5);
    out.push([corner + Math.tan(wing * 0.5) * d, -d]);
    arc(left + 2.013, -2.013, 2.013, PI / 2, PI);
    return out;
};

const spaceHull = builder => {
    const {matte, metal, skin, box} = builder;

    const lines = [
        [0.158, 1.133],
        [0.197, 0.829],
        [0.311, 0.548],
        [0.491, 0.331],
        [0.694, 0.176],
        [0.941, 0.058],
        [1.274, 0.013],
        [1.357, 0.013],
        [1.378, 0.067],
        [1.453, 0.067],
        [1.48, 0],
        [2.609, 0],
        [2.637, 0.063],
        [2.709, 0.063],
        [2.736, 0],
        [3.825, 0],
        [3.854, 0.059],
        [3.969, 0.059],
        [3.991, 0],
        [4.196, 0.021],
        [4.443, 0.105],
        [4.701, 0.262],
        [4.935, 0.486],
        [5.117, 0.761],
        [5.204, 1.041],
        [5.231, 1.201],
    ];

    const row = ([h, d]) => {
        const chain = ring(d).map(([x, z]) => [x, h, z]);
        chain.push(chain[0]);
        return chain;
    };

    for (const [a, b, tint] of [
        [0, 7, warm],
        [7, 10, ash],
        [10, 11, platinum],
        [11, 14, blue],
        [14, 15, platinum],
        [15, 18, ash],
        [18, 25, pearl],
    ]) {
        skin(
            matte,
            tint,
            lines.slice(a, b + 1).map(profile => row(profile)),
            true,
        );
    }

    buildGlassRoof(builder, ring(1.166), 5.242, 0.077, warm, 0xd9_da_d9);
    buildGlassRoof(builder, ring(1.152), 0.173, 0.614, 0x64_67_6a, blue);
    builder.level(171);

    // the composite skin is built from shallow prefabricated sections
    for (let i = 0; i < 5; i++) {
        box(metal, 0xa0_a5_a9, left - 0.003, 2.632, -2.866 - i * 2.166, 0.021, 2.508, 0.018);

        box(
            metal,
            0xb8_b8_ba,
            left + 0.994,
            5.004,
            -2.866 - i * 2.166,
            1.056,
            0.009,
            0.021,
            0,
            0,
            0.423,
        );
    }

    for (const x of [-7.093, -4.58, -2.101, 0.119, 2.173, 4.199]) {
        box(metal, ash, x, 2.698, back - 0.011, 0.021, 2.463, 0.027);
        box(metal, 0xb8_b8_ba, x, 5.261, -6.774, 0.018, 0.024, 11.67);
    }

    builder.level();
};

const roundWindows = builder => {
    const {metal, glass, matte, box, line} = builder;
    box(matte, 0xb8_bb_c1, 6.148, 2.625, 0.029, 11.483, 2.244, 0.063);
    box(metal, 0x6c_70_77, 6.146, 2.665, 0.068, 11.407, 0.091, 0.057);

    for (const x of [3.113, 5.314, 7.515]) {
        const circle = (r, z) =>
            Array.from({length: 25}, (_, i) => [
                x + r * Math.cos((i * PI) / 12),
                2.662 + r * Math.sin((i * PI) / 12),
                z,
            ]);

        builder.skin(
            metal,
            0x6d_70_76,
            [circle(0.592, 0.09), circle(0.535, 0.147), circle(0.494, 0.121)],
            true,
        );

        line(metal, blue, circle(0.529, 0.161), 0.055, 0.046, 5);

        builder.pose(
            x,
            2.661,
            0.122,
            0,
            () => {
                builder.drum(glass, 0x33_44_56, 0, 0, 0, 0.507, 0.064, 0.504, 24);
                builder.drum(metal, black, 0, -0.061, 0, 0.486, 0.053, 0.488, 24);
            },
            1,
            PI * 0.5,
        );
    }

    builder.level(183);

    for (const x of [2.093, 4.231, 6.433, 8.622, 10.874, 12.784]) {
        box(metal, 0x98_98_9a, x, 2.657, 0.081, 0.017, 2.476, 0.023);
        box(metal, 0xb5_b3_af, x, 5.265, -7.001, 0.021, 0.013, 11.196);
    }

    builder.level();
};

const portal = builder => {
    const {box, metal, lamp, line, matte, pose} = builder;

    const rim = (rimDepth, d = 0) => {
        const pts = [];

        const arc = (x, y, r, a, b) => {
            for (let j = 0; j <= 3; j++) {
                const t = a + ((b - a) * j) / 3;
                pts.push([x + (r - d) * Math.cos(t), y + (r - d) * Math.sin(t), rimDepth]);
            }
        };

        arc(-1.672, 1.306, 0.951, PI * 1.5, PI);
        arc(-1.672, 4.378, 0.951, PI, PI * 0.75);
        arc(-1.174, 4.876, 0.951, PI * 0.75, PI * 0.5);
        arc(1.174, 4.876, 0.951, PI * 0.5, PI * 0.25);
        arc(1.672, 4.378, 0.951, PI * 0.25, 0);
        arc(1.672, 1.306, 0.951, 0, -PI * 0.5);
        pts.push(pts[0]);
        return pts;
    };

    builder.skin(matte, pearl, [rim(-1.562), rim(2.42)]);
    builder.skin(matte, pearl, [rim(2.42), rim(2.49, 0.119), rim(2.49, 0.267)]);
    builder.skin(metal, 0xad_ae_ad, [rim(2.49, 0.267), rim(2.427, 0.316), rim(0.836, 0.316)]);
    builder.skin(matte, 0xbb_bd_be, [rim(0.982, 0.237), rim(0.982, 1.216)]);
    builder.skin(matte, warm, [rim(-1.561), rim(-1.561, 1.116)]);
    box(matte, platinum, 0, 2.703, 0.417, 4.403, 4.463, 1.118);

    buildShopBay(builder, 0, 1.002, 3.019, 0.662, 4.231, {
        door: 1,
        leaves: 2,
        n: 4,
        id: 1,
        sill: 0.032,
        transom: 2.324,
        depth: 3.638,
        tint: 0x9c_a5_c3,
    });

    box(metal, blue, 0, 4.851, 1.089, 3.118, 0.113, 0.171);
    const m = 1.139;

    line(
        lamp,
        builder.light(0xec_ef_e6, 0.917),
        [
            [m - 0.161, 1.885, 1.168],
            [m - 0.161, 2.272, 1.168],
            [m, 2.099, 1.168],
            [m + 0.161, 2.272, 1.168],
            [m + 0.161, 1.885, 1.168],
        ],
        0.054,
    );

    builder.panel(builder.letters('МУЗЕЙ'), 0xff_ff_ff, m, 1.756, 1.193, 0.44, 0.113);
    box(metal, 0xbb_bb_bf, 0, 0.528, 2.431, 4.316, 0.223, 1.598);
    buildClinicSteps(builder, 0.333, 3.211, 3.061, -0.036, 0.685, 4, 0.327, platinum);

    for (const q of sides) {
        const u = 0.333 + q * 1.445;

        buildHandrail(
            builder,
            [
                [u, 0.627, q > 0 ? 1.871 : 3.143],
                [u, 0.627, 3.39],
                [u, 0.023, 4.448],
            ],
            0.933,
        );
    }

    pose(-2.024, 0, 2.31, PI * 0.5, () =>
        buildClinicRamp(builder, 0, 0, 1.417, -0.127, 0.762, 8.347),
    );

    box(metal, platinum, -1.899, 0.488, 2.278, 1.048, 0.229, 1.496);

    buildHandrail(
        builder,
        [
            [-1.218, 0.653, 3.042],
            [-2.273, 0.639, 3.042],
        ],
        0.961,
    );
};

export const buildKosmosPavilion = builder => {
    spaceHull(builder);
    builder.pose(corner, 0, 0, wing, () => roundWindows(builder));

    for (const x of [-7.879, -4.216]) {
        buildShopBay(builder, x, 0.063, 1.163, 1.582, 2.37, {
            id: 1,
            n: 1,
            sill: 0.017,
            transom: 5,
            tint: 0x8e_9b_a8,
        });
    }

    builder.pose(left, 0, -7.167, PI * 0.5, () =>
        buildShopBay(builder, 0, 0.079, 4.812, 1.45, 2.362, {id: 1, n: 3, transom: 4, sill: 0.097}),
    );

    builder.pose(0.031, 0, 0.17, 0, () => portal(builder));

    builder.pose(-0.069, 0, back, PI, () => {
        builder.box(builder.metal, blue, 0, 1.585, 0.049, 2.353, 2.817, 0.167);

        for (const k of sides) {
            builder.box(builder.metal, 0xb3_b4_b1, k * 0.562, 1.522, 0.154, 1.08, 2.687, 0.111);
        }

        for (const u of [-5.072, 4.327]) {
            builder.box(builder.metal, blue, u, 2.719, 0.027, 1.425, 0.936, 0.131);

            for (let j = 0; j < 9; j++) {
                builder.box(builder.metal, ash, u, 2.36 + j * 0.087, 0.087, 1.39, 0.054, 0.083);
            }
        }
    });
};
