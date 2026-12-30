import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../city/architecture/panel-house-details.js';
import {buildIronBays} from '../../buildings/facades/balcony-panels.js';
import {sheetWall} from '../../buildings/facades/precast.js';
import {buildSecurityDoor} from '../../buildings/facades/stairwell-entrances.js';

import {
    PASSAGE2_BASE as base,
    getPassage2FloorLevel as floor,
    PASSAGE2_FLOOR_HEIGHT as h,
    passage2Ridge as high,
    PASSAGE2_PLINTH_COLOR,
} from './passage-plan.js';

const {PI} = Math,
    end = 24.15,
    half = 7.55,
    lip = 1.198;

const concrete = 0xde_de_de;
const old = 0xd5_d4_ce;
const dark = 0x5c_51_4b;
const mat = 0x43_41_49;
const top = floor(9);
const rust = 0x9d_67_5e;

// two stepped shoulders repeat on top of each half panel. Tar shows through the whitewash
const crown = (builder, x, w, z = 0, steps = true) => {
    const n = Math.max(2, Math.round(w / 1.49));

    sheetWall(
        builder,
        x,
        w,
        top,
        high,
        wallFinish.tar,
        0xf2_ee_e6,
        Math.abs(x) * 0.135,
        z,
        Math.round(n / 2),
        wallStyle.precast,
    );

    builder.box(builder.metal, dark, x, high + 0.022, z + 0.023, w + 0.043, 0.105, 0.155);

    if (!steps) {
        return;
    }

    builder.level(465);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);
        const v = (w / n) * 0.446;
        const light = Math.sin(1.33 * u) > 0.43 ? 0xab_a9_a4 : 0xd9_d3_c7;

        const a = high - 0.915,
            b = high - 0.596;

        const edge = [
            [u - v, b, z + 0.055],
            [u - v * 0.524, a, z + 0.055],
            [u + v * 0.524, a, z + 0.055],
            [u + v, b, z + 0.055],
        ];

        builder.skin(builder.matte, light, [
            edge,
            edge.map(([pointAngle]) => [pointAngle, high - 0.078, z + 0.055]),
        ]);

        builder.line(builder.matte, dark, edge, 0.035, 0.044);
    }

    builder.level();
};

const brick = (builder, x, w, z = 0) => {
    sheetWall(builder, x, w, -0.573, base, wallFinish.silicate, PASSAGE2_PLINTH_COLOR, 0.164, z);
    builder.box(builder.matte, mat, x, base - 0.077, z + 0.014, w, 0.151, 0.093);
};

const flat = (builder, x, w, n = 1, blind = false) => {
    const seed = Math.abs(x) * 0.133 + 0.632;

    buildElevation(builder, {
        x,
        w,
        n,
        h,
        rows: 9,
        color: concrete,
        kind: wallStyle.precast,
        base,
        width: blind ? 0 : 1.398,
        height: 1.482,
        tile: wallFinish.weathered,
        seed,
    });

    crown(builder, x, w);
    brick(builder, x, w);
};

const bays = (builder, x, w, n, start, options) => {
    // the balustrades sit flush with the front of the adjacent concrete panels
    brick(builder, x, w);
    crown(builder, x, w, -lip);
    const bay = w / n;

    for (let i = 0; i < n; i++) {
        const u = x + (i - (n - 1) * 0.5) * bay;
        const [open = [], pvc = []] = options[i] ?? [];

        buildIronBays(builder, {
            x: u,
            z: -lip,
            w: bay,
            depth: lip,
            seed: start + i * 0.173,
            floor,
            open,
            pvc,
        });

        builder.box(builder.metal, mat, u, top + 0.166, -lip + 0.171, 0.74, 0.229, 0.237);
        builder.level(201);

        for (let k = 0; k < 8; k++) {
            builder.box(
                builder.metal,
                0x84_80_6d,
                u - 0.262 + 0.077 * k,
                top + 0.17,
                -lip + 0.298,
                0.025,
                0.172,
                0.037,
            );
        }

        builder.level();
    }

    for (const a of [-1, 1]) {
        builder.box(
            builder.matte,
            old,
            x + a * (w * 0.5 - 0.045),
            top + h * 0.5,
            -lip * 0.485,
            0.092,
            h,
            lip + 0.176,
        );
    }
};

const arch = (builder, x, z) => {
    const {box, metal, matte} = builder;
    box(matte, 0x58_42_3c, x, 0.982, z + 0.04, 3.019, 2.184, 0.149);

    builder.pose(x, 0, z + 0.126, 0, () => {
        sheetWall(builder, 0, 2.842, -0.342, 1.968, wallFinish.siding, 0x77_46_36);
        box(metal, 0x37_28_21, 0, 0.063, 0.029, 2.863, 0.136, 0.045);
        box(matte, 0x6c_5a_51, 0, 2.004, 0.044, 2.878, 0.132, 0.068);
        box(metal, 0x95_7f_6c, -0.097, 0.793, 0.048, 0.314, 0.044, 0.058);
    });
};

const cellar = (builder, x, z, barred = true) => {
    const {box, metal} = builder;
    box(metal, 0x58_3f_30, x, 1.145, z + 0.009, 1.476, 1.238, 0.073);
    box(metal, 0xb6_ae_a7, x, 1.153, z + 0.056, 1.373, 1.133, 0.06);
    box(builder.glass, 0x24_28_2b, x, 1.145, z + 0.109, 1.213, 0.981, 0.041);
    box(metal, old, x, 0.54, z + 0.114, 1.498, 0.061, 0.215);
    box(metal, old, x + 0.178, 1.15, z + 0.167, 0.046, 1.018, 0.039);

    if (barred) {
        buildWindowGuard(builder, x, 0.575, 1.291, 1.064, 2);
    }
};

// a deep brick podium and a sheltered porch share the one entrance to the two wings
const walkUp = builder => {
    const {box, matte, metal} = builder;
    const x = 2.992;
    const y = 2.814;

    const steps = 12,
        t = 0.244;

    builder.pose(x, 0, 0, 0, () => {
        box(matte, 0x67_3b_33, 0, 0.793, 0.512, 5.917, 2.381, 1.024);
        box(matte, 0x77_41_3d, 0, 1.796, 0.56, 5.971, 0.179, 1.306);

        for (let j = 0; j < steps; j++) {
            const d = (steps - j - 0.5) * t;
            const innerTop = y - 0.471 - d * 0.776;

            box(
                matte,
                j % 2 ? 0x90_70_60 : 0x98_6f_5c,
                -0.094,
                innerTop * 0.5 - 0.135,
                0.997 + d * 0.658,
                4.914,
                innerTop + 0.27,
                0.192,
            );

            box(
                matte,
                0xb7_8f_7d,
                -0.094,
                innerTop - 0.026,
                0.997 + d * 0.658 + 0.087,
                4.938,
                0.052,
                0.044,
            );
        }

        const deck = base + 0.044;
        box(matte, rust, 0, deck - 0.334, 0.524, 5.874, 0.66, 1.105);
        box(matte, 0x95_3f_37, 0, 3.563, 0.558, 5.313, 2.594, 0.823);
        buildSecurityDoor(builder, -1.067, 1.013, deck, 0x52_27_22, 1.552, 2.231, true);
        buildSecurityDoor(builder, 0.934, 1.014, deck, 0x61_36_33, 1.639, 2.231);

        for (const a of [-1, 1]) {
            const flank = 2.727 * a;
            box(matte, 0x9d_55_48, flank, 2.452, 0.696, 0.333, 5.145, 1.395);

            for (let j = 0; j < 6; j++) {
                const d = 3.022 - (j + 0.5) * 0.291;
                const rise = 0.918 + j * 0.322;
                box(matte, rust, flank, rise * 0.416, d, 0.384, rise * 1.168, 0.308);
                box(matte, 0xd3_98_89, flank, rise, d, 0.423, 0.086, 0.324);
            }

            const u = flank * 0.891;
            builder.rod(metal, mat, [u, 3.246, 0.953], [u, 0.963, 2.982], 0.077, 0.074);

            for (let i = 0; i < 5; i++) {
                const d = i / 4;
                box(metal, mat, u, 2.754 - 2.226 * d, 1.014 + d * 1.931, 0.049, 0.99, 0.049);
            }
        }

        const z = 1.008;
        box(metal, 0x87_42_38, 0, 5.067, z, 6.114, 0.353, 2.071);
        box(metal, 0x59_50_48, 0, 5.251, z, 6.323, 0.091, 2.182);
        box(builder.lamp, builder.light(0xff_df_b1), 0, 4.835, z + 0.187, 0.841, 0.074, 0.319);
        box(metal, 0xd9_cb_b8, 0, 3.69, z + 0.117, 0.513, 0.811, 0.064);
        builder.panel(builder.letters('2'), 0x29_28_38, 0, 3.728, z + 0.163, 0.287, 0.281);
    });
};

const front = builder => {
    for (const s of [-1, 1]) {
        flat(builder, s * 22.529, 3.242);
        flat(builder, s * 7.477, 9.582, 3);
        const x = s * 16.588;
        const w = 8.64;

        bays(
            builder,
            x,
            w,
            2,
            s < 0 ? 0.341 : 0.693,
            s < 0
                ? [
                      [
                          [4, 6],
                          [1, 7],
                      ],
                      [[6]],
                  ]
                : [[[1], [5]], [[4, 7]]],
        );

        for (const d of [14.428, 18.748]) {
            arch(builder, s * d, 0);
        }

        cellar(builder, s * 9.024, 0);
        buildCondenser(builder, s * 5.856, floor(s < 0 ? 3 : 2) + 0.639, 0.143, s, 0.937);
    }

    bays(builder, 0, 5.372, 2, 0.769, [[[7]], [[1, 8]]]);
    cellar(builder, -1.561, 0, false);
    walkUp(builder);
    buildCondenser(builder, -17.151, floor(3) + 1.834, 0.186, -1, 0.896);
    buildCondenser(builder, 8.822, floor(7) + 0.391, 0.109, 1, 0.756);
    builder.box(builder.metal, 0xa9_a3_97, -5.382, floor(3) + 0.497, 0.566, 0.784, 0.391, 0.189);
    addAddressPlate(builder, 'Калининградский пр-д', '2', -22.471, 5.012);
};

const back = builder => {
    for (const s of [-1, 1]) {
        const x = s * 22.631;
        bays(builder, x, 3.038, 1, 0.322 + 0.23 * s, [[[2, 3, 7]]]);
        flat(builder, s * 17.863, 6.498, 2);

        bays(
            builder,
            s * 10.403,
            8.422,
            2,
            0.182 + 0.42 * s,
            s < 0 ? [[[3, 7]], [[], [4]]] : [[[2], [6]], [[7, 8]]],
        );

        flat(builder, s * 4.631, 3.122);
        cellar(builder, s * 18.464, 0);
        cellar(builder, s * 3.911, 0);
        arch(builder, s * 8.116, 0);
        arch(builder, s * 13.337, 0);
        buildCondenser(builder, s * 16.783, floor(7) + 0.115, 0.071, s, 0.867);
        buildCondenser(builder, s * 18.039, floor(5) + 0.113, 0.081, s, 0.814);
    }

    brick(builder, 0, 6.14);

    buildElevation(builder, {
        w: 6.14,
        z: 0.004,
        kind: wallStyle.precast,
        color: 0xdf_de_d5,
        tile: wallFinish.tar,
        n: 2,
        rows: 9,
        h,
        base,
        width: 0,
    });

    crown(builder, 0, 6.141, 0, false);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 17; i++) {
            const x = s * 1.569,
                y = base + 1.709 + h * 0.5 * i;

            builder.box(builder.matte, dark, x, y, 0.048, 0.941, 0.655, 0.063);
            builder.box(builder.metal, 0xb4_af_a8, x, y, 0.108, 0.83, 0.563, 0.071);

            builder.box(
                builder.glass,
                i % 5 ? 0x34_3b_3c : 0x72_59_4a,
                x,
                y,
                0.168,
                0.731,
                0.446,
                0.073,
            );

            builder.box(builder.metal, 0xa3_9d_8b, x, y - 0.296, 0.237, 0.982, 0.076, 0.228);

            if (i % 3) {
                builder.box(builder.metal, mat, x, y, 0.202, 0.762, 0.049, 0.063);
            }

            if (i === 14 && s === 1) {
                builder.box(builder.metal, mat, x, y + 0.333, 0.264, 1.062, 0.071, 0.42, 0, -0.17);
            }
        }
    }

    builder.box(builder.matte, 0xb0_ab_a2, 0, high + 1.233, -2.14, 6.137, 2.907, 4.233);
    builder.box(builder.metal, mat, 0, high + 2.704, -2.143, 6.248, 0.092, 4.422);

    sheetWall(
        builder,
        0,
        6.144,
        high,
        high + 2.668,
        wallFinish.tar,
        0xca_c8_c2,
        0.175,
        0.002,
        2,
        wallStyle.precast,
    );
};

const aerial = (builder, x, z, aerialHeight) => {
    builder.rod(builder.metal, mat, [x, high, z], [x, high + aerialHeight, z], 0.05);

    for (let i = 0; i < 5; i++) {
        builder.box(
            builder.metal,
            dark,
            x,
            high + aerialHeight - 0.341,
            z + (i - 2) * 0.178,
            0.813 - i * 0.091,
            0.025,
            0.023,
        );
    }

    builder.box(builder.metal, mat, x, high + aerialHeight - 0.364, z, 0.031, 0.042, 0.911);
};

export const buildKaliningradskyPassage2 = builder => {
    const frontAt = (a, facade) => {
        builder.pose(0, 0, a ? -half : half, a, () => facade(builder));
    };

    frontAt(0, front);

    frontAt(PI, back);

    for (const s of [-1, 1]) {
        builder.pose(s * end, 0, 0, -s * PI * 0.5, () => {
            const v = half * 2;
            const mid = 0;

            buildElevation(builder, {
                x: mid,
                w: v,
                h,
                base,
                n: 4,
                rows: 9,
                tile: wallFinish.weathered,
                kind: wallStyle.precast,
                color: old,
                width: 0,
                seed: s * 0.627 + 0.921,
            });

            brick(builder, mid, v);
            crown(builder, mid, v, 0, false);

            builder.box(
                builder.matte,
                old,
                -s * half + s * 0.03,
                base * 0.5,
                0.014,
                0.101,
                base,
                0.153,
            );

            builder.box(
                builder.metal,
                mat,
                -s * (half - 0.094),
                16.134,
                0.028,
                0.132,
                28.733,
                0.119,
            );

            if (s > 0) {
                arch(builder, 0, 0);
            }
        });
    }

    builder.box(
        builder.matte,
        0x6f_66_5f,
        0,
        high - 0.144,
        0,
        end * 2 - 0.031,
        0.192,
        half * 2 - 2 * lip + 0.036,
    );

    for (const x of [-14.038, 13.37]) {
        builder.box(builder.metal, 0x8c_83_7a, x, high + 0.358, 0.254, 2.084, 0.737, 1.127);
    }

    builder.level(709);
    aerial(builder, -6.754, -3.808, 1.73);
    aerial(builder, 7.823, 0.312, 2.157);
    aerial(builder, 1.855, -5.066, 4.546);
    builder.level();
};
