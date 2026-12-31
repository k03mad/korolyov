import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, buildElevation} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCladding,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';

const buff = 0xe0_b5_84,
    cream = 0xe6_e1_d8,
    dark = 0x4c_3b_32,
    steel = 0x5d_5c_5a;

export const vestibule = 3.831;

const dedications = (builder, x) => {
    const {box, metal, panel, letters} = builder;
    box(metal, 0xf2_ee_e6, x, 3.027, 0.191, 0.776, 0.572, 0.116);
    box(metal, 0xe6_de_d4, x, 2.284, 0.183, 0.502, 0.674, 0.112);
    const lines = ['БОЛШЕВСКАЯ', 'ПРЯДИЛЬНАЯ ФАБРИКА', 'ИМ. 1 МАЯ', 'ОСНОВАНА В 1829 ГОДУ'];

    lines.forEach((v, i) =>
        panel(
            letters(v),
            dark,
            x,
            3.214 - i * 0.118,
            0.257,
            Math.min(v.length * 0.046, 0.675),
            0.081,
        ),
    );

    for (let i = 0; i < 8; i++) {
        box(metal, 0x92_79_66, x, 2.482 - 0.059 * i, 0.251, i % 3 ? 0.379 : 0.281, 0.023, 0.013);
    }
};

const checkpoint = builder => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        const x = vestibule + s * 1.082;
        box(metal, 0x31_27_26, x, 1.22, 0.149, 1.831, 2.695, 0.142);

        for (const v of [-1, 1]) {
            box(metal, 0x62_48_38, x + v * 0.422, 1.239, 0.229, 0.792, 2.383, 0.098);
            box(builder.glass, 0x34_3b_3c, x + v * 0.422, 1.789, 0.309, 0.601, 0.997, 0.086);
            box(metal, 0xd7_b1_80, x + v * 0.141, 1.151, 0.347, 0.043, 0.524, 0.067);
        }

        box(matte, buff, vestibule + s * 3.097, 1.563, 1.354, 0.485, 3.745, 0.578);
    }

    buildEntryLights(builder, vestibule, 3.094, 0.75, 4.478, 2);
    box(metal, steel, vestibule, 3.448, 0.949, 7.925, 0.612, 2.392);

    for (let i = 0; i < 6; i++) {
        box(metal, 0xbf_b8_ab, vestibule, 3.23 + i * 0.097, 2.188, 7.904, 0.064, 0.167);
    }

    dedications(builder, -3.958);
};

const longOffice = (builder, w) => {
    const {box, metal, glass} = builder;
    buildCladding(builder, 0, 0.077, w, 0.112, 14.438, 0xd2_c7_b9, 1.453, 1.211, 0xb6_ae_a7);

    for (let k = 0; k < 4; k++) {
        const y = 2.073 + k * 3.448;

        for (let i = 0; i < 32; i++) {
            const x = (i - 15.5) * 1.153;
            const bottom = !k && i === 16;

            box(
                metal,
                cream,
                x,
                y - (bottom ? 0.552 : 0),
                0.164,
                1.159,
                bottom ? 2.939 : 1.886,
                0.138,
            );

            box(
                glass,
                (i * 3 + k * 7) % 17 < 7 ? 0x4e_5e_66 : 0x75_89_93,
                x,
                y,
                0.273,
                1.046,
                1.717,
                0.095,
            );

            if (bottom) {
                box(metal, 0x67_74_77, x, 0.571, 0.312, 1.071, 1.185, 0.091);
            }

            if (i % 5 === 3) {
                box(metal, cream, x, y + 0.367, 0.34, 1.132, 0.075, 0.067);
            }

            if (k > 0 && (k * 19 + i) % 13 === 2) {
                buildAirConditioner(builder, x, y - 1.446, 0.149);
            }
        }

        box(metal, 0xb7_b5_af, 0, y - 1.014, 0.201, w - 1.344, 0.093, 0.463);
    }

    addAddressPlate(builder, 'Советская', '29', -17.234, 3.451, 0.121);
};

export const buildFactoryOffice = (builder, b) => {
    const ring = b.loops[0];
    const main = [...ring.slice(0, 12), 2184, -33_845, 2024, -33_862];
    const low = [...ring.slice(12, 24), 2184, -33_845];

    tracedWalls(builder, {loops: [main]}, b.height, 0xd5_c4_ad, (i, w) => {
        if (i === 7) {
            longOffice(builder, w);
        } else if (w > 5.1) {
            casements(builder, 0, 0.072, w, 4, {
                h: 3.475,
                base: 0.498,
                width: 1.591,
                height: 1.794,
                pipe: w > 15,
                tint: 0xd9_bb_96,
            });
        }
    });

    tracedWalls(builder, {loops: [low]}, 8.066, buff, (i, w) => {
        if (i !== 3) {
            if (w > 4.5) {
                casements(builder, 0, 0.055, w, 2, {
                    base: 0.367,
                    h: 3.764,
                    tint: 0xe6_bc_8c,
                    pipe: w > 15,
                });
            }

            return;
        }

        const {box, metal, glass} = builder;

        buildElevation(builder, {
            x: 0,
            z: 0.036,
            w,
            h: 8.884,
            base: -0.823,
            n: 1,
            rows: 1,
            width: 0,
            height: 0,
            tile: wallFinish.whiteBrick,
            color: 0xdf_b2_83,
        });

        box(metal, steel, 0, 8.098, 0, w + 0.16, 0.126, 0.368);

        for (let j = 0; j < 2; j++) {
            const y = 1.927 + j * 3.669;

            for (const x of [-7.661, -5.631, -2.253, -0.206, 2.519, 4.645, 7.733]) {
                if (j === 0 && x > 0 && x < 7.6) {
                    continue;
                }

                box(metal, dark, x, y, 0.067, 1.537, 1.784, 0.138);
                box(glass, 0x3e_47_49, x, y, 0.143, 1.38, 1.603, 0.084);
                box(metal, j === 0 ? cream : dark, x, y, 0.204, 0.074, 1.702, 0.054);
                box(metal, 0xb8_9c_82, x, y - 0.921, 0.173, 1.629, 0.102, 0.224);
            }
        }

        checkpoint(builder);
    });
};

export const buildSideAnnex = (builder, w, d) => {
    const {box, metal, matte} = builder;
    box(matte, 0x90_69_57, 0, 1.864, 0, w, 5.859, d);
    box(metal, steel, 0, 4.925, 0, w + 0.455, 0.341, d + 0.477);

    if (w > 16) {
        builder.pose(-w / 2, 0, 0, Math.PI / 2, () => {
            box(metal, 0x52_3e_36, 0, 1.624, 0.112, d, 4.459, 0.207);

            for (const x of [-1.829, 1.834]) {
                box(metal, 0x47_41_42, x, 1.479, 0.26, 3.407, 3.302, 0.084);
                box(metal, 0x6a_52_46, x, 1.498, 0.324, 3.253, 3.143, 0.064);
            }

            box(metal, 0xca_cb_c3, 0, 4.267, 0.389, d + 0.353, 0.173, 0.174);
        });
    }

    for (const s of [-1, 1]) {
        builder.pose(0, 0, (s * d) / 2, s > 0 ? 0 : Math.PI, () => {
            casements(builder, 0, 0.041, w, 1, {
                base: 0.435,
                h: 3.818,
                tile: wallFinish.whiteBrick,
                tint: 0xe1_cf_ae,
            });
        });
    }
};

export const buildKiosk = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xd3_be_9c, 0, 1.371, 0, 5.76, 4.528, 3.217);
    box(metal, 0x52_43_44, 0, 3.627, 0, 6.214, 0.322, 3.676);

    builder.pose(-2.893, 0, 0, Math.PI / 2, () => {
        buildShopBay(builder, -0.725, 0.105, 1.223, 0.194, 2.24, {
            frame: cream,
            n: 1,
            id: 2,
            sill: 0.084,
            door: 0,
        });

        buildShopBay(builder, 0.69, 0.111, 1.189, 0.917, 1.478, {frame: cream, n: 2, id: 2});
        box(metal, 0x51_3a_32, 0, 3.058, 0.115, 3.68, 0.896, 0.286);
        box(matte, 0x92_85_76, 0, 0.026, 0.437, 2.814, 0.468, 0.869);
    });
};
