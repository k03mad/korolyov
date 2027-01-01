import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';

const {PI} = Math;

const grey = 0x58_5f_65,
    ivory = 0xef_e9_dd,
    pine = 0x30_5b_50,
    red = 0xa6_38_30,
    zinc = 0x97_9f_a6;

// составная крыша старого дома за двумя калитками
export const buildShkolnaya17 = (builder, {height: h, w, l}) => {
    const {pose, box, metal} = builder;
    const back = 7.014;

    pose(0, 0, (back - l) * 0.5, 0, () => {
        buildGardenWalls(builder, w, back, h, 0xcc_c1_aa, wallFinish.timber);

        buildHippedRoof(builder, w, back, h, {
            hip: 3.383,
            lift: 2.724,
            tint: zinc,
            flues: 1,
            guards: false,
        });

        pose(0, 0, -back * 0.5, PI, () => {
            for (const x of [-7.502, -4.734, -2.636, 2.073, 4.225, 6.531]) {
                buildCountryWindow(builder, x, 1.968, 0.061, 1.073, 1.449);
            }
        });

        for (const s of [-1, 1]) {
            pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
                for (const x of [-1.468, 1.03]) {
                    buildCountryWindow(builder, x, 1.874, 0.05, 1.184, 1.294);
                }
            });
        }
    });

    pose(-6.238, 0, 3.479, 0, () => {
        buildGardenWalls(builder, 6.11, 3.294, 3.034, 0xe1_d7_bc);
        buildLeanRoof(builder, 6.11, 3.294, 3.039, 0.327, zinc);
        buildCountryWindow(builder, -1.318, 1.792, 1.679, 1.479, 1.434);
    });

    pose(-0.093, 0, 3.483, 0, () => {
        buildGardenWalls(builder, 6.187, 3.291, 3.097, pine);

        pose(0, 0, -1.281, PI * 0.5, () =>
            buildGabledRoof(builder, 6.501, 6.723, 2.961, 5.193, zinc, pine),
        );

        pose(0, 0, 1.674, 0, () => {
            buildGable(builder, 6.197, 3.094, 5.193, pine, wallFinish.siding);
            buildCountryWindow(builder, -1.123, 1.863, 0.022, 2.442, 1.246, ivory, 3);
            buildCountryWindow(builder, 0.026, 3.889, 0.025, 0.79, 0.868, ivory);
            buildCountryDoor(builder, 1.512, 0x27_63_58, pine);
        });
    });

    pose(6.181, 0, 3.47, 0, () => {
        buildGardenWalls(builder, 6.344, 3.314, 3.128, red);
        buildLeanRoof(builder, 6.344, 3.314, 3.128, 0.311, zinc, red);

        for (const x of [-1.478, 1.359]) {
            buildCountryWindow(builder, x, 1.887, 1.695, 1.83, 1.368);
        }

        box(metal, pine, 3.061, 1.641, 1.713, 0.123, 3.076, 0.125);
    });
};

export const buildShkolnaya17Third = (builder, {w: l, l: w, height: h}) => {
    const {pose, box, metal, level} = builder;
    buildGardenWalls(builder, w, l, h, 0xe3_db_ce, wallFinish.stucco);

    buildHippedRoof(builder, w, l, h, {
        hip: 5.577,
        lift: 2.725,
        guards: false,
        tint: grey,
        flues: 1,
        flue: grey,
    });

    for (const s of [-1, 1]) {
        pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => {
            for (const x of [-4.94, 0.595, 4.232]) {
                buildCountryWindow(builder, x, 1.972, 0.04, 1.452, 1.518);
            }

            if (s > 0) {
                buildCountryDoor(builder, -2.898, 0x7d_69_5b, grey);
            } else {
                buildCountryWindow(builder, -2.283, 2.123, 0.059, 1.174, 1.091);
            }

            for (const x of [-w * 0.475, w * 0.475]) {
                box(metal, 0x4a_4b_49, x, h * 0.5, 0.123, 0.093, h, 0.11);
            }
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            for (const x of [-4.705, -1.887, 1.549, 4.661]) {
                buildCountryWindow(builder, x, 1.948, 0.038, 1.579, 1.454);
            }

            level(161);

            const rise = 2.686;
            const depth = w * 0.5 + 0.476;

            const tilt = Math.atan2(rise, depth);

            // ряды тёмной черепицы на скате над дорогой
            for (let i = 1; i < 17; i++) {
                const t = i / 17;

                box(
                    metal,
                    grey,
                    0,
                    h + 0.075 + t * rise,
                    0.476 - t * depth,
                    (l + 0.983) * (1 - t),
                    0.044,
                    0.088,
                    0,
                    tilt,
                );
            }

            level();
        });
    }
};

export const buildShkolnaya17B = (builder, {w: l, l: w, height: h}) => {
    const {pose, box, matte} = builder;

    const tint = 0xe6_b6_74;
    const peak = h + 3.16;
    const brown = 0x6a_48_3d;

    buildGardenWalls(builder, w, l, h, tint, wallFinish.stucco);

    pose(0, 0, 0, PI * 0.5, () =>
        buildGabledRoof(builder, l + 1.141, w + 1.029, h - 0.289, peak, brown, brown, false),
    );

    for (const s of [-1, 1]) {
        pose(0, 0, l * 0.5 * s, s > 0 ? 0 : PI, () => {
            buildGable(builder, w, h - 0.016, peak, tint, wallFinish.stucco);

            for (const x of [-2.939, 2.963]) {
                buildCountryWindow(builder, x, 4.426, 0.037, 2.339, 1.457, ivory, 3);

                if (s < 0 || x < 0) {
                    buildCountryWindow(builder, x, 1.912, 0.054, 2.016, 1.386, ivory, 3);
                }
            }

            if (s > 0) {
                buildCountryDoor(builder, 2.924, brown, brown);
            }

            buildCountryWindow(builder, 0, 6.882, 0.041, 2.017, 1.205, ivory, 3);

            for (const x of [-w * 0.49, w * 0.49]) {
                box(matte, brown, x, h * 0.48, 0.017, 0.155, h, 0.162);
            }
        });

        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            for (const x of [-4.837, -1.45, 1.364, 4.62]) {
                for (const y of [1.907, 4.431]) {
                    buildCountryWindow(builder, x, y, 0.048, 1.479, 1.381);
                }
            }
        });
    }
};

export const buildForestHouse = (builder, {w: l, l: w, height: h}) => {
    buildGardenWalls(builder, w, l, h, 0xce_b4_9c, wallFinish.brick);

    buildHippedRoof(builder, w, l, h, {
        hip: 5.053,
        lift: 3.461,
        tint: 0x68_4d_43,
        flues: 1,
        guards: false,
    });

    for (let i = 0; i < 4; i++) {
        const z = (i % 2 ? w : l) * 0.5;

        builder.pose(0, 0, 0, i * PI * 0.5, () => {
            for (const x of [-4.66, -1.871, 1.571, 4.546]) {
                if (!i && x === -1.871) {
                    continue;
                }

                buildCountryWindow(builder, x, 2.144, z + 0.039, 1.293, 1.604);
            }

            if (!i) {
                builder.pose(0, 0, z, 0, () => buildCountryDoor(builder, -2.289));
            }
        });
    }
};
