import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {roadSigns} from './yard-objects.js';

const drawZone = (ctx, w, h, end) => {
    const blue = '#174687',
        white = '#f5f4ed';

    ctx.fillStyle = white;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = blue;
    ctx.fillRect(5, 5, w - 10, h - 10);

    const line = (points, thick) => {
        ctx.strokeStyle = white;
        ctx.lineWidth = thick;
        ctx.beginPath();

        for (const [x, y] of points) {
            ctx.lineTo(x, y);
        }

        ctx.stroke();
    };

    const circle = (x, y, r, color = white) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };

    ctx.fillStyle = white;
    ctx.fillRect(25, 75, 92, 34);
    ctx.fillRect(32, 106, 13, 16);
    ctx.fillRect(97, 106, 13, 16);

    line(
        [
            [31, 78],
            [42, 49],
            [100, 49],
            [111, 78],
        ],
        8,
    );

    circle(39, 91, 7, blue);
    circle(103, 91, 7, blue);

    ctx.fillStyle = white;
    ctx.fillRect(149, 4, 91, 131);

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 3; j++) {
            ctx.fillStyle = blue;
            ctx.fillRect(159 + 45 * i, 5 + 46 * j, 29, 33);
        }
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    circle(73, 177, 16);

    line(
        [
            [70, 204],
            [62, 259],
            [37, 316],
        ],
        21,
    );

    line(
        [
            [62, 259],
            [110, 312],
        ],
        15,
    );

    line(
        [
            [70, 203],
            [42, 232],
            [39, 263],
        ],
        12,
    );

    line(
        [
            [76, 206],
            [94, 241],
            [116, 253],
        ],
        12,
    );

    circle(189, 258, 12);

    line(
        [
            [216, 250],
            [191, 284],
            [161, 300],
        ],
        12,
    );

    line(
        [
            [193, 278],
            [181, 305],
            [212, 352],
        ],
        17,
    );

    line(
        [
            [181, 307],
            [152, 350],
        ],
        13,
    );

    circle(115, 353, 13);

    if (end) {
        ctx.strokeStyle = '#bd231b';
        ctx.lineWidth = 29;
        ctx.beginPath();
        ctx.moveTo(12, h - 8);
        ctx.lineTo(w - 12, 9);
        ctx.stroke();
    }
};

const drawName = (ctx, w, h) => {
    ctx.fillStyle = '#eeeeeb';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1967ae';
    ctx.textAlign = 'center';
    ctx.font = 'bold 62px Arial';
    ctx.fillText('улица', 231, 82);
    ctx.fillText('А.И.Тихомировой', w * 0.5, 194, w - 43);
    ctx.fillRect(419, 52, 55, 18);
    ctx.beginPath();
    ctx.moveTo(463, 26);
    ctx.lineTo(503, 61);
    ctx.lineTo(463, 96);
    ctx.fill();
};

export const buildStreetCorner = builder => {
    const zone = (end, centre) => ({
        material: builder.graphic(
            end ? 'residential-end' : 'residential-start',
            244,
            393,
            (ctx, w, h) => drawZone(ctx, w, h, end),
        ),
        height: 0.984,
        width: 0.612,
        centre,
    });

    const name = builder.graphic('tikhomirovoy/turn', 544, 243, drawName);

    buildRoadSignGroup(builder, roadSigns, 228, {
        priority: [{material: name, width: 0.936, height: 0.417, centre: 2.08}],
        truckRestriction: [zone(false, 2.4)],
        yield: [zone(true, 2.438)],
    });
};
