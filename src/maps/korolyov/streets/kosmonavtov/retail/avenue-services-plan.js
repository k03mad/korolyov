import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const avenueServiceBuildings = [
    [5390, [5, 1, 4.34]],
    [5055, [7, 3, 13.42]],
    [5054, [7, 1, 6.53]],
];

export const prepareAvenueServices = (
    cityData,
    {frame, block, estate, glow, pave, pad, path, tiles, apron, entry},
) => {
    const facade = (id, index) => getCourtyardEdgeFrame(frame, cityData.architecture[id], index);
    const salon = facade(5390, 7);
    pave(salon, -8.6, 0, 8.67, 5.61);
    block(salon, -3.76, 0.87, 3.49, 1.33, 0.31);
    glow(salon, -3.76, 0.87, 3.17);
    path(salon, -9.83, 4.42, 12.6, 4.42, 2.26, 1);
    const pharmacy = facade(5390, 4);
    pave(pharmacy, -4.62, 0, 4.55, 6.83);
    block(pharmacy, 0, 0.87, 2.67, 1.32, 0.27);
    glow(pharmacy, 0, 0.86, 3.13);

    const clinic = facade(5055, 1);
    pave(clinic, -11.9, 0, 12.52, 5.77);
    block(clinic, 4.47, 1.52, 4.92, 1.52, 0.42);
    block(clinic, -0.64, 1.46, 5.34, 1.37, 0.42);
    glow(clinic, 4.47, 2.14, 4.03);
    const north = facade(5055, 0);
    apron(north, -15.62, 0, 15.71, 15.04);
    entry(1820, 1, 5.2, 12.6);
    path(north, -16.37, 1.9, 16.97, 1.9, 2.32, 1);
    pad(north, 2.28, 6.76, 0, [true, false, true, true, false, true, false, true], 2.84);
    const {bench, plantedBed} = estate(north);
    bench(-8.98, 1.02);
    plantedBed(-11.09, 1.17, 1.39);
    // the clinic and car wash share a through forecourt between their angled walls
    const wash = facade(5054, 0);
    const yard = frame(0, 0, 0);

    tiles(
        yard,
        [
            [-95.3, 832.4],
            [-66.1, 839.9],
            [-67.2, 862.9],
            [-94.3, 861.9],
        ],
        'asphalt',
    );

    tiles(
        yard,
        [
            [-66.5, 843.7],
            [-60.1, 844.1],
            [-60.9, 854.3],
            [-67.1, 853.9],
        ],
        'asphalt',
    );

    entry(1818, 1, 44.6, 54.6);
    pad(wash, -1.3, 18.63, Math.PI, [false, true, true, false, true], 2.85);
    const service = facade(5054, 4);
    apron(service, -14.41, 0, 15.18, 13.32);
    apron(service, 15.18, 3.62, 19.98, 12.84);
    entry(1818, 1, 96.1, 104.7);

    for (const f of [wash, service]) {
        for (const x of [-6.5, 0, 6.5]) {
            glow(f, x, 2.48, 3.81);
        }
    }

    const shop = facade(5054, 3);
    pave(shop, -14.46, 0, 14.37, 5.32, 6);
    path(shop, -14.36, 1.18, 14.4, 1.18, 1.81, 1);
};
