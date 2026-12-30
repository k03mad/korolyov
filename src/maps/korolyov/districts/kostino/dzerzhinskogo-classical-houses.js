import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse, buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {gabled, arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {dzerzhinskogoBrickHouses} from './pond-east-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const ivory = 0xef_e9_db;
const rose = 0xb4_74_6e;
const lead = 0x74_77_75;
const zinc = 0x9a_9f_a1;
const cream = 0xd6_c6_ab;
const almond = 0xe6_d6_c6;
const iron = 0x64_51_50;

const service = (builder, x, y) => {
    builder.pose(x, y, 0, 0, () => {
        const {box, metal, matte} = builder;
        const silver = 0xd3_d1_c9;
        const ink = 0x30_3c_50;
        box(builder.concrete, 0xa7_a5_96, 0, 0.063, 0.769, 2.911, 0.493, 1.589);
        box(builder.granite, 0xb7_b5_af, 0, -0.045, 1.743, 3.148, 0.311, 0.394);
        box(matte, 0x3c_39_36, 0, 1.361, 0.038, 1.754, 2.401, 0.06);

        arch(builder, 0, 2.061, 0.132, 0.649, 0.05, {
            fill: 0x34_3b_3c,
            rim: silver,
            width: 0.203,
            top: 0,
        });

        box(metal, 0x71_77_77, 0, 1.352, 0.117, 1.098, 1.983, 0.079);
        box(builder.glass, 0x39_42_44, 0, 1.619, 0.168, 0.928, 1.316, 0.043);
        box(metal, ivory, 0.387, 1.371, 0.204, 0.044, 0.448, 0.058);

        arch(builder, 0, 2.192, 1.503, 1.605, 1.364, {
            rise: 1.324,
            fill: silver,
            rim: zinc,
            width: 0.107,
            top: lead,
            flashing: 0.053,
        });

        box(matte, silver, 0, 2.361, 0.16, 3.189, 0.346, 0.145);

        buildChannelLetters(
            builder,
            'LapTop',
            0,
            3.044,
            0.228,
            1.623,
            0.347,
            ivory,
            0x36_39_3f,
            0.094,
        );

        box(builder.lamp, builder.light(0x67_a9_44, 0.73), 0, 2.774, 0.288, 1.738, 0.077, 0.079);

        const panel = builder.graphic('laptop-kostino', 256, 720, ctx => {
            ctx.fillStyle = '#edeae3';
            ctx.fillRect(0, 0, 256, 720);

            for (let i = 0; i < 4; i++) {
                ctx.fillStyle = ['#32a6dc', '#f8a824', '#d84c2a', '#244e78'][i];
                ctx.beginPath();
                ctx.roundRect((i % 2) * 108 + 16, 15 + Math.floor(i / 2) * 93, 101, 87, 19);
                ctx.fill();
                ctx.fillStyle = '#ebeae8';
                ctx.beginPath();
                ctx.arc((i % 2) * 108 + 63, 62 + Math.floor(i / 2) * 93, 22, 0, 2 * PI);
                ctx.fill();
            }

            ctx.fillStyle = '#2c4965';
            ctx.textAlign = 'center';

            for (const [i, t] of [
                'СЕРВИС',
                'ремонт',
                'ноутбуков',
                'компьютеров',
                'мониторов',
                'планшетов',
                'телефонов',
            ].entries()) {
                ctx.font = i ? '600 30px Arial' : '900 44px Arial';
                ctx.fillText(t, 128, 255 + 61 * i, 235);
            }

            for (let i = 0; i < 7; i++) {
                ctx.fillStyle = i % 2 ? '#dd6338' : '#264f71';
                ctx.fillRect(8 + 35 * i, 673, 30, 31);
            }
        });

        for (const s of sides) {
            const u = s * 1.173;
            box(matte, ivory, u, 1.377, 0.327, 1.016, 2.138, 0.513);
            builder.panel(panel, 0xff_ff_ff, u, 1.395, 0.591, 0.992, 2.066);
            box(metal, ink, s * 1.592, 2.133, 0.73, 0.088, 0.093, 1.364);
        }
    });
};

const lintel = (builder, x, y, pink) => {
    const {box, matte} = builder;

    if (pink) {
        builder.skin(matte, rose, [
            [
                [x - 0.788, y, 0.041],
                [x, y, 0.041],
                [x + 0.788, y, 0.041],
            ],
            [
                [x - 0.788, y + 0.223, 0.041],
                [x, y + 0.562, 0.041],
                [x + 0.788, y + 0.223, 0.041],
            ],
        ]);

        for (const s of sides) {
            box(matte, rose, x + s * 0.732, y - 0.942, 0.04, 0.119, 2.047, 0.082);
        }

        box(matte, rose, x, y - 1.959, 0.057, 1.613, 0.145, 0.158);
    } else {
        box(matte, ivory, x, y + 0.178, 0.117, 1.943, 0.086, 0.284);
        box(matte, ivory, x, y + 0.103, 0.077, 1.78, 0.147, 0.219);
    }
};

const flowerBalcony = (builder, x, y) => {
    builder.pose(x, y, 0, 0, () => {
        const {box, metal, matte} = builder;
        box(matte, 0xd4_cb_b7, 0, -0.054, 0.565, 2.545, 0.19, 1.228);

        for (const s of sides) {
            box(matte, cream, s * 0.77, -0.21, 0.416, 0.346, 0.243, 0.914);
            box(metal, iron, s * 1.161, 0.51, 1.112, 0.045, 0.984, 0.046);
            box(metal, iron, s * 1.161, 1.027, 0.567, 0.064, 0.071, 1.157);
            box(metal, iron, s * 1.161, 0.228, 0.567, 0.046, 0.048, 1.157);
        }

        box(metal, 0x7d_49_42, 0, 1.025, 1.111, 2.373, 0.077, 0.093);
        box(metal, iron, 0, 0.232, 1.111, 2.336, 0.057, 0.044);
        box(metal, iron, 0, 0.887, 1.111, 2.336, 0.039, 0.037);
        box(metal, ivory, 0.318, 0.506, 0.052, 0.677, 0.983, 0.08);
        box(builder.glass, 0x38_41_41, 0.318, 0.71, 0.106, 0.56, 0.446, 0.029);
        builder.level(186);

        for (let i = -6; i <= 6; i++) {
            box(metal, iron, i * 0.178, 0.575, 1.117, 0.021, 0.892, 0.028);
        }

        for (const s of sides) {
            for (let k = 1; k <= 5; k++) {
                box(metal, iron, s * 1.161, 0.575, k * 0.186, 0.033, 0.892, 0.023);
            }
        }

        if (x < 2) {
            box(matte, 0x85_56_3d, -0.313, 0.989, 1.226, 1.153, 0.191, 0.214);

            for (let i = 0; i < 8; i++) {
                builder.orb(
                    matte,
                    0x47_63_2f,
                    -0.814 + 0.146 * i,
                    1.156,
                    1.206,
                    0.142,
                    0.133,
                    0.146,
                    5,
                );

                if (i % 3) {
                    builder.orb(
                        matte,
                        i % 2 ? 0xc0_45_4e : 0xd9_8b_67,
                        -0.814 + 0.146 * i,
                        1.229,
                        1.311,
                        0.088,
                        0.091,
                        0.087,
                        5,
                    );
                }
            }
        }

        builder.level();
    });
};

const pairedHouse = (builder, building) => {
    const pink = building.id === 4958;
    const {w, l: d} = building;
    const h = 3.246;
    const base = 0.536;
    const top = base + h * 2 + 0.309;

    const core = pink ? 0xca_b2_91 : almond,
        wing = pink ? core : 0xe9_ba_56;

    const {box, pose, matte, metal} = builder;

    buildHippedRoof(builder, w, d, top, {
        hip: 3.757,
        lift: 1.531,
        flues: 5,
        tint: 0xb0_b1_ad,
        guards: false,
        flue: 0xa5_9a_8a,
    });

    for (let i = 0; i < 4; i++) {
        const end = i % 2 !== 0;
        const W = end ? d : w;
        const D = end ? w : d;

        pose(0, 0, 0, i * PI * 0.5, () =>
            pose(0, 0, D * 0.5, 0, () => {
                const n = end ? 4 : 10;
                const dx = W / n;
                const rear = i === 2;
                buildPlinth(builder, W, 0, base, -0.635, pink ? 0x90_55_52 : 0x83_4c_3a);
                box(matte, ivory, 0, top - 0.125, 0.041, W + 0.348, 0.343, 0.285);
                box(metal, lead, 0, top - 0.231, 0.168, W + 0.527, 0.077, 0.19);

                if (!pink) {
                    box(matte, 0xdb_a7_52, 0, base + h - 0.198, 0.081, W + 0.109, 0.101, 0.121);
                }

                for (let j = 0; j < n; j++) {
                    const x = (j + 0.5 - n * 0.5) * dx;
                    const hasDoor = rear && (j === 2 || j === 7);
                    const shop = !i && j === 0 && pink;
                    const accent = !end && j >= 3 && j <= 6;
                    const booth = !i && !pink && [1, 4, 5, 8].includes(j);
                    const color = accent ? core : wing;

                    buildElevation(builder, {
                        w: dx,
                        x,
                        base,
                        h,
                        rows: 2,
                        color,
                        width: 1.314,
                        height: 1.857,
                        kind: wallStyle.classical,
                        tile: wallFinish.weathered,
                        seed: building.seed + i * 0.427 + j * 0.171,
                    });

                    for (let r = 0; r < 2; r++) {
                        if (!r && (hasDoor || shop)) {
                            continue;
                        }

                        const y = base + h * r;
                        box(matte, ivory, x, y + 0.662, 0.079, 1.613, 0.105, 0.197);

                        if (pink || (r === 1 && !end && j > 0 && j < n - 1)) {
                            lintel(builder, x, y + 2.588, pink);
                        }

                        if (r && booth) {
                            flowerBalcony(builder, x, y - 0.123);
                        }
                    }

                    if (hasDoor) {
                        const y = builder.ground(-x, -d * 0.5 - 1.423);

                        buildEntrance(builder, x, 0.118, y, {
                            index: j > 4 ? 2 : 1,
                            door: 0x53_50_4b,
                            color: 0xd2_c6_b5,
                            posts: false,
                        });

                        box(metal, lead, x, y + 2.967, 1.079, 3.681, 0.136, 2.291);
                    }

                    if (shop) {
                        service(builder, x, builder.ground(x, d * 0.5 + 1.952));
                    }
                }

                if (!i) {
                    gabled(
                        builder,
                        0,
                        top - 0.117,
                        0.679,
                        dx * 2,
                        4.629,
                        1.589,
                        core,
                        0x92_96_99,
                        ivory,
                    );

                    if (pink) {
                        box(matte, cream, 0, top + 0.401, 0.722, 0.168, 1.315, 0.134);
                    } else {
                        builder.orb(matte, ivory, 0, top + 0.482, 0.718, 0.425, 0.425, 0.061, 18);
                    }

                    for (const s of sides) {
                        box(matte, core, s * dx, top * 0.481, 0.152, 0.207, top - 0.454, 0.393);
                    }

                    if (pink) {
                        buildCondenser(builder, W * 0.367, 4.813, 0.095, 1, 0.843);
                    }
                }

                if (end) {
                    for (const s of sides) {
                        for (let k = 0; k < 8; k++) {
                            box(
                                matte,
                                ivory,
                                s * (W * 0.5 - 0.236),
                                base + 0.214 + k * 0.433,
                                0.031,
                                k % 2 ? 0.735 : 0.537,
                                0.351,
                                0.143,
                            );
                        }
                    }

                    if (i === 1) {
                        addAddressPlate(
                            builder,
                            building.street,
                            building.number,
                            -W * 0.5 + 2.472,
                            3.387,
                            0.19,
                        );
                    }
                } else {
                    for (const s of sides) {
                        buildRainPipe(builder, s * (W * 0.5 - 0.259), top, 0.164);
                    }
                }
            }),
        );
    }
};

export const registerDzerzhinskogoClassicalHouses = block => {
    for (const [id, turn, n] of dzerzhinskogoBrickHouses) {
        let color;

        if (id === 5115) {
            color = 0xc6_b1_87;
        } else {
            color = id === 5114 ? 0xb7_a7_87 : 0xbc_a8_89;
        }

        block(
            id,
            (builder, building) =>
                buildLowRiseHouse(builder, building, {
                    sections: n,
                    color,
                    base: 0.922,
                    h: 2.79,
                    cornice: 0.384,
                    liner: id === 4957 ? 0x7e_49_35 : 0x92_72_5f,
                    door: 0x63_55_4b,
                    roof: {
                        lift: 0.954,
                        tint: 0x73_69_65,
                        flues: n + 1,
                        guards: true,
                        flue: 0x9a_69_4b,
                    },
                    backs: [1, 5],
                    paintedRails: [0x85_78_67, 0x75_7b_70, 0xb6_b8_ad],
                    fronts: [1, 4],
                }),
            turn,
            1237,
        );
    }

    block(5089, pairedHouse, PI, 1098);
    block(4958, pairedHouse, 0, 1098);
};
