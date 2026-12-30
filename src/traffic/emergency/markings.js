import {drawPath} from '../../engine/canvas.js';
import {createCanvasTexture, standard} from '../../engine/geometry/primitives.js';

const {PI} = Math;
const red = '#ca1f28';
const blue = '#16386e';
const white = '#fffcfb';

// one sheet of lettering for the medical van and tanker
export const createEmergencyMarkings = () => {
    const stamps = {};

    const map = createCanvasTexture(1024, 1024, ctx => {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const tile = (name, x, y, width, height, draw) => {
            stamps[name] = [x / 1024, 1 - (y + height) / 1024, (x + width) / 1024, 1 - y / 1024];
            ctx.save();
            ctx.translate(x, y);
            ctx.beginPath();
            ctx.rect(0, 0, width, height);
            ctx.clip();
            draw(width, height);
            ctx.restore();
        };

        const word = (text, w, h, size, color, x = 0.5, y = 0.52) => {
            ctx.fillStyle = color;
            ctx.font = `900 ${size}px Arial`;
            ctx.fillText(text, w * x, h * y, w * 0.986);
        };

        const disk = (r, tint) => {
            ctx.fillStyle = tint;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, 2 * PI);
            ctx.fill();
        };

        const cross = () => {
            ctx.fillStyle = red;
            ctx.fillRect(-21, -63, 42, 126);
            ctx.fillRect(-63, -21, 126, 42);
        };

        tile('medical', 0, 0, 256, 256, () => {
            ctx.translate(128, 128);
            disk(126, blue);
            disk(93, white);
            cross();
            ctx.fillStyle = white;
            ctx.font = 'bold 21px Arial';
            const text = 'МОСКОВСКАЯ • ОБЛАСТНАЯ • СКОРАЯ • ПОМОЩЬ • ';

            for (const letter of text) {
                ctx.fillText(letter, 0, -109);
                ctx.rotate((PI * 2) / text.length);
            }
        });

        tile('cross', 258, 0, 128, 128, () => {
            ctx.translate(64, 64);
            cross();
        });

        tile('call', 392, 0, 632, 218, (w, h) => {
            ctx.translate(106, 108);
            disk(104, red);

            drawPath(
                ctx,
                'M-51 -72 Q-90 -55 -48 14 Q-6 78 46 65 L75 39 L32 9 L12 30 Q-13 18 -34 -19 L-11 -38 L-43 -73 Z',
                white,
            );

            ctx.translate(-106, -108);
            word('112', 408, h, 250, red, 1.022, 0.543);
        });

        for (const [i, t] of ['СКОРАЯ', 'МЕДИЦИНСКАЯ', 'ПОМОЩЬ'].entries()) {
            tile(`med${i}`, 0, 259 + i * 88, 542, 84, (w, h) => word(t, w, h, 92, white));
        }

        tile('red', 553, 226, 468, 133, (w, h) => word('СКОРАЯ', w, h, 139, red));
        tile('city', 553, 361, 468, 111, (w, h) => word('КОРОЛЁВ', w, h, 109, red));
        tile('number', 553, 479, 252, 205, (w, h) => word('80', w, h, 252, red));

        tile('logo', 810, 479, 212, 205, (w, h) => {
            ctx.translate(w * 0.5, h * 0.5);
            disk(101, blue);

            const ray = new Path2D('M18 45 L0 94 L-18 45 L0 37Z');

            for (let i = 0; i < 8; i++) {
                ctx.rotate(PI / 4);
                drawPath(ctx, ray, white);
            }

            disk(57, '#e67018');
            drawPath(ctx, 'M0 -46 L41 24 L-41 24Z', white);
            drawPath(ctx, 'M0 -33 L31 19 L-31 19Z', blue);
        });

        tile('tank', 0, 532, 542, 120, (w, h) => word('АЦ 6,3-40', w, h, 129, white));
        tile('line', 0, 662, 537, 79, (w, h) => word('ТЕЛЕФОН 01, 101, 112', w, h, 83, red));
        tile('service', 0, 746, 761, 104, (w, h) => word('МЧС РОССИИ', w, h, 112, white));
        tile('make', 772, 723, 248, 81, (w, h) => word('КАМАЗ', w, h, 79, '#d7dcde'));

        for (const i of [0, 1]) {
            tile(`plate${i}`, i * 510 + 1, 869, 501, 113, (w, h) => {
                ctx.fillStyle = '#192532';
                ctx.fillRect(0, 0, w, h);
                ctx.fillStyle = white;
                ctx.fillRect(6, 5, w - 12, h - 10);
                const black = '#13181d';
                ctx.fillStyle = black;
                ctx.fillRect(372, 0, 5, h);
                word(i ? 'Р 080 СТ' : 'М 112 КА', 331, h, 88, black, 0.575, 0.548);
                word(i ? '50' : '750', 110, h, 61, black, 3.951, 0.372);
                word('RUS', 84, h, 25, black, 4.87, 0.781);
                ctx.fillStyle = '#1966aa';
                ctx.fillRect(446, 87, 36, 7);
                ctx.fillStyle = red;
                ctx.fillRect(446, 94, 36, 7);
            });
        }
    });

    map.anisotropy = 4;
    const mat = standard(0xff_ff_ff, 0.083, 0.46, {map, alphaTest: 0.427});
    mat.userData.shadow = false;

    return {
        mat,
        label: (builder, key, x, y, z, width, height, a = 0, tilt = 0) => {
            const [u, v, r, t] = stamps[key];

            builder.pose(
                x,
                y,
                z,
                a,
                () => {
                    const dx = width * 0.5,
                        dy = height * 0.5;

                    builder.skin(mat, 0xff_ff_ff, [
                        [
                            [-dx, -dy, 0, u, v],
                            [dx, -dy, 0, r, v],
                        ],
                        [
                            [-dx, dy, 0, u, t],
                            [dx, dy, 0, r, t],
                        ],
                    ]);
                },
                1,
                tilt,
            );
        },
    };
};
