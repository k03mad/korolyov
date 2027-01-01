import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';

import {buildGardenWalls, buildGardenMansard, buildLeanRoof} from './garden-houses.js';

const {PI} = Math;
const ivory = 0xea_e9_e3;
const dark = 0x4d_43_3e;
const zinc = 0x92_8d_83;
const panels = 0xd3_9a_52;
const brown = 0x66_4a_3a;

// два окна с тёмными наличниками над низкой пристройкой на Школьной, 5/2
export const buildShkolnayaMansard = (builder, w, l, h) => {
    const {box, metal, matte, pose, level} = builder;
    const siding = 0xe0_cd_b9;
    buildGardenWalls(builder, w, l, h, siding);
    buildGardenMansard(builder, w, l, h, 5.646, 6.927, siding, 0x71_62_5c, dark);

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir > 0 ? 0 : PI, () => {
            for (const x of [-1.141, 1.141]) {
                box(matte, dark, x, 4.573, 0.054, 1.433, 1.599, 0.094);
                buildCountryWindow(builder, x, 4.582, 0.128, 1.193, 1.383, ivory);

                if (dir < 0) {
                    buildCountryWindow(builder, x, 1.876, 0.036, 1.183, 1.433);
                }
            }

            if (dir > 0) {
                box(metal, dark, 2.127, 4.883, 0.116, 0.216, 0.127, 0.289);
                box(metal, 0x83_76_60, 2.127, 4.746, 0.236, 0.146, 0.159, 0.165);
            }
        });

        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-4.589, -1.638, 1.603, 4.642]) {
                buildCountryWindow(builder, x, 1.866, 0.067, 1.334, 1.417);
            }
        });
    }

    level(175);
    box(metal, zinc, 0.979, 6.518, -2.671, 0.366, 2.079, 0.352);
    box(metal, dark, 0.979, 7.595, -2.671, 0.521, 0.119, 0.503);
    level();
};

export const buildPorch = (builder, w, l, h) => {
    const {box, metal, matte, pose, level, skin} = builder;
    buildGardenWalls(builder, w, l, h, panels, wallFinish.stucco);

    pose(0, 0, 0, PI * 0.5, () =>
        buildGabledRoof(
            builder,
            l + 1.062,
            w + 1.729,
            h - 0.148,
            h + 0.764,
            0x89_7d_70,
            brown,
            false,
        ),
    );

    pose(0, 0, l * 0.5, 0, () => {
        skin(matte, panels, [
            [
                [-w * 0.5, h - 0.072, 0.029],
                [w * 0.5, h - 0.072, 0.029],
            ],
            [
                [-0.012, h + 0.772, 0.029],
                [0.012, h + 0.772, 0.029],
            ],
        ]);

        buildCountryWindow(builder, 0.418, 1.919, 0.066, 1.614, 1.31, ivory);
        box(matte, 0x4a_43_3f, -1.85, 1.202, 0.059, 1.187, 2.382, 0.099);
        box(matte, 0x59_57_53, -1.85, 1.175, 0.124, 1.082, 2.351, 0.072);
        box(metal, zinc, -1.416, 1.084, 0.178, 0.128, 0.036, 0.041);
        level(124);

        for (let i = 1; i < 5; i++) {
            const x = w * (i / 5 - 0.5);
            box(matte, 0xb0_74_39, x, h * 0.5 + 0.231, 0.05, 0.024, h - 0.347, 0.026);
        }

        for (const dir of [-1, 1]) {
            box(
                matte,
                0x84_7c_6c,
                dir * (w * 0.5 + 0.03),
                h - 0.132,
                0.352,
                0.921,
                0.432,
                0.098,
                0,
                0,
                -0.214 * dir,
            );
        }

        level();
    });

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildCountryWindow(builder, -0.872, 1.831, 0.062, 1.161, 1.281, ivory);
            level(127);

            for (let i = 0; i < 6; i++) {
                box(
                    matte,
                    0xb1_89_5c,
                    l * ((i + 0.5) / 6 - 0.5),
                    h - 0.136,
                    0.397,
                    0.112,
                    0.128,
                    0.789,
                );
            }

            level();
        });
    }
};

export const buildBoardStore = (builder, w, l, h) => {
    const {box, matte, metal, pose, level, rod} = builder;
    const timber = 0x8c_78_5d;
    buildGardenWalls(builder, w, l, h, timber, wallFinish.timber);
    buildLeanRoof(builder, w, l, h, -0.163, 0x65_59_48, timber);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            box(matte, brown, 0, 1.152, 0.061, 2.636, 2.293, 0.102);

            for (const s of [-1, 1]) {
                box(matte, 0x87_77_61, s * 0.635, 1.144, 0.137, 1.222, 2.253, 0.101);
                box(metal, dark, s * 1.196, 1.721, 0.201, 0.246, 0.086, 0.057);
            }
        });
    }

    level(137);
    const n = Math.ceil(w / 0.242);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);

        box(
            matte,
            i % 4 === 0 ? 0x71_63_52 : 0x90_7e_67,
            x,
            h * 0.5 + 0.191,
            l * 0.5 + 0.058,
            w / n - 0.018,
            h + 0.468,
            0.064,
        );
    }

    for (const y of [0.48, 2.147]) {
        box(matte, brown, 0, y, l * 0.5 + 0.138, w, 0.123, 0.119);
    }

    for (const s of [-1, 1]) {
        rod(
            metal,
            0x5d_54_4e,
            [w * 0.5 - 2.067, 2.219, l * 0.5 + 0.267],
            [w * 0.5 - 2.064 + s * 1.645, 0.181, l * 0.5 + 0.257],
            0.072,
        );

        rod(
            matte,
            0xcc_ba_98,
            [w * 0.5 + 0.146, 0.041, l * 0.5 + 0.439 * s],
            [w * 0.5 - 0.469, 3.225, l * 0.5 + 0.147 * s],
            0.071,
        );
    }

    level();
};
