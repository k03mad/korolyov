import {
    buildCondenser,
    addAddressPlate,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';

import {deck, trim} from './galleries.js';

const iron = 0x40_33_2d;
const sides = [-1, 1];

const buildSign = (builder, vertical) => {
    const h = vertical ? 941 : 167,
        w = vertical ? 237 : 1038;

    const graphic = builder.graphic(vertical ? 'uyut-east' : 'uyut-front', w, h, ctx => {
        ctx.fillStyle = vertical ? '#524139' : '#492b22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#826043';
        ctx.lineWidth = 2;

        for (let i = 0; i < w + 50; i += 48) {
            for (let j = 0; j < h + 48; j += 48) {
                ctx.beginPath();
                ctx.moveTo(i, j - 23);
                ctx.lineTo(i + 23, j);
                ctx.lineTo(i, j + 23);
                ctx.lineTo(i - 23, j);
                ctx.closePath();
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(i, j, 8, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        ctx.textAlign = 'center';
        ctx.shadowOffsetY = 5;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#180d09';
        ctx.fillStyle = '#ffcb6b';

        if (vertical) {
            ctx.font = 'bold 196px Georgia';

            for (const [i, t] of [...'УЮТ'].entries()) {
                ctx.fillText(t, w * 0.5, 301 + i * 214, 192);
            }

            for (const y of [55, h - 92]) {
                ctx.fillStyle = '#281e1b';
                ctx.fillRect(0, y - 18, w, 59);
                ctx.fillStyle = '#f3dfb9';
                ctx.font = 'italic 35px Georgia';
                ctx.fillText('Общежитие', w * 0.5, y + 22, w - 10);
            }
        } else {
            ctx.font = 'bold 106px Georgia';
            ctx.fillText('Общежитие «Уют»', w * 0.5, 116, w - 68);
        }
    });

    const [x, y, z, span, height] = vertical
        ? [8.76, 8.064, 0.203, 2.214, 8.873]
        : [1.478, deck + 0.551, 2.418, 6.968, 1.135];

    builder.box(builder.metal, iron, x, y, z - 0.087, span + 0.097, height + 0.088, 0.157);
    builder.panel(graphic, 0xff_ff_ff, x, y, z, span, height);
};

export const buildDoor = (builder, x, y, shade = iron) => {
    const {box, metal} = builder;
    box(metal, 0x33_30_2b, x, y + 1.068, 0.064, 1.178, 2.212, 0.139);
    box(metal, shade, x, y + 1.032, 0.137, 1.027, 2.054, 0.058);
    box(metal, 0xc0_c1_bf, x - 0.372, y + 0.977, 0.204, 0.044, 0.354, 0.058);
    box(metal, trim, x + 0.268, y + 1.563, 0.178, 0.237, 0.313, 0.021);
};

export const buildMainDoor = (builder, y) => {
    const {box, matte} = builder;
    const x = 1.472;
    buildStoop(builder, x, 0.017, 4.118, y + 0.142, 1, 0.142, 0.743);

    for (const s of sides) {
        box(matte, trim, x + s * 1.873, 1.728, 0.134, 0.369, 3.588, 0.347);
        buildCondenser(builder, x + s * 5.869, 2.846);
    }

    for (let i = 0; i < 3; i++) {
        box(matte, trim, x, 3.086 + i * 0.132, 0.164, 3.769 + 0.181 * i, 0.137, 0.269 + 0.099 * i);
    }

    buildShopBay(builder, x, 0.052, 3.394, y + 0.14, 2.811, {
        id: 1,
        frame: trim,
        door: 1,
        leaves: 2,
        transom: 2.136,
        sill: 0.027,
    });

    buildSign(builder, false);
};

export const buildWell = (builder, x, y) => {
    const {box, metal, matte} = builder;
    box(matte, 0x9c_91_80, x, y + 0.066, 0.557, 1.826, 0.528, 1.126);
    box(metal, 0x70_6d_64, x, y + 0.486, 0.567, 1.691, 0.349, 0.969);
    box(metal, 0x99_9a_91, x, y + 0.599, 0.595, 1.902, 0.074, 1.33, 0, 0.431);
};

export const buildDentistry = (builder, y) => {
    const sign = buildStoreStrips(builder, 'uyut-clinic', [
        ['СТОМАТОЛОГИЯ', '574139', '70bdf2'],
        ['МИРДЕНТОС', 'f8f6e9', '176b95', 'стоматология'],
    ]);

    buildStoop(builder, 0, 0.012, 1.984, y + 0.496, 3, 0.165, 1.27, true);
    buildDoor(builder, 0, y + 0.496, 0x28_25_25);
    buildArchedAwning(builder, 0, 2.848, 2.342, 1.715, 0.591, iron);
    sign(0, 0, deck + 0.532, 2.107, 6.241, 0.705, 0.092);

    const stripe = builder.graphic('uyut-analysis', 92, 402, ctx => {
        ctx.fillStyle = '#98d1e6';
        ctx.fillRect(0, 0, 92, 402);
        ctx.fillStyle = '#164b73';
        ctx.font = 'bold 43px Arial';
        ctx.textAlign = 'center';

        for (const [i, t] of [...'АНАЛИЗЫ'].entries()) {
            ctx.fillText(t, 46, 54 + i * 52);
        }
    });

    builder.panel(stripe, 0xff_ff_ff, 2.31, 2.02, 0.101, 0.376, 1.427);

    builder.pose(8.989, 0, -0.057, -Math.PI * 0.5, () =>
        sign(1, 6.41, deck + 0.542, 2.115, 5.601, 0.898),
    );
};

export const buildCafe = (builder, y, b) => {
    const {box, metal, pose} = builder;

    const sign = buildStoreStrips(builder, 'uyut-cafe', [
        ['КАФЕ', '51362c', 'ffe783'],
        ['ПИЦЦА-СУШИ', '51362c', 'ffe3df'],
        ['МИРДЕНТОС', '184981', 'fffaf1', 'стоматология'],
        ['ВХОД С ТОРЦА', 'eae9de', '0d5986'],
    ]);

    buildSign(builder, true);
    addAddressPlate(builder, b.street, b.number, -9.873, 3.418, 2.14);
    buildStoop(builder, -5.514, 0, 2.434, y + 0.31, 2, 0.155, 1.257, true);

    buildShopBay(builder, -5.514, 0.067, 2.172, y + 0.31, 2.364, {
        id: 21,
        n: 2,
        door: 0,
        leaves: 2,
        frame: trim,
        sill: 0.028,
    });

    box(metal, iron, -4.968, 2.735, 1.116, 7.764, 0.176, 2.302);

    pose(
        -4.968,
        3.097,
        1.995,
        0,
        () => {
            box(metal, iron, 0, 0, 0, 7.857, 1.329, 0.169);
            sign(0, -2.445, 0.029, 0.123, 2.463, 0.979, 0);
            sign(1, 1.277, 0.027, 0.123, 4.795, 0.907, 0);
        },
        1,
        -0.614,
    );

    for (const x of [-8.647, -1.285]) {
        box(metal, iron, x, 2.408, 0.691, 0.104, 0.123, 1.971, 0, -0.44);
    }

    sign(2, -7.615, 6.319, 2.051, 4.678, 0.914);
    sign(3, -3.808, 6.319, 2.051, 2.931, 0.914);
};
