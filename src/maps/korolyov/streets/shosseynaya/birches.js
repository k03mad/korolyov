import {random} from '../../../../core/planar.js';

// autumn grove and reflections painted on the Ermolovoy side of the shop
export const drawBirches = ctx => {
    const noise = random(3826);
    const wash = ctx.createRadialGradient(361, 143, 12, 357, 155, 378);
    wash.addColorStop(0, '#e1ba7d');
    wash.addColorStop(0.43, '#818144');
    wash.addColorStop(1, '#293632');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 768, 256);

    const mark = (x, y, w, h, tone, a = 0) => {
        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.ellipse(x, y, w, h, a, 0, 2 * Math.PI);
        ctx.fill();
    };

    const dab = (x, y, size, colors) => {
        const shade = colors[Math.floor(noise() * colors.length)];
        mark(x, y, size * (0.6 + noise()), size * 0.55, shade, noise() - 0.5);
    };

    const shade = ['#202f2b', '#3e4734', '#536438', '#676634', '#434539'];
    const gold = ['#777533', '#8f913c', '#a18f38', '#c48b37', '#acb043', '#6b723c'];
    const bank = ['#999455', '#a19767', '#bb9950', '#615b3c', '#474339', '#7d9255'];

    ctx.globalAlpha = 0.76;

    for (let i = 0; i < 320; i++) {
        const x = noise() * 768;
        dab(x, 154 + noise() * 119, 24, noise() < 0.5 ? shade : bank);
    }

    // the width of the stream opens towards the observer
    for (let i = 0; i < 123; i++) {
        const x = 365 + Math.sin(i * 0.059) * 33;
        const w = i * 1.704 + 3.2;
        ctx.fillStyle = i < 21 ? '#545642' : '#68664c';
        ctx.fillRect(x - w, 148 + i, w * 2, 2);

        for (let j = 0; j < 21; j++) {
            const t = noise() * 2 - 1;
            const y = 148 + i;
            const colors = Math.abs(t) > 0.84 ? shade : bank;
            mark(x + w * t, y, 2 + noise() * 7, 0.84, colors[Math.floor(noise() * colors.length)]);
        }

        mark(x - w * 0.63, 148 + i, noise() * 9, 0.76, '#e2ced0');
        mark(x + w * 0.87, 148 + i, noise() * 12, 0.89, '#bab697');
    }

    const birch = (x, y, w) => {
        mark(x - w * 0.8, y + 1, w * 3.7, w * 0.34, '#384032', -0.125);
        const dx = noise() * 0.22 - 0.11;

        for (let t = 0; t < y; t += 2) {
            const u = x + dx * t + Math.sin(t * 0.076) * w * 0.073;
            const r = w * (1 - (0.36 * t) / y);
            ctx.fillStyle = '#48433a';
            ctx.fillRect(u - r * 0.59, y - t, r * 1.12, 3);
            ctx.fillStyle = t < 14 ? '#958564' : '#c4bca7';
            ctx.fillRect(u - r * 0.39, y - t, r * 0.81, 3);
            ctx.fillStyle = '#e7e2c6';
            ctx.fillRect(u - r * 0.26, y - t, r * 0.29, 3);

            if (noise() < 0.316) {
                ctx.fillStyle = '#433e3c';

                ctx.fillRect(
                    u + (noise() - 0.81) * w * 0.64,
                    y - t,
                    r * (0.18 + noise() * 0.38),
                    1 + noise() * 2,
                );
            }
        }

        for (let i = 0; i < 235; i++) {
            const a = noise() * 6.283;
            const r = Math.sqrt(noise());
            const u = Math.cos(a) * r * (38 + w * 2.83);
            const v = Math.sin(a) * r * 71;

            dab(
                x + dx * y + u,
                38 + v,
                1.3 + noise() * 4.1,
                noise() + v * 0.004 > 0.63 ? gold : shade,
            );
        }
    };

    for (let i = 0; i < 35; i++) {
        birch(noise() * 748, 123 + noise() * 19, 1 + noise() * 3);
    }

    ctx.globalAlpha = 0.94;

    for (const [x, y, w] of [
        [342, 140, 4],
        [418, 143, 5],
        [148, 144, 6],
        [439, 148, 5],
        [108, 148, 9],
        [48, 171, 13],
        [219, 164, 16],
        [677, 155, 11],
        [502, 184, 19],
    ]) {
        birch(x, y, w);
    }

    ctx.globalAlpha = 0.61;

    for (let i = 0; i < 570; i++) {
        const x = noise() * 768;
        const y = 139 + noise() * 122;

        if (Math.abs(x - 365) > 65 + (y - 143) * 1.69) {
            dab(x, y, 1 + noise() * 4, noise() < 0.27 ? gold : bank);
        }
    }

    ctx.globalAlpha = 1;
};
