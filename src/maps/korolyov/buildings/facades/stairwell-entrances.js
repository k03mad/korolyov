import {
    wallStyle,
    wallFinish,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {
    getHouse17FloorLevel,
    HOUSE17_EAVES,
    HOUSE17_BASE_HEIGHT,
    HOUSE17_LANDING_HALF_WIDTH as a,
} from '../../streets/kaliningradskaya/house-17-2-plan.js';

import {sheetWall, skirting, OCHRE, LEMON, PLINTH, PORCELAIN, IRON} from './precast.js';

const {PI} = Math,
    gold = 0xb7_78_26;

// the projecting white stair core has an open smoke escape on each level
const pediment = (builder, d, warm) => {
    const {box, matte, metal} = builder;
    const sill = HOUSE17_EAVES + 2.036;
    const radius = 1.733;
    const roof = HOUSE17_EAVES + 5.057;
    const peak = roof + 1.693;
    const red = warm ? 0x9d_61_35 : 0xb4_61_4e;
    const strip = 0x61_32_26;

    const arc = (r, z) =>
        Array.from({length: 19}, (_, i) => {
            const angle = (1 - i / 18) * PI;
            return [r * Math.cos(angle), sill + r * Math.sin(angle), z];
        });

    const frieze = a + 0.109;
    const z = d + 0.48;
    const side = Math.atan((peak - roof) / frieze);

    box(
        matte,
        0x64_56_48,
        0,
        (HOUSE17_EAVES + roof) * 0.5,
        (d - 0.584) * 0.5,
        a * 2,
        roof - HOUSE17_EAVES,
        d - 0.673,
    );

    box(
        builder.plaster,
        0xff_ff_ff,
        0,
        (sill + HOUSE17_EAVES) * 0.5,
        z - 0.151,
        a * 2,
        sill - HOUSE17_EAVES + 0.094,
        0.304,
    );

    box(metal, 0x63_58_50, 0, HOUSE17_EAVES - 0.072, z - 0.133, a * 2 + 0.145, 0.148, 0.526);
    const shape = arc(radius, z);

    builder.skin(builder.plaster, 0xff_ff_ff, [
        shape.map(([x, y]) => [x, y, z, x, y]),
        shape.map(([x]) => [x, roof, z, x, roof]),
    ]);

    builder.skin(matte, 0x96_8a_7e, [shape, arc(radius, z - 0.782)]);
    builder.skin(matte, red, [arc(radius, z + 0.012), arc(radius + 0.175, z + 0.014)]);

    builder.skin(matte, 0x73_31_25, [
        arc(radius + 0.174, z + 0.024),
        arc(radius + 0.219, z + 0.021),
    ]);

    box(matte, 0x50_48_40, 0, sill + 0.971, z - 0.777, radius * 2 + 0.012, 1.951, 0.083);
    box(metal, 0x83_68_4f, 0, sill + 0.02, z - 0.387, radius * 2, 0.087, 0.903);
    builder.level(343);
    box(metal, IRON, 0, sill + 0.527, z - 0.11, radius * 2 - 0.092, 0.071, 0.047);

    for (let k = -8; k <= 8; k++) {
        box(metal, 0x54_4e_49, k * 0.208, sill + 0.271, z - 0.107, 0.031, 0.581, 0.031);
    }

    builder.level();

    for (const s of [-1, 1]) {
        const x = (radius + a) * 0.5 * s;

        box(
            builder.plaster,
            0xff_ff_ff,
            x,
            (sill + roof) * 0.5,
            z - 0.197,
            a - radius + 0.012,
            roof - sill,
            0.392,
        );

        box(
            builder.plaster,
            0xff_ff_ff,
            x,
            (roof + HOUSE17_EAVES) * 0.5,
            (z - 0.923) * 0.5,
            a - radius - 0.041,
            roof - HOUSE17_EAVES,
            z + 0.271,
        );

        box(
            matte,
            red,
            (a - 0.129) * s,
            (HOUSE17_EAVES + roof) * 0.5,
            z + 0.034,
            0.215,
            roof - HOUSE17_EAVES,
            0.079,
        );

        box(
            metal,
            strip,
            (a - 0.013) * s,
            (HOUSE17_EAVES + roof) * 0.5,
            z + 0.046,
            0.072,
            roof - HOUSE17_EAVES,
            0.093,
        );

        box(
            metal,
            strip,
            frieze * 0.5 * s,
            (peak + roof) * 0.5,
            (z - 0.62) * 0.5,
            frieze / Math.cos(side) + 0.168,
            0.171,
            z + 1.058,
            0,
            0,
            -s * side,
        );

        box(
            matte,
            red,
            frieze * 0.5 * s,
            (peak + roof) * 0.5 - 0.156,
            z + 0.016,
            frieze / Math.cos(side),
            0.132,
            0.074,
            0,
            0,
            -s * side,
        );
    }

    for (const v of [z, -0.835]) {
        builder.skin(matte, PORCELAIN, [
            [
                [-frieze, roof - 0.043, v],
                [0, roof - 0.043, v],
                [frieze, roof - 0.043, v],
            ],
            [
                [-frieze, roof, v],
                [0, peak, v],
                [frieze, roof, v],
            ],
        ]);
    }
};

const balcony = (builder, y, d, row, warm) => {
    const {box, matte, metal} = builder;
    const h = y + 1.017;
    const nose = d + 0.685;
    const w = a - 0.052;

    const contour = [
        [-w, d - 0.877],
        [-w, nose - 0.333],
        [-w + 0.312, nose],
        [w - 0.312, nose],
        [w, nose - 0.333],
        [w, d - 0.877],
    ];

    box(matte, 0xc0_b9_ad, 0, y - 0.103, d - 0.238, 2 * w, 0.198, 1.74);

    // return at either end and the recess in the middle of the cast apron
    const edge = [
        [-w, d - 0.769],
        [-w, nose - 0.354],
        [-w + 0.307, nose],
        [-w + 0.509, nose],
        [-w + 0.719, nose],
        [-0.739, nose],
        [-0.508, nose],
        [0.508, nose],
        [0.739, nose],
        [w - 0.719, nose],
        [w - 0.509, nose],
        [w - 0.307, nose],
        [w, nose - 0.354],
        [w, d - 0.769],
    ];

    const run = [
        0.013, 0.018, 0.048, 0.173, 0.005, 0.006, 0.178, 0.178, 0.006, 0.005, 0.173, 0.048, 0.018,
        0.013,
    ];

    builder.skin(builder.plaster, warm ? 0xff_fc_f4 : 0xff_ff_ff, [
        edge.map(([x, z], i) => [x, y - 0.211 + run[i], z, x, y]),
        edge.map(([x, z]) => [x, h, z, x, h]),
    ]);

    builder.skin(matte, 0xd3_cf_c6, [
        contour.map(([x, z]) => [x, h, z]),
        contour.map(([x, z]) => [0.975 * x, h, z - 0.061]),
    ]);

    builder.level(251);
    box(matte, 0x96_6f_4d, 0, y + 0.391, nose + 0.007, 0.024, 1.224, 0.022);
    box(matte, 0xbe_ac_a1, 0, y + 0.532, nose + 0.008, 2 * w - 0.651, 0.024, 0.021);

    builder.line(
        metal,
        0x77_77_6b,
        contour.map(([x, z]) => [x, h + 0.167, z]),
        0.031,
    );

    for (const x of [-w + 0.392, 0, w - 0.392]) {
        box(metal, IRON, x, h + 0.078, nose, 0.031, 0.168, 0.03);
    }

    const z = d - 0.721;
    const fixture = row % 5 === 2 ? matte : builder.lamp;
    const lamp = row % 6 === 3 ? fixture : metal;
    box(matte, 0x54_4e_45, 0.304, y + 2.251, z, 0.141, 0.196, 0.134);

    box(
        lamp,
        lamp === builder.lamp ? builder.light(0xff_e6_a3, 0.862) : 0xb8_b7_a5,
        0.304,
        y + 2.251,
        z + 0.071,
        0.108,
        0.125,
        0.042,
    );

    builder.level();
};

export const buildSecurityDoor = (
    builder,
    x,
    z,
    y = 0,
    paint = 0x67_30_2c,
    width = 1.024,
    height = 2.24,
    details = false,
) => {
    const {box, metal, matte} = builder;
    const h = y + height * 0.5;
    box(matte, 0x44_37_38, x, h, z + 0.018, width + 0.167, height + 0.161, 0.057);
    box(metal, paint, x, h, z + 0.049, width, height, 0.059);
    box(metal, 0x51_4b_44, x, y + 0.022, z + 0.099, width + 0.272, 0.045, 0.268);
    box(metal, IRON, x, y + height + 0.936, z + 0.046, 0.251, 0.25, 0.13);

    box(
        builder.lamp,
        builder.light(0xff_ed_cd, 0.741),
        x,
        y + height + 0.935,
        z + 0.121,
        0.138,
        0.164,
        0.078,
    );

    builder.level(118);
    const left = x - width * 0.379;
    box(metal, 0x33_2c_28, left, y + 0.984, z + 0.124, 0.074, 0.263, 0.077);
    box(metal, 0xbf_ae_94, left - 0.009, y + 1.001, z + 0.179, 0.029, 0.308, 0.038);

    for (const securityDoorAngle of [-1, 1]) {
        box(
            metal,
            0x36_2b_26,
            x + width * 0.49,
            h + securityDoorAngle * 0.732,
            z + 0.077,
            0.052,
            0.131,
            0.083,
        );
    }

    if (details) {
        box(metal, 0xb1_ab_a3, x - 0.654, y + 1.37, z + 0.053, 0.143, 0.234, 0.071);
        box(matte, 0x35_2d_2b, x - 0.656, y + 1.419, z + 0.096, 0.124, 0.091, 0.022);
        box(metal, paint, x + 0.259, h + 0.488, z + 0.086, 0.563, 0.81, 0.052);
        box(metal, paint, x - 0.354, h + 0.488, z + 0.086, 0.486, 0.81, 0.052);
        box(metal, paint, x, h - 0.512, z + 0.086, width - 0.141, 0.793, 0.048);

        for (let i = 0; i < 3; i++) {
            box(
                metal,
                0x3e_37_34,
                x - 0.652,
                y + 1.356 - i * 0.029,
                z + 0.107,
                0.067,
                0.011,
                0.036,
            );
        }
    }

    builder.level();
};

export const buildStairwellLobby = (
    builder,
    x,
    z,
    w,
    number,
    {color = OCHRE, door = 0x48_26_23, metalRoof = 0x91_27_2a, stone = PLINTH} = {},
) => {
    builder.pose(x, 0, z, 0, () => {
        const {box, metal, matte} = builder;
        const front = 0.137;

        sheetWall(
            builder,
            0,
            w,
            0.806,
            getHouse17FloorLevel(1) + 0.251,
            wallFinish.render,
            PORCELAIN,
            0.734,
            front,
        );

        skirting(builder, 0, w, front, stone, 0.806);

        for (const s of [-1, 1]) {
            box(matte, color, (w * 0.5 - 0.045) * s, 1.69, 0.06, 0.106, 4.031, 0.153);
        }

        buildSecurityDoor(builder, 0, front, 0.151, door, 1.324, 2.26, true);
        box(builder.concrete, 0xd1_cd_c3, 0, -0.013, 0.859, w - 0.019, 0.327, 1.678);
        box(matte, 0x6a_48_3d, 0, 3.713, 1.161, w + 0.048, 0.152, 2.384);
        box(metal, metalRoof, 0, 3.974, 1.071, w + 0.067, 0.58, 2.283);
        box(metal, 0x73_33_27, 0, 4.287, 1.117, w + 0.186, 0.068, 2.388);
        builder.level(126);

        for (let i = 0; i < 13; i++) {
            box(metal, 0x66_17_1a, w * (i / 12 - 0.5), 3.955, 2.222, 0.029, 0.577, 0.031);
        }

        const plate = builder.graphic(`porch/${number}`, 112, 112, (ctx, W, H) => {
            ctx.fillStyle = '#153057';
            ctx.fillRect(0, 0, W, H);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#f9fbfe';
            ctx.font = 'bold 77px Arial';
            ctx.fillText(number, W * 0.5, H * 0.77);
        });

        builder.panel(plate, 0xff_ff_ff, 0.886, 2.523, 0.169, 0.205, 0.211);
        builder.level();
    });
};

export const buildStairTower = (
    builder,
    x,
    d,
    {warm = false, ground = true, stone = PLINTH} = {},
) => {
    const {box, matte, metal} = builder;

    builder.pose(x, 0, 0, 0, () => {
        const zz = d - 0.792;
        const front = d - 0.735;
        const color = warm ? 0xff_f7_e4 : PORCELAIN;

        box(
            matte,
            0xee_e7_d9,
            0,
            (HOUSE17_EAVES + getHouse17FloorLevel(1)) * 0.5,
            (zz - 0.158) * 0.5,
            2 * a - 0.13,
            HOUSE17_EAVES - getHouse17FloorLevel(1),
            zz + 0.161,
        );

        for (const s of [-1, 1]) {
            const v = d - 0.202;

            box(
                matte,
                color,
                (a - 0.102) * s,
                (HOUSE17_EAVES + getHouse17FloorLevel(1)) * 0.5,
                (v - 0.13) * 0.5,
                0.195,
                HOUSE17_EAVES - getHouse17FloorLevel(1) + 0.163,
                v + 0.14,
            );

            builder.pose(a * s, 0, 0, -PI * 0.5 * s, () => {
                const start = ground ? HOUSE17_BASE_HEIGHT : getHouse17FloorLevel(1);
                const span = d - 0.781;
                const baseColor = warm ? LEMON : OCHRE;

                buildElevation(builder, {
                    w: span,
                    x: -s * span * 0.5,
                    z: 0.018,
                    width: 0,
                    base: getHouse17FloorLevel(1),
                    rows: 16,
                    h: getHouse17FloorLevel(2) - getHouse17FloorLevel(1),
                    color: baseColor,
                    tile: wallFinish.weathered,
                    kind: wallStyle.precast,
                    seed: 0.183,
                });

                sheetWall(
                    builder,
                    -s * (d - 0.478),
                    0.647,
                    start,
                    HOUSE17_EAVES,
                    wallFinish.render,
                    color,
                    0.764,
                    0.022,
                );

                if (ground) {
                    skirting(builder, -s * d * 0.492, d, 0.018, stone);
                }
            });
        }

        for (let n = 1; n < 17; n++) {
            const y = getHouse17FloorLevel(n);
            balcony(builder, y, d, n, warm);

            for (const s of [-1, 1]) {
                const u = s < 0 ? -1.341 : 1.689;
                builder.panel(matte, gold, u, y + 1.131, front, 1.053, 2.261);
                builder.panel(builder.glass, 0x51_49_3e, u, y + 1.593, front + 0.011, 0.713, 0.939);
                builder.level(232);
                box(metal, 0xa4_67_1e, u, y + 1.087, front + 0.035, 0.776, 0.066, 0.059);
                builder.level();
            }
        }

        if (ground) {
            box(matte, 0xf5_eb_df, 0, 1.562, (zz - 0.143) * 0.5, 2 * a, 4.624, zz + 0.144);
            skirting(builder, 0, 2 * a, zz + 0.028, stone, 0.914);

            box(
                matte,
                0xe9_e5_d8,
                0.614,
                1.79,
                (zz + d + 0.638) * 0.5,
                0.243,
                4.184,
                d - zz + 0.76,
            );

            for (const s of [-1, 1]) {
                const u = s * (a - 0.13);
                box(matte, 0xfa_f5_ef, u, 1.837, (d - 0.414) * 0.5, 0.267, 4.285, d + 0.046);

                buildSecurityDoor(
                    builder,
                    s * 1.412 + 0.293,
                    zz + 0.017,
                    0.069,
                    warm ? 0x7d_42_38 : 0x69_1b_1e,
                    1.048,
                );
            }
        }

        pediment(builder, d, warm);
    });
};
