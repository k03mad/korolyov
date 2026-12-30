const {PI} = Math;

export const drawPyaterochkaLogo = ctx => {
    ctx.save();
    ctx.fillStyle = '#da2c30';
    ctx.strokeStyle = '#e7e9d8';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(95, 72, 48, 0, 2 * PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'italic 900 104px Arial';
    ctx.fillText('5', 92, 76);
    ctx.fillStyle = '#81b83e';
    ctx.beginPath();
    ctx.ellipse(86, 20, 29, 13, -0.461, 0, 2 * PI);
    ctx.fill();
    ctx.restore();
};

export const drawMagnitLogo = ctx => {
    ctx.save();
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#fff';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.roundRect(41, 24, 106, 88, 16);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(64, 91);
    ctx.lineTo(64, 48);
    ctx.lineTo(94, 71);
    ctx.lineTo(124, 48);
    ctx.lineTo(124, 91);
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.restore();
};
