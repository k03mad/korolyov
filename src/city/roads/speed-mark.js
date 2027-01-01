const {PI} = Math;

export const buildSpeedMark = (builder, speed) => {
    const ink = builder.graphic(
        `speed-limit-${speed}`,
        256,
        256,
        ctx => {
            ctx.strokeStyle = '#dddcd5';
            ctx.lineWidth = 12;
            ctx.beginPath();
            ctx.arc(128, 128, 115, 0, 2 * PI);
            ctx.stroke();
            ctx.fillStyle = ctx.strokeStyle;
            ctx.font = 'bold 131px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(speed), 128, 136);
        },
        true,
    );

    builder.panel(ink, 0xd7_d6_d0, 0, 0.053, 0, 1.811, 2.411, 0, -PI / 2);
};
