// the centre panes have no small crossbars behind the tall window posters
export const buildSigmaWindows = builder => {
    const {box, metal, glass, panel} = builder;
    const frame = 0x68_3a_31;
    const white = 0xff_ff_ff;

    const window = (x, w, base = 1.032, finish = 4.109) => {
        const h = finish - base,
            y = base + h * 0.5;

        box(metal, frame, x, y, 0.158, w + 0.081, h + 0.084, 0.081);
        box(glass, 0x45_5f_71, x, y, 0.206, w, h, 0.066);

        for (const k of [-1, 1]) {
            for (const u of [w / 6, w / 2]) {
                box(metal, frame, x + k * u, y, 0.254, 0.078, h, 0.108);
            }

            for (const v of [-1, 1]) {
                box(metal, frame, x + (k * w) / 3, y + v * h * 0.25, 0.261, w / 3, 0.066, 0.098);
            }
        }

        for (const v of [-1, 0, 1]) {
            box(metal, frame, x, y + v * h * 0.5, 0.257, w + 0.081, 0.077, 0.102);
        }

        box(metal, 0xc3_be_b4, x, base - 0.061, 0.259, w + 0.231, 0.053, 0.329);
    };

    const tailoring = builder.graphic('sigma-tailoring', 160, 288, ctx => {
        ctx.fillStyle = '#bfc6c9';
        ctx.fillRect(0, 0, 160, 288);
        ctx.fillStyle = '#9b2c2d';
        ctx.font = 'bold 38px Arial';
        ctx.textAlign = 'center';

        for (const [i, l] of [...'АТЕЛЬЕ'].entries()) {
            ctx.fillText(l, 80, 48 + 41 * i);
        }
    });

    const corner = (x, w, isSouth = false) => {
        window(x, w);
        const width = w / 3 - 0.082;
        panel(tailoring, white, x, isSouth ? 1.802 : 3.341, 0.259, width, 1.454);

        if (!isSouth) {
            return;
        }

        const repair = builder.graphic('sigma-repair', 160, 288, ctx => {
            ctx.fillStyle = '#98a9b5';
            ctx.fillRect(0, 0, 160, 288);
            ctx.fillStyle = '#8d2b31';
            ctx.font = 'bold 36px Arial';
            ctx.textAlign = 'center';

            for (const [i, t] of ['РЕМОНТ', 'ОДЕЖДЫ'].entries()) {
                for (const [k, l] of [...t].entries()) {
                    ctx.fillText(l, 30 + 100 * i, 48 + 41 * k);
                }
            }
        });

        panel(repair, white, x, 3.341, 0.259, width, 1.454);
    };

    const main = sign => {
        for (const s of [-1, 1]) {
            window(s * 5.012, 2.834);

            // the two rows of white directory slats on the right are empty
            for (const [x, w, n] of [
                [2.745, 1.58, 8],
                [7.363, 1.664, 4],
            ]) {
                for (let j = 0; j < n; j++) {
                    box(metal, 0xef_ee_ea, x * s, 3.911 - j * 0.395, 0.229, w, 0.379, 0.135);
                }
            }
        }

        sign(1, -2.745, 3.516, 0.312, 1.544, 0.36, 0);
        sign(2, -2.745, 3.121, 0.312, 1.544, 0.36, 0);
        sign(3, -2.745, 1.146, 0.312, 1.544, 0.36, 0);
        sign(4, -7.363, 3.911, 0.312, 1.621, 0.358, 0);
        sign(5, -7.363, 2.726, 0.312, 1.621, 0.358, 0);
        sign(6, -10.177, 4.635, 0.339, 2.429, 0.374, 0);

        const office = builder.graphic('sigma-documents', 768, 136, ctx => {
            ctx.fillStyle = '#f6f5f1';
            ctx.fillRect(0, 0, 768, 136);
            ctx.fillStyle = '#694230';
            ctx.textAlign = 'right';
            ctx.font = 'bold 35px Arial';
            ctx.fillText('мои', 656, 65);
            ctx.font = '35px Arial';
            ctx.fillText('документы', 656, 97);
            ctx.fillStyle = '#bc4e23';
            ctx.beginPath();
            ctx.moveTo(668, 61);
            ctx.lineTo(701, 29);
            ctx.lineTo(733, 29);
            ctx.lineTo(733, 84);
            ctx.lineTo(701, 112);
            ctx.lineTo(701, 61);
            ctx.fill();
        });

        box(metal, frame, -16.571, 4.889, 0.213, 4.974, 1.011, 0.141);
        panel(office, white, -16.571, 4.889, 0.301, 4.91, 0.956);

        const paper = builder.graphic('sigma-kanz', 232, 322, ctx => {
            ctx.fillStyle = '#b33039';
            ctx.fillRect(0, 0, 232, 322);
            ctx.fillStyle = '#f9f2e7';
            ctx.fillRect(7, 51, 218, 191);
            ctx.fillRect(7, 267, 218, 45);
            ctx.font = 'bold 30px Georgia';
            ctx.textAlign = 'center';
            ctx.fillText('КанцПарк', 116, 36, 202);
            ctx.fillStyle = '#373248';
            ctx.font = 'bold 24px Arial';

            for (const [j, t] of ['ТОВАРЫ ДЛЯ', 'ОФИСА, УЧЁБЫ', 'И ТВОРЧЕСТВА'].entries()) {
                ctx.fillText(t, 116, 117 + j * 32, 197);
            }
        });

        panel(paper, white, -10.177, 3.506, 0.283, 1.141, 1.567);

        const hobby = builder.graphic('sigma-arts', 192, 324, ctx => {
            ctx.fillStyle = '#ad3639';
            ctx.fillRect(0, 0, 192, 324);
            ctx.fillStyle = '#f6e5dc';
            ctx.font = '25px Arial';
            ctx.textAlign = 'center';

            for (const [j, t] of [
                'Товары для',
                'творчества',
                'и рукоделия',
                '',
                'Курсы и',
                'мастер-классы',
            ].entries()) {
                ctx.fillText(t, 96, 44 + j * 44, 177);
            }
        });

        panel(hobby, white, 5.012, 3.34, 0.255, 0.852, 1.445);

        const cuts = builder.graphic('sigma-cuts', 222, 152, ctx => {
            ctx.fillStyle = '#243345';
            ctx.fillRect(0, 0, 222, 152);
            ctx.fillStyle = '#a4b7ca';
            ctx.font = '900 42px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('МУЖСКИЕ', 111, 63, 193);
            ctx.fillText('СТРИЖКИ', 111, 111, 193);
        });

        panel(cuts, white, 4.067, 3.724, 0.255, 0.849, 0.681);
        panel(builder.letters('кофе'), 0xd5_ee_ff, -5.957, 2.264, 0.268, 0.335, 0.106);
        panel(builder.letters('с собой'), 0xf8_d4_63, -5.957, 2.136, 0.27, 0.439, 0.104);
    };

    return {window, corner, main};
};
