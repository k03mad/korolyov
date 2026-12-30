import {drawPath} from '../../../../engine/canvas.js';

// раствор и сколы на стенах читаются даже под цветными панно
export const drawBrickMortar = (ctx, w, h, dx, dy) => {
    const n = Math.ceil(w / dx);

    for (let i = 0; i * dy < h; i++) {
        const y = i * dy;
        ctx.fillStyle = 'rgba(56,44,40,.23)';
        ctx.fillRect(0, y, w, 0.78);
        ctx.fillStyle = 'rgba(245,238,227,.17)';
        ctx.fillRect(0, y + 0.87, w, 0.64);

        for (let j = 0; j <= n; j++) {
            const x = (j - (i % 2) * 0.5) * dx;
            const t = Math.sin(i * 81.396 + j * 319.076);
            ctx.fillStyle = t > 0.3 ? 'rgba(75,63,54,.068)' : 'rgba(248,241,232,.02)';
            ctx.fillRect(x, y, dx, dy);
            ctx.fillStyle = 'rgba(35,38,34,.191)';
            ctx.fillRect(x, y, 0.792, dy);
        }
    }
};

const city = (ctx, w, h) => {
    const colour = (path, col, stroke) => drawPath(ctx, path, col, stroke, 1.6);

    const ivory = '#e8dfc7';
    const indigo = '#294869';
    const orange = '#e75f2b';
    const brush = ctx.createLinearGradient(0, 0, 0, h);
    brush.addColorStop(0, '#2d3747');
    brush.addColorStop(0.8, '#3b516c');
    brush.addColorStop(1, '#324355');
    ctx.fillStyle = brush;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w * 0.08, 0);
    colour('M151 342L418 463 686 338 686 443 418 699 151 448Z', ivory, '#a49579');

    const solid = (x, y, d, level, hue) => {
        const t = d * 0.44;
        const mid = y + level * 0.38;
        const front = ctx.createLinearGradient(x - t, y, x + t * 0.92, y);
        front.addColorStop(0, '#b4b1a1');
        front.addColorStop(0.46, '#b4bdd0');
        front.addColorStop(0.49, '#7c8798');
        front.addColorStop(1, '#474e5a');

        colour(
            `M${x - t} ${y}L${x + t} ${y - 3}V${y + level}L${x + 3} ${y + level + 12} ${x - t} ${y + level}Z`,
            front,
            '#243b4f',
        );

        for (let j = 0; j < 3; j++) {
            ctx.fillStyle = '#242e42';

            for (const row of [y + 13, mid]) {
                ctx.fillRect(x + t * (j * 0.563 - 0.693), row - 2, 4.7, 13);
            }
        }

        const fg = hue ? '#a43d22' : indigo;

        colour(
            `M${x - t - 4} ${y + 4}L${x + d * 0.041} ${y - t * 0.92} ${x + t + 7} ${y + 4}Z`,
            hue ? orange : '#7e94a8',
            fg,
        );

        colour(`M${x - t - 4} ${y + 4}L${x} ${y - t * 0.87} ${x - 8} ${y + 4}Z`, fg);
    };

    const fog = (x, y, r) => {
        for (let j = 0; j < 3; j++) {
            ctx.fillStyle = j % 2 ? '#e1d7bc' : '#c5c2ae';
            ctx.strokeStyle = '#7e806f';
            ctx.beginPath();
            ctx.ellipse(x + r * (j - 1), y, r * 1.13, r * 0.42, 0, 0, 6.284);
            ctx.fill();
            ctx.stroke();
        }
    };

    for (const [x, y, d, level, tone] of [
        [313, 156, 56, 247, 0],
        [437, 127, 46, 277, 0],
        [488, 151, 35, 312, 0],
        [541, 194, 61, 267, 1],
        [272, 205, 61, 235, 1],
        [379, 216, 83, 242, 1],
        [448, 197, 47, 193, 0],
        [511, 249, 61, 173, 0],
        [584, 279, 82, 152, 1],
        [243, 281, 55, 178, 0],
        [397, 286, 65, 161, 0],
        [335, 294, 91, 251, 1],
        [458, 325, 73, 125, 1],
        [529, 339, 81, 161, 1],
        [288, 341, 59, 117, 1],
        [415, 394, 86, 121, 0],
        [366, 432, 62, 132, 1],
        [475, 411, 61, 114, 1],
    ]) {
        solid(x, y, d, level, tone);
    }

    for (const [x, y, r] of [
        [255, 441, 16],
        [596, 429, 14],
        [373, 566, 24],
        [502, 505, 18],
        [454, 598, 26],
        [313, 508, 11],
    ]) {
        fog(x, y, r);
    }

    colour(
        'M390 760Q381 744 398 739Q406 717 427 731Q445 722 448 740Q465 742 448 760L434 746Q436 767 425 771L450 809L435 812L430 835H422L418 813H411L410 835H402L399 812L385 808L406 771Q397 765 400 747Z',
        orange,
    );

    ctx.restore();
    ctx.font = '900 45px Arial';
    ctx.textAlign = 'left';

    for (const [i, t] of ['ПОМОЧЬ', 'ЕЙ', 'МОЖЕШЬ', 'ТОЛЬКО'].entries()) {
        ctx.fillStyle = i === 1 ? orange : ivory;
        ctx.fillText(t, 54, 521 + i * 49, 208);
    }

    ctx.fillStyle = orange;
    ctx.fillText('ТЫ', 258, 668);
    ctx.font = 'bold 33px Arial';
    ctx.fillText('ЛИЗА', 733, 711);
    ctx.fillStyle = ivory;
    ctx.fillText('АЛЕРТ', 827, 711);
    ctx.strokeStyle = orange;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(845, 696, 73, 3.456, 6.017);
    ctx.stroke();
    drawBrickMortar(ctx, w, h, 19.41, 6.6);
};

export const buildKominternaMural = (builder, id, x, y, z, w, h) => {
    if (id === 2276) {
        builder.panel(builder.graphic('mural-lisa', 1024, 878, city), 0xea_ea_e6, x, y, z, w, h);
        return;
    }

    const m = builder.graphic('komintern-murals', 1536, 1024, (ctx, width, height) => {
        ctx.drawImage(builder.w.kominternArt, 0, 0, width, height);
        drawBrickMortar(ctx, width, height, 18.783, 6.472);
    });

    const a = id === 2241 ? 0.0019 : 0.5019,
        u = a + 0.4962;

    builder.skin(m, 0xee_ea_e6, [
        [
            [x - w * 0.5, y - h * 0.5, z, a, 0.004],
            [x + w * 0.5, y - h * 0.5, z, u, 0.004],
        ],
        [
            [x - w * 0.5, y + h * 0.5, z, a, 0.996],
            [x + w * 0.5, y + h * 0.5, z, u, 0.996],
        ],
    ]);
};
