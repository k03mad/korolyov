import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    ellipse,
    buildGlassRibbon,
    buildGlassRoof,
} from '../../../../city/architecture/curtain-wall.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    sides = [-1, 1];

const bronze = 0x9c_5e_39;
const red = 0x91_49_32;
const brick = 0xb8_75_51;
const brown = 0x67_41_31;
const tan = 0xd5_9f_6b;
const sand = 0xe6_c3_98;
const chalk = 0xe6_de_c8;
const stone = 0xc4_ba_a6;
const coal = 0x2d_27_26;
const iron = 0x47_49_4b;
const steel = 0x86_89_88;
const green = 0x32_73_36;

const arch = (builder, x, z, width, y, h, tint = brown, round = true) => {
    const {box, metal, matte, level, line} = builder;
    const r = width * 0.5;

    const points = Array.from({length: 15}, (_, j) => {
        const a = PI * (1 - j / 14);
        return [x + Math.cos(a) * r, y + h + Math.sin(a) * r, z];
    });

    box(matte, coal, x, y + h * 0.5, z - 0.083, width, h, 0.112);

    buildShopBay(builder, x, z - 0.02, width, y, h, {
        n: 3,
        id: 4,
        frame: tint,
        sill: 0.032,
        transom: h * 0.571,
    });

    if (round) {
        builder.orb(matte, 0x35_31_2d, x, y + h, z - 0.157, r, r, 0.083, 16);
        line(matte, tint, points, 0.168, 0.184);
        level(128);

        for (const i of [3, 7, 11]) {
            builder.rod(metal, tint, [x, y + h, z], points[i], 0.047, 0.063);
        }

        level();
    }

    for (const s of sides) {
        box(matte, tint, x + r * s, y + h * 0.5, z, 0.143, h, 0.215);
    }

    box(matte, stone, x, y - 0.088, z, width + 0.312, 0.183, 0.263);
};

export const buildShopGable = (builder, x, z, width, eave, top, color, tile, depth = 3.831) => {
    const {skin, metal, rod} = builder;
    const w = width * 0.5;

    builder.pose(x, 0, z - depth * 0.5 + 0.129, PI * 0.5, () =>
        buildGabledRoof(builder, depth, width + 0.462, eave, top, tile, iron, false),
    );

    skin(builder.matte, color, [
        [
            [x - w - 0.185, eave - 0.066, z],
            [x + w + 0.185, eave - 0.066, z],
        ],
        [
            [x - 0.003, top, z],
            [x + 0.003, top, z],
        ],
    ]);

    for (const s of sides) {
        rod(metal, tile, [x + s * (w + 0.223), eave, z + 0.117], [x, top, z + 0.117], 0.189, 0.163);
    }
};

export const buildRaisedShopSteps = (builder, x, z, width, count = 5, step = 0.167) => {
    const {box, level, metal, matte} = builder;
    const top = count * step - 0.109;
    box(matte, iron, x, top * 0.5 - 0.158, z + 0.643, width, top + 0.276, 1.316);

    for (let i = 0; i < count; i++) {
        box(
            builder.granite,
            stone,
            x,
            top - 0.084 - i * step,
            z + 1.414 + i * 0.337,
            width + 0.046 + i * 0.051,
            step + 0.022,
            0.369,
        );
    }

    for (const s of sides) {
        const u = x + s * (width * 0.5 - 0.066);
        box(metal, iron, u, top + 0.877, z + 0.739, 0.058, 0.068, 1.464);
        box(metal, iron, u, top + 0.437, z + 0.078, 0.061, 0.935, 0.053);

        builder.pose(u, 0, z, -PI * 0.5, () =>
            buildShopRails(
                builder,
                1.416,
                1.426 + (count - 1) * 0.337,
                top - 0.023,
                0.016,
                0,
                iron,
                4,
            ),
        );

        level(141);

        for (let i = 0; i < 8; i++) {
            box(metal, iron, u, top + 0.424, z + 0.188 + i * 0.151, 0.034, 0.865, 0.037);
        }

        level();
    }

    return top;
};

export const buildTikhonravovaBrewHouse = builder => {
    const {box, pose, matte, metal, level} = builder;
    const tile = 0x50_45_50;
    const d = 8.182;
    box(matte, tan, 0, 3.737, 0, 24.273, 9.109, 16.399);
    box(builder.granite, iron, 0, -0.013, 0, 24.439, 1.153, 16.481);

    pose(0, 0, 0, 0, () =>
        buildGabledRoof(builder, 24.861, 17.146, 8.225, 11.603, tile, brown, false),
    );

    for (const s of sides) {
        pose(0, 0, d * s, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: 24.175,
                x: 0,
                z: 0.059,
                base: 0.497,
                h: 3.862,
                rows: 2,
                n: 3,
                kind: wallStyle.flat,
                width: 0,
                color: 0xdf_b0_82,
                tile: wallFinish.whitewash,
            });

            for (const x of [-11.769, -6.774, -4.711, 0.493, 6.238, 10.451]) {
                box(builder.brick, red, x, 4.382, 0.099, 0.321, 7.914, 0.352);
                box(matte, red, x, 4.47, 0.16, 0.532, 0.209, 0.536);
            }

            for (const y of [0.687, 4.432, 8.263]) {
                box(matte, red, 0, y, 0.126, 24.357, 0.148, 0.387);
            }

            const axes = [-9.008, -2.324, 8.581];

            for (const x of axes) {
                box(matte, 0xcf_95_6a, x, 4.934, 0.319, 4.158, 8.978, 0.584);
                buildShopGable(builder, x, 0.659, 4.488, 9.316, 11.763, tan, tile, 6.126);

                for (const k of sides) {
                    box(builder.brick, red, x + k * 1.891, 4.891, 0.626, 0.285, 9.206, 0.216);
                }

                arch(builder, x, 0.766, 1.617, 5.069, 2.185, red);
                arch(builder, x, 0.763, 1.279, 8.967, 0.936, red);

                if (x !== -2.324 || s < 0) {
                    arch(builder, x, 0.731, 1.416, 1.049, 2.294, brown, false);
                }
            }

            for (const x of [-5.729, 3.234]) {
                const v = x > 0 ? 3.064 : 1.524;

                for (const y of [1.01, 5.084]) {
                    buildShopBay(builder, x, 0.245, v, y, 2.394, {
                        n: x > 0 ? 3 : 2,
                        id: 4,
                        frame: coal,
                        sill: 0.046,
                        transom: 1.524,
                    });
                }

                box(matte, red, x, 4.949, 0.247, v + 0.517, 0.218, 0.441);
            }

            if (s > 0) {
                const lo = buildRaisedShopSteps(builder, -2.414, 0.616, 3.662, 4);
                buildRecessedEntry(builder, -2.418, lo, 0.825, 1.848, 2.763, brown);
                box(metal, coal, -2.164, 3.867, 0.889, 8.016, 1.076, 1.062);

                buildChannelLetters(
                    builder,
                    'ПивоСфера',
                    -2.214,
                    3.922,
                    1.459,
                    7.312,
                    0.844,
                    0xea_cd_49,
                    green,
                    0.118,
                    1.037,
                );

                for (const x of [-4.688, -0.115]) {
                    box(metal, iron, x, 1.961, 1.317, 0.086, 3.935, 0.082);
                }

                buildWallMountedAcUnit(builder, 0.418, 6.101, 0.397);
                level(181);

                for (let i = 0; i < 40; i++) {
                    box(
                        builder.brick,
                        brown,
                        -11.774 + i * 0.602,
                        8.018,
                        0.238,
                        0.211,
                        0.232,
                        0.228,
                    );
                }

                level();
            }
        });

        pose(s * 12.138, 0, 0, -s * PI * 0.5, () => {
            buildShopGable(builder, 0, 0.088, 16.61, 8.204, 11.622, tan, tile, 1.727);

            for (const u of [-7.617, -3.488, 3.499, 7.633]) {
                box(builder.brick, red, u, 4.339, 0.11, 0.364, 8.059, 0.279);
            }

            for (const u of [-5.423, 0, 5.434]) {
                arch(builder, u, 0.191, 1.437, 5.018, 2.374, red);

                if (u !== 0) {
                    arch(builder, u, 0.199, 1.483, 1.028, 2.198, brown, false);
                }
            }

            if (s === 1) {
                buildRecessedEntry(builder, 0, 0.244, 0.157, 1.734, 2.686, brown);

                const sign = buildStoreStrips(builder, 'мясо-22', [
                    ['МЯСО И КУЛИНАРИЯ', '7d242b', 'ffe9cc'],
                ]);

                box(metal, red, 0, 3.266, 0.844, 5.991, 0.477, 1.826);
                sign(0, 0, 3.307, 1.822, 5.916, 0.819);
            }
        });
    }
};

const brickTone = 0x93_5c_42,
    cream = 0xe7_dc_b6,
    dark = 0x66_41_2a;

export const buildTikhonravovaCoffeeOffice = builder => {
    const {box, matte, pose, metal, level} = builder;
    const w = 17.62;
    const d = 8.886;
    box(matte, tan, 0, 1.815, 0, w, 5.541, d);
    box(matte, brown, 0, -0.033, 0, w + 0.124, 0.923, d + 0.147);
    buildSlateRoof(builder, w + 0.719, d + 0.633, 4.618, 1.861, brown, 0);

    for (const s of sides) {
        pose(0, 0, d * s * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w: w - 0.022,
                x: 0,
                z: 0.038,
                base: 0.424,
                h: 4.156,
                rows: 1,
                n: 5,
                kind: wallStyle.flat,
                width: 0,
                color: 0xe9_ae_7b,
                tile: wallFinish.whitewash,
            });

            for (const x of [-7.119, -4.171, 3.823, 7.071]) {
                arch(builder, x, 0.153, 1.433, 1.124, 1.821, bronze);
            }

            if (s < 0) {
                return;
            }

            buildShopGable(builder, 0, 0.216, 5.429, 4.594, 6.461, tan, brown, 4.146);

            for (const k of sides) {
                box(matte, red, 8.525 * k, 2.319, 0.153, 0.351, 4.633, 0.321);
                buildShopGable(builder, 8.416 * k, 0.337, 0.577, 4.604, 5.091, dark, iron, 1.021);
            }

            const sign = buildStoreStrips(builder, 'пункт-22а', [
                'ozon',
                ['ГОРОДСКАЯ', '273956', 'ffe4a3', 'кофейня'],
            ]);

            const y = buildRaisedShopSteps(builder, 0.174, 0.171, 3.332, 5);
            buildRecessedEntry(builder, 0.174, y, 0.188, 1.71, 2.301, chalk);
            sign(0, 0.176, 3.472, 0.418, 2.721, 0.771);
            sign(1, 5.536, 3.997, 0.379, 4.312, 0.789);
            level(159);
            buildShowcase(builder, 12, 7.07, 1.976, 0.247, 1.203, 1.524);

            for (let i = 0; i < 32; i++) {
                const u = 3.178 + i * 0.162;

                box(
                    metal,
                    i % 2 ? 0xde_c4_9b : iron,
                    u,
                    3.722 + 0.079 * Math.cos(i),
                    0.298,
                    0.146,
                    0.094,
                    0.069,
                );
            }

            level();
        });
    }
};

export const buildCherryGardenHall = builder => {
    const {box, brick: builderBrick, metal, pose, level, lamp, light} = builder;
    const edge = 0xc7_bc_97;

    const x = 6.881,
        z = 5.485;

    const arc = ellipse(x, z, 4.207, 3.697, PI * 0.5, 0, 15);
    const wall = [[-11.348, -9.097], [11.163, -9.097], ...arc.toReversed(), [-11.337, 9.153]];
    buildArcadeShell(builder, wall, 8.947, brickTone, null, edge);
    box(builderBrick, 0x99_51_37, -2.023, 4.269, 9.013, 18.761, 9.344, 0.324);

    for (const y of [1.041, 4.219, 8.764]) {
        const c = y > 2 ? light(0xff_e6_aa, 0.787) : chalk;
        box(y > 2 ? lamp : metal, c, -2.168, y, 9.297, 18.731, 0.093, 0.132);
        box(metal, edge, -2.057, y - 0.169, 9.198, 18.642, 0.197, 0.297);
    }

    box(builder.granite, stone, 0, 0.028, 8.983, 21.951, 1.946, 0.414);
    box(metal, green, x, 4.249, 9.127, 3.739, 0.257, 0.388);
    const y = buildRaisedShopSteps(builder, 7.672, 9.357, 3.317, 8, 0.159);
    box(builder.granite, stone, 9.286, y * 0.5 - 0.194, 8.244, 3.723, y + 0.373, 3.291);
    box(builder.granite, stone, 9.022, y - 0.112, 8.635, 4.421, 0.218, 2.762);

    pose(9.771, 0, 8.154, -PI * 0.25, () => {
        box(metal, green, 0, 2.426, 0.207, 2.512, 2.696, 0.405);

        buildShopBay(builder, 0, 0.443, 2.317, y, 2.584, {
            id: 5,
            n: 4,
            door: 1,
            leaves: 2,
            frame: chalk,
            transom: 2.029,
        });

        for (const s of sides) {
            const o = s * 0.872;

            for (let j = 0; j < 3; j++) {
                let boxColor;

                if ((s > 0 ? j : 2 - j) % 2) {
                    boxColor = 0x9e_2b_1f;
                } else {
                    boxColor = j === 1 ? green : 0xe4_99_28;
                }

                box(metal, boxColor, o, 1.535 + 0.651 * j, 0.485, 0.436, 0.631, 0.014);
            }
        }

        box(lamp, light(0xff_e3_99, 0.851), 0, 3.878, 0.463, 0.546, 0.034, 0.341);
    });

    for (const innerZ of [8.014, 8.758, 9.594]) {
        box(metal, steel, 11.169, 1.598, innerZ, 0.046, 1.081, 0.047);
    }

    for (const v of [1.476, 1.816, 2.153]) {
        builder.line(
            metal,
            0xb6_b8_b2,
            [
                [11.169, v, 7.978],
                [11.169, v, 9.688],
                [9.297, v, 9.688],
            ],
            0.042,
            0.042,
            6,
        );
    }

    box(metal, green, 11.435, 2.621, 5.067, 0.063, 1.017, 0.811);

    pose(11.48, 0, 5.066, -PI * 0.5, () =>
        builder.panel(builder.letters('В'), chalk, 0, 2.612, 0.035, 0.555, 0.724),
    );

    const glass = ellipse(6.854, 5.321, 4.437, 4.486, PI * 0.5, 0, 17);

    buildGlassRibbon(builder, glass, 4.015, 8.216, {
        n: 9,
        rows: 2,
        tint: 0xd9_e4_ca,
        silver: true,
        split: false,
    });

    buildGlassRoof(builder, glass, 4.047, 0.232, cream, stone);

    for (const h of [3.886, 8.193, 8.719]) {
        const path = glass.map(([u, v]) => [u, h, v]);
        builder.line(metal, green, path, h === 8.193 ? 0.431 : 0.148, 0.218);

        builder.line(
            lamp,
            light(0xe4_fb_d4, 0.855),
            path.map(([u, pointHeight, v]) => [u, pointHeight + 0.084, v + 0.049]),
            0.057,
            0.059,
        );
    }

    const m = builder.graphic(
        'вишнёвый-сад',
        1024,
        328,
        ctx => {
            ctx.fillStyle = '#fffbec';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 11;
            ctx.strokeStyle = '#e3edcc';
            ctx.textAlign = 'center';
            ctx.font = 'italic 900 133px Georgia';

            for (const [text, graphicX, graphicY, w] of [
                ['Вишнёвый', 357, 132, 689],
                ['Сад', 651, 258, 263],
            ]) {
                ctx.strokeText(text, graphicX, graphicY, w);
                ctx.fillStyle = '#4b9b42';
                ctx.fillText(text, graphicX, graphicY, w);
            }

            ctx.beginPath();
            ctx.strokeStyle = '#e6eac0';
            ctx.arc(867, 205, 83, 0, PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#ce3227';
            ctx.fill();
            ctx.fillStyle = '#82bb3c';
            ctx.beginPath();
            ctx.ellipse(911, 72, 93, 39, -0.457, 0, PI * 2);
            ctx.stroke();
            ctx.fill();
        },
        true,
    );

    builder.panel(m, 0xde_ff_c3, -0.683, 6.749, 9.354, 11.679, 3.472);

    buildChannelLetters(
        builder,
        'РЕСТОРАН',
        -3.231,
        9.482,
        9.208,
        7.14,
        0.781,
        chalk,
        iron,
        0.111,
        1.327,
    );

    pose(11.241, 0, -1.837, -PI * 0.5, () => {
        buildElevation(builder, {
            x: 0,
            z: 0.076,
            w: 14.236,
            base: 1.037,
            h: 3.799,
            n: 5,
            rows: 2,
            seed: 0.614,
            color: 0xc4_83_5c,
            tile: wallFinish.clinker,
            kind: wallStyle.flat,
            width: 1.819,
            height: 2.312,
        });

        for (let i = 0; i <= 5; i++) {
            box(metal, chalk, 14.18 * (i / 5 - 0.5), 4.772, 0.144, 0.238, 7.631, 0.256);
        }

        for (let i = 0; i < 5; i++) {
            const u = 14.18 * ((i + 0.5) / 5 - 0.5);
            box(builder.brick, brickTone, u, 1.633, 0.131, 2.691, 1.162, 0.078);
            box(builder.granite, stone, u, 0.463, 0.129, 2.879, 1.118, 0.149);
            box(metal, coal, u, 0.724, 0.208, 0.866, 0.438, 0.087);
            box(metal, edge, u, 2.185, 0.173, 2.78, 0.106, 0.183);
            box(lamp, light(0xff_da_ae, 0.631), u, 3.95, 0.261, 0.195, 0.055, 0.18);
        }

        for (const v of [1.137, 4.257, 8.662]) {
            box(metal, chalk, 0, v, 0.189, 14.409, 0.163, 0.321);
        }
    });

    pose(-11.432, 0, 0, PI * 0.5, () => {
        buildElevation(builder, {
            x: 0,
            z: 0.048,
            w: 17.915,
            base: 0.788,
            h: 4.052,
            n: 6,
            rows: 2,
            seed: 0.824,
            color: 0xbf_7a_54,
            tile: wallFinish.clinker,
            kind: wallStyle.flat,
            width: 1.671,
            height: 2.115,
        });
    });

    level(140);

    for (let i = 0; i < 10; i++) {
        const [u, v] = glass[Math.floor(i * 1.847)];

        builder.orb(
            lamp,
            light(i % 2 ? 0xb5_de_85 : 0xe2_ff_d3),
            u,
            8.143,
            v,
            0.104,
            0.104,
            0.104,
            6,
        );
    }

    level();
};

const silver = 0xae_ae_ad;

export const buildTikhonravova21Offices = builder => {
    const {box, metal, matte, pose} = builder;

    const loop = [
        [-9.71, -7.593],
        [9.65, -7.593],
        [9.682, 5.741],
        [0.769, 5.746],
        [0.769, 7.597],
        [-9.713, 7.592],
    ];

    buildArcadeShell(builder, loop, 7.662, brick, (i, w) => {
        if (i === 3) {
            return;
        }

        buildElevation(builder, {
            x: 0,
            z: 0.03,
            w,
            base: 0.194,
            h: 3.589,
            n: Math.max(1, Math.floor(w / 3)),
            rows: 1,
            width: 1.418,
            height: 1.992,
            color: 0xe5_b9_9d,
            kind: wallStyle.flat,
            tile: wallFinish.clinker,
            seed: 0.183,
        });

        buildCladdingSheets(
            builder,
            0xe5_e5_dd,
            0,
            0.355,
            w + 0.153,
            3.679,
            4.082,
            1.191,
            0.917,
            silver,
        );

        if (w > 6) {
            buildShopBay(builder, i === 5 ? 1.524 : 0, 0.393, w * 0.608, 4.221, 2.386, {
                n: Math.round((w * 0.608) / 1.125),
                id: 5,
                frame: steel,
                sill: 0.115,
            });
        }

        box(metal, iron, 0, 7.779, 0.192, w + 0.174, 0.105, 0.456);
    });

    pose(-9.752, 0, 0, PI * 0.5, () => {
        box(matte, 0xd6_d2_c7, 0, 3.887, 1.043, 15.416, 0.354, 2.482);
        box(matte, stone, 0, 3.52, 1.519, 15.136, 0.273, 1.379);

        buildCladdingSheets(
            builder,
            chalk,
            0,
            2.185,
            15.412,
            3.698,
            4.209,
            1.517,
            0.978,
            0xc0_c1_bf,
        );

        for (const x of [-1.216, 3.223]) {
            buildShopBay(builder, x, 2.241, 3.937, 4.741, 2.341, {
                n: 3,
                id: 5,
                frame: silver,
                sill: 0.302,
            });
        }

        box(metal, iron, 0, 7.879, 1.239, 15.512, 0.119, 2.262);

        for (const u of [-4.064, 4.472, 7.183]) {
            box(builder.brick, brick, u, 1.539, 1.808, 0.349, 3.898, 0.413);
        }

        const y = buildRaisedShopSteps(builder, 1.366, 0, 4.781, 7);
        buildRecessedEntry(builder, 1.324, y, 0.176, 1.41, 2.26, iron);
    });
};

export const buildTikhonravovaCornerStores = builder => {
    const sign = buildStoreStrips(builder, 'пункт-26', [
        'berries',
        ['IQ 007', 'f0a037', '1e355d', 'скорочтение • развитие интеллекта'],
    ]);

    const loop = [
        [-7.707, -6.909],
        [7.648, -6.909],
        [7.687, -1.589],
        [-3.508, 6.912],
        [-6.456, 3.019],
    ];

    buildArcadeShell(
        builder,
        loop,
        10.564,
        tan,
        (i, w) => {
            buildElevation(builder, {
                x: 0,
                z: 0.072,
                w,
                base: 0.468,
                h: 3.359,
                n: Math.max(2, Math.floor(w / 2.814)),
                rows: 3,
                seed: 0.503,
                color: 0xea_c8_8c,
                tile: wallFinish.whitewash,
                kind: wallStyle.flat,
                width: i === 0 ? 0 : 1.061,
                height: 1.574,
            });

            builder.box(builder.metal, iron, 0, 10.622, 0.124, w + 0.115, 0.111, 0.319);

            if (i === 2) {
                sign(1, -2.611, 5.219, 0.289, 5.074, 1.396);
                buildRecessedEntry(builder, 1.38, 0.371, 0.244, 1.329, 2.395, brown);

                for (let j = 0; j < 20; j++) {
                    const x = 4.47 - (j < 10 ? j : 20 - j) * 0.311,
                        y = 0.237 + j * 0.29;

                    builder.box(builder.metal, iron, x, y, 0.86, 0.351, 0.087, 1.284);
                    builder.box(builder.metal, iron, x, y + 0.48, 1.466, 0.039, 0.991, 0.045);
                }

                builder.line(
                    builder.metal,
                    iron,
                    [
                        [4.47, 1.216, 1.463],
                        [1.347, 4.118, 1.463],
                        [4.261, 6.911, 1.463],
                    ],
                    0.057,
                );
            }

            if (i === 3) {
                builder.box(builder.matte, sand, 0, 1.363, 0.464, 2.437, 3.458, 1.193);
                buildRecessedEntry(builder, 0, 0.223, 1.106, 1.53, 2.214, chalk);

                builder.pose(0, 0, 0.827, PI * 0.5, () =>
                    buildGabledRoof(builder, 1.72, 2.884, 2.671, 3.576, brown, iron, false),
                );

                sign(0, 0, 2.793, 1.606, 2.716, 0.586);
            }

            if (i === 1) {
                buildWallMountedAcUnit(builder, -0.937, 6.171, 0.184);
            }
        },
        iron,
    );
};
