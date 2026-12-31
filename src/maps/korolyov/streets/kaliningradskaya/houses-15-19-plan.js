import {addFenceColliders} from '../../buildings/courtyard-layout.js';

export const medicalCentreFence = [
    [
        [-45.1, 30.25],
        [-2.57, 30.25],
    ],
    [
        [3.51, 30.25],
        [48.16, 30.25],
        [48.16, -8.97],
    ],
];

export const prepareKaliningradskaya15And19 = (
    cityData,
    {estate, block, apron, path, glow, pave, pad, entry, lot},
) => {
    const {f, tree} = estate(2837);
    apron(f, -43.33, 7.07, 43.76, 25.73);
    apron(f, -2.52, 25.68, 3.54, 46.96);
    apron(f, -64.84, -12.41, -43.18, 26.43);
    apron(f, -61.17, 26.41, -53.15, 50.03);
    entry(848, 1, 344.34, 352.38);
    entry(984, 1, 14.42, 24.36);
    pave(f, -3.32, 3.39, 4.35, 10.36);
    pave(f, -50.46, -1.02, -45.13, 4.97);
    block(f, -46.04, 1.81, 1.81, 3.24, 0.41);
    glow(f, -46.55, 1.79, 3.19);
    glow(f, 0, 7.32, 3.69);

    for (const points of medicalCentreFence) {
        addFenceColliders(f, block, points, 2.16);
    }

    for (const x of [-41, -32, -19, -11, 8, 15, 24, 32, 39]) {
        tree(x, 32.87 + Math.cos(x), 12.35 + Math.sin(x), 0);
    }

    for (const side of [-1, 1]) {
        pad(
            f,
            side * 24.09,
            21.63,
            Math.PI,
            [false, true, false, false, true, false, true, false, false, false, true],
            2.82,
        );
    }

    const shop = estate(2714);
    const g = shop.f;
    lot(g, 3.7, 28.1);
    apron(g, -24.44, 21.12, 31.52, 32.51);
    apron(g, 22.09, -12.62, 31.52, 21.14);
    pave(g, -22.11, 14.13, 22.12, 21.16);
    path(g, -4.01, 14.3, -4.01, 25.73, 2.35, 1);
    pad(g, 11.76, 24.58, 0, [true, false, true, false, true, false], 2.86);
    pad(g, -14.67, 24.58, 0, [false, true, true, false], 2.86);
    entry(848, 1, 114.66, 122.32);
    entry(848, 1, 162.28, 170.72);
    shop.railing(-22.23, 20.92, -6.21, 20.92, 0x44_40_42, 1.47, 9);
    shop.railing(-1.41, 20.92, 22.61, 20.92, 0x44_40_42, 1.47, 12);

    for (const x of [-12.97, -1.73]) {
        block(g, x, 19.28, 0.41, 0.41, 5.58);
    }

    shop.tree(19.46, 18.77, 10.33, 0);
    glow(g, -6.79, 18.63, 5.23);
};
