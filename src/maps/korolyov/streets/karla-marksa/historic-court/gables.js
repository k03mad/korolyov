import {buildElevation} from '../../../../../city/architecture/apartments/walls.js';

const trim = 0xe4_db_c2;
const steel = 0x6a_65_5f;
const sides = [-1, 1];

export const buildHistoricGable = (builder, x, top, wall, isBrick) => {
    const {box, metal, plaster, skin, rod} = builder;

    const h = 2.203,
        w = 2.141;

    const edge = isBrick ? 0x93_77_55 : trim;

    builder.pose(x, top - 0.279, 0.176, 0, () => {
        for (const s of sides) {
            const left = s * w;

            skin(
                metal,
                steel,
                [
                    [
                        [left, 0, -1.838],
                        [left, 0, 0.631],
                    ],
                    [
                        [0, h, -5.392],
                        [0, h, 0.631],
                    ],
                ],
                s === 1,
            );

            rod(metal, steel, [left, 0, 0.61], [0, h, 0.61], 0.146, 0.092, 6);
            rod(plaster, edge, [left, 0.008, 0.514], [0, h - 0.101, 0.514], 0.174, 0.143, 7);
        }

        box(plaster, edge, 0, 0.115, 0.269, w * 2.087, 0.119, 0.672);

        buildElevation(builder, {
            tile: wall.tile,
            color: wall.color,
            z: 0.411,
            width: 0,
            w: 2 * w,
            h: h - 0.073,
            topInset: w - 0.002,
        });

        box(plaster, edge, 0, -0.209, 0.057, 2.35, 0.124, 0.197);
        box(plaster, edge, 0, -0.091, 0.084, 2.634, 0.112, 0.27);

        if (!isBrick) {
            const curve = Array.from({length: 17}, (_, i) => {
                const a = (i * Math.PI) / 16;
                return [0.87 * Math.cos(a), 0.177 + 0.674 * Math.sin(a), 0.462];
            });

            builder.line(plaster, 0xc9_b6_8d, curve, 0.089, 0.111, 7);
        }
    });
};

export const buildHistoricFlues = (builder, top, tint, hasGables) => {
    const {box, metal, matte} = builder;

    for (const x of [-10.26, -3.582, 3.519, 10.464]) {
        const h = top + 3.517;
        box(builder.brick, tint, x, top + 1.611, -0.747, 0.982, 3.784, 0.697);
        box(matte, 0x50_48_41, x, h + 0.126, -0.747, 0.992, 0.253, 0.725);
        box(metal, steel, x, h + 0.285, -0.747, 1.231, 0.082, 0.953);
    }

    for (const s of sides) {
        const z = s * 3.176;
        box(metal, 0x9a_9f_a0, 0, top + 1.17, z, 2.587, 1.393, 2.412);
        box(metal, steel, 0, top + 1.955, z, 2.854, 0.097, 2.637, 0, s * 0.138);

        if (hasGables) {
            box(matte, 0x43_3e_36, 0, top + 1.332, z + s * 1.213, 1.041, 0.712, 0.055);
            box(metal, trim, 0, top + 1.332, z + s * 1.262, 0.073, 0.712, 0.045);
        }
    }
};
