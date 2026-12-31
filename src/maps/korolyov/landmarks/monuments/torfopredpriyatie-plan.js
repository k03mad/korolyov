export const torfMemorial = {x: -811.43, z: 2782.15, a: -3.039};
export const torfEntrance = {x: -808.16, z: 2762.34, a: -2.994};

export const prepareTorfMemorial = (cityData, {estate, block, hedge, tileArea}) => {
    const {f, railing, plantedBed, tree} = estate(torfMemorial);
    cityData.replacedFences.add(63);
    block(f, 0, 0, 2.973, 1.367, 3.664);
    tileArea(f, -1.944, -1.074, 1.944, 3.131, 2);
    tileArea(f, -0.981, 2.678, 0.981, 9.522, 2);

    for (const s of [-1, 1]) {
        hedge(f, 0, -3.352, s * 3.395, -3.352, 0.927);
        hedge(f, s * 3.398, -3.362, s * 3.398, 8.674, 0.911);
        hedge(f, s * 3.395, 8.68, s * 1.117, 8.68, 0.884);
        railing(s * 1.142, 8.946, s * 3.742, 8.946, 0x6d_80_74, 0.755, 9);

        for (let i = 0; i < 5; i++) {
            plantedBed(1.151 * s, 3.189 + i * 1.157, 0.81, i % 2 ? 0 : 2);

            tree(
                s * (5.392 + 1.336 * Math.sin(0.851 * i + s)),
                i * 3.941 - 5.034,
                12.41 + 1.991 * Math.sin(i + s),
                i % 2 ? 4 : 6,
            );
        }

        for (let j = 1; j < 4; j++) {
            tree(2.385 * s * j, -6.376 - 0.821 * Math.cos(j), 14.9 - j * 0.885, 4);
        }
    }

    const entry = estate(torfEntrance);

    for (const s of [-1, 1]) {
        block(entry.f, s * 2.424, 0, 0.257, 2.173, 0.96, 'rail');
        block(entry.f, s * 1.63, -1.134, 1.759, 0.119, 1.224, 'rail');
    }

    tileArea(entry.f, -2.613, -1.492, 2.613, 1.448, 2);
};
