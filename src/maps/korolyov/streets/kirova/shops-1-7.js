import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildPharmacySign,
    buildStoop,
    buildEntryLights,
    buildCargoDoor,
    buildCladding,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {drawPath} from '../../../../engine/canvas.js';

import {buildKirovaGrainMosaic, buildKirovaSalonMosaic} from './smalt-mosaics.js';

const red = 0xd5_24_2a;
const white = 0xe6_e5_de;
const steel = 0x9b_9f_9e;
const limestone = 0xce_c7_b7;
const navy = 0x28_2e_36;
const black = 0x2d_29_27;
const gray = 0x76_75_79;
const {PI} = Math;
const green = 0x18_81_3b;

const dialogue = builder => {
    const c = builder.graphic(
        'dialogue-kirova',
        896,
        122,
        ctx => {
            ctx.font = '900 72px Arial';
            ctx.fillStyle = 'white';
            ctx.fillText('АПТЕКА', 5, 89, 365);
            ctx.fillText('ДИАЛОГ', 504, 89, 390);
            drawPath(ctx, 'M434 120C322 78 376 -16 436 18C498 -23 556 62 434 120', 'white');
            drawPath(ctx, 'M430 100C349 59 394 6 433 31C478 3 455 75 430 100', '#14773d');
            drawPath(ctx, 'M441 106Q503 8 455 26C491 4 526 57 441 106', '#c92227');
        },
        true,
    );

    builder.panel(c, 0x57_2d_2c, 5.51, 4.553, 0.572, 6.476, 0.823);
    builder.panel(c, builder.light(0xff_ff_ff), 5.487, 4.604, 0.689, 6.476, 0.823);
};

const offer = (builder, x, y, z, n) => {
    const m = builder.graphic(
        `till-${n}`,
        207,
        275,
        (ctx, w, h) => {
            ctx.fillStyle = '#f9f8e9';
            ctx.beginPath();
            ctx.roundRect(2, 4, w - 4, h - 9, [67, 62, 99, 102]);
            ctx.fill();
            ctx.fillStyle = '#4b4534';
            ctx.font = 'bold 34px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(n ? 'Доставка' : 'Выгодно', w * 0.5, 66, 182);
            ctx.fillStyle = n ? '#d82a2d' : '#eb9125';
            ctx.font = '900 112px Arial';
            ctx.fillText(n ? '30' : '99', w * 0.489, 173, 149);
            ctx.font = 'bold 32px Arial';
            ctx.fillText(n ? 'МИНУТ' : 'РУБЛЕЙ', 104, 218, 180);
        },
        true,
    );

    builder.panel(m, 0xee_ea_dd, x, y, z, 0.966, 1.26);
};

const fridge = (builder, x, y, z, n = 2) => {
    const {box, metal} = builder;
    const w = n * 0.993 + 0.11;
    box(metal, 0xb7_bd_be, x, y, z + 0.386, w, 1.004, 0.747);
    box(metal, 0xa0_a8_ab, x, y - 0.483, z + 0.387, w + 0.085, 0.133, 0.893);
    builder.level(177);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.246);
        builder.rod(metal, gray, [u, y - 0.527, z + 0.736], [u, y - 1.153, z + 0.038], 0.05);
    }

    for (let i = 0; i < n; i++) {
        const u = x + (i + 0.5 - 0.5 * n) * 0.993;

        builder.pose(u, y, z + 0.792, 0, () => {
            builder.orb(metal, navy, 0, 0, 0.021, 0.419, 0.42, 0.032, 17);
            builder.orb(metal, gray, 0, 0, 0.068, 0.121, 0.121, 0.053, 9);

            for (let j = 0; j < 4; j++) {
                box(metal, steel, 0, 0, 0.111, 0.826, 0.021, 0.034, 0, 0, j * PI * 0.25);
            }
        });
    }

    builder.level();
};

const rear = (builder, w) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        w,
        h: 5.218,
        z: 0.071,
        tile: wallFinish.brick,
        width: 0,
        color: 0xbb_7d_67,
        kind: wallStyle.flat,
    });

    buildOfficeLights(builder, 1, 0.142, 15, 2.565, 1.246, 0.796, steel);
    box(metal, 0xbc_a9_94, 1, 3.719, 0.093, 20.498, 0.738, 0.199);
    box(metal, 0x91_8b_77, 1, 3.321, 0.231, 20.664, 0.102, 0.382);

    for (const x of [-10.161, -2.047, 2.123, 4.718, 10.842]) {
        buildAirConditioner(builder, x, 4.506, 0.241);
    }

    fridge(builder, 8.29, 4.247, 0.294);

    builder.line(
        metal,
        black,
        [
            [8.22, 3.84, 0.337],
            [8.216, 3.367, 0.335],
            [9.037, 2.474, 0.212],
            [9.059, 0.341, 0.231],
        ],
        0.037,
    );

    buildShutter(builder, -10.141, 0.186, 1.349, 0.162, 2.154, black);
    box(metal, 0xad_34_3a, -10.162, 2.604, 0.582, 2.048, 0.183, 1.233, 0, 0.144);
    buildEntryLights(builder, -10.148, 2.484, 0.813, 1.822, 1);
};

export const buildKirova1Market = (builder, building) => {
    const {box, metal} = builder;
    const top = 5.318;

    buildArcadeShell(builder, corners(building, builder.f), top, limestone, (k, w) => {
        if (k === 0) {
            return rear(builder, w);
        }

        if (k === 3) {
            return;
        }

        buildCladding(
            builder,
            0,
            0.148,
            w + 0.113,
            0.043,
            4.212,
            limestone,
            1.143,
            1.138,
            0x99_93_89,
        );

        buildCladding(
            builder,
            0,
            0.497,
            w + 0.463,
            3.01,
            3.952,
            0xd4_cb_bc,
            1.311,
            0.874,
            0x99_8e_7e,
        );

        buildCladding(builder, 0, 0.511, w + 0.559, 3.949, top, red, 1.39, 1.391, 0x8e_30_31);
        box(metal, 0xc0_25_2e, 0, 4.61, 0.251, w + 0.514, 1.337, 0.484);
        box(metal, 0xb9_b7_ac, 0, 3.47, 0.257, w + 0.464, 0.918, 0.458);
        box(metal, 0x9c_90_81, 0, 0.096, 0.125, w + 0.058, 0.379, 0.189);

        for (let i = 0; i < 4; i++) {
            buildEntryLights(builder, ((i - 1.5) * w) / 4, 3.031, 0.423, 1.488, 1);
        }

        if (k === 2) {
            buildShopBay(builder, -2.32, 0.192, 6.725, 0.038, 2.889, {
                id: 16,
                n: 5,
                frame: steel,
                sill: 1.074,
                transom: 0,
            });

            buildShopBay(builder, 9.832, 0.26, 3.774, 0.053, 2.884, {
                id: 2,
                n: 3,
                frame: steel,
                sill: 1.073,
                transom: 0,
            });

            offer(builder, 10.032, 2.002, 0.354, 1);
            buildKirovaGrainMosaic(builder, 6.847, 1.621, 0.226, 1.812, 2.739);
            buildShutter(builder, 5.018, 0.198, 1.478, 0.023, 2.276, green);
            box(metal, 0x0d_66_28, 5.017, 1.178, 0.297, 1.362, 2.251, 0.096);
            box(metal, 0x84_9e_77, 5.561, 1.108, 0.371, 0.038, 0.303, 0.064);
            dialogue(builder);
            buildChainLetters(builder, 'five', -1.833, 4.628, 0.562, 5.174, 0.95);
            buildPharmacySign(builder, 10.573, 4.61, 0.641, 0.691, 0.751);
            // низкая пристройка и первый из двух входов под красным поясом
            box(metal, 0xb9_af_a1, -9.744, 1.483, 0.524, 3.036, 3.126, 1.026);
            buildShowcaseBay(builder, -9.627, 1.091, 2.631, 0.122, 16, 3, 1, white, 2.674);
            box(metal, red, -9.61, 3.225, 0.643, 3.571, 0.412, 1.468);
            buildStoop(builder, -9.613, 1.161, 3.079, 0.176, 2, 0.128, 0.429);
            addAddressPlate(builder, 'Кирова', '1', -7.105, 2.482, 0.24);
        } else {
            buildShopBay(builder, -4.432, 0.227, 9.934, 0.055, 2.858, {
                id: 16,
                n: 7,
                frame: steel,
                sill: 1.037,
                transom: 0,
            });

            buildChainLetters(builder, 'five', -4.645, 4.62, 0.559, 4.997, 0.898);

            for (const [j, x] of [-7.539, -4.864, -2.052].entries()) {
                offer(builder, x, 1.949, 0.345, j % 2);
            }

            box(metal, 0x99_64_53, 7.372, 1.828, 0.21, 4.014, 4.027, 0.158);
            buildShutter(builder, 6.226, 0.387, 1.21, 0.154, 2.234, 0x36_30_2a);
        }
    });

    box(metal, gray, 3.624, 5.597, -6.169, 5.636, 0.662, 2.178);
    buildCondensers(builder, 2.027, -5.117, 5.817, 4);
};

const curls = (builder, x, y, z, w) => {
    const graphics = builder.graphic('yellow-coils', 768, 120, (ctx, canvasWidth, h) => {
        ctx.fillStyle = '#d21b2e';
        ctx.fillRect(0, 0, canvasWidth, h);
        const coil = new Path2D('M-32 -60H32V4Q32 60 -32 60Z');

        for (let i = 0; i < 12; i++) {
            const n = (i + 0.5) * 64;
            ctx.save();
            ctx.translate(n, 60);
            ctx.scale(1, i % 2 ? 1 : -1);
            drawPath(ctx, coil, '#fcbf22');
            ctx.restore();
        }
    });

    builder.panel(graphics, 0xff_ff_ff, x, y, z, w, 1.395);
};

export const buildKirova7Shops = (builder, building) => {
    const {box, metal} = builder;
    const top = 5.564;

    buildArcadeShell(builder, corners(building, builder.f), top, white, (k, w) => {
        if (k === 3) {
            return;
        }

        box(metal, navy, 0, 0.214, 0.051, w, 0.691, 0.169);
        buildCladding(builder, 0, 0.16, w + 0.094, 0.537, 4.174, white, 3.279, 0.628, 0xbb_c5_c6);

        if (k === 0) {
            buildOfficeLights(builder, 0, 0.171, 15, 2.611, 1.083, 0.643, steel);
            buildCargoDoor(builder, -1.268, 0.294, 2.811, 0.153, 2.934, gray);

            for (const x of [-8.217, 6.371]) {
                buildAirConditioner(builder, x, 4.476, 0.131);
            }

            for (let i = 0; i < 4; i++) {
                const x = -9.379 + i * 1.516;
                box(metal, gray, x, 0.677, 1.247, 1.384, 1.107, 1.048);
                box(metal, 0x69_72_75, x, 1.224, 1.246, 1.488, 0.184, 1.119, 0, 0.094);
                box(metal, 0x45_44_51, x, 0.081, 1.243, 1.381, 0.222, 0.899);
            }

            return;
        }

        buildCladding(builder, 0, 0.337, w + 0.399, 4.097, top, red, 1.66, 1.634, 0xb6_29_2c);
        box(metal, white, 0, 3.875, 0.193, w + 0.298, 0.532, 0.354);

        if (k === 1) {
            curls(builder, 4.833, 4.823, 0.381, 9.761);
            curls(builder, -8.156, 4.823, 0.382, 3.296);
            buildChainLetters(builder, 'magnit', -3.489, 4.824, 0.39, 6.199, 1.049);

            buildShopBay(builder, -5.447, 0.214, 8.083, 0.538, 3.124, {
                id: 16,
                n: 6,
                frame: white,
                sill: 0.135,
                transom: 2.516,
            });

            buildShowcaseBay(builder, 2.141, 0.225, 2.811, 0.538, 16, 3, 0, white, 2.77, 2);
            const x = 2.176;

            for (const s of [-1, 1]) {
                box(metal, red, x + s * 1.824, 2.135, 1.173, 0.279, 4.435, 0.315);
            }

            box(metal, red, x, 4.077, 0.753, 3.919, 0.529, 1.482);
            box(metal, white, x, 3.842, 0.817, 3.351, 0.542, 1.412);
            buildStoop(builder, x, 0.197, 4.15, 0.565, 4, 0.157, 1.641, 'left');
            ramp(builder, x + 2.041, 1.167, 0.531, 6.428, 1);
            buildEntryLights(builder, x, 3.546, 0.956, 2.449, 3);

            builder.pose(x + 1.558, 0, 0.811, PI * 0.5, () =>
                buildKirovaSalonMosaic(builder, 0, 2.017, 0.087, 1.628, 2.545),
            );

            box(metal, white, x + 1.711, 1.983, 0.739, 0.186, 3.324, 1.282);
        } else {
            curls(builder, -6.664, 4.827, 0.377, 7.883);
            buildChainLetters(builder, 'magnit', 0.893, 4.833, 0.413, 6.149, 1.036);
            buildCondensers(builder, -3.027, 0.198, 1.542, 3);
        }
    });
};
