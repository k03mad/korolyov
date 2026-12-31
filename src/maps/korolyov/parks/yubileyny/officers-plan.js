import {officersFountain, officersStatue, officersPots} from './officers-layout.js';

export const prepareOfficersGrounds = (cityData, {estate, block, pave, hedge}) => {
    const {f, bench, tree, plantedBed} = estate(officersFountain);
    const [cx, cz] = officersStatue;
    pave(f, cx - 4.9, cz - 4.9, cx + 4.9, cz + 4.9);
    block(f, cx, cz, 2.343, 2.146, 5.356);

    for (const s of [-1, 1]) {
        hedge(f, cx + s * 0.815, cz + 2.335, cx + s * 3.171, cz + 2.335, 0.985);
        hedge(f, cx + s * 3.175, cz + 2.332, cx + s * 3.175, cz - 2.439, 0.983);
        hedge(f, cx + s * 3.175, cz - 2.44, cx + s * 0.112, cz - 2.44, 0.988);
        hedge(f, cx + s * 1.92, cz + 6.199, cx + s * 1.92, cz + 12.387, 0.604);
        bench(cx + s * 7.155, cz - 0.887, Math.PI * 0.5 * s);

        pave(f, Math.min(5.36 * s, 13.77 * s), -14.873, Math.max(5.36 * s, 13.77 * s), 19.791);
        bench(s * 13.162, -2.61, s * Math.PI * 0.5);
        bench(s * 13.128, 7.877, s * Math.PI * 0.5);

        for (let i = 0; i < 5; i++) {
            tree(
                s * (16.671 + 0.723 * Math.sin(i)),
                i * 6.25 - 6.264,
                10.38 + 1.609 * Math.cos(i),
                i === 2 ? 6 : 4,
            );
        }

        for (let i = 0; i < 3; i++) {
            plantedBed(
                s * (1.243 + i * 1.945),
                7.761 + 0.886 * (i % 2),
                1.691 - i * 0.172,
                i % 2 ? 2 : 3,
            );
        }
    }

    pave(f, -17.467, -16.468, 20.36, -11.194);
    pave(f, -6.025, -11.62, 6.025, 5.653);
    block(f, 0, 0, 10.961, 10.961, 0.611);

    for (const x of officersPots) {
        block(f, x, -12.041, 0.842, 0.841, 0.57);
    }

    for (const [x, z] of [
        [32.7, -35.1],
        [32.6, -44.3],
        [33.5, -24.5],
        [47.6, -42.3],
        [51.8, -33.5],
        [55.2, -25.5],
        [60.1, -20.4],
        [65.4, -36.8],
        [71.7, -29.9],
        [-38.4, -32.6],
        [-34.8, -56.4],
        [-57.8, -42.2],
    ]) {
        if (!cityData.foot(...f.at(x, z), 1.077)) {
            tree(x, z, 12.532 + Math.sin(x) * 1.697, 6);
        }
    }
};
