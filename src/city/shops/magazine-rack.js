const inks = ['#184a72', '#b12939', '#ebdacc', '#da7f32', '#568457', '#704878', '#bda136'];
const rows = 8;
const columns = 12;

// small overlapping covers above the folded newspapers on the bottom shelves
const drawCovers = ctx => {
    ctx.fillStyle = '#30362f';
    ctx.fillRect(0, 0, columns * 80, rows * 108);

    for (let row = 0; row < rows; row++) {
        const paper = row >= 5;

        for (let i = 0; i < columns; i++) {
            const k = i * 19 + row * 13 + i * row;
            const x = i * 80 + 2;
            const y = row * 108 + (k % 5);
            const ink = paper && k % 3 ? '#414444' : inks[k % inks.length];
            ctx.fillStyle = paper ? '#dcd8cb' : '#f5ead6';
            ctx.fillRect(x, y, 77, 104);
            ctx.fillStyle = ink;
            ctx.fillRect(x + 2, y + 2, 73, paper ? 9 : 15);
            ctx.fillStyle = '#f9eac9';
            ctx.fillRect(x + 6, y + 5, 37 + (k % 24), paper ? 3 : 7);

            const left = paper ? x + (k % 2 ? 3 : 39) : x + 3;
            const width = paper ? 34 : 71;
            ctx.fillStyle = paper ? '#96968c' : inks[(k + 2) % inks.length];
            ctx.fillRect(left, y + 18, width, paper ? 36 : 59);

            if (!paper) {
                ctx.fillStyle = inks[(k + 4) % inks.length];
                ctx.fillRect(left, y + 54, width, 23);
                ctx.fillStyle = '#eac195';
                ctx.beginPath();
                ctx.arc(left + 18 + (k % 32), y + 37, 10 + (k % 7), 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#595853';

            for (const column of [x + 4, x + 40]) {
                const newsStart = column === left + 1 ? 58 : 16;
                const top = paper ? newsStart : 81;

                for (let line = top; line < 99; line += 5) {
                    ctx.fillRect(column, y + line, 32 - ((line + k) % 8), 2);
                }
            }
        }

        ctx.fillStyle = '#979991';
        ctx.fillRect(0, row * 108 + 102, columns * 80, 3);
    }
};

export const buildMagazineRack = (builder, x, y, z, w, h, start = 0) => {
    const covers = builder.graphic('magazine-rack', columns * 80, rows * 108, drawCovers);
    const count = Math.min(rows, Math.round(h / 0.26));
    const across = Math.min(columns - start, Math.round(w / 0.196));
    const first = y < 0.79 ? rows - count : 0;

    const point = (u, v) => [
        x + (u - 0.5) * w,
        y + (v - 0.5) * h,
        z,
        (start + u * across) / columns,
        1 - (first + (1 - v) * count) / rows,
    ];

    builder.skin(covers, 0xeb_e5_dc, [
        [point(0, 0), point(1, 0)],
        [point(0, 1), point(1, 1)],
    ]);
};
