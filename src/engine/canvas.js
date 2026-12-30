export const drawPath = (ctx, source, fill, stroke, width = ctx.lineWidth) => {
    const path = typeof source === 'string' ? new Path2D(source) : source;

    if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(path);
    }

    if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke(path);
    }
};
