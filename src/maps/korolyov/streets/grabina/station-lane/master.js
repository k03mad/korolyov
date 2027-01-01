import {
    buildRainPipe,
    buildCondenser,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';

import {masterAnnex, masterVestibule} from './master-plan.js';

const blue = 0x13_64_bf;
const navy = 0x0b_48_95;
const slate = 0x43_47_4a;
const white = 0xf5_f1_e9;

const grille = (builder, x, y, z, w, h) => {
    const {box, metal} = builder;
    const n = Math.max(2, Math.round(w / 0.237));
    builder.level(129);

    for (let i = 0; i < n; i++) {
        const u = x + w * (i / n - 0.5);
        box(metal, slate, u, y + h / 2, z, 0.017, h, 0.022);

        for (let j = 0; j < 3; j++) {
            box(
                metal,
                slate,
                u + w / (2 * n),
                y + ((j + 0.286 + 0.39 * (i % 2)) * h) / 3,
                z,
                w / n,
                0.02,
                0.018,
            );
        }
    }

    builder.level();
};

const display = (builder, left, right, y, top, n, room) => {
    const dx = (right - left) / n;
    const h = top - y - 0.358;
    const x = (left + right) * 0.5;
    builder.box(builder.matte, 0xca_aa_7f, x, y + 0.159, 0.117, right - left, 0.423, 0.157);

    buildShopBay(builder, x, 0.096, right - left, y + 0.344, h, {
        n,
        id: room,
        sill: 0.032,
        transom: 1.518,
        tint: 0x97_a2_a9,
        frame: navy,
    });

    builder.box(builder.metal, blue, x, y + 1.864, 0.214, right - left, 0.086, 0.102);

    for (let j = 0; j < n; j++) {
        grille(builder, left + dx * (j + 0.5), y + 0.386, 0.184, dx - 0.038, h - 0.044);
    }
};

const hatch = (builder, x, y, h) => {
    const {box, metal} = builder;
    box(metal, blue, x, y + h * 0.5, 0.151, 1.411, h, 0.249);

    buildShopBay(builder, x, 0.293, 1.168, y + 1.173, 0.721, {
        n: 2,
        id: 7,
        frame: white,
        sill: 0.033,
    });

    buildShopBay(builder, x, 0.277, 1.189, y + 2.318, h - 2.332, {
        n: 1,
        id: 7,
        frame: navy,
        sill: 0.04,
    });

    box(metal, white, x, y + 1.154, 0.381, 1.161, 0.067, 0.312);
    box(metal, navy, x, y + 2.221, 0.699, 1.852, 0.179, 1.384, 0, 0.063);
    box(metal, blue, x, y + 2.183, 1.381, 1.883, 0.254, 0.067);

    for (const s of [-1, 1]) {
        box(metal, blue, x + s * 0.881, y + 2.219, 0.688, 0.073, 0.254, 1.373, 0, 0.063);
    }

    box(metal, white, x - 0.314, y + 0.728, 0.289, 0.416, 0.344, 0.053);
    box(metal, 0xd4_8a_29, x + 0.232, y + 0.667, 0.302, 0.473, 0.353, 0.099);
    box(builder.lamp, builder.light(0xff_eb_cd, 0.78), x, y + 2.097, 0.542, 0.433, 0.061, 0.137);
};

const vestibule = (builder, y, top) => {
    const {x, w, depth} = masterVestibule;
    const {box, metal} = builder;
    box(metal, blue, x, y + 1.072, depth / 2, w, 2.218, depth);

    for (const s of [-1, 1]) {
        builder.pose(x + (s * w) / 2, 0, depth / 2, (-s * Math.PI) / 2, () => {
            buildShutter(builder, 0, 0.049, depth - 0.086, y + 0.029, 2.098, blue);
            box(metal, white, 0, y + 1.39, 0.161, 0.216, 0.346, 0.014);

            buildShopBay(builder, 0, 0.084, depth - 0.086, y + 2.222, top - y - 2.162, {
                n: 1,
                id: 7,
                frame: navy,
                sill: 0.032,
            });
        });
    }

    buildShopBay(builder, x, depth - 0.124, w - 0.089, y + 2.199, top - y - 2.105, {
        n: 2,
        id: 7,
        frame: navy,
        sill: 0.029,
    });

    grille(builder, x, y + 2.217, depth - 0.037, w - 0.136, top - y - 2.191);

    for (let i = 0; i < 8; i++) {
        box(metal, navy, x, y + 0.164 + i * 0.269, depth + 0.011, w, 0.014, 0.017);
    }

    box(metal, blue, x, top + 0.033, depth / 2, w + 0.131, 0.137, depth + 0.082);
};

const streetSigns = (builder, l, h) => {
    const {box, metal, panel, letters} = builder;

    const market = builder.graphic('grabina-market', 721, 191, (ctx, w, height) => {
        ctx.fillStyle = '#e92119';
        ctx.fillRect(0, 0, w, height);
        ctx.fillStyle = '#c21417';
        ctx.beginPath();
        ctx.arc(81, 95, 71, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff9f1';
        ctx.font = 'bold 101px Arial';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        ctx.fillText('Я', 83, 103);
        ctx.fillText('Маркет', 488, 106, 407);
        ctx.strokeStyle = '#ffcb20';
        ctx.lineWidth = 28;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(124, 137);
        ctx.lineTo(199, 55);
        ctx.lineTo(169, 137);
        ctx.lineTo(238, 69);
        ctx.lineTo(214, 127);
        ctx.lineTo(268, 85);
        ctx.stroke();
    });

    box(metal, 0xaa_23_23, l + 1.951, h, 0.679, 4.717, 1.136, 0.123);
    panel(market, 0xff_ff_ff, l + 1.951, h, 0.754, 4.657, 1.126);

    for (const [w, height] of [
        [0.25, 0.78],
        [0.78, 0.25],
    ]) {
        box(metal, white, -9.491, h + 0.067, 0.708, w + 0.066, height + 0.066, 0.071);
        box(metal, 0x33_9b_cd, -9.491, h + 0.067, 0.754, w, height, 0.053);
    }

    buildChannelLetters(builder, 'АПТЕКА', -7.378, h, 0.678, 2.814, 0.397, white, navy, 0.091);
    builder.orb(builder.lamp, 0xb5_1c_58, -5.214, h, 0.706, 0.354, 0.354, 0.042, 18);
    buildChannelLetters(builder, 'А', -5.214, h, 0.758, 0.467, 0.444, white, navy, 0.041);
    buildChannelLetters(builder, 'АПРЕЛЬ', -2.544, h, 0.684, 4.155, 0.592, white, navy, 0.103);

    for (const [j, g] of [...'МАСТЕР'].entries()) {
        buildChannelLetters(
            builder,
            g,
            2.576 + j * 0.983,
            h,
            0.691,
            0.922,
            0.623,
            j === 1 ? white : 0xf1_3d_29,
            slate,
            0.142,
        );
    }

    panel(letters('КНИГИ'), white, 8.778, h + 0.149, 0.753, 1.613, 0.231);
    panel(letters('КАНЦТОВАРЫ'), white, 9.414, h - 0.166, 0.758, 2.913, 0.249);
};

const rearDoor = (builder, w, y, top) => {
    const {box, metal, matte} = builder;
    const {x, w: span, depth, height} = masterAnnex;

    buildElevation(builder, {
        w,
        z: 0.062,
        h: top - y,
        base: y,
        width: 0,
        tile: wallFinish.stack,
        color: 0xdf_d7_c6,
    });

    buildCondenser(builder, -1.709, y + 3.456, 0.121);

    for (const dir of [-1, 1]) {
        box(metal, slate, -1.709 + dir * 0.301, y + 2.873, 0.204, 0.043, 0.589, 0.053);
    }

    box(matte, 0xe3_d7_bd, x, y + height / 2 - 0.157, depth / 2, span, height + 0.312, depth);
    box(metal, slate, x, y + height, depth / 2, span + 0.27, 0.158, depth + 0.343, 0, 0.073);

    builder.pose(x - span / 2, 0, depth / 2, Math.PI * 0.5, () => {
        buildShutter(builder, 0, 0.063, 1.803, y + 0.038, height - 0.244, navy);
        box(metal, slate, 0.315, y + 1.052, 0.174, 0.973, 1.934, 0.095);
        grille(builder, 0.315, y + 0.121, 0.247, 0.889, 1.831);
        box(metal, white, -0.481, y + 1.519, 0.184, 0.284, 0.227, 0.029);
    });
};

const vent = (builder, w, y, top) => {
    buildElevation(builder, {
        w,
        z: 0.07,
        h: top - y,
        base: y,
        width: 0,
        tile: wallFinish.stack,
        color: 0xa1_6f_4c,
    });

    buildElevation(builder, {
        w,
        z: 0.075,
        h: 1.596,
        base: y,
        width: 0,
        tile: wallFinish.stack,
        color: 0xb8_78_2d,
    });

    builder.box(builder.matte, 0xae_73_54, 0.462, y + 1.578, 0.292, 1.56, 3.396, 0.49);
    builder.box(builder.metal, slate, 0.462, y + 3.309, 0.27, 1.812, 0.111, 0.731);
    builder.box(builder.metal, 0x33_2b_26, 0.462, y + 2.63, 0.536, 1.224, 1.04, 0.061);

    for (let i = 0; i < 11; i++) {
        builder.box(
            builder.metal,
            slate,
            0.462,
            y + 2.163 + 0.093 * i,
            0.584,
            1.164,
            0.036,
            0.089,
            0,
            0.286,
        );
    }

    buildRainPipe(builder, -0.695, y + 3.971, 0.217);
};

const westEntrance = (builder, l, r, y, bottom) => {
    display(builder, l + 0.063, r - 2.116, y, bottom, 6, 24);
    const x = r - 1.071;

    buildShopBay(builder, x, 0.113, 2.081, y + 0.039, bottom - y, {
        n: 2,
        id: 24,
        door: 1,
        transom: 2.02,
        frame: white,
        sill: 0.032,
    });

    const hours = builder.graphic('master-opening-hours', 510, 152, (ctx, w, h) => {
        ctx.fillStyle = '#ffefd5';
        ctx.fillRect(0, 0, w, h);
        ctx.font = '900 83px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ae4535';
        ctx.fillText('РАБОТАЕМ', 255, 74, 471);
        ctx.font = 'bold 66px Arial';
        ctx.fillText('с 8.00 до 22.00', 255, 138, 463);
    });

    builder.panel(hours, white, x, bottom - 0.281, 0.28, 2.059, 0.521);
    const h = bottom + 0.602;
    const u = r - 5.22;
    builder.panel(builder.letters('OZON'), white, r - 1.428, h, 0.744, 3.033, 0.741);
    builder.panel(builder.letters('Avito'), white, u, h, 0.733, 1.943, 0.449);

    for (const [dx, dy, size] of [
        [-0.144, -0.098, 0.124],
        [-0.045, 0.134, 0.112],
        [0.098, 0.104, 0.062],
        [0.057, -0.072, 0.081],
    ]) {
        builder.orb(builder.lamp, white, u - 1.206 + dx, h + dy, 0.716, size, size, 0.019, 11);
    }
};

export const buildMasterShop = (builder, i, w, y, top) => {
    const {box, metal} = builder;

    const l = -w * 0.5,
        r = w * 0.5;

    const bottom = top - 1.103;

    if (i === 0) {
        rearDoor(builder, w, y, top);
        return;
    }

    if (i === 4) {
        vent(builder, w, y, top);
        return;
    }

    if (i > 4) {
        return;
    }

    const a = i === 3 ? l : l - 0.676;
    const b = i === 1 ? r : r + 0.678;
    const mid = (a + b) / 2;
    box(metal, blue, mid, top - 0.551, 0.318, b - a, 1.103, 0.719);
    box(metal, 0x36_70_aa, mid, top + 0.036, 0.324, b - a + 0.037, 0.091, 0.783);
    box(metal, 0xa9_ae_b4, mid, bottom - 0.021, 0.315, b - a, 0.046, 0.68);
    builder.level(146);

    for (let u = a + 0.079; u < b; u += 0.193) {
        box(metal, 0x1d_50_83, u, top - 0.551, 0.689, 0.012, 1.103, 0.015);
    }

    builder.level();

    if (i === 1) {
        hatch(builder, l + 0.714, y, bottom - y);
        display(builder, l + 1.454, r - 3.42, y, bottom, 6, 7);
        const door = r - 2.757;

        buildShopBay(builder, door, 0.133, 1.321, y + 0.021, bottom - y, {
            n: 1,
            frame: navy,
            transom: 2.178,
            id: 7,
        });

        buildShutter(builder, door, 0.197, 1.172, y + 0.06, 2.079, 0x27_2d_3a);
        grille(builder, door, y + 2.214, 0.22, 1.24, bottom - y - 2.24);

        for (const [dx, dy] of [
            [-0.321, 1.63],
            [0.064, 1.208],
            [0.385, 1.509],
        ]) {
            box(metal, 0xd1_cd_b7, door + dx, y + dy, 0.312, 0.177, 0.284, 0.016);
        }

        display(builder, r - 2.086, r - 0.051, y, bottom, 2, 7);
        box(metal, blue, r - 1.566, y + 0.981, 0.221, 1.053, 1.788, 0.069);
    } else if (i === 2) {
        buildShopBay(builder, l + 0.639, 0.114, 1.194, y + 0.035, bottom - y - 0.023, {
            id: 24,
            n: 1,
            sill: 0.062,
            transom: 2.036,
            frame: white,
        });

        const {x, w: span} = masterVestibule;
        display(builder, l + 1.324, x - span / 2, y, bottom, 6, 2);
        display(builder, x + span / 2, r - 0.021, y, bottom, 6, 7);
        vestibule(builder, y, bottom);
        streetSigns(builder, l, top - 0.56);
    } else {
        westEntrance(builder, l, r, y, bottom);
    }
};
