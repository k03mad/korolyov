import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLowRiseHouse,
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildRooftopEquipment,
    buildTimberDeck,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildChainLetters,
    buildStoop,
    buildAirConditioner,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    sides = [-1, 1];

const cream = 0xf4_e4_cc;
const beige = 0xd6_c6_a9;
const umber = 0x61_3d_2d;
const pearl = 0xe6_e1_d5;
const brick = 0xb4_52_3e;

const chalk = 0xd2_c7_af,
    coal = 0x46_3f_42;

const base = 0.673,
    h = 3.147,
    top = base + 3 * h + 0.635;

const stucco = (builder, x, y, z, width) => {
    const {box, matte} = builder;

    for (const s of sides) {
        box(matte, cream, x + s * width * 0.5, y + 0.897, z, 0.118, 1.966, 0.16);
    }

    box(matte, cream, x, y - 0.088, z, width + 0.392, 0.137, 0.233);
    box(matte, cream, x, y + 1.861, z, width + 0.391, 0.146, 0.271);
    box(matte, chalk, x, y + 1.987, z, width + 0.288, 0.082, 0.211);
};

const redHouse = (builder, building) => {
    const {box, matte} = builder;
    const third = building.id === 5188;

    buildArcadeShell(builder, corners(building, builder.f), top, brick, (i, w, y) => {
        const lane = i === (third ? 0 : 3);
        const door = third ? i === 3 || i === 4 : i === 0 || i === 1;

        const n = Math.max(Math.round(w / 3.29), 1),
            pitch = w / n;

        buildElevation(builder, {
            w,
            z: 0.078,
            base,
            n,
            h,
            rows: 3,
            width: 1.524,
            height: 1.834,
            tile: wallFinish.painted,
            color: brick,
            kind: wallStyle.flat,
            seed: building.seed + i * 3.13,
        });

        box(matte, 0x90_45_33, 0, 0.026, 0.097, w, 1.242, 0.176);

        for (const s of sides) {
            box(
                matte,
                0xd9_90_72,
                s * (w * 0.5 - 0.148),
                top * 0.5,
                0.162,
                0.237,
                top - 0.166,
                0.256,
            );

            box(matte, cream, s * (w * 0.5 - 0.171), top - 1.159, 0.176, 0.46, 0.337, 0.341);
        }

        for (const [yy, width] of [
            [base, 0.176],
            [base + 2 * h, 0.112],
            [top - 0.393, 0.317],
            [top - 0.11, 0.287],
        ]) {
            box(matte, cream, 0, yy, 0.149, w + 0.17, width, 0.339);
        }

        if (lane || i === (third ? 1 : 4)) {
            for (let j = 0; j < n; j++) {
                const x = pitch * (j + 0.5 - n * 0.5);

                for (let l = 0; l < 3; l++) {
                    if (l === 1 && j % 3 === 1) {
                        builder.pose(x, base + l * h, 0.176, 0, () =>
                            buildLowRiseBalcony(
                                builder,
                                2.447,
                                h,
                                2,
                                building.seed + j * 0.387,
                                false,
                            ),
                        );
                    } else if (j === 1 || j === n - 2 || j % 3 === 0) {
                        stucco(builder, x, base + 0.746 + h * l, 0.198, 1.698);
                    }
                }

                if (j === 1 || j === n - 2) {
                    const arcadeShellY = base + 0.044;

                    for (const s of sides) {
                        box(
                            matte,
                            cream,
                            x + s * 1.034,
                            arcadeShellY + 0.926,
                            0.237,
                            0.136,
                            1.971,
                            0.279,
                        );
                    }

                    const line = [];

                    for (let k = 0; k <= 14; k++) {
                        line.push([
                            x - Math.cos((k * PI) / 14) * 1.034,
                            arcadeShellY + 1.904 + Math.sin((k * PI) / 14) * 1.025,
                            0.242,
                        ]);
                    }

                    builder.line(matte, cream, line, 0.147, 0.275);
                }
            }

            addAddressPlate(builder, 'Матросова', building.number, w * 0.5 - 1.168, 3.994, 0.276);
        }

        if (door) {
            for (const x of w > 25 ? [-w * 0.243, w * 0.243] : [0]) {
                buildEntrance(builder, x, 0.121, y, {color: brick, index: i, door: 0x68_40_36});
            }
        } else if (w > 12) {
            buildCondenser(builder, -w * 0.133, 4.117, 0.18);
        }

        buildRainPipe(builder, -w * 0.5 + 0.247, top, 0.442);
    });

    // две вальмы сходятся над внутренним углом дома
    const roofs = third
        ? [
              [0, 11.713, 0, 38.489, 15.151],
              [-12.953, -0.49, PI * 0.5, 36.996, 12.197],
          ]
        : [
              [0, -10.567, 0, 43.58, 15.611],
              [-15.277, 5.527, PI * 0.5, 27.298, 13.665],
          ];

    for (const [x, z, a, w, d] of roofs) {
        builder.pose(x, 0, z, a, () =>
            buildHippedRoof(builder, w, d, top, {
                hip: 5.82,
                lift: 2.119,
                tint: 0x79_52_48,
                flues: 2,
                guards: false,
            }),
        );
    }
};

export const buildMatrosovaHouse = (builder, building) => {
    if (building.id === 5188 || building.id === 5186) {
        return redHouse(builder, building);
    }

    if (building.id === 5189) {
        buildLowRiseHouse(builder, building, {
            sections: 3,
            panel: true,
            color: 0xb6_b8_b2,
            roof: {lift: 1.176, tint: 0x93_54_47, guards: false},
            h: 2.893,
            fronts: [1, 4],
            backs: [0, 5],
            paintedRails: [0x68_54_3d, 0x8c_7c_62],
            door: 0x60_3e_41,
        });

        return;
    }

    const yellow = building.id === 5187;

    buildLowRiseHouse(builder, building, {
        sections: 2,
        h: 3.076,
        base: 0.712,
        brick: wallFinish.painted,
        color: yellow ? 0xef_d3_78 : 0xe9_c5_69,
        liner: 0x91_63_45,
        fronts: [2, 4],
        backs: [1, 5],
        roof: {hip: 4.71, lift: 1.942, tint: yellow ? 0x82_91_9a : 0x7d_87_86, guards: false},
        shutters: [
            [2, 1],
            [2, 3],
        ],
        door: 0x69_52_42,
        paintedRails: [0x46_5b_68, 0x6e_60_51],
    });
};

export const buildStroiteleyApartments = (builder, building) => {
    const gray = building.id === 5665;

    buildLowRiseHouse(builder, building, {
        sections: 3,
        h: 2.802,
        base: 0.604,
        color: gray ? 0xc1_b5_9d : 0xc2_b7_a3,
        brick: wallFinish.whiteBrick,
        fronts: [1, 4],
        backs: [0, 5],
        door: 0x49_46_43,
        roof: {lift: 0.737, flues: 4, guards: false, tint: 0x80_77_6e},
    });
};

const white = 0xed_ec_e8;

export const buildStroiteley15 = (builder, building) => {
    const sign = buildStoreStrips(builder, 'stroiteley15', [
        ['Разливные напитки', '513730', 'f6eeee', '', 'italic bold 85px Arial'],
        'avocado',
        ['golden sushi', '654334', 'e4c04b', 'доставка суши и роллов', 'italic 900 89px Arial'],
        'ozon',
        'berries',
    ]);

    const {box, metal, matte} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 7.236, beige, (i, w) => {
        if (i === 6) {
            buildElevation(builder, {
                w,
                z: 0.052,
                h: 3.619,
                n: 1,
                base: 0.01,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0x98_5e_4a,
            });

            buildElevation(builder, {
                w,
                z: 0.049,
                h: 3.627,
                n: 1,
                base: 3.601,
                width: 0,
                tile: wallFinish.whiteBrick,
                color: 0xe2_cd_aa,
            });

            for (const [x, n] of [
                [-5.571, 5],
                [0.567, 5],
                [6.718, 5],
            ]) {
                buildOfficeLights(builder, x, 0.146, n, 3.989, 1.141, 2.548, umber);
            }

            box(metal, 0x81_75_67, 0, 6.998, 0.146, w + 0.166, 0.527, 0.318);
            box(matte, beige, -13.751, 1.456, 0.117, 7.89, 4.229, 0.173);
            buildTimberDeck(builder, -14.003, 0.146, 7.469, 2.774, 0.931, 0x57_3f_39);
            sign(0, -14.126, 2.783, 0.444, 5.875, 0.784);
            buildShowcaseBay(builder, -8.163, 0.223, 3.336, 0.128, 17, 3, 1, white, 2.42);
            sign(1, -8.107, 2.656, 0.567, 3.32, 0.585);
            buildStoop(builder, -8.253, 0.175, 3.658, 0.207, 2, 0.132, 0.908);
            box(metal, 0x7a_56_45, -8.088, 3.109, 0.598, 4.374, 0.182, 1.257, 0, 0.125);

            for (const dx of [-3.948, 1.239]) {
                buildOfficeLights(builder, dx, 0.099, 3, 0.761, 1.551, 1.71, umber);
            }

            sign(2, -0.773, 2.981, 0.411, 9.847, 0.803);
            box(metal, 0x82_5c_48, 11.081, 3.189, 0.551, 13.702, 0.132, 1.19, 0, 0.066);
            buildOfficeLights(builder, 7.23, 0.109, 3, 0.969, 1.288, 1.228, pearl);
            buildShowcaseBay(builder, 11.184, 0.149, 2.292, 0.197, 24, 2, 0, 0x41_3b_4a, 2.752);
            buildOfficeLights(builder, 14.717, 0.091, 3, 0.976, 1.334, 1.409, pearl);
            buildChainLetters(builder, 'ozon', 10.462, 4.221, 0.199, 2.91, 0.585, 'ffffff');
            buildChainLetters(builder, 'berries', 15.305, 4.284, 0.223, 4.248, 0.573, 'a02d76');
            sign(3, 8.169, 1.638, 0.346, 1.665, 0.551);
            sign(4, 8.169, 1.078, 0.343, 1.691, 0.442);
            buildShowcase(builder, 11, 14.965, 1.694, 0.329, 1.447, 1.187);
            buildAirConditioner(builder, -16.795, 2.104, 0.219);
        } else if (i === 2) {
            buildCladding(builder, 0, 0.047, w, 0.285, 6.241, beige, 1.418, 1.014);
            buildCargoDoor(builder, -4.118, 0.137, 3.515, 0.056, 3.18, coal);

            for (const x of [-10.253, 5.376, 10.481]) {
                buildOfficeLights(builder, x, 0.116, 3, 4.734, 1.123, 1.414, umber);
            }

            for (let j = 0; j < 4; j++) {
                buildAirConditioner(builder, 7.197 + j * 1.235, 2.596, 0.279);
            }
        } else if (i === 3 || i === 1) {
            buildCladding(builder, 0, 0.061, w, 0.16, 6.802, 0xd6_c6_a4);
            buildShowcaseBay(builder, 0.318, 0.156, 2.198, 0.135, 3, 2, 1, umber, 2.699);
            addAddressPlate(builder, 'Строителей', '15', -2.614, 3.413, 0.193);
        }
    });

    buildRooftopEquipment(builder, 27.839, 10.036, 7.239, 2);
};
