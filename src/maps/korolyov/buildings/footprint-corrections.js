import {
    getCampusTowerFootprint,
    getCampusDormitoryFootprint,
    getCampusMainHallFootprint,
} from '../streets/2-ya-institutskaya/campus-plots.js';

// keep the kerb, turning radius and visible street corners consistent with the physical walls
export const getAdjustedBuildingFootprint = (id, xy) => {
    if (id === 14_878 || id === 14_905) {
        return xy.map((v, i) => (i % 2 ? v - 22 : v));
    }

    switch (id) {
        case 12_248: {
            return [29_286, -12_010, 29_311, -11_756, 29_185, -11_744, 29_160, -11_998];
        }

        case 14_799: {
            return [28_052, -14_841, 28_255, -14_866, 28_272, -14_722, 28_070, -14_698];
        }

        case 14_902: {
            return [29_672, -13_632, 29_979, -13_649, 29_987, -13_491, 29_681, -13_475];
        }

        case 9149: {
            return [
                2414, -34_730, 2592, -34_730, 2593, -34_544, 2704, -34_541, 2704, -34_416, 2416,
                -34_416,
            ];
        }

        case 9641: {
            return [
                1515, -38_094, 1865, -38_071, 1857, -37_956, 1655, -37_969, 1648, -37_861, 1705,
                -37_857, 1693, -37_668, 1636, -37_672, 1629, -37_565, 1831, -37_552, 1823, -37_435,
                1474, -37_458, 1489, -37_682, 1448, -37_684, 1460, -37_873, 1501, -37_870,
            ];
        }

        case 9648: {
            return [
                2956, -37_821, 3030, -37_799, 3045, -37_849, 3126, -37_824, 3111, -37_774, 3186,
                -37_751, 3144, -37_612, 2914, -37_682,
            ];
        }

        case 9642: {
            return [2257, -38_588, 2425, -38_583, 2422, -38_468, 2254, -38_473];
        }

        case 9649: {
            return [1782, -36_792, 1957, -36_794, 1962, -36_427, 1788, -36_425];
        }

        case 9647: {
            return [
                2595, -36_921, 2618, -37_178, 2684, -37_172, 2677, -37_103, 2959, -37_077, 2966,
                -37_147, 3048, -37_139, 3025, -36_885,
            ];
        }

        case 9669: {
            return [
                2171, -36_554, 2279, -36_549, 2282, -36_579, 2351, -36_576, 2345, -36_507, 2317,
                -36_512, 2312, -36_448, 2342, -36_445, 2337, -36_353, 2235, -36_360, 2237, -36_448,
                2167, -36_457,
            ];
        }

        case 9651: {
            return [781, -35_401, 738, -35_112, 606, -35_131, 648, -35_421];
        }

        case 9653: {
            return [1129, -34_676, 1102, -34_449, 1010, -34_461, 1038, -34_687];
        }

        case 9656: {
            return [1102, -35_069, 1132, -35_279, 1232, -35_265, 1203, -35_055];
        }

        case 9657: {
            return [427, -35_629, 399, -35_418, 208, -35_443, 236, -35_655];
        }

        case 9672: {
            return [97, -35_061, 394, -35_061, 394, -34_929, 97, -34_929];
        }

        case 9457: {
            return [
                -888, -34_616, -1224, -34_626, -1220, -34_754, -986, -34_747, -987, -34_700, -952,
                -34_699, -951, -34_746, -884, -34_744,
            ];
        }

        // the ward and its eastern wing meet along the south facade
        case 9461: {
            return [-439, -35_272, -440, -35_075, -569, -35_077, -568, -35_274];
        }

        case 9534: {
            return [
                -440, -35_075, -439, -35_175, -324, -35_172, -323, -35_216, -254, -35_215, -255,
                -35_170, -182, -35_169, -184, -35_069,
            ];
        }

        case 8880: {
            // eastern wing and connecting passage, number 1 has a separate address
            return [
                -1133, -33_394, -1042, -34_015, -1298, -34_053, -1282, -34_159, -882, -34_101, -989,
                -33_373,
            ];
        }

        case 1422: {
            return getCampusDormitoryFootprint();
        }

        case 1423: {
            return getCampusTowerFootprint();
        }

        case 1425: {
            return getCampusMainHallFootprint();
        }

        case 2422: {
            // Kalinina 15, southern end along Oktyabrskaya
            return [
                -32_287, -6915, -32_370, -6277, -32_198, -6255, -32_187, -6341, -32_216, -6345,
                -32_161, -6763, -32_133, -6760, -32_116, -6893,
            ];
        }

        case 3872: {
            // opposite doors face the plaza and the park-side pavement
            return [-19_553, -26_456, -19_479, -26_404, -19_525, -26_338, -19_599, -26_390];
        }

        case 4017: {
            return xy.map((v, k) => v + (k % 2 ? 7 : -65));
        }

        case 4134: {
            // loading aisle behind Tikhonravova, along the short end wall
            return [
                -13_268, -30_337, -13_230, -31_119, -13_076, -31_112, -13_111, -30_393, -12_959,
                -30_386, -12_972, -30_110, -13_129, -30_119, -13_119, -30_329,
            ];
        }

        case 8466: {
            // the gate and the footway pass the west wall of the wash
            return [-7996, -25_984, -8097, -25_961, -8117, -26_046, -8015, -26_069];
        }

        case 8628: {
            // the northern loading wing faces the inside of a tight bend on Voennykh Stroiteley
            return [
                -3673, -25_217, -3707, -24_327, -3833, -24_244, -3934, -24_396, -3880, -24_432,
                -3849, -25_211, -3760, -25_225, -3759, -25_243, -3728, -25_247,
            ];
        }

        case 8630: {
            return [-3193, -23_905, -3104, -23_873, -3150, -23_739, -3240, -23_770];
        }

        case 9022: {
            // the two-storey shop on Kirova, next to the newly built bus shelter
            return [3732, -23_166, 3895, -23_217, 3933, -23_075, 3771, -23_029];
        }

        case 9026: {
            return [
                2523, -23_192, 2643, -23_204, 2758, -23_261, 2814, -23_156, 2703, -23_089, 2554,
                -23_077,
            ];
        }

        case 9029: {
            return [2018, -23_396, 2218, -23_364, 2201, -23_256, 2001, -23_288];
        }

        case 9145: {
            // drive round the west end of the south wing of Kirova 48A
            return [
                6626, -34_442, 6832, -33_802, 6176, -33_592, 6218, -33_463, 7000, -33_713, 6752,
                -34_482,
            ];
        }

        case 9171: {
            return xy.map((v, k) => v - (k % 2 ? 34 : 28));
        }

        case 9173: {
            return xy.map((v, k) => (k % 2 ? v : v - 58));
        }

        case 9219: {
            // the new line of shop windows extends south towards Mortadel
            return [837, -31_651, 903, -31_642, 875, -31_436, 809, -31_445];
        }

        case 9615: {
            // the corner entrance faces the bus loop on ulitsa Lenina
            return [-2813, -48_171, -2682, -48_134, -2766, -47_827, -2939, -47_876, -2866, -48_138];
        }

        default: {
            return xy;
        }
    }
};
