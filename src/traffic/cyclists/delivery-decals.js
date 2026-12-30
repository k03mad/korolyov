import {createCanvasTexture} from '../../engine/geometry/primitives.js';

// one sheet for all of the insulated cases. Two different fleet numbers per colour
export const deliveryColors = [0xff_cd_13, 0x06_bd_b9, 0x8e_2b_ab, 0x04_9d_48];
const paint = ['#ffc807', '#00b9bd', '#842499', '#069d48'];

const ids = [
    'ЯЕ 1279',
    'ОФ 3586',
    'ВБ 8620',
    'ВВ 5327',
    'ЯЕ 4573',
    'ОФ 9164',
    'ВБ 3795',
    'ВВ 7843',
];

const print = (ctx, n, side) => {
    const k = n % 4;
    const cloth = paint[k];
    const white = '#fffdf8';
    const ink = '#171920';

    const text = (line, font, x, y, w, color = white) => {
        ctx.fillStyle = color;
        ctx.font = `${font}px Arial`;
        ctx.fillText(line, x, y, w);
    };

    const dot = (x, y, r, color) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    };

    const stripe = (color, x, y, w, h) => {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    };

    stripe(cloth, 0, 0, 256, 256);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (k === 0) {
        // curled black mark printed across the rear and around the two side panels
        dot(98, 25, 18, '#e42b21');
        text('Я', '700 31', 98, 27, 31, white);
        text('Еда', '800 32', 152, 29, 79, ink);
        ctx.beginPath();

        for (let i = 0; i < 190; i++) {
            const a = i * 0.079 - 1.837,
                r = 6 + i * 0.927;

            const x = (side ? 186 : 112) + r * Math.cos(a),
                y = 233 + r * Math.sin(a);

            if (i) {
                ctx.lineTo(x, y);
            } else {
                ctx.moveTo(x, y);
            }
        }

        ctx.lineCap = 'round';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 34;
        ctx.stroke();
    }

    if (k === 1) {
        const gradient = ctx.createLinearGradient(0, 0, 197, 256);
        gradient.addColorStop(0, '#00cee3');
        gradient.addColorStop(1, '#00a298');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 256);
        text('OZON', '900 47', 113, 92, 193);
        text('fresh', '600 76', 113, 151, 192);
        dot(215, 75, 15, '#ed276e');
        stripe(white, 207, 73, 16, 4);

        for (const [x, y, r, col] of [
            [47, 253, 59, '#ffb413'],
            [162, 241, 26, '#2f3e88'],
            [203, 245, 53, '#dc2055'],
            [230, 211, 38, '#f23778'],
            [109, 247, 38, '#f12769'],
            [102, 234, 17, '#7cbd22'],
        ]) {
            dot(x, y, r, col);
            dot(x - r * 0.329, y - r * 0.518, r * 0.201, '#ffffff3b');
        }
    }

    if (k === 2) {
        const gradient = ctx.createLinearGradient(211, 12, 39, 247);
        gradient.addColorStop(0, '#ed167e');
        gradient.addColorStop(0.59, '#9b209c');
        gradient.addColorStop(1, '#582288');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 256);
        text('WB', '900 121', 128, 130, 211);
        text('WILDBERRIES', 'bold 23', 128, 209, 221);
    }

    if (k === 3) {
        text('ВВ', '900 116', 128, 109, 186);
        text('ВкусВилл', '900 40', 128, 182, 214);
        text('Доставка', '700 26', 128, 221, 194);
    }

    if (side) {
        stripe(ink, 0, 50, 102, 24);
        text(ids[n], 'bold 20', 52, 63, 89);
    } else if (k !== 0) {
        stripe(ink, 59, 3, 138, 39);
        stripe(white, 62, 7, 132, 31);
        text(ids[n], 'bold 27', 128, 23, 126, ink);

        for (const x of [7, 241]) {
            stripe('#e4e6d9', x, 73, 8, 157);
        }
    }

    for (let i = 1; i < 256; i += 4) {
        stripe('#1a1b2310', i, 0, 1, 256);
        stripe('#fffbf714', 0, i, 256, 1);
    }
};

export const createDeliveryDecals = () =>
    createCanvasTexture(2048, 512, ctx => {
        for (let i = 0; i < 8; i++) {
            for (let row = 0; row < 2; row++) {
                ctx.save();
                ctx.translate(i * 256, row * 256);
                ctx.beginPath();
                ctx.rect(0, 0, 256, 256);
                ctx.clip();
                print(ctx, i, row === 1);
                ctx.restore();
            }
        }
    });
