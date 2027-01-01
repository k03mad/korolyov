import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, rampFlight} from '../../buildings/facades/civic-facades.js';

import {buildSigmaWindows} from './sigma-windows.js';

const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xdc_ad_6f;
const bay = 0x9f_4f_37;
const bronze = 0x58_3a_34;
const milk = 0xe7_e5_df;
const blue = 0x18_58_8d;
const sky = 0x42_5f_70;
const zinc = 0xb9_b7_ac;
const gold = 0xb0_8a_4d;
const stone = 0x99_99_93;

const office = (builder, x, y, z, w, h, n = 3) => {
    const {box, metal} = builder;
    box(metal, bronze, x, y, z, w + 0.117, h + 0.166, 0.092);
    box(builder.glass, sky, x, y, z + 0.077, w, h, 0.079);

    for (let i = 1; i < n; i++) {
        box(metal, bronze, x + w * (i / n - 0.5), y, z + 0.131, 0.081, h, 0.081);
    }

    if (n > 1) {
        for (const s of sides) {
            box(
                metal,
                bronze,
                x + s * w * (0.5 - 0.5 / n),
                y - h * 0.104,
                z + 0.127,
                w / n,
                0.078,
                0.073,
            );
        }
    }

    box(metal, zinc, x, y - h * 0.5 - 0.036, z + 0.086, w + 0.227, 0.042, 0.312);
};

const slope = (builder, x, z, w, blueRoof = false) => {
    const {box, metal} = builder;
    const hue = blueRoof ? 0x52_76_97 : 0xd9_d8_d1;
    box(metal, hue, x, 17.076, z + 0.31, w + 0.144, 3.588, 0.751, 0, -0.196);

    for (let j = 0; j <= 12; j++) {
        const y = 15.398 + 0.277 * j;
        box(metal, hue, x, y, z + 1.013 - 0.198 * (y - 15.398), w + 0.143, 0.056, 0.075);
    }

    for (const [y, v] of [
        [15.231, 1.039],
        [18.88, 0.313],
        [19.961, 0.066],
    ]) {
        box(metal, bronze, x, y, z + v, w + 0.163, 0.071, 0.122);
    }

    const n = Math.ceil(w / 2.419);

    for (let k = 0; k <= n; k++) {
        box(metal, bronze, x + w * (k / n - 0.5), 19.389, z + 0.065, 0.044, 1.129, 0.048);
    }
};

const oculus = (builder, x, z) => {
    const {box, metal} = builder;
    box(metal, yellow, x, 15.913, z + 0.537, 2.664, 1.55, 1.185);

    const row = (v, d) =>
        Array.from({length: 21}, (_, i) => [
            x + Math.cos((i * PI) / 10) * (1.145 + d),
            16.819 + Math.sin((i * PI) / 10) * (0.819 + d),
            z + v,
        ]);

    const rim = row(1.159, 0.163);
    const inner = row(1.16, 0);
    builder.skin(metal, bronze, [rim, inner], true);
    builder.skin(metal, bronze, [rim, row(0.388, 0.163)], true);

    builder.skin(builder.glass, sky, [
        row(1.142, 0),
        Array.from({length: 21}, () => [x, 16.819, z + 1.146]),
    ]);

    box(metal, bronze, x, 16.819, z + 1.174, 0.062, 1.621, 0.058);
};

const at = t => [3.405 * t, 0.335 + 2.743 - 0.941 * t * t];

const bowRow = (y, d = 0) =>
    Array.from({length: 17}, (_, j) => {
        const [x, z] = at((j - 8) / 8);
        return [x, y, z + d];
    });

// a continuous curved stack on two columns, above the shared entrance on Kalinina
const bow = (builder, sign, landing) => {
    const {box, metal} = builder;

    for (const [y, h, col] of [
        [4.369, 1.035, milk],
        [5.439, 2.841, sky],
        [8.298, 0.925, bay],
        [9.25, 2.744, sky],
        [12.031, 0.948, bay],
        [13.019, 2.651, sky],
        [15.707, 0.31, bay],
    ]) {
        const glass = col === sky;
        builder.skin(glass ? builder.glass : builder.matte, col, [bowRow(y), bowRow(y + h)]);

        for (const s of sides) {
            box(
                glass ? builder.glass : builder.matte,
                col,
                3.347 * s,
                y + h * 0.5,
                1.066,
                0.133,
                h,
                2.124,
            );

            if (glass) {
                for (const v of [0.328, 1.102, 2.109]) {
                    box(metal, milk, s * 3.415, y + h * 0.5, v, 0.135, h, 0.139);
                }
            }
        }

        const a = glass ? milk : col;

        for (const l of [y, y + h]) {
            builder.line(metal, a, bowRow(l, 0.012), 0.078, 0.103);
        }

        if (glass) {
            for (let j = -4; j <= 4; j++) {
                const [u, v] = at(j / 4);
                box(metal, milk, u, y + h * 0.5, v + 0.024, 0.092, h, 0.15);
            }

            builder.line(metal, milk, bowRow(y + 0.84, 0.065), 0.073, 0.089);
        } else if (col === bay) {
            builder.level(186);

            for (let k = 1; k < 7; k++) {
                builder.line(builder.matte, 0xbd_79_60, bowRow(y + 0.131 * k, 0.006), 0.013, 0.018);
            }

            builder.level();
        }
    }

    for (const y of [4.274, 16.032]) {
        const over = bowRow(y, 0.05);
        builder.skin(metal, milk, [over, over.map(([u]) => [u, y, 0.031])], true);
        box(metal, zinc, 0, y, 0.815, 6.818, 0.113, 1.638);
        builder.line(metal, bronze, over, 0.091, 0.088);
    }

    for (const s of sides) {
        const x = s * 2.881;

        builder.drum(
            metal,
            gold,
            x,
            (4.303 + landing) * 0.5,
            1.924,
            0.148,
            4.303 - landing,
            0.148,
            10,
        );

        builder.drum(metal, gold, x, 4.173, 1.924, 0.171, 0.264, 0.314, 10);
        box(builder.lamp, builder.light(0xff_ef_d7), s * 1.376, 4.149, 1.462, 0.398, 0.051, 0.365);
    }

    const path = bowRow(0, 0.044).map(([x, , z]) => [x, z]);
    sign.curve(0, path, 4.901, 0.998);

    const travel = builder.graphic('sigmatours', 768, 302, (ctx, w, h) => {
        ctx.fillStyle = '#e2e8ed';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243e69';
        ctx.font = 'italic bold 30px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('Твой', 144, 120, 74);
        ctx.fillText('Он-', 240, 91, 74);
        ctx.fillText('лайн', 240, 131, 74);
        ctx.fillText('тур', 336, 91, 74);
        ctx.fillText('агент', 336, 131, 74);
        ctx.font = '78px Arial';
        ctx.fillText('✈', 432, 134, 74);
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(449, 144);
        ctx.bezierCurveTo(618, 291, 571, 49, 495, 158);
        ctx.stroke();
    });

    const strip = (y, v) => bowRow(y, 0.031).map(([x, h, z], i) => [x, h, z, i / 16, v]);
    builder.skin(travel, 0xff_ff_ff, [strip(5.485, 0), strip(8.245, 1)]);

    for (let j = -4; j <= 4; j++) {
        const [u, v] = at(j / 4);
        box(metal, milk, u, 6.879, v + 0.058, 0.083, 2.836, 0.121);
    }

    roundLight(builder, 0, 1.135, 15.883, 2.149, 4.337, {
        rise: 1.482,
        frame: milk,
        bays: 4,
        rails: 1,
        jamb: 0.132,
        tint: sky,
        lintel: bronze,
    });
};

const sigmaFront = (builder, sign, windows) => {
    const {box} = builder;

    for (const s of sides) {
        for (let i = 0; i < 3; i++) {
            const y = 6.874 + 3.702 * i;
            office(builder, s * 5.489, y, 0.155, 3.419, 2.201);
            office(builder, s * 16.571, y, 0.155, 3.974, 2.194);
        }

        roundLight(builder, s * 10.177, 0.123, 0.962, 16.642, 3.773, {
            rise: 1.396,
            frame: bronze,
            tint: 0x42_52_63,
            lintel: bay,
            bays: 3,
            rails: 9,
            jamb: 0.106,
        });

        oculus(builder, s * 16.571, 0.061);
        oculus(builder, s * 5.489, 0.061);
    }

    windows.main(sign);
    windows.corner(-16.571, 3.594);
    windows.window(16.571, 3.594);

    builder.pose(
        -19.563,
        3.019,
        0.15,
        0,
        () => addAddressPlate(builder, 'КАЛИНИНА', '6Б', 0, 0, 0.125),
        0.398,
    );

    const ground = u => builder.ground(22.133 + u * 0.0306, 0.313 - u * 0.99953);
    const landing = ground(0) + 0.434;

    buildShopBay(builder, 0, 0.225, 3.789, landing, 4.152 - landing, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 6,
        frame: milk,
        sill: 0.041,
        transom: 2.06,
    });

    for (const [u, t] of [
        [-5.891, 'Деловой центр'],
        [5.911, 'Торговый центр'],
    ]) {
        buildChannelLetters(
            builder,
            t,
            u,
            4.658,
            0.306,
            4.785,
            0.534,
            blue,
            0x26_37_4d,
            0.154,
            1.04,
        );
    }

    bow(builder, sign, landing);
    box(builder.concrete, stone, 0, landing - 0.611, 1.377, 6.421, 1.221, 2.782);

    for (let j = 0; j < 3; j++) {
        box(
            builder.concrete,
            zinc,
            0,
            landing - 0.253 - j * 0.109,
            2.947 + j * 0.331,
            6.547,
            0.287,
            0.387,
        );
    }

    for (const s of sides) {
        const length = s < 0 ? 7.981 : 6.839;

        rampFlight(
            builder,
            s * 3.207,
            landing,
            1.328,
            length,
            landing - ground(s * (3.207 + length)),
            1.32,
            -s * PI * 0.5,
        );
    }
};

// blue polycarbonate awnings meet a straight brick wall at the sides and in the courtyard
const blueAwning = (builder, x, y, z, w, r) => {
    const points = Array.from({length: 9}, (_, i) => {
        const a = (i * PI) / 16;
        return [y + r * Math.cos(a), z + r * Math.sin(a)];
    });

    const edge = u => points.map(([h, v]) => [u, h, v]);
    builder.skin(builder.metal, 0x28_5e_9a, [edge(x - w * 0.5), edge(x + w * 0.5)], true);

    for (const s of sides) {
        builder.line(builder.metal, bronze, edge(x + s * w * 0.5), 0.052, 0.053);
    }

    builder.line(
        builder.metal,
        bronze,
        [
            [x - w * 0.5, y, z + r],
            [x + w * 0.5, y, z + r],
        ],
        0.067,
    );
};

// the long roofs cover enclosed stairwells with a brick parapet and steel gables
const coveredStair = (builder, x, w, base) => {
    const {box, metal, concrete} = builder;

    const r = 2.405,
        y = 1.71 + base;

    blueAwning(builder, x, y, 0.148, w, r);
    box(concrete, stone, x, base - 0.077, 1.289, w, 0.882, 2.411);
    box(builder.matte, yellow, x, base + 0.991, 1.289, w, 1.431, 2.411);

    buildElevation(builder, {
        x,
        w,
        z: 2.501,
        base: base + 0.317,
        h: 1.393,
        color: yellow,
        tile: wallFinish.whiteBrick,
        width: 0,
    });

    for (const s of sides) {
        const u = x + s * (w * 0.5 - 0.024);
        box(metal, bronze, u, base + 0.554, 1.309, 0.065, 2.313, 2.45);

        const row = Array.from({length: 9}, (_, i) => {
            const a = (i * PI) / 16;
            return [u, y + r * Math.cos(a), 0.148 + r * Math.sin(a)];
        });

        builder.skin(metal, bronze, [row, row.map(([dx, , v]) => [dx, y, v])], true);
    }

    builder.level(158);

    for (let i = 1; i <= 5; i++) {
        const u = x + (i / 6 - 0.5) * w;

        builder.line(
            metal,
            0x33_4c_65,
            Array.from({length: 9}, (_, j) => {
                const a = (j * PI) / 16;
                return [u, y + r * Math.cos(a), 0.148 + r * Math.sin(a)];
            }),
            0.047,
        );
    }

    builder.level();
};

const serviceDoor = (builder, x, base, hasStep, side) => {
    const {box, metal} = builder;
    const w = hasStep ? 1.451 : 1.091;
    const y = base + (hasStep ? 0.205 : 0.088);

    if (hasStep) {
        box(builder.concrete, stone, x, base - 0.046, 0.739, 2.074, 0.503, 1.436);
    }

    box(metal, 0x38_25_25, x, y + 1.079, 0.176, w + 0.099, 2.265, 0.146);
    box(metal, bronze, x, y + 1.079, 0.263, w, 2.178, 0.067);

    if (hasStep) {
        box(metal, 0x40_2c_2b, x + 0.396 * side, y + 1.079, 0.301, 0.027, 2.176, 0.044);
    }

    builder.line(
        metal,
        milk,
        Array.from({length: 10}, (_, i) => {
            const a = (i * PI) / 9;

            return [
                x + side * (0.356 - 0.144 * Math.sin(a)),
                y + 1.107 + 0.174 * Math.cos(a),
                0.351,
            ];
        }),
        0.024,
    );

    blueAwning(builder, x, base + 2.519, 0.148, w + 0.558, 0.865);
};

const washInterior = (builder, x, y, w, h, wash) => {
    const {box, metal} = builder;
    const shade = wash ? 0x4e_4d_43 : 0x9b_9d_96;
    box(metal, 0x27_24_21, x, y + h * 0.5 - 0.079, 0.146, w, h + 0.16, 0.095);

    for (const side of sides) {
        const inset = (side === 1 ? 0.166 : 0.094) * w;
        const u = x + side * (w - inset) * 0.5;
        box(metal, shade, u, y + h * 0.5, 0.204, inset, h, 0.042);

        for (let j = 0; j < 12; j++) {
            box(
                metal,
                wash ? 0x3c_3c_38 : 0x78_77_75,
                u,
                y + (h * j) / 12,
                0.231,
                inset,
                0.022,
                0.021,
            );
        }

        box(metal, 0x47_42_3e, u - side * inset * 0.5, y + h * 0.5, 0.248, 0.041, h, 0.058);
    }

    box(metal, 0x3e_3d_39, x, y + 0.085, 0.217, w, 0.252, 0.047);

    if (wash) {
        box(metal, 0x4c_62_5a, x - 0.671, y + 0.822, 0.223, 0.907, 1.3, 0.042);
        box(metal, 0x7d_5d_39, x - 0.587, y + 1.732, 0.224, 1.039, 0.592, 0.048);
    } else {
        box(metal, 0x65_64_61, x - 0.024, y + h * 0.443, 0.215, 2.38, h * 0.827, 0.044);
        box(metal, 0x97_98_93, x + 0.667, y + h * 0.422, 0.244, 0.759, h * 0.813, 0.023);
    }
};

const serviceFloor = (builder, sign, windows) => {
    const {box, metal} = builder;
    const base = x => builder.ground(x - 0.411, 21.476);

    for (const u of [-15.847, -8.153]) {
        const wash = u > -10;
        const y = base(u);
        const h = wash ? 3.121 : 2.552;
        const w = wash ? 3.912 : 3.664;
        washInterior(builder, u, y, w, h, wash);

        for (const s of sides) {
            box(
                metal,
                milk,
                u + s * (w * 0.5 + 0.047),
                y + h * 0.5,
                0.284,
                0.127,
                h + 0.159,
                0.184,
            );
        }

        box(metal, milk, u, y + h, 0.284, w + 0.214, 0.107, 0.194);

        for (let i = 0; i < 3; i++) {
            box(metal, 0x60_60_5a, u, y + h - 0.068 - i * 0.107, 0.276, w, 0.096, 0.06);
        }

        box(metal, 0x42_41_40, u, y + h + 0.896, 0.304, 0.524, 0.071, 0.399);
        box(builder.lamp, builder.light(0xff_f2_d8), u, y + h + 0.85, 0.438, 0.276, 0.079, 0.102);
        const sw = wash ? 2.387 : 1.81;
        box(metal, milk, u, y + h + 0.465, 0.236, sw + 0.067, 0.746, 0.104);
        sign(wash ? 8 : 7, u, y + h + 0.465, 0.302, sw, 0.694, 0);

        if (wash) {
            box(metal, bronze, u + 2.195, 2.796, 0.291, 0.303, 0.643, 0.272);

            for (const s of sides) {
                builder.orb(
                    builder.lamp,
                    builder.light(s > 0 ? 0x69_25_26 : 0x22_99_4a),
                    u + 2.195,
                    2.796 + 0.147 * s,
                    0.447,
                    0.104,
                    0.104,
                    0.055,
                    9,
                );
            }
        }
    }

    buildShopBay(builder, 1.949, 0.174, 3.171, base(1.949) + 0.034, 2.413, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 24,
        sill: 0.029,
        frame: milk,
    });

    buildChannelLetters(
        builder,
        'СДЭК',
        1.927,
        3.537,
        0.217,
        2.156,
        0.672,
        0x14_90_48,
        0x16_54_36,
        0.116,
        1.922,
        true,
        0.193,
    );

    box(metal, bronze, 4.114, 3.577, 0.14, 0.604, 1.092, 0.133);

    for (let j = 0; j < 13; j++) {
        box(metal, 0x48_32_2c, 4.114, 3.098 + 0.077 * j, 0.226, 0.578, 0.045, 0.089);
    }

    sign(9, 5.153, 1.635, 0.204, 0.637, 0.205, 0.048);
    serviceDoor(builder, 6.807, base(6.807), false, 1);
    serviceDoor(builder, 9.388, base(9.388), true, -1);
    coveredStair(builder, 13.332, 5.186, base(13.332));
    windows.corner(18.015, 3.067, true);

    for (let i = 0; i < 5; i++) {
        const x = 11.39 + i * 0.977;
        const ground = builder.ground(x - 0.411, 23.931);
        box(builder.concrete, stone, x, ground - 0.04, 3.151, 0.977, 0.321, 1.183);
        box(builder.matte, 0x71_89_3c, x, ground + 0.106, 3.151, 0.979, 0.074, 1.04);
    }

    // portable rack in front of the wash bay
    for (const v of [0.638, 2.221]) {
        for (const x of [-9.114, -7.305, -5.496]) {
            box(metal, 0xaa_43_35, x, 0.786, v, 0.065, 1.643, 0.065);

            for (let i = 0; i < 5; i++) {
                box(metal, milk, x, 0.253 + 0.293 * i, v, 0.071, 0.142, 0.071);
            }

            box(metal, stone, x, 0.108, v, 0.132, 0.132, 0.104);
            box(metal, milk, x, 1.601, 1.426, 0.078, 0.073, 1.669);
        }

        box(metal, 0xad_43_36, -7.305, 1.597, v, 3.758, 0.072, 0.077);

        for (let j = 0; j < 8; j++) {
            box(metal, milk, -8.948 + 0.456 * j, 1.597, v, 0.231, 0.079, 0.084);
        }
    }

    for (const [j, x] of [-6.951, -6.257].entries()) {
        const hue = j ? 0xbf_ac_8e : 0x9d_8a_75;
        box(builder.matte, hue, x, 1.611, 1.432, 0.636, 0.089, 1.685);

        for (const s of sides) {
            box(builder.matte, hue, x, 1.268, 1.432 + 0.817 * s, 0.636, 0.742, 0.059);
        }
    }
};

const yardFlight = builder => {
    const {box, metal} = builder;

    for (let j = 0; j < 8; j++) {
        const x = j % 2 ? 1.683 : -1.683,
            y = 0.485 + j * 2.115,
            z = 1.275 + (j % 2) * 1.059;

        box(metal, bronze, x, y, 0.169 + 1.277, 1.286, 0.166, 2.813);

        for (const v of [-0.501, 0.501]) {
            builder.rod(
                metal,
                0x65_58_4f,
                [x, y - 0.128, z + v],
                [-x, y + 1.987, z + v],
                0.12,
                0.154,
            );
        }

        for (let i = 0; i < 11; i++) {
            const k = (i + 0.5) / 11;
            box(metal, 0x82_5a_42, x * (1 - 2 * k), y + 2.115 * k, z, 0.357, 0.101, 1.049);

            if (i % 3 === 2) {
                box(
                    metal,
                    bronze,
                    x * (1 - 2 * k),
                    y + 0.468 + 2.115 * k,
                    z + 0.489,
                    0.049,
                    0.958,
                    0.054,
                );
            }
        }

        builder.rod(metal, bronze, [x, y + 0.931, z + 0.489], [-x, y + 3.046, z + 0.489], 0.067);
    }

    for (const u of [-2.313, 2.313]) {
        box(metal, bronze, u, 8.739, 2.696, 0.094, 17.722, 0.105);
    }
};

const buildCourtFace = builder => {
    const {box, metal} = builder;

    builder.pose(11.418, 0, 0.169, 0, () => {
        yardFlight(builder);

        for (const s of sides) {
            for (const z of [0.188, 2.996]) {
                box(metal, bronze, s * 2.675, 0.748, z, 0.048, 2.131, 0.061);
            }

            for (const h of [0.111, 0.859, 1.803]) {
                box(metal, bronze, s * 2.675, h, 1.57, 0.063, 0.049, 2.943);
                box(metal, bronze, 0, h, 2.995, 5.383, 0.04, 0.063);
            }
        }

        builder.level(115);

        for (let i = 0; i < 34; i++) {
            box(metal, 0x41_58_4a, (i - 16.5) * 0.156, 0.456, 2.986, 0.013, 1.291, 0.016);
        }

        builder.level();
    });

    builder.pose(-15.08, 0, 0, 0, () => {
        box(builder.matte, yellow, 0, 1.763, 1.363, 4.817, 4.474, 2.724);
        box(builder.concrete, stone, 0, -0.076, 1.369, 4.862, 0.898, 2.749);

        buildElevation(builder, {
            w: 4.817,
            z: 2.732,
            base: 0.309,
            h: 3.721,
            color: yellow,
            tile: wallFinish.whiteBrick,
            width: 0,
        });

        for (const s of sides) {
            builder.pose(s * 2.414, 0, 1.379, -s * PI * 0.5, () =>
                buildElevation(builder, {
                    w: 2.735,
                    base: 0.309,
                    h: 3.721,
                    color: yellow,
                    tile: wallFinish.whiteBrick,
                    width: 0,
                }),
            );
        }

        box(metal, sky, 0, 4.138, 1.42, 5.047, 0.232, 2.937, 0, 0.116);
        box(metal, zinc, 0, 3.995, 2.898, 5.107, 0.127, 0.104);
    });

    for (let i = 0; i < 5; i++) {
        const x = -9.074 + i * 3.955;

        for (let k = 0; k < 3; k++) {
            office(builder, x, 6.677 + k * 3.691, 0.138, 2.061, 2.387, 2);
        }

        if (i === 2) {
            box(metal, milk, x, 2.276, 0.173, 2.091, 2.38, 0.133);
            box(metal, zinc, x, 3.506, 0.269, 2.212, 0.175, 0.344);
            builder.level(116);

            for (let j = 0; j < 28; j++) {
                box(metal, 0xbb_b9_b5, x, 1.128 + 0.0817 * j, 0.257, 2.065, 0.016, 0.027);
            }

            builder.level();
            continue;
        }

        office(builder, x, 2.298, 0.162, 2.041, 2.349, 2);
        builder.level(155);

        for (let j = -5; j <= 5; j++) {
            box(metal, 0x57_57_51, x + 0.18 * j, 2.298, 0.369, 0.025, 2.328, 0.031);
        }

        for (const h of [1.223, 1.436, 3.135, 3.354]) {
            box(metal, 0x57_57_51, x, h, 0.373, 2.047, 0.033, 0.036);
        }

        builder.level();
    }

    for (let k = 0; k < 3; k++) {
        office(builder, 15.683, 6.677 + k * 3.691, 0.158, 2.063, 2.387, 2);
    }
};

export const buildSigmaBusinessCenter = (builder, building) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'sigma-kalinin', [
        ['Сигма', 'fafaf8', '10497c', '', 'italic 900 114px Arial'],
        ['самолет', '079cdd', 'ffffff', '', 'bold 98px Arial'],
        ['АВТОШКОЛА «АВТОПИЛОТ»', '147faf', 'ffffff'],
        'ozon',
        ['Я  Маркет', 'c53722', 'ffffff'],
        ['← СДЭК   отдельный вход', '0e9b55', 'ffffff', 'офис 3'],
        ['КанцПарк', 'e6bd8b', 'a43123', '', 'bold 94px Georgia'],
        ['ВЪЕЗД', '16407e', 'ffffff'],
        ['АВТОМОЙКА', '16407e', 'ffffff'],
        ['МАШИНЫ НЕ СТАВИТЬ', 'eae9e5', '843439'],
    ]);

    const windows = buildSigmaWindows(builder);

    for (const [x, z, d] of [
        [-9.569, 10.899, 3.502],
        [7.741, 10.173, 6.147],
        [3.22, -8.129, 4.593],
    ]) {
        box(builder.matte, zinc, x, 19.188, z, d, 0.925, 2.388);
        box(metal, 0x64_65_65, x, 19.653, z, d + 0.15, 0.125, 2.631);
        box(metal, 0x4e_50_53, x, 19.206, z + 1.204, d * 0.694, 0.622, 0.07);

        for (const s of sides) {
            box(metal, zinc, x, 19.206 + s * 0.138, z + 1.261, d * 0.706, 0.056, 0.084);
        }
    }

    tracedWalls(builder, building, 18.742, yellow, (i, w) => {
        buildElevation(builder, {
            w,
            x: 0,
            z: 0.104,
            base: 0.363,
            h: 16.794,
            color: yellow,
            tile: wallFinish.whiteBrick,
            width: 0,
        });

        box(builder.concrete, stone, 0, -0.514, 0.039, w, 1.767, 0.216);

        for (const y of [5.017, 12.41]) {
            box(builder.matte, bay, 0, y, 0.112, w + 0.071, 0.178, 0.117);
        }

        slope(builder, 0, 0.09, w, i === 2 || i === 1);

        if (i === 3) {
            sigmaFront(builder, sign, windows);
            return;
        }

        if (i === 4) {
            serviceFloor(builder, sign, windows);
        }

        if (i === 2) {
            roundLight(builder, -3.147, 0.145, 3.588, 13.859, 3.617, {
                frame: bronze,
                bays: 3,
                rails: 10,
                rise: 1.534,
                lintel: bay,
            });

            oculus(builder, -7.996, 0.069);
            windows.window(-8.14, 3.142);
            coveredStair(builder, -2.116, 7.708, builder.ground(13.013, -21.56));
            serviceDoor(builder, 3.669, builder.ground(7.237, -21.5), true, 1);
            serviceDoor(builder, 6.553, builder.ground(4.353, -21.53), false, 1);
        }

        if (i === 1) {
            buildCourtFace(builder);
            return;
        }

        const n = Math.max(2, Math.round(w / 5.823));

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);

            if (i === 2 && Math.abs(x + 3.15) < 3.172) {
                continue;
            }

            for (let k = 0; k < 3; k++) {
                office(
                    builder,
                    x,
                    6.832 + k * 3.681,
                    0.183,
                    Math.min(w / n - 1.6, 3.708),
                    2.153,
                    3,
                );
            }
        }
    });
};
