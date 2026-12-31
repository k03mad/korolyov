import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {masonryStairs} from '../../buildings/facades/civic-facades.js';

const charcoal = 0x38_3a_3e;
const cream = 0xdd_d1_b9;
const white = 0xe6_e6_e1;
const {PI} = Math;

const musicSign = builder => {
    const plaque = builder.graphic(
        'Тихонравова, музыкальная школа',
        512,
        216,
        (c, w, h) => {
            c.clearRect(0, 0, w, h);
            c.fillStyle = '#50445d';
            c.font = 'bold 142px Georgia';
            c.fillText('♫', 4, 152, 134);
            c.font = 'bold 49px Arial';

            for (const [j, t] of ['ДЕТСКАЯ', 'МУЗЫКАЛЬНАЯ', 'ШКОЛА'].entries()) {
                c.fillText(t, 145, 62 + j * 54, 363);
            }
        },
        true,
    );

    builder.panel(plaque, white, -8.029, 10.578, 0.152, 4.528, 1.905);
    addAddressPlate(builder, 'М.К. Тихонравова', '19А', -8.189, 3.825, 0.166);
};

const musicFacade = (b, width, face) => {
    const {box, metal, matte, glass, level} = b;
    const front = face === 0;
    const count = face % 2 ? 10 : 6;

    for (let i = 0; i < count; i++) {
        const x = front
            ? [-4.799, -2.548, -0.256, 2.127, 6.628, 8.981][i]
            : ((i - (count - 1) * 0.5) * (width - 3.74)) / count;

        const w = front ? 1.494 : 1.955;
        const exit = face === 3 && i === 0;
        const firstOnly = face === 3 && i > 0 && i !== count - 1;
        const portal = front && i === 3;
        const bottom = portal ? 6.751 : 0.328;
        box(matte, 0x55_55_58, x, (bottom + 12.19) * 0.5, 0.037, w + 0.138, 12.19 - bottom, 0.115);

        if (portal) {
            continue;
        }

        for (let j = 0; j < 3; j++) {
            if (j && firstOnly) {
                continue;
            }

            const door = exit && j === 0;
            const y = door ? 1.437 : 2.115 + j * 3.759;
            const h = door ? 2.894 : 2.157;
            box(metal, charcoal, x, y, 0.124, w, h + 0.112, 0.16);
            box(glass, 0x53_69_72, x, y, 0.222, w - 0.123, h - 0.044, 0.069);
            level(161);
            box(metal, charcoal, x - 0.129, y, 0.272, 0.044, h, 0.065);
            box(metal, charcoal, x, y + 0.616, 0.272, w, 0.052, 0.063);
            level();
        }
    }

    level(139);

    for (let i = 0; i < 18; i++) {
        box(matte, 0xad_a3_94, 0, 0.686 + i * 0.661, 0.007, width, 0.012, 0.022);
    }

    level();

    if (front) {
        box(metal, charcoal, 1.619, 1.693, 0.118, 4.538, 3.484, 0.271);

        buildShopBay(b, 1.621, 0.267, 4.311, 0.038, 3.169, {
            n: 4,
            door: 1,
            leaves: 2,
            id: 0,
            frame: charcoal,
            sill: 0.095,
        });

        box(metal, 0xb8_ae_97, 1.621, 3.535, 1.012, 5.847, 0.222, 2.212);
        box(matte, 0x9c_80_52, 4.294, 1.949, 0.115, 0.487, 0.332, 0.089);
        musicSign(b);
    }
};

export const buildMusicSchool = (builder, b) => {
    const {box, matte, metal} = builder;
    box(matte, cream, 0, 5.859, 0, b.l, 12.927, b.w);
    box(metal, charcoal, 0, 0.007, 0, b.l + 0.09, 0.626, b.w + 0.093);
    box(metal, charcoal, 0, 12.345, 0, b.l + 0.22, 0.188, b.w + 0.206);
    buildSchoolRoof(builder, 0, 0, b.l, b.w, b.height, 4);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, -i * PI * 0.5, () => {
            builder.pose(0, 0, (i % 2 ? b.l : b.w) * 0.5, 0, () =>
                musicFacade(builder, i % 2 ? b.w : b.l, i),
            );
        });
    }
};

const canopy = builder => {
    const {box, metal, rod, matte} = builder;
    const peak = 5.413;
    const side = 3.236;

    for (const s of [-1, 1]) {
        box(
            metal,
            0x5d_67_63,
            s * 1.292,
            (peak + side) * 0.5,
            2.352,
            3.437,
            0.117,
            4.936,
            0,
            0,
            -s * 0.7,
        );

        box(metal, white, s * 1.936, 1.941, 3.963, 0.107, 3.323, 0.106);
        box(matte, 0xb3_99_87, s * 2.159, 0.333, 2.075, 0.456, 1.013, 4.412);

        for (const z of [0.307, 2.396, 4.546]) {
            rod(metal, white, [0, peak - 0.201, z], [s * 2.273, side + 0.06, z], 0.07);
            rod(metal, white, [s * 1.942, 2.894, z], [0, 4.853, z], 0.047);
            rod(metal, white, [0, 3.249, z], [s * 2.234, 3.249, z], 0.062);

            for (let j = 1; j <= 4; j++) {
                const x = j * 0.413;
                rod(metal, white, [s * x, 3.251, z], [s * x, peak - 0.231 - x * 0.832, z], 0.027);
            }
        }

        rod(metal, white, [s * 1.932, 1.351, 0.095], [s * 1.932, 1.351, 3.955], 0.055);
    }
};

export const buildDistrictMuseum = (builder, b) => {
    const {box, metal, matte, glass, letters, panel} = builder;
    const {w} = b;
    const z = b.l * 0.5;
    box(matte, 0xce_90_72, 0, 1.724, 0, w, 4.235, b.l);
    box(matte, 0x94_8e_84, 0, 0.046, 0, w + 0.234, 0.994, b.l + 0.234);
    box(metal, 0x67_60_57, 0, 3.914, 0, w + 0.32, 0.187, b.l + 0.338);

    for (let i = 0; i < 4; i++) {
        const count = i % 2 ? 3 : 7;
        const width = i % 2 ? b.l : w;

        builder.pose(0, 0, i === 0 ? z : 0, -i * PI * 0.5, () => {
            const front = i === 0 ? 0 : (i % 2 ? w : b.l) * 0.5;

            for (let j = 0; j < count; j++) {
                if (i === 0 && j === 3) {
                    continue;
                }

                const x = ((j - (count - 1) * 0.5) * width) / count;
                box(matte, white, x, 2.061, front + 0.044, 1.916, 2.018, 0.147);
                box(glass, 0x4b_5c_60, x, 2.061, front + 0.13, 1.733, 1.835, 0.053);
                box(metal, white, x - 0.213, 2.071, front + 0.162, 0.073, 1.898, 0.049);
                box(metal, white, x, 2.631, front + 0.159, 1.823, 0.057, 0.048);
            }
        });
    }

    builder.pose(0, 0, z, 0, () => {
        box(matte, 0x4c_25_21, -0.621, 1.741, 0.103, 1.296, 2.465, 0.174);
        box(metal, 0xc0_99_5a, -0.105, 1.562, 0.231, 0.059, 0.349, 0.067);
        box(matte, white, 0.964, 2.386, 0.105, 0.482, 0.72, 0.102);
        panel(letters('М'), charcoal, 0.964, 2.471, 0.17, 0.219, 0.228);
        panel(letters('МУЗЕЙ'), charcoal, 0.964, 2.232, 0.17, 0.375, 0.115);
        box(builder.concrete, 0xa3_9d_95, 0, 0.181, 1.471, 4.262, 0.737, 2.967);
        masonryStairs(builder, 0, 0.55, 2.877, 4, 3.571);
        canopy(builder);
    });
};

export const buildBakeryAndFlowers = (builder, b) => {
    const {box, metal, matte, letters, panel} = builder;
    const x = b.w * 0.5;
    const z = b.l * 0.5;
    const red = 0x82_2c_38;
    box(matte, 0x5b_40_36, 0, 1.313, 0, b.w, 3.501, b.l);
    box(metal, red, 0, 3.157, -1.838, b.w + 0.295, 0.239, z + 2.301);

    for (const s of [-1, 1]) {
        box(metal, red, 0, 3.432, z - 2.067 + s * 1.181, b.w + 0.563, 0.146, 2.581, 0, s * 0.321);
    }

    builder.pose(0, 0, z, 0, () => {
        buildShopBay(builder, 0, 0.077, b.w - 0.219, 0.202, 2.668, {
            n: 9,
            door: 4,
            id: 8,
            frame: white,
            sill: 0.112,
        });

        box(metal, red, 0, 2.979, 0.184, b.w + 0.247, 0.211, 0.374);
        box(matte, 0x4b_30_27, 0, 3.071, 0.332, 2.557, 0.559, 0.171);

        for (const s of [-1, 1]) {
            box(metal, red, s * 0.734, 3.376, 0.421, 1.741, 0.112, 0.33, 0, 0, -s * 0.412);
        }

        panel(letters('Цветы'), white, 0, 3.098, 0.452, 2.145, 0.478);
        masonryStairs(builder, 0, 0.239, 0, 2, 2.684);
    });

    builder.pose(x, 0, -2.038, -PI * 0.5, () => {
        buildShopBay(builder, 0, 0.067, 3.881, 0.043, 2.489, {
            n: 4,
            door: 1,
            leaves: 2,
            id: 4,
            frame: white,
            sill: 0.127,
        });

        box(matte, 0x4e_36_2d, 0, 2.778, 0.098, 4.045, 0.601, 0.212);
        panel(letters('БУЛКА    ХАУС'), white, 0, 2.754, 0.222, 3.786, 0.399);
        box(metal, red, 2.038, 1.507, 0.166, 0.13, 3.083, 0.146);
    });

    builder.pose(0, 0, -z, PI, () => {
        buildShopBay(builder, -0.738, 0.066, b.w - 1.756, 0.069, 2.435, {
            n: 7,
            id: 4,
            frame: white,
        });
    });
};
