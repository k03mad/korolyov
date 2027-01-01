import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';

const {PI} = Math;
const timber = 0xa5_70_44;
const frame = 0x61_33_26;
const ochre = 0xc9_79_2c;
const ivory = 0xed_ec_e3;
const zinc = 0xa2_ad_b9;
const mint = 0xc8_d7_b4;
const green = 0x27_64_50;
const red = 0x98_3f_2e;

const buildHewnWall = (builder, u, v, a, w, withWindows) => {
    const {pose, box, matte, drum, level} = builder;

    pose(u, 0, v, a, () => {
        level(181);

        for (let i = 0; i < 15; i++) {
            const y = 0.462 + i * 0.207;

            pose(
                0,
                y,
                -0.021,
                0,
                () => {
                    drum(matte, i % 4 ? timber : 0x95_62_3c, 0, 0, 0, 0.117, w + 0.164, 0.116, 9);
                },
                1,
                0,
                PI * 0.5,
            );
        }

        level();

        for (const x of withWindows) {
            const tint = withWindows.length > 1 ? frame : 0xc7_95_52;
            buildCountryWindow(builder, x, 1.982, 0.121, 0.626, 1.387, tint, 1);
            box(matte, tint, x, 2.896, 0.208, 1.038, 0.171, 0.189);
            box(matte, tint, x, 1.089, 0.207, 0.959, 0.136, 0.172);
        }
    });
};

const buildTimberDoor = (builder, tint) => {
    const {box, matte, metal} = builder;
    box(matte, 0x54_3d_35, 0, 1.458, 0.072, 1.24, 2.291, 0.103);
    box(matte, tint, 0, 1.476, 0.151, 1.088, 2.144, 0.082);
    box(metal, 0xd1_ae_79, 0.422, 1.451, 0.218, 0.173, 0.049, 0.056);
    buildStoop(builder, 0, 0.011, 1.718, 0.446, 3, 0.147, 0.727);
};

const buildRainBarrel = builder => {
    const {drum, metal, matte, rod, level} = builder;
    level(147);
    const blue = 0x36_7c_ac;
    drum(matte, blue, 0, 0.454, 0, 0.309, 0.92, 0.306, 16);

    for (const y of [0.041, 0.326, 0.613, 0.907]) {
        drum(matte, 0x35_73_9b, 0, y, 0, 0.321, 0.036, 0.321, 16);
    }

    drum(matte, 0x21_3f_51, 0, 0.926, 0, 0.298, 0.012, 0.293, 16);
    rod(metal, zinc, [0, 3.376, -0.054], [0, 2.989, -0.267], 0.093);
    rod(metal, zinc, [0, 2.997, -0.269], [0, 1.639, -0.269], 0.098);
    rod(metal, zinc, [0, 1.658, -0.269], [0, 1.094, 0.06], 0.098);
    level();
};

// со стороны дома 18 видна рубленая половина с четырьмя узкими окнами на чердаке
export const buildShkolnaya20 = (builder, {height: h}) => {
    const {box, pose, level, metal, matte, drum} = builder;
    const peak = h + 2.868;

    pose(-4.174, 0, -1.908, 0, () => {
        buildGardenWalls(builder, 7.526, 7.531, h, timber, wallFinish.timber);
        buildHewnWall(builder, -3.769, 0, PI * 0.5, 7.531, [-2.139, -0.047, 2.065]);
        buildHewnWall(builder, 0, -3.768, PI, 7.523, [-2.272]);

        pose(-3.799, 0, 0, PI * 0.5, () => {
            buildGable(builder, 7.583, h, peak, 0xff_ac_41, wallFinish.siding);

            for (const x of [-0.681, 0.523]) {
                buildCountryWindow(builder, x, h + 1.052, 0.059, 0.861, 1.133, ochre);
            }
        });

        level(211);

        for (const z of [-3.764, 3.764]) {
            box(matte, 0xd8_b3_8a, -3.809, h * 0.52, z, 0.192, h, 0.168);
        }

        level();
    });

    pose(2.893, 0, -1.908, 0, () => {
        buildGardenWalls(builder, 6.602, 7.531, h, mint);

        pose(0, 0, -3.795, PI, () => {
            buildCountryWindow(builder, 1.572, 1.943, 0.012, 0.78, 1.335, ivory, 1);
            buildCountryWindow(builder, -1.285, 1.943, 0.012, 0.998, 1.334, ivory);
            pose(2.681, 0, 0.451, 0, () => buildRainBarrel(builder));
        });

        pose(3.319, 0, 0, -PI * 0.5, () => {
            buildGable(builder, 7.569, h, peak, mint, wallFinish.siding);
            buildCountryWindow(builder, 0, h + 1.113, 0.041, 1.464, 1.238, ivory);
        });

        buildCountryWindow(builder, -1.183, 1.916, 3.796, 1.263, 1.347);
    });

    pose(-0.869, 0, -1.908, 0, () => {
        buildGabledRoof(builder, 14.994, 8.397, h - 0.27, peak, zinc, green, false);
        drum(metal, 0x7d_80_7c, -4.971, 5.369, 1.394, 0.178, 1.158, 0.183, 10);
        drum(metal, frame, -4.971, 5.973, 1.394, 0.132, 0.239, 0.279, 10);
    });

    // пристройка с тёмной дверью и остеклённым торцом имеет отдельную зелёную кровлю
    pose(-5.297, 0, 3.746, 0, () => {
        buildGardenWalls(builder, 5.297, 3.802, 2.857, red);
        buildGabledRoof(builder, 5.876, 4.35, 2.754, 3.98, green, 0x37_53_4a, false);

        pose(-2.672, 0, 0, PI * 0.5, () => {
            buildGable(builder, 3.828, 2.84, 3.98, ivory, wallFinish.siding);
            pose(-0.11, 0, 0, 0, () => buildTimberDoor(builder, 0x45_2a_24));
        });

        pose(2.675, 0, 0, -PI * 0.5, () =>
            buildGable(builder, 3.821, 2.84, 3.98, red, wallFinish.siding),
        );

        for (const x of [-1.238, 1.179]) {
            buildCountryWindow(builder, x, 1.891, 1.931, 1.94, 1.28, ivory, 4);
        }
    });

    pose(5.52, 0, 3.772, 0, () => {
        buildGardenWalls(builder, 4.824, 3.786, 2.828, mint);
        buildLeanRoof(builder, 4.824, 3.786, 2.827, 0.326, zinc, mint);
        buildCountryWindow(builder, 0, 1.828, 1.941, 2.671, 1.384, ivory, 3);
    });

    pose(7.052, 0, -1.908, 0, () => {
        buildGardenWalls(builder, 1.725, 7.545, 2.894, mint);

        pose(0, 0, 0, -PI * 0.5, () =>
            buildLeanRoof(builder, 7.974, 1.854, 2.904, 0.289, zinc, mint),
        );

        pose(0, 0, -3.791, PI, () =>
            buildCountryWindow(builder, 0, 1.854, 0.018, 1.138, 1.205, ivory),
        );

        pose(0.884, 0, 0, -PI * 0.5, () => {
            pose(1.523, 0, 0, 0, () => buildTimberDoor(builder, 0x42_3e_34));
            buildCountryWindow(builder, -1.102, 1.849, 0.034, 1.61, 1.263);
            box(metal, zinc, 1.514, 2.821, 0.684, 2.105, 0.093, 1.626, 0, 0.147);
        });
    });
};
