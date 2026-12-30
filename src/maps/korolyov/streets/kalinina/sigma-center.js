import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, rampFlight} from '../../buildings/facades/civic-facades.js';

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
const bow = (builder, sign) => {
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
        builder.drum(metal, gold, x, 2.326, 1.924, 0.148, 3.931, 0.148, 10);
        builder.drum(metal, gold, x, 4.173, 1.924, 0.171, 0.264, 0.314, 10);
        box(builder.lamp, builder.light(0xff_ef_d7), s * 1.376, 4.149, 1.462, 0.398, 0.051, 0.365);
    }

    const path = bowRow(0, 0.044).map(([x, , z]) => [x, z]);
    sign.curve(0, path, 4.901, 0.998);

    const travel = builder.graphic('sigmatours', 768, 302, (ctx, w, h) => {
        ctx.fillStyle = '#efece6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#27476c';
        ctx.font = 'italic bold 51px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('Бюро    путешествий', w * 0.45, 125, 528);
        ctx.font = '70px Arial';
        ctx.fillText('✈', w * 0.87, 134);
        ctx.fillRect(0, 182, w, 6);
        ctx.font = 'bold 31px Arial';
        ctx.fillText('Т У Р Ы      •      А В И А Б И Л Е Т Ы', w * 0.5, 249, 695);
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

const sigmaFront = (builder, sign) => {
    const {box, metal} = builder;

    for (const s of sides) {
        for (let i = 0; i < 3; i++) {
            const y = 6.874 + 3.702 * i;
            office(builder, s * 5.489, y, 0.155, 3.419, 2.201);
            office(builder, s * 16.571, y, 0.155, 3.974, 2.194);
        }

        roundLight(builder, s * 10.177, 0.963, 0.962, 16.642, 3.773, {
            rise: 1.396,
            frame: bronze,
            tint: 0x42_52_63,
            lintel: bay,
            bays: 3,
            rails: 12,
            jamb: 0.106,
        });

        oculus(builder, s * 16.571, 0.061);
        oculus(builder, s * 5.489, 0.061);

        buildShopBay(builder, s * 5.379, 0.158, 3.641, 0.362, 3.688, {
            n: 3,
            id: s > 0 ? 14 : 7,
            frame: bronze,
            transom: 1.682,
        });

        box(metal, milk, s * 7.672, 2.226, 0.216, 0.729, 3.607, 0.192);
    }

    buildShopBay(builder, 0, 0.225, 4.641, 0.467, 3.686, {
        n: 4,
        door: 1,
        leaves: 2,
        id: 6,
        frame: milk,
        sill: 0.075,
    });

    for (const [u, t] of [
        [-5.683, 'Деловой центр'],
        [5.755, 'Торговый центр'],
    ]) {
        buildChannelLetters(
            builder,
            t,
            u,
            4.658,
            0.306,
            5.523,
            0.534,
            blue,
            0x26_37_4d,
            0.154,
            1.04,
        );
    }

    for (const [j, y] of [1.124, 2.381, 3.379].entries()) {
        sign(2 + j, -3.024, y, 0.317, 1.158, 0.695);
    }

    sign(5, -14.659, 4.376, 0.337, 4.315, 0.724);
    sign(6, 5.803, 3.156, 0.331, 1.423, 0.887);
    sign(7, -7.679, 3.801, 0.381, 1.792, 0.441);
    sign(10, -7.679, 2.672, 0.381, 1.792, 0.421);
    sign(1, 4.273, 3.25, 0.331, 1.377, 0.618);
    addAddressPlate(builder, 'КАЛИНИНА', '6Б', 14.831, 3.933, 0.391);
    bow(builder, sign);
    box(builder.concrete, stone, 0, -0.171, 1.377, 6.421, 1.256, 2.782);

    for (let j = 0; j < 3; j++) {
        box(builder.concrete, zinc, 0, 0.209 - j * 0.157, 2.947 + j * 0.331, 6.547, 0.231, 0.454);
    }

    rampFlight(builder, -3.207, 0.466, 1.328, 7.981, 0.622, 1.314, PI * 0.5);
    rampFlight(builder, 3.207, 0.466, 1.328, 6.839, 0.588, 1.332, -PI * 0.5);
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

const serviceFloor = (builder, sign) => {
    const {box, metal} = builder;

    for (const u of [-15.847, -8.153]) {
        const wash = u > -10;
        box(metal, 0x30_2a_27, u, 1.298, 0.189, 4.126, 3.685, 0.187);

        for (const s of sides) {
            box(metal, milk, u + s * 2.107, 1.511, 0.284, 0.162, 3.483, 0.147);
        }

        for (let i = 0; i < 19; i++) {
            box(
                metal,
                wash ? 0x95_8e_85 : 0xc2_bd_b5,
                u,
                0.094 + i * 0.162,
                0.303,
                4.088,
                0.14,
                0.133,
            );
        }

        sign(wash ? 9 : 8, u, 3.611, 0.33, wash ? 3.442 : 2.362, 0.582);

        if (wash) {
            box(metal, bronze, u + 2.318, 2.432, 0.291, 0.326, 0.761, 0.337);

            for (const s of sides) {
                builder.drum(
                    builder.lamp,
                    builder.light(s > 0 ? 0xc2_2e_26 : 0x23_55_34),
                    u + 2.314,
                    2.444 + 0.185 * s,
                    0.483,
                    0.107,
                    0.116,
                    0.107,
                    9,
                );
            }
        }
    }

    buildShopBay(builder, 1.949, 0.174, 3.171, 0.108, 2.413, {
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

    for (const u of [9.391, 14.427]) {
        box(metal, bronze, u, 1.224, 0.226, 1.239, 2.633, 0.155);
        box(metal, milk, u - 0.363, 1.266, 0.352, 0.029, 0.306, 0.054);
        blueAwning(builder, u, 2.64, 0.148, 2.287, 1.181);
    }

    for (let j = 0; j < 3; j++) {
        const u = -10.853 + j * 2.514;
        box(metal, 0xa3_37_31, u, 0.422, 2.198, 0.063, 1.345, 0.068);

        for (let i = 0; i < 3; i++) {
            box(metal, milk, u, 0.173 + 0.356 * i, 2.198, 0.068, 0.141, 0.073);
        }
    }

    box(metal, 0xa1_2f_2c, -8.339, 1.095, 2.197, 5.157, 0.068, 0.076);

    for (let i = 0; i < 8; i++) {
        box(metal, milk, -10.585 + 0.646 * i, 1.095, 2.202, 0.325, 0.073, 0.082);
    }
};

const yardFlight = builder => {
    const {box, metal} = builder;

    for (let j = 0; j < 8; j++) {
        const x = j % 2 ? 1.683 : -1.683,
            y = 0.485 + j * 2.115,
            z = 1.275 + (j % 2) * 1.059;

        box(metal, bronze, x, y, 0.169 + 1.277, 1.286, 0.166, 2.813);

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

export const buildSigmaBusinessCenter = (builder, building) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'sigma-kalinin', [
        ['Сигма', 'fafaf8', '10497c', '', 'italic 900 114px Arial'],
        ['МУЖСКИЕ СТРИЖКИ', '252941', 'ffffff'],
        'ozon',
        ['АВТОПИЛОТ', '1655a1', 'ffffff', 'автошкола'],
        ['САМОЛЁТ', '009cd9', 'ffffff', 'квартиры'],
        ['МОИ ДОКУМЕНТЫ', 'fffaf1', '6e4937', 'МФЦ    4-й этаж'],
        ['Товары для творчества', '943f49', 'ffffff', 'и рукоделия'],
        ['Я  Маркет', 'be3e20', 'ffffff'],
        ['ВЫХОД', '175091', 'ffffff'],
        ['АВТОМОЙКА', '175091', 'ffffff'],
        ['←   СДЭК  •  во дворе', '118b58', 'ffffff'],
    ]);

    for (const [v, d] of [
        [-33.112, 4.589],
        [-22.507, 4.096],
    ]) {
        builder.pose(0.364, builder.ground(0.364, v), v, PI * 0.5, () => {
            box(builder.matte, yellow, 0, 0.131, 0, d, 0.915, 0.383);

            for (const s of [-1, 0, 1]) {
                box(builder.matte, yellow, s * d * 0.478, 0.712, 0, 0.284, 1.889, 0.332);
            }

            for (const y of [0.647, 1.435]) {
                box(metal, bronze, 0, y, 0, d, 0.064, 0.071);
            }

            for (let j = 1; j < 23; j++) {
                const x = d * (j / 24 - 0.5);
                box(metal, bronze, x, 1.008, 0, 0.032, 0.919, 0.028);
            }
        });
    }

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
            sigmaFront(builder, sign);
            return;
        }

        if (i === 4) {
            serviceFloor(builder, sign);
        }

        if (i === 2) {
            roundLight(builder, -3.147, 0.923, 3.588, 13.859, 3.617, {
                frame: bronze,
                bays: 3,
                rails: 10,
                rise: 1.534,
                lintel: bay,
            });

            oculus(builder, -7.996, 0.069);
            box(metal, bronze, 3.153, 1.177, 0.19, 1.522, 2.746, 0.143);
            blueAwning(builder, -4.944, 1.448, 0.121, 9.931, 2.527);
            blueAwning(builder, 3.174, 2.844, 0.131, 2.376, 1.309);
        }

        if (i === 1) {
            builder.pose(-2.127, 0, 0.169, 0, () => yardFlight(builder));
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
                    Math.min(w / n - 1.6, i === 1 ? 2.395 : 3.708),
                    2.153,
                    i === 1 ? 2 : 3,
                );
            }
        }
    });
};
