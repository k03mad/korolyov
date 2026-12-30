import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';
import {buildGunCarriage} from '../monuments/grabin-memorial.js';

const {PI} = Math,
    sides = [-1, 1];

const ochre = 0xe0_b4_76;
const stone = 0x9d_95_86;
const iron = 0x3e_3b_36;
const cream = 0xe7_dd_cf;
const dark = 0x28_33_2d;
const green = 0x59_62_48;
const canvas = 0x76_73_58;
const black = 0x20_22_21;

// the fabric panel installed in October 2026 hangs below the horizontal cornice on the south gable
const southGable = builder => {
    const {box, metal, matte} = builder;
    const w = 19.488;
    const d = 28.877;
    const y = 9.548;
    box(matte, ochre, 0, 4.421, -d * 0.5, w, 10.253, d);
    gabled(builder, 0, y, 0, w, d, 2.369, ochre, 0x85_84_7e, cream, 0.128);
    box(metal, cream, 0, 9.428, 0.077, 19.58, 0.173, 0.282);
    box(builder.concrete, stone, 0, -0.103, -d * 0.5, w + 0.128, 1.724, d + 0.147);

    const sheet = builder.graphic('12-april-2026', 1788, 730, (ctx, width, height) => {
        ctx.drawImage(builder.w.aprilPanel, 0, 0, width, height);

        // fine horizontal creases in the stretched PVC catch the sky
        for (let i = 0; i < 58; i++) {
            ctx.fillStyle = i % 2 ? 'rgba(75,73,71,.019)' : 'rgba(242,244,249,.084)';
            const row = (i * 17.651) % height;
            ctx.fillRect(0, row, width, 1 + 0.48 * Math.sin(i));
        }
    });

    box(metal, iron, 0, 5.113, 0.079, 18.881, 7.877, 0.166);
    builder.panel(sheet, 0xff_fc_f6, 0, 5.113, 0.175, 18.816, 7.806);

    for (const s of sides) {
        box(metal, stone, 0, 5.113 + s * 3.923, 0.18, 18.949, 0.044, 0.063);
        const x = s * 9.744;

        builder.pose(x, 0, -d * 0.5, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                n: 8,
                z: 0.064,
                base: 0.664,
                h: y - 0.718,
                width: 0,
                tile: wallFinish.render,
                color: ochre,
            });

            for (const u of [-12.171, -4.148, 6.111]) {
                buildRainPipe(builder, u, 9.544, 0.194, 0.232);
            }

            box(metal, stone, 0, 9.444, 0.168, d + 0.214, 0.149, 0.22);

            for (let j = 0; j < 20; j++) {
                box(metal, iron, -14.159 + j * 1.471, 9.846, -0.362, 0.04, 0.522, 0.04);
            }

            for (const h of [9.761, 10.083]) {
                box(metal, iron, 0, h, -0.362, d, 0.038, 0.037);
            }

            if (s > 0) {
                for (const [innerX, innerY] of [
                    [-12.147, 0],
                    [-10.043, 4.611],
                ]) {
                    box(metal, 0x51_4b_44, innerX, innerY + 1.236, 0.118, 1.919, 2.489, 0.143);

                    box(
                        builder.glass,
                        0x49_59_69,
                        innerX,
                        innerY + 1.545,
                        0.214,
                        1.693,
                        1.36,
                        0.048,
                    );

                    box(metal, iron, innerX, innerY + 1.279, 0.269, 0.061, 2.487, 0.067);

                    for (const j of sides) {
                        box(
                            metal,
                            cream,
                            innerX + j * 0.129,
                            innerY + 1.244,
                            0.311,
                            0.031,
                            0.416,
                            0.046,
                        );
                    }
                }

                box(metal, iron, -11.378, 4.503, 0.849, 4.631, 0.202, 1.686);

                for (let i = 0; i < 24; i++) {
                    const innerX = -2.867 - 0.273 * i;
                    box(metal, iron, innerX, 0.18 + 0.184 * i, 0.876, 0.31, 0.112, 1.5);

                    if (!(i % 3)) {
                        box(metal, iron, innerX, 0.645 + 0.184 * i, 1.573, 0.054, 0.992, 0.052);
                    }
                }

                for (const v of [0.196, 1.571]) {
                    builder.rod(metal, iron, [-2.755, 0.071, v], [-9.396, 4.453, v], 0.132, 0.106);
                    builder.rod(metal, iron, [-2.755, 1.126, v], [-9.396, 5.531, v], 0.061);
                }

                for (const innerX of [-13.568, -12.732, -11.896, -11.06, -10.224, -9.388]) {
                    box(metal, iron, innerX, 5.079, 1.596, 0.058, 0.953, 0.054);

                    if (innerX < -13 || innerX > -10) {
                        box(metal, iron, innerX, 2.228, 1.6, 0.118, 4.534, 0.122);
                    }
                }

                box(metal, iron, -11.445, 5.531, 1.596, 4.428, 0.063, 0.071);
                box(metal, 0x6a_6d_6c, -11.476, 7.552, 0.942, 4.992, 0.144, 1.964, 0, 0.302);
            } else {
                box(metal, 0x48_3e_38, 0.211, 1.591, 0.094, 3.118, 3.363, 0.171);
                box(metal, iron, 0.213, 1.577, 0.207, 0.097, 3.304, 0.088);

                for (const v of sides) {
                    box(metal, cream, 0.201 + v * 0.176, 1.256, 0.239, 0.04, 0.382, 0.071);
                }

                const rows = [-1, 1].map(q =>
                    Array.from({length: 11}, (_, j) => {
                        const a = PI * 0.5 * (1 - j / 10);

                        return [
                            0.221 + 1.837 * q,
                            3.173 + 0.911 * Math.sin(a),
                            1.914 * Math.cos(a),
                        ];
                    }),
                );

                builder.skin(metal, 0x61_54_52, rows, true);
            }
        });
    }

    for (const i of [0, 1, 2]) {
        const x = -5.839 + 5.73 * i;
        const v = -6.827 - i * 4.178;
        const h = 12.072 - Math.abs(x) * 0.24;
        builder.drum(metal, 0x7d_80_7b, x, h - 0.312, v, 0.513, 1.728, 0.49, 9);
        builder.drum(metal, iron, x, h + 0.553, v, 0.59, 0.166, 0.661, 9);
    }

    for (let i = 0; i < 22; i++) {
        box(metal, 0x7c_74_66, -9.244 + 0.883 * i, 0.367, 0.093, 0.017, 0.737, 0.055);
    }
};

// a few of the vehicles visible behind the wrought-iron gates, fixed to their exhibition plinths
const utilityCar = (builder, truck = false, pale = green) => {
    const {box, rod, metal, matte} = builder;

    const depth = truck ? 5.241 : 3.446,
        x = truck ? 0.841 : 0.719;

    box(matte, dark, 0, 0.55, -0.167, x * 1.494, 0.321, depth - 0.291);
    box(metal, pale, 0, 0.796, -0.076, x * 2, 0.414, depth - 0.379);
    const v = depth * 0.5;

    for (const side of sides) {
        for (const z of [1.029 - v, v - 0.868]) {
            const r = truck ? 0.474 : 0.39;

            rod(
                matte,
                black,
                [(x - 0.082) * side, r, z],
                [(x + 0.181) * side, r, z],
                r * 2,
                r * 2,
                15,
            );

            rod(
                metal,
                pale,
                [(x + 0.177) * side, r, z],
                [(x + 0.209) * side, r, z],
                r * 1.231,
                r * 1.231,
                12,
            );

            rod(
                metal,
                iron,
                [(x + 0.206) * side, r, z],
                [(x + 0.251) * side, r, z],
                r * 0.627,
                r * 0.627,
                8,
            );

            box(metal, pale, side * (x - 0.027), r * 2 + 0.116, z, 0.493, 0.122, 1.286);
        }

        const u = side * x;
        box(metal, pale, u * 0.887, 1.134, v - 1.833, 0.166, 0.514, 1.132);
        box(metal, pale, u * 0.864, 1.626, v - 1.342, 0.068, 0.756, 0.082, 0, -0.117);
        box(metal, pale, u * 0.872, 1.636, v - 2.337, 0.057, 0.873, 0.1);

        rod(
            builder.matte,
            cream,
            [u * 0.681, 1.034, v - 0.244],
            [u * 0.681, 1.034, v - 0.186],
            0.201,
            0.207,
            8,
        );
    }

    box(metal, pale, 0, 1.067, v - 0.854, x * 1.219, 0.42, 1.017);

    for (let i = -4; i <= 4; i++) {
        box(matte, black, i * 0.084, 0.993, v - 0.328, 0.044, 0.399, 0.074);
    }

    box(metal, black, 0, 0.598, v - 0.109, x * 2.568, 0.163, 0.202);
    box(builder.glass, 0x4c_5d_56, 0, 1.66, v - 1.331, x * 1.711, 0.709, 0.054, 0, -0.117);
    box(metal, pale, 0, 1.659, v - 1.277, 0.046, 0.712, 0.069, 0, -0.117);
    box(matte, truck ? pale : canvas, 0, 2.03, v - 1.944, x * 1.896, 0.14, 1.274);
    box(matte, canvas, 0, 1.516, v - 2.347, x * 1.849, 1.017, 0.09);

    if (truck) {
        box(matte, pale, 0, 1.147, -1.134, 2.071, 0.627, 2.771);
        box(matte, canvas, 0, 1.914, -1.134, 2.043, 0.999, 2.721);

        for (const s of sides) {
            box(matte, canvas, s * 0.538, 2.492, -1.134, 1.08, 0.089, 2.724, 0, 0, -s * 0.145);
        }

        for (let i = 0; i < 4; i++) {
            for (const s of sides) {
                box(metal, dark, s * 1.044, 1.187, 0.129 - i * 0.854, 0.063, 0.663, 0.071);
            }
        }
    } else {
        box(metal, pale, 0, 1.117, -1.247, x * 1.991, 0.424, 0.924);
        rod(matte, black, [0, 1.191, -1.659], [0, 1.191, -1.844], 0.776, 0.776, 12);
    }
};

const yard = builder => {
    const {box, metal, matte} = builder;
    const pose = (x, z, a, fn) => builder.pose(x, builder.ground(x, z), z, a, fn);

    for (const [x, z, a, truck, tone] of [
        [-43.451, 54.292, -0.047, true, 0x59_63_42],
        [-37.442, 54.053, 0.06, false, 0x4f_56_37],
        [-32.964, 54.736, -0.211, true, 0x7a_78_47],
        [-18.617, 68.382, -0.218, false, 0xad_40_29],
    ]) {
        pose(x, z, a, () => utilityCar(builder, truck, tone));
    }

    builder.level(325);
    pose(-48.777, 56.636, 0.094, () => buildGunCarriage(builder, false));
    pose(-32.321, 65.195, 0.612, () => buildGunCarriage(builder, false, true));

    for (let i = 0; i < 2; i++) {
        pose(-52.83, 61.743 + 4.032 * i, 0.263, () => {
            box(matte, dark, 0, 0.433, 0, 1.711, 0.814, 2.194);
            builder.rod(metal, green, [0, 1.294, -0.761], [0, 1.436, 0.795], 1.614, 1.614, 13);
            builder.rod(metal, 0x66_72_77, [0, 1.436, 0.795], [0, 1.455, 0.829], 1.332, 1.332, 13);

            for (const s of sides) {
                box(metal, black, s * 0.818, 0.524, 0, 0.197, 0.982, 0.811);
            }
        });
    }

    for (let i = 0; i <= 6; i++) {
        const z = 71.829 - i * 0.905;

        const arc = Array.from({length: 11}, (_, itemIndex) => [
            -26.44 - 2.243 * Math.cos(itemIndex * PI * 0.1),
            1.462 + 1.17 * Math.sin(itemIndex * PI * 0.1),
            z,
        ]);

        builder.line(metal, iron, [[-28.681, 0, z], ...arc, [-24.198, 0, z]], 0.068);

        if (i > 0) {
            for (const y of [1.31, 1.482]) {
                box(metal, dark, -26.44, y, z + 0.442, 4.59, 0.066, 0.059);
            }
        }
    }

    for (const x of [-24.279, -28.681, -26.428]) {
        box(metal, dark, x, x === -26.428 ? 2.611 : 1.482, 69.116, 0.069, 0.069, 5.426);
    }

    box(metal, iron, -44.834, 1.828, 72.418, 1.118, 0.726, 0.082);

    for (const [i, t] of ['У ВОРОТ', 'МАШИНЫ', 'НЕ СТАВИТЬ'].entries()) {
        builder.panel(builder.letters(t), cream, -44.834, 2.012 - 0.188 * i, 72.474, 0.921, 0.196);
    }

    for (const x of [-21.121, -16.275, -30.245]) {
        box(metal, dark, x, 0.688, 69.903, 1.433, 1.113, 0.875);
        box(metal, green, x, 1.289, 69.903, 1.468, 0.117, 0.907);
    }

    builder.level();
};

export const buildMuseumWing = builder => {
    builder.pose(-64.841, 0, 78.423, 0, () => southGable(builder));
    yard(builder);
};
