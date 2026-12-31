import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {buildBrickBase, stairHouseWindows as sash} from '../komitetskaya/brick-stair-house.js';

import {buildCellarWindow} from './stair-fronts.js';

const mustard = 0xd4_bd_88;
const pale = 0xe5_dc_cb;
const rust = 0x6a_3a_2d;
const red = 0x7d_27_22;
const slate = 0x4f_4c_4b;
const white = 0xe5_e5_e2;

const buildDoor = (builder, x, y, color) => {
    const {box, metal} = builder;
    box(builder.matte, 0x52_47_3b, x, y + 1.085, 0.316, 1.583, 2.273, 0.146);
    box(metal, color, x, y + 1.084, 0.411, 1.461, 2.144, 0.063);
    box(metal, 0x38_28_26, x - 0.289, y + 1.095, 0.461, 0.017, 2.143, 0.031);
    box(metal, 0x99_91_82, x - 0.17, y + 1.051, 0.502, 0.041, 0.333, 0.091);

    builder.orb(
        builder.lamp,
        builder.light(0xff_f6_df),
        x + 1.612,
        y + 2.333,
        0.113,
        0.158,
        0.162,
        0.059,
        10,
    );
};

const altai = (builder, x, y) => {
    const {box, metal} = builder;
    const h = y + 0.574;
    buildDoor(builder, x, h, 0x57_31_2a);
    buildStoop(builder, x, 0.143, 2.333, h + 0.027, 4, 0.146, 1.323, true);

    for (const s of [-1, 1]) {
        const u = x + s * 1.416;
        box(builder.plaster, 0x7b_53_54, x + s * 1.202, h - 0.183, 0.806, 0.218, 0.961, 1.552);
        box(metal, rust, u, y + 1.723, 1.943, 0.077, 3.54, 0.071);
        box(metal, rust, u, y + 3.474, 1.062, 0.081, 0.08, 1.963);
    }

    box(metal, 0xa8_9c_94, x, y + 3.489, 1.067, 3.348, 0.09, 2.182);
    box(metal, slate, x, y + 3.782, 2.125, 3.373, 0.644, 0.095);
    box(metal, 0xcb_cb_d0, x, y + 3.788, 2.186, 3.295, 0.594, 0.063);

    for (const s of [-1, 1]) {
        box(metal, 0xc0_c1_c4, x + s * 1.604, y + 3.797, 1.146, 0.089, 0.568, 2.11);
    }

    const plaque = builder.graphic('altai-grabina17', 418, 252, (ctx, w, height) => {
        ctx.fillStyle = '#a03b3b';
        ctx.fillRect(0, 0, w, height);
        ctx.fillStyle = '#f9ede7';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ООО «Алтай»', w * 0.5, 42);
        ctx.fillRect(18, 61, w - 36, 92);
        ctx.fillStyle = '#633331';
        ctx.font = '24px Arial';
        ctx.fillText('М А Г А З И Н', w * 0.5, 94);
        ctx.font = 'bold 52px Arial';
        ctx.fillText('ПРОДУКТЫ', w * 0.5, 141);
        ctx.fillStyle = '#f2e7e1';
        ctx.font = '29px Arial';
        ctx.fillText('ЧАСЫ РАБОТЫ', w * 0.5, 202);
    });

    builder.level(94);
    builder.panel(plaque, 0xff_ff_ff, x + 1.216, h + 1.769, 0.221, 0.523, 0.344);
    builder.level();
};

const household = (builder, x, y) => {
    const {box, metal, rod} = builder;
    buildDoor(builder, x, y + 0.276, 0x59_45_33);
    buildStoop(builder, x, 0.112, 2.447, y + 0.311, 2, 0.146, 1.663, false);
    buildArchedAwning(builder, x, y + 2.718, 2.636, 2.219, 0.394, 0xc0_66_21);

    for (const s of [-1, 1]) {
        const u = x + 1.283 * s;
        box(metal, slate, u, y + 1.29, 2.142, 0.073, 2.934, 0.074);
        rod(metal, slate, [u, y + 2.663, 2.121], [x, y + 2.663, 2.121], 0.071);
    }

    for (let i = 0; i < 8; i++) {
        const u = (i - 4) * 0.311;

        rod(
            metal,
            slate,
            [x + u, y + 2.681 + (i % 2 ? 0.194 : 0), 2.141],
            [x + u + 0.311, y + 2.681 + (i % 2 ? 0 : 0.194), 2.141],
            0.029,
        );
    }

    box(metal, 0xc8_2d_22, x - 0.493, y + 1.475, 0.463, 0.376, 1.681, 0.037);

    const title = builder.graphic('grabina17-hardware', 146, 666, (ctx, w, height) => {
        ctx.fillStyle = '#be2c26';
        ctx.fillRect(0, 0, w, height);
        ctx.fillStyle = '#fceddf';
        ctx.textAlign = 'center';
        ctx.font = 'bold 59px Arial';
        [...'ХОЗТОВАРЫ'].forEach((letter, i) => ctx.fillText(letter, w * 0.5, 62 + 71 * i));
    });

    builder.level(121);
    builder.panel(title, 0xff_ff_ff, x - 0.493, y + 1.475, 0.497, 0.373, 1.664);
    builder.level();
};

const formerSalon = (builder, y) => {
    const {box, plaster, metal} = builder;

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            box(plaster, mustard, s * 1.358, y + 0.338 + i * 0.593, 0.167, 1.114, 0.576, 0.193);
        }
    }

    arch(builder, 0, y + 2.84, 0.236, 0.897, 0.088, {
        rise: 0.801,
        width: 1.074,
        rim: mustard,
        top: 0,
        fill: 0x40_39_31,
    });

    for (let i = 1; i < 13; i++) {
        const a = (i * Math.PI) / 13;

        builder.rod(
            plaster,
            0x90_7d_57,
            [0.946 * Math.cos(a), y + 2.84 + 0.852 * Math.sin(a), 0.253],
            [1.953 * Math.cos(a), y + 2.84 + 1.832 * Math.sin(a), 0.253],
            0.018,
        );
    }

    box(plaster, mustard, 0, y + 4.783, 0.207, 4.252, 0.263, 0.418);
    box(metal, slate, 0, y + 4.949, 0.239, 4.383, 0.074, 0.45);
    buildDoor(builder, 0, y + 0.045, red);
    buildStoop(builder, 0, 0.138, 1.944, y + 0.114, 1, 0.142, 0.725);

    builder.pose(0, 0, 0.094, 0, () =>
        buildArchedAwning(builder, 0, y + 2.36, 2.233, 1.396, 0.179, 0x6b_34_31),
    );
};

export const buildShopCourt = (builder, b) => {
    const {box, metal, plaster} = builder;
    const step = b.w / 15;
    const z = -b.l * 0.5 - 1.752;

    const sign = buildStoreStrips(builder, 'grabina17-salon', [
        ['МАНИКЮР', 'a9513c', 'fff9e6'],
        ['ПЕДИКЮР', 'ad614b', 'fff9e6'],
    ]);

    buildBrickBase(builder, b.w, false, true);

    for (let i = -7; i <= 7; i++) {
        const x = i * step;
        const seed = 1.739 * i + 2.189;
        const glass = i !== 0 && Math.abs(i) < 5;
        const doorway = i % 5 === 0;
        buildElevation(builder, {...sash, x, z: 0.024, w: step, base: base + floor, rows: 3, seed});

        buildElevation(builder, {
            ...sash,
            x,
            z: 0.037,
            rows: 1,
            seed,
            w: step,
            tile: wallFinish.stucco,
            color: mustard,
            width: doorway || glass ? 0 : sash.width,
            height: doorway || glass ? 0 : sash.height,
        });

        if (glass) {
            const stock = i < 0 ? 28 : 16;

            buildShopBay(builder, x, 0.092, 1.832, base, 2.673, {
                n: 1,
                id: i === -1 || i === -2 ? 5 : stock,
                sill: 0.106,
                depth: 1.602,
                frame: 0x50_3b_2a,
                transom: 2.164,
                tint: 0x6a_76_73,
            });

            if (i === -1 || i === -2) {
                sign(-i - 1, x, 2.516, 0.249, 1.655, 0.392);
            }
        }

        if (i < -2 || i === 2 || i === 1) {
            const height = i === -5 ? 0.4 : 0.785 + 0.314 * Math.sin(i * 1.479);

            box(
                plaster,
                pale,
                x,
                base + height * 0.5,
                0.052,
                i === -5 ? 1.544 : step,
                height,
                0.022,
            );
        }
    }

    for (const side of [-1, 1]) {
        const x = (side * b.w) / 3;
        box(plaster, white, x, base + floor * 3 + 0.182, 0.271, 1.868, 0.97, 0.18);

        for (const s of [-1, 1]) {
            box(
                plaster,
                white,
                x + s * 0.862,
                base + floor * 3 + 1.605,
                0.125,
                0.186,
                1.977,
                0.124,
            );
        }
    }

    for (const i of [-6, -7]) {
        buildCellarWindow(builder, i * step, builder.ground(-i * step, z), false);
    }

    for (const i of [-7.39, -2.323, 1.559, 7.329]) {
        buildRainPipe(builder, step * i, b.height, 0.306);
    }

    for (const y of [base + floor * 3 - 0.167, base + floor * 3 + 0.514]) {
        box(builder.brick, 0x9a_6d_52, 0, y, 0.098, b.w + 0.204, 0.122, 0.16);
        box(metal, 0x72_54_42, 0, y + 0.078, 0.161, b.w + 0.224, 0.041, 0.218);
    }

    buildCondenser(builder, step * 2.554, 3.669, 0.241);
    const offset = b.w / 3;
    altai(builder, offset, builder.ground(-offset, z));
    household(builder, -offset, builder.ground(offset, z));
    formerSalon(builder, builder.ground(0, z));
};
