import {
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {roundLight} from '../../../../city/architecture/vaulted-porch.js';
import {buildPlaygroundArbour, buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

import {belochkaPlayEquipment, belochkaPlayShelters, belochkaGlobeLights} from './belochka-plan.js';

const plan = [
    [13.272, -0.028],
    [13.309, 9.164],
    [-12.36, 9.196],
    [-12.268, 0.187],
    [-21.361, 0.209],
    [-21.328, -9.196],
    [21.325, -9.196],
    [21.361, -0.004],
];

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xf3_ef_e7;
const brick = 0xdc_c6_9f;
const rock = 0x9d_8c_77;
const slate = 0x6b_66_60;
const timber = 0x65_4e_3f;
const green = 0x52_88_52;
const gold = 0xf5_c5_4e;
const red = 0xc7_43_33;
const wine = 0x78_3c_36;

const porch = (builder, x, z) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, 0, () => {
        box(matte, pale, 0, 1.574, 0.094, 2.447, 3.019, 0.201);
        box(metal, 0xf3_f2_ec, 0, 1.536, 0.284, 1.915, 2.277, 0.202);

        for (const s of sides) {
            box(builder.glass, 0x40_52_57, s * 0.453, 1.862, 0.395, 0.768, 1.342, 0.057);
            box(metal, slate, s * 0.112, 1.381, 0.469, 0.056, 0.378, 0.111);
        }

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                rock,
                0,
                0.373 - i * 0.17,
                1.04 + 0.174 * i,
                3.211,
                0.18,
                2.092 + 0.341 * i,
            );
        }

        box(matte, pale, 0, 2.987, 0.963, 3.954, 0.276, 2.179);
        box(metal, slate, 0, 3.151, 0.948, 4.087, 0.071, 2.256);

        for (const s of sides) {
            builder.line(
                metal,
                slate,
                [
                    [s * 1.52, 0.41, 0.388],
                    [s * 1.52, 1.251, 0.388],
                    [s * 1.52, 1.251, 1.993],
                    [s * 1.52, 0.68, 2.801],
                    [s * 1.52, 0.011, 2.801],
                ],
                0.062,
                0.062,
                6,
            );
        }

        box(builder.lamp, builder.light(0xff_e6_c6), 0, 2.813, 1.143, 1.084, 0.055, 0.169);
        box(metal, 0x34_87_b1, -1.718, 2.016, 0.226, 0.721, 0.62, 0.124);
        builder.panel(builder.letters('БЕЛОЧКА'), pale, -1.718, 2.098, 0.298, 0.641, 0.134);
        builder.panel(builder.letters('ДЕТСКИЙ САД'), pale, -1.718, 1.93, 0.297, 0.621, 0.079);
    });
};

const littleHouse = builder => {
    const {box, metal, matte} = builder;

    for (const s of sides) {
        box(matte, 0x51_98_67, 0, 1.896, s * 0.635, 2.732, 0.124, 1.563, 0, -s * 0.596);

        for (const k of sides) {
            box(metal, timber, s * 1.02, 0.918, k * 0.953, 0.114, 1.866, 0.114);
        }

        for (const j of sides) {
            box(matte, green, s * 0.943, 0.486, j * 0.993, 0.677, 0.669, 0.117);
        }

        box(matte, gold, s * 1.041, 0.497, 0, 0.136, 0.75, 1.978);
        box(matte, wine, s * 1.072, 0.912, 0, 0.308, 0.085, 2.174);

        for (let i = -1; i <= 1; i++) {
            box(metal, pale, s * 1.063, 0.474, i * 0.581, 0.167, 0.724, 0.129);
        }
    }

    box(matte, gold, 0, 1.664, 0, 2.669, 0.094, 2.013);
};

const fenceFlower = (builder, x, z, s) => {
    builder.pose(x, 0, z, 0, () => {
        builder.box(builder.matte, green, 0, 0.152, 0, 1.589, 0.184, 0.078);
        builder.box(builder.metal, green, 0, 0.237, 0, 0.083, 0.392, 0.082);

        for (let i = 0; i < 6; i++) {
            const a = (i * PI) / 3;

            builder.orb(
                builder.matte,
                s ? red : gold,
                Math.sin(a) * 0.177,
                0.469 + 0.171 * Math.cos(a),
                0,
                0.093,
                0.092,
                0.034,
                6,
            );
        }

        builder.orb(builder.matte, s ? gold : red, 0, 0.469, 0.013, 0.128, 0.116, 0.048, 8);
    });
};

// the white upper floor sits above two floors of exposed pale brick
export const buildBelochkaPreschool = (builder, building) => {
    const {box, metal, matte} = builder;

    const base = 0.544,
        h = 3.331,
        top = base + h * 3 + 0.68;

    buildArcadeShell(builder, plan, top, brick, (i, w) => {
        const main = i === 1;
        const front = i === 5;
        const rise = i === 0 || i === 2 || i === 7 || i === 4;
        let n;

        if (main) {
            n = 7;
        } else if (front) {
            n = 13;
        } else {
            n = rise ? 3 : 2;
        }

        const plates = {
            n,
            w,
            kind: wallStyle.flat,
            h,
            z: 0.068,
            width: 1.524,
            height: 1.738,
            tile: wallFinish.whiteBrick,
            seed: building.seed + i * 0.292,
        };

        buildPlinth(builder, w, 0.107, base, -0.978, rock);
        buildElevation(builder, {...plates, base, rows: 2, color: brick});

        buildElevation(builder, {
            ...plates,
            base: base + h * 2,
            rows: 1,
            color: pale,
            tile: wallFinish.render,
        });

        box(matte, pale, 0, top - 0.383, 0.071, w + 0.107, 0.932, 0.248);
        box(metal, slate, 0, top + 0.033, 0.159, w + 0.336, 0.098, 0.497);
        box(matte, 0xee_e7_d7, 0, base + 2 * h + 0.036, 0.123, w + 0.093, 0.191, 0.248);

        if (main || front) {
            const ids = main ? [0, 1, 2, 4, 5, 6] : [3, 4, 5, 7, 8, 9];

            for (const j of ids) {
                const x = w * ((j + 0.5) / n - 0.5);

                roundLight(builder, x, 0.127, 1.125, 2.388, 1.792, {
                    rise: 0.723,
                    bar: 0.066,
                    bays: 2,
                    frame: pale,
                    jamb: 0.106,
                });
            }

            porch(builder, 0, 0.193);
        }

        if (i === 7) {
            porch(builder, 0.07, 0.17);
            addAddressPlate(builder, 'Циолковского', '12', -3.094, 3.062, 0.19);
        }

        if (i !== 2 && i !== 0) {
            buildRainPipe(builder, w * 0.5 - 0.321, top, 0.281);
        }
    });

    for (const s of sides) {
        box(matte, brick, s * 13.97, top + 0.391, -3.992, 1.464, 1.357, 0.829);
        box(metal, slate, s * 13.97, top + 1.141, -3.992, 1.613, 0.151, 0.981);
    }

    builder.level(375);
    const set = (x, z, a, render) => builder.pose(x, builder.ground(x, z), z, a, render);

    for (const [x, z, a, c] of belochkaPlayShelters) {
        set(x, z, a, () => buildPreschoolPlayShelter(builder, c));
    }

    for (const [x, z, a] of belochkaPlayEquipment) {
        set(x, z, a, () => buildPlaygroundArbour(builder));
    }

    for (const [j, [x, z, a]] of [
        [-13.882, 27.355, 0.129],
        [15.733, 24.487, 0.72],
        [-9.544, -22.864, 0.045],
    ].entries()) {
        set(x, z, a, () => buildSpringRider(builder, j ? 0.226 : -0.135, j % 2));
    }

    for (const [x, z] of [
        [11.883, 18.897],
        [-19.068, -20.47],
    ]) {
        set(x, z, 0.122, () => littleHouse(builder));
    }

    for (const [x, z] of belochkaGlobeLights) {
        set(x, z, 0, () => {
            builder.drum(metal, slate, 0, 1.78, 0, 0.061, 3.821, 0.042, 7);
            builder.drum(metal, timber, 0, 3.511, 0, 0.127, 0.352, 0.09, 7);

            builder.orb(
                builder.lamp,
                builder.light(0xff_f0_d7),
                0,
                3.793,
                0,
                0.232,
                0.235,
                0.232,
                10,
            );
        });
    }

    builder.level(180);

    for (const s of sides) {
        for (let k = 0; k < 11; k++) {
            const x = (3.228 + 1.511 * k) * s,
                z = 30.107;

            builder.pose(x, builder.ground(x, z), z, 0, () => fenceFlower(builder, 0, 0, k % 2));
        }
    }

    builder.level();
};

const zincTint = 0x74_6e_64;

export const buildOktyabrskaya17A = (builder, building) => {
    const {box, metal} = builder;
    const h = 4.578;
    const {w} = building;
    const d = building.l;
    const top = h + 0.147;
    box(builder.matte, 0xcd_bb_96, 0, h * 0.5 - 0.376, 0, w, h + 0.764, d);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * PI * 0.5, () => {
            const width = i % 2 ? d : w,
                z = (i % 2 ? w : d) * 0.5;

            buildElevation(builder, {
                w: width,
                n: 1,
                z: z + 0.041,
                h: 1.844,
                base: -0.529,
                rows: 1,
                color: 0xd9_bf_82,
                width: 0,
                tile: wallFinish.whiteBrick,
            });

            buildElevation(builder, {
                w: width,
                n: 1,
                z: z + 0.042,
                h: h - 1.312,
                base: 1.312,
                rows: 1,
                color: 0xe9_df_ca,
                width: 0,
                tile: wallFinish.whiteBrick,
            });

            box(builder.matte, brick, 0, h - 0.041, z + 0.08, width + 0.274, 0.198, 0.177);
            box(metal, 0x5b_57_50, 0, h + 0.058, z + 0.096, width + 0.334, 0.06, 0.244);

            if (i === 0) {
                const x = -2.776;
                box(metal, 0x23_3d_52, x, 2.981, z + 0.119, 2.452, 1.963, 0.132);
                builder.level(155);

                for (let k = 0; k < 14; k++) {
                    box(
                        metal,
                        0x2d_50_72,
                        x - 1.121 + k * 0.173,
                        2.981,
                        z + 0.217,
                        0.126,
                        1.901,
                        0.069,
                    );
                }

                builder.level();
                box(builder.matte, brick, 1.223, 1.189, z + 1.061, 4.193, 2.716, 2.196);
                box(metal, zincTint, 1.224, 2.603, z + 1.086, 4.386, 0.177, 2.449);
                box(metal, 0x5e_59_52, 0.217, 1.06, z + 2.199, 1.161, 2.262, 0.093);

                for (const y of [0.692, 1.561]) {
                    box(metal, 0x84_79_70, 0.217, y, z + 2.261, 1.307, 0.072, 0.054);
                }
            }

            if (i === 1) {
                builder.pose(
                    -2.31,
                    3.787,
                    z + 0.127,
                    0,
                    () => builder.drum(metal, 0x4e_4e_46, 0, 0, 0, 0.215, 0.127, 0.217, 11),
                    1,
                    PI * 0.5,
                );

                buildRainPipe(builder, -width * 0.461, top, 0.218);
            }

            if (i === 2) {
                addAddressPlate(builder, 'Октябрьская', '17А', -3.914, 3.236, z + 0.161);
            }
        });
    }

    box(metal, slate, 0, top, 0, w + 0.407, 0.098, d + 0.332);
};
