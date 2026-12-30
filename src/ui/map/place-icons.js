// векторные символы остаются чёткими и на маленьких экранах, и при большом масштабе
const forms = {
    landmark: ['Памятник', '#ffce71', 'M4 20h16 M6 16h12 M8 16l2-12h4l2 12 M8 4h8'],
    space: [
        'Космос',
        '#ffd470',
        'M9 15C8 10 14 4 20 4Q20 11 13 15L9 15Z M8 11L4 12L9 8 M14 16L13 20L17 14 M7 17L4 20 M15 9h.1',
    ],
    park: ['Парк или сквер', '#75e3a9', 'M12 20v-4 M12 3L6 10h3l-5 6h16l-5-6h3Z'],
    water: ['Водоём', '#65d7fa', 'M3 9Q5 6 8 8T13 8T18 8L21 9 M3 16Q5 13 8 15T13 15T18 15L21 16'],
    rail: [
        'Станция',
        '#89d2ff',
        'M5 5Q5 3 12 3T19 5V15Q19 17 17 17H7Q5 17 5 15Z M6 10h12 M9 14h.1 M15 14h.1 M8 17l-3 4 M16 17l3 4',
    ],
    culture: ['Культура', '#cfafff', 'M3 9L12 4L21 9Z M6 12v4 M12 12v4 M18 12v4 M4 20h16'],
    art: [
        'Панно и граффити',
        '#ffa1d9',
        'M9 13Q10 10 19 3Q21 3 20 5L13 15Z M8 15Q4 14 4 20Q11 20 10 17',
    ],
    church: [
        'Храм',
        '#f4e3a4',
        'M6 20v-3h12v3 M12 4v5 M9 6h6 M12 9C10 11 5 13 8 17h8C19 13 14 11 12 9Z',
    ],
    sport: ['Спорт', '#b4df78', 'M4 8v8 M8 5v14 M8 12h8 M16 5v14 M20 8v8'],
    house: [
        'Архитектура',
        '#c6bdff',
        'M4 20V8l9-4v16 M13 10h7v10 M3 20h18 M8 11h.2 M8 15h.2 M17 15h.2',
    ],
    museum: ['Музей', '#d1acff', 'M4 20h16 M6 16V9h12v7 M9 10v6 M15 10v6 M3 9l9-5 9 5Z'],
    bridge: ['Мост', '#86d1ff', 'M3 16h18 M6 20V5 M18 20V5 M3 11l3-4q6 9 12 0l3 4 M12 12v4'],
};

export const getMarkerStyle = key => forms[key];

const shapes = new Map();

export const badge = (ctx, x, y, r, key) => {
    const [, color, svg] = getMarkerStyle(key);
    let path = shapes.get(key);

    if (!path) {
        shapes.set(key, (path = new Path2D(svg)));
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#0b1626';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
    ctx.scale(r / 14, r / 14);
    ctx.translate(-12, -12);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = r < 10 ? 2.85 : 2.44;
    ctx.stroke(path);
    ctx.restore();
};
