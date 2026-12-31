import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {buildPaintedWall} from './lamps.js';
import {slate, snow, wine, buildBalconyRail} from './walls.js';

const iron = 0x40_3c_3c;
const green = 0x48_87_71;
const sides = [-1, 1];

export const buildGarage = (builder, b) => {
    const {box, metal, matte} = builder;
    const tint = 0xd6_b9_74;

    tracedWalls(
        builder,
        b,
        2.184,
        tint,
        (i, w, y) => {
            buildElevation(builder, {
                w,
                base: 0.183,
                h: 2.021,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: tint,
            });

            box(matte, wine, 0, y, 0.031, w + 0.08, 0.761, 0.077);

            if (i === 0) {
                box(matte, iron, 1.421, y + 1.018, 0.083, 2.953, 2.263, 0.162);

                for (const s of sides) {
                    box(
                        metal,
                        0x6a_3e_2d,
                        1.421 + s * 0.719,
                        y + 1.046,
                        0.186,
                        1.412,
                        2.122,
                        0.086,
                    );

                    box(metal, slate, 1.421 + s * 0.123, y + 1.088, 0.251, 0.029, 0.167, 0.046);
                }

                box(metal, 0x6a_55_49, 0, 2.126, 0.523, w + 0.119, 0.088, 1.357, 0, 0.148);
            } else if (i === 1) {
                for (const x of [-3.822, 0.15, 3.719]) {
                    box(matte, tint, x, 1.133, 0.057, 0.118, 2.258, 0.142);
                }
            }
        },
        tint,
    );

    buildGabledRoof(builder, b.w + 0.487, b.l + 0.387, 2.187, 3.286, 0x73_53_44, iron, false);

    for (const s of sides) {
        builder.pose(s * b.w * 0.5, 0, 0, -s * Math.PI * 0.5, () =>
            builder.skin(matte, tint, [
                [
                    [-b.l * 0.5, 2.082, 0],
                    [b.l * 0.5, 2.082, 0],
                ],
                [
                    [-0.001, 3.247, 0],
                    [0.001, 3.247, 0],
                ],
            ]),
        );
    }
};

const buildVent = (builder, x, y, w, h) => {
    const {box, metal} = builder;
    box(metal, iron, x, y, 0.051, w, h, 0.064);
    builder.level(185);

    for (let i = 0; i < 11; i++) {
        box(
            metal,
            0x6c_6a_67,
            x,
            y + h * (i / 11 - 0.44),
            0.094,
            w + 0.044,
            0.022,
            0.067,
            0,
            0.422,
        );
    }

    builder.level();
};

const buildLanding = (builder, y) => {
    const {box, metal, matte} = builder;
    box(matte, green, 1.513, 0.453, 0.741, 5.51, 1.438, 1.488);
    box(matte, slate, 1.513, 1.156, 0.799, 5.623, 0.12, 1.629);
    box(metal, 0x8c_8e_8e, 1.165, 2.369, 0.091, 1.655, 2.307, 0.073);
    buildVent(builder, 1.164, 3.558, 1.676, 0.766);
    buildBalconyRail(builder, 1.571, 1.217, 5.291, 1.423);

    builder.pose(-1.166, 0, 0.731, Math.PI * 0.5, () => {
        buildStoop(builder, 0, 0, 1.462, 1.217, 8, (1.217 - y) / 8, 0.448);
    });

    builder.drum(metal, iron, -0.228, 2.285, 1.364, 0.067, 2.148, 0.056, 10);
    builder.drum(metal, iron, -0.228, 3.389, 1.364, 0.164, 0.122, 0.207, 6);
    builder.drum(matte, 0xf8_d4_7a, -0.228, 3.605, 1.364, 0.156, 0.371, 0.21, 6);
    builder.drum(metal, iron, -0.228, 3.926, 1.364, 0.296, 0.298, 0.03, 6);
};

export const buildPaintedStation = (builder, b) => {
    const {box, metal, matte} = builder;
    const h = b.height;

    tracedWalls(
        builder,
        b,
        h,
        snow,
        (i, w, y) => {
            const long = i === 1 || i === 3;
            box(matte, green, 0, (y + 1.073) * 0.5 - 0.078, 0.041, w + 0.094, 1.344 - y, 0.148);
            box(matte, 0x5d_60_55, 0, 1.139, 0.093, w + 0.12, 0.094, 0.184);
            buildPaintedWall(builder, w, h, long);
            box(metal, slate, 0, h, 0.082, w + 0.191, 0.086, 0.222);

            if (i === 2) {
                buildLanding(builder, y);
            }

            if (i === 3) {
                for (const s of sides) {
                    buildVent(builder, s * 4.88, 4.099, 1.47, 1.007);
                    buildVent(builder, s * 4.964, 1.789, 1.363, 0.601);
                    box(metal, 0xa0_9c_9c, s * 1.828, 4.573, 0.052, 0.033, 1.376, 0.051);
                }

                box(metal, slate, 0, 4.748, 0.057, w, 0.027, 0.039);
            }

            for (const s of sides) {
                box(metal, 0xef_c6_46, s * (w * 0.5 - 2.084), 2.94, 0.063, 0.331, 0.293, 0.059);
            }
        },
        slate,
    );
};
