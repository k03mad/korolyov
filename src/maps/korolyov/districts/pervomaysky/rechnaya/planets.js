import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

const {PI} = Math;
const black = '#272531';

const planet = (ctx, x, y, r, tone, shade, wink = false) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r, r);
    ctx.lineWidth = 0.048;
    ctx.strokeStyle = black;
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, 2 * PI);
    ctx.fill();
    ctx.stroke();
    ctx.clip();
    ctx.fillStyle = shade;

    if (wink) {
        for (const [a, b, w, h] of [
            [-0.44, -0.767, 0.458, 0.191],
            [-0.608, -0.481, 0.227, 0.238],
            [0.583, -0.404, 0.648, 0.407],
            [0.291, 0.012, 0.236, 0.285],
            [0.513, 0.42, 0.362, 0.301],
            [-0.78, 0.364, 0.291, 0.421],
        ]) {
            ctx.beginPath();
            ctx.ellipse(a, b, w, h, 0.48, 0, PI * 2);
            ctx.fill();
        }
    } else {
        for (let i = 0; i < 16; i++) {
            const t = (PI * i) / 8;
            ctx.beginPath();

            ctx.arc(
                1.134 * Math.cos(t),
                1.134 * Math.sin(t),
                0.283 + Math.cos(1.368 * i) * 0.103,
                0,
                2 * PI,
            );

            ctx.fill();
        }
    }

    ctx.lineWidth = 0.043;
    ctx.lineCap = 'round';
    ctx.fillStyle = black;

    for (const s of [-1, 1]) {
        ctx.beginPath();

        if (s < 0 && wink) {
            ctx.moveTo(-0.541, -0.187);
            ctx.quadraticCurveTo(-0.323, -0.34, -0.216, -0.121);
            ctx.stroke();
        } else {
            ctx.ellipse(s * 0.336, -0.202, 0.047, 0.122, 0, 0, 2 * PI);
            ctx.fill();
        }
    }

    ctx.beginPath();
    ctx.arc(0, 0.096, 0.241, 0.124, PI - 0.124);
    ctx.stroke();
    ctx.restore();
};

const paintPlanets = (ctx, w, h, end) => {
    ctx.scale(w / (end ? 657 : 1120), h / 450);
    ctx.fillStyle = '#ebeae5';
    ctx.fillRect(0, 0, 1121, 451);

    const label = (title, x, y, size, color) => {
        ctx.fillStyle = color;
        ctx.font = `italic bold ${size}px Arial`;
        ctx.fillText(title, x, y);
    };

    const orbit = (x, y, j) => {
        ctx.strokeStyle = black;
        ctx.beginPath();
        ctx.lineWidth = 2.471;
        ctx.setLineDash([12, 7]);
        ctx.moveTo(x, 0);
        ctx.quadraticCurveTo(x + j, 56, x + j, y);
        ctx.stroke();
        ctx.setLineDash([]);
    };

    if (end) {
        planet(ctx, 298, 194, 128, '#f98b35', '#b4a1db');
        ctx.fillStyle = '#be9a65';
        ctx.beginPath();
        ctx.ellipse(298, 205, 166, 10, -0.087, 0, 2 * PI);
        ctx.fill();
        label('Сатурн', 444, 199, 39, '#636789');
        orbit(126, 97, 32);
    } else {
        orbit(351, 182, -16);
        orbit(823, 86, -32);
        planet(ctx, 309, 306, 124, '#ef764e', '#ffca55');
        planet(ctx, 711, 219, 129, '#46a7d8', '#7cba7a', true);
        planet(ctx, 932, 95, 52, '#a5a9ae', '#858792', true);
        label('Марс', 454, 378, 52, '#bc4a39');
        label('228', 387, 106, 43, black);
        label('000 000 км', 370, 137, 19, black);
        label('Земля', 849, 243, 48, '#467957');
        label('150', 677, 388, 41, black);
        label('000 000 км', 656, 413, 19, black);
        label('Луна', 1003, 152, 31, '#706d7b');

        for (const [x, y, r] of [
            [507, 262, 23],
            [11, 294, 17],
            [95, 309, 14],
            [539, 309, 19],
            [507, 172, 18],
            [1092, 282, 16],
        ]) {
            ctx.fillStyle = '#878b91';
            ctx.strokeStyle = black;
            ctx.lineWidth = 3.102;
            ctx.beginPath();
            ctx.ellipse(x, y, r * 0.913, r * 1.244, -0.514, 0, 2 * PI);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = black;
            ctx.fillRect(x - 6, y - 3, 4, 4);
            ctx.fillRect(x + 4, y - 8, 3, 7);
        }
    }

    ctx.fillStyle = 'rgba(77,59,59,.145)';

    for (let i = 0; i < 48; i++) {
        ctx.fillRect(0, i * 9.5, 1120, 0.924);

        for (let j = 0; j < 35; j++) {
            ctx.fillRect(34 * j + 17 * (i % 2), i * 9.5, 0.772, 9.5);
        }
    }
};

export const buildPlanetSubstation = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, 4.633, 0xe1_df_d7, (i, w) => {
        box(builder.concrete, 0x73_70_6a, 0, 0.181, 0.139, w + 0.082, 0.913, 0.238);

        if (i === 3 || i === 0) {
            const end = i === 0;

            const mural = builder.graphic(
                `planets-${i}`,
                end ? 728 : 1152,
                509,
                (ctx, width, height) => paintPlanets(ctx, width, height, end),
            );

            builder.panel(mural, 0xff_ff_ff, 0, 2.553, 0.064, w, 4.094);

            if (end) {
                for (const s of [-1, 1]) {
                    box(metal, 0xd1_ce_c4, s * 1.746, 1.176, 0.321, 2.172, 0.976, 0.148, 0, 0.617);
                }
            } else {
                box(metal, 0xe4_dd_cc, -4.062, 2.023, 0.165, 1.786, 2.689, 0.182);

                for (const y of [0.942, 3.376]) {
                    box(metal, 0x92_58_47, -4.046, y, 0.357, 2.039, 0.573, 0.11, 0, 0.714);
                }

                box(metal, 0x99_58_41, 0, 0.393, 0.436, w, 0.411, 1.244);
            }
        } else {
            buildElevation(builder, {
                w,
                base: 0.385,
                h: 4.214,
                z: 0.061,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xdf_dc_d3,
            });

            if (i === 1) {
                for (const x of [-3.479, 0, 3.479]) {
                    box(metal, 0x74_6e_66, x, 1.651, 0.151, 2.926, 2.916, 0.082);
                }
            }
        }

        box(metal, 0x55_4d_49, 0, 4.648, 0.088, w + 0.177, 0.121, 0.211);
    });
};
