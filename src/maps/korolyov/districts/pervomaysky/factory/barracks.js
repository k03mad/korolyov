import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildStoop,
    buildChainLetters,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

import {outerEntry, sportEntrance} from './approach.js';

const brickwork = 0xd9_8e_73,
    limestone = 0xe0_d4_c0,
    slate = 0x42_40_41;

const shopPosters = (builder, x) => {
    const {box, metal, matte, letters, panel} = builder;

    const print = builder.graphic('ray-sport', 384, 252, (ctx, w, h) => {
        ctx.fillStyle = '#ffae1c';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#352835';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('М А Г А З И Н', w / 2, 46);
        ctx.font = 'italic 900 61px Arial';
        ctx.fillText('РЭЙ СПОРТ', w / 2, 141);
        ctx.font = 'italic 29px Arial';
        ctx.fillText('Всё для единоборств', w / 2, 213);
    });

    box(builder.brick, 0xff_c7_aa, x, 1.835, 0.158, 18.759, 4.35, 0.427);
    box(matte, 0x87_47_37, x, 0.102, 0.375, 18.788, 0.607, 0.196);
    box(metal, slate, x, 3.951, 0.47, 19.066, 0.136, 0.718, 0, -0.139);

    buildShopBay(builder, x, 0.422, 1.792, 0.135, 2.489, {
        n: 2,
        id: 4,
        door: 1,
        leaves: 1,
        sill: 0.039,
        frame: limestone,
    });

    buildStoop(builder, x, 0.311, 2.726, 0.144, 1);
    panel(print, 0xff_ff_ff, x, 3.247, 0.457, 1.977, 1.221);
    box(metal, 0xff_ae_22, x - 1.42, 1.686, 0.435, 0.277, 0.47, 0.068);
    panel(letters('РЭЙ'), 0x25_19_16, x - 1.42, 1.683, 0.474, 0.242, 0.073);
    buildEntryLights(builder, x, 3.802, 0.644, 5.346, 2);

    for (const dir of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const mat = builder.graphic(`ray-dojo-${i}`, 190, 357, (ctx, w, h) => {
                ctx.fillStyle = ['#a691d1', '#302f47', '#cfbd4e'][i];
                ctx.fillRect(0, 0, w, h);
                ctx.fillStyle = ['#6c6bac', '#3575af', '#6f88a8'][i];
                ctx.fillRect(0, 263, w, h - 263);
                ctx.lineCap = 'round';

                for (const s of [-1, 1]) {
                    ctx.save();
                    ctx.translate(95 + s * 39, 172 + s * i * 9);
                    ctx.scale(-s, 1);
                    ctx.rotate(0.24 * i - 0.15);
                    ctx.strokeStyle = s === 1 ? '#385991' : '#f3f5ff';
                    ctx.lineWidth = 28;
                    ctx.beginPath();
                    ctx.moveTo(-26, 96);
                    ctx.lineTo(0, 11);
                    ctx.lineTo(46, s === -1 ? -57 : 66);
                    ctx.moveTo(0, 9);
                    ctx.lineTo(7, -53);
                    ctx.lineTo(41, -34);
                    ctx.lineTo(59, -55);
                    ctx.stroke();
                    ctx.fillStyle = '#da996d';
                    ctx.beginPath();
                    ctx.arc(13, -86, 16, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#3e292a';
                    ctx.fillRect(-3, -102, 31, 9);
                    ctx.fillRect(-14, -3, 31, 6);
                    ctx.restore();
                }
            });

            const u = x + dir * (2.643 + i * 2.52);
            box(metal, limestone, u, 2.018, 0.43, 1.377, 2.394, 0.114);
            panel(mat, 0xff_ff_ff, u, 2.018, 0.494, 1.221, 2.197);
        }
    }
};

const staircase = (builder, x, shop) => {
    const {box, metal, matte, brick} = builder;
    box(brick, brickwork, x, 3.447, 1.059, 4.878, 8.329, 2.238);
    box(matte, limestone, x, 7.208, 1.105, 5.027, 0.217, 2.317);
    box(metal, slate, x, 7.74, 1.072, 5.128, 0.16, 2.485, 0, 0.136);
    createMillWindow(builder)(x, 5.403, 2.228, 1.351, 2.224, 0, 0xa9_ae_a2);
    box(matte, shop ? 0x65_3a_3a : 0x9c_5e_46, x, 1.47, 2.217, 4.638, 3.214, 0.144);
    box(metal, 0x30_2a_2c, x, 1.362, 2.323, 1.917, 2.885, 0.194);
    box(metal, 0x47_47_4a, x, 1.421, 2.428, 1.426, 2.697, 0.09);
    box(metal, 0xc0_bb_b5, x + 0.509, 1.273, 2.527, 0.06, 0.457, 0.085);
    buildStoop(builder, x, 2.301, 2.081, 0.128, 1, 0.128, 0.488);
    const color = shop ? 0x2d_28_4e : slate;
    box(matte, color, x, 2.881, 3.051, 2.845, 0.411, 1.618);

    for (const dir of [-1, 1]) {
        box(metal, color, x + dir * 0.659, 3.375, 3.057, 1.696, 0.135, 1.894, 0, 0, -dir * 0.431);
        box(matte, color, x + dir * 0.465, 3.198, 3.734, 1.044, 0.769, 0.223, 0, 0, -dir * 0.431);
    }

    buildEntryLights(builder, x, 2.652, 3.234, 1.683, 1);

    if (shop) {
        box(matte, color, x, 2.947, 3.999, 2.898, 0.687, 0.102);
        buildChainLetters(builder, 'ozon', x, 2.937, 4.059, 2.212, 0.484, 'ffffff');
        const sign = builder.letters('OZON');
        box(metal, 0x59_37_73, x - 2.841, 3.375, 1.983, 1.199, 0.614, 0.183);

        for (const s of [-1, 1]) {
            builder.pose(x - 2.843, 3.373, 1.981, s === 1 ? 0 : Math.PI, () => {
                builder.panel(sign, 0xff_ff_ff, 0, 0, 0.1, 1.055, 0.249);
            });
        }

        addAddressPlate(builder, 'Советская', '31', x + 3.993, 3.715, 0.179);
    }
};

export const buildFactoryBarracks = (builder, b) => {
    const {box, matte, brick, metal, level} = builder;
    const port = createMillWindow(builder);

    tracedWalls(builder, b, b.height, 0x9c_50_3a, (i, w) => {
        box(brick, brickwork, 0, 7.509, -0.057, w + 0.036, 16.337, 0.225);
        box(matte, 0x77_55_4b, 0, -0.066, 0.02, w + 0.121, 1.086, 0.172);

        for (const y of [7.871, 15.224, 15.59]) {
            box(matte, limestone, 0, y, 0.118, w + 0.229, 0.153, 0.201);
        }

        for (const s of [-1, 1]) {
            buildRainPipe(builder, (w / 2 - 0.392) * s, b.height, 0.204);
        }

        const n = [1, 14, 3, 14][i];

        for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n / 2) * (i % 2 ? (w - 1.162) / n : 3.691);

            for (let k = 0; k < 4; k++) {
                if (
                    (i === 3 && k < 2 && (j === 0 || j === n - 1)) ||
                    (i === 3 && !k && Math.abs(x - sportEntrance) < 9.735) ||
                    (i === 0 && !k) ||
                    (i === 1 && k < 2 && x > 13.456)
                ) {
                    continue;
                }

                const y = 2.131 + k * 3.721;

                port(
                    x,
                    y,
                    0.051,
                    1.399,
                    2.071,
                    0,
                    (j * 17 + k * 5) % 9 === 3 ? 0x86_72_61 : limestone,
                    2,
                    0.011,
                );

                box(matte, limestone, x, y + 1.184, 0.187, 1.837, 0.145, 0.327);
            }
        }

        level(144);
        const count = Math.floor(w / 0.471);

        for (let j = 0; j < count; j++) {
            box(
                matte,
                0xc9_b7_a3,
                ((j + 0.5) / count - 0.5) * w,
                15.369,
                0.113,
                0.23,
                0.264,
                0.208,
            );
        }

        level();

        if (i === 3) {
            staircase(builder, -outerEntry, true);
            staircase(builder, outerEntry, false);
            shopPosters(builder, sportEntrance);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.169, {
        lift: 1.524,
        hip: 5.86,
        tint: 0x70_70_73,
        flues: 3,
    });

    box(metal, slate, 0, b.height + 1.711, 0, b.w - 11.56, 0.118, 0.217);
};
