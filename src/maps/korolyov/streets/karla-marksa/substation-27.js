import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

const green = 0x75_b2_aa;
const white = 0xe0_e6_df;
const wine = 0x70_37_36;
const iron = 0x43_47_46;

const buildWarning = (builder, x, y, withNumber) => {
    const {metal, box} = builder;

    const label = builder.graphic('marksa-electricity', 128, 112, ctx => {
        ctx.fillStyle = '#edc24f';
        ctx.strokeStyle = '#393330';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(64, 5);
        ctx.lineTo(120, 105);
        ctx.lineTo(8, 105);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#282625';
        ctx.beginPath();
        ctx.moveTo(76, 34);
        ctx.lineTo(46, 66);
        ctx.lineTo(63, 65);
        ctx.lineTo(53, 92);
        ctx.lineTo(81, 57);
        ctx.lineTo(65, 57);
        ctx.closePath();
        ctx.fill();
    });

    builder.panel(label, 0xff_ff_ff, x, y, 0.164, 0.327, 0.278);

    if (withNumber) {
        builder.panel(builder.letters('ТП 27'), white, x, y - 0.235, 0.165, 0.537, 0.168);
    }

    box(metal, 0xb9_b0_9b, x - 0.416, 0.983, 0.17, 0.029, 0.149, 0.061);
};

const buildDoor = (builder, x, w) => {
    const {metal, box} = builder;
    box(metal, iron, x, 1.121, 0.056, w + 0.081, 2.369, 0.132);
    box(metal, wine, x, 1.131, 0.134, w, 2.283, 0.048);
};

export const buildSubstation27 = builder => {
    const {box, metal, matte, level, pose} = builder;
    box(matte, 0x68_75_69, 0, -0.249, 0, 6.385, 0.823, 7.128);

    for (let i = 0; i < 4; i++) {
        const w = i % 2 ? 7.092 : 6.356;
        const d = i % 2 ? 3.178 : 3.546;
        const angle = Math.PI - i * Math.PI * 0.5;

        pose(0, 0, 0, angle, () => {
            pose(0, 0, d, 0, () => {
                const wall = {w, width: 0, tile: wallFinish.whitewash};
                buildElevation(builder, {...wall, base: 0.079, h: 2.34, color: green});
                buildElevation(builder, {...wall, base: 2.419, h: 1.324, color: white});

                if (i === 0) {
                    buildDoor(builder, -1.092, 2.827);
                    box(metal, iron, -1.092, 1.148, 0.163, 0.037, 2.295, 0.04);
                    buildWarning(builder, -0.401, 1.509, true);
                    level(97);

                    for (let j = 0; j < 7; j++) {
                        box(metal, iron, -1.83, 0.263 + 0.056 * j, 0.163, 0.775, 0.021, 0.027);
                    }

                    level();
                } else if (i === 1) {
                    buildDoor(builder, -0.821, 1.012);
                    buildWarning(builder, -0.84, 1.448, false);
                    box(matte, 0x6a_a7_a4, 1.846, 1.087, 0.041, 1.037, 2.085, 0.087);
                    box(metal, iron, -0.213, 1.884, 0.054, 0.03, 3.717, 0.03);
                }
            });
        });
    }

    box(matte, white, 0, 3.718, 0, 6.485, 0.148, 7.201);
    box(metal, 0x69_69_62, 0, 3.844, 0, 6.637, 0.133, 7.362);
    box(matte, 0x99_bc_b5, 0.116, 4.212, -0.558, 1.362, 1.102, 1.483);
    box(metal, 0x5d_67_63, 0.116, 4.788, -0.558, 1.49, 0.129, 1.597);

    for (const side of [-1, 1]) {
        box(metal, iron, 0.116 + side * 0.692, 4.278, -0.553, 0.04, 0.579, 0.697);
        box(metal, iron, 0.107, 4.278, -0.553 + side * 0.749, 0.718, 0.567, 0.039);
    }
};
