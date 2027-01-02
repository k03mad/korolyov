import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

const iron = 0x5c_5a_51;
const zinc = 0x93_98_99;
const brick = 0xc6_b6_a2;
const sides = [-1, 1];

// кирпичная постройка у сетки с односкатной металлической кровлей
export const buildSchoolStore = builder => {
    const {box, metal, matte, level, pose} = builder;
    box(matte, brick, 0, 1.116, 0, 6.522, 2.896, 3.37);

    for (const dir of sides) {
        const face = (w, tint) => {
            buildElevation(builder, {
                w,
                z: 0.018,
                base: -0.186,
                h: 2.739,
                tile: wallFinish.silicate,
                width: 0,
                color: tint,
            });

            box(matte, iron, 0, -0.01, 0.023, w + 0.013, 0.426, 0.071);
        };

        pose(0, 0, dir * 1.685, dir < 0 ? Math.PI : 0, () => face(6.521, brick));
        pose(dir * 3.261, 0, 0, -dir * Math.PI * 0.5, () => face(3.368, 0xd4_ca_b9));
    }

    const slope = 0.107;
    box(matte, 0x88_7f_71, 0, 2.435, 0, 6.522, 0.287, 3.376, 0, -slope);
    box(metal, iron, 0, 2.617, 0, 7.041, 0.14, 3.994, 0, -slope);
    box(metal, zinc, 0, 2.716, 0, 7.146, 0.065, 4.114, 0, -slope);
    box(metal, iron, -3.307, 1.122, 0.244, 0.134, 2.33, 1.368);
    box(metal, 0x40_5e_3e, -3.382, 1.127, 0.244, 0.055, 2.217, 1.222);
    level(158);

    for (let i = 0; i < 41; i++) {
        box(metal, 0xbb_bb_b4, (i - 20) * 0.177, 2.756, 0, 0.046, 0.033, 4.139, 0, -slope);
    }

    for (const dir of sides) {
        box(metal, iron, -3.132, 2.488 + dir * 0.165, dir * 1.536, 0.141, 0.196, 0.164);
        box(metal, iron, -3.418, 1.138 + dir * 0.818, 0.832, 0.039, 0.158, 0.113);
    }

    box(metal, zinc, -3.429, 1.1, -0.245, 0.052, 0.126, 0.065);
    level();
};

// контур хозяйственной постройки за восточным тамбуром
export const buildUtilityShed = (builder, b) => {
    const {box, metal, level} = builder;

    tracedWalls(
        builder,
        b,
        b.height,
        brick,
        (i, w, base) => {
            buildElevation(builder, {
                w,
                z: 0.049,
                base: base - 0.18,
                h: b.height - base + 0.166,
                tile: wallFinish.silicate,
                width: 0,
                color: 0xbe_b9_a3,
            });

            box(builder.concrete, iron, 0, base + 0.074, 0.048, w, 0.483, 0.118);
            box(metal, 0x74_75_6e, 0, b.height - 0.129, 0.049, w + 0.191, 0.126, 0.216);
            level(143);

            if (i === 5 || i === 11) {
                box(metal, 0x77_79_75, 0, base + 1.046, 0.098, 1.45, 2.214, 0.127);

                for (const dir of sides) {
                    box(metal, 0x52_5b_59, dir * 0.353, base + 1.086, 0.164, 0.663, 2.067, 0.039);

                    for (let j = 0; j < 6; j++) {
                        box(
                            metal,
                            iron,
                            dir * 0.353,
                            base + 1.598 + j * 0.062,
                            0.201,
                            0.527,
                            0.028,
                            0.052,
                        );
                    }
                }
            }

            level();
        },
        zinc,
    );
};
