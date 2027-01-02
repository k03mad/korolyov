import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';

export const buildRoof = (builder, b, layout) => {
    const {w, l, height} = b;
    const {box, metal, matte, level} = builder;
    const {raised, offset, entrances} = layout;

    buildHippedRoof(builder, w, l, height, {
        hip: raised ? 6.286 : 1.524,
        lift: raised ? 1.048 : 0.345,
        tint: raised ? 0x82_86_83 : 0x5c_59_54,
        flues: 0,
        guards: raised,
    });

    for (const entry of entrances) {
        const x = offset(entry);

        // три близких дымохода с отдельными колпаками видны над каждой лестницей
        if (raised) {
            for (const i of [-1, 0, 1]) {
                const z = 0.219 + 1.153 * i;
                const y = height + 1.914 - 0.152 * Math.abs(i);

                box(
                    builder.brick,
                    i ? 0xad_b1_af : 0xc2_af_94,
                    x,
                    (y + height) * 0.5,
                    z,
                    0.846,
                    y - height,
                    0.754,
                );

                box(matte, 0x52_4f_4c, x, y + 0.107, z, 0.633, 0.233, 0.537);

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        0x48_4c_4e,
                        x + s * 0.238,
                        y + 0.313,
                        z,
                        0.584,
                        0.068,
                        1.074,
                        0,
                        0,
                        -s * 0.318,
                    );
                }
            }
        } else {
            box(matte, 0xa0_94_85, x, height + 0.372, -0.379, 1.856, 0.775, 0.749);
            box(metal, 0x4e_4d_4b, x, height + 0.814, -0.379, 2.033, 0.161, 0.896);
        }
    }

    level(297);

    for (const x of [-w * 0.358, w * 0.292]) {
        box(metal, 0x63_62_5f, x, height + 1.319, -1.34, 0.057, 2.614, 0.054);

        for (let i = 0; i < 4; i++) {
            box(
                metal,
                0x82_83_83,
                x - 0.413 + i * 0.275,
                height + 2.553,
                -1.34,
                0.032,
                0.029,
                1.012 - 0.109 * i,
            );
        }

        box(metal, 0x71_72_70, x, height + 2.538, -1.34, 1.267, 0.046, 0.054);
    }

    level();
};
