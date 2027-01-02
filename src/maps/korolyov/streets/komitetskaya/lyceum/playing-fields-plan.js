export const pitch = [-821.918, -1501.686, -0.059];
export const basketball = [-800.695, -1563.835, 1.239796];
export const volleyball = [-823.655, -1443.55, 1.515298];
export const endLine = 29.972;
export const goalHalfWidth = 2.141;
export const basketPost = 15.146;
export const netEnd = 5.413;
const eastCorner = 17.568;

// граница забега скругляется у обеих коротких сторон поля
const c = Math.cos(pitch[2]),
    s = Math.sin(pitch[2]);

export const isSchoolPitch = (x, z) => {
    const dx = x - pitch[0],
        dz = z - pitch[1];

    if (Math.abs(dx) > 23 || Math.abs(dz) > 41) {
        return false;
    }

    const u = Math.max(0, Math.abs(dx * c + dz * s) - 6.951);
    const v = Math.max(0, Math.abs(dz * c - dx * s) - 26.283);
    return u * u + v * v < 12.111 ** 2;
};

export const preparePlayingFields = ({frame, estate, block}) => {
    const f = frame(...pitch);
    const court = frame(...basketball);
    const sand = frame(...volleyball);
    const {railing} = estate(court);

    // разрывы в сетке в створе тропинок к жилым домам и за спортзалом
    for (const run of [
        [
            [-9.418, -3.509],
            [-9.418, -eastCorner],
            [-8.349, -eastCorner],
        ],
        [
            [-5.167, -eastCorner],
            [9.418, -eastCorner],
            [9.418, eastCorner],
            [-9.418, eastCorner],
            [-9.418, -0.62],
        ],
    ]) {
        for (let i = 1; i < run.length; i++) {
            railing(...run[i - 1], ...run[i], 0x36_77_48, 3.535, 12);
        }
    }

    for (const sign of [-1, 1]) {
        block(court, 0, sign * basketPost, 0.19, 0.192, 3.871, 'rail');
        block(sand, netEnd * sign, 0, 0.11, 0.112, 2.638, 'rail');
        block(f, 0, sign * (endLine + 1.452), 2 * goalHalfWidth + 0.093, 0.103, 0.157, 'rail');

        for (const side of [-1, 1]) {
            block(f, side * goalHalfWidth, sign * (endLine + 0.724), 0.097, 1.59, 2.194, 'rail');
        }
    }

    block(sand, 0, 0, 2 * netEnd, 0.087, 2.386, 'rail');

    const {tree, plantedBed} = estate(f);

    for (const [x, z, n, dx, dz] of [
        [-21.642, -24.731, 11, 0.01, 5.29],
        [-16.65, -36.479, 6, 4.848, -0.557],
        [-23.469, 30.68, 6, 0.939, 5.615],
        [-13.977, 38.573, 3, 4.033, 0.105],
        [9.466, 42.735, 4, 0.157, 4.113],
        [16.012, 39.682, 4, 0.547, 3.77],
        [13.006, 36.911, 4, 3.053, -0.103],
        [19.498, 14.279, 5, 0.825, 2.827],
    ]) {
        for (let i = 0; i < n; i++) {
            const t = x + i * 2.319;

            const u = x + dx * i + 0.842 * Math.sin(t),
                v = z + dz * i + 0.97 * Math.cos(t);

            tree(u, v, 10.513 + 2.113 * Math.cos(t * 2.772), i % 3 ? 0 : 6, true, false, true);
            plantedBed(u + 0.93, v + 1.198, 1.337 + 0.403 * Math.sin(t), 2, 2.634);
        }
    }
};
