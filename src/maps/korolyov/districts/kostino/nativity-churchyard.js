import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {kraftChurchGate, kraftCandleBooth} from '../../parks/kraft/estate-plan.js';

const {PI} = Math;
const ivory = 0xf1_ee_e2;
const dark = 0x32_35_35;

export const buildKostinoChurchyard = builder => {
    const {pose, box, metal, porcelain, drum, rod, level, ground, panel, graphic} = builder;

    const hinge = (x, s) => {
        pose(x, 0, 0, s * 0.318, () => {
            const k = -s * 1.178;

            for (const h of [0.121, 0.415, 1.453, 1.683]) {
                box(metal, dark, k, h, 0, 2.369, 0.052, 0.059);
            }

            for (let j = 0; j <= 15; j++) {
                const u = -s * j * 0.157;
                box(metal, dark, u, 0.913, 0, 0.033, 1.589, 0.035);
                drum(metal, dark, u, 1.766, 0, 0.037, 0.119, 0.001, 4);

                if (j > 0 && j % 2) {
                    for (const e of [-1, 1]) {
                        rod(metal, dark, [u, 0.411, 0], [u + 0.157 * e, 0.148, 0], 0.024);
                    }
                }
            }
        });
    };

    pose(
        kraftChurchGate[0],
        ground(kraftChurchGate[0], kraftChurchGate[1]),
        kraftChurchGate[1],
        kraftChurchGate[2],
        () => {
            for (const s of [-1, 1]) {
                box(porcelain, ivory, 3.415 * s, 0.933, 0, 0.487, 2.138, 0.551);
                box(metal, 0xbf_b9_a2, 3.415 * s, 2.034, 0, 0.614, 0.087, 0.67);
                box(metal, dark, 5.463 * s, 1.077, 0.238, 2.881, 0.741, 0.146);
                level(237);
                hinge(3.233 * s, s);

                panel(
                    graphic('kostino-nativity-affiches', 544, 144, (ctx, w, h) => {
                        ctx.fillStyle = '#efe5d7';
                        ctx.fillRect(0, 0, w, h);
                        ctx.fillStyle = '#7d5140';
                        ctx.font = 'bold 22px Georgia';
                        ctx.textAlign = 'center';
                        ctx.fillText('Храм Рождества Пресвятой Богородицы', w * 0.5, 32);

                        for (let i = 0; i < 7; i++) {
                            ctx.fillStyle = i % 3 ? '#eceeed' : '#edd7b7';
                            ctx.fillRect(11 + 75 * i, 42, 69, 92);

                            for (let j = 0; j < 8; j++) {
                                ctx.fillStyle = j ? '#625f5c' : '#98352a';

                                ctx.fillRect(
                                    16 + 75 * i,
                                    48 + 9 * j,
                                    57 - ((i * j) % 16),
                                    j ? 2 : 5,
                                );
                            }
                        }
                    }),
                    0xff_ff_ff,
                    5.463 * s,
                    1.08,
                    0.314,
                    2.789,
                    0.688,
                );

                level();
            }
        },
    );

    pose(
        kraftCandleBooth[0],
        ground(...kraftCandleBooth),
        kraftCandleBooth[1],
        kraftCandleBooth[2],
        () => {
            box(metal, 0xf4_f5_ef, 0, 1.255, 0, 5.886, 2.903, 2.567);
            box(metal, 0x27_58_95, 0, 0.117, 0, 5.956, 0.642, 2.586);
            box(metal, 0x22_5b_ae, 0, 2.741, 0, 6.135, 0.19, 2.816);
            box(metal, 0xf9_f8_ee, 0, 2.946, 0, 6.04, 0.36, 2.705);
            box(metal, 0x30_64_a6, 0, 3.133, 0, 6.121, 0.056, 2.829);
            box(builder.glass, 0x43_50_59, 0.693, 1.607, 1.314, 3.124, 1.159, 0.088);

            for (let i = 0; i < 5; i++) {
                box(metal, ivory, -0.866 + i * 0.781, 1.606, 1.376, 0.057, 1.184, 0.114);
            }

            box(metal, 0x41_66_96, 0.686, 1.031, 1.529, 3.246, 0.091, 0.422);
            box(metal, 0x46_61_8a, -1.944, 1.108, 1.301, 1.172, 2.287, 0.12);
            box(metal, ivory, -1.944, 1.109, 1.376, 1.036, 2.179, 0.073);

            builder.panel(
                builder.letters('ЦЕРКОВНАЯ ЛАВКА'),
                0x2d_4d_70,
                0.173,
                2.928,
                1.363,
                3.944,
                0.303,
            );
        },
    );

    builder.pose(15.705, 0, -4.238, -PI * 0.5, () => {
        arch(builder, 0, 2.753, 3.891, 1.194, 2.093, {
            fill: 0,
            width: 0.043,
            top: 0x19_59_bd,
            rise: 0.588,
        });

        for (const s of [-1, 1]) {
            box(metal, 0x42_54_6d, 1.216 * s, 1.327, 3.676, 0.077, 2.863, 0.074);
        }
    });
};

export const buildKostinoMemorialStone = builder => {
    const {box, pose, skin, metal, matte, granite, line, panel, letters, level, orb} = builder;
    const slab = 0xb3_ad_a2;
    const relief = 0xd0_c7_b9;
    const onyx = 0x24_23_23;
    box(granite, slab, 0, 0.146, 0, 9.12, 0.501, 1.278);
    box(matte, slab, 0, 1.003, 0, 8.925, 1.404, 0.683);
    box(matte, slab, 0, 3.335, 0.11, 1.829, 6.367, 0.664);
    box(matte, 0xca_c0_b1, 0.251, 5.071, 0.462, 1.192, 0.891, 0.065);

    const contours = [
        [0.296, 1.699],
        [1.76, 1.608],
        [2.116, 1.233],
        [2.407, 1.588],
        [2.679, 1.375],
        [2.993, 1.406],
        [3.282, 1.7],
        [3.457, 1.678],
        [3.834, 0],
    ];

    skin(
        metal,
        onyx,
        contours.map(([y, w]) => [
            [-0.916, y, 0.473],
            [-0.916 + w, y, 0.473],
        ]),
    );

    for (const s of [-1, 1]) {
        pose(s * 2.613, 0.587, 0.351, 0, () => {
            box(matte, 0x86_7f_75, 0, 0.194, 0, 3.358, 0.81, 0.11);
            panel(letters(s < 0 ? '1941' : '1945'), ivory, -s * 0.397, 0.187, 0.072, 1.673, 0.619);

            panel(
                letters(s < 0 ? 'ВЕЧНАЯ СЛАВА' : 'ЗАЩИТНИКАМ РОДИНЫ'),
                ivory,
                0,
                0.846,
                0.067,
                2.987,
                0.218,
            );

            for (let i = 0; i < 5; i++) {
                box(
                    matte,
                    relief,
                    s * (0.659 + i * 0.181),
                    0.183,
                    0.122,
                    0.077,
                    0.321,
                    0.084,
                    0,
                    0,
                    -0.725 * s,
                );
            }
        });
    }

    panel(letters('ПАВШИМ'), dark, 0.208, 5.233, 0.518, 1.102, 0.241);
    panel(letters('ЗА РОДИНУ'), dark, 0.208, 4.963, 0.518, 1.142, 0.232);

    const star = Array.from({length: 11}, (_, i) => {
        const a = PI * 0.2 * i,
            r = i % 2 ? 0.127 : 0.358;

        return [-0.569 + r * Math.sin(a), 5.734 + r * Math.cos(a), 0.487];
    });

    skin(matte, relief, [star, star.map(() => [-0.569, 5.734, 0.578])]);

    for (const [h, x, r] of [
        [6.33, -0.687, 0.225],
        [6.017, -0.202, 0.27],
        [4.227, -0.898, 0.307],
        [3.966, -0.237, 0.404],
    ]) {
        line(
            matte,
            0x8e_84_77,
            [
                [x, h, 0.463],
                [0.906, h - r, 0.463],
            ],
            0.057,
        );
    }

    box(granite, 0xb6_b0_a7, 0, 0.121, 1.647, 1.227, 0.296, 2.095);
    level(182);

    for (const [x, z, r] of [
        [-0.072, 1.09, 0.632],
        [-1.397, 0.924, 0.383],
        [1.234, 0.808, 0.417],
    ]) {
        pose(
            x,
            0.271 + r,
            z,
            0,
            () => {
                for (let k = 0; k < 16; k++) {
                    const a = (k * PI) / 8,
                        u = 0.62 * r * Math.sin(a),
                        v = r * Math.cos(a);

                    orb(matte, 0x34_46_36, u, v, 0, 0.205 * r, 0.191 * r, 0.14, 6);

                    orb(
                        matte,
                        k % 4 === 0 ? ivory : 0xb8_20_25,
                        u,
                        v,
                        0.111,
                        0.151 * r,
                        0.143 * r,
                        0.094,
                        6,
                    );
                }

                box(metal, onyx, 0, 0, 0.15, r * 0.243, r * 2, 0.036, 0, 0, -0.437);
            },
            1,
            -0.19,
        );
    }

    for (let i = 0; i < 9; i++) {
        const u = 0.463 * Math.sin(i * 3.383),
            v = 1.838 + 0.58 * Math.cos(i * 1.292);

        line(
            matte,
            0x44_63_3c,
            [
                [u, 0.343, v],
                [u * 0.5, 0.292, v + 0.487],
            ],
            0.021,
        );

        orb(matte, i % 4 ? 0xdc_30_29 : ivory, u, 0.362, v, 0.068, 0.07, 0.092, 6);
    }

    level();
};
