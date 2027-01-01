import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

// measured along the shop walls, looking at each storefront
export const coolers = {x: 5.186, w: 4.118, depth: 1.393};
export const loadingDoor = {x: -0.724, w: 2.329, depth: 0.493};
export const utilityRoom = {x: 0.114, w: 8.871, depth: 6.924};
export const gardenStore = {x: -2.184, w: 4.795, depth: 3.214};
export const stockRoom = {x: -5.128, w: 2.301, depth: 0.937};
export const loadingRail = {x: 0.532, w: 5.142, depth: 1.603};
export const gardenPosts = [2.193, 3.994];

// the truck faces the street and leaves room to approach the loading door
export const groceryTruck = [257.624, -86.678, -0.041];
export const groceryBins = [206.43, -84.971, Math.PI / 2 - 0.041];

export const groceryScreens = [
    [206.398, -80.513, -0.027, 3.932],
    [204.388, -81.397, Math.PI / 2 - 0.032, 1.879],
];

export const prepareStoreCourts = (
    cityData,
    f,
    {frame, pave, apron, tileArea, glow, block, entry},
) => {
    pave(f, 102, -80, 159, -57);
    pave(f, 123, -78, 194, -43);
    pave(f, 168, -58.72, 184, -51.4, 2, cityData.plantingCover);
    pave(f, 172.5, -63.7, 175.2, -52.39, 6, cityData.plantingCover);
    pave(f, 189.84, -61.34, 197.41, -39.36, 6, cityData.plantingCover);
    pave(f, 172.1, -43, 198, -29.77, 6, cityData.plantingCover);
    pave(f, 134, -99, 146, -70, 6);
    pave(f, 168, -99, 184, -70, 6);
    pave(f, 180, -72, 257, -68, 6);
    pave(f, 216, -79, 259, -70);
    pave(f, 250, -103, 263, -72, 6);
    pave(f, 256, -89, 263, -72);
    pave(f, 198, -70, 302, -65, 6);

    const wall = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);

    for (const [id, i, {x, w, depth}, h] of [
        [2556, 1, coolers, 2.482],
        [2556, 2, loadingDoor, 3.041],
        [2556, 0, utilityRoom, 3.519],
        [2558, 0, gardenStore, 3.465],
        [2558, 3, stockRoom, 3.473],
        [2558, 1, loadingRail, 0.878],
    ]) {
        block(wall(id, i), x, depth / 2, w, depth, h);
    }

    const west = wall(2556, 3);
    block(west, -8.773, 0.58, 1.583, 0.194, 4.031, 'wall', 0.848);

    for (const x of [1.859, 8.554]) {
        block(west, x, 0.517, 0.437, 0.427, 0.571);
    }

    const rear = wall(2558, 0);

    for (const x of gardenPosts) {
        block(rear, x, 2.979, 0.107, 0.107, 2.878, 'rail');
    }

    glow(rear, 1.245, 0.536, 2.497, 0xff_e6_c4);
    glow(wall(2556, 2), loadingDoor.x, 0.765, 2.53, 0xff_ea_bd);
    glow(wall(2556, 1), -7.06, 0.366, 2.49, 0xff_e8_b6);

    const [x, z, a] = groceryTruck;
    block(f, x, z, 2.189, 6.109, 3.371, 'wall', a);
    block(f, groceryBins[0], groceryBins[1], 5.853, 2.352, 2.458, 'wall', groceryBins[2]);

    for (const [u, v, angle, w] of groceryScreens) {
        block(f, u, v, w, 0.112, 1.859, 'rail', angle);
    }

    for (const [side, left, right, width] of [
        [west, -9.661, 10.996, 2.819],
        [wall(2556, 2), -17.41, 16.3, 1.829],
        [wall(2556, 1), 1.389, 9.615, 1.834],
        [wall(2558, 2), -17.317, 16.737, 1.9],
        [wall(2558, 3), -10.867, 10.249, 1.729],
        [rear, -4.932, 4.368, 3.366],
    ]) {
        pave(side, left, 0, right, width, 7, cityData.plantingCover);
        tileArea(side, left, 0, right, width);
    }

    for (const [x1, z1, x2, z2] of [
        [134.837, -101.362, 138.386, -70.531],
        [134.772, -107.454, 148.235, -92.267],
        [143.571, -117.541, 148.072, -105.221],
        [163.211, -112.612, 173.669, -100.045],
        [172.551, -109.515, 178.391, -71.141],
        [204.117, -88.304, 212.643, -80.022],
        [208.924, -102.595, 213.136, -72.699],
        [211.975, -108.892, 228.946, -96.989],
        [243.953, -108.879, 258.84, -98.338],
        [253.337, -102.727, 260.331, -77.947],
    ]) {
        apron(f, x1, z1, x2, z2, -0.024, cityData.plantingCover);
    }

    entry(743, -1, 24.245, 28.274);
    entry(743, -1, 62.76, 68.569);
    entry(743, -1, 98.446, 103.376);
    entry(743, -1, 144.833, 149.922);
};

export const placeStoreCars = ({podlipki}, park, byEntrance = false) => {
    // the loading lane replaces a kerb space on Grabina
    if (byEntrance) {
        park(...podlipki.at(174.209, -79.956), -0.068, false, -0.024, true);
        return;
    }

    for (const [x, z, a] of [
        [139.888, -96.383, 0.024],
        [142.908, -96.648, 0.054],
        [215.562, -105.441, 0.046],
        [218.182, -105.461, 0.047],
        [220.744, -105.308, -0.066],
        [223.317, -105.353, -0.078],
        [216.279, -99.658, 2.962],
        [219.166, -99.644, 0.051],
        [222.035, -99.622, 0.069],
        [246.384, -103.511, 0.021],
        [249.569, -103.469, -0.031],
    ]) {
        park(...podlipki.at(x, z), a, false, -0.024, true);
    }
};
