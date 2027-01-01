import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const iron = 0x43_41_3f;
const red = 0x97_29_26;
const mint = 0xb3_d9_cf;

const buildGate = (builder, y, width, span, wide) => {
    const {box, metal, concrete, level} = builder;
    const rise = wide ? 0.394 : 0.429;
    const height = wide ? 2.945 : 2.141;
    const w = wide ? 2.94 : 1.04;
    const step = wide ? 0.305 : 0.223;

    for (let i = 0; i < 3; i++) {
        const d = span - i * step;
        box(concrete, 0x88_7e_70, 0, y + (rise * (i + 1)) / 3 - 0.177, d / 2, width, 0.354, d);
    }

    const a = y + rise + 0.039;
    box(metal, 0x71_20_22, 0, a + height / 2, 0.037, w + 0.147, height + 0.142, 0.12);
    const count = wide ? 2 : 1;

    for (let i = 0; i < count; i++) {
        const x = ((i - (count - 1) / 2) * w) / count;
        box(metal, red, x, a + height / 2, 0.115, w / count - 0.022, height, 0.064);
        level(146);

        if (wide) {
            box(metal, 0x68_20_23, x, a + 0.514, 0.162, 0.608, 0.698, 0.034);

            for (let j = 0; j < 10; j++) {
                box(
                    metal,
                    0xaa_45_43,
                    x,
                    a + 0.232 + j * 0.063,
                    0.219,
                    0.591,
                    0.043,
                    0.1,
                    0,
                    0.312,
                );
            }
        }

        box(metal, 0x65_25_25, x - w / (count * 2) + 0.108, a + 1.186, 0.184, 0.042, 0.195, 0.072);
        level();
    }
};

const buildExtractor = ({box, metal}, w) => {
    box(metal, iron, 0, 0, 0.051, w, 0.373, 0.165);
    box(metal, 0x79_43_3b, 0, 0.077, 0.223, w + 0.054, 0.056, 0.539, 0, 0.836);
};

export const buildGardenSubstation = builder => {
    const {box, metal, concrete, pose} = builder;

    for (const dir of [-1, 1]) {
        for (const end of [true, false]) {
            const face = dir === 1 ? 0 : PI;
            const a = end ? -dir * PI * 0.5 : face;
            const d = end ? 3.61 : 4.141;
            const w = end ? 8.282 : 7.22;

            pose(end ? dir * d : 0, 0, end ? 0 : dir * d, a, () => {
                buildElevation(builder, {
                    w,
                    width: 0,
                    h: 4.112,
                    base: -0.5,
                    color: mint,
                    tile: wallFinish.render,
                });

                box(concrete, 0xa0_c7_c1, 0, 3.713, 0.013, w + 0.209, 0.341, 0.231);
                box(metal, iron, 0, 3.909, 0.033, w + 0.287, 0.063, 0.282);

                if (end && dir < 0) {
                    buildElevation(builder, {
                        w: w - 0.24,
                        width: 0,
                        base: -0.324,
                        h: 2.319,
                        color: 0x50_b1_9f,
                        z: 0.015,
                        tile: wallFinish.flaking,
                    });

                    pose(2.893, 0.569, 0, 0, () => buildExtractor(builder, 1.349));
                } else if (end) {
                    const y = builder.ground(4.642, 1.311);
                    pose(-1.311, 0, 0, 0, () => buildGate(builder, y, 2.161, 1.049, false));
                } else if (dir === 1) {
                    const y = builder.ground(-0.904, 5.61);
                    pose(-0.904, 0, 0, 0, () => buildGate(builder, y, 3.519, 1.468, true));
                }
            });

            pose(end ? dir * 0.716 : 0, 4.632, end ? 0 : dir * 0.715, a, () =>
                buildExtractor(builder, 0.654),
            );
        }
    }

    box(concrete, mint, 0, 3.902, 0, 7.248, 0.474, 8.314);
    box(metal, iron, 0, 4.153, 0, 7.588, 0.096, 8.624);
    box(concrete, 0xac_8d_76, 0, 4.623, 0, 1.441, 1.202, 1.441);
    box(metal, iron, 0, 5.261, 0, 1.687, 0.114, 1.687);
    const y = builder.ground(2.795, 4.724);
    box(metal, 0x87_8c_92, 2.795, y + 0.572, 4.724, 0.822, 1.445, 0.696);
    box(metal, 0x68_6c_6c, 2.795, y + 1.313, 4.724, 0.894, 0.064, 0.785);

    builder.line(
        metal,
        iron,
        [
            [2.749, y + 1.032, 4.586],
            [2.256, y + 1.027, 4.219],
            [2.256, 3.253, 4.226],
            [3.607, 3.484, 4.231],
        ],
        0.044,
        0.05,
        6,
    );
};
