import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const sides = [-1, 1];
const plaster = 0xb9_99_83;
const light = 0xe0_d4_c8;
const wine = 0x82_23_32;
const red = 0xbe_16_23;
const iron = 0x64_63_6a;
const gray = 0x93_89_87;
const earth = 0xa9_8c_7e;
const smoke = 0x50_50_54;
const cream = 0xe3_e0_da;

const fascia = (builder, w, y, roof, store) => {
    const {box, metal} = builder;
    const depth = store ? 4.579 : 1.886;
    box(builder.concrete, gray, 0, y - 0.406, depth * 0.5, w, 0.772, depth);
    box(metal, 0xb6_b8_b2, 0, y - 0.011, depth * 0.5, w, 0.063, depth);
    box(metal, 0xae_ac_a6, 0, y + 3.624, depth * 0.5, w + 0.08, 0.173, depth + 0.19);
    box(metal, roof, 0, y + 4.144, depth, w + 0.129, 1.172, 0.191);

    if (roof === wine) {
        builder.level(145);
        const n = Math.floor(w / 0.142);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                0x73_25_2b,
                ((i + 0.5 - n * 0.5) * w) / n,
                y + 4.111,
                depth + 0.103,
                0.041,
                1.143,
                0.031,
            );
        }

        builder.level();
    }

    const n = Math.ceil(w / 8.11);

    for (let i = 0; i <= n; i++) {
        const x = ((i - n * 0.5) * (w - 0.324)) / n;
        box(metal, wine, x, y + 1.714, depth - 0.391, 0.183, 3.719, 0.18);
        box(metal, 0xb2_b1_ad, x + 0.038, y + 3.512, depth * 0.5, 0.221, 0.085, depth);

        box(
            builder.lamp,
            builder.light(0xff_ec_c9),
            x,
            y + 3.477,
            depth * 0.5,
            0.152,
            0.073,
            1.312,
        );
    }

    for (const s of sides) {
        const t = (w * 0.5 - 0.077) * s;
        box(metal, wine, t, y + 4.086, depth * 0.5, 0.108, 1.112, depth + 0.132);

        for (let j = 0; j < 4; j++) {
            box(
                builder.concrete,
                gray,
                t + s * (0.163 + j * 0.281),
                y - 0.265 - j * 0.134,
                depth * 0.5,
                0.319,
                0.526,
                depth - 0.144,
            );
        }
    }

    for (const h of [0.551, 0.964]) {
        box(metal, iron, 0, y + h, depth - 0.044, w, 0.049, 0.051);
    }

    for (let i = 0; i <= 2 * n; i++) {
        box(
            metal,
            iron,
            ((i - n) * (w - 0.179)) / (n * 2),
            y + 0.481,
            depth - 0.044,
            0.038,
            0.972,
            0.044,
        );
    }
};

export const buildPushkinskayaShoppingCenter = (builder, building) => {
    const {box, metal} = builder;
    const hall = building.id === 3197;

    const sign = buildStoreStrips(builder, 'push-17', [
        'cityDrug',
        'butchery',
        'ozon',
        ['Линзы тут', '0a698c', 'fff2e4'],
        ['КуулКлевер', 'f1ecd9', '387643', 'МясновЪ • Отдохни'],
        ['TAKE & WAKE', '242022', 'ffffff', 'КОФЕ'],
    ]);

    const h = hall ? 9.602 : 9.498;

    buildArcadeShell(builder, corners(building, builder.f), h, plaster, (k, w, base) => {
        const main = hall ? k === 3 : k === 0;
        const tower = !hall && k > 3 && k < 13;
        const door = hall && k === 5;

        let claddingColor;

        if (main) {
            claddingColor = plaster;
        } else {
            claddingColor = tower ? earth : 0xc2_a9_9a;
        }

        buildCladding(
            builder,
            0,
            0.03,
            w,
            base - 0.558,
            h - 0.775,
            claddingColor,
            1.182,
            1.184,
            0x7d_75_75,
        );

        buildCladding(builder, 0, 0.074, w, h - 0.778, h, 0x85_7a_7c, 1.228, 0.852, iron);
        box(metal, 0xbe_b9_b1, 0, h + 0.053, 0.107, w + 0.129, 0.163, 0.269);
        box(builder.concrete, 0x76_67_61, 0, base + 0.073, 0.049, w, 0.761, 0.187);

        if (tower) {
            for (const y of [2.717, 5.816, 8.739]) {
                box(metal, iron, 0, y, 0.126, w + 0.047, 0.178, 0.218);
                box(builder.matte, 0x43_43_46, 0, y - 0.684, 0.062, w - 0.381, 0.962, 0.111);
                const n = Math.round(w / 0.553);

                for (let j = 0; j < n; j++) {
                    box(
                        metal,
                        iron,
                        ((j + 0.5 - n * 0.5) * (w - 0.378)) / n,
                        y - 0.682,
                        0.151,
                        0.033,
                        0.973,
                        0.036,
                    );
                }
            }
        } else if (main || door) {
            let y;

            if (main) {
                y = hall ? 0.355 : 0.286;
            } else {
                y = 0.173;
            }

            const step = w / Math.max(3, Math.round(w / 3.981));

            for (let j = step * 0.5 - w * 0.5; j < w * 0.5 - 0.01; j += step) {
                buildShopBay(builder, j, 0.178, 2.184, 5.915, 1.948, {
                    n: 3,
                    frame: cream,
                    id: 8,
                    transom: 1.477,
                    sill: 0.108,
                });
            }

            if (hall && main) {
                fascia(builder, w, y, 0xe5_e2_dc, true);

                for (const x of [-10.607, -5.684, 1.355, 6.664, 11.548]) {
                    const center = x === 1.355;

                    let selectedDoor;

                    if (center) {
                        selectedDoor = 2;
                    } else {
                        selectedDoor = x === 11.548 ? 1 : -1;
                    }

                    buildShopBay(builder, x, 0.186, center ? 5.938 : 3.481, y, 2.897, {
                        n: center ? 6 : 3,
                        door: selectedDoor,
                        leaves: center ? 2 : 1,
                        frame: cream,
                        id: center ? 16 : 13,
                    });
                }

                buildChannelLetters(
                    builder,
                    'АШАН',
                    -2.848,
                    y + 4.142,
                    4.718,
                    4.634,
                    0.79,
                    red,
                    0x91_40_3a,
                    0.088,
                );

                buildChannelLetters(
                    builder,
                    'СУПЕРМАРКЕТ',
                    2.628,
                    y + 4.026,
                    4.737,
                    5.791,
                    0.396,
                    red,
                    0x93_29_2c,
                    0.078,
                );

                builder.pose(-4.656, y + 4.378, 4.848, 0, () => {
                    builder.orb(builder.matte, 0x23_70_42, 0, 0, 0, 0.232, 0.36, 0.078, 8);
                    builder.rod(metal, 0x31_86_40, [0.093, -0.159, 0], [0.524, -0.507, 0], 0.066);
                });

                sign(3, 11.139, y + 2.982, 0.386, 4.634, 0.568);
                sign(5, -9.558, y + 3.009, 0.35, 4.022, 0.672);
            } else if (door) {
                fascia(builder, w, y, wine, true);

                buildShopBay(builder, 1.252, 0.153, 4.512, y, 2.83, {
                    n: 4,
                    door: 1,
                    leaves: 2,
                    frame: cream,
                    id: 15,
                });

                addAddressPlate(builder, 'Пушкинская', '17', -3.323, y + 2.183, 0.223);
            } else {
                fascia(builder, w, y, wine, false);

                for (const x of [-8.646, -4.491, 2.773, 8.557]) {
                    buildShopBay(builder, x, 0.144, x === 2.773 ? 4.683 : 3.088, y, 2.887, {
                        door: 1,
                        n: 3,
                        frame: cream,
                        id: x === 2.773 ? 2 : 18,
                    });
                }

                sign(4, -6.238, y + 4.145, 2.053, 8.395, 1.074);
                sign(0, 2.224, y + 4.158, 2.074, 7.931, 1.001);
                sign(2, 8.566, y + 4.119, 2.09, 4.062, 0.951);

                for (const [arcadeShellWidth, arcadeShellHeight] of [
                    [0.827, 0.224],
                    [0.226, 0.832],
                ]) {
                    box(
                        builder.lamp,
                        builder.light(0x34_93_43),
                        6.727,
                        y + 4.175,
                        2.095,
                        arcadeShellWidth,
                        arcadeShellHeight,
                        0.101,
                    );
                }
            }
        } else if (!hall && k === 3) {
            buildChannelLetters(
                builder,
                'АШАН',
                -2.668,
                10.367,
                0.041,
                5.816,
                1.006,
                red,
                wine,
                0.186,
            );

            for (let j = -1; j <= 1; j++) {
                buildShopBay(builder, 4.318 * j, 0.159, 2.442, 0.367, 2.307, {
                    n: 2,
                    frame: light,
                    id: 16,
                });
            }
        } else if (w > 12 && (k === 1 || (hall && !k) || (!hall && k === 2))) {
            const n = Math.floor(w / 9.663);

            for (let i = 0; i < n; i++) {
                const x = ((i + 0.5 - n * 0.5) * w) / n;
                box(metal, smoke, x, base + 1.887, 0.094, 4.513, 4.066, 0.133);
                box(metal, iron, x, base + 1.676, 0.172, 4.319, 3.537, 0.063);

                for (let j = 0; j < 9; j++) {
                    box(metal, 0x78_77_77, x, base + 0.239 + 0.373 * j, 0.222, 4.232, 0.026, 0.057);
                }

                box(metal, wine, x, base + 4.347, 1.52, 6.919, 0.213, 3.281, 0, 0.092);

                if (i % 2 === 0) {
                    buildAirConditioner(builder, x + 0.776, 6.037, 0.205);
                }
            }
        }
    });

    for (const x of [-12.133, 0.347, 11.721]) {
        const z = hall ? 0.124 : 8.473;
        box(metal, iron, x, h + 0.521, z, 4.226, 1.138, 2.682);

        for (const s of sides) {
            builder.drum(metal, smoke, x + s * 0.936, h + 1.11, z, 0.852, 0.159, 0.833, 12);
        }
    }
};
