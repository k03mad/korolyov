// price columns are part of the scenery. They never make a live request
const blue = '#0b3e8c',
    offWhite = '#f4f4ef',
    orange = '#eb5809';

const inks = [
    ['TEBOIL', '#ce152c', offWhite, 'TEBOIL café', '#10287e', 0x12_1f_79, 0xc0_19_30],
    ['ТАТНЕФТЬ', '#009650', offWhite, 'Магазин', '#008152', 0x03_75_3a, 0xd7_30_27],
    ['ОПТИ', '#0475ce', offWhite, '', '#0b6ccb', 0x03_70_c8, 0x09_53_a7],
    ['Газпромнефть', '#f5f5f2', '#0c4eb5', 'G-Drive', blue, 0x00_52_ab, 0x08_47_8e],
    ['nps', '#e94634', offWhite, '24 часа', '#309939', 0x52_a9_25, 0xce_35_30],
    ['ПЕНТАН-К', offWhite, blue, 'АЗС', blue, 0x2a_55_9e, 0x34_4c_8c],
    ['АЗС', '#083984', offWhite, 'Магазин', blue, 0x1b_31_53, 0x20_44_73],
    ['УНК', '#193765', offWhite, '24 часа', '#1c3970', 0x24_38_6c, 0x23_3d_67],
];

const editions = [1, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7];
const sheetW = 2048;
const sheetH = 1536;

const plates = ctx => {
    const rect = (col, ...args) => {
        ctx.fillStyle = col;
        ctx.fillRect(...args);
    };

    const type = (label, x, y, size, span, col = offWhite, face = 'bold') => {
        ctx.font = `${face} ${size}px Arial`;
        ctx.fillStyle = col;
        ctx.fillText(label, x, y, span);
    };

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const optiMark = (x, y, w, reverse = false) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(w / 200, w / 200);
        const [, blueInk, paper] = inks[2];
        ctx.fillStyle = reverse ? paper : blueInk;
        ctx.beginPath();
        ctx.ellipse(0, 0, 100, 51, -0.283, 0, 2 * Math.PI);
        ctx.fill();
        type(inks[2][0], 0, 2, 63, 148, reverse ? blueInk : paper, '900');
        ctx.restore();
    };

    const optiBoard = () => {
        const [, panel] = inks[2];
        rect(panel, 0, 0, 256, 896);
        rect(offWhite, 0, 0, 256, 205);
        optiMark(128, 101, 197);
        type('ПАРТНЁР', 128, 239, 24, 198);
        type('ГАЗПРОМ НЕФТИ', 128, 291, 24, 210);
        type('Магазин', 128, 652, 28, 183);

        for (const y of [265, 319, 607, 695, 758]) {
            rect('#0055a8', 0, y, 256, 3);
            rect('#2797df', 0, y + 3, 256, 2);
        }

        // only three of the five recesses contain a display
        for (let i = 0; i < 5; i++) {
            const y = 328 + i * 54;
            rect('#0755ab', 32, y, 192, 46);
            rect('#0b68ba', 34, y + 10, 187, 36);

            if (i === 0 || i === 4) {
                continue;
            }

            rect('#172539', 34, y + 5, 187, 39);
            rect(i === 3 ? '#1e2b3d' : '#26446b', 36, y + 6, 51, 37);
            type(['95', '92', 'D'][i - 1], 61, y + 27, 23, 39);

            for (let k = 0; k < 4; k++) {
                rect('#dfeaf7', 97 + k * 30, y + 22, 16, 4);
            }
        }

        for (let i = 0; i < 5; i++) {
            rect(i === 1 ? '#064f9d' : offWhite, 31 + i * 40, 776, 34, 19);
        }
    };

    const logo = (i, x, y, w, h) => {
        const [label, bg, ink] = inks[i];
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(w / 512, h / 128);
        rect(bg, 0, 0, 512, 128);

        if (i === 2) {
            optiMark(256, 64, 178, true);
        } else if (i === 3) {
            // blue flame and the round, tapered left stroke
            ctx.fillStyle = ink;
            ctx.beginPath();
            ctx.arc(61, 79, 34, 0.04, Math.PI * 1.584);
            ctx.lineTo(59, 76);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(81, 8);
            ctx.quadraticCurveTo(51, 48, 76, 71);
            ctx.quadraticCurveTo(72, 49, 81, 44);
            ctx.quadraticCurveTo(89, 52, 84, 71);
            ctx.quadraticCurveTo(111, 47, 81, 8);
            ctx.fill();
            type(label, 302, 70, 76, 373, ink, '900');
        } else if (i === 4) {
            rect('#45ad29', 0, 0, 197, 128);
            ctx.fillStyle = offWhite;
            ctx.beginPath();
            ctx.arc(98, 95, 67, Math.PI, 0);
            ctx.fill();
            type(label, 353, 52, 135, 234, offWhite, '900');
        } else {
            if (i === 0) {
                ctx.fillStyle = offWhite;
                ctx.beginPath();
                ctx.moveTo(484, 0);
                ctx.lineTo(506, 0);
                ctx.lineTo(477, 128);
                ctx.lineTo(455, 128);
                ctx.fill();
                ctx.fillStyle = inks[i][4];
                ctx.beginPath();
                ctx.moveTo(497, 0);
                ctx.lineTo(512, 0);
                ctx.lineTo(512, 128);
                ctx.lineTo(467, 128);
                ctx.fill();
            }

            if (i === 1) {
                rect('#d92832', 0, 100, 512, 28);
            }

            type(
                label,
                i === 0 ? 241 : 256,
                i === 1 ? 52 : 69,
                i === 0 ? 97 : 84,
                i === 0 ? 398 : 452,
                ink,
                i === 0 || i === 1 ? 'italic 900' : '900',
            );
        }

        ctx.restore();
    };

    for (const [i, [, bg, , sub, base]] of inks.entries()) {
        logo(i, (i % 4) * 512, 896 + Math.floor(i / 4) * 128, 512, 128);
        ctx.save();
        ctx.translate(i * 256, 0);

        if (i === 2) {
            optiBoard();
            ctx.restore();
            continue;
        }

        rect('#bbc1c5', 0, 0, 256, 896);
        rect(offWhite, 4, 4, 248, 888);
        rect(base, 11, 11, 234, 874);
        rect(bg, 11, 11, 234, 169);

        logo(i, 11, 64, 234, 64);

        rect(offWhite, 12, 177, 232, 6);
        rect(i === 3 ? '#1e2d36' : base, 11, 183, 234, 101);
        type(sub, 128, 236, 39, 208, i === 3 ? orange : offWhite, 'italic bold');
        const products = ['100', '95', '92', 'ДТ'];

        for (let j = 0; j < 4; j++) {
            const v = 289 + j * 76;
            let tag;

            if (j === 0) {
                tag = orange;
            } else if (j === 1) {
                tag = '#269854';
            } else {
                tag = j === 2 ? '#206db5' : '#343847';
            }

            rect('#0d1a26', 13, v, 230, 71);
            rect(tag, 15, v + 2, 61, 67);
            type(products[j], 45, v + 38, 32, 55);
            const n = [80, 69, 63, 76][j] + (i % 2);

            type(
                `${n}.${[90, 47, 18, 14, 66, 41, 95, 10][i]}`,
                158,
                v + 39,
                55,
                142,
                '#fff6d8',
                'bold',
            );

            for (let y = 0; y < 69; y += 4) {
                rect('#0d1a2636', 80, v + y, 163, 1);
            }
        }

        rect(i === 0 ? '#b81e32' : base, 11, 611, 234, 99);

        const signText = i === 0 ? 'TEBOIL+' : '24  ЧАСА';
        type(signText, 128, 665, 36, 201, offWhite, 'italic bold');

        for (let k = 0; k < 4; k++) {
            rect(offWhite, 16 + 57 * k, 731, 51, 53);
            type(['Р', 'WC', 'К', 'i'][k], 42 + 57 * k, 759, 31, 43, base);
        }

        type('БЕНЗИН   •   ДИЗЕЛЬ', 128, 840, 18, 209);
        ctx.restore();
    }

    rect(offWhite, 1280, 1152, 256, 128);
    optiMark(1408, 1216, 186);

    // white pump numbers and product selection modules
    for (let i = 0; i < 10; i++) {
        type(i + 1, 67 + 128 * i, 1220, 117, 105, '#ffffff', '900');
    }

    rect('#111822', 0, 1280, 512, 256);
    rect('#47606a', 16, 1296, 321, 183);

    for (const [j, label] of ['СУММА', 'ЛИТРЫ', 'ЦЕНА'].entries()) {
        const top = 1301 + j * 57;
        rect('#b9cbba', 21, top, 313, 54);
        type(label, 86, top + 29, 20, 105, '#15212f');
        type(['0.00', '0.00', '69.90'][j], 254, top + 29, 38, 151, '#15212f');
    }

    type('ПОСЛЕ ЗАПРАВКИ ПОВЕСЬТЕ ПИСТОЛЕТ', 176, 1509, 12, 320);

    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
            const u = 362 + 47 * j,
                v = 1316 + 48 * i;

            rect('#a4a9a9', u, v, 40, 41);
            type('123456789*0#'[i * 3 + j], u + 20, v + 22, 25, 30, '#203342');
        }
    }

    for (let i = 0; i < 4; i++) {
        const x = 512 + 128 * i;
        rect(['#1c8734', '#0864b6', '#d34f13', '#222a36'][i], x, 1280, 128, 128);
        type(['95', '92', '100', 'ДТ'][i], x + 64, 1347, 78, 109);
    }

    rect('#172473', 1024, 1280, 224, 256);
    ctx.beginPath();
    ctx.moveTo(81 + 1024, 1305);
    ctx.lineTo(146 + 1024, 1375);
    ctx.lineTo(81 + 1024, 1445);
    ctx.lineWidth = 28;
    ctx.strokeStyle = offWhite;
    ctx.stroke();
    type('ВЪЕЗД', 1136, 1493, 33, 190);

    for (let i = 0; i < 2; i++) {
        const x = 1376 + 256 * i;
        ctx.beginPath();
        ctx.arc(x, 1408, 119, 0, Math.PI * 2);
        ctx.fillStyle = offWhite;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, 1408, 102, 0, Math.PI * 2);

        if (i) {
            ctx.strokeStyle = '#c82525';
            ctx.stroke();
            type('5', x, 1417, 142, 160, '#191718');
        } else {
            ctx.fillStyle = '#cc271d';
            ctx.fill();
            rect(offWhite, x - 77, 1380, 154, 56);
        }
    }

    rect('#173d6b', 1760, 1280, 288, 256);
    type('24', 1904, 1373, 137, 231);
    type('ЧАСА', 1904, 1478, 55, 234);

    for (let i = 0; i < 2; i++) {
        const x = 512 + 256 * i;
        rect('#ffd531', x, 1408, 256, 128);

        for (let j = 0; j < 5; j++) {
            const v = x + j * 51;
            ctx.fillStyle = '#211f20';
            ctx.beginPath();
            ctx.moveTo(v, 1536);
            ctx.lineTo(v + 26, 1408);
            ctx.lineTo(v + 49, 1408);
            ctx.lineTo(v + 23, 1536);
            ctx.fill();
        }
    }
};

const cut = (u, v, w, h) => [u + 2, v + 2, w - 4, h - 4];

export const createFuelStationGraphics = (builder, s) => {
    const atlas = builder.graphic('Табло и марки топлива', sheetW, sheetH, plates, true);
    const i = editions[s.index];

    const logo =
        i === 2
            ? cut(1152, 896, 256, 128)
            : cut((i % 4) * 512, 896 + Math.floor(i / 4) * 128, 512, 128);

    const pylon = cut(i * 256, 0, 256, 896);
    const tag = n => cut((n - 1) * 128, 1152, 128, 128);
    const grade = n => cut(512 + 128 * n, 1280, 128, 128);
    const terminal = cut(0, 1280, 512, 256);

    const face = (region, x, y, z, w, h, tint = 0xff_ff_ff) => {
        const [u, v, du, dv] = region;

        builder.skin(
            atlas,
            tint,
            [0, 1].map(j =>
                [0, 1].map(k => [
                    x + (k - 0.5) * w,
                    y + (j - 0.5) * h,
                    z,
                    (u + k * du) / sheetW,
                    1 - (v + (1 - j) * dv) / sheetH,
                ]),
            ),
        );
    };

    const {5: tone, 6: base} = inks[i];
    return {i, tone, base, tag, logo, pylon, grade, terminal, face};
};
