export const drawMagazineRack = (ctx, image, top = 0) => {
    ctx.textAlign = 'center';

    const names = [
        'ДОМ',
        'ЛИЗА',
        'Наука',
        'ВКУС',
        'КРАЙ',
        'АВТО',
        'ШАНС',
        'ГОРОД',
        'УЮТ',
        'ДЕНЬ',
        'ТВ',
        'СТАРТ',
    ];

    const palette = [
        '#d7c6ba',
        '#293642',
        '#e6d7ce',
        '#346684',
        '#f5c223',
        '#995664',
        '#bd261a',
        '#154a47',
    ];

    for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 12; i++) {
            const x = 85 * i;
            const y = top + j * 192;
            const n = 5 * i + j * 13;
            ctx.fillStyle = palette[n % 8];
            ctx.fillRect(x, y, 85, 192);
            ctx.fillStyle = n % 8 === 0 || n % 8 === 4 || n % 8 === 2 ? '#333637' : '#e5e9f4';
            ctx.font = 'bold 22px Arial';
            ctx.fillText(names[n % 12], x + 42, y + 23, 77);
            const k = n % 8;

            ctx.drawImage(
                image,
                ((k % 4) * image.width) / 4,
                (Math.floor(k / 4) * image.height) / 2,
                image.width / 4,
                image.height / 2,
                x + 4,
                y + 29,
                78,
                112,
            );

            for (let l = 0; l < 5; l++) {
                ctx.fillRect(x + 5, y + 148 + l * 6, 29 + (n % 7), 2);
                ctx.fillRect(x + 42, y + 148 + l * 6, 36, 2);
            }

            ctx.fillStyle = '#414341';
            ctx.fillRect(x, y + 183, 85, 9);
            ctx.fillRect(x + 83, y, 2, 192);
        }
    }
};
