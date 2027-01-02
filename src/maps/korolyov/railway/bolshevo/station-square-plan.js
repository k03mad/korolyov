import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';
import {prepareIsaevaSquare} from '../../streets/isaeva/station-square-plan.js';
import {prepareTsvetaevoyWorkshopSquare} from '../../streets/mariny-tsvetaevoy/service-plan.js';
import {
    getNesterenkoOfficeOutline,
    prepareNesterenkoOfficeYard,
} from '../../streets/nesterenko/office-plan.js';
import {prepareTikhomirovoyGardens} from '../../streets/tikhomirovoy/housing-plan.js';

import {prepareBolshevoEastSquare, getBolshevoEastFootprint} from './east-square-plan.js';
import {prepareMarketYard} from './forecourt/market-yard-plan.js';
import {
    prepareBolshevoShopRows,
    bolshevoTerraceTables,
    mallEntrances,
} from './forecourt/shop-rows-plan.js';
import {prepareViaductParking} from './forecourt/viaduct-parking-plan.js';
import {prepareBolshevoMarketApproach, getBolshevoMarketOutline} from './north-market-plan.js';
import {prepareBolshevoSouthSide} from './south-side-plan.js';
import {prepareBolshevoHallGrounds} from './station-hall-plan.js';
import {prepareBolshevoWarehouseYard} from './warehouse-plan.js';

export const bolshevoTerracePoles = [
    [-650.829, -1282.783, -0.115],
    [-623.433, -1280.012, -0.32],
    [-604.359, -1292.47, -0.739],
];

// the continuous upper wall bridges the recessed loading dock, used by cars along the service lane
const loadingAt = [-613.7, -1455.1, 2.09625435];

const workshop = [
    [45.159, -1.62],
    [42.629, -5.64],
    [15.002, -5.944],
    [11.791, -2.783],
    [2.632, -1.636],
    [-0.244, -4.921],
    [-20.067, -5.261],
    [-21.812, -2.081],
    [-41.32, -0.89],
];

const deliveryBays = xy => {
    const [x, z, a] = loadingAt,
        c = Math.cos(a),
        s = Math.sin(a);

    return [
        ...xy.slice(0, 22),
        ...workshop.flatMap(([u, v]) => [(x + c * u - s * v) * 10, (z + s * u + c * v) * 10]),
    ];
};

// the shopfront stands behind the pavement and the fenced terrace of the corner cafe
export const getBolshevoStationOutline = (i, xy) => {
    if (i === 5751) {
        return getNesterenkoOfficeOutline();
    }

    if (i === 5771 || i === 5772) {
        return getBolshevoMarketOutline(i);
    }

    if (i === 5781) {
        return [-4817, -13_724, -4853, -13_723, -4856, -13_798, -4819, -13_799];
    }

    if (i === 5803) {
        return [-2200, -15_051, -2101, -14_962, -2344, -14_694, -2442, -14_783];
    }

    if (i === 5804) {
        return [-1456, -14_873, -1457, -14_739, -1781, -14_742, -1780, -14_876];
    }

    if (i === 5805) {
        return [-2226, -14_602, -2225, -14_493, -2538, -14_490, -2540, -14_599];
    }

    if (i === 5807) {
        return [-1339, -14_595, -1338, -14_489, -1920, -14_482, -1921, -14_588];
    }

    if (i === 5813) {
        return [-3966, -13_900, -4025, -13_897, -4032, -13_997, -3972, -14_001];
    }

    if (i === 5814) {
        return [-3622, -14_011, -3628, -14_049, -3546, -14_062, -3539, -14_025];
    }

    if (i === 5823) {
        return [-3547, -15_702, -3577, -15_624, -3737, -15_685, -3707, -15_764];
    }

    if (i === 5818) {
        return [-3453, -15_997, -3496, -15_892, -3626, -15_946, -3583, -16_050];
    }

    if (i === 5820) {
        return [-3343, -16_278, -3398, -16_137, -3499, -16_176, -3444, -16_317];
    }

    if (i === 5825) {
        return [-3594, -16_231, -3633, -16_131, -3750, -16_177, -3711, -16_277];
    }

    if (i === 5829) {
        return [-2560, -16_644, -2596, -16_565, -2840, -16_675, -2804, -16_754];
    }

    if (i === 5831) {
        return [
            -2863, -16_621, -2794, -16_591, -2826, -16_515, -2723, -16_471, -2681, -16_568, -2607,
            -16_536, -2683, -16_358, -2913, -16_456, -2923, -16_482,
        ];
    }

    if (i === 5835) {
        return [-3223, -16_566, -3273, -16_455, -3375, -16_501, -3325, -16_612];
    }

    if (i === 5836) {
        return [-3532, -16_702, -3573, -16_599, -3689, -16_645, -3649, -16_748];
    }

    if (i === 5850) {
        return [-299, -16_612, -217, -16_572, -266, -16_470, -348, -16_510];
    }

    if (i === 5899) {
        return [-359, -16_731, -383, -16_689, -473, -16_742, -448, -16_783];
    }

    if (i === 5849) {
        return [-474, -17_297, -407, -17_246, -488, -17_138, -556, -17_189];
    }

    if (i === 5848) {
        return [-768, -17_897, -666, -17_884, -680, -17_777, -782, -17_790];
    }

    if (i === 5720) {
        return [-145, -17_722, -60, -17_653, -172, -17_514, -257, -17_583];
    }

    if (i === 5854) {
        return [
            -522, -15_465, -510, -15_494, -573, -15_521, -520, -15_648, -396, -15_597, -461,
            -15_440,
        ];
    }

    if (i === 5855) {
        return [
            -524, -16_046, -497, -16_110, -479, -16_103, -471, -16_123, -420, -16_102, -428,
            -16_082, -384, -16_064, -395, -16_039, -372, -16_029, -388, -15_990,
        ];
    }

    if (i === 5856) {
        return [
            -404, -15_792, -332, -15_966, -241, -15_928, -281, -15_833, -239, -15_816, -272,
            -15_737,
        ];
    }

    if (i === 5719) {
        return [-170, -18_610, 61, -18_490, 22, -18_415, -209, -18_536];
    }

    if (i === 5734) {
        return [
            -329, -18_053, -272, -18_146, -302, -18_165, -260, -18_233, -229, -18_214, -211,
            -18_244, -134, -18_196, -221, -18_056, -135, -18_003, -187, -17_919, -258, -17_963,
            -238, -17_996,
        ];
    }

    if (i === 5727) {
        return [-114, -16_694, -135, -16_653, -222, -16_698, -201, -16_739];
    }

    if (i === 5728) {
        return [-108, -16_884, -146, -16_825, -262, -16_901, -224, -16_960];
    }

    if (i === 5852) {
        return [-967, -16_016, -932, -16_099, -823, -16_053, -858, -15_970];
    }

    if (i === 5863) {
        return [-1161, -14_161, -940, -14_125, -955, -14_036, -1176, -14_073];
    }

    if (i === 5862) {
        return [-1081, -14_358, -1124, -14_206, -1202, -14_229, -1159, -14_380];
    }

    if (i === 5861) {
        return [-482, -14_212, -579, -13_973, -678, -14_013, -581, -14_252];
    }

    if (i === 5871) {
        return [-3929, -13_810, -3929, -13_846, -3836, -13_849, -3835, -13_813];
    }

    if (i === 5809 || i === 5812 || i === 5802) {
        return getBolshevoEastFootprint(i);
    }

    if (i === 5738) {
        return [...xy.slice(0, 4), -4926.8, -14_728.2, -4849.5, -15_319.1];
    }

    if (i === 5783) {
        return [...xy.slice(0, 4), -4847.7, -14_411.2, -4879.6, -14_712.2];
    }

    if (i === 5760) {
        return deliveryBays(xy);
    }

    if (i === 5782) {
        return [-4458, -14_257, -4454, -14_097, -4702, -14_079, -4748, -14_143];
    }

    if (i === 5736) {
        return [...xy.slice(0, 16), -5972, -13_086, -6288, -12_888, -6470, -12_878];
    }

    return xy;
};

// OSM ways 66330727 and 150976389 form a continuous drive behind the station shops
export const adjustBolshevoMarketLane = links => {
    // названия улиц меняются у поворота к автомойке, за остановкой
    const station = links[2253];
    const school = links[2302];
    station[0] = links[2313][0];
    station[5].push(...school[5].slice(2, 6));
    station[6].push(5);
    school[5].splice(0, 4);
    school[6] = [0, 1, 3, 4];

    const approach = links[2273];

    approach[5].push(
        -5476,
        -16_144,
        -5529,
        -16_147,
        -5630,
        -16_155,
        -5894,
        -15_039,
        -6107,
        -14_681,
        -6562,
        -14_042,
        -6537,
        -13_879,
        -6464,
        -13_873,
        -5773,
        -13_926,
        -5690,
        -13_959,
    );

    approach[6] = [0, approach[5].length / 2 - 1];
};

export const bolshevoMarketGlobes = [
    [-636.733, -1402.587],
    [-628.019, -1401.775],
    [-619.43, -1400.931],
    [-611.043, -1400.116],
    [-602.76, -1399.417],
    [-593.46, -1400.317],
    [-586.559, -1408.723],
    [-581.912, -1421.749],
    [-579.146, -1431.417],
    [-576.145, -1440.649],
    [-573.176, -1450.02],
    [-571.974, -1463.838],
];

const marketYard = ({frame, tiles, glow, block, entry, pad}) => {
    const origin = frame(0, 0);

    const paving = (a, b, c, d, pattern = 3, level = -0.019) =>
        tiles(origin, [a, b, c, d], pattern, level);

    // black and white kerbs separate the red brick walk from the parking bays
    paving([-646, -1419], [-591, -1412.51], [-591.2, -1398.228], [-645, -1403.041]);

    paving(
        [-598, -1420],
        [-573.172, -1420],
        [-571.944, -1396.991],
        [-599.573, -1399.137],
        3,
        -0.022,
    );

    paving([-595, -1411], [-585.777, -1456.477], [-569.3, -1453.043], [-579.31, -1410], 3, -0.016);

    paving(
        [-591.333, -1494.012],
        [-562.617, -1490.98],
        [-570.22, -1448.198],
        [-594.12, -1450],
        3,
        -0.02,
    );

    paving(
        [-657.316, -1407.127],
        [-609.07, -1476.24],
        [-594, -1462],
        [-636.86, -1403.619],
        'asphalt',
    );

    paving(
        [-610.79, -1472.05],
        [-590.28, -1510.44],
        [-571.874, -1499.103],
        [-606.18, -1452],
        'asphalt',
        -0.03,
    );

    paving(
        [-656.974, -1404.849],
        [-589.401, -1398.534],
        [-577.516, -1392.81],
        [-654, -1386.49],
        'asphalt',
    );

    paving(
        [-647.003, -1389.776],
        [-575.142, -1394.24],
        [-577.171, -1382.393],
        [-646.363, -1376.401],
        'asphalt',
        -0.03,
    );

    for (const [x, z] of bolshevoMarketGlobes) {
        block(origin, x, z, 0.129, 0.129, 3.368, 'pole');
        glow(origin, x, z, 3.216, 0xff_e6_bd);
    }

    for (const [x, z] of [
        [-621, -1406.611],
        [-607.137, -1405.44],
        [-594, -1403.261],
        [-583.061, -1430.889],
        [-577.882, -1463.244],
    ]) {
        glow(origin, x, z, 3.871, 0xff_e2_b2);
    }

    for (let i = 0; i < 3; i++) {
        const [x, z, d, u, a, used] = [
            [-631.446, -1397.738, 289, 314, 0.077, '1101110'],
            [-607.545, -1396.967, 316, 342, 0.075, '011101'],
            [-619.514, -1382.541, 289, 347, 3.067, '101000101111001011'],
        ][i];

        pad(
            origin,
            x,
            z,
            a,
            Array.from(used, itemAngle => itemAngle === '1'),
            2.768,
        );

        entry(2273, i === 2 ? 1 : -1, d, u);
    }

    const rear = frame(...loadingAt);
    pad(rear, 30.206, 1.235, 0.015, [true, true, false, true, false, true, true], 2.723);
    pad(rear, 9.981, 0.732, -0.119, [false, true, true], 2.71);
    entry(2273, -1, 136, 270);
};

const stationPassage = ({frame, tiles, glow, block, pad, entry}) => {
    const origin = frame(0, 0);
    const corner = frame(-559.2, -1558.3, -1.32696);
    const cafe = frame(-569.6, -1491.3, -1.494269);
    const rear = frame(-577.1, -1491.8, -1.49745);
    const yard = (q, pattern = 'asphalt') => tiles(origin, q, pattern, -0.026);

    yard([
        [-561.11, -1608.2],
        [-537.623, -1604.169],
        [-542.386, -1554.6],
        [-574.64, -1561.4],
    ]);

    yard(
        [
            [-570.532, -1563.042],
            [-542.112, -1556.92],
            [-548.935, -1525.554],
            [-578.842, -1532.438],
        ],
        3,
    );

    yard(
        [
            [-573.59, -1538.224],
            [-548.081, -1531.89],
            [-558.813, -1486.668],
            [-577.522, -1488.331],
        ],
        3,
    );

    yard([
        [-585.21, -1514.889],
        [-577.323, -1555.419],
        [-565.342, -1550.573],
        [-576.221, -1507.552],
    ]);

    yard([
        [-592.39, -1496.166],
        [-585.745, -1518.144],
        [-568.52, -1517.472],
        [-568.221, -1486.068],
    ]);

    yard([
        [-564.272, -1613.217],
        [-549.66, -1614.527],
        [-565.532, -1552.279],
        [-577.822, -1553.434],
    ]);

    for (const [x, z] of [
        [7.71, 2.593],
        [15.117, 2.673],
        [30.445, 2.874],
        [40.967, 2.668],
    ]) {
        glow(corner, x, z, 3.728, 0xff_dd_b5);
    }

    for (const [x, z] of [
        [5.622, 1.76],
        [18.721, 2.22],
        [26.844, 1.992],
    ]) {
        glow(cafe, x, z, 3.426, 0xff_d6_9d);
    }

    block(cafe, 18.483, 1.041, 10.45, 1.52, 1.041, 'wall');
    pad(corner, 7.925, 5.096, 0, [false, true, false, true, true], 2.958);
    pad(rear, 8.376, -3.509, Math.PI, [true, false, true, true, false], 2.919);
    entry(2268, 1, 206.72, 229.175);
    entry(2268, 1, 248.21, 254.64);
    entry(2273, -1, 125.09, 143.997);
};

export const bolshevoSquareMasts = [
    [-461.587, -1389.419, 3.075],
    [-470.122, -1406.816, -0.062],
    [-498.651, -1449.302, 1.671],
    [-494.242, -1484.814, 1.69],
    [-488.466, -1527.542, 1.672],
    [-552.661, -1540.77, -1.323],
    [-557.541, -1515.312, -1.344],
    [-566.027, -1479.663, -1.416],
];

const eastShops = (cityData, {frame, glow, tiles, estate, block}) => {
    const origin = frame(0, 0);
    const {railing} = estate(origin);

    tiles(
        origin,
        [
            [-501.276, -1536.667],
            [-462.255, -1531.257],
            [-470.857, -1464.373],
            [-504.721, -1469.388],
        ],
        3,
        -0.022,
    );

    tiles(
        origin,
        [
            [-503.946, -1477.77],
            [-484.633, -1477.143],
            [-468.921, -1419.321],
            [-494.024, -1420.599],
        ],
        3,
        -0.024,
    );

    const front = frame(-487.96, -1471.22, 1.46521);
    const mall = frame(-484.95, -1531.91, 1.701);

    const ring = cityData.architecture[5738].loops[0];
    const width = Math.hypot(ring[4] - ring[6], ring[5] - ring[7]) * 0.1;

    for (const [i, {offset, h, w, depth}] of mallEntrances) {
        const x = (width * (i + 0.5)) / 10 + offset;
        block(mall, x, depth ? 0.876 + depth * 0.5 : 1.066, w, depth ?? 0.966, h);
    }

    block(front, 3.27, 0.971, 4.961, 1.184, 0.251);
    block(front, 5.836, 1.449, 0.102, 0.136, 3.43, 'pole');
    block(front, 18.19, 1.21, 4.151, 1.341, 0.42);
    block(front, 22.304, 1.183, 4.231, 1.647, 0.47);
    block(front, 28.58, 1.157, 3.45, 1.503, 0.41);

    for (const x of bolshevoTerraceTables) {
        block(front, x, 3.372, 3.247, 2.677, 1.011);
    }

    block(front, 12.642, 5.138, 8.666, 0.062, 0.911, 'rail');

    for (const x of [8.31, 16.974]) {
        block(front, x, 3.47, 0.057, 3.369, 0.911, 'rail');
    }

    for (const u of [4.326, 20.913, 35.888, 54.887]) {
        glow(mall, u, 1.787, 4.521, 0xff_dd_a9);
    }

    for (const u of [2.77, 11.93, 19.676, 26.357]) {
        glow(front, u, 2.528, 3.126, 0xff_db_c1);
    }

    for (const [id, shift, distances] of [
        [2267, 7.127, [16.231, 20.523, 25.253, 34.4, 39.738, 44.678, 49.691]],
        [2266, 3.062, [27.117, 31.084, 35.141, 38.946]],
    ]) {
        const road = cityData.plan.roads[id];

        for (const d of distances) {
            const a = road.at(d - 1.071, shift),
                b = road.at(d + 1.071, shift);

            railing(a.x, a.z, b.x, b.z, id === 2266 ? 0xa8_23_1f : 0x2a_5b_9e, 0.591, 15);
        }
    }
};

const schoolPlaza = (cityData, {frame, glow, tiles, entry, pad, estate, block}) => {
    const shops = cityData.architecture[120];
    const front = getCourtyardEdgeFrame(frame, shops, 2);
    const west = getCourtyardEdgeFrame(frame, shops, 1);
    const east = getCourtyardEdgeFrame(frame, shops, 3);
    block(front, 3.659, 1.359, 22.633, 2.822, 3.221);
    block(front, -5.574, 3.277, 1.746, 0.889, 0.876);
    block(front, -8.713, 0.5, 1.656, 0.742, 0.161);
    block(front, 6.417, 2.963, 1.142, 0.564, 0.216);
    block(front, 13.314, 3.163, 1.117, 0.942, 0.247);
    block(west, -0.644, 0.973, 2.887, 1.675, 0.697);

    for (const x of [0.062, 6.575]) {
        block(east, x, 2.273, 0.098, 0.098, 3.113, 'pole');
    }

    for (let i = 0; i < 5; i++) {
        block(
            frame(-467.11 - 0.732 * i, -1391.878 + 0.368 * i, -1.517 + i * 0.072),
            0,
            0,
            1.019,
            0.445,
            1.149,
            'rail',
        );
    }

    glow(front, -9.443, 0.53, 2.964, 0xa9_fe_88);
    glow(west, -0.653, 1.593, 3.133, 0xfc_df_b9);
    const origin = frame(0, 0);

    tiles(
        origin,
        [
            [-491.93, -1396.167],
            [-438.643, -1398.334],
            [-438.85, -1369.923],
            [-493.295, -1366.671],
        ],
        'asphalt',
        -0.022,
    );

    tiles(
        origin,
        [
            [-490.117, -1405.181],
            [-447.784, -1406.869],
            [-446.997, -1427.857],
            [-492.541, -1431.183],
        ],
        3,
        -0.023,
    );

    tiles(
        origin,
        [
            [-454.144, -1405.981],
            [-419.397, -1409.12],
            [-423.359, -1421.683],
            [-453.841, -1417.287],
        ],
        3,
        -0.021,
    );

    tiles(
        origin,
        [
            [-461.312, -1398.37],
            [-444.031, -1399.645],
            [-443.492, -1390.535],
            [-459.934, -1389.695],
        ],
        'asphalt',
    );

    tiles(
        origin,
        [
            [-497.194, -1397.873],
            [-478.512, -1396.416],
            [-479.241, -1387.46],
            [-494.373, -1381.767],
        ],
        'asphalt',
    );

    // машины стоят по диагонали к киоску, последний карман у поворота остаётся свободным
    pad(origin, -486.615, -1390.772, 2.77, [true, false, false, false, false, true], 2.873);
    pad(origin, -454.136, -1392.738, 3.083, [true, false, true, true], 2.917);
    entry(2253, 1, 2.284, 17.521);
    entry(2253, 1, 34.428, 51.219);

    for (const [x, z] of [
        [-456.527, -1386.532],
        [-469.417, -1386.423],
        [-470.717, -1408.617],
        [-457.831, -1407.361],
        [-435.106, -1409.845],
    ]) {
        glow(origin, x, z, 3.749, 0xff_dd_b5);
    }

    for (const [x, z] of bolshevoSquareMasts) {
        block(origin, x, z, 0.27, 0.25, 8.678, 'pole');
        glow(origin, x, z, 7.534, 0xff_dc_af);
    }

    const {tree} = estate(origin);

    for (const [x, z, h] of [
        [-441.313, -1372.989, 17.477],
        [-443.817, -1376.351, 13.421],
        [-444.34, -1413.26, 14.261],
        [-457.784, -1446.39, 17.584],
    ]) {
        tree(x, z, h, 0, true);
    }
};

export const prepareBolshevoStationSquare = (cityData, helpers) => {
    prepareBolshevoHallGrounds(cityData, helpers);
    prepareBolshevoWarehouseYard(helpers);
    prepareTsvetaevoyWorkshopSquare(cityData, helpers);
    prepareBolshevoSouthSide(cityData, helpers);
    prepareBolshevoMarketApproach(cityData, helpers);
    prepareNesterenkoOfficeYard(cityData, helpers);
    prepareTikhomirovoyGardens(cityData, helpers);
    prepareBolshevoEastSquare(cityData, helpers);
    prepareIsaevaSquare(cityData, helpers);
    schoolPlaza(cityData, helpers);
    eastShops(cityData, helpers);
    prepareBolshevoShopRows(cityData, helpers);
    prepareMarketYard(cityData, helpers);
    prepareViaductParking(cityData, helpers);
    stationPassage(helpers);
    marketYard(helpers);
    const {frame, tiles, glow, hedge, block} = helpers;

    const origin = frame(0, 0),
        shop = frame(-628.8, -1288.8, -0.05489);

    tiles(
        origin,
        [
            [-648.156, -1289.6],
            [-628.8, -1289.776],
            [-627.143, -1276.743],
            [-647.953, -1277.113],
        ],
        3,
    );

    tiles(
        origin,
        [
            [-629.666, -1289.827],
            [-596.331, -1309.942],
            [-596.969, -1298.34],
            [-628.927, -1276.586],
        ],
        3,
    );

    for (const [x, z] of [
        [-642.2, -1285.722],
        [-631.826, -1286.591],
        [-617.88, -1293.453],
        [-607.843, -1299.94],
    ]) {
        glow(origin, x, z, 3.575, 0xff_dc_b7);
    }

    for (const [x, z] of bolshevoTerracePoles) {
        block(origin, x, z, 0.217, 0.279, 8.65, 'pole');
    }

    const corner = frame(-628.8, -1288.8, -0.55972);

    for (const x of [-14.996, -4.601]) {
        block(shop, x, 0.472, 0.625, 0.779, 3.194, 'wall');
    }

    hedge(shop, -19.135, 5.032, 2.786, 5.032, 0.655, 11);
    hedge(corner, -0.971, 5.627, 8.981, 5.627, 0.539, 11);
    block(shop, -8.461, 4.657, 22.605, 0.144, 0.984, 'rail');
    block(corner, 4.953, 5.449, 9.505, 0.147, 1.591, 'rail');
    block(corner, 9.705, 3.749, 0.18, 2.954, 1.42, 'rail');
};

// разметка, деревья и фонари сохраняют шаг от границы исходных участков
export const alignBolshevoVerges = ({roads}) => {
    const station = roads[2253];
    const school = roads[2302];

    // промежутки в посадках у старого проезда остаются у входа на тропу
    const lane = roads[2305],
        shortLane = roads[2304];

    // разрывы между посадками и местами у бордюра остались за узкой кромкой асфальта
    const east = roads[2223];

    for (const id of [2223, 2391]) {
        const approach = roads[id];

        approach.vergeJunctions = approach.crosses.map(j =>
            j.node.max < east.vergeHalf && j.node.joins.some(e => e.road === east)
                ? {d: j.d, node: {max: east.vergeHalf}}
                : j,
        );
    }

    // сохраняем интервалы случайной расстановки по старой границе въезда к дому 17
    east.vergeJunctions[2] = {d: 241.273, node: {max: east.vergeHalf}};

    // у дома 16 сужается только проезжая часть, посадки остаются за прежней кромкой
    const gardenDrive = roads[2389];
    const driveVerge = {max: gardenDrive.vergeHalf};
    gardenDrive.vergeJunctions = gardenDrive.crosses.map(({d}) => ({d, node: driveVerge}));
    roads[2238].vergeJunctions = roads[2238].crosses.with(0, {d: 0, node: driveVerge});

    const verge = {max: shortLane.vergeHalf};
    shortLane.vergeJunctions = shortLane.crosses.with(0, {d: 0, node: verge});

    lane.vergeJunctions = lane.crosses
        .with(1, {d: lane.crosses[1].d, node: verge})
        .toSpliced(2, 0, {d: 106.828, node: {max: 2.55}});

    // у гостиницы оставляем прежнюю границу посадок и стоянок за тротуаром
    const platform = roads[2313];

    for (const approach of [platform, roads[2246], roads[2308]]) {
        approach.vergeJunctions = approach.crosses.map(j =>
            j.node.joins.some(e => e.road === platform)
                ? {d: j.d, node: {max: platform.vergeHalf}}
                : j,
        );
    }

    const boundary = station.crosses.at(-2);
    station.vergeEnd = boundary.d;
    school.vergeLead = station;
    school.vergeStart = boundary.d - station.length;

    school.vergeJunctions = [
        {d: school.vergeStart, node: boundary.node},
        ...school.crosses.toSpliced(2, 2).map(({d}) => ({d, node: {max: school.vergeHalf}})),
    ];

    school.vergeAt = (d, shift) =>
        d < 0 ? station.at(station.length + d, shift) : school.at(d, shift);
};
