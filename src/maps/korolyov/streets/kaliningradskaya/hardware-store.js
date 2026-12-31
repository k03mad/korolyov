import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCargoDoor,
    buildCladding,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const MAUVE = 0xc3_a9_b1;
const PEACH = 0xe7_ad_97;
const IRON = 0x49_3b_37;
const BRONZE = 0x92_75_5f;
const STEEL = 0x89_85_85;

const canopyHeight = x => 7.41 - 0.051 * x * x;

const buildStoreCanopy = builder => {
    const {box, metal, rod} = builder;
    const ribs = [];

    for (let i = 0; i <= 16; i++) {
        const x = (i - 8) * 0.75;

        ribs.push([
            [x, canopyHeight(x), 0.27],
            [x, canopyHeight(x), 5.32],
        ]);

        rod(metal, STEEL, [x, 5.54, 5.32], [x, canopyHeight(x), 5.32], 0.054);

        if (i < 16) {
            rod(metal, STEEL, [x, 5.54, 5.32], [x + 0.75, canopyHeight(x + 0.75), 5.32], 0.047);
        }
    }

    builder.skin(metal, IRON, ribs);

    builder.line(
        metal,
        STEEL,
        ribs.map(row => row[1]),
        0.13,
        0.12,
    );

    box(metal, IRON, 0, 5.51, 5.29, 12.26, 0.17, 0.29);

    for (const x of [-5.62, 5.62]) {
        builder.drum(metal, IRON, x, 2.67, 5.12, 0.17, 5.83, 0.17, 12);
        box(metal, STEEL, x, 5.41, 2.77, 0.19, 0.26, 5.27);
    }

    box(metal, 0xe9_aa_25, 0, 4.93, 5.51, 9.81, 1.33, 0.21);
    buildChannelLetters(builder, 'СТРОИТЕЛЬНЫЕ МАТЕРИАЛЫ', 0, 5.29, 5.65, 7.39, 0.29, IRON);
    buildChannelLetters(builder, 'СКОБЯНАЯ ЛАВКА', 0, 4.75, 5.65, 8.53, 0.59, IRON);
    buildEntryLights(builder, 0, 5.27, 4.37, 9.62);
};

export const buildHardwareStore = (builder, building) => {
    const {box, matte, metal} = builder;

    tracedWalls(
        builder,
        building,
        8.43,
        MAUVE,
        (i, w, base) => {
            buildCladding(builder, 0, 0.07, w, base, 8.4, MAUVE, 2.86, 2.1, 0xa2_8a_8e);
            box(metal, IRON, 0, 8.35, 0.2, w + 0.72, 0.22, 0.65);

            if (i === 1 || i === 3) {
                buildCargoDoor(builder, 0, 0.22, 3.96, base);
                return;
            }

            if (i === 2) {
                return;
            }

            const n = Math.round(w / 7.3);
            const step = w / n;

            for (let k = 0; k < n; k++) {
                const x = (k + 0.5 - n / 2) * step;

                if (i === 5 && (k === 1 || k === 2)) {
                    continue;
                }

                buildShopBay(builder, x, 0.21, step - 1.12, 1.17, 2.32, {
                    id: 26,
                    frame: IRON,
                    tint: BRONZE,
                });

                box(matte, PEACH, x, 5.97, 0.21, 2.81, 3.51, 0.17);
                box(matte, PEACH, x, 2.11, 0.36, 0.44, 4.4, 0.53);

                for (const side of [-1, 1]) {
                    const mid = x + side * 1.72;

                    buildShopBay(builder, mid, 0.34, 2.53, 5.12, 2.74, {
                        n: 2,
                        transom: 1.49,
                        id: 7,
                        frame: IRON,
                        tint: BRONZE,
                    });

                    builder.skin(
                        matte,
                        MAUVE,
                        [
                            [
                                [mid + side * 0.06, 5.08, 0.51],
                                [mid + side * 1.37, 6.46, 0.51],
                            ],
                            [
                                [mid + side * 1.37, 5.08, 0.51],
                                [mid + side * 1.37, 5.1, 0.51],
                            ],
                        ],
                        side > 0,
                    );
                }
            }

            if (i === 5) {
                builder.pose(-step, 0, 0, 0, () => {
                    buildShopBay(builder, -2.01, 0.28, 7.64, 0.09, 6.42, {
                        n: 5,
                        id: 26,
                        frame: IRON,
                        transom: 3.28,
                    });

                    buildShopBay(builder, 3.44, 0.28, 3.24, 0.09, 3.42, {
                        n: 4,
                        door: 1,
                        leaves: 2,
                        id: 26,
                        frame: IRON,
                    });

                    buildStoreCanopy(builder);
                });

                addAddressPlate(builder, 'Калининградская', '19', -w / 2 + 1.73, 3.84, 0.36);
            }
        },
        IRON,
    );

    buildSlateRoof(builder, 45.2, 29.17, 8.49, 3.43, 0x61_5e_63, 0);
};
