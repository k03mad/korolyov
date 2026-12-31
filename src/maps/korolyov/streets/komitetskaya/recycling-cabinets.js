const iron = 0x30_33_39;

const drawHeart = ctx => {
    ctx.beginPath();
    ctx.moveTo(117, 258);
    ctx.bezierCurveTo(-74, 109, 91, 67, 118, 143);
    ctx.bezierCurveTo(216, 32, 280, 149, 117, 258);
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#b6412e';
    ctx.stroke();
};

const clothesBox = builder => {
    const {box, metal} = builder;
    const green = 0x30_82_33;
    box(metal, green, 0, 0.785, 0.016, 1.005, 1.726, 1.063);
    box(metal, 0x20_43_28, 0, 1.49, 0.562, 0.908, 0.377, 0.032);
    box(metal, green, 0, 1.521, 0.654, 0.997, 0.349, 0.089, 0, 0.351);
    box(metal, green, 0, 1.697, 0.677, 1.048, 0.079, 0.185);

    const sign = builder.graphic('recycling/clothes', 255, 344, (ctx, w, h) => {
        ctx.fillStyle = '#267824';
        ctx.fillRect(0, 0, w, h);
        drawHeart(ctx);
        ctx.font = 'bold 19px Arial';
        ctx.fillStyle = '#f9fff2';
        ctx.textAlign = 'center';
        ctx.fillText('ДАРИТЕ ВЕЩАМ', w * 0.5, 172);
        ctx.fillText('ВТОРУЮ ЖИЗНЬ', w * 0.5, 196);
        ctx.fillText('ОДЕЖДА  •  ОБУВЬ', w * 0.5, 302);
        ctx.fillRect(21, 318, w - 42, 5);
    });

    builder.panel(sign, 0xff_ff_ff, 0, 0.694, 0.565, 0.962, 1.197);
};

const cart = builder => {
    const {box, metal} = builder;
    box(metal, 0x51_53_54, 0, 0.621, 0.156, 1.212, 0.897, 0.933);
    box(metal, 0x66_69_6b, 0, 1.076, 0.206, 1.317, 0.092, 0.993);
    box(metal, 0x30_30_31, 0, 1.125, 0.206, 1.236, 0.028, 0.924);
    box(metal, 0x41_42_44, 0, 1.312, -0.327, 1.257, 0.093, 0.642, 0, 1.219);

    for (const x of [-0.492, 0.492]) {
        box(metal, 0x6a_6b_69, x, 0.185, 0.516, 0.117, 0.161, 0.099);
        box(builder.matte, 0x28_27_28, x, 0.079, 0.514, 0.137, 0.157, 0.129);
    }
};

export const buildRecyclingCabinets = builder => {
    const {box, metal, pose, ground} = builder;
    const span = 1.498;

    for (let i = 0; i < 4; i++) {
        const x = -2.774 + i * span;
        const color = i === 0 ? 0x20_4c_99 : 0x50_54_5c;

        pose(x, ground(x, 0) - 0.018, 0, 0, () => {
            box(metal, iron, 0, 0.863, -0.538, span - 0.042, 1.783, 0.053);
            box(metal, color, 0, 1.762, 0, span - 0.008, 0.101, 1.283, 0, -0.038);

            for (const side of [-1, 1]) {
                box(metal, color, side * 0.714, 0.892, 0, 0.047, 1.843, 1.159);
            }

            if (i === 3) {
                cart(builder);
                return;
            }

            for (const s of [-1, 1]) {
                const u = s * 0.342;
                box(metal, color, u, 0.486, 0.539, 0.671, 1.022, 0.071);
                box(metal, color, s * 0.578, 1.363, 0.532, 0.211, 0.778, 0.078);
                box(metal, color, u, 1.599, 0.537, 0.681, 0.221, 0.092);
                box(metal, 0x24_27_29, u * 0.69, 1.265, 0.48, 0.443, 0.468, 0.061);
                box(metal, 0xa6_a7_a5, u * 0.69, 1.064, 0.601, 0.452, 0.147, 0.089);

                if (i !== 1 || s === 1) {
                    box(metal, 0xca_c7_b5, u * 0.69, 1.334, 0.587, 0.446, 0.379, 0.065, 0, 0.304);
                }

                box(metal, iron, s * 0.071, 0.823, 0.609, 0.026, 0.173, 0.055);
            }
        });
    }

    pose(3.057, ground(3.057, 0), 0, 0, () => clothesBox(builder));
};
