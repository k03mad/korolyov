import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const ochre = 0xce_b5_73;
const cap = 0x62_4c_42;
const ink = 0x31_32_36;
const wheel = 0x28_28_2b;
const white = 0xe9_e7_de;
const steel = 0x85_86_83;

const serviceCar = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x33_38_3d, 0, 0.612, 0, 1.81, 0.618, 4.267);
    box(matte, 0x28_31_36, 0, 1.05, 0.153, 1.674, 0.751, 2.978);
    box(metal, 0x44_4b_4c, 0, 1.452, 0.153, 1.615, 0.067, 2.906);
    box(metal, 0x45_4c_4e, 0, 0.828, 1.881, 1.809, 0.172, 0.745);
    box(metal, 0x5e_67_69, 0, 1.137, 1.737, 1.497, 0.574, 0.071, 0, 0.376);
    box(metal, ink, 0, 0.398, 2.129, 1.804, 0.186, 0.174);
    box(matte, 0xca_cc_c7, 0, 0.553, 2.182, 0.531, 0.153, 0.03);

    for (const s of [-1, 1]) {
        box(metal, 0xa2_21_24, s * 0.682, 0.759, 2.145, 0.364, 0.183, 0.087);
        box(metal, 0x78_82_83, s * 0.842, 1.142, 0.163, 0.052, 0.419, 2.629);

        for (const z of [-1.374, 1.371]) {
            builder.pose(
                s * 0.831,
                0.327,
                z,
                0,
                () => {
                    builder.drum(matte, wheel, 0, 0, 0, 0.326, 0.192, 0.326, 12);
                },
                1,
                0,
                Math.PI * 0.5,
            );
        }
    }
};

const innerBay = (builder, withCar) => {
    const {box, metal, matte, lamp, light} = builder;
    box(matte, 0x39_3d_3e, 0, 1.446, -6.91, 3.126, 3.63, 0.209);
    box(matte, 0x5a_5c_59, 0, 0.011, -3.434, 3.103, 0.074, 6.886);

    for (const s of [-1, 1]) {
        box(metal, 0x52_59_57, 1.459 * s, 1.365, -3.482, 0.053, 3.191, 6.849);
        box(metal, 0x4c_67_6c, 1.413 * s, 0.556, -3.486, 0.047, 0.965, 6.874);

        for (const z of [-5.287, -2.14]) {
            box(lamp, light(0xfc_ff_ed), s * 1.386, 2.146, z, 0.068, 0.084, 1.62);
        }

        box(metal, 0x3c_3c_3d, s * 0.506, 0.057, -3.416, 0.106, 0.027, 6.622);
    }

    if (withCar) {
        builder.pose(0, 0.043, -3.566, 0, () => serviceCar(builder));
    } else {
        box(metal, 0x84_25_26, -0.97, 0.447, -3.721, 0.598, 0.861, 0.798);

        for (let i = 0; i < 4; i++) {
            const y = 0.132 + i * 0.255;
            builder.drum(matte, wheel, 0.925, y, -2.712, 0.362, 0.244, 0.347, 13);
            builder.drum(matte, 0x1d_1e_1f, 0.925, y + 0.12, -2.712, 0.197, 0.017, 0.196, 13);
        }
    }
};

const staffDoor = (builder, x, z) => {
    const {metal, box} = builder;
    box(metal, white, x, 1.115, z + 0.047, 1.071, 2.292, 0.141);
    box(metal, cap, x, 1.126, z + 0.136, 0.913, 2.135, 0.069);
    box(metal, white, x - 0.321, 1.033, z + 0.197, 0.122, 0.069, 0.087);
    box(metal, white, x, 1.751, z + 0.184, 0.223, 0.195, 0.043);
};

const washRow = (builder, lo, hi, z, h, doors) => {
    const {box, matte, metal} = builder;
    const back = -14.071;
    const span = hi - lo;
    const center = (hi + lo) * 0.5;
    const middle = (back + z) * 0.5;
    const depth = z - back;
    box(metal, cap, center, h, middle, span + 0.185, 0.156, depth + 0.236);
    box(matte, ochre, center, h - 0.436, middle, span, 0.858, depth);
    box(matte, ochre, center, h * 0.5 - 0.327, back + 0.133, span, h + 0.562, 0.286);

    const jamb = (a, b) =>
        box(matte, ochre, (a + b) * 0.5, h * 0.5 - 0.379, middle, b - a, h + 0.608, depth);

    let last = lo;

    for (const [x, opening] of doors) {
        jamb(last, x - 1.482);
        last = x + 1.482;
        box(metal, cap, x, 3.104, z + 0.013, 3.071, 0.294, 0.204);

        if (opening) {
            builder.pose(x, 0, z, 0, () => innerBay(builder, opening === 'car'));
            buildShutter(builder, x, z + 0.008, 2.951, 2.317, 0.666, 0x67_5a_4b, true);
        } else {
            buildShutter(builder, x, z + 0.038, 2.928, 0.045, 2.937, 0x67_5a_4b, true);
            box(matte, 0xc0_ab_65, x, 1.581, z + 0.166, 0.478, 0.278, 0.038);
        }
    }

    jamb(last, hi);
};

export const buildCarWash = builder => {
    washRow(builder, -3.84, 14.438, -4.818, 3.857, [
        [-1.994],
        [2.841, 'car'],
        [7.166, 'open'],
        [12.383],
    ]);

    washRow(builder, 14.41, 19.51, -0.562, 4.036, [[16.879, 'car']]);
    staffDoor(builder, 0.423, -4.802);
    staffDoor(builder, 9.743, -4.802);

    for (const [title, x, z, y, w] of [
        ['АВТОМОЙКА', 0.648, -4.725, 3.501, 4.792],
        ['ХИМЧИСТКА', 7.126, -4.725, 3.501, 3.899],
        ['ПОЛИРОВКА', 12.364, -4.725, 3.501, 3.691],
        ['ШИНОМОНТАЖ', 16.947, -0.493, 3.588, 4.281],
    ]) {
        builder.box(builder.metal, 0x8c_72_63, x, y, z, w + 0.145, 0.586, 0.124);
        buildChannelLetters(builder, title, x, y, z + 0.093, w, 0.418, white, cap, 0.091);
    }

    builder.pose(14.413, 0, -2.672, Math.PI / 2, () => {
        builder.box(builder.metal, 0xbe_22_28, 0, 2.307, 0.051, 1.628, 1.385, 0.117);
        builder.panel(builder.letters('СЕРВИС'), white, 0, 2.422, 0.124, 1.451, 0.273);
    });

    for (const x of [0.423, 9.742, 15.045]) {
        const z = x > 14 ? -0.413 : -4.663;
        builder.box(builder.metal, steel, x, 2.716, z, 0.245, 0.172, 0.249);

        builder.box(
            builder.lamp,
            builder.light(0xff_f7_db),
            x,
            2.695,
            z + 0.126,
            0.206,
            0.079,
            0.035,
        );
    }
};
