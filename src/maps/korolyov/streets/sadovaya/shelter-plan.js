export const shelterCanopies = [
    [799, [9, 1, 2.966]],
    [2607, [9, 1, 2.518]],
    [2613, [1, 2, 7.652]],
    [7475, [9, 1, 5.06]],
    [363, [9, 1, 4.353]],
    [411, [9, 1, 4.834]],
    [563, [9, 1, 4.745]],
    [3316, [9, 1, 4.735]],
];

export const getShelterSupportRows = b => {
    const narrow = b.id === 799 || b.id === 2607;

    const dx = b.w - (narrow ? 0.51 : 1.817),
        n = Math.max(1, Math.round(dx / (narrow ? 3.454 : 6.183)));

    const z = b.l * 0.5 - (narrow ? 0.206 : 0.918);
    const posts = [];

    for (let i = 0; i <= n; i++) {
        for (const d of [-1, 1]) {
            posts.push([(i / n - 0.5) * dx, d * z]);
        }
    }

    return posts;
};

export const prepareShelterBases = (cityData, {estate, block, glow, tiles}) => {
    for (const [id] of shelterCanopies) {
        if (id === 2613 || id === 7475) {
            continue;
        }

        const b = cityData.architecture[id];
        const {f} = estate(id);
        const w = b.w * 0.5;
        const d = b.l * 0.5;
        const small = id === 799 || id === 2607;
        const size = small ? 0.126 : 0.244;

        for (const [x, z] of getShelterSupportRows(b)) {
            block(f, x, z, size, size, b.height, 'rail');
        }

        tiles(
            f,
            [
                [-w, -d],
                [w, -d],
                [w, d],
                [-w, d],
            ],
            small ? 1 : 'asphalt',
        );

        if (small) {
            glow(f, 0, 0, b.height - 0.44);
        }

        if (id === 799) {
            for (const x of [-1.838, 1.838]) {
                block(f, x, 0.01, 2.544, 0.683, 0.843, 'rail');
            }
        } else if (id === 2607) {
            for (const s of [-1, 1]) {
                block(f, s * (w - 0.252), 0, 0.38, d * 1.795, 0.946, 'rail');
            }
        }
    }

    const {f} = estate(2613);
    block(f, -5.796, 0.376, 1.321, 3.456, 2.386);
    glow(f, -6.67, 0.323, 2.49);

    tiles(
        f,
        [
            [-7.27, -5.11],
            [5.856, -5.11],
            [5.856, 5.157],
            [-7.27, 5.157],
        ],
        1,
    );
};
