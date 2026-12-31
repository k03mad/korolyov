import {buildBouquetDisplay} from '../../streets/tereshkovoy/flower-shop.js';

const basalt = 0x22_21_28;
const gold = 0xe5_be_73;

export const buildFactoryMemorial = builder => {
    const {box, granite, metal, panel, letters, level} = builder;
    const stone = 0x97_98_98;
    const pavement = 0.365;

    for (let j = 0; j < 3; j++) {
        const z = 4.255 - 0.387 * j;

        box(
            granite,
            j === 2 ? 0xa9_a7_a3 : 0x83_83_83,
            0,
            pavement - (2 - j) * 0.167 - 0.341,
            z * 0.5 - 0.661,
            11.948 - j * 0.298,
            0.681,
            z + 1.322,
        );
    }

    box(granite, basalt, 0, 0.567, 0, 1.763, 0.407, 0.899);
    box(granite, basalt, 0, 0.761, 0, 1.985, 0.319, 1.012);
    box(granite, 0x32_37_41, 0, 1.041, -0.009, 1.991, 0.146, 1.155, 0, 0.394);
    box(granite, stone, -0.506, 2.673, -0.072, 0.957, 3.519, 0.638);

    for (const [j, label] of ['1941', '1945'].entries()) {
        const h = 4.092 - 0.449 * j;
        box(granite, basalt, -0.506, h, 0.284, 0.867, 0.373, 0.094);
        panel(letters(label), gold, -0.506, h, 0.345, 0.756, 0.273);
    }

    const x = -0.263;
    box(granite, 0x49_49_49, x, 2.361, 0.311, 0.853, 1.981, 0.114);
    level(158);

    for (const [j, t] of ['ВЕЧНАЯ ПАМЯТЬ ПОГИБШИМ', 'РАБОТНИКАМ ФАБРИКИ', '1941–1945'].entries()) {
        panel(letters(t), gold, x, 3.276 - 0.066 * j, 0.38, 0.716 - j * 0.151, 0.045);
    }

    for (const s of [-1, 1]) {
        for (const y of [1.476, 3.214]) {
            box(metal, 0xd4_c5_9f, x + 0.364 * s, y, 0.379, 0.027, 0.027, 0.025);
        }
    }

    level(43);

    // two columns of engraved lines below the dedication
    const list = builder.graphic('factory-workers', 384, 856, ctx => {
        ctx.fillStyle = '#bba574';

        for (let j = 0; j < 48; j++) {
            for (const start of [8, 204]) {
                const w = 82 + 79 * (0.5 + 0.5 * Math.sin(j * 46.39 + start));

                for (let k = 0; k < w; k += 6) {
                    ctx.fillRect(
                        start + k,
                        6 + j * 17.62,
                        3.7,
                        7 + 2.42 * Math.cos(k * 11 + j * 5.29),
                    );
                }
            }
        }
    });

    panel(list, 0xff_ff_ff, x, 2.268, 0.379, 0.773, 1.541);
    level(101);

    for (const [j, u] of [-0.792, -0.422, 0.041, 0.381].entries()) {
        buildBouquetDisplay(
            builder,
            u,
            pavement + 0.143,
            0.747 + 0.13 * Math.sin(j * 1.6),
            9,
            j % 2,
        );
    }

    level();
};
