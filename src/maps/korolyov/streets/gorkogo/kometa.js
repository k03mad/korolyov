import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const BRICK = 0xe7_d0_ae;
const FRAME = 0x3c_31_30;
const LEDGE = 0x83_69_57;
const STONE = 0x98_89_7d;

const buildKometaFront = (builder, w, base) => {
    const {box, matte, metal, orb} = builder;

    const window = (x, y, width, height, n, door = -1) => {
        buildShopBay(builder, x, 0.19, width, y, height, {
            n,
            door,
            id: 7,
            frame: FRAME,
            transom: 2.24,
            sill: 0.06,
        });

        box(metal, LEDGE, x, y, 0.21, width + 0.19, 0.13, 0.32);
    };

    for (const side of [-1, 1]) {
        for (const y of [2.01, 5.57]) {
            for (const x of [4.67, 7.72]) {
                window(side * x, y, 1.99, 1.75, 3);
            }
        }

        for (let k = 0; k < 5; k++) {
            window(side * (3.81 + k * 1.17), 9.06, 0.52, 1.88, 1);
        }

        const x = side * 2.26;
        box(matte, BRICK, x, 2.65, 2.42, 0.53, 4.09, 0.59);
        box(matte, STONE, x, 0.37, 2.42, 0.64, 1.42, 0.68);
        box(metal, LEDGE, side * (w / 4 + 1.51), 8.29, 0.08, w / 2 - 3.02, 0.16, 0.33);
    }

    for (const x of [-2.06, 0, 2.06]) {
        window(x, 5.14, 1.27, 5.94, 2);

        for (let k = 1; k < 8; k++) {
            box(metal, FRAME, x, 5.14 + k * 0.746, 0.27, 1.26, 0.075, 0.09);
        }
    }

    window(0, 1.05, 5.89, 3.03, 6, 4);
    buildStoop(builder, 0, 0.27, 6.29, 1.05, 7, (1.05 - base) / 7, 2.14);
    box(metal, FRAME, 0, 4.53, 1.47, 8.67, 1.26, 3.04);
    buildChannelLetters(builder, 'КОМЕТА', 0, 4.56, 3.07, 7.87, 0.99, 0xc3_27_20);
    buildEntryLights(builder, 0, 3.85, 2.32, 5.33);

    builder.pose(4.35, 4.48, 1.54, -Math.PI / 2, () => {
        buildChainLetters(builder, 'ozon', 0, 0, 0.06, 2.35, 0.63);
    });

    builder.pose(-4.35, 4.48, 1.54, Math.PI / 2, () => {
        buildChannelLetters(builder, 'КУХНИ', 0, 0, 0.06, 2.46, 0.52, 0xff_f7_f1);
    });

    box(matte, BRICK, 0, 12.06, 0.01, 6.59, 1.64, 0.46);
    box(metal, LEDGE, 0, 12.91, 0.02, 6.89, 0.19, 0.67);
    orb(metal, 0x46_51_74, 0, 12.04, 0.28, 0.85, 0.65, 0.13, 24);
    orb(matte, 0xf1_ef_ef, 0, 12.04, 0.39, 0.68, 0.49, 0.094, 24);
    addAddressPlate(builder, 'улица Горького', '12В', 8.47, 4.39, 0.24);
};

export const buildKometa = (builder, building) => {
    tracedWalls(
        builder,
        building,
        12.18,
        BRICK,
        (i, w, base) => {
            casements(builder, 0, 0.08, w, 3, {
                n: 6,
                width: i === 2 ? 1.89 : 0,
                height: 1.84,
                h: 3.63,
                tint: BRICK,
                base: 1.02,
                cap: 0.31,
                plinth: STONE,
            });

            builder.box(builder.metal, LEDGE, 0, 12.11, 0.09, w + 0.26, 0.2, 0.41);

            if (!i) {
                buildKometaFront(builder, w, base);
            }
        },
        LEDGE,
    );
};
