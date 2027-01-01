import {drawPath} from '../../../../engine/canvas.js';

const {PI} = Math;
const steel = 0x7d_80_81;
const trim = 0x4c_50_58;
const white = '#fcfcf7';

// separate artwork for each side as seen from the two carriageways in June 2026
const radio = (ctx, hasFrequency) => {
    const sky = ctx.createLinearGradient(0, 0, 490, 336);
    sky.addColorStop(0, '#2ba5d6');
    sky.addColorStop(1, '#0898c9');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 768, 384);
    ctx.strokeStyle = hasFrequency ? '#edfcff' : '#72bedd';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(69, 174, 94, 152, 0, 0, 2 * PI);
    ctx.moveTo(69, 17);
    ctx.lineTo(69, 356);
    ctx.moveTo(32, 86);
    ctx.lineTo(106, 86);
    ctx.moveTo(0, 144);
    ctx.lineTo(146, 144);
    ctx.moveTo(32, 191);
    ctx.lineTo(106, 254);
    ctx.stroke();
    ctx.fillStyle = white;

    if (hasFrequency) {
        ctx.font = 'bold 171px Arial';
        ctx.fillText('ВЕРА', 211, 221, 512);
        ctx.font = '72px Arial';
        ctx.fillText('100.9 FM', 214, 307);
    } else {
        ctx.font = '55px Arial';
        ctx.fillText('Побеждай зло', 167, 149, 561);
        ctx.font = 'bold 113px Arial';
        ctx.fillText('ДОБРОМ', 155, 263, 563);
    }

    ctx.fillRect(0, 366, 768, 3);
};

const football = ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 360);
    sky.addColorStop(0, '#36a6dc');
    sky.addColorStop(0.61, '#bfdbde');
    sky.addColorStop(0.62, '#679343');
    sky.addColorStop(1, '#abbd6d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 768, 384);
    drawPath(ctx, 'M0 0 H356 L206 384 H0 Z', '#f7f5ea');
    ctx.fillStyle = '#1f2c46';
    ctx.font = '900 48px Arial';

    for (const [i, word] of ['СМОТРИМ', 'ФУТБОЛ', 'ВМЕСТЕ', 'С ВАМИ'].entries()) {
        ctx.fillText(word, 27, 64 + i * 52, 263);
    }

    ctx.fillStyle = '#18765b';
    ctx.fillRect(21, 245, 226, 75);
    drawPath(ctx, 'M221 384 L347 178 H598 L748 384 Z', '#203144');
    ctx.fillStyle = '#0d1928';
    ctx.beginPath();
    ctx.roundRect(327, 124, 305, 158, 24);
    ctx.fill();
    ctx.fillStyle = '#78ad47';
    ctx.fillRect(339, 174, 281, 96);
    ctx.fillStyle = '#499edc';
    ctx.fillRect(339, 135, 281, 41);
    ctx.strokeStyle = white;
    ctx.lineWidth = 3;
    ctx.strokeRect(354, 182, 251, 73);
    ctx.beginPath();
    ctx.arc(479, 218, 25, 0, 2 * PI);
    ctx.moveTo(479, 182);
    ctx.lineTo(479, 255);
    ctx.stroke();

    for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(481 + s * 57, 82);
        ctx.scale(s, 1);
        ctx.fillStyle = s > 0 ? '#ab3344' : '#193658';

        drawPath(
            ctx,
            'M-28 116 L-13 34 L-55 12 L-45 0 L-14 12 L10 8 L42 30 L38 43 L16 36 L48 93 L36 102 L3 59 L-14 116 Z',
            ctx.fillStyle,
        );

        ctx.beginPath();
        ctx.arc(0, -5, 13, 0, PI * 2);
        ctx.fill();
        ctx.restore();
    }
};

const bank = ctx => {
    ctx.fillStyle = '#e625c0';
    ctx.fillRect(0, 0, 768, 384);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#271841';
    ctx.fillRect(283, 21, 89, 44);
    ctx.font = 'bold 33px Arial';
    ctx.fillStyle = white;
    ctx.fillText('WB', 329, 55);
    ctx.fillText('Банк', 426, 55);
    ctx.fillStyle = '#301335';
    ctx.font = '900 94px Arial';
    ctx.fillText('КЕШБЭК 5%', 384, 176, 649);
    ctx.fillStyle = white;
    ctx.font = '900 99px Arial';
    ctx.fillText('НА ВСЁ', 384, 273, 531);
    ctx.fillStyle = '#404375';
    ctx.fillRect(0, 357, 768, 27);
};

const housing = ctx => {
    ctx.fillStyle = '#165cb2';
    ctx.fillRect(0, 0, 768, 384);
    ctx.fillStyle = white;
    ctx.font = 'bold 53px Arial';
    ctx.fillText('Космический', 31, 72, 393);
    ctx.fillText('Квартал', 31, 131, 351);
    ctx.font = 'bold 88px Arial';
    ctx.fillText('-15%', 31, 242);
    ctx.font = '40px Arial';
    ctx.fillText('на квартиры', 31, 298);
    ctx.fillStyle = '#384252';
    ctx.fillRect(471, 0, 297, 384);

    for (let i = 0; i < 8; i++) {
        const x = 479 + 37 * i;
        ctx.fillStyle = i % 3 ? '#ac866f' : '#a7a4a1';
        ctx.fillRect(x, 0, 34, 292);
        ctx.fillStyle = i % 4 ? '#26303b' : '#657990';

        for (let j = 0; j < 6; j++) {
            ctx.fillRect(x + 8, 7 + j * 47, 17, 31);
        }
    }
};

// retain the skyline and colours of the photograph without contact details
const roadside = ctx => {
    const sky = ctx.createLinearGradient(0, 0, 752, 284);
    sky.addColorStop(0, '#185089');
    sky.addColorStop(1, '#98d7eb');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 768, 384);
    ctx.fillStyle = '#7fa72f';
    ctx.fillRect(0, 211, 768, 173);
    drawPath(ctx, 'M0 384 V245 L493 205 L768 327 V384 Z', '#c1ab90');
    drawPath(ctx, 'M0 79 H376 L327 273 H0 Z', '#cf3430');
    ctx.fillStyle = '#2c3b39';

    for (const x of [477, 564, 652]) {
        ctx.save();
        ctx.translate(x, 83 + Math.sin(x) * 14);
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, PI * 2);
        ctx.fill();

        drawPath(
            ctx,
            'M-34 34 L-16 12 H13 L42 46 L30 88 L20 61 L27 139 L44 224 H16 L0 145 L-22 226 H-43 L-23 120 L-22 59 L-39 99 L-50 86 Z',
            ctx.fillStyle,
        );

        ctx.restore();
    }
};

const fashion = (ctx, isScreen) => {
    ctx.fillStyle = isScreen ? '#77aeaa' : '#6d9cd4';
    ctx.fillRect(0, 0, 768, 384);
    ctx.fillStyle = '#bf248f';
    ctx.beginPath();
    ctx.roundRect(41, 47, 251, 281, 48);
    ctx.fill();
    ctx.fillStyle = white;
    ctx.font = 'bold 63px Arial';
    ctx.fillText('WB', 70, 289);
    ctx.fillStyle = '#542f37';
    ctx.beginPath();
    ctx.arc(419, 63, 38, 0, PI * 2);
    ctx.fill();

    drawPath(
        ctx,
        'M390 92 Q401 80 433 92 L470 204 Q521 282 648 327 Q526 379 375 353 L407 186 Z',
        '#a7304b',
    );

    drawPath(ctx, 'M428 147 L445 342 L470 341 Z M448 202 L492 344 L535 344 Z', '#e5798b');

    if (isScreen) {
        ctx.fillStyle = '#384070';
        ctx.fillRect(0, 357, 768, 27);
    }
};

const faces = {
    faith: [ctx => radio(ctx, false), football],
    junction: [bank, ctx => fashion(ctx, true)],
    service: [roadside, housing],
    station: [ctx => radio(ctx, true), ctx => fashion(ctx, false)],
};

export const buildWestApproachBillboard = (builder, {bottom, kind, offset = 0}) => {
    const {box, metal, matte, level, light, lamp, pose} = builder;
    const screen = kind === 'junction';
    const h = bottom + 1.484;

    box(matte, 0x97_92_8a, 0, 0.079, 0, 1.158, 0.317, 1.172);
    builder.drum(metal, steel, 0, bottom * 0.5 - 0.078, 0, 0.184, bottom + 0.071, 0.184, 12);
    box(metal, trim, offset, h - 1.583, 0, 5.631, 0.117, 0.171);
    box(metal, steel, offset, h, 0, 6.158, 3.126, 0.223);

    for (const [i, draw] of faces[kind].entries()) {
        pose(offset, h, 0, i * PI, () => {
            const mat = builder.graphic(`bolshevskoe-${kind}-${i}`, 768, 384, draw);

            builder.panel(
                mat,
                screen ? light(0xff_f8_fd, 1.135) : 0xff_ff_ff,
                0,
                0,
                0.127,
                6.046,
                2.994,
            );

            if (kind === 'station' || kind === 'service') {
                return;
            }

            level(162);

            for (const x of [-1.992, 1.989]) {
                box(metal, trim, x, 1.621, 0.532, 0.055, 0.063, 1.072);
                box(metal, trim, x, 1.678, 0.982, 0.453, 0.104, 0.216, 0, -0.469);
                box(lamp, light(0xe4_eb_e2), x, 1.627, 0.931, 0.371, 0.038, 0.15, 0, -0.469);
            }

            level();
        });
    }
};
