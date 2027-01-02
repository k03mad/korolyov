// синие таблички стоят на торцах, в сторону выезда между домами
export const buildNorthPlate = (builder, number, x) => {
    const plate = builder.graphic(`bolshaya/number${number}`, 570, 144, (ctx, w, h) => {
        ctx.fillStyle = '#153675';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e2e5e9';
        ctx.lineWidth = 4;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#f0f3f5';
        ctx.fillRect(451, 7, 112, h - 14);
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px Arial';
        ctx.fillText('Б. КОМИТЕТСКАЯ', 227, 78, 411);
        ctx.font = 'bold 31px Arial';
        ctx.fillText('улица', 227, 121);
        ctx.fillRect(65, 110, 101, 2);
        ctx.fillRect(288, 110, 101, 2);
        ctx.fillStyle = '#23356a';
        ctx.font = 'bold 92px Arial';
        ctx.fillText(number, 507, 105, 98);
    });

    builder.level(153);
    builder.box(builder.metal, 0x4c_51_57, x, 3.319, 0.046, 1.598, 0.414, 0.075);
    builder.panel(plate, 0xff_ff_ff, x, 3.319, 0.089, 1.578, 0.398);
    builder.level();
};

export const buildSouthNumber = (builder, x) => {
    const number = builder.graphic('bolshaya/27', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#f0f1ee';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243675';
        ctx.font = 'bold 87px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('27', 64, 95);
    });

    builder.level(103);
    builder.panel(number, 0xff_ff_ff, x, 2.685, 0.038, 0.284, 0.287);
    builder.level();
};
