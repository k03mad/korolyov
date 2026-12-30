import {random} from '../../../../core/planar.js';

export const UNIVERSITY_PORTICO = -51.463;
export const UNIVERSITY_FRONT_LINE = 36.595;
export const UNIVERSITY_GATE_LINE = 48.46;

const edge = UNIVERSITY_PORTICO - 5.45,
    end = UNIVERSITY_PORTICO + 5.45;

// a row of trunks separates the college walk from the traffic on Pionerskaya
export const prepareUniversityCampusWalk = (cityData, {estate, tiles, path, block, glow}) => {
    const {f, tree, railing, plantedBed} = estate(1710);
    const rand = random(1967);
    cityData.plan.roads[333].treeGaps = [{side: 1, from: 0, to: 151}];
    const hat = 0x32_35_35;
    railing(-81.133, 19.215, -81.133, 47.432, hat, 2.053, 13);
    railing(-81.133, 47.432, -78.849, UNIVERSITY_GATE_LINE, hat, 2.053, 13);
    railing(-78.849, UNIVERSITY_GATE_LINE, edge, UNIVERSITY_GATE_LINE, hat, 2.053, 13);
    railing(end, UNIVERSITY_GATE_LINE, 14.585, UNIVERSITY_GATE_LINE, hat, 2.053, 13);
    railing(14.585, UNIVERSITY_GATE_LINE, 29.884, 49.172, hat, 2.053, 13);
    block(f, UNIVERSITY_PORTICO, UNIVERSITY_GATE_LINE, 10.966, 0.091, 2.102, 'rail');
    block(f, UNIVERSITY_PORTICO, UNIVERSITY_FRONT_LINE + 2.18, 13.422, 4.469, 0.719);

    const pave = (x, z, u, v, material, h) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            material,
            h,
        );

    pave(
        UNIVERSITY_PORTICO - 10.472,
        UNIVERSITY_FRONT_LINE - 0.073,
        UNIVERSITY_PORTICO + 10.388,
        UNIVERSITY_GATE_LINE + 0.254,
        2,
        0.021,
    );

    pave(-75.626, UNIVERSITY_GATE_LINE - 0.204, 18.792, 52.218, false, 0.014);
    pave(-70.413, UNIVERSITY_FRONT_LINE - 0.165, 25.884, UNIVERSITY_FRONT_LINE + 0.745, 2, 0.017);
    path(f, UNIVERSITY_PORTICO - 6.377, 41.313, UNIVERSITY_PORTICO + 6.424, 41.313, 1.642);

    for (const s of [-1, 1]) {
        glow(f, UNIVERSITY_PORTICO + s * 4.812, UNIVERSITY_FRONT_LINE + 2.86, 3.682, 0xff_e2_b9);

        path(
            f,
            UNIVERSITY_PORTICO + s * 4.842,
            41.42,
            UNIVERSITY_PORTICO + s * 4.842,
            UNIVERSITY_GATE_LINE - 0.426,
            1.91,
        );
    }

    for (const [x, z, height, kind] of [
        [-78.021, 52.964, 14.273, 0],
        [-66.325, 53.562, 11.247, 6],
        [-57.613, 53.74, 12.95, 6],
        [-38.263, 53.667, 9.464, 6],
        [-32.477, 54.164, 12.136, 6],
        [-18.912, 53.417, 10.145, 0],
        [-2.649, 53.093, 13.544, 6],
        [7.218, 53.521, 16.118, 7],
        [12.483, 53.778, 15.791, 7],
        [20.447, 53.584, 15.683, 0],
        [22.425, 53.475, 12.571, 6],
        [32.942, 54.13, 13.633, 0],
        [-74.846, 44.573, 17.432, 7],
        [-63.197, 43.325, 12.614, 0],
        [-41.731, 45.756, 15.864, 6],
        [-36.723, 42.452, 18.911, 7],
        [-26.644, 41.411, 15.118, 2],
        [-24.824, 46.433, 16.841, 7],
        [-16.415, 44.124, 13.428, 6],
        [-5.523, 45.414, 12.111, 3],
        [3.526, 41.324, 14.656, 7],
        [14.738, 42.664, 14.899, 0],
        [18.827, 46.836, 19.825, 7],
        [22.942, 44.954, 15.626, 6],
        [27.818, 42.217, 16.627, 6],
    ]) {
        tree(x, z, height, kind);
    }

    for (let i = 0; i < 48; i++) {
        const x = -79.344 + 107.656 * rand();

        if (x > UNIVERSITY_PORTICO - 10.46 && x < UNIVERSITY_PORTICO + 10.43) {
            continue;
        }

        plantedBed(x, 44.667 + 2.674 * rand(), 0.757 + rand() * 0.781, i % 6 === 0 ? 1 : 2);
    }

    for (let i = 0; i < 31; i++) {
        plantedBed(-10.822 + 0.561 * i, 53.176 + rand() * 0.312, 0.803 + rand() * 0.236, 2);
    }

    for (let i = 0; i < 31; i++) {
        tree(
            27.411 + 47.438 * rand(),
            -12.324 + 49.623 * rand(),
            12.512 + 6.836 * rand(),
            i % 3 ? 6 : 0,
        );
    }

    for (let i = 0; i < 21; i++) {
        tree(
            -49.672 + 59.138 * rand(),
            -13.693 + 28.112 * rand(),
            9.175 + 5.267 * rand(),
            i % 3 ? 0 : 6,
        );
    }
};
