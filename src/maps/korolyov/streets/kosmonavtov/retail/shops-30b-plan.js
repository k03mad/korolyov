import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

export const kosmonavtov30BShopBuildings = [
    [5025, [5, 2, 7.823]],
    [5026, [5, 1, 4.413]],
];

export const kosmonavtov30BWings = [
    [
        [-13.55, -16.03],
        [24.72, -15.93],
        [24.65, -2.5],
        [-13.71, -2.5],
    ],
    [
        [24.739, -8.22],
        [40.96, -8.2],
        [40.95, 7.92],
        [24.62, 7.82],
    ],
    [
        [-13.51, -8.02],
        [-13.71, -2.5],
        [-13.79, 16.03],
        [-40.45, 15.79],
        [-40.96, 2.7],
        [-36.05, 2.73],
        [-36.08, -3.18],
        [-28.76, -3.08],
        [-28.74, -8.09],
    ],
];

export const prepareKosmonavtov30BGrounds = (
    cityData,
    {estate, glow, pave, apron, entry, tiles, pad, block, path},
) => {
    const area = estate(5025),
        {f: frame} = area;

    const walk = createPromenadeLayout(cityData, 4327);

    addBuildingVolumes(cityData.architecture[5025], frame, [
        [-13.55, -16, 24.681, -2.52, 5.193],
        [24.726, -8.21, 40.927, 7.821, 4.85],
        [-40.596, 2.704, -13.677, 15.921, 7.823],
        [-36.09, -3.114, -13.586, 2.768, 7.823],
        [-28.72, -8.073, -13.485, -3.086, 7.823],
    ]);

    // the two supermarket doors line up with the paths across the strip of trees
    pave(frame, -14.761, -21.445, 25.125, -15.763);
    pave(frame, 24.676, -14.403, 41.381, -7.913);
    pave(frame, -36.935, -13.697, -12.969, -2.934);
    pave(frame, -44.18, -5.447, -35.622, 16.947);
    pave(frame, -45.053, -11.982, -31.179, 2.725);
    path(frame, 1.327, -19.638, 1.676, -30.352, 4.624);
    path(frame, 32.87, -11.364, 32.774, -32.84, 3.713);
    path(frame, -26.221, -11.471, -26.054, -13.971, 1.447, 2);
    path(frame, -43.115, -1.207, -46.19, -10.884, 2.462);

    for (const [x, z, width, depth] of [
        [1.382, -17.046, 6.53, 2.201],
        [3.638, -18.919, 1.183, 2.569],
        [32.872, -9.401, 5.407, 2.437],
        [31.219, -12.537, 1.116, 4.392],
        [-17.973, -8.589, 2.806, 1.231],
        [-36.641, 0.976, 1.374, 2.478],
        [-38.592, 2.27, 2.173, 1.074],
    ]) {
        block(frame, x, z, width, depth, 0.49);
        glow(frame, x, z, 2.963, 0xff_e6_c6);
    }

    for (const [x, z] of [
        [-25.662, -8.88],
        [-41.355, 6.337],
        [26.064, 8.514],
        [38.724, 8.361],
        [-4.34, -2.025],
    ]) {
        glow(frame, x, z, 3.117);
    }

    // recessed parking on the Stalingradskoy Bitvy side, apart from the two raised crossings
    const road = cityData.plan.roads[1812];

    const at = (d, k) => {
        const a = road.at(d, k);
        return frame.local(a.x, a.z);
    };

    const park = (start, end, near, deep) =>
        tiles(
            frame,
            [at(start, -near), at(end, -near), at(end, -deep), at(start, -deep)],
            'asphalt',
        );

    park(60.578, 66.431, 3.321, 23.285);
    park(77.513, 102.173, 3.267, 11.435);
    park(78.194, 99.871, 11.421, 16.377);
    entry(1812, -1, 60.561, 66.447);
    entry(1812, -1, 77.532, 102.198);

    pad(
        frame,
        ...at(89.719, -7.071),
        Math.PI - 0.07,
        [true, true, false, true, true, true, true, false],
        2.713,
    );

    apron(frame, -65.22, -23.374, -45.274, -17.756);
    apron(frame, -46.817, -23.723, -30.98, -12.844);
    apron(frame, -21.032, -31.164, -17.261, -11.651);
    apron(frame, -13.391, -1.895, 24.627, 15.122);
    apron(frame, 40.773, -12.193, 46.976, 11.425);
    pad(frame, 1.46, 12.284, 0.013, [false, true, true, false], 2.759);

    for (const [i, [x, z]] of [
        [-65.411, -15.424],
        [-61.177, -24.064],
        [-57.563, -23.114],
        [-41.878, -24.261],
        [-34.619, -25.091],
        [-29.573, -20.306],
        [-14.443, -19.618],
        [-10.794, -25.28],
        [-6.337, -23.584],
        [-3.363, -20.184],
        [5.562, -20.367],
        [6.523, -25.186],
        [11.314, -24.375],
        [16.541, -26.52],
        [23.527, -26.739],
        [27.428, -18.36],
        [29.481, -15.422],
        [36.711, -17.861],
        [38.632, -26.448],
        [42.913, -29.477],
        [40.573, -14.297],
        [-28.447, -16.616],
        [-6.117, 9.534],
        [19.853, 4.732],
    ].entries()) {
        const fir = i === 9 || i === 10;

        let treeType;

        if (fir) {
            treeType = 4;
        } else {
            treeType = i % 3 === 0 ? 6 : 0;
        }

        area.tree(x, z, fir ? 5.897 : 9.841 + Math.sin(i * 1.7) * 3.16, treeType, true);

        if (i % 3 === 1) {
            for (let j = 0; j < 4; j++) {
                area.plantedBed(x - 0.982 + 0.612 * j, z + 1.079, 1.026, 2);
            }
        }
    }

    const corner = estate(5026);
    block(corner.f, -6.341, -3.375, 1.475, 2.503, 0.377);
    glow(corner.f, -6.232, -3.397, 3.017);
    glow(corner.f, -2.673, 5.771, 3.04);
    walk(frame, 26.438, -15.751, 36.301, -15.634, 2);
    walk(frame, -12.725, -21.641, 21.536, -21.416, 3);
    walk(frame, -14.674, -12.029, -31.507, -11.329, 2);
    walk(frame, -49.811, -19.172, -48.056, -9.749, 2);
    walk(frame, -26.331, -27.796, -4.386, -29.451, 2);
    walk(frame, 5.661, -30.097, 34.438, -32.537, 2);
};
