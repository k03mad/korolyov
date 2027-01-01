// the two faces share a frame but may show different information
const blue = '#193d89',
    panel = '#171e2b',
    red = '#d1192d',
    white = '#fbfaf8';

const values = (
    drawing,
    spec,
    top,
    step,
    {bg = panel, ink = white, chip = false, border = 4} = {},
) => {
    const {rect, type} = drawing;

    spec.grades.forEach((grade, j) => {
        const y = top + j * step;
        const cy = y + step * 0.52;

        rect(bg, border, y, 256 - 2 * border, step - 3);

        if (chip) {
            rect(white, 10, y + 6, 76, step - 14);
        }

        type(grade, 48, cy, 32, 68, chip ? '#2169a6' : ink);
        const value = spec.prices?.[j];

        if (value) {
            type(value, 169, cy, 43, 143, ink);
        }
    });
};

const teboil = (drawing, spec, reverse) => {
    const {ctx, rect, type} = drawing;
    rect(white, 0, 0, 256, 896);
    rect(red, 7, 5, 242, 179);
    type('TEBOIL', 128, 104, 53, 213, white, 'italic 900');
    const tone = spec.digital ? '#113bab' : '#133d96';
    rect(tone, 7, 189, 242, 701);

    if (reverse && spec.display) {
        const sky = ctx.createLinearGradient(0, 193, 0, 678);
        sky.addColorStop(0, '#e3e3ed');
        sky.addColorStop(1, '#184f82');
        rect(sky, 7, 189, 242, 486);
        rect(red, 14, 205, 83, 27);
        type('TEBOIL', 55, 219, 18, 75, white, 'italic 900');

        for (const [j, color] of [
            '#bee7ed',
            '#bbd741',
            '#d74933',
            '#f29e2a',
            '#422c30',
        ].entries()) {
            const x = 22 + j * 44,
                y = 356 - (j % 2) * 18;

            rect(color, x, y, 37, 93);
            rect(color, x + 7, y - 14, 23, 14);
            rect('#194379', x + 10, y - 20, 17, 9);
            rect(white, x + 1, y + 25, 35, 28);
            rect(color, x + 6, y + 33, 25, 11);
        }

        type('6=3', 133, 521, 72, 194, '#ed1355', '900');
    } else {
        type('TEBOIL', 76, 216, 15, 73, white, 'italic 900');
        type('café', 144, 248, 53, 135, white, 'normal');
        const h = spec.grades.length === 5 ? 68 : 77;

        values(drawing, spec, 599 - h * spec.grades.length, h, {
            bg: spec.digital ? tone : panel,
            chip: !spec.digital,
            border: 7,
        });

        rect(red, 7, 599, 242, 91);
        type('TEBOIL+', 128, 649, 46, 206, white, 'italic 900');
    }

    for (let i = 0; i < 4; i++) {
        rect(white, 23 + i * 54, 706, 49, 49);
    }

    // service symbols visible below the red insert
    for (const x of [38, 56]) {
        ctx.beginPath();
        ctx.fillStyle = tone;
        ctx.arc(x, 717, 5, 0, Math.PI * 2);
        ctx.fill();
        rect(tone, x - 5, 724, 10, 19);
    }

    rect(tone, 86, 722, 24, 18);
    rect(tone, 109, 724, 7, 10);
    rect(tone, 83, 743, 35, 3);
    ctx.strokeStyle = tone;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(157, 729, 12, 0, Math.PI * 2);
    ctx.stroke();
    rect(tone, 136, 717, 4, 28);

    if (spec.wifi) {
        for (const r of [6, 12, 18]) {
            ctx.beginPath();
            ctx.arc(211, 741, r, -2.36, -0.79);
            ctx.stroke();
        }

        rect(tone, 209, 740, 4, 4);
    } else {
        type('24', 209, 731, 22, 34, tone);
    }
};

const taneco = (drawing, spec) => {
    const {ctx, rect, type} = drawing;
    const shade = ctx.createLinearGradient(0, 0, 0, 695);
    shade.addColorStop(0, '#1da136');
    shade.addColorStop(0.39, '#07882b');
    shade.addColorStop(0.6, '#133935');
    shade.addColorStop(1, '#212731');
    rect('#1f272c', 0, 0, 256, 896);
    rect(shade, 7, 14, 242, 850);
    ctx.save();
    ctx.translate(128, 142);
    ctx.fillStyle = '#ff8410';

    for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.ellipse(0, -47, 13, 22, 0.44, 0, 2 * Math.PI);
        ctx.fill();
        ctx.rotate(Math.PI / 6);
    }

    ctx.restore();
    type('TANECO', 128, 246, 46, 212);
    values(drawing, spec, 373, 63, {bg: '#142d3222'});
    type('✹', 84, 659, 23, 22, '#ff912a');
};

const nps = (drawing, spec) => {
    const {ctx, rect, type} = drawing;
    rect('#59646d', 0, 0, 256, 896);
    rect('#e03934', 0, 0, 256, 227);
    ctx.strokeStyle = '#ffedda';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(32, 23, 192, 185, 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(52, 97);
    ctx.lineTo(79, 67);
    ctx.lineTo(154, 64);
    ctx.lineTo(192, 91);
    ctx.quadraticCurveTo(132, 136, 52, 97);
    ctx.stroke();
    type('nps', 128, 153, 81, 151);
    rect('#9e3534', 0, 234, 256, 59);
    type('Maximus', 128, 264, 37, 222, white, 'italic bold');
    rect('#1d2b37', 17, 320, 222, 17);
    values(drawing, spec, 353, 72, {ink: '#ff705b', border: 16});
    rect('#248e57', 17, 573, 222, 64);
    type('Euro·5', 128, 606, 46, 196);
    type('НефтеПродуктСервис', 128, 681, 19, 220);
};

const gazprom = (drawing, spec) => {
    const {ctx, type, rect} = drawing;
    const panelBlue = '#0055b7';
    rect('#f1f1ec', 0, 0, 256, 896);
    rect(panelBlue, 0, 294, 256, 602);
    type('G', 122, 129, 129, 180, panelBlue, '900');
    ctx.fillStyle = panelBlue;
    ctx.beginPath();
    ctx.moveTo(158, 16);
    ctx.bezierCurveTo(119, 74, 164, 92, 159, 85);
    ctx.quadraticCurveTo(153, 64, 158, 51);
    ctx.quadraticCurveTo(168, 72, 162, 85);
    ctx.quadraticCurveTo(189, 72, 158, 16);
    ctx.fill();
    type('ГАЗПРОМНЕФТЬ', 128, 207, 31, 223, panelBlue, '900');
    ctx.save();
    ctx.translate(38, 233);
    ctx.transform(1, 0, -0.886, 1, 16, 0);

    for (const [x, y, tint] of [
        [4, 38, blue],
        [33, 13, panelBlue],
        [63, 38, '#1799ca'],
        [112, 38, panelBlue],
        [146, 14, '#2083db'],
        [188, 38, panelBlue],
    ]) {
        rect(tint, x, y, 32, 24);
    }

    ctx.restore();
    rect('#df4518', 14, 313, 228, 53);
    type('G-Drive', 128, 343, 39, 190, white, 'italic 900');
    values(drawing, spec, 369, 62, {border: 16});

    for (let j = 0; j < 4; j++) {
        rect(['#d04117', panelBlue, panelBlue, panel][j], 15, 371 + 62 * j, 71, 55);
        type(spec.grades[j], 51, 403 + 62 * j, 31, 61);
    }

    for (let i = 0; i < 3; i++) {
        rect('#2089d4', 41 + i * 60, 626, 52, 43);
    }

    rect('#084f9f', 5, 746, 246, 74);

    for (let i = 0; i < 5; i++) {
        rect(i === 3 ? '#da3032' : white, 18 + i * 45, 771, 38, 17);
    }
};

const roadside = (drawing, spec) => {
    const {rect, type} = drawing;
    rect(white, 0, 0, 256, 896);
    rect(blue, 14, 26, 228, 761);
    rect('#09336c', 14, 31, 228, 142);
    type('АЗС', 128, 104, 75, 191);

    if (spec.kind === 6) {
        type('Магазин', 128, 219, 43, 194);
    }

    values(drawing, spec, 262, 74, {bg: blue, border: 16});

    for (let i = 0; i < 6; i++) {
        rect('#3d70ac', 19, 252 + 74 * i, 218, 3);
    }

    rect(blue, 14, 723, 228, 69);
};

const unkoil = (drawing, spec) => {
    const {ctx, type, rect} = drawing;

    const aluminium = '#a6adb0',
        amber = '#ffb500',
        shade = '#303f8a';

    rect(aluminium, 0, 0, 256, 896);
    rect(shade, 0, 0, 256, 211);
    rect(shade, 0, 759, 256, 137);
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(59, 127);
    ctx.lineTo(29, 176);
    ctx.lineTo(0, 176);
    ctx.fill();
    ctx.fillStyle = amber;
    ctx.beginPath();
    ctx.moveTo(54, 0);
    ctx.lineTo(144, 0);
    ctx.lineTo(98, 89);
    ctx.fill();
    type('UNK', 129, 159, 36, 81);
    type('OIL', 201, 159, 36, 66, amber);
    type('Market', 90, 253, 43, 149);
    type('МАГАЗИН', 202, 249, 12, 65);
    rect('#c12e46', 0, 287, 256, 68);
    type('ЕВРО  5', 128, 323, 45, 206);
    type('Express24', 128, 391, 37, 206, white, 'italic bold');

    for (let i = 0; i < 5; i++) {
        const y = 429 + 66 * i;
        rect('#676e77', 0, y, 256, 3);

        if (i >= spec.grades.length) {
            continue;
        }

        rect(shade, 0, y + 3, 105, 63);
        rect(panel, 76, y + 13, 148, 42);
        type(spec.grades[i], 103, y + 36, 31, 42, '#ff551f');
        type(spec.prices[i], 175, y + 36, 33, 96);
    }
};

export const paintFuelBoard = (drawing, spec, reverse) => {
    if (spec.kind === 5 || spec.kind === 6) {
        roadside(drawing, spec);
        return;
    }

    switch (spec.kind) {
        case 0: {
            teboil(drawing, spec, reverse);
            break;
        }

        case 1: {
            taneco(drawing, spec);
            break;
        }

        case 3: {
            gazprom(drawing, spec);
            break;
        }

        case 4: {
            nps(drawing, spec);
            break;
        }

        case 7: {
            unkoil(drawing, spec);
            break;
        }

        default: {
            break;
        }
    }
};
