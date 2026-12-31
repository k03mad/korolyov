import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';

import {buildLanterns, buildPaintedLeaves} from './lanterns.js';

const dark = 0x44_46_45;
const colour = 0xe6_e3_d7;
const sides = [-1, 1];

// the pattern continues onto the vented leaves, below the stepped brick cornice
const buildMural = (builder, west) => {
    const image = builder.graphic(
        west ? 'station-38-west' : 'station-38-south',
        1024,
        512,
        (ctx, w, h) => {
            const ink = '#323233';
            const red = '#bd4547';
            const blue = '#3174a4';
            const gold = '#e8b145';

            const area = (x, z, u, v, t) => {
                ctx.fillStyle = t;
                ctx.fillRect(x, z, u - x, v - z);
                ctx.strokeStyle = ink;
                ctx.lineWidth = 3.658;
                ctx.strokeRect(x, z, u - x, v - z);
            };

            const disk = (x, y, r, pigment) => {
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fillStyle = pigment;
                ctx.fill();
            };

            if (west) {
                for (const x of [83, 213, 527, 716, 831, 932]) {
                    area(x, -7, x + 2, h + 9, ink);
                }

                for (const y of [81, 166, 337, 387, 475]) {
                    area(0, y, w, y + 1, ink);
                }

                area(831, 166, 932, 337, red);
                area(717, 337, 831, 387, blue);
                area(0, 81, 83, 166, gold);
                area(932, 2, 1028, 81, '#dcdac3');
                disk(613, 249, 40, gold);
                disk(597, 234, 32, '#d5cba2');
                disk(604, 114, 10, blue);
                disk(102, 274, 24, red);
                return;
            }

            for (const x of [131, 178, 343, 419, 533, 714, 887]) {
                area(x, -8, x + 0.336, 521, ink);
            }

            for (const y of [98, 154, 260, 307, 431]) {
                area(-3, y, w + 3, y + 1, ink);
            }

            area(420, 98, 533, 154, blue);
            area(0, 353, 131, 422, blue);
            area(131, 98, 178, 154, gold);
            area(889, 99, 1027, 155, red);
            area(890, 264, 964, 309, '#56a3bb');
            area(533, 0, 713, 155, '#e1ddc6');
            area(713, 0, 888, 155, '#d2d9ce');

            for (const [x, pigment] of [
                [625, red],
                [801, blue],
            ]) {
                disk(x, 77, 51, pigment);
                disk(x, 77, 31, '#afaf9f');
                disk(x, 77, 26, pigment);
                disk(x, 68, 6, ink);
                ctx.fillStyle = ink;
                ctx.fillRect(x - 4, 78, 8, 19);
            }

            disk(68, 212, 37, '#9b6435');
            ctx.fillStyle = ink;
            ctx.fillRect(31, 248, 77, 5);
            ctx.fillStyle = '#bc8a45';
            ctx.fillRect(9, 204, 121, 13);
            ctx.fillRect(53, 165, 30, 18);
            disk(255, 60, 29, '#c55956');

            for (const x of [243, 255, 267]) {
                ctx.fillStyle = red;
                ctx.fillRect(x, 87, 3.8, 31);
            }

            ctx.fillRect(242, 115, 31, 16);
        },
        true,
    );

    builder.panel(image, 0xff_ff_ff, 0, 1.671, 0.043, west ? 6.821 : 5.885, 3.183);
};

const buildDoor = (builder, x, w, paint, vent) => {
    const {box, metal} = builder;
    box(metal, dark, x, 1.107, 0.088, w + 0.085, 2.273, 0.118);
    box(metal, paint, x, 1.118, 0.167, w, 2.175, 0.063);
    box(metal, dark, x - w * 0.377, 1.137, 0.235, 0.067, 0.136, 0.091);

    if (vent) {
        box(metal, 0x68_6c_6a, x, 0.459, 0.201, w * 0.594, 0.528, 0.046);

        for (let i = 0; i < 8; i++) {
            box(metal, paint, x, 0.234 + i * 0.065, 0.235, w * 0.622, 0.042, 0.064, 0, 0.253);
        }
    }
};

export const buildSubstation38 = builder => {
    const {box, metal, matte, pose} = builder;

    const l = 6.83,
        w = 5.894;

    box(matte, 0x8c_80_72, 0, -0.378, 0, w + 0.034, 0.901, l + 0.035);
    box(matte, colour, 0, 1.674, 0, w - 0.049, 3.394, l - 0.039);
    box(matte, 0xc0_bb_ac, 0, 3.281, 0, w + 0.112, 0.192, l + 0.106);
    box(metal, dark, 0, 3.419, 0, w + 0.28, 0.097, l + 0.263);

    for (const s of sides) {
        for (const lateral of [false, true]) {
            const angle = s === 1 ? 0 : Math.PI;

            pose(
                lateral ? s * w * 0.5 : 0,
                0,
                lateral ? 0 : s * l * 0.5,
                lateral ? (-s * Math.PI) / 2 : angle,
                () => {
                    buildElevation(builder, {
                        w: lateral ? l : w,
                        base: 0.032,
                        h: 3.318,
                        rows: 1,
                        n: 1,
                        width: 0,
                        height: 0,
                        tile: wallFinish.whiteBrick,
                        kind: wallStyle.flat,
                        color: colour,
                    });

                    if (lateral && s === -1) {
                        buildMural(builder, true);
                        buildDoor(builder, -1.029, 1.173, 0xe3_bd_53, true);
                        buildDoor(builder, 0.191, 1.154, 0xd7_d2_bc, true);
                        builder.level(168);

                        buildPaintedLeaves(builder);
                        builder.level();
                    } else if (!lateral && s === 1) {
                        buildMural(builder, false);
                        const x = -1.396;
                        buildDoor(builder, x, 1.041, 0xad_48_51, false);
                        buildDoor(builder, 1.625, 0.978, 0xd2_af_4e, true);
                        builder.level(224);

                        for (let j = 0; j < 3; j++) {
                            box(metal, 0xc5_bb_ad, x, 0.554 + j * 0.553, 0.206, 0.27, 0.369, 0.016);

                            box(
                                metal,
                                0x83_4a_44,
                                x,
                                0.671 + j * 0.553,
                                0.223,
                                0.046,
                                0.061,
                                0.022,
                            );
                        }

                        const cable = [
                            [-2.975, 3.221],
                            [-0.697, 3.185],
                            [0.103, 2.942],
                            [0.484, 2.577],
                            [0.862, 2.087],
                            [1.119, 2.063],
                        ];

                        for (let i = 1; i < cable.length; i++) {
                            builder.rod(
                                metal,
                                dark,
                                [...cable[i - 1], 0.116],
                                [...cable[i], 0.116],
                                0.061,
                            );
                        }

                        builder.level();
                    } else {
                        buildLanterns(builder, lateral);

                        if (lateral) {
                            buildDoor(builder, 0.776, 1.167, 0xc0_47_4e, false);
                        }
                    }
                },
            );
        }
    }

    box(matte, 0xca_c8_be, -1.486, 3.826, 1.768, 1.54, 0.862, 1.447);
    box(metal, dark, -1.486, 4.291, 1.768, 1.689, 0.087, 1.588);

    for (const s of sides) {
        box(
            metal,
            0x77_50_48,
            -1.486 + s * 0.815,
            3.774,
            1.75,
            0.182,
            0.478,
            0.541,
            0,
            0,
            s * 0.347,
        );

        box(metal, 0x6a_5b_55, -1.559, 3.774, 1.768 + s * 0.789, 0.564, 0.463, 0.171, 0, s * 0.257);
    }
};
