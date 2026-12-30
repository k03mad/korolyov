// keep the kerb, turning radius and visible street corners consistent with the physical walls
export const getAdjustedBuildingFootprint = (id, xy) => {
    switch (id) {
        case 2422: {
            // Kalinina 15, southern end along Oktyabrskaya
            return [
                -32_287, -6915, -32_370, -6277, -32_198, -6255, -32_187, -6341, -32_216, -6345,
                -32_161, -6763, -32_133, -6760, -32_116, -6893,
            ];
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

        case 9145: {
            // drive round the west end of the south wing of Kirova 48A
            return [
                6626, -34_442, 6832, -33_802, 6176, -33_592, 6218, -33_463, 7000, -33_713, 6752,
                -34_482,
            ];
        }

        default: {
            return xy;
        }
    }
};
