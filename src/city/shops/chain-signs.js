import {drawPath as path} from '../../engine/canvas.js';

import {drawPyaterochkaLogo, drawMagnitLogo} from './retail-logos.js';

const {PI} = Math;
const light = '#fffefa';

const type = (ctx, line, x, y, w, h, style, color, spacing = 0) => {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.letterSpacing = `${spacing}px`;
    ctx.font = style;
    const b = ctx.measureText(line);

    const asc = b.actualBoundingBoxAscent,
        dsc = b.actualBoundingBoxDescent;

    ctx.translate(x + spacing * 0.5, y);
    ctx.scale(w / Math.max(1, b.width), h / Math.max(1, asc + dsc));
    ctx.fillStyle = color;
    ctx.fillText(line, 0, (asc - dsc) * 0.5);
    ctx.restore();
};

const heavy = '900 72px Arial, sans-serif',
    square = 'bold 72px Arial, sans-serif';

const soft = 'bold 66px "Trebuchet MS",Arial,sans-serif';

const brand = (ctx, shop) => {
    const {name, icon, fg, bg} = shop;

    const txt = (label, w, h, fill = fg, font = heavy) =>
        type(ctx, label, 45, 45, w, h, font, fill);

    const circle = (r, color, x = 45, y = 45) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * PI);
        ctx.fillStyle = color;
        ctx.fill();
    };

    if (name === 'sber') {
        const ring = ctx.createLinearGradient(9, 71, 77, 13);

        for (const [t, col] of [
            [0, '#1ea7df'],
            [0.308, '#33a551'],
            [0.704, '#86c638'],
            [1, '#ffcb13'],
        ]) {
            ring.addColorStop(t, col);
        }

        ctx.lineWidth = 8;
        ctx.strokeStyle = ring;
        ctx.beginPath();
        ctx.arc(45, 45, 33, -0.218, PI * 2 - 0.801);
        ctx.stroke();
        path(ctx, 'M23 32L43 44 77 19 79 25 43 53 23 41Z', '#15974a');
        return;
    }

    if (name === 'vtb') {
        for (let i = 0; i < 3; i++) {
            ctx.translate(-3.67, 15.2);
            path(ctx, 'M24 7H83L79 17H20Z', '#2fc2fa');
        }

        return;
    }

    if (name === 'gpb') {
        circle(36, light);
        ctx.save();
        ctx.beginPath();
        ctx.arc(45, 45, 35, 0, 2 * PI);
        ctx.clip();
        ctx.rotate(-0.07);

        for (let i = 0; i < 10; i++) {
            ctx.translate(0, 7.61);
            path(ctx, 'M8 3Q44 -9 83 3L83 8Q46 -4 8 8Z', '#195297');
        }

        ctx.restore();
        return;
    }

    if (name === 'sovcom') {
        path(ctx, 'M14 30L34 11H79L55 34H33V57H11Z', '#1b448c');
        path(ctx, 'M76 60L56 79H11L35 56H57V33H79Z', '#d73338');
        return;
    }

    if (name === 'psb') {
        path(ctx, 'M10 10H57V32H32V80H10Z', '#ff6223');
        path(ctx, 'M80 80H32V58H58V10H80Z', light);
        return;
    }

    if (name === 'alfa') {
        txt('А', 55, 52, fg);
        ctx.fillStyle = fg;
        ctx.fillRect(17, 77, 56, 5);
        return;
    }

    if (name === 'five' || ['magnit', 'cosmetic', 'family', 'redPharmacy'].includes(name)) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.translate(45, 45);
        ctx.scale(0.624, 0.624);
        ctx.translate(-94, -66);

        if (name === 'five') {
            drawPyaterochkaLogo(ctx);
        } else {
            drawMagnitLogo(ctx);
        }

        return;
    }

    if (name === 'dixy') {
        const accent = fg === '#ffffff' ? '#ca3922' : fg;
        circle(37, accent);

        path(
            ctx,
            'M20 50 Q26 50 32 29 L64 29 L64 52 L69 52 L69 65 L58 65 L58 59 L32 59 L32 65 L20 65 Z',
            light,
        );

        path(ctx, 'M34 51 Q40 46 41 37 L53 37 L53 51 Z', accent);
        return;
    }

    if (icon === 'fix') {
        circle(39, name === 'fixGreen' ? light : '#7cc526');
        circle(34, '#1d5ca7');
        circle(30, light);
        txt('F', 29, 41, '#14529a');
        circle(6, '#7ec830', 64, 63);
        return;
    }

    if (icon === 'clover') {
        ctx.translate(45, 45);

        for (const tone of ['#75b933', '#31a67a', '#00998b', '#b6d02c']) {
            ctx.beginPath();
            ctx.ellipse(17, 17, 20.7, 15.1, PI * 0.25, 0, 2 * PI);
            ctx.fillStyle = tone;
            ctx.fill();
            ctx.rotate(PI * 0.5);
        }

        return;
    }

    if (icon === 'bird') {
        path(
            ctx,
            'M10 40 Q23 49 34 46 Q28 19 52 15 Q69 11 75 29 L83 33 L75 37 Q71 74 40 72 Q16 69 10 40Z',
            fg,
        );

        circle(9, bg, 58, 32);
        circle(4, fg, 61, 31);
        return;
    }

    if (name === 'vkus') {
        path(
            ctx,
            'M8 16 H34 V54 L44 43 H59 L40 61 V75 H23 V31 H8 Z M41 16 H61 Q82 16 78 36 Q72 43 73 43 Q88 50 78 65 Q72 75 54 75 H43 V62 H61 Q74 56 60 50 H55 V37 H59 Q68 31 60 28 H41 Z',
            '#149047',
        );

        return;
    }

    if (name === 'ozon') {
        circle(31, light);
        circle(17, bg);
        path(ctx, 'M11 68 L78 3 L82 8 L17 75 Z', '#ff3276');
        return;
    }

    if (name === 'berries') {
        txt('WB', 74, 42, light);
        return;
    }

    if (icon === 'orbit') {
        circle(32, fg);
        circle(25, bg);
        ctx.strokeStyle = fg;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.ellipse(45, 45, 41, 12, -0.713, 0, 2 * PI);
        ctx.stroke();
        path(ctx, 'M41 25 H49 V40 H64 V49 H49 V65 H41 V49 H26 V40 H41 Z', fg);
        return;
    }

    if (name === 'asna') {
        path(ctx, 'M31 9 H59 V31 H81 V59 H59 V81 H31 V59 H9 V31 H31 Z', fg);
        return;
    }

    if (icon === 'plus' || icon === 'city' || icon === 'ph') {
        let color;

        if (icon === 'city') {
            color = fg;
        } else {
            color = icon === 'ph' ? '#338849' : '#18bc62';
        }

        ctx.lineJoin = 'round';
        ctx.lineWidth = 6;
        ctx.strokeStyle = light;
        const cross = new Path2D('M31 11 H59 V31 H79 V59 H59 V79 H31 V59 H11 V31 H31 Z');
        ctx.stroke(cross);
        path(ctx, cross, color);

        if (icon === 'city') {
            txt('Аптека', 60, 16, light);
        }

        return;
    }

    if (icon === 'globe') {
        circle(32, '#28644a');
        ctx.lineWidth = 2;
        ctx.strokeStyle = light;

        for (const r of [12, 25]) {
            ctx.beginPath();
            ctx.ellipse(45, 45, r, 31, 0.346, 0, 2 * PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(45, 45, 32, r, -0.346, 0, 2 * PI);
            ctx.stroke();
        }

        return;
    }

    if (icon === 'dog') {
        path(ctx, 'M6 17 H48 L64 31 H80 L72 52 L58 55 L58 73 H37 V55 H26 V73 H13 V33 Z', '#ec6423');
        circle(3, bg, 55, 31);
        return;
    }

    if (name === 'mobileBee') {
        circle(34, '#1a1a1a');
        ctx.save();
        ctx.translate(45, 45);
        ctx.rotate(-0.196);
        ctx.beginPath();
        ctx.arc(0, 0, 33, 0, 2 * PI);
        ctx.clip();
        ctx.strokeStyle = bg;
        ctx.lineWidth = 11;

        for (const dy of [-13, 12]) {
            ctx.beginPath();
            ctx.moveTo(-44, dy - 9);
            ctx.quadraticCurveTo(0, dy + 15, 44, dy - 9);
            ctx.stroke();
        }

        ctx.restore();
        return;
    }

    if (name === 'mobileMega') {
        circle(35, light);
        circle(30, fg === light ? bg : '#079a55');

        path(
            ctx,
            'M44 11 A34 34 0 0 0 23 72 V46 A6 6 0 0 1 31 46 V78 L38 81 V37 A6 6 0 0 1 44 31 H75 L72 25 H44 Z',
            light,
        );

        for (const x of [49, 59, 69]) {
            circle(3.75, light, x, 44);
        }

        return;
    }

    if (name === 'mobileMts') {
        ctx.fillStyle = fg;
        ctx.fillRect(12, 13, 66, 64);
        type(ctx, 'МТ', 29, 25, 26, 12, heavy, bg);
        type(ctx, 'С', 23, 39, 12, 12, heavy, bg);
        return;
    }

    if (name === 't2') {
        type(ctx, 't2', 44, 45, 68, 61, heavy, fg, -3);
        ctx.fillStyle = '#ff418b';
        ctx.fillRect(12, 78, 66, 5);
        return;
    }

    if (name === 'redWhite') {
        txt('К', 32, 60, fg);
        path(ctx, 'M10 19 L32 19 L32 51 L10 54 Z M54 37 L79 33 L79 72 L53 72 Z', fg);
        type(ctx, 'Б', 61, 54, 24, 29, heavy, bg);
        return;
    }

    if (name === 'lenta') {
        for (let i = 0; i < 10; i++) {
            ctx.save();
            ctx.translate(45, 45);
            ctx.rotate(i * PI * 0.2);
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.ellipse(0, -24, 5.2, 12.5, 0, 0, 2 * PI);
            ctx.fill();
            ctx.restore();
        }

        circle(13, '#fffada');
        return;
    }

    if (name === 'garlic') {
        path(
            ctx,
            'M44 8 Q57 25 58 31 Q88 42 79 65 Q75 82 44 77 Q6 85 10 54 Q10 39 27 33 Q36 31 44 8 Z',
            fg,
        );

        path(ctx, 'M39 71 Q25 61 39 33 Q17 51 31 69 Z M50 71 Q63 53 51 34 Q68 50 61 65 Z', bg);
        return;
    }

    if (icon === 'mail') {
        ctx.fillStyle = fg;
        ctx.fillRect(10, 21, 70, 48);
        path(ctx, 'M7 25 L45 55 L84 25 V19 L45 46 L7 19 Z', bg);
        return;
    }

    if (name === 'ymarket') {
        circle(34, '#e63825');
    } else {
        circle(32, fg);
    }

    txt(icon, icon.length === 2 ? 49 : 38, 39, name === 'ymarket' ? light : bg);
};

// 512 × 90 sign, with the first 90 pixels also used on projecting signs
export const drawOzonLetters = (ctx, bg, color = light) => {
    const oval = (x, y, w, h, turn, col) => {
        ctx.beginPath();
        ctx.ellipse(x, y, w, h, turn, 0, 2 * PI);
        ctx.fillStyle = col;
        ctx.fill();
    };

    oval(152, 45, 34, 34, 0, color);
    oval(152, 45, 19, 19, 0, bg);
    path(ctx, 'M196 14 H267 L223 62 H266 V76 H189 L232 28 H196 Z', color);
    oval(329, 45, 61, 33, -0.177, color);
    oval(329, 45, 46, 18, -0.177, bg);
    path(ctx, 'M402 76 V12 L456 49 V14 H472 V79 L418 42 V76 Z', color);
};

export const drawChainSign = (ctx, shop, bare = false) => {
    const {name, title, tag, bg, fg} = shop;
    ctx.beginPath();
    ctx.rect(-12, -9, 536, 108);
    ctx.clip();
    let fill = bg;

    if (name === 'berries') {
        fill = ctx.createLinearGradient(0, 0, 463, 84);
        fill.addColorStop(0, '#d81894');
        fill.addColorStop(0.59, '#ae149e');
        fill.addColorStop(1, '#7528a7');
    }

    if (!bare) {
        ctx.fillStyle = fill;
        ctx.fillRect(-12, -9, 536, 108);
    }

    if (name === 'ozon') {
        for (let i = 0; i < 13; i++) {
            ctx.save();
            ctx.translate(i * 46, 41 + 31 * Math.cos(i * 3.108));
            ctx.rotate(-0.492);
            ctx.fillStyle = i % 3 ? '#1377d9' : '#e31d72';
            ctx.beginPath();
            ctx.roundRect(-62, -6, 133, 12, 6);
            ctx.fill();
            ctx.restore();
        }
    }

    ctx.save();
    brand(ctx, shop);
    ctx.restore();

    if (name === 'cityDrug') {
        ctx.lineWidth = 4;
        ctx.strokeStyle = fg;
        ctx.beginPath();
        ctx.roundRect(11, 7, 489, 76, 37);
        ctx.stroke();
    }

    const main = (color = fg, font = heavy, width = 378, height = 54, space = 0) =>
        type(ctx, title, 294, 45, width, height, font, color, space);

    if (name === 'sber') {
        main(fg, heavy, 331, 44, 0.557);
    } else if (name === 'gpb') {
        main(fg, heavy, 367, 41, 0.34);
    } else if (name === 'vtb' || name === 'psb') {
        main(fg, heavy, 219, 66, 2.351);
    } else if (name === 'mkb') {
        type(ctx, 'МОСКОВСКИЙ', 294, 27, 269, 29, heavy, fg);
        type(ctx, 'КРЕДИТНЫЙ БАНК', 294, 62, 362, 29, heavy, fg);
    } else if (name === 'formatDrug') {
        type(ctx, 'аптека', 191, 47, 181, 48, soft, light);
        type(ctx, 'ФармаТ', 383, 47, 198, 49, soft, fg);
    } else if (shop.icon === 'fix') {
        const blue = name === 'fixGreen' ? '#104998' : fg;
        type(ctx, 'FIX', 171, 44, 154, 54, heavy, blue, -2);
        type(ctx, 'price', 358, 50, 207, 65, soft, name === 'fixGreen' ? light : '#5fb01b', -0.9);
        ctx.beginPath();
        ctx.arc(478, 26, 10, 0, 2 * PI);
        ctx.fillStyle = blue;
        ctx.fill();
    } else if (name === 'capitalDrug') {
        type(ctx, 'Аптека', 178, 46, 149, 41, soft, light);
        const style = 'italic bold 77px Georgia, serif';
        type(ctx, title, 381, 45, 232, 60, style, light);
        type(ctx, title, 381, 45, 220, 53, style, '#db1e35');
    } else if (name === 'crossMarket') {
        type(ctx, title, 238, 44, 292, 49, soft, bare ? fg : light);
        type(ctx, 'СУПЕРМАРКЕТ', 448, 47, 114, 22, square, '#a8cd4c');
    } else if (name === 'planetHealth') {
        type(ctx, 'ПЛАНЕТА', 294, 26, 267, 32, heavy, fg);
        type(ctx, 'ЗДОРОВЬЯ', 294, 65, 278, 34, heavy, fg);
    } else if (name === 'berries') {
        main(fg, heavy, 379, 48, -1.62);
    } else if (name === 'cdek') {
        main(fg, 'italic 900 79px Arial', 264, 57);
    } else if (name === 'ozon') {
        drawOzonLetters(ctx, bg);
    } else if (name === 'chizh') {
        main(fg, 'italic 900 78px Arial', 301, 59, -1.9);
    } else if (name === 'five') {
        main(fg, soft, 379, 61);
    } else if (name === 'dixy') {
        main(fg, heavy, 339, 52, 2);
    } else if (name === 'vkus') {
        main(fg, soft, 326, 62, -1.3);
    } else if (name === 'redWhite') {
        type(ctx, 'Красное', 200, 44, 214, 44, 'italic 700 74px Georgia', fg);
        type(ctx, '&', 327, 45, 31, 34, heavy, '#353435');
        type(ctx, 'Белое', 420, 47, 146, 41, square, '#811e27');
    } else if (name === 't2') {
        main(fg, heavy, 145, 67, -5);
    } else if (name === 'dnsPc') {
        main(fg, 'italic 900 78px Arial', 243, 64, -2);
    } else if (name === 'auchan' || name === 'lenta') {
        main(fg, heavy, 331, 59, -2);
    } else if (['cakes', 'bristol', 'arom', 'alphabet'].includes(name)) {
        main(fg, 'bold 72px Georgia, serif', 356, 54);
    } else if (tag) {
        type(ctx, title, 294, 31, 309, 41, heavy, fg);
        type(ctx, tag, 294, 68, 256, 19, square, fg, 5);
    } else {
        main(fg, square, title.length < 8 ? 306 : 366, title.length > 11 ? 39 : 51);
    }

    if (bare) {
        return;
    }

    const shade = ctx.createLinearGradient(0, -5, 0, 93);
    shade.addColorStop(0, '#0000004b');
    shade.addColorStop(0.132, '#ffffff11');
    shade.addColorStop(0.83, '#fffae600');
    shade.addColorStop(1, '#130d1a42');
    ctx.fillStyle = shade;
    ctx.fillRect(-12, -9, 536, 108);
};
