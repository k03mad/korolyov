import {roadBank} from '../../../terrain/road-bank.js';

// the school entrance stands on the high side of the road, clear of the north service drive
export const createKomitetskayaBank = roads =>
    roadBank(roads[798], [
        [96, 7.14, 16.3, 25.9, 39.6, 0],
        [114, 7.27, 14.4, 32.45, 47.7, 0.126],
        [130, 5.64, 12.6, 35.42, 52.7, 0.337],
        [140, 5.22, 11.828, 37.18, 54.6, 0.544],
        [148, 5.11, 11.848, 37.81, 54.4, 0.61],
        [154, 6.17, 12.12, 38.94, 54.4, 0.507],
        [158, 13.69, 23.409, 36.16, 56.71, 0.324],
        [161.1, 17.1, 28.72, 35.618, 48.56, 0.111],
        [163.7, 28.72, 30.18, 34.315, 47.99, 0],
    ]);

export const prepareKomitetskayaApproach = (links, sides, furniture) => {
    // the service road terminates just inside the grounds by the old gym
    const junction = [-26_190, -14_927];
    const loop = links[810];
    loop[5].splice(22, 0, ...junction);
    loop[6] = [0, 3, 11, 14];

    links.push([
        0,
        0,
        39,
        1,
        32,
        [
            ...junction,
            -26_212,
            -15_012,
            -26_231,
            -15_093,
            -26_318,
            -15_181,
            -26_332,
            -15_253,
            -26_335,
            -15_462,
            -26_341,
            -15_937,
        ],
        [0, 6],
    ]);

    sides.push([1, [-26_341, -15_937, -26_367, -15_985], 1.466]);
    furniture.push([2, -27_113, -15_742, '']);
};
