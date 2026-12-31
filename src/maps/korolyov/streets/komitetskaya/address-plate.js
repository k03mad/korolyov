export const buildKomitetskayaPlate = (builder, number, x) => {
    const narrow = number === '5А';

    const plate = builder.graphic(`komitetskaya/plate${number}`, 440, 210, (ctx, w, h) => {
        ctx.fillStyle = '#e3e3da';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#445368';
        ctx.lineWidth = 7;
        ctx.fillStyle = '#223d64';
        ctx.textAlign = 'center';

        if (narrow) {
            ctx.strokeRect(4, 4, w - 8, 127);
            ctx.strokeRect(4, 135, w - 8, 71);
            ctx.font = 'bold 111px Arial';
            ctx.fillText(number, w * 0.5, 111);
            ctx.font = 'bold 35px Arial';
            ctx.fillText('улица КОМИТЕТСКАЯ', w * 0.5, 180, 411);
        } else {
            ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.font = 'bold 63px Arial';
            ctx.fillText('КОМИТЕТСКАЯ', 179, 122, 306);
            ctx.font = 'bold 128px Arial';
            ctx.fillText(number, 387, 149);
        }
    });

    builder.level(146);

    builder.panel(
        plate,
        0xff_ff_ff,
        x,
        2.649,
        0.097,
        narrow ? 0.96 : 1.199,
        narrow ? 0.674 : 0.447,
    );

    builder.level();
};
