import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildRailwayPlate, buildYardEntrance} from './yard-entrances.js';
import {sandSteps} from './yard-plan.js';

const {PI} = Math;
const ivory = 0xe6_e1_d6;
const ash = 0xaa_9b_89;
const slate = 0x5b_57_54;
const zinc = 0x9b_9c_9b;
const cream = 0xd4_b3_88;

const buildGlazedBalcony = (builder, x, green) => {
    const {box, pose, metal, matte, level} = builder;
    const frame = green ? ivory : 0x9c_90_7a;
    const tone = green ? 0x44_9a_83 : 0x59_4a_40;

    pose(x, 0, 0, 0, () => {
        box(builder.concrete, 0x87_80_78, 0, 3.376, 0.598, 3.446, 0.135, 1.295);
        box(matte, tone, 0, 3.965, 0.615, 3.373, 1.102, 1.236);
        box(metal, zinc, 0, 6.127, 0.703, 3.771, 0.108, 1.516, 0, 0.084);
        buildCountryWindow(builder, 0, 5.257, 1.219, 3.146, 1.391, frame, 5);

        for (const dir of [-1, 1]) {
            pose(dir * 1.692, 0, 0.655, -dir * PI * 0.5, () =>
                buildCountryWindow(builder, 0, 5.244, 0, 0.932, 1.386, frame),
            );

            box(metal, frame, dir * 1.651, 5.274, 1.209, 0.085, 1.554, 0.127);
        }

        level(186);

        for (let i = 0; i < 5; i++) {
            box(
                metal,
                green ? 0x47_7f_71 : slate,
                i * 0.632 - 1.264,
                3.939,
                1.242,
                0.027,
                1.055,
                0.03,
            );
        }

        box(matte, frame, 0, 5.571, 1.373, 3.219, 0.055, 0.048);
        level();
    });
};

// над глухой частью западного ската — слуховое окно под двумя короткими скатами
const buildAttic = (builder, w, h) => {
    const {box, metal, brick, matte, pose} = builder;
    const x = w * 0.5 - 2.41;

    pose(x, h, 0, -PI * 0.5, () => {
        box(matte, 0x67_4a_39, 0, 1.036, -0.558, 1.514, 1.046, 1.97);
        box(matte, 0x37_2d_29, 0, 1.219, 0.475, 0.739, 0.56, 0.113);

        for (const dir of [-1, 1]) {
            box(metal, slate, 0.429 * dir, 1.599, -0.708, 1.113, 0.134, 2.567, 0, 0, -dir * 0.479);
        }
    });

    for (const [u, z] of [
        [6.92, -1.617],
        [-7.423, 0.972],
    ]) {
        box(brick, 0xdb_d6_c6, u, h + 1.567, z, 1.171, 3.147, 0.846);
        box(metal, slate, u, h + 3.073, z, 1.288, 0.172, 0.93);
        box(metal, zinc, u, h + 3.221, z, 1.377, 0.125, 1.04);
    }
};

export const buildSandHouse = (builder, {w, l, height: h}) => {
    const {pose, box, metal} = builder;
    buildGardenWalls(builder, w, l, h, cream, wallFinish.whiteBrick);

    buildHippedRoof(builder, w, l, h, {
        flues: 0,
        hip: 6.474,
        lift: 2.214,
        guards: false,
        tint: slate,
    });

    buildAttic(builder, w, h);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-2.816, 2.784]) {
                for (const y of [1.764, 4.995]) {
                    buildCountryWindow(
                        builder,
                        x,
                        y,
                        0.072,
                        1.364,
                        1.372,
                        x < 0 ? ivory : 0xd9_cd_b9,
                    );
                }
            }

            if (dir > 0) {
                buildRailwayPlate(builder, -5.535, 3.124, 0.078, 'Железнодорожная', '6/2');
            }
        });
    }

    pose(0, 0, l * 0.5, 0, () => {
        for (const x of sandSteps) {
            pose(x, 0, 0.049, 0, () =>
                buildYardEntrance(builder, 2.176, 0xd4_bd_9f, 0x5e_44_35, true),
            );

            buildCountryWindow(builder, x, 4.493, 0.076, 1.123, 1.691, ash);
        }

        for (const [i, x] of [
            -14.038, -11.241, -6.804, -4.132, -1.431, 1.446, 4.201, 6.847, 11.154, 14.018,
        ].entries()) {
            const narrow = i === 2 || i === 7;
            const width = narrow ? 0.838 : 1.324;
            const frame = i % 3 === 0 ? ash : ivory;
            buildCountryWindow(builder, x, 1.763, 0.057, width, 1.415, frame);

            if (i % 3 === 0) {
                pose(x, 0, 0.034, 0, () =>
                    box(builder.matte, slate, 0, 4.641, 0.059, 1.303, 2.324, 0.112),
                );

                buildGlazedBalcony(builder, x, i === 9);
            } else {
                buildCountryWindow(builder, x, 5.031, 0.056, width, 1.431, frame);
            }
        }

        for (const x of [-15.962, 0.184, 15.945]) {
            box(metal, zinc, x, h * 0.5, 0.198, 0.119, h - 0.127, 0.117);
        }
    });

    pose(0, 0, -l * 0.5, PI, () => {
        for (let i = 0; i < 11; i++) {
            const x = (i - 5) * 2.819;
            buildCountryWindow(builder, x, 1.788, 0.065, 1.321, 1.417, i % 2 ? ivory : ash);

            if (i === 2 || i === 8) {
                buildGlazedBalcony(builder, x, false);
            } else {
                buildCountryWindow(builder, x, 5.007, 0.061, 1.324, 1.416, ivory);
            }
        }
    });
};
