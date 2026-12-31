import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildCladding, buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const rust = 0x9e_41_2c;
const sand = 0xe5_ca_91;
const wine = 0x77_31_2a;
const chalk = 0xf5_ee_e0;
const iron = 0x54_55_58;

const roofLetters = (builder, x, left) => {
    const {box, metal, matte, level, panel, letters} = builder;

    for (const u of [-6.936, -2.62, 2.526, 6.936]) {
        box(metal, iron, x + u, 6.784, -0.31, 0.068, 1.916, 0.061);
    }

    for (const y of [6.391, 7.352]) {
        box(metal, iron, x, y, -0.316, 14.802, 0.061, 0.062);
    }

    const s = left ? 1 : -1;
    const label = 'Супер';

    buildChannelLetters(
        builder,
        label,
        x + s * 2.087 - 2.664,
        6.899,
        -0.129,
        4.287,
        1.028,
        0xc0_31_2f,
        0x2c_2e_46,
        0.14,
    );

    buildChannelLetters(
        builder,
        'маркет',
        x + s * 2.087 + 2.196,
        6.899,
        -0.129,
        5.204,
        1.028,
        chalk,
        0x2c_2e_46,
        0.14,
    );

    const u = x - s * 5.122;
    box(matte, 0x21_7f_46, u - 0.574, 6.961, -0.161, 3.137, 1.304, 0.193);
    panel(letters('ДА!'), chalk, u - 0.564, 6.926, -0.039, 3.246, 1.501);
    box(matte, chalk, u + 1.527, 6.96, -0.154, 1.223, 1.239, 0.168);
    level(253);
    box(metal, 0x20_7a_3e, u + 1.545, 7.187, -0.062, 0.766, 0.182, 0.062, 0, 0, 0.423);
    box(matte, 0xb3_21_28, u + 1.505, 6.847, -0.049, 0.766, 0.438, 0.073, 0, 0, -0.196);
    level();
};

const window = (builder, x, w = 3.176) => {
    const {metal, box} = builder;
    box(metal, wine, x, 3.223, 0.185, w + 0.291, 4.264, 0.142);

    buildShopBay(builder, x, 0.239, w, 1.253, 3.97, {
        n: 3,
        id: 16,
        frame: chalk,
        transom: 2.983,
        sill: 0.078,
        tint: 0xab_bf_ba,
    });

    box(metal, chalk, x, 2.293, 0.362, w, 0.078, 0.073);
    box(metal, rust, x, 1.213, 0.339, w + 0.187, 0.108, 0.216);
};

const vestibule = builder => {
    const {box, metal, glass} = builder;
    box(metal, rust, 0, 3.688, 1.982, 7.997, 8.984, 4.156);
    buildCladding(builder, 0, 4.083, 6.617, 0.578, 8.051, sand, 0.238, 7.59, 0xc0_9d_60);
    box(metal, rust, 0, 6.587, 4.207, 7.991, 0.268, 0.317);
    box(metal, rust, 0, 8.238, 4.001, 8.135, 0.273, 0.534);
    box(metal, rust, 0, 8.651, 3.964, 4.845, 0.636, 0.556);
    box(metal, sand, 0, 8.536, 4.212, 4.332, 0.512, 0.129);

    for (const s of [-1, 1]) {
        for (const [h, y] of [
            [0.628, 1.831],
            [2.034, 4.497],
        ]) {
            box(metal, wine, 1.879 * s, y, 4.186, 1.367, h + 0.182, 0.142);
            box(glass, 0x4c_57_59, 1.879 * s, y, 4.284, 1.198, h, 0.054);
            box(metal, chalk, 1.879 * s, y, 4.316, 0.056, h, 0.066);
        }

        builder.pose(4.041 * s, 0, 1.946, -s * Math.PI * 0.5, () => {
            buildShopBay(builder, 0, 0.045, 2.237, 0.881, 2.963, {
                n: 2,
                door: 0,
                leaves: 2,
                frame: wine,
                id: 16,
                sill: 0.039,
            });

            box(metal, rust, 0, 4.036, 0.316, 2.626, 0.157, 0.737);
        });

        buildStoop(builder, s * 5.711, 0.294, 3.422, 0.88, 6, 0.156, 1.692, false);
    }

    ramp(builder, -7.422, 1.563, 0.88, 7.725, -1);
};

export const buildDiscountMarket = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, 6.012, sand, (i, w) => {
        buildCladding(builder, 0, 0.078, w, 0.146, 5.934, sand, 0.218, 5.986, 0xca_a9_74);
        box(metal, rust, 0, -0.121, 0.056, w + 0.081, 1.593, 0.203);
        box(metal, rust, 0, 5.989, 0.241, w + 0.194, 0.224, 0.566);

        for (const s of [-1, 1]) {
            box(metal, rust, s * (w * 0.5 - 0.298), 3.026, 0.117, 0.764, 6.317, 0.197);
        }

        if (i === 3) {
            for (const x of [-15.738, -11.063, -6.488, 6.479, 10.996, 15.637]) {
                window(builder, x);
            }

            roofLetters(builder, -10.709, true);
            vestibule(builder);
        } else if (i === 0) {
            for (const x of [12.13, 18.424]) {
                window(builder, x, 3.178);
            }

            addAddressPlate(builder, 'Советская', '39', 21.285, 4.927, 0.206);
            roofLetters(builder, 14.87, false);
            buildShutter(builder, 6.826, 0.142, 1.54, 0.423, 2.36, rust);
            buildStoop(builder, 6.826, 0.119, 2.684, 0.444, 3, 0.145, 0.806);
            box(metal, wine, 6.826, 2.952, 0.772, 4.328, 0.181, 1.437, 0, 0.069);

            builder.panel(
                builder.letters('УСЛУГИ ХИМЧИСТКИ'),
                chalk,
                6.826,
                2.916,
                1.511,
                2.963,
                0.218,
            );
        } else if (i === 2) {
            for (const x of [-9.813, 0, 8.476]) {
                buildShutter(builder, x, 0.158, 3.742, 0.34, 3.577, iron, true);
            }
        }
    });

    buildHippedRoof(builder, b.w, b.l, 6.044, {
        tint: 0xb0_4e_3d,
        hip: 13.925,
        lift: 3.433,
        flues: 1,
        guards: false,
    });
};
