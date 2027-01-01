import {buildElevation, wallFinish, wallStyle} from './walls.js';

const {PI} = Math;
const zinc = 0x9a_98_93;
const warm = 0xdd_d5_c6;
const dark = 0x37_3a_38;
const stone = 0xb3_ad_a0;
const close = 185;

// each stack has a real soffit, projecting side lights and a top slab
export const buildBalconies = (
    builder,
    {
        x,
        z = 0,
        w,
        n = 2,
        base,
        h = 2.812,
        rows,
        depth = 1.018,
        seed,
        color = 0xe6_e1_d7,
        kind = wallStyle.balcony,
        tile = wallFinish.rib,
        sides = true,
        band = false,
    },
) => {
    const {box, metal, matte, level} = builder;
    const top = base + rows * h;
    const shared = {base, h, rows, seed, kind, height: h - 1.09, tile, color};
    buildElevation(builder, {...shared, x, z: z + depth, w, n, width: w / n - 0.085});

    for (const s of [-1, 1]) {
        const u = x + w * 0.5 * s;

        builder.pose(u, 0, z + depth * 0.5, -s * PI * 0.5, () => {
            buildElevation(builder, {
                ...shared,
                kind: wallStyle.return,
                w: depth,
                seed: s < 0 ? seed : seed + (n - 1) * 0.142,
                width: sides ? depth - 0.112 : 0,
            });
        });

        box(matte, 0xaa_a7_9c, u, (base + top) * 0.5, z + depth, 0.052, rows * h, 0.059);
    }

    for (const y of [base, top]) {
        box(matte, stone, x, y, z + depth * 0.477, w + 0.167, 0.183, depth * 1.168);
    }

    for (let i = 1; i < n; i++) {
        box(
            metal,
            zinc,
            x + w * (i / n - 0.5),
            (base + top) * 0.5,
            z + depth,
            0.075,
            rows * h,
            0.06,
        );
    }

    level(close);

    for (let q = 1; q < rows; q++) {
        const y = base + h * q;
        box(matte, band || 0xa4_a0_9a, x, y, z + depth * 0.46, w + 0.129, 0.107, depth * 1.16);

        if (q % 3 === 0) {
            box(
                metal,
                zinc,
                x + Math.cos(q * 2.39) * w * 0.193,
                y + 0.026,
                z + depth + 0.105,
                w * 0.57,
                0.087,
                0.254,
                0,
                0.063,
            );
        }
    }

    level();
};

// wall condensers with a slotted cover, two brackets, a rain shield and a line set
export const buildCondenser = (builder, x, y, z = 0, flip = 1, width = 0.863) => {
    const {box, matte, metal, level, line} = builder;

    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            box(matte, warm, 0, 0, 0.264, 0.866, 0.592, 0.394);
            box(metal, dark, -flip * 0.097, 0, 0.465, 0.514, 0.524, 0.028);
            level(close);
            box(matte, 0x9e_44_39, flip * 0.291, 0.13, 0.472, 0.139, 0.044, 0.024);

            for (let i = -5; i <= 5; i++) {
                box(metal, 0xb6_b8_b9, -flip * 0.097, i * 0.047, 0.493, 0.528, 0.018, 0.036);
            }

            for (const s of [-1, 1]) {
                box(metal, 0x76_77_78, s * 0.301, -0.333, 0.245, 0.052, 0.054, 0.559);
                box(metal, 0x76_77_78, s * 0.301, -0.162, 0.046, 0.054, 0.52, 0.057);
            }

            line(
                matte,
                0x99_97_8c,
                [
                    [flip * 0.372, 0.012, 0.136],
                    [flip * 0.554, 0.047, 0.155],
                    [flip * 0.65, 0.179, 0.069],
                    [flip * 0.649, 0.316, 0.044],
                    [flip * 0.639, 0.426, -0.037],
                ],
                0.037,
            );

            if (flip < 0) {
                box(metal, zinc, 0, 0.427, 0.246, 1.008, 0.043, 0.594, 0, 0.174);
            }

            level();
        },
        width / 0.866,
    );
};

// low painted slats and a small tip-out bin on the courtyard side
export const buildYardSeat = (builder, x, z, a, bin = 1, paint = 0x21_5d_af) => {
    const {pose, ground, level, box, metal, matte} = builder;
    const frame = 0x51_53_54;
    level(167);

    pose(x, ground(x, z), z, a, () => {
        for (const s of [-1, 1]) {
            const u = s * 0.873;
            box(metal, frame, u, 0.382, -0.223, 0.049, 0.906, 0.049, 0, 0.065);
            box(metal, frame, u, 0.159, 0.178, 0.047, 0.523, 0.047);
            box(metal, frame, u, 0.417, 0, 0.067, 0.053, 0.513);
        }

        for (let i = 0; i < 4; i++) {
            box(matte, paint, 0, 0.451, 0.122 * i - 0.169, 2.184, 0.054, 0.107);
        }

        for (let i = 0; i < 2; i++) {
            box(matte, paint, 0, 0.653 + 0.144 * i, -0.192, 2.187, 0.127, 0.048, 0, 0.071);
        }

        if (!bin) {
            return;
        }

        const u = 1.521 * bin;

        for (const s of [-1, 1]) {
            box(metal, frame, u + s * 0.207, 0.237, 0.04, 0.034, 0.674, 0.036);
        }

        box(metal, 0x24_75_57, u, 0.413, 0.041, 0.356, 0.446, 0.317, 0, 0.116);
        box(metal, 0x15_5c_42, u, 0.637, 0.067, 0.377, 0.029, 0.357, 0, 0.116);
        box(matte, 0x24_2c_2c, u, 0.653, 0.071, 0.326, 0.018, 0.304, 0, 0.116);
    });

    level();
};

export const buildPlinth = (builder, w, z, h, bottom = -0.859, color = 0x99_90_7e) => {
    const {box, matte, concrete, metal, level} = builder;
    box(concrete, color, 0, (bottom + h) * 0.5, z - 0.065, w, h - bottom, 0.154);
    box(matte, stone, 0, h - 0.049, z + 0.024, w + 0.046, 0.113, 0.139);
    const n = Math.floor(w / 4.197);

    if (h < 0.318 || !n) {
        return;
    }

    level(close);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);
        box(matte, dark, x, h - 0.312, z + 0.03, 0.559, 0.259, 0.051);

        for (let j = 0; j < 4; j++) {
            box(metal, zinc, x, h - 0.22 - j * 0.056, z + 0.061, 0.536, 0.024, 0.016);
        }
    }

    level();
};

export const buildTowerRoof = (builder, w, d, top, seed = 0, lift = true) => {
    const {box, matte, metal, level, drum, line} = builder;
    box(matte, 0x5c_5b_59, 0, top - 0.176, 0, w, 0.291, d);
    const deck = 0xbc_be_bc;

    for (const s of [-1, 1]) {
        box(matte, deck, 0, top - 0.011, s * (d * 0.5 - 0.035), w + 0.203, 0.131, 0.239);
        box(matte, deck, s * (w * 0.5 - 0.047), top - 0.016, 0, 0.243, 0.133, d + 0.157);
    }

    if (lift) {
        box(matte, 0x83_7d_6f, 1.65, top + 1.052, -d * 0.144, 4.729, 2.214, 4.765);
        box(matte, 0x68_69_67, 1.65, top + 2.151, -d * 0.144, 4.91, 0.198, 4.961);
        box(metal, 0x3f_45_44, 1.621, top + 0.779, -d * 0.144 + 2.41, 1.312, 1.53, 0.088);
    }

    const count = Math.floor(w / 6.317);

    for (let i = 0; i < count; i++) {
        const x = w * ((i + 0.5) / count - 0.5);

        for (const s of [-1, 1]) {
            const z = s * d * 0.354;
            const h = 0.517 + Math.cos(i + 0.3 * s) * 0.351;
            box(matte, 0x7d_7e_74, x, top + 0.245, z, 1.407, 0.647, 1.062);
            box(matte, 0x34_3b_3c, x, top + 0.479, z, 0.944, 0.379, 1.023);
            box(metal, 0x73_77_78, x, top + 0.731, z, 1.821, 0.114, 1.219, 0, 0.208);

            if ((i + s) % 3 === 0) {
                drum(metal, zinc, x + 0.986, top + h * 0.48, z + 0.663, 0.183, h + 0.062, 0.171, 7);
            }
        }
    }

    const x = w * (seed - 0.5) * 0.695;
    box(metal, dark, x, top + 1.459, 1.528, 0.063, 3.015, 0.063);

    for (const a of [-1, 1]) {
        line(
            metal,
            0x42_47_46,
            [
                [x + a * 1.883, top - 0.047, 2.91],
                [x, top + 1.923, 1.528],
                [x + a * 2.718, top - 0.05, 0.081],
            ],
            0.024,
        );
    }

    level(359);

    for (let j = 0; j < 3; j++) {
        box(metal, zinc, x, top + 2.881 - j * 0.243, 1.528, 0.633, 0.041, 0.045, 0.434);
    }

    for (const side of [-1, 1]) {
        for (let i = 0; i < Math.floor(w / 1.76); i++) {
            const along = w * (i / Math.floor(w / 1.76) - 0.5);
            box(metal, dark, along, top + 0.223, side * (d * 0.5 - 0.21), 0.029, 0.56, 0.032);
        }
    }

    for (const sign of [-1, 1]) {
        box(metal, dark, 0, top + 0.49, sign * (d * 0.5 - 0.21), w, 0.031, 0.034);
    }

    level();
};

export const buildRainPipe = (builder, x, h, z = 0.118, base = 0.284) => {
    const {line, level, box, metal} = builder;

    line(
        metal,
        0x86_87_87,
        [
            [x, base, z + 0.231],
            [x, base + 0.24, z],
            [x, h - 0.448, z],
            [x, h - 0.041, z + 0.101],
        ],
        0.173,
        0.175,
        7,
    );

    level(close);

    for (let y = 1.752; y < h - 0.526; y += 2.872) {
        box(metal, 0x6a_6c_68, x, y, z, 0.192, 0.067, 0.219);
    }

    level();
};

// the panes, doors and number plaques read from both the driver's seat and the sidewalk
// local announcements and handbills under the glass in the entrance porch
export const addNotices = (builder, edition) => {
    const k = Math.abs(Math.floor(edition)) % 4;

    return builder.graphic(`lobby/${k}`, 464, 411, (ctx, w, h) => {
        ctx.fillStyle = ['#20374e', '#214e51', '#474541', '#763d31'][k];
        ctx.fillRect(0, 0, w, h);
        ctx.font = '700 36px Arial';
        ctx.fillStyle = '#fffbf2';
        ctx.fillText(k % 2 ? 'ИНФОРМАЦИЯ' : 'ОБЪЯВЛЕНИЯ', 16, 41);

        const titles = [
            'ДОМОВОЙ ЧАТ',
            'СУББОТНИК',
            'ИЩЕМ КОТА',
            'ДОМОФОН',
            'ВАЖНО',
            'ЙОГА',
            'ТУРНИР',
            'ФЕСТИВАЛЬ',
            'ЦВЕТОВОДАМ',
            'НАШ ДОМ',
            'РЕМОНТ',
            'ВЕЛОПРОБЕГ',
        ];

        for (let i = 0; i < 7; i++) {
            const n = (k * 7 + i * 5) % titles.length;
            ctx.save();
            ctx.translate(i < 4 ? i * 112 + 12 : (i - 4) * 132 + 33, i < 4 ? 59 : 216);
            ctx.rotate(Math.sin(i * 12.184 + k) * 0.097);
            const pages = ['#ffe9b1', '#fffdf2', '#f8f6e1', '#d5ecf7', '#ededed'];
            ctx.fillStyle = 'rgba(12,9,2,.61)';
            ctx.fillRect(3, 5, 111, 161);
            ctx.fillStyle = pages[n % 5];
            ctx.fillRect(0, 0, 110, 162);
            ctx.fillStyle = i % 2 ? '#296772' : '#7e302c';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(titles[n], 55, 24, 96);
            ctx.fillStyle = '#444748';
            const poster = n % 3 === 2;

            if (poster) {
                ctx.fillStyle = n % 2 ? '#37618a' : '#e49c41';
                ctx.fillRect(11, 31, 86, 52);
                ctx.fillStyle = '#fff9ed';
                ctx.beginPath();
                ctx.arc(55, 56, 17, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#563b37';
                ctx.font = 'bold 26px Arial';
                let text;

                if (n === 2) {
                    text = '?';
                } else if (n === 5) {
                    text = 'Я';
                } else {
                    text = n === 8 ? '✿' : 'В';
                }

                ctx.fillText(text, 55, 65);
            }

            for (let j = poster ? 6 : 1; j < 12; j++) {
                ctx.fillRect(9, 24 + j * 10, 74 + 16 * Math.sin(n + j), 3.1);

                if (j === 4) {
                    ctx.fillRect(9, 30 + j * 10, 53, 1.9);
                }
            }

            ctx.fillStyle = '#918573';
            ctx.fillRect(48, 4, 14, 4);
            ctx.fillStyle = '#395454';

            if (n % 2) {
                for (let j = 0; j < 8; j++) {
                    ctx.fillRect(10 + j * 13, 145, 3, 14);
                }
            }

            ctx.restore();
        }
    });
};

export const buildEntrance = (
    builder,
    x,
    z,
    y,
    {color = 0xba_84_5c, door = 0x61_3a_2c, index = 1, posts = true} = {},
) => {
    const {box, metal, matte, level, line, lamp, light} = builder;

    builder.pose(x, y, z, 0, () => {
        box(matte, color, 0, 1.467, 0.079, 4.658, 2.964, 0.208);
        box(matte, 0x44_39_38, 0, 1.291, 0.215, 1.372, 2.336, 0.08);
        box(metal, door, 0, 1.262, 0.273, 1.216, 2.203, 0.053);
        box(matte, stone, 0, 0.112, 0.929, 4.32, 0.594, 1.879);
        box(matte, stone, 0, 0.081, 2.041, 2.975, 0.411, 0.557);
        box(matte, stone, 0, 0.044, 2.47, 2.975, 0.231, 0.441);
        box(matte, stone, 0, 2.941, 0.994, 4.826, 0.227, 2.164);
        box(metal, 0x49_46_47, 0, 3.051, 0.994, 4.932, 0.047, 2.246);
        box(lamp, light(0xff_df_b8), 0, 2.801, 0.61, 0.654, 0.078, 0.219);
        box(metal, 0x3c_51_71, -1.446, 1.822, 0.236, 0.918, 0.759, 0.104);

        for (const s of [-1, 1]) {
            if (posts) {
                box(metal, color, s * 1.999, 1.568, 1.747, 0.117, 2.514, 0.129);
            }

            const u = s * 1.422;

            line(
                metal,
                zinc,
                [
                    [u, 0.151, 2.555],
                    [u, 1.013, 2.555],
                    [u, 1.389, 1.72],
                    [u, 1.389, 0.422],
                    [u, 0.358, 0.422],
                ],
                0.055,
                0.052,
                6,
            );
        }

        level(close);
        box(metal, dark, 0.536, 1.317, 0.341, 0.131, 0.218, 0.088);

        for (const d of [1.32, 1.62]) {
            box(metal, zinc, 0.394, d, 0.366, 0.041, 0.046, 0.179);
        }

        box(metal, zinc, 0.394, 1.468, 0.431, 0.046, 0.337, 0.044);
        box(metal, 0xe3_e1_cf, 0.124, 1.978, 0.309, 0.349, 0.22, 0.022);
        box(metal, 0x62_49_39, 0.117, 1.983, 0.327, 0.258, 0.139, 0.012);

        builder.panel(
            addNotices(builder, index + x),
            0xff_ff_ff,
            -1.446,
            1.822,
            0.295,
            0.888,
            0.742,
        );

        const k = 0xef_a9_2d;
        box(metal, k, 1.89, 1.614, 0.276, 0.063, 3.179, 0.093);
        box(metal, k, 2.041, 2.164, 0.286, 0.337, 0.051, 0.056);

        const addresses = builder.graphic('entries', 384, 384, (ctx, w, h) => {
            ctx.fillStyle = '#223d57';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.font = '700 34px Arial';

            for (let i = 0; i < 16; i++) {
                const graphicX = (i % 4) * 96,
                    graphicY = Math.floor(i / 4) * 96;

                ctx.strokeStyle = '#e7e6d3';
                ctx.lineWidth = 2;
                ctx.strokeRect(graphicX + 4, graphicY + 4, 88, 88);
                ctx.fillText(String(i + 1), graphicX + 48, graphicY + 61);
            }
        });

        const i = (index - 1) % 16,
            l = (i % 4) * 0.25,
            t = 1 - Math.floor(i / 4) * 0.25;

        builder.skin(addresses, 0xff_ff_ff, [
            [
                [-0.084, 2.487, 0.298, l, t - 0.25],
                [0.098, 2.487, 0.298, l + 0.25, t - 0.25],
            ],
            [
                [-0.084, 2.67, 0.298, l, t],
                [0.098, 2.67, 0.298, l + 0.25, t],
            ],
        ]);

        level();
    });
};

export const buildEntrancePlate = (builder, i, x, y, inverted) => {
    const ivory = 0xe7_e5_d6;
    const ink = 0x25_3e_61;
    const {box, metal, panel, letters} = builder;
    const text = inverted ? ink : ivory;
    box(metal, text, x, y, 0.169, 0.48, 0.231, 0.036);
    box(metal, inverted ? ivory : ink, x, y, 0.187, 0.458, 0.212, 0.018);
    panel(letters(`Подъезд ${i + 1}`), text, x, y + 0.047, 0.204, 0.381, 0.078);
    panel(letters(`кв. ${20 * i + 1}-${20 * (i + 1)}`), text, x, y - 0.048, 0.204, 0.361, 0.071);
};

export const buildLandingWindow = (builder, x, y, paint) => {
    const {box, metal, glass} = builder;
    box(metal, paint, x, y, 0.068, 1.337, 2.205, 0.08);
    box(glass, 0x49_55_5d, x, y, 0.115, 1.232, 2.084, 0.033);

    for (let k = -1; k <= 1; k++) {
        box(metal, paint, x, y + k * 0.521, 0.144, 1.268, 0.065, 0.035);
    }

    box(builder.concrete, 0x9e_95_89, x, y + 1.19, 0.084, 1.792, 0.175, 0.146);
};

export const addAddressPlate = (builder, title, number, x, y, z = 0.093) => {
    const name = builder.graphic(`plate ${title}${number}`, 640, 123, (ctx, w, h) => {
        ctx.fillStyle = '#153153';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#f0f3f5';
        ctx.fillStyle = '#f0f3f5';
        ctx.lineWidth = 3;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillRect(w - 142, 6, 3, h - 12);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 48px Arial';
        ctx.fillText(title.toUpperCase(), 249, 65, 461);
        ctx.font = 'bold 71px Arial';
        ctx.fillText(number, 568, 66, 117);
    });

    builder.level(close);
    builder.box(builder.metal, dark, x, y, z - 0.058, 2.589, 0.539, 0.106);
    builder.panel(name, 0xff_ff_ff, x, y, z, 2.52, 0.484);
    builder.level();
};
