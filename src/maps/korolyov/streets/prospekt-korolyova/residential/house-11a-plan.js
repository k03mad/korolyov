export const korolyova11AEntrances = [-50, -30, -10, 10, 30, 50];

export const prepareKorolyova11AYard = (cityData, {estate, path, pave, pad, frame}) => {
    const {f, porch, bench, tree, plantedBed, railing} = estate(5590, Math.PI);
    const edge = cityData.architecture[5590].l * 0.5;
    path(f, -59, 10.97, 58.8, 10.97, 1.72, 1);

    for (const [i, x] of korolyova11AEntrances.entries()) {
        porch(x, edge);
        path(f, x, edge + 2.4, x, 13.82 - i * 0.24, 2.56, 1);
        tree(x - 5.85, 9.16, i % 2 ? 11.6 : 14.8, i === 3 ? 6 : 0);
        bench(x + 4.26, 9.25);

        for (const offset of [-8.23, -3.32, 6.46, 8.19]) {
            plantedBed(x + offset, 8.18, 0.81 + i * 0.067, i % 3);
        }

        // просветы в полосе лип со стороны съезда с путепровода
        for (const [dx, z, h, k] of [
            [-5.7, -13.1, 16, 0],
            [1.4, -18.4, 13, 3],
            [6.9, -11.8, 11, 0],
        ]) {
            const u = x + dx;

            if (!cityData.street(...f.at(u, z), 2) && !cityData.foot(...f.at(u, z), 1)) {
                tree(u, z, h + (i % 3), k);
            }
        }
    }

    // тротуар у южного торца до поворота во двор с проспекта
    pave(f, 59.72, -7.3, 60.93, 10.9);
    path(f, 58.62, 10.97, 60.29, 10.37, 1.29, 1);
    path(f, 60.29, -6.94, 60.79, -16.7, 1.42, 1);

    // напротив подъездов проезд огибает площадку со стороны детского сада
    cityData.korolyova11APlayground = frame(...f.at(10.24, 32.87), f.a);
    pave(f, -2.36, 25.64, 22.84, 40.1, 9);
    path(f, 9.98, 17.42, 9.98, 25.78, 2.1, 1);
    path(f, -23.32, 22.42, 55.55, 22.42, 1.71, 1);
    path(f, -4.68, 22.4, -4.68, 46.84, 1.71, 1);
    path(f, 25.15, 22.4, 25.15, 42.15, 1.71, 1);
    path(f, -4.68, 42.15, 25.15, 42.15, 1.71, 1);

    for (const [left, right] of [
        [-2.95, 8.52],
        [11.52, 23.41],
    ]) {
        railing(left, 24.78, right, 24.78, 0x4f_77_54, 0.68);
    }

    for (const x of [-2.95, 23.41]) {
        railing(x, 24.78, x, 37.43, 0x4f_77_54, 0.68);
    }

    for (const x of [1.71, 18.79]) {
        bench(x, 23.72);
        bench(x, 41.08, Math.PI);
    }

    for (const [x, z] of [
        [-55, 22],
        [-47, 24],
        [-35, 28],
        [-22, 25],
        [-15, 28],
        [-7, 21],
        [4, 20],
        [17, 20.8],
        [29, 21],
        [37, 25],
        [45, 21],
        [29, 35],
        [-9, 37],
        [16, 47],
    ]) {
        tree(x, z, 11.8 + Math.sin(x) * 2.5, 0);
    }

    pad(f, -34.06, 22.24, Math.PI, [true, false, true, false, true, true, false, true], 2.65);
};
