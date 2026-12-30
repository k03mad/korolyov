import {stores} from '../../shops/catalog.js';
import {drawChainSign} from '../../shops/chain-signs.js';

// many independent signs share a single texture and one draw for the whole block
export const buildStoreStrips = (builder, key, types) => {
    const cell = 768;
    const rows = Math.ceil(types.length / 3);
    const height = 136;

    const ink = builder.graphic(`shops-${key}`, cell * 3, height * rows, ctx => {
        types.forEach((type, i) => {
            ctx.save();
            ctx.translate((i % 3) * cell, Math.floor(i / 3) * height);

            if (typeof type === 'string') {
                ctx.scale(cell / 512, height / 90);
                drawChainSign(ctx, stores[type]);
                ctx.restore();
                return;
            }

            const [title, bg, fg, sub = '', font = '900 96px Arial', feature = 0] = type;
            ctx.fillStyle = `#${bg}`;
            ctx.fillRect(0, 0, cell, height);
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, 'rgba(250,248,241,.18)');
            grad.addColorStop(0.446, 'rgba(239,234,225,.03)');
            grad.addColorStop(1, 'rgba(26,17,14,.15)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, cell, height);
            const x = cell * 0.5 + (feature ? 61 : 0);
            const max = cell - (feature ? 202 : 83);
            ctx.fillStyle = `#${fg}`;
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';

            if (feature) {
                feature(ctx, cell, height);
            }

            ctx.save();
            ctx.font = font;
            ctx.shadowColor = 'rgba(0,0,0,.52)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 3;

            if (sub) {
                ctx.translate(x, 54);
                ctx.scale(1, 0.793);
                ctx.fillText(title, 0, 0, max);
                ctx.restore();
                ctx.font = 'bold 30px Arial';
                ctx.fillText(sub, x, 107, max * 0.83);
            } else {
                ctx.fillText(title, x, 74, max);
                ctx.restore();
            }

            ctx.restore();
        });
    });

    const sign = (i, x, y, z, w, h, body = 0.124) => {
        const a = ((i % 3) + 0.004) / 3,
            b = (Math.floor(i / 3) + 0.014) / rows;

        const u = a + 0.992 / 3,
            v = b + 0.972 / rows;

        const l = x - w * 0.5;
        const r = x + w * 0.5;
        const d = y - h * 0.5;
        const t = y + h * 0.5;

        if (body > 0) {
            builder.box(
                builder.metal,
                0x55_4f_4b,
                x,
                y,
                z - (body + 0.025) * 0.5,
                w + 0.026,
                h + 0.021,
                body,
            );
        }

        builder.skin(ink, 0xff_ff_ff, [
            [
                [l, d, z, a, 1 - v],
                [r, d, z, u, 1 - v],
            ],
            [
                [l, t, z, a, 1 - b],
                [r, t, z, u, 1 - b],
            ],
        ]);
    };

    sign.curve = (i, path, y, h) => {
        const a = ((i % 3) + 0.004) / 3,
            b = (Math.floor(i / 3) + 0.014) / rows;

        const row = t =>
            path.map(([x, z], k) => [
                x,
                y + (t - 0.5) * h,
                z,
                a + (k * 0.992) / (path.length - 1) / 3,
                1 - b - ((1 - t) * 0.972) / rows,
            ]);

        builder.skin(ink, 0xff_ff_ff, [row(0), row(1)]);
    };

    return sign;
};

export const buildRecessedEntry = (
    builder,
    x,
    y,
    z,
    width = 1.583,
    h = 2.337,
    tint = 0xe6_e1_d7,
    leaves = 2,
) => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        box(metal, tint, x + s * width * 0.5, y + h * 0.5, z, 0.091, h + 0.05, 0.143);
        box(metal, tint, x, y + (s > 0 ? h : 0.04), z, width + 0.082, 0.086, 0.151);
    }

    for (let i = 0; i < leaves; i++) {
        const u = x + width * ((i + 0.5) / leaves - 0.5);
        const span = width / leaves;
        box(metal, tint, u, y + 0.204, z, span - 0.039, 0.344, 0.111);

        for (const s of [-1, 1]) {
            box(metal, tint, u + s * (span * 0.5 - 0.027), y + h * 0.5, z + 0.023, 0.051, h, 0.097);
        }

        const v = u + (i === 0 ? 1 : -1) * (span * 0.5 - 0.143);
        box(matte, 0x34_2f_2b, v, y + 1.141, z + 0.197, 0.042, 0.664, 0.046);

        for (const dir of [-1, 1]) {
            box(metal, 0x63_5c_51, v, y + 1.141 + dir * 0.307, z + 0.139, 0.041, 0.046, 0.169);
        }

        builder.orb(builder.lamp, 0xff_cf_33, u, y + h * 0.614, z + 0.078, 0.061, 0.061, 0.007, 8);

        if (i || leaves > 1) {
            continue;
        }

        box(matte, 0xf3_ee_eb, u, y + 0.93, z + 0.081, 0.219, 0.31, 0.033);

        for (let j = 0; j < 4; j++) {
            box(metal, 0x50_62_73, u, y + 1.008 - j * 0.044, z + 0.101, 0.138, 0.019, 0.011);
        }
    }
};
