import {siteLamp} from '../../../../city/furniture/fixture-parts.js';

const iron = 0x2e_32_35;

export const buildParkLamps = (builder, lamps) => {
    const {box, metal} = builder;

    for (const [x, z, a] of lamps) {
        siteLamp(builder, x, z, a + Math.PI * 0.5, {side: -1, reach: 0.739}, () =>
            builder.pose(x, builder.ground(x, z), z, a, () => {
                box(metal, iron, 0, 2.231, 0, 0.117, 4.895, 0.124);
                box(metal, iron, 0, 4.573, 0.431, 0.141, 0.117, 0.982);

                box(
                    builder.lamp,
                    builder.light(0xff_eb_cf, 1.53),
                    0,
                    4.496,
                    0.632,
                    0.108,
                    0.04,
                    0.515,
                );

                builder.level(117);
                box(metal, iron, 0, 0.166, 0, 0.177, 0.406, 0.183);
                builder.level();
            }),
        );
    }
};

export const buildSquareMarker = (builder, title, caption) => {
    const {panel, box, metal} = builder;
    box(metal, iron, 0, 0.94, 0, 0.869, 2.179, 0.164);
    box(metal, 0xa2_a6_a4, 0, 0.037, 0, 0.948, 0.168, 0.279);
    builder.level(120);

    const art = builder.graphic(`square-${title}`, 512, 1024, ctx => {
        ctx.fillStyle = '#414446';
        ctx.fillRect(0, 0, 512, 1024);
        ctx.strokeStyle = '#e7e4da';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(88, 126, 37, 0, 2 * Math.PI);
        ctx.moveTo(88, 156);
        ctx.lineTo(88, 99);
        ctx.lineTo(109, 137);
        ctx.lineTo(67, 137);
        ctx.lineTo(88, 99);
        ctx.stroke();
        ctx.fillStyle = '#fbf8eb';
        ctx.font = 'bold 33px Arial';
        ctx.fillText('СКВЕРЫ', 144, 122);
        ctx.font = '23px Arial';
        ctx.fillText('ПОДМОСКОВЬЯ', 144, 153);
        ctx.font = 'bold 27px Arial';
        ctx.fillText('Добро пожаловать', 48, 348);
        ctx.fillText(title, 48, 388, 422);
        ctx.fillText(caption, 48, 428, 422);
        ctx.fillStyle = '#ede8d6';
        ctx.fillRect(49, 508, 391, 3);
        ctx.font = '22px Arial';
        ctx.fillText('Королёв', 48, 817);
        ctx.fillText('микрорайон Юбилейный', 48, 850);
    });

    panel(art, 0xff_ff_ff, 0, 1.047, 0.086, 0.866, 1.948);

    const spine = builder.graphic(`square-spine-${title}`, 96, 1024, ctx => {
        ctx.fillStyle = '#343739';
        ctx.fillRect(0, 0, 96, 1024);
        ctx.translate(65, 958);
        ctx.rotate(-Math.PI * 0.5);
        ctx.fillStyle = '#f3f1e6';
        ctx.font = 'bold 42px Arial';
        ctx.fillText(`${title} ${caption}`, 0, 0, 897);
    });

    builder.panel(spine, 0xff_ff_ff, -0.437, 1.047, 0, 0.163, 1.949, Math.PI * 0.5);
    builder.level();
};

export const buildChessTable = builder => {
    const {box, granite, matte} = builder;
    const stone = 0x96_93_87;
    box(granite, stone, 0, 0.303, 0, 0.425, 0.791, 0.416);
    box(granite, stone, 0, 0.737, 0, 0.914, 0.114, 0.914);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * Math.PI * 0.5, () => {
            box(granite, stone, 0, 0.156, 0.93, 0.425, 0.464, 0.406);

            for (let j = -2; j <= 2; j++) {
                box(matte, 0xc0_8f_56, 0, 0.414, 0.93 + 0.082 * j, 0.44, 0.063, 0.074);
            }
        });
    }

    builder.level(77);

    const board = builder.graphic('yubileyny-chess', 288, 288, ctx => {
        ctx.fillStyle = '#222526';
        ctx.fillRect(0, 0, 288, 288);
        ctx.fillStyle = '#f6edd2';

        for (let i = 0; i < 8; i++) {
            for (let j = i % 2; j < 8; j += 2) {
                ctx.fillRect(16 + 32 * i, 16 + 32 * j, 32, 32);
            }
        }
    });

    builder.panel(board, 0xff_ff_ff, 0, 0.801, 0, 0.628, 0.628, 0, -Math.PI * 0.5);
    builder.level();
};
