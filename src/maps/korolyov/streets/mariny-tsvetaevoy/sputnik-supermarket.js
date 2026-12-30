import {wallFinish, buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {drawPyaterochkaLogo} from '../../../../city/shops/retail-logos.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

const brick = 0xff_df_99;
const base = 0xa6_66_47;
const milk = 0xe6_e1_d2;
const cherry = 0xca_19_14;
const green = 0x21_82_37;
const zinc = 0xbc_b9_ac;
const ink = 0x39_36_2f;

const porch = (builder, logo) => {
    const {box, metal, lamp, light, matte, panel, pose, level} = builder;
    const w = 6.126;
    box(metal, cherry, 0, 3.892, 7.764, w, 1.232, 3.476);
    box(matte, milk, 0, 3.267, 7.771, w - 0.19, 0.049, 3.288);
    box(metal, 0x85_18_17, 0, 3.263, 9.451, w + 0.026, 0.098, 0.189);
    box(metal, base, 0, 4.531, 7.741, w + 0.088, 0.062, 3.587);
    panel(logo, light(0xff_ff_ff, 1.117), 0, 3.901, 9.579, 1.698, 1.606);
    box(metal, green, 0.862, 1.502, 7.836, 3.693, 3.512, 2.911);

    for (const s of [-1, 1]) {
        box(metal, 0x42_53_47, s * 2.875, 1.564, 9.212, 0.106, 3.646, 0.107);
        box(metal, zinc, 0.878 + s * 1.841, 1.595, 9.278, 0.081, 3.332, 0.115);
        box(lamp, light(0xfa_fb_e6), s * 1.923, 3.205, 8.118, 0.985, 0.078, 0.247);
    }

    buildShopBay(builder, -2.015, 6.429, 2.016, 0.088, 3.254, {
        n: 2,
        id: 3,
        frame: green,
        door: 0,
        doorFrame: milk,
        leaves: 2,
        sill: 0.023,
    });

    pose(-0.998, 0, 7.798, Math.PI * 0.5, () => {
        buildShopBay(builder, -0.201, 0.092, 2.238, 0.066, 2.788, {
            n: 2,
            id: 3,
            door: 0,
            doorFrame: milk,
            frame: green,
            leaves: 2,
            sill: 0.04,
        });
    });

    level(109);

    const poster = builder.graphic('sputnik-5-offer', 237, 302, (ctx, canvasWidth, h) => {
        const gradient = ctx.createLinearGradient(0, 0, canvasWidth, h);
        gradient.addColorStop(0, '#1c1120');
        gradient.addColorStop(1, '#993e21');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvasWidth, h);

        for (const [x, y, r, col] of [
            [62, 103, 34, '#de5525'],
            [124, 166, 45, '#adbd31'],
            [86, 196, 29, '#99251d'],
            [181, 116, 32, '#e78818'],
        ]) {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#fffdcf';
        ctx.font = '900 33px Arial';
        ctx.fillText('ВЫГОДНО', 12, 48, 207);
        ctx.font = '900 77px Arial';
        ctx.fillText('−30%', 11, 211, 217);
        ctx.font = 'bold 24px Arial';
        ctx.fillText('ПО КАРТЕ', 23, 277, 187);
    });

    for (let i = 0; i < 5; i++) {
        box(metal, 0x36_7b_35, 0.886, 0.502 + i * 0.592, 9.309, 3.633, 0.019, 0.042);
    }

    for (const x of [-0.149, 1.696]) {
        box(metal, 0x50_89_46, x, 1.611, 9.353, 0.799, 1.061, 0.041);
        panel(poster, milk, x, 1.604, 9.387, 0.735, 0.969);
    }

    box(metal, zinc, 0.773, 1.706, 9.352, 0.166, 0.231, 0.031);
    box(metal, ink, 0.781, 1.711, 9.378, 0.121, 0.076, 0.026);
    builder.panel(builder.letters('8 – 23'), milk, 0.764, 1.936, 9.381, 0.577, 0.194);
    level();
    box(matte, 0x9d_88_7d, -1.876, 0.057, 8.696, 2.422, 0.24, 4.796);
    box(matte, 0x4e_4b_45, -1.876, 0.181, 8.181, 1.682, 0.029, 1.352);

    for (let i = 0; i < 3; i++) {
        box(metal, zinc, -1.929, 0.168 - i * 0.042, 10.512 + i * 0.278, 2.254, 0.088, 0.299);
    }
};

export const buildSputnikSupermarket = builder => {
    const {matte, metal, box, pose, panel, light, level} = builder;

    const w = 28.416,
        z = 6.29;

    buildElevation(builder, {
        w,
        z,
        base: -0.61,
        h: 4.697,
        width: 0,
        color: brick,
        tile: wallFinish.silicate,
    });

    box(matte, base, 0, 0.127, z + 0.048, w + 0.113, 0.463, 0.104);
    box(matte, 0xbc_75_4e, 0, 3.826, 4.918, 26.054, 0.191, 2.962);

    for (let i = -3; i <= 3; i++) {
        const x = i * 3.438;

        if (!i) {
            continue;
        }

        buildShopBay(builder, x, z + 0.019, 2.375, 0, 3.157, {
            n: 1,
            id: i === 1 ? 10 : 3,
            sill: 0.618,
            frame: 0x90_79_59,
            transom: 3.156,
            tint: 0xe9_da_bc,
        });

        box(metal, zinc, x, 0.678, z + 0.163, 2.482, 0.071, 0.189);
    }

    for (const s of [-1, 1]) {
        box(metal, 0x55_40_3a, s * 11.996, 1.562, z + 0.156, 0.112, 3.627, 0.114);
        box(metal, 0x67_47_33, s * 11.996, 3.369, z + 0.168, 0.206, 0.466, 0.213);
        box(metal, cherry, s * 8.46, 3.646, z + 0.105, 11.603, 1.246, 0.557);
        box(metal, 0x8d_1d_1b, s * 8.46, 3.046, z + 0.413, 11.603, 0.078, 0.065);
        box(metal, 0xa0_5d_4d, s * 8.46, 4.291, z + 0.134, 11.663, 0.09, 0.649);
    }

    const logo = builder.graphic(
        'pickup5',
        160,
        150,
        ctx => {
            ctx.translate(-15, 0);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            drawPyaterochkaLogo(ctx);
        },
        true,
    );

    const title = builder.graphic(
        'sputnik-5-name',
        526,
        114,
        ctx => {
            ctx.fillStyle = '#fff4e8';
            ctx.font = 'italic 900 91px Arial';
            ctx.fillText('Пятёрочка', 4, 95, 517);
            ctx.font = '900 21px Arial';
            ctx.fillText('УНИВЕРСАМ', 381, 28, 133);
        },
        true,
    );

    panel(logo, light(0xff_fd_fa, 1.227), -8.887, 3.679, 6.817, 1.691, 1.606);
    panel(title, light(0xff_f8_ea, 1.255), -5.845, 3.663, 6.814, 4.751, 0.963);
    porch(builder, logo);
    level(167);

    for (const [l, r] of [
        [-11.868, -3.104],
        [3.364, 11.842],
    ]) {
        const n = 5;

        for (let i = 0; i <= n; i++) {
            box(metal, zinc, l + ((r - l) * i) / n, 0.396, 7.381, 0.047, 0.963, 0.055);
        }

        for (const y of [0.377, 0.862]) {
            box(metal, zinc, (l + r) * 0.5, y, 7.38, r - l + 0.06, 0.048, 0.057);
        }
    }

    pose(
        -7.23,
        builder.ground(-7.23, 7.827) + 0.044,
        7.827,
        1.293,
        () => buildBicycle(builder, matte, 0x4b_42_43, false, true),
        1,
        0,
        -0.071,
    );

    level();
};
