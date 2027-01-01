const two = n => String(n).padStart(2, '0');

export const buildDepartureBoard = (builder, id, x, z, y) => {
    const {w, box, panel} = builder;
    const screen = builder.graphic(`suburb${id}`, 512, 152, null, true);
    const ctx = screen.map.image.getContext('2d');
    box(builder.metal, 0x35_36_40, x, y, z, 4.417, 1.396, 0.251);
    panel(screen, 0xf5_eb_d4, x, y, z + 0.136, 4.254, 1.255);

    if (id === 6 || id === 0) {
        panel(screen, 0xf5_eb_d4, x, y, z - 0.136, 4.254, 1.255, Math.PI);
    }

    const tick = t => {
        if (screen.userData.last === Math.floor(t)) {
            return;
        }

        screen.userData.last = Math.floor(t);
        const arrivals = w.arrivals(id, t);
        ctx.fillStyle = '#100f0f';
        ctx.fillRect(0, 0, 512, 152);
        ctx.fillStyle = '#293335';
        ctx.fillRect(0, 0, 512, 38);
        ctx.fillStyle = '#fff9e4';
        ctx.font = 'bold 23px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('НАПРАВЛЕНИЕ', 10, 27);

        ctx.fillText(
            id === 6 && arrivals[0].boarding ? 'ОТПРАВЛЕНИЕ' : 'ПРИБЫТИЕ',
            id === 6 ? 342 : 359,
            27,
            161,
        );

        for (const [i, {boarding, seconds, label}] of arrivals.entries()) {
            const color = boarding ? '#a7ffa0' : '#ffb545';
            ctx.fillStyle = id === 1 ? '#ff8427' : color;
            ctx.font = 'bold 43px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(label, 11, 85 + 53 * i);
            ctx.textAlign = 'right';

            if (boarding) {
                ctx.fillText('ПОСАДКА', 499, 85 + 53 * i, 241);
            } else {
                const time = `${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`;
                ctx.font = 'bold 49px Menlo,monospace';
                ctx.fillText(time, 500, 85 + 53 * i);
            }
        }

        if (id === 6) {
            const {boarding, seconds} = arrivals[0];
            ctx.fillStyle = '#a0c9d4';
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'left';
            ctx.fillText('ПЛАТФОРМА 3', 11, 134);
            ctx.textAlign = 'right';

            if (boarding) {
                ctx.fillText(
                    `ОТПР. ${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`,
                    500,
                    134,
                );
            } else {
                ctx.fillText('ЯРОСЛАВСКИЙ', 500, 134);
            }
        }

        ctx.fillStyle = 'rgba(37,13,0,.34)';

        for (let i = 40; i < 152; i += 4) {
            ctx.fillRect(0, i, 512, 1);
        }

        screen.map.needsUpdate = true;
    };

    tick(0);
    return tick;
};

export const createTicketWindowGraphic = builder =>
    builder.graphic('arcade', 353, 493, (ctx, b, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#1c2a33');
        gradient.addColorStop(0.31, '#454e52');
        gradient.addColorStop(0.62, '#1c2633');
        gradient.addColorStop(1, '#858076');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, b, h);
        ctx.fillStyle = '#101b21';
        ctx.fillRect(19, 81, b - 38, 312);
        ctx.fillStyle = '#84908e';

        for (let i = 0; i < 5; i++) {
            const n = 1 - 0.153 * i,
                offset = 1 - n;

            ctx.fillRect(b * 0.5 - 98 * n, 16 + 233 * offset, 201 * n, 2 + 9 * n);

            for (const s of [-1, 1]) {
                ctx.fillRect(172 + 145 * n * s, 33 + 205 * offset, 3 * n, h * n * 0.675);
            }
        }

        ctx.fillStyle = '#545e61';

        for (const u of [0, 1, 2, 3]) {
            ctx.fillRect(49 + 73 * u, 253, 47, 83);
        }

        ctx.fillStyle = '#c2bb95';
        ctx.fillRect(45, 253, 264, 7);

        for (let i = 0; i < 45; i++) {
            ctx.fillStyle = 'rgba(255,230,200,.081)';
            ctx.fillRect(i * 8, 413 + 32 * Math.sin((i + 1) * 1.319), 7, 104);
        }

        ctx.fillStyle = 'rgba(125,170,208,.132)';
        ctx.fillRect(0, 0, b, h);
    });
