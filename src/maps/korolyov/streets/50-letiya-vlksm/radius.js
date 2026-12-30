import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShopRails,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    half = PI * 0.5;

const brown = 0x59_43_46;
const plum = 0x4a_37_3a;
const cream = 0xe5_e3_d9;
const grey = 0x95_96_9a;
const silver = 0xcc_ce_cd;
const gun = 0x3c_39_3b;
const white = 0xe2_e4_df;
const red = 0xda_28_28;
const shade = 0x80_20_1f;
const landing = 1.542;
const under = 4.847;
const top = 12.932;

const floor = (builder, w, kind) => {
    const front = kind === 0,
        rear = kind === 2;

    const {box, metal} = builder;

    if (front) {
        return;
    }

    buildCladdingSheets(builder, brown, 0, 0.029, w, -0.693, under + 0.767, 1.117, 0.814, plum);

    if (rear) {
        for (let i = 0; i < 5; i++) {
            if (i === 2) {
                continue;
            }

            const x = -8.907 + 3.478 * i;

            buildShopBay(builder, x, 0.073, 1.916, landing, 2.434, {
                n: 2,
                id: 9,
                frame: cream,
                sill: 1.021,
            });

            buildShopBay(builder, x, 0.054, 1.025, 0.084, 0.886, {
                n: 2,
                id: 6,
                frame: cream,
                tint: 0x72_7c_7e,
                sill: 0.129,
            });
        }

        buildShopBay(builder, 9.613, 0.057, 2.074, landing, 2.739, {
            n: 2,
            id: 12,
            frame: white,
            sill: 0.024,
            door: 0,
        });

        box(metal, plum, 9.739, 4.087, 1.038, 3.555, 0.172, 2.158, 0, 0.057);
        box(metal, plum, 9.739, 0.486, 1.041, 3.818, 2.105, 2.218);
        box(metal, plum, 9.714, 1.041, 3.449, 3.856, 1.242, 2.331);
        buildShopRails(builder, 7.927, 11.538, landing, landing, 4.638, silver);

        for (let i = 0; i < 10; i++) {
            const y = landing - (i + 1) * 0.153;

            box(
                builder.concrete,
                0xa4_94_91,
                7.648 - i * 0.326,
                y - 0.452,
                3.578,
                0.335,
                0.901,
                2.192,
            );
        }

        for (const z of [2.499, 4.616]) {
            buildShopRails(builder, 7.917, 4.713, landing, 0.068, z, silver, 5);
        }

        box(metal, brown, -2.163, 2.012, 0.875, 3.638, 2.916, 1.86);
        box(metal, gun, -2.165, 3.372, 1.056, 3.971, 0.137, 2.377);
        box(metal, plum, -2.17, 1.445, 1.812, 1.746, 2.949, 0.101);
        box(metal, gun, -2.167, 1.231, 1.876, 0.05, 2.446, 0.122);
        return;
    }

    for (let i = 0; i < 5; i++) {
        const u = -8.374 + i * 3.956;

        buildShopBay(builder, u, 0.062, 1.563, landing, 2.303, {
            n: 2,
            id: 7,
            frame: white,
            sill: 0.784,
        });

        if (kind === 1 || i % 2 === 0) {
            buildCondenser(builder, u + 1.393, 2.253, 0.081, 1, 0.831);
        }
    }
};

const offices = (builder, w, i) => {
    const {box, metal, matte} = builder;
    let n;

    if (i % 2) {
        n = 7;
    } else {
        n = i === 2 ? 6 : 7;
    }

    const band = i % 2 ? 1.412 : 2.992;
    const len = w - 2 * band;
    const h = 3.085;
    const base = 5.386;
    box(matte, cream, 0, (under + top) * 0.5, -0.102, w, top - under, 0.201);

    for (const s of [-1, 1]) {
        buildCladdingSheets(
            builder,
            cream,
            s * (len + band) * 0.5,
            0.034,
            band,
            under,
            top - under,
            1.383,
            0.988,
            grey,
        );
    }

    buildElevation(builder, {
        w: len,
        x: 0,
        z: 0.031,
        h,
        base,
        n,
        width: 1.436,
        height: 1.487,
        kind: wallStyle.porcelain,
        rows: 2,
        seed: 0.483 + 0.081 * i,
        color: 0xf3_f3_ef,
        tile: wallFinish.painted,
    });

    buildCladdingSheets(builder, cream, 0, 0.044, len, under, base - under, 1.325, 0.931, grey);

    buildCladdingSheets(
        builder,
        cream,
        0,
        0.045,
        len,
        base + 2 * h,
        top - base - 2 * h,
        1.331,
        0.817,
        grey,
    );

    box(metal, grey, 0, top - 0.026, -0.058, w + 0.174, 0.098, 0.246);
    const dx = len / n;
    builder.level(241);

    for (let j = 0; j < n; j++) {
        const x = (j - (n - 1) * 0.5) * dx;

        for (const a of [-1, 1]) {
            for (const v of [0, 1]) {
                const mid = base + (v + 0.5) * h;
                box(metal, 0xbe_bd_bc, x + 0.763 * a, mid, 0.076, 0.054, 1.568, 0.128);
                box(metal, a > 0 ? grey : white, x, mid + a * 0.772, 0.081, 1.589, 0.067, 0.145);
            }
        }
    }

    builder.level();
};

const ramp = builder => {
    const {box, metal, concrete, pose} = builder;
    const l = -11.745;
    const r = -2.119;
    const dz = 1.207;

    for (const [z, y, h] of [
        [13.419, landing * 0.5, landing],
        [14.649, landing * 0.5, 0.014],
    ]) {
        const rampFloor = t => y + ((t - l) / (r - l)) * (h - y);

        for (let i = 0; i <= 6; i++) {
            const x = l + ((r - l) * i) / 6;
            box(metal, brown, x, rampFloor(x) * 0.5 - 0.087, z, 0.072, rampFloor(x) + 0.467, 0.081);
        }

        builder.rod(metal, grey, [l, y - 0.053, z], [r, h - 0.053, z], 0.081, dz);

        for (const s of [-1, 1]) {
            buildShopRails(builder, l, r, y, h, z + s * dz * 0.476, silver, 8);
        }
    }

    // the upper run returns to the shop door from the opposite direction
    box(metal, brown, l + 0.244, 0.253, 14.028, 0.852, 1.216, 2.628);
    box(concrete, grey, l + 0.244, 0.768, 14.026, 0.869, 0.092, 2.7);

    pose(l - 0.128, 0, 14.024, half, () =>
        buildShopRails(builder, -1.262, 1.265, 0.827, 0.827, 0, silver, 3),
    );
};

const entrance = builder => {
    const {box, metal, lamp, light, pose, matte, level} = builder;
    const z = 9.922;
    box(matte, plum, 0, 2.182, z - 0.397, 23.658, 5.343, 0.702);

    buildShopBay(builder, -0.372, z, 17.274, landing, 3.183, {
        n: 15,
        id: 16,
        door: 1,
        leaves: 2,
        frame: silver,
        doorFrame: 0xce_45_28,
        sill: 0.053,
        transom: 2.519,
        tint: 0xa9_b8_bf,
        depth: 3.162,
    });

    buildShopBay(builder, 8.981, z, 1.155, landing, 2.49, {
        id: 5,
        n: 1,
        door: 0,
        doorFrame: silver,
        sill: 0.036,
    });

    for (const x of [-10.542, 10.81]) {
        buildCladdingSheets(builder, plum, x, z + 0.041, 2.507, -0.481, 5.36, 1.254, 0.98);
    }

    box(metal, plum, 0.145, 0.294, 11.308, 19.435, 2.453, 3.142);
    box(builder.granite, grey, 0.146, landing - 0.056, 11.312, 19.503, 0.111, 3.14);

    for (const x of [-11.443, 10.115]) {
        box(metal, brown, x, 2.182, 12.328, 0.575, 5.739, 0.727);
    }

    for (let i = 0; i < 9; i++) {
        const y = landing - i * 0.169;

        box(
            builder.concrete,
            0x92_84_82,
            -0.618,
            y - 0.996,
            12.977 + i * 0.303,
            2.667,
            1.994,
            0.317,
        );

        box(
            builder.granite,
            0xb1_aa_a3,
            -0.611,
            y - 0.028,
            13.016 + i * 0.303,
            2.683,
            0.067,
            0.334,
        );
    }

    buildShopRails(builder, 0.788, 9.567, landing, landing, 12.766, silver, 6);

    pose(9.579, 0, 11.374, half, () =>
        buildShopRails(builder, -1.359, 1.396, landing, landing, 0, silver, 2),
    );

    for (const x of [-1.987, 0.776]) {
        pose(x, 0, 14.119, half, () =>
            buildShopRails(builder, -1.372, 1.439, landing, 0.119, 0, silver, 4),
        );
    }

    ramp(builder);

    for (let i = 0; i < 9; i++) {
        const x = (i - 4.5) * 2.276;
        box(metal, grey, x, under - 0.054, 11.863, 0.275, 0.073, 0.279);
        box(lamp, light(0xff_f4_de, 0.852), x, under - 0.098, 11.86, 0.164, 0.021, 0.168);
    }

    level(133);

    for (const x of [-7.446, -6.296]) {
        box(metal, 0xd3_54_2d, x, 3.884, z + 0.194, 1.06, 0.185, 0.033);
    }

    for (let i = 0; i < 11; i++) {
        box(metal, 0x73_89_99, -8.179 + 1.621 * i, 2.436, z + 0.116, 1.589, 0.076, 0.018);
    }

    level();
    addAddressPlate(builder, '50-летия ВЛКСМ', '5А', -10.373, 4.164, z + 0.126);
};

export const buildRadiusCentre = builder => {
    const {pose, box, metal, lamp, light} = builder;
    const roofZ = 12.888;
    box(metal, plum, 0, 2.049, -1.414, 22.94, 5.335, 22.434);

    for (let i = 0; i < 4; i++) {
        const s = i === 0 || i === 3 ? 1 : -1;
        const z = i % 2 ? 0 : s * 12.856;
        const x = i % 2 ? s * 11.973 : 0;
        const a = half * i;
        const length = i % 2 ? 25.705 : 23.973;

        pose(x, 0, z, a, () => {
            floor(builder, length, i);
            offices(builder, length, i);
        });
    }

    box(metal, white, 0, under + 0.091, 0, 23.982, 0.167, 25.724);
    box(metal, 0x6a_66_67, 0, top - 0.131, 0, 23.926, 0.194, 25.617);
    box(metal, 0x48_41_45, 4.118, 13.478, -1.258, 4.926, 1.736, 3.951);
    box(metal, 0x81_7c_7d, 4.126, 14.323, -1.252, 5.093, 0.165, 4.155);

    for (const u of [-8.526, -6.399, -4.272, 7.233]) {
        box(metal, grey, u, 13.258, 4.682, 0.924, 0.701, 0.944);
        builder.drum(metal, gun, u, 13.614, 4.678, 0.365, 0.035, 0.364, 14);
    }

    box(metal, plum, 11.353, 6.214, 11.551, 1.344, 14.119, 2.911);

    buildCladdingSheets(
        builder,
        0x51_3f_42,
        11.352,
        13.053,
        1.345,
        -0.65,
        13.959,
        1.344,
        0.964,
        gun,
    );

    box(metal, gun, 11.363, 13.269, 11.535, 1.441, 0.122, 3.124);
    entrance(builder);

    buildChannelLetters(
        builder,
        'РАДИУС',
        -9.663,
        12.117,
        roofZ,
        3.942,
        0.481,
        0xc4_1d_22,
        shade,
        0.129,
        1.283,
        true,
        0.177,
    );

    buildChannelLetters(
        builder,
        'ТОРГОВО-ОФИСНЫЙ ЦЕНТР',
        -9.629,
        11.579,
        roofZ,
        3.919,
        0.183,
        0x56_24_23,
        shade,
        0.063,
        1.351,
        false,
    );

    buildChannelLetters(
        builder,
        'ВЕРНЫЙ',
        -2.284,
        5.414,
        roofZ,
        3.813,
        0.498,
        0xe5_23_22,
        shade,
        0.121,
        1.394,
        true,
        0.168,
    );

    buildChannelLetters(
        builder,
        'УНИВЕРСАМ',
        2.073,
        5.347,
        roofZ,
        3.732,
        0.338,
        0xd4_37_28,
        shade,
        0.088,
        1.443,
        true,
        0.147,
    );

    box(metal, red, -5.941, 5.41, 12.976, 0.584, 0.672, 0.137);

    buildChannelLetters(
        builder,
        'В',
        -5.944,
        5.408,
        13.05,
        0.296,
        0.394,
        0xff_fc_f4,
        red,
        0.042,
        1.44,
        true,
        0.161,
    );

    builder.orb(lamp, light(0x5c_3c_82, 0.688), -1.304, 8.492, 13.043, 0.324, 0.324, 0.056, 15);

    buildChannelLetters(
        builder,
        'РАЗНАЯ',
        0.318,
        8.596,
        roofZ,
        2.198,
        0.287,
        0x47_3b_60,
        0x86_76_91,
        0.087,
        1.388,
        false,
    );

    buildChannelLetters(
        builder,
        'СТУДИЯ КРАСОТЫ',
        0.318,
        8.238,
        roofZ,
        2.301,
        0.141,
        0x41_38_56,
        0x86_76_91,
        0.068,
        1.281,
        false,
    );
};
