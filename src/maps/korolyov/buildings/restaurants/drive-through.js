import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const red = 0xb1_18_24;
const black = 0x1b_1e_22;
const white = 0xe6_e1_d9;
const steel = 0x90_91_8b;
const grey = 0x34_3b_41;

export const createDriveThroughSigns = builder => {
    const sign = builder.graphic(
        'Выдача заказов',
        1280,
        448,
        ctx => {
            ctx.fillStyle = '#fffbf6';
            ctx.fillRect(0, 0, 448, 448);
            ctx.fillStyle = '#c11624';

            for (const k of [-1, 1]) {
                ctx.save();
                ctx.translate(224, 211);
                ctx.scale(k, 1);
                ctx.beginPath();

                for (const [x, y] of [
                    [121, -201],
                    [212, -201],
                    [212, 131],
                    [121, 131],
                    [193, -34],
                ]) {
                    ctx.lineTo(x, y);
                }

                ctx.fill();
                ctx.restore();
            }

            ctx.strokeStyle = '#16171b';
            ctx.fillStyle = '#16171b';
            ctx.textAlign = 'center';
            ctx.font = 'italic 900 313px Georgia';
            ctx.lineWidth = 19;
            ctx.strokeText('R', 211, 283, 259);
            ctx.fillStyle = '#fffefb';
            ctx.fillText('R', 211, 283, 259);
            ctx.font = '900 72px Georgia';
            ctx.fillStyle = '#191920';
            ctx.fillText('ROSTIC’S', 224, 420, 395);
            ctx.fillStyle = '#fffefb';
            ctx.font = '900 174px Georgia';
            ctx.fillText('ROSTIC’S', 859, 186, 812);
            ctx.font = '900 172px Arial';
            ctx.fillText('АВТО', 651, 397, 346);
            ctx.font = '700 91px Arial';
            ctx.fillText('ВЫДАЧА', 1056, 391, 392);
        },
        true,
    );

    const decal = (x, y, z, w, h, kind) => {
        const [u, v, width, height] = [
            [0.001, 0.003, 0.347, 0.994],
            [0.354, 0.485, 0.644, 0.511],
            [0.361, 0.042, 0.291, 0.331],
            [0.665, 0.06, 0.33, 0.23],
        ][kind];

        const rows = [0, 1].map(j =>
            [0, 1].map(i => [
                x + (i - 0.5) * w,
                y + (j - 0.5) * h,
                z,
                u + i * width,
                v + j * height,
            ]),
        );

        if (kind) {
            builder.skin(
                sign,
                0x15_14_15,
                rows.map(r =>
                    r.map(([pointX, pointY, pointZ, pointU, pointV]) => [
                        pointX + 0.044,
                        pointY - 0.057,
                        pointZ - 0.034,
                        pointU,
                        pointV,
                    ]),
                ),
            );
        }

        builder.skin(sign, builder.light(0xff_fa_f1, kind ? 1.31 : 0.864), rows);
    };

    return decal;
};

// glass wraps the corner below the red portal and around the end of the takeaway lane
const shopGlass = (builder, x, w, picture, door = false) => {
    const {metal, box, level} = builder;
    const n = Math.max(2, Math.round(w / 1.351));
    buildShopInterior(builder, picture, x, 1.919, 0.065, w, 2.947, 0, 0, 1.67, 0xab_ae_a8);

    for (const height of [0.378, 2.669, 3.349]) {
        box(metal, black, x, height, 0.096, w + 0.109, height === 0.378 ? 0.153 : 0.083, 0.124);
    }

    for (let i = 0; i <= n; i++) {
        box(metal, black, x + (i / n - 0.5) * w, 1.893, 0.107, 0.079, 3.084, 0.111);
    }

    level(133);

    for (let i = 0; i < n; i++) {
        box(metal, 0x54_4e_42, x + ((i + 0.5) / n - 0.5) * w, 2.497, 0.139, 0.287, 0.056, 0.054);
    }

    if (door) {
        for (const k of [-1, 1]) {
            box(metal, white, x + k * 0.723, 1.377, 0.19, 0.077, 2.544, 0.073);
        }

        box(metal, white, x, 2.437, 0.185, 1.481, 0.083, 0.086);
        box(metal, black, x, 1.487, 0.195, 0.057, 2.379, 0.134);

        for (const k of [-1, 1]) {
            box(metal, steel, x + k * 0.114, 1.313, 0.321, 0.043, 0.663, 0.095);
        }
    }

    level();
};

const booth = (builder, logo, x, z, a) => {
    const {box, metal, matte, lamp, light, pose, level} = builder;

    pose(x, 0, z, a, () => {
        box(metal, red, 0, 3.347, 0.154, 4.059, 7.194, 0.596);
        box(matte, black, 0, 1.599, 0.467, 3.116, 3.472, 0.137);
        buildShopInterior(builder, 4, 0, 1.946, 0.534, 2.442, 1.588, 0, 0, 1.21);

        for (const dir of [-1, 1]) {
            box(metal, grey, 1.221 * dir, 1.924, 0.582, 0.089, 1.663, 0.116);
        }

        box(metal, grey, 0, 1.114, 0.74, 2.65, 0.132, 0.608);
        box(metal, black, 0, 3.297, 0.984, 4.489, 0.206, 1.173);
        box(lamp, light(0xff_cf_96), 0, 3.174, 1.218, 2.621, 0.063, 0.17);
        box(metal, black, 0, 5.291, 0.503, 2.289, 2.287, 0.138);
        logo(0, 5.288, 0.58, 2.173, 2.133, 0);
        level(137);
        logo(0, 2.971, 0.604, 1.594, 0.279, 3);
        level();
    });
};

const takeaway = builder => {
    const {box, metal, matte, lamp, light, level, pose} = builder;
    const mark = createDriveThroughSigns(builder);

    const points = [
        [-10.75, 12.6],
        [-10.75, -4.88],
        [-4.25, -12.59],
        [10.75, -12.59],
        [10.75, 12.6],
    ];

    const h = 6.396;
    const forecourt = 0x9b_97_92;

    // pedestrian strip wrapped around the facade with curved ends facing the drive
    const apron = [
        [-11.873, 11.31],
        [11.855, 11.31],
        [11.855, 13.617],
        [11.63, 14.189],
        [11.211, 14.546],
        [10.647, 14.672],
        [-10.615, 14.672],
        [-11.24, 14.52],
        [-11.694, 14.121],
        [-11.873, 13.541],
    ];

    buildGlassRoof(builder, apron, 0.138, 0.297, forecourt, 0x8e_8b_81);
    level(155);

    for (let i = 0; i < 22; i++) {
        box(matte, 0xb7_b2_ac, i - 0.5 * 21, 0.142, 14.625, 0.979, 0.031, 0.138);
    }

    level();
    buildGlassRoof(builder, points, h, 0.248, steel, 0x67_68_63);

    for (let i = 0; i < points.length; i++) {
        const [x, z] = points[i],
            [u, v] = points[(i + 1) % points.length];

        const width = Math.hypot(u - x, v - z);

        const front = i === 4,
            side = i === 0;

        pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            box(
                matte,
                i === 2 ? 0xa9_a3_97 : 0x9c_8b_72,
                0,
                3.012,
                -0.072,
                width + 0.063,
                6.665,
                0.174,
            );

            box(matte, black, 0, 0.108, 0.068, width + 0.138, 0.468, 0.133);
            box(metal, i === 2 ? grey : 0x40_43_4a, 0, 4.88, 0.085, width + 0.118, 2.708, 0.211);
            box(metal, black, 0, 3.452, 0.193, width + 0.132, 0.157, 0.286);
            box(metal, 0xb0_a0_86, 0, 6.103, 0.019, width + 0.113, 0.431, 0.353);
            level(181);
            const n = Math.max(2, Math.round(width / 1.959));

            for (let j = 1; j < n; j++) {
                const d = (j / n - 0.5) * width;
                box(matte, 0x26_26_2c, d, 4.721, 0.201, 0.019, 2.409, 0.037);
                box(matte, 0x73_63_4f, d, 6.075, 0.209, 0.017, 0.387, 0.036);
            }

            for (let j = 1; j <= 2; j++) {
                box(matte, black, 0, 3.521 + 0.812 * j, 0.197, width, 0.022, 0.031);
            }

            level();

            if (front) {
                shopGlass(builder, -7.849, 5.647, 0);
                shopGlass(builder, -2.16, 4.719, 17, true);
                shopGlass(builder, 3.233, 6.121, 21);
                mark(3.094, 4.821, 0.296, 7.153, 1.714, 1);
                mark(8.09, 4.698, 0.294, 2.386, 0.829, 2);
                box(metal, red, -4.019, 5.123, 0.337, 4.472, 4.067, 0.702);
                box(metal, red, -5.592, 3.472, 0.542, 1.127, 7.291, 1.184);
                box(matte, black, -3.882, 5.18, 0.748, 2.73, 2.788, 0.224);
                mark(-3.882, 5.19, 0.865, 2.673, 2.714, 0);
                box(metal, steel, 2.048, 3.106, 0.772, 14.01, 0.209, 1.742);
                box(metal, 0xe6_e1_d8, 2.044, 3.121, 1.669, 14.066, 0.21, 0.048);
                box(metal, white, 0, 3.424, 0.355, width + 0.199, 0.236, 0.153);
                box(metal, 0x31_34_3b, 0, 3.27, 0.364, width + 0.161, 0.079, 0.125);
                level(171);

                // diagonal joint pattern in the pale entrance panels
                for (let j = 0; j < 20; j++) {
                    const innerX = 6.24 + (j % 5) * 0.803,
                        y = 0.171 + Math.floor(j / 5) * 0.744;

                    for (const k of [-1, 1]) {
                        builder.rod(
                            metal,
                            0x80_70_57,
                            [innerX, y + (k < 0 ? 0.742 : 0), 0.044],
                            [innerX + 0.804, y + (k > 0 ? 0.742 : 0), 0.044],
                            0.022,
                            0.013,
                        );
                    }
                }

                for (const innerX of [-3, 0.6, 3.9, 7.231]) {
                    box(lamp, light(0xff_e6_bc, 0.92), innerX, 2.973, 1.243, 0.211, 0.074, 0.179);
                }

                level();

                for (const innerX of [-3.948, 1.333, 6.538, 9.731]) {
                    box(metal, red, innerX, 1.52, 1.556, 0.138, 3.173, 0.145);
                }

                level(132);

                for (let loopIndex = 0; loopIndex < 6; loopIndex++) {
                    builder.line(
                        metal,
                        red,
                        [
                            [-9.257 + 0.426 * loopIndex, 0.018, 0.249],
                            [-9.257 + 0.426 * loopIndex, 0.569, 0.567],
                            [-9.257 + 0.426 * loopIndex, 0.581, 0.846],
                            [-9.257 + 0.426 * loopIndex, 0.413, 1.017],
                            [-9.257 + 0.426 * loopIndex, 0.02, 1.035],
                        ],
                        0.043,
                        0.043,
                        6,
                    );
                }

                level();
            } else if (side) {
                shopGlass(builder, 4.151, 8.981, 21);
                shopGlass(builder, -3.647, 6.486, 0);
                mark(0.22, 4.783, 0.348, 7.942, 1.817, 1);
                mark(5.967, 4.762, 0.338, 2.323, 0.83, 2);
            } else {
                box(metal, steel, 0, 1.581, 0.015, width - 0.131, 3.301, 0.071);
                level(157);

                for (let j = 1; j < width / 1.51; j++) {
                    box(
                        metal,
                        0x78_73_6a,
                        j * 1.51 - width * 0.5,
                        1.586,
                        0.053,
                        0.021,
                        3.146,
                        0.035,
                    );
                }

                level();

                if (i === 2) {
                    box(matte, grey, -4.61, 1.184, 0.192, 1.262, 2.661, 0.176);

                    for (const innerX of [-1.4, 1.8, 4.73]) {
                        box(matte, white, innerX, 2.253, 0.334, 1.373, 0.814, 0.599);
                        box(metal, grey, innerX, 2.286, 0.63, 0.899, 0.593, 0.058);
                    }
                }
            }
        });
    }

    booth(builder, mark, -8.029, -8.097, 2.271);

    for (let i = 0; i < 3; i++) {
        box(matte, 0x77_78_78, 1.781 + i * 0.223, 6.814, -3.912 + i * 4.183, 4.72, 0.863, 2.43);
        box(metal, steel, 1.781 + i * 0.223, 7.168, -3.912 + i * 4.183, 4.82, 0.198, 2.595);
    }
};

export const registerDriveThroughRestaurant = (site, data) => {
    site(data.diner, takeaway, 539, 17);
};
