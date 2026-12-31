// the blue water safety boards face the path along the bank
export const buildWaterNotice = builder => {
    const {box, metal, panel, level} = builder;
    const grey = 0x75_80_80;
    box(metal, grey, 0, 0.855, 0, 0.068, 2.071, 0.068);
    box(metal, grey, 0, 1.604, 0.026, 0.909, 0.681, 0.043);
    level(85);

    const sign = builder.graphic('no-swimming', 384, 288, ctx => {
        ctx.fillStyle = '#175291';
        ctx.fillRect(0, 0, 384, 288);
        ctx.strokeStyle = '#eef1e8';
        ctx.lineWidth = 5;
        ctx.strokeRect(9, 9, 366, 270);
        ctx.fillStyle = '#f6faf8';
        ctx.font = 'bold 34px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('КУПАНИЕ', 192, 60);
        ctx.fillText('ЗАПРЕЩЕНО', 192, 255);
        ctx.beginPath();
        ctx.arc(192, 144, 65, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1f2c37';
        ctx.beginPath();
        ctx.arc(220, 154, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1f2c37';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(163, 160);
        ctx.lineTo(193, 144);
        ctx.lineTo(174, 123);
        ctx.lineTo(152, 134);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();

        for (let i = 0; i <= 94; i++) {
            ctx.lineTo(145 + i, 172 + 3.1 * Math.sin(i * 0.288));
        }

        ctx.stroke();
        ctx.strokeStyle = '#d83a34';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.arc(192, 144, 65, 0, Math.PI * 2);
        ctx.moveTo(148, 100);
        ctx.lineTo(236, 188);
        ctx.stroke();
    });

    panel(sign, 0xff_ff_ff, 0, 1.604, 0.051, 0.906, 0.677);
    level();
};
