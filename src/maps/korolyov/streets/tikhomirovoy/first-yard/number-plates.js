// на северных торцах у выходов к улице
export const buildNorthPlate = (builder, x, isCorner) => {
    const plate = builder.graphic(
        isCorner ? 'tikhomirovoy/2-23' : 'tikhomirovoy/4',
        608,
        164,
        (ctx, w, h) => {
            ctx.fillStyle = '#132e73';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#e3e3e7';
            ctx.lineWidth = 4;
            ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = '#eff0ed';
            ctx.fillRect(469, 7, 132, h - 14);
            ctx.textAlign = 'center';
            ctx.font = 'bold 54px Arial';
            ctx.fillText('А.И.ТИХОМИРОВОЙ', 235, 85, 433);
            ctx.font = 'bold 33px Arial';
            ctx.fillText('улица', 235, 136);
            ctx.fillRect(59, 124, 111, 3);
            ctx.fillRect(302, 124, 111, 3);
            ctx.fillStyle = '#213264';

            if (!isCorner) {
                ctx.font = 'bold 106px Arial';
                ctx.fillText('4', 534, 122);
                return;
            }

            ctx.font = '63px Arial';
            ctx.fillText('2', 504, 69);
            ctx.fillText('23', 561, 144, 72);
            ctx.strokeStyle = ctx.fillStyle;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(476, 141);
            ctx.lineTo(589, 23);
            ctx.stroke();
        },
    );

    builder.level(157);
    builder.box(builder.metal, 0x68_6b_70, x, 3.192, 0.042, 1.598, 0.442, 0.066);
    builder.panel(plate, 0xff_ff_ff, x, 3.192, 0.083, 1.576, 0.425);
    builder.level();
};
