// painted glass ornaments and thin black outlines cross the joints in the brickwork
export const buildLanterns = (builder, east) => {
    const image = builder.graphic(
        east ? 'sadovaya-lanterns-east' : 'sadovaya-lanterns-north',
        1024,
        512,
        (ctx, w, h) => {
            const ink = '#332e2b';

            const area = (x, y, u, v, t) => {
                ctx.fillStyle = t;
                ctx.fillRect(x, y, u - x, v - y);
                ctx.strokeStyle = ink;
                ctx.lineWidth = 4;
                ctx.strokeRect(x, y, u - x, v - y);
            };

            const stripe = east ? 504 : 719;

            for (const x of [68, 184, 329, stripe, 728, 864, 988]) {
                area(x, -8, x + 0.361, h + 11, ink);
            }

            for (const y of [92, 177, 351, 452]) {
                area(-3, y, w + 3, y + 1, ink);
            }

            area(66, 351, 184, 452, east ? '#4080ac' : '#c9493f');
            area(329, 92, stripe, 177, '#5d97ac');
            area(729, 177, 864, 351, east ? '#c9493f' : '#bd4433');
            area(184, 177, 329, 351, '#e1d8b8ba');
            area(864, 351, 989, 452, '#416998');

            const bauble = (x, y, colour, scale) => {
                ctx.save();
                ctx.translate(x, y);
                ctx.scale(scale, scale);
                ctx.lineWidth = 4;
                ctx.strokeStyle = '#4b4d4a';
                ctx.beginPath();
                ctx.moveTo(0, -201);
                ctx.lineTo(0, -96);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(0, -112);
                ctx.bezierCurveTo(13, -52, 98, -31, 56, 41);
                ctx.quadraticCurveTo(15, 77, 0, 133);
                ctx.bezierCurveTo(-15, 69, -132, 58, -43, -54);
                ctx.closePath();
                ctx.fillStyle = colour;
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#ffdc7f';
                ctx.fillRect(-57, -6, 114, 12);
                ctx.fillRect(-13, -108, 26, 32);
                ctx.restore();
            };

            bauble(250, 281, east ? '#58a1cc' : '#67a274', 0.827);

            if (east) {
                bauble(771, 291, '#bd3c4c', 1.17);
                bauble(421, 292, '#966944', 0.753);
            } else {
                bauble(592, 274, '#1c5e85', 1.158);
            }
        },
        true,
    );

    builder.panel(image, 0xff_ff_ff, 0, 1.671, 0.043, east ? 6.821 : 5.885, 3.184);
};

export const buildPaintedLeaves = builder => {
    const ornament = builder.graphic(
        'sadovaya-leaves',
        512,
        374,
        ctx => {
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#32353d';
            ctx.beginPath();
            ctx.moveTo(97, 320);
            ctx.bezierCurveTo(101, 211, 37, 266, 96, 157);
            ctx.bezierCurveTo(113, 131, 115, 74, 134, 142);
            ctx.bezierCurveTo(159, 175, 177, 236, 97, 320);
            ctx.fillStyle = '#85a647';
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(110, 292);
            ctx.quadraticCurveTo(84, 342, 17, 367);
            ctx.stroke();
            const gradient = ctx.createLinearGradient(360, 51, 400, 351);
            gradient.addColorStop(0, '#2c6190');
            gradient.addColorStop(1, '#bcc6b9');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(386, 38);
            ctx.bezierCurveTo(391, 153, 507, 154, 387, 338);
            ctx.bezierCurveTo(274, 136, 380, 162, 386, 38);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ba433f';
            ctx.fillRect(363, 22, 44, 55);
            ctx.font = 'bold 30px Arial';
            ctx.fillStyle = '#714a28';
            ctx.fillText('ТП-38', 25, 73);
        },
        true,
    );

    builder.panel(ornament, 0xff_ff_ff, -0.422, 1.548, 0.217, 2.369, 1.475);
};
