import {ramp} from './bank-facade.js';
import {buildShopBay} from './shopfronts/arcade.js';
import {buildStoop, buildEntryLights} from './shopfronts/fixtures.js';

const iron = 0x8e_97_99;
const blue = 0x12_4b_9f;
const white = 0xe5_e4_dc;

// the mark is centred at the canvas origin on a 128 × 128 square
export const drawPostalEmblem = (ctx, background) => {
    ctx.save();
    ctx.fillStyle = '#f9faf7';

    for (const s of [-1, 1]) {
        ctx.save();
        ctx.scale(s, 1);

        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(6, -6 + i * 5);
            ctx.lineTo(55 - i * 3, -39 + i * 13);
            ctx.lineTo(48 - i * 3, -25 + i * 12);
            ctx.lineTo(10, 4 + i * 4);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillRect(6, -28, 6, 34);
        ctx.fillRect(8, -33, 17, 7);
        ctx.fillRect(12, -43, 9, 7);
        ctx.fillRect(0, 25, 5, 21);
        ctx.restore();
    }

    ctx.fillRect(-12, -7, 24, 32);
    ctx.fillStyle = background;
    ctx.fillRect(-7, -3, 14, 20);
    ctx.restore();
};

export const buildLetterBox = (builder, x, y, z, tint = blue) => {
    const {box, metal} = builder;
    box(metal, tint, x, y, z + 0.118, 0.564, 0.691, 0.322);
    box(metal, 0x24_3b_52, x, y + 0.237, z + 0.281, 0.436, 0.091, 0.053);
    box(metal, 0x31_33_36, x, y + 0.219, z + 0.315, 0.392, 0.052, 0.082);
    box(metal, tint, x, y + 0.306, z + 0.212, 0.617, 0.121, 0.386, 0, 0.137);
    builder.level(79);
    box(metal, white, x, y - 0.044, z + 0.286, 0.237, 0.13, 0.019);

    for (const s of [-1, 1]) {
        box(metal, tint, x + s * 0.051, y - 0.023, z + 0.3, 0.154, 0.013, 0.024, 0, 0, s * 0.508);
    }

    for (let i = 0; i < 3; i++) {
        box(metal, white, x, y - 0.146 - i * 0.026, z + 0.298, 0.273 - i * 0.04, 0.013, 0.014);
    }

    builder.level();
};

export const archedCap = (builder, x, z, w, y, d, tint = 0x35_39_42, h = 0.429) => {
    const {box, metal, rod} = builder;

    for (const side of [-1, 1]) {
        const u = x + side * (w * 0.5 - 0.098);
        rod(metal, tint, [u, y - 0.752, z], [u, y - 0.027, z + d * 0.846], 0.052);
        box(metal, tint, u, y, z + d * 0.5, 0.073, 0.072, d);
    }

    for (let i = 0; i < 10; i++) {
        const dx = w / 10;
        const a = dx * (i - 5);
        const b = a + dx;
        const hi = u => y + h * (1 - ((u * 2) / w) ** 2);
        const slope = Math.atan2(hi(b) - hi(a), dx);

        box(
            metal,
            tint,
            x + (a + b) * 0.5,
            (hi(a) + hi(b)) * 0.5,
            z + d * 0.5,
            dx / Math.cos(slope) + 0.025,
            0.087,
            d,
            0,
            0,
            slope,
        );
    }
};

export const lattice = (builder, x, y, z, w, h, color = iron, double = false) => {
    builder.level(123);
    const {box, metal} = builder;
    const n = Math.max(2, Math.round(w / 0.193));
    const dw = w / n;

    for (let i = 0; i <= n; i++) {
        box(metal, color, x + i * dw - w * 0.5, y, z, 0.029, h, 0.033);
    }

    for (const s of [-1, 1]) {
        box(metal, color, x, y + s * h * 0.341, z, w + 0.023, 0.039, 0.037);
    }

    if (double) {
        const row = h * 0.235;

        for (let i = 0; i < n; i++) {
            for (let r = -1; r <= 1; r++) {
                const u = x + (i + 0.5) * dw - w * 0.5,
                    v = y + row * r;

                const t = i % 2 ? dw : -dw;

                builder.rod(
                    metal,
                    color,
                    [u - t * 0.5, v - row * 0.5, z],
                    [u + t * 0.5, v + row * 0.5, z],
                    0.017,
                );
            }
        }
    }

    builder.level();
};

// малое отделение со стальной фермой, вывеской, ящиком и почтовым индексом
export const buildPostOfficePorch = (builder, x, z, y, number, sign, key = 0, side = -1) => {
    const {box, metal} = builder;

    buildShopBay(builder, x, z, 1.617, y, 2.788, {
        n: 2,
        id: 24,
        door: 0,
        leaves: 2,
        frame: white,
        sill: 0.032,
        transom: 2.156,
    });

    box(metal, 0xf6_c0_2f, x + 0.216, y + 1.443, z + 0.169, 0.13, 0.13, 0.031);

    buildStoop(
        builder,
        x,
        z,
        3.126,
        y,
        Math.round((y + 0.095) / 0.146),
        0.146,
        1.43,
        side === 1 ? 'left' : 'right',
    );

    if (y > 0.2) {
        ramp(builder, x + side * 1.497, z + 0.827, y, Math.max(3.796, y * 10.549), side);
    }

    const u = x - 1.618;
    buildLetterBox(builder, u, y + 1.097, z + 0.062);

    for (let i = 0; i < 2; i++) {
        const dx = u + 0.464 * i;
        box(metal, i ? blue : 0xa6_23_28, dx, y + 1.688, z + 0.085, 0.428, 0.534, 0.073);

        builder.panel(
            builder.letters(i ? number : 'ПОЧТА'),
            white,
            dx,
            y + 1.817,
            z + 0.14,
            0.349,
            0.087,
        );

        box(metal, white, dx, y + 1.599, z + 0.122, 0.396, 0.251, 0.023);
        builder.level(58);

        for (let j = 0; j < 5; j++) {
            box(metal, 0x50_54_5c, dx, y + 1.539 + j * 0.033, z + 0.145, 0.271, 0.012, 0.013);
        }

        builder.level();
    }

    box(metal, 0xaa_b3_b9, x, y + 2.921, z + 0.831, 4.223, 0.066, 1.727, 0, 0.076);

    for (let j = 0; j <= 6; j++) {
        box(metal, iron, x + (j - 3) * 0.661, y + 2.879, z + 0.83, 0.064, 0.089, 1.733, 0, 0.075);
    }

    for (const s of [-1, 1]) {
        const px = x + s * 1.456;
        box(metal, iron, px, y + 1.411, z + 1.536, 0.064, 2.844, 0.064);
        builder.rod(metal, iron, [px, y + 2.625, z], [px, y + 2.876, z + 0.77], 0.052);
    }

    box(metal, iron, x, y + 2.824, z + 1.619, 4.227, 0.089, 0.139);
    sign(key, x - 0.239, y + 3.073, z + 1.681, 2.976, 0.514);
    buildEntryLights(builder, x, y + 2.818, z + 0.728, 1.116, 1);
};
