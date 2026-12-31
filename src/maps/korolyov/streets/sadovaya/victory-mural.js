import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';

const paint = (builder, front) => {
    const image = builder.graphic(
        front ? 'sadovaya-victory' : 'sadovaya-banner',
        1408,
        588,
        (ctx, w, h) => {
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            for (let i = 0; i < 36; i++) {
                const x = 0.029 * w * i;
                const y = h * 0.612 + 116 * Math.cos(1.62 * i);
                ctx.fillStyle = i % 3 === 0 ? '#99becda8' : '#5f9ec594';
                ctx.beginPath();

                ctx.ellipse(
                    x,
                    y,
                    69 + (i % 5) * 11,
                    95 + 62 * Math.sin(1.758 * i),
                    -0.7,
                    0,
                    Math.PI * 2,
                );

                ctx.fill();
            }

            if (!front) {
                ctx.save();
                ctx.translate(w * 0.5, h * 0.527);
                ctx.rotate(-0.174);
                ctx.fillStyle = '#be3d30';
                ctx.lineWidth = 16;
                ctx.strokeStyle = '#492725';
                ctx.beginPath();
                ctx.moveTo(-408, 194);
                ctx.quadraticCurveTo(-432, -229, -191, -167);
                ctx.bezierCurveTo(133, -70, 59, -293, 368, -135);
                ctx.lineTo(475, 103);
                ctx.bezierCurveTo(146, -35, 148, 150, -46, 112);
                ctx.lineTo(-275, 65);
                ctx.lineTo(-264, 176);
                ctx.closePath();
                ctx.stroke();
                ctx.fill();
                ctx.fillStyle = '#8c312a';
                ctx.fillRect(-314, -96, 63, 275);
                ctx.restore();
                return;
            }

            ctx.fillStyle = '#dcc15c';
            ctx.strokeStyle = '#342d28';
            ctx.lineWidth = 17;
            ctx.translate(706, 329);
            ctx.rotate(-0.117);

            const title = (s, x, y, size, span) => {
                ctx.font = `italic bold ${size}px Georgia, serif`;
                ctx.textAlign = 'center';
                ctx.strokeText(s, x, y, span);
                ctx.fillText(s, x, y, span);
            };

            title('1941', -548, 37, 142, 246);
            title('1945', 552, 63, 146, 241);
            title('Победа', -3, 92, 268, 738);
            ctx.strokeStyle = '#cfaa43';
            ctx.lineWidth = 17;
            ctx.beginPath();
            ctx.moveTo(-276, 105);
            ctx.bezierCurveTo(118, 56, 384, 279, 453, 102);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(-281, -105);
            ctx.quadraticCurveTo(-36, -198, 47, -136);
            ctx.stroke();
        },
        true,
    );

    builder.panel(image, 0xff_ff_ff, 0, 1.495, 0.049, front ? 6.628 : 6.067, 2.822);
};

export const buildVictoryMural = builder => {
    const {box, metal, matte} = builder;
    const w = 6.76;
    const d = 6.272;
    box(matte, 0xca_c9_be, 0, 1.233, 0, w - 0.036, 3.951, d - 0.037);
    box(matte, 0xb4_b0_a5, 0, 3.187, 0, w + 0.261, 0.196, d + 0.253);
    box(metal, 0x55_59_5a, 0, 3.333, 0, w + 0.313, 0.122, d + 0.315);

    for (const s of [-1, 1]) {
        for (const lateral of [false, true]) {
            const angle = s > 0 ? 0 : Math.PI;

            builder.pose(
                lateral ? s * w * 0.5 : 0,
                0,
                lateral ? 0 : s * d * 0.5,
                lateral ? (-s * Math.PI) / 2 : angle,
                () => {
                    buildElevation(builder, {
                        w: lateral ? d : w,
                        base: -0.037,
                        h: 3.294,
                        n: 1,
                        rows: 1,
                        width: 0,
                        height: 0,
                        kind: wallStyle.flat,
                        tile: wallFinish.whiteBrick,
                        color: 0xdf_e0_d7,
                    });

                    if (lateral) {
                        box(metal, 0x58_54_4e, 0.921, 2.508, 0.168, 1.359, 0.437, 0.31, 0, 0.382);

                        for (let i = 0; i < 8; i++) {
                            box(
                                metal,
                                0x77_73_6c,
                                0.351 + i * 0.162,
                                2.505,
                                0.321,
                                0.066,
                                0.471,
                                0.079,
                                0,
                                0.382,
                            );
                        }
                    }

                    if (lateral ? s < 0 : s > 0) {
                        paint(builder, !lateral);
                    }
                },
            );
        }
    }

    box(builder.concrete, 0xa9_a7_9e, 0, 0.025, d * 0.5 + 0.507, 4.676, 0.205, 1.252);
};
