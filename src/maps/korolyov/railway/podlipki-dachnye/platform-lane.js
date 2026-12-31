import {
    buildCladdingSheets,
    buildShopRails,
    buildShopShell,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';

import {marketLobby, platformDoors, platformRamp} from './platform-lane-plan.js';

const ash = 0x86_8c_8d;
const zinc = 0xb9_c0_c1;
const ice = 0xd4_db_db;
const charcoal = 0x37_38_3a;
const pane = 0x29_3e_4d;
const blue = 0x23_57_89;
const clay = 0x66_3b_3d;
const rose = 0xdf_ba_b7;
const brass = 0xe7_cd_92;
const enamel = 0xee_ee_e5;
const slate = 0x5e_67_72;

const floodlight = (builder, x, y, z) => {
    builder.box(builder.metal, charcoal, x, y, z, 0.177, 0.116, 0.129);
    builder.box(builder.matte, builder.light(enamel), x, y, z + 0.068, 0.127, 0.081, 0.021);
};

// the ends of the awning splay out over the two corners of the shuttered row
const skirt = (builder, x, w, top, drop, depth, tint, left = 0, right = 0) => {
    const {box, metal, rod} = builder;

    const point = (t, k, lift = 0) => [
        x - w * 0.5 - left * k + t * (w + k * (left + right)),
        top - drop * k + lift,
        depth * k,
    ];

    const strip = k => [point(0, k), point(1, k)];
    const rows = [strip(1), strip(0)];
    builder.skin(metal, tint, rows);
    builder.skin(metal, tint, rows, true);

    box(
        metal,
        tint,
        x + (right - left) * 0.5,
        top - drop - 0.031,
        depth,
        w + left + right,
        0.074,
        0.046,
    );

    builder.level(157);
    const count = Math.ceil(w / 0.256);

    for (let i = 0; i <= count; i++) {
        const t = i / count;
        rod(metal, tint, point(t, 0, 0.009), point(t, 1, 0.009), 0.048, 0.039);
    }

    for (const k of [0.328, 0.662]) {
        rod(metal, tint, point(0, k, 0.016), point(1, k, 0.016), 0.036, 0.041);
    }

    builder.level();
};

const marketEntry = (builder, y, top) => {
    const {box, metal, glass, rod} = builder;
    const {x, width, depth} = marketLobby;
    const roof = 0x3e_39_38;

    box(metal, zinc, x, y + 1.143, depth * 0.5, width, 2.507, depth);

    for (const s of [-1, 1]) {
        const u = x + s * 0.483;
        const base = y + (s === -1 ? 0.412 : 0.051);

        box(
            glass,
            pane,
            u,
            (base + y + 1.912) * 0.5,
            depth + 0.009,
            0.828,
            y + 1.912 - base,
            0.049,
        );

        box(glass, pane, u, y + 2.128, depth + 0.018, 0.838, 0.245, 0.043);
        box(metal, ice, x + s * 0.988, y + 1.151, depth + 0.024, 0.106, 2.362, 0.077);
    }

    box(metal, ice, x, y + 1.024, depth + 0.039, 0.087, 2.024, 0.092);
    box(builder.concrete, ash, x, y - 0.09, depth * 0.5, width + 0.112, 0.232, depth + 0.188);
    skirt(builder, x, width - 0.381, y + 2.981, 0.663, depth + 0.318, roof, 0.656, 0.656);

    for (const s of [-1, 1]) {
        const hood = [
            [
                [x + s * 0.901, y + 2.981, 0],
                [x + s * 0.901, y + 2.981, 0.019],
            ],
            [
                [x + s * 1.562, y + 2.318, 0],
                [x + s * 1.562, y + 2.318, depth + 0.318],
            ],
        ];

        builder.skin(metal, roof, hood);
        builder.skin(metal, roof, hood, true);
        rod(metal, roof, hood[1][0], hood[1][1], 0.069, 0.048);
    }

    box(metal, 0x67_40_31, 1.11, y + 0.687, 0.061, 0.879, 1.563, 0.088);
    box(metal, 0x51_36_2b, 1.11, y + 0.736, 0.112, 0.708, 1.243, 0.025);
    box(metal, brass, 1.21, y + 2.038, 0.091, 1.394, 0.676, 0.046);
    box(metal, 0x88_32_3c, 1.21, y + 2.038, 0.121, 1.352, 0.647, 0.023);
    builder.panel(builder.letters('ТУАЛЕТ'), brass, 1.209, y + 2.19, 0.141, 1.069, 0.2);
    floodlight(builder, 1.22, y + 2.576, 0.218);
    builder.level(104);
    builder.panel(builder.letters('РЕЖИМ РАБОТЫ'), brass, 1.21, y + 2.001, 0.142, 1.023, 0.085);
    builder.panel(builder.letters('8–20'), charcoal, 1.21, y + 1.846, 0.142, 0.432, 0.122);
    box(metal, slate, 2.335, y + 2.087, 0.116, 0.387, 0.585, 0.163);
    box(metal, ash, 2.353, y + 2.088, 0.199, 0.362, 0.54, 0.049);

    for (const u of [2.229, 2.297, 2.352]) {
        rod(metal, charcoal, [u, top, 0.078], [u + 0.051, y + 2.348, 0.208], 0.032);
    }

    const knob = [x - 0.131, y + 0.98, depth + 0.058];
    const loop = [knob];

    for (let i = 0; i <= 8; i++) {
        const a = (i * Math.PI) / 8;

        loop.push([
            x - 0.131,
            y + 0.842 + 0.137 * Math.cos(a),
            depth + 0.119 + 0.119 * Math.sin(a),
        ]);
    }

    loop.push([x - 0.131, y + 0.705, depth + 0.058]);

    for (let i = 1; i < loop.length; i++) {
        rod(metal, ice, loop[i - 1], loop[i], 0.034);
    }

    builder.level();
};

// the old shutters are still down on the footpath side
const shutterBays = [
    [-7.422, 2.894, zinc, true],
    [-4.446, 2.816, 0xb7_b8_b4, true],
    [-2.526, 0.789, enamel, false],
    [-1.312, 1.414, 0x78_77_70, true],
    [-0.111, 0.779, ash, false],
    [1.874, 1.871, 0x79_78_73, true],
    [3.306, 0.789, charcoal, false],
    [5.046, 2.429, 0x74_74_71, true],
    [7.597, 2.462, 0x81_81_7c, true],
];

const marketWall = (builder, i, w, y, top) => {
    const {box, metal} = builder;
    const fascia = 0x47_38_35;

    if (i === 2) {
        box(metal, blue, 0, y + 1.306, 0.077, w, 2.982, 0.117);

        for (const [x, width, tint, roll] of shutterBays) {
            buildShutter(builder, x, 0.13, width, y + 0.014, 2.404, tint, roll);
        }

        skirt(builder, 0, w, top + 0.042, 0.688, 0.622, fascia, 0.622, 0.622);
        box(metal, charcoal, w * 0.5, 3.481, 0.025, 0.062, 1.229, 0.063);
        builder.rod(metal, charcoal, [w * 0.5, 4.055, 0.019], [w * 0.5, 4.272, 0.485], 0.042);
        floodlight(builder, w * 0.5, 4.279, 0.52);
    } else if (i === 3) {
        box(metal, blue, 0, y + 1.383, 0.072, w, 3.203, 0.131);
        buildShutter(builder, 0, 0.129, w - 0.308, y + 0.586, 1.875, slate, true);

        for (let j = 0; j < 5; j++) {
            box(
                metal,
                [slate, ash, 0x94_75_68, 0x58_79_5f, blue][j],
                (j - 2) * 1.009,
                y + 0.27,
                0.153,
                0.994,
                0.5,
                0.034,
            );
        }

        skirt(builder, 0, w, top + 0.042, 0.688, 0.622, 0x34_65_85, 0.142, 0.622);
    } else if (i === 4) {
        buildCladdingSheets(
            builder,
            blue,
            0,
            0.103,
            w,
            y - 0.291,
            top - y + 0.262,
            0.174,
            4,
            0x22_48_68,
        );

        box(metal, charcoal, 0, top, 0.081, w + 0.138, 0.105, 0.306);
    } else if (i === 5) {
        skirt(builder, 0, w, top + 0.458, 0.644, 0.478, clay, 0.478, 0);
        marketEntry(builder, y, top);
    } else if (i === 1) {
        const end = w * 0.5 - 2.678;

        buildCladdingSheets(
            builder,
            blue,
            -end,
            0.105,
            5.356,
            y - 0.23,
            top - y + 0.202,
            0.186,
            4,
            0x22_48_68,
        );

        box(metal, blue, -end, y + 1.212, 0.139, 2.843, 2.693, 0.08);
        box(metal, charcoal, -end, y + 1.212, 0.181, 0.026, 2.678, 0.043);
        skirt(builder, -end, 5.356, top + 0.042, 0.688, 0.622, fascia, 0.622, 0);
        skirt(builder, 2.678, w - 5.356, top + 0.458, 0.644, 0.478, clay, 0, 0.478);
        box(metal, rose, 1.96, y + 1.048, 0.08, 0.792, 2.256, 0.091);
        box(metal, slate, 2.197, y + 1.052, 0.153, 0.081, 0.179, 0.069);
        box(metal, clay, 1.957, y + 2.173, 0.142, 1.022, 0.068, 0.318);

        for (const x of [0.777, 3.412]) {
            box(metal, ash, x, y + 2.539, 0.051, 0.641, 0.496, 0.073);
            box(builder.glass, pane, x, y + 2.539, 0.097, 0.553, 0.409, 0.031);
        }

        box(metal, 0x20_42_6c, w * 0.5 - 0.857, y + 2.32, 0.082, 0.84, 0.385, 0.046);

        builder.panel(
            builder.letters('ГРАБИНА'),
            enamel,
            w * 0.5 - 0.857,
            y + 2.404,
            0.116,
            0.568,
            0.088,
        );

        builder.panel(
            builder.letters('14 с4'),
            enamel,
            w * 0.5 - 0.857,
            y + 2.239,
            0.116,
            0.414,
            0.12,
        );
    } else {
        skirt(builder, 0, w, top + 0.458, 0.644, 0.478, clay, 0.478, 0.478);

        for (const x of [-3.881, -0.417, 3.657]) {
            box(metal, ash, x, y + 2.554, 0.044, 0.772, 0.448, 0.065);
            box(builder.glass, pane, x, y + 2.554, 0.088, 0.717, 0.384, 0.032);
        }

        box(metal, clay, 0, top + 0.144, -3.361, w + 0.052, 0.616, 6.734);
        box(metal, ash, -1.667, top + 0.736, -3.451, 0.33, 0.706, 0.361);
        box(metal, charcoal, -1.667, top + 1.102, -3.451, 0.465, 0.067, 0.482);
    }
};

const doorPlaque = (builder, accessible) =>
    builder.graphic(
        accessible ? 'podlipki-accessible' : 'podlipki-restroom',
        284,
        138,
        (ctx, w, h) => {
            ctx.fillStyle = '#242634';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#932c2a';
            ctx.fillRect(0, h - 9, w, 9);
            ctx.fillStyle = '#fffdf8';
            ctx.strokeStyle = ctx.fillStyle;

            const head = x => {
                ctx.beginPath();
                ctx.arc(x, 31, 9, 0, 2 * Math.PI);
                ctx.fill();
            };

            if (accessible) {
                head(48);
                ctx.lineWidth = 7;
                ctx.beginPath();
                ctx.arc(49, 80, 23, 0.465, 4.261);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(48, 41);
                ctx.lineTo(53, 73);
                ctx.lineTo(73, 73);
                ctx.lineTo(84, 95);
                ctx.lineTo(95, 92);
                ctx.moveTo(51, 56);
                ctx.lineTo(70, 56);
                ctx.stroke();
            } else {
                for (const x of [32, 74]) {
                    head(x);
                    ctx.fillRect(x - 6, 43, 12, 57);
                    ctx.fillRect(x - 11, 45, 22, 23);
                }

                ctx.beginPath();
                ctx.moveTo(32, 41);
                ctx.lineTo(13, 83);
                ctx.lineTo(51, 83);
                ctx.fill();
            }

            ctx.font = 'bold 43px Arial';
            ctx.fillText('Туалет', 110, 63);
            ctx.font = 'italic 31px Arial';
            ctx.fillText('Toilet', 124, 101);
        },
    );

const accessRamp = (builder, y) => {
    const {box, metal, pose} = builder;
    const {x, width, depth, rise} = platformRamp;
    const deck = 0.719;
    box(metal, ash, x, y + rise - 0.053, deck * 0.5, width, 0.105, deck);

    box(
        metal,
        zinc,
        x,
        y + rise * 0.5 - 0.041,
        (depth + deck) * 0.5,
        width,
        0.082,
        Math.hypot(depth - deck, rise),
        0,
        Math.atan2(rise, depth - deck),
    );

    for (const sign of [-1, 1]) {
        pose(x + sign * (width * 0.5 - 0.041), y, 0, Math.PI / 2, () => {
            for (const dy of [0.4, 0.911]) {
                box(metal, zinc, (deck + 0.124) * 0.5, rise + dy, 0, deck - 0.124, 0.051, 0.05);
            }

            buildShopRails(builder, deck, depth - 0.085, rise, 0.011, 0, zinc, 3);
            const curl = t => [depth - 0.085 + 0.117 * Math.sin(t), 0.805 + 0.117 * Math.cos(t), 0];

            for (let i = 0; i < 9; i++) {
                builder.rod(
                    metal,
                    zinc,
                    curl((i * Math.PI) / 9),
                    curl(((i + 1) * Math.PI) / 9),
                    0.047,
                );
            }
        });
    }
};

const portacabin = (builder, i, w, y, top) => {
    const {box, metal} = builder;
    buildCladdingSheets(builder, ice, 0, 0.055, w, y + 0.81, top - y - 0.821, 0.156, 4, zinc);
    buildCladdingSheets(builder, ash, 0, 0.066, w, y - 0.129, 1.019, 0.156, 4, slate);
    box(metal, 0xbc_24_25, 0, y + 0.898, 0.085, w + 0.093, 0.091, 0.067);
    box(metal, zinc, 0, y + 2.61, 0.079, w, 0.076, 0.053);
    box(metal, ash, 0, top, 0.046, w + 0.276, 0.075, 0.214);

    for (const s of [-1, 1]) {
        box(metal, zinc, s * w * 0.5, (top + y) * 0.5, 0.055, 0.112, top - y + 0.072, 0.11);
    }

    if (i !== 0) {
        return;
    }

    const addPane = (x, v, width, h, z) => {
        box(metal, enamel, x, y + v, z, width, h, 0.06);
        box(builder.glass, pane, x, y + v, z + 0.044, width - 0.079, h - 0.105, 0.04);
    };

    for (const [j, x] of platformDoors.entries()) {
        const accessible = j === 2;
        buildShutter(builder, x, 0.169, accessible ? 1.001 : 0.799, y + 0.22, 2.168, slate);
        box(metal, ash, x, y + 2.403, 0.247, accessible ? 1.178 : 0.967, 0.08, 0.394);
        floodlight(builder, x, y + 2.527, 0.172);

        if (!accessible) {
            box(metal, ash, x, y + 0.121, 0.301, 0.854, 0.096, 0.572);

            for (const side of [-1, 1]) {
                box(metal, slate, x + side * 0.389, y - 0.032, 0.511, 0.061, 0.234, 0.068);
            }
        }

        if (j === 1) {
            box(metal, brass, x, y + 2.824, 0.136, 0.647, 0.265, 0.119);
            builder.panel(builder.letters('ТУАЛЕТ'), charcoal, x, y + 2.824, 0.207, 0.587, 0.13);
            addPane(x, 1.721, 0.467, 0.63, 0.289);
            box(metal, ice, x, y + 1.823, 0.37, 0.441, 0.063, 0.044);
            box(metal, ice, x, y + 1.639, 0.369, 0.042, 0.342, 0.046);
        } else {
            box(metal, charcoal, x, y + 2.912, 0.128, 0.747, 0.352, 0.101);

            builder.panel(
                doorPlaque(builder, accessible),
                enamel,
                x,
                y + 2.912,
                0.19,
                0.744,
                0.354,
            );

            addPane(x + (accessible ? -0.738 : 0.632), 1.982, 0.282, 0.781, 0.152);
        }
    }

    accessRamp(builder, y);
};

export const buildPlatformLane = (builder, building) => {
    const isModule = building.id === 15_175;
    const front = isModule ? portacabin : marketWall;

    buildShopShell(
        builder,
        building,
        (i, w, y) => front(builder, i, w, y, building.height),
        isModule ? ice : rose,
        isModule ? zinc : charcoal,
    );
};
