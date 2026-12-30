import {random} from '../../../../core/planar.js';

// bronze disk as seen from the circle, with a relief map on a recessed graticule
export const buildSpaceMedallion = builder => {
    const skin = builder.graphic('zero-kilometre', 1024, 1024, (ctx, w, h) => {
        const tau = Math.PI * 2;
        const rnd = random(658_489);
        ctx.translate(w * 0.5, h * 0.5);
        const copper = '#cda37b';
        const gold = '#e2bc8e';
        const dark = '#402f25';
        const outline = '#695042';

        const arc = (x, y, r, fill, stroke, width = 1) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, tau);

            if (fill) {
                ctx.fillStyle = fill;
                ctx.fill();
            }

            if (stroke) {
                ctx.strokeStyle = stroke;
                ctx.lineWidth = width;
                ctx.stroke();
            }
        };

        const relief = (s, x, y, sz, align = 'center', family = 'Arial') => {
            ctx.font = `bold ${sz}px ${family}`;
            ctx.textAlign = align;

            for (const [dx, dy, color] of [
                [2, 3, dark],
                [-1, -1, '#ffdea8'],
                [0, 0, gold],
            ]) {
                ctx.fillStyle = color;
                ctx.fillText(s, x + dx, y + dy);
            }
        };

        const circular = (s, r, start, size, extent) => {
            for (let i = 0; i < s.length; i++) {
                ctx.save();
                ctx.rotate(start + (extent * i) / s.length);
                relief(s[i], 0, -r, size);
                ctx.restore();
            }
        };

        const tone = ctx.createRadialGradient(-124, -169, 42, 21, 32, 552);
        tone.addColorStop(0, '#84634c');
        tone.addColorStop(0.83, '#574436');
        tone.addColorStop(1, '#372e26');
        arc(0, 0, 510, tone, copper, 4);

        for (const radius of [501, 451, 443, 394, 382]) {
            arc(2, 3, radius, null, '#342721', 7);
            arc(0, 0, radius, null, copper, 4.6);
        }

        circular(
            'КОСМОС НАЧИНАЕТСЯ ЗДЕСЬ  •  РАКЕТНО-КОСМИЧЕСКАЯ КОРПОРАЦИЯ «ЭНЕРГИЯ» ИМЕНИ С. П. КОРОЛЁВА  •  ',
            465,
            -0.798,
            34,
            tau,
        );

        for (let i = 0; i < 240; i++) {
            ctx.rotate(tau / 240);
            ctx.fillStyle = i % 5 ? copper : gold;
            ctx.fillRect(-1.5, -438, 3, i % 5 ? 18 : 32);
        }

        for (const [i, t] of ['С', 'В', 'Ю', 'З'].entries()) {
            ctx.save();
            ctx.rotate((tau * i) / 4);
            arc(0, -418, 30, tone, copper, 4);
            relief(t, 0, -404, 36);
            ctx.restore();
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, 378, 0, tau);
        ctx.clip();

        const trace = (draw, col = copper) => {
            for (const n of [1, 0]) {
                ctx.save();
                ctx.translate(n * 2, n * 3);
                ctx.beginPath();
                draw();
                ctx.lineWidth = n ? 6 : 3.1;
                ctx.strokeStyle = n ? dark : col;
                ctx.stroke();
                ctx.restore();
            }
        };

        for (let i = -6; i <= 6; i++) {
            trace(() => {
                ctx.moveTo(6, -382);
                ctx.bezierCurveTo(i * 132, -180, i * 69, 259, i * 31, 404);
            });

            trace(() => {
                ctx.moveTo(-422, i * 64 - 126);
                ctx.quadraticCurveTo(0, i * 71 + 137, 422, i * 64 - 126);
            });
        }

        const contour = [
            [21, -292],
            [55, -279],
            [96, -288],
            [136, -271],
            [177, -277],
            [179, -302],
            [287, -289],
            [302, -247],
            [334, -242],
            [379, -192],
            [368, -181],
            [319, -170],
            [289, -123],
            [297, -98],
            [321, -117],
            [341, -136],
            [330, -76],
            [278, -43],
            [284, 7],
            [254, 34],
            [261, 73],
            [206, 145],
            [167, 168],
            [131, 149],
            [126, 187],
            [155, 249],
            [139, 266],
            [99, 185],
            [78, 167],
            [58, 137],
            [28, 144],
            [-12, 192],
            [-34, 218],
            [-62, 209],
            [-82, 120],
            [-103, 81],
            [-133, 110],
            [-127, 149],
            [-191, 190],
            [-221, 168],
            [-206, 132],
            [-263, 161],
            [-283, 207],
            [-329, 206],
            [-387, 144],
            [-378, 54],
            [-319, 9],
            [-353, -21],
            [-354, -62],
            [-298, -52],
            [-316, -123],
            [-276, -153],
            [-273, -194],
            [-221, -212],
            [-195, -291],
            [-166, -238],
            [-139, -267],
            [-134, -228],
            [-117, -197],
            [-56, -221],
            [-16, -247],
        ];

        ctx.shadowColor = '#210d06';
        ctx.shadowOffsetY = 6;
        ctx.shadowBlur = 5;
        ctx.fillStyle = '#be926d';
        ctx.beginPath();

        for (const [x, y] of contour) {
            ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.strokeStyle = gold;
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.lineWidth = 4;

        for (const [x, y, title] of [
            [-98, -203, 'ПЛЕСЕЦК'],
            [11, -10, 'БАЙКОНУР'],
            [241, -81, 'ВОСТОЧНЫЙ'],
        ]) {
            ctx.beginPath();
            ctx.moveTo(-138, -102);
            ctx.lineTo(x, y);
            ctx.strokeStyle = outline;
            ctx.stroke();
            arc(x, y, 9, dark, gold, 3);
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'left';
            ctx.fillStyle = dark;
            ctx.fillText(title, x + 11, y + 17);
        }

        ctx.fillStyle = '#3e2e22';
        ctx.beginPath();

        for (let i = 0; i < 10; i++) {
            const r = i % 2 ? 13 : 32;
            ctx.lineTo(-138 + r * Math.sin((i * tau) / 10), -102 - r * Math.cos((i * tau) / 10));
        }

        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = gold;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = '900 29px Arial';

        for (const [i, s] of ['г. КОРОЛЁВ', 'НУЛЕВОЙ', 'КИЛОМЕТР'].entries()) {
            ctx.fillStyle = gold;
            ctx.fillText(s, -176, -23 + i * 39);
            ctx.fillStyle = dark;
            ctx.fillText(s, -178, -26 + i * 39);
        }

        ctx.restore();

        for (let i = 0; i < 46_517; i++) {
            const x = rnd() * 1024 - 512,
                y = rnd() * 1024 - 512;

            ctx.fillStyle = rnd() > 0.444 ? '#42231620' : '#f8e1c32b';
            ctx.fillRect(x, y, 1 + rnd() * 3, 1.4 + rnd() * 2.6);
        }
    });

    const width = 1.177;
    builder.drum(builder.metal, 0x4c_3b_32, 0, -0.041, 0, width * 0.524, 0.128, width * 0.521, 64);
    builder.drum(builder.metal, 0xa2_7b_56, 0, 0.026, 0, width * 0.501, 0.014, width * 0.501, 64);

    const rim = Array.from({length: 65}, (_, j) => {
        const a = (2 * Math.PI * j) / 64,
            c = Math.cos(a),
            s = Math.sin(a);

        return [width * 0.491 * c, 0.035, width * 0.491 * s, 0.5 + 0.49 * c, 0.5 - 0.49 * s];
    });

    builder.skin(skin, 0xff_fc_f8, [rim.map(() => [0, 0.035, 0, 0.5, 0.5]), rim]);
};
