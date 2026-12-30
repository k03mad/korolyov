// the centre display and windscreen use the same lane diagram
const strokes = {
    S: 'M12 20V4m-5 5 5-5 5 5',
    L: 'M12 20v-6a5 5 0 0 0-5-5H3m4-4L3 9l4 4',
    R: 'M12 20v-6a5 5 0 0 1 5-5h4m-4-4 4 4-4 4',
};

const lanes = (hint, draw) => {
    for (const [i, cell] of hint.cells.entries()) {
        if (!cell) {
            continue;
        }

        for (const dir of cell) {
            if (!hint.choices[i] || dir !== hint.selected) {
                draw(i, dir, false);
            }
        }

        if (hint.choices[i]) {
            draw(i, hint.selected, true);
        }
    }
};

export const signpost = (box, hint) => {
    const key = hint?.id || '';

    if (box.dataset.movement === key) {
        return;
    }

    box.dataset.movement = key;
    box.hidden = !hint;

    if (!hint) {
        return;
    }

    const allowed = [],
        count = hint.cells.length;

    let paths = '';

    lanes(hint, (i, dir, lit) => {
        if (lit) {
            allowed.push(i + 1);
        }

        paths += `<path transform="translate(${24 * i} 0)" stroke="${
            lit ? '#ffc459' : '#7a8a9c'
        }" d="${strokes[dir]}"/>`;
    });

    const title = `${(allowed.length === 1 ? 'Полоса ' : 'Полосы ') + allowed.join(', ')} из ${
        count
    }, считая слева`;

    box.innerHTML = `<svg viewBox="0 0 ${
        count * 24
    } 24" fill="none" stroke-width="2.66" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${
        title
    }">${paths}</svg>`;
};

const icons = {};

export const createLaneDisplay = (ctx, hint, ink) => {
    const width = Math.min(2.123, 322 / (hint.cells.length * 24));
    ctx.save();
    ctx.translate(632 - width * hint.cells.length * 12, 217);
    ctx.scale(width, width);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.8;

    lanes(hint, (i, dir, lit) => {
        ctx.strokeStyle = lit ? ink : '#73818d';
        ctx.translate(i * 24, 0);
        ctx.stroke((icons[dir] ??= new Path2D(strokes[dir])));
        ctx.translate(-i * 24, 0);
    });

    ctx.restore();
};
