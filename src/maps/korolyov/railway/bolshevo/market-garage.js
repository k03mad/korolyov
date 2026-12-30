import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopShell, buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';

import {bolshevoTerracePoles} from './station-square-plan.js';

const {PI} = Math;
const orange = 0xff_be_83;
const rust = 0xd9_76_45;
const red = 0x9d_48_2e;
const brick = 0xf1_a4_58;
const buff = 0xff_c6_7d;
const zinc = 0x97_91_8c;
const iron = 0x48_44_41;
const black = 0x25_23_26;
const ice = 0xf8_f2_ed;

// castellated openings between the brick fins that ventilate the decks
const slots = (builder, x, y, z, n, span = 1.167, h = 0.625) => {
    const pitch = span / n;
    builder.box(builder.matte, red, x, y, z, span + 0.11, h + 0.15, 0.051);
    builder.box(builder.matte, 0x38_22_1d, x, y, z + 0.035, span, h, 0.031);
    builder.level(306);

    for (let i = 1; i < n; i++) {
        builder.box(
            builder.brick,
            brick,
            x + (i - n * 0.5) * pitch,
            y,
            z + 0.108,
            0.094,
            h + 0.11,
            0.184,
        );
    }

    builder.level();
};

const arch = (builder, x, y, z, r, h, round = false) => {
    const {rod, box, matte, brick: builderBrick, metal, level} = builder;

    const loop = (depth, add, col, rim) => {
        const count = round ? 48 : 24;

        const points = Array.from({length: count + 1}, (_, i) => {
            const a = (i * (round ? 2 : 1) * PI) / count;
            return [x + Math.cos(a) * (r + add), y + Math.sin(a) * (h + add), z + depth];
        });

        for (let i = 1; i <= count; i++) {
            rod(matte, col, points[i - 1], points[i], rim, rim * 1.12);
        }
    };

    if (round) {
        builder.orb(matte, 0xb9_58_2f, x, y, z, r, h, 0.121, 36);
        builder.orb(builder.cream, 0xee_98_53, x, y, z + 0.065, r - 0.213, h - 0.213, 0.108, 36);

        for (const dir of [-1, 1]) {
            const q = dir * r * 0.328;
            slots(builder, x + q, y + dir * h * 0.448, z + 0.197, 6, r * 0.454, h * 0.519);
        }

        box(builderBrick, buff, x, y, z + 0.224, 0.431, h * 1.99, 0.209);
        box(builderBrick, buff, x, y, z + 0.237, r * 1.93, 0.386, 0.271);
    } else {
        const n = Math.max(9, Math.floor(r * 5.647));

        for (let i = 0; i < n; i++) {
            const t = ((i + 0.5) * 2) / n - 1;
            const rise = Math.sqrt(1 - t * t) * h;

            box(
                matte,
                0x4e_25_1c,
                x + t * r,
                y + rise * 0.494,
                z + 0.077,
                (2 * r) / n + 0.013,
                rise,
                0.128,
            );

            level(327);
            box(builderBrick, orange, x + t * r, y + rise * 0.5, z + 0.161, 0.13, rise, 0.131);
            level();
        }

        box(builderBrick, orange, x, y + h * 0.5, z + 0.191, 0.403, h + 0.08, 0.176);
        box(builderBrick, orange, x, y + h * 0.403, z + 0.189, 1.92 * r, 0.129, 0.15);
        box(builderBrick, rust, x, y, z + 0.113, 2 * r + 0.721, 0.224, 0.364);
    }

    loop(0.301, 0, red, 0.246);
    loop(0.318, 0.225, round ? buff : orange, 0.221);
    level(263);
    loop(0.397, 0.391, round ? rust : 0xd6_74_43, 0.092);
    level();

    if (round) {
        for (const d of [-1, 1]) {
            box(metal, zinc, x + d * r * 0.7, y + h * 0.79, z + 0.36, 0.167, 0.078, 0.117);
        }
    }
};

const deck = (builder, width, base, h, i) => {
    const {box, brick: builderBrick, cream, metal} = builder;
    const w = width;
    box(cream, 0xf8_b3_74, 0, h * 0.5 + 1.462, 0.061, w + 0.053, h - 2.924, 0.135);

    for (const [y, height, tint] of [
        [4.921, 2.38, 0xff_98_34],
        [7.33, 0.271, orange],
        [9.173, 0.46, 0xd6_6c_3b],
        [11.448, 1.064, 0xc4_5c_33],
        [12.052, 0.094, 0xff_ba_70],
        [h - 0.165, 0.261, 0xf1_7e_45],
    ]) {
        box(cream, tint, 0, y, 0.147, w + 0.038, height, 0.113);
    }

    box(metal, 0x5e_49_3e, 0, h + 0.016, 0.041, w + 0.27, 0.104, 0.51);

    if (i === 9) {
        arch(builder, -0.091, 8.958, 0.254, 3.985, 3.985, true);
        return;
    }

    const spans = i === 8 ? 4 : Math.max(1, Math.floor(w / 9.066));

    for (let k = 0; k < spans; k++) {
        const step = w / spans,
            x = (k - (spans - 1) * 0.5) * step;

        const arched =
            i === 8 ? k === 1 || k === 3 : step > 5.33 && i !== 10 && (i !== 2 || k % 2 === 0);

        if (arched) {
            box(cream, 0xe6_8c_54, x, 8.331, 0.336, step - 0.22, 8.773, 0.369);
            arch(builder, x, 11.284, 0.502, step * 0.407, 1.839);

            for (const row of [5.67, 8.518]) {
                for (const side of [-1, 1]) {
                    for (const y of [row, row + 0.781]) {
                        slots(builder, x + side * step * 0.184, y, 0.55, 10, step * 0.318);
                    }
                }
            }
        } else if (i !== 8 || k !== 2) {
            if (step > 3.199) {
                for (const y of [5.921, 9.425]) {
                    slots(builder, x, y, 0.239, 6, 1.713);
                }
            }

            if (i === 8 && k === 0) {
                buildCondenser(builder, x - 0.949, 4.557, 0.286);
            }
        } else {
            box(builderBrick, 0xff_bf_55, x, 5.183, 0.214, step - 0.647, 2.19, 0.083);
        }

        const u = x - step * 0.5;
        box(builderBrick, orange, u, 8.767, 0.303, 0.44, 9.456, 0.485);

        for (const y of [6.391, 9.194, 11.437]) {
            box(builderBrick, 0xd8_78_48, u, y, 0.331, 0.495, 0.212, 0.532);
        }

        if (i === 8 || (i === 2 && k % 2)) {
            box(metal, zinc, u + 0.241, 8.241, 0.417, 0.108, 8.439, 0.119);
        }
    }

    if (i === 8 || i === 7) {
        return;
    }

    const n = Math.max(1, Math.round(w / 8.116));
    box(builderBrick, rust, 0, 1.881, 0.048, w + 0.035, 4.119, 0.136);

    if (w > 3.72) {
        for (let k = 0; k < n; k++) {
            const x = w * ((k + 0.5) / n - 0.5);
            const door = i < 3 || i === 10;

            if (door) {
                buildShutter(
                    builder,
                    x,
                    0.166,
                    Math.min(w / n - 0.559, 3.68),
                    base + 0.104,
                    2.87,
                    k % 2 ? 0x72_50_46 : iron,
                    true,
                );

                box(metal, iron, x, base + 3.377, 0.514, 4.1, 0.087, 1.105, 0, 0.068);
            } else {
                slots(builder, x, base + 2.271, 0.144, 7, 2.1);
            }
        }
    }

    if (w > 7.23) {
        buildRainPipe(builder, -w * 0.5 + 0.436, h, 0.546, base + 0.446);
    }
};

const roofAerial = (builder, x, h, z, turn, high) => {
    const {box, metal, rod, level} = builder;

    builder.pose(x, h, z, turn, () => {
        if (high) {
            box(metal, 0x77_38_2c, -2.962, 1.774, -1.136, 3.328, 3.627, 3.18);
            box(metal, iron, -2.962, 3.649, -1.136, 3.541, 0.172, 3.293);
        }

        const ht = high ? 6.187 : 3.781;

        for (const d of [-1, 1]) {
            const u = high ? 1.013 : 0.404;
            rod(metal, iron, [u * d, 0, 0], [u * d, ht + 0.26, 0], 0.084);
            rod(metal, 0x55_58_59, [u * d, 0.231, 0], [-u * d, ht - 1.42, 0], 0.09);
            box(metal, iron, 0, ht - 1.45, 0, u * 2.15, 0.151, 0.258);
            box(metal, d > 0 ? ice : 0xa8_ac_a6, u * d, ht - 1, 0.186, 0.381, 1.748, 0.194, 0.132);
            level(263);

            for (const t of [-1, 1]) {
                box(metal, zinc, u * d, ht - 1 + t * 0.557, 0.115, 0.538, 0.113, 0.344);
            }

            level();
        }
    });
};

const heart = ctx => {
    ctx.fillStyle = '#fe4841';
    ctx.beginPath();
    ctx.moveTo(98, 111);
    ctx.bezierCurveTo(-31, 49, 68, -7, 98, 51);
    ctx.bezierCurveTo(132, -7, 227, 49, 98, 111);
    ctx.fill();
    ctx.fillStyle = '#f6d8b8';
    ctx.font = 'bold 17px Arial';
    ctx.fillText('KISS', 98, 68);
};

const patio = (builder, building) => {
    const {metal, box, pose, level} = builder;

    const fence = (turn, a, z, w, h, opaque) => {
        pose(-628.8 - building.x, 0, -1288.8 - building.z, turn, () => {
            const n = Math.ceil(w / 2.037);
            const k = opaque ? 5 : 12;
            box(metal, black, a + w * 0.5, h, z, w + 0.023, 0.043, 0.059);
            box(metal, iron, a + w * 0.5, 0.204, z, w + 0.023, 0.04, 0.05);

            for (let j = 0; j <= n; j++) {
                const x = a + (w * j) / n;
                box(metal, black, x, h * 0.45, z, 0.067, h * 1.235, 0.074);

                if (j >= n) {
                    continue;
                }

                level(109);

                for (let i = 0; i < k; i++) {
                    box(
                        metal,
                        opaque ? 0x36_33_33 : iron,
                        x + (w * (i + 0.5)) / n / k,
                        h * 0.5 + 0.081,
                        z,
                        opaque ? w / n / k - 0.008 : 0.025,
                        h - 0.157,
                        opaque ? 0.053 : 0.024,
                    );
                }

                level();
            }
        });
    };

    fence(-0.05489, -19.763, 4.657, 22.605, 1.04, false);
    fence(-0.55972, 0.202, 5.449, 2.822, 1.04, false);
    fence(-0.55972, 3.024, 5.449, 6.682, 1.832, true);

    pose(-628.8 - building.x, 0, -1288.8 - building.z, -0.55972, () => {
        box(metal, 0x35_34_34, 9.705, 0.85, 3.752, 0.092, 2.038, 3.412);

        for (const x of [6.339, 7.114]) {
            box(metal, zinc, x, 0.76, 5.546, 0.672, 1.342, 0.264);
            box(metal, ice, x, 0.772, 5.683, 0.631, 1.286, 0.059);
            box(metal, black, x - 0.167, 0.797, 5.727, 0.036, 0.16, 0.028);
        }
    });
};

export const buildBolshevoMarketGarage = (builder, building) => {
    patio(builder, building);
    const poles = bolshevoTerracePoles.map(([x, z, a]) => [x - building.x, z - building.z, a]);

    for (const [i, t] of poles.entries()) {
        buildCourtyardLightMast(builder, i + 2, t);
    }

    const end = ([x, z, a], s) => [
        x + Math.cos(a) * s,
        8.384 + builder.ground(x, z),
        z + Math.sin(a) * s,
    ];

    for (let i = 1; i < poles.length; i++) {
        for (const r of [-0.49, 0.49]) {
            buildOverheadLightWire(
                builder,
                end(poles[i - 1], r),
                end(poles[i], r),
                2,
                r > 0 ? 0.546 : 0.789,
            );
        }
    }

    const {box, metal, matte, lamp, light, level} = builder;

    const ad = buildStoreStrips(builder, 'sacco', [
        ['КЛЕШНИ И ХВОСТЫ', '202123', 'faf3ee', 'МОРЕПРОДУКТЫ'],
        ['КИСС', '343233', 'fff5f1', 'МАГАЗИН • ВЗРОСЛЫМ', '900 106px Arial', heart],
        ['OZON', '4e374d', 'fff7ff'],
        ['ПРОДУКТЫ', 'b02017', 'ffffff'],
        ['24', 'ac1c12', 'fff8ef'],
        ['КЛЕШНИ И ХВОСТЫ', 'a3423a', 'ffffff', 'РЫБНАЯ ЛАВКА'],
    ]);

    buildShopShell(
        builder,
        building,
        (i, w, base) => {
            deck(builder, w, base, building.height, i);

            if (i === 7) {
                box(metal, 0x22_83_57, 0, 1.951, 0.031, w, 4.087, 0.278);

                if (w > 2.66) {
                    buildShutter(builder, 0, 0.26, 1.089, base + 0.126, 2.4);
                }
            }

            if (i !== 9 && i !== 8) {
                return;
            }

            const front = i === 9;
            box(metal, black, 0, 1.852, 0.071, w + 0.048, 3.988, 0.188);
            box(metal, black, 0, 3.579, 0.39, w + 0.218, 1.363, 0.793);
            box(metal, iron, 0, 4.264, 0.404, w + 0.302, 0.079, 0.863);
            const ends = front ? [0, 1] : [0, 0.246, 0.515, 0.727, 0.91, 1];

            for (let k = 0; k < ends.length - 1; k++) {
                const left = w * (ends[k] - 0.5),
                    width = w * (ends[k + 1] - ends[k]);

                const x = left + width * 0.5;
                const shop = front || k === 0;
                const n = front ? 14 : Math.floor(width / 1.125);

                let selectedDoor;

                if (front) {
                    selectedDoor = 6;
                } else if (k === 0) {
                    selectedDoor = -1;
                } else {
                    selectedDoor = k === 3 ? Math.max(1, n - 3) : Math.floor(n / 2);
                }

                buildShopBay(builder, x, 0.222, width - 0.187, base + 0.117, 2.757, {
                    n,
                    door: selectedDoor,
                    id: [5, 9, 24, 16, 5][k],
                    frame: shop ? 0x2b_26_26 : 0x99_98_99,
                    doorFrame: shop ? iron : ice,
                    tint: shop ? 0xa9_a1_9c : 0xca_cd_d7,
                    transom: 2.331,
                    sill: shop ? 0.517 : 0.179,
                });

                box(metal, shop ? black : iron, left, 1.487, 0.392, 0.232, 2.997, 0.441);

                if (front) {
                    ad(0, -0.726, 3.579, 0.823, 4.417, 0.893);

                    for (const v of [-1, 1]) {
                        box(
                            builder.brick,
                            0x8c_5a_37,
                            x + v * 5.856,
                            1.544,
                            0.487,
                            0.62,
                            3.089,
                            0.744,
                        );
                    }
                } else if (k) {
                    const tint = [black, 0x30_2d_31, 0x63_45_5c, 0xba_28_1e, 0x30_91_55][k];
                    box(metal, tint, x, 3.57, 0.839, width - 0.073, 1.096, 0.163);
                    box(metal, ice, x, 2.991, 0.852, width - 0.029, 0.12, 0.194);

                    ad(
                        k,
                        x,
                        3.566,
                        0.948,
                        k === 4 ? 1.102 : Math.min(width - 0.329, k === 2 ? 3.561 : 5.046),
                        k === 2 ? 0.623 : 0.893,
                    );

                    if (k === 1) {
                        for (let j = 0; j < n; j++) {
                            if (j === Math.floor(n * 0.5)) {
                                continue;
                            }

                            const u = left + (width * (j + 0.5)) / n;

                            box(
                                matte,
                                0x29_28_31,
                                u,
                                1.641,
                                0.398,
                                (width - 0.432) / n,
                                1.973,
                                0.013,
                            );

                            for (const h of [1.341, 2.121]) {
                                box(
                                    matte,
                                    0xac_ab_aa,
                                    u,
                                    h,
                                    0.415,
                                    (width - 0.989) / n,
                                    0.044,
                                    0.031,
                                );
                            }
                        }
                    }

                    if (k === 2) {
                        for (const d of [-1, 1]) {
                            box(
                                metal,
                                0x91_58_a6,
                                x + d * width * 0.474,
                                2.334,
                                0.673,
                                0.208,
                                1.769,
                                0.313,
                            );
                        }
                    }
                } else {
                    box(metal, 0x88_42_34, x, 2.84, 0.972, width, 0.136, 1.061, 0, 0.147);
                    ad(5, x, 2.657, 1.519, width, 0.313);
                }

                level(211);

                for (let j = 0; j < width / 1.09; j++) {
                    box(metal, 0x47_43_48, left + j * 1.09, 3.616, 0.791, 0.011, 1.21, 0.015);
                }

                for (const d of [-1, 1]) {
                    box(
                        lamp,
                        light(0xff_e6_bf, 0.81),
                        x + d * width * 0.259,
                        2.872,
                        0.674,
                        0.614,
                        0.024,
                        0.193,
                    );
                }

                level();
            }
        },
        brick,
        rust,
    );

    for (const [x, z, a, high] of [
        [-12.941, 11.538, 0.523, true],
        [3.541, -1.876, 0.349, true],
        [16.399, -13.789, -0.631, true],
        [-27.091, -16.861, 1.131, false],
        [20.126, -3.527, 0.17, false],
    ]) {
        roofAerial(builder, x, building.height, z, a, high);
    }
};
