const entrance = [-4451.45, 1249.6, -0.035];
const workshop = [-4438.03, 1242.3, -0.487];

export const addKompozitPlots = add => {
    const plot = (origin, x, z, u, v, height, levels, kind) => {
        add({
            origin,
            loop: [
                [x, v],
                [u, v],
                [u, z],
                [x, z],
            ],
            street: 'Ярославский проезд',
            height,
            levels,
            kind,
        });
    };

    // проём под общей крышей не входит в контур кирпичной проходной
    plot(entrance, 3.55, -9.84, 9.61, 0, 7.59, 2, 4);
    plot(entrance, -14.44, -15.03, -7.51, -1.27, 7.38, 2, 5);
    plot(workshop, 0, -19.5, 50, 0, 19.13, 1, 4);
};

export const prepareKompozitEntrance = (cityData, {frame, block, tiles, apron, glow, pad}) => {
    const f = frame(...entrance);

    // в конце Ярославского проезда двор поворачивает направо перед шлагбаумом
    tiles(
        f,
        [
            [-19.3, -1.26],
            [13.4, -1.26],
            [12.5, 22.8],
            [-22.4, 25.24],
        ],
        'asphalt',
    );

    apron(f, -4.27, -51.13, 3.57, -1.26);
    apron(f, -7.51, -10.3, -4.27, -1.26);
    pad(f, -6.94, -31.63, -Math.PI / 2, [true, false, true, true, false, true, true, false]);

    // ряд вдоль бокового проезда перед открытым фасадом многоэтажной стоянки
    pad(f, 23.75, 6.32, Math.PI - 0.456, [true, true, false, true, false, true, true], 2.73);

    tiles(
        f,
        [
            [12.5, 6.42],
            [31.74, -3.1],
            [33.82, 0.74],
            [12.5, 11.17],
        ],
        'asphalt',
        -0.039,
    );

    block(f, -3.88, -4.92, 0.79, 9.84, 7.12);
    block(f, 0, 0.48, 7.11, 0.16, 1.16, 'rail');
    block(f, 6.54, 1.07, 6.61, 2.19, 3.31);
    block(f, -10.95, -0.68, 6.29, 1.21, 0.27);
    block(f, -5.89, -4.67, 3.26, 0.18, 2.24);
    block(f, -16.88, -1.48, 4.93, 0.26, 2.36);
    block(f, -20.83, 11.82, 0.24, 26.95, 2.36, 'wall', 0.113);
    block(f, 3.11, 2.1, 0.08, 0.08, 2.14, 'rail');
    glow(f, 0, -0.24, 5.34);
    glow(f, 6.54, 1.38, 2.98);
    glow(f, -9.32, -0.92, 2.94);
};
