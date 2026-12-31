import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const rust = 0x92_42_26;
const oak = 0xbf_66_34;
const bronze = 0x45_32_29;
const coal = 0x32_31_2d;

const awning = (builder, top) => {
    const {box, metal, line} = builder;

    const curve = x =>
        Array.from({length: 11}, (_, i) => {
            const t = i * 0.13;
            return [x, top - 1.058 + Math.cos(t), 0.316 + Math.sin(t) * 1.336];
        });

    const sides = [curve(-1.136), curve(1.136)];
    builder.skin(metal, 0xbc_73_4b, sides, true);

    for (const edge of sides) {
        line(metal, rust, edge, 0.053, 0.061, 4);
        const [x, y, z] = edge.at(-1);
        box(metal, bronze, x, y, (z + 0.122) * 0.5, 0.052, 0.062, z - 0.122);
    }

    box(metal, rust, 0, top - 0.79, 1.599, 2.284, 0.045, 0.047);
    box(builder.lamp, builder.light(0xff_f4_c3), 0, top - 0.524, 0.751, 0.713, 0.054, 0.139);
};

const display = (builder, side, base, top) => {
    const x = side * 2.995;
    const {metal, matte, box} = builder;
    const width = 3.878;

    buildShopBay(builder, x, 0.106, width, base, top - base - 0.788, {
        n: 3,
        id: 3,
        sill: 0.29,
        frame: bronze,
        transom: 0,
    });

    box(metal, rust, x, base + 0.147, 0.163, width, 0.254, 0.147);

    for (const dir of [-1, 1]) {
        box(metal, rust, x + dir * 2.061, base + 1.267, 0.16, 0.215, 2.617, 0.223);
    }

    const roll = side === 1 ? 0.471 : 0.606;
    box(metal, 0x68_48_3a, x, top - 0.76 - roll * 0.5, 0.207, width, roll, 0.162);
    box(metal, rust, x, top - 0.747, 0.231, width + 0.073, 0.194, 0.288);

    builder.level(126);

    for (let i = 1; i < roll / 0.067; i++) {
        box(metal, 0xb4_84_6b, x, top - 0.761 - i * 0.067, 0.293, width, 0.012, 0.021);
    }

    for (let j = -1; j <= 1; j++) {
        const u = x + (j * width) / 3;
        const tint = side === 1 ? 0xf3_c8_61 : 0xad_74_49;
        box(matte, tint, u, base + 0.485, 0.128, 1.178, 0.364, 0.038);
        box(metal, bronze, u, base + 0.667, 0.147, 1.185, 0.032, 0.079);
        const green = side === 1 ? j < 0 : j === 0;
        const r = green ? 0.167 : 0.094;
        const n = green ? 3 : 6;

        for (let row = 0; row < 2; row++) {
            for (let k = 0; k < n - row; k++) {
                const hue = k % 2 ? 0x85_a5_51 : 0x56_7a_3a;
                const warm = j === -1 ? 0xd4_9e_32 : 0xc2_48_2a;
                const fruit = green ? hue : warm;

                builder.orb(
                    matte,
                    fruit,
                    u + (k + (row + 1 - n) * 0.5) * r * 1.95,
                    base + 0.661 + r * (0.78 + row * 1.63),
                    0.131,
                    r,
                    r * 1.105,
                    0.049,
                    7,
                );
            }
        }

        box(matte, 0xf6_e6_bd, u + 0.249, base + 0.675, 0.197, 0.173, 0.119, 0.015);
    }

    builder.level();
};

// the two shop windows face the lane, the west shutter faces the bus stop
export const buildGrabinaProduceStand = (builder, i, w, y, top) => {
    const {box, metal} = builder;

    buildCladdingSheets(
        builder,
        i === 1 ? rust : 0x9e_a3_a8,
        0,
        0.047,
        w,
        y,
        top - y - 0.564,
        1.141,
        2.85,
        0x72_73_76,
    );

    box(metal, oak, 0, top - 0.345, 0.136, w + 0.36, 0.689, 0.402);
    box(metal, rust, 0, top - 0.661, 0.153, w + 0.37, 0.049, 0.413);

    if (i === 2) {
        buildShutter(builder, 0.991, 0.095, 2.875, y + 0.15, 2.334, 0x86_4a_31, true);

        buildChannelLetters(
            builder,
            'ОВОЩИ',
            0.076,
            top - 0.344,
            0.349,
            2.847,
            0.419,
            0x40_ab_39,
            0x2a_56_31,
            0.089,
        );
    }

    if (i !== 1) {
        return;
    }

    buildChannelLetters(
        builder,
        'ФРУКТЫ',
        -2.973,
        top - 0.343,
        0.36,
        3.008,
        0.421,
        0xe5_30_21,
        0x90_1c_11,
        0.117,
    );

    for (const side of [-1, 1]) {
        display(builder, side, y, top);
    }

    buildShopBay(builder, 0, 0.114, 1.357, y + 0.127, 2.388, {
        n: 1,
        id: 3,
        door: 0,
        sill: 0.053,
        frame: coal,
    });

    box(builder.concrete, 0x85_7e_70, 0, y - 0.083, 0.688, 1.541, 0.418, 1.172);
    box(builder.matte, coal, 0, y + 0.144, 0.628, 1.245, 0.036, 0.719);
    awning(builder, top);
    buildCondenser(builder, -2.324, top + 0.372, -1.993);
    box(metal, coal, -0.997, y + 0.405, 0.782, 0.356, 0.611, 0.358);
    box(metal, 0xe3_bd_53, -0.997, y + 0.691, 0.782, 0.391, 0.059, 0.381);
    box(metal, coal, -0.997, y + 0.724, 0.782, 0.341, 0.019, 0.336);
    box(metal, coal, -0.997, y + 0.018, 0.782, 0.122, 0.265, 0.141);
};
