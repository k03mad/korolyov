import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildChainLetters,
    buildCladding,
    buildStoop,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const wall = 0xe0_de_d7;
const steel = 0x5c_62_68;
const red = 0x9b_47_40;
const green = 0x28_79_42;
const colours = [0xc9_c9_ce, 0xa9_ca_38, 0xbd_36_2d, 0x3c_95_b6, 0xc0_9b_55, 0x98_a7_ab];

const shoppingCentre = (builder, b) => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'institutskaya-stairs', [
        'ozon',
        ['ТАБАК', '3c3330', 'f7e7c7'],
        ['ЦЕНТР ТВОРЧЕСТВА', 'f0bb42', '44271e'],
        'berries',
        ['КОФЕЙНЯ', 'f2efeb', '5c4142'],
        ['Салон красоты', 'c23f4c', 'dcd9d6'],
    ]);

    tracedWalls(builder, b, 13.964, wall, (i, w) => {
        box(matte, 0x73_65_60, 0, 0.543, 0.039, w, 2.045, 0.11);
        box(metal, steel, 0, 13.958, 0, w + 0.124, 0.211, 0.317);

        if (i === 3) {
            for (const x of [-5.47, 0, 5.47]) {
                box(metal, steel, x, 14.573, -0.417, 0.091, 1.316, 0.093);
            }

            box(metal, steel, 0, 14.555, -0.389, 11.761, 0.091, 0.085);
            builder.panel(builder.letters('ТЦ'), 0xc2_32_29, -5.013, 14.61, -0.281, 1.728, 1.182);

            builder.panel(
                builder.letters('ИНСТИТУТСКАЯ'),
                0x2d_56_87,
                0.983,
                14.61,
                -0.281,
                9.881,
                1.146,
            );

            buildGlassRibbon(
                builder,
                [
                    [-w * 0.5, 0.226],
                    [w * 0.5, 0.226],
                ],
                1.553,
                13.918,
                {step: 1.168, rows: 4, tint: steel, blue: true},
            );

            buildShopBay(builder, 0, 0.288, w - 0.67, 1.565, 3.023, {
                n: 6,
                door: 2,
                leaves: 2,
                frame: green,
                id: 25,
            });

            box(metal, green, 0, 4.935, 0.336, w, 0.946, 0.413);
            sign(1, 2.091, 4.41, 0.626, 1.886, 0.436);
            buildStoop(builder, 0, 0.332, 3.124, 1.565, 10, 0.151, 1.493);

            for (const s of [-1, 1]) {
                box(builder.granite, 0xb7_b5_af, s * 2.452, 0.716, 1.073, 1.841, 1.701, 1.5);

                box(
                    builder.granite,
                    0xb7_b5_af,
                    s * 2.452,
                    0.693,
                    3.246,
                    1.813,
                    0.269,
                    3.273,
                    0,
                    0.48,
                );
            }

            ramp(builder, -3.325, 1.113, 1.562, 7.76, -1);
            buildEntryLights(builder, 0, 4.482, 0.52, w, 4);
            return;
        }

        buildCladding(builder, 0, 0.11, w, 1.236, 13.875, wall, 1.227, 0.708);

        if (w < 5) {
            return;
        }

        const n = Math.max(1, Math.floor(w / 4.29));

        for (let j = 0; j < n; j++) {
            const cx = ((j + 0.5) / n - 0.5) * w;

            for (let k = 0; k < 3; k++) {
                const y = 2.485 + k * 3.914;
                const c = colours[(i + j * 5 + k * 3) % colours.length];
                box(metal, c, cx - 0.581, y + 1.958, 0.192, 1.16, 0.644, 0.078);

                box(
                    metal,
                    colours[(i + j * 4 + k * 5) % colours.length],
                    cx + 0.578,
                    y + 1.958,
                    0.192,
                    1.146,
                    0.644,
                    0.078,
                );

                box(metal, steel, cx, y + 0.613, 0.21, 2.239, 1.927, 0.143);

                for (const s of [-1, 1]) {
                    box(
                        builder.glass,
                        0x5a_74_84,
                        cx + s * 0.526,
                        y + 0.613,
                        0.298,
                        0.996,
                        1.724,
                        0.08,
                    );
                }
            }
        }

        if (i === 5) {
            buildChainLetters(builder, 'fixGreen', -1.636, 5.559, 0.335, 3.305, 0.815);
            sign(0, -1.719, 4.761, 0.363, 2.517, 0.58);
            sign(5, 1.715, 5.451, 0.362, 3.17, 0.637);
        } else if (i === 1) {
            sign(2, 0, 4.731, 0.366, 6.144, 0.537);
            sign(3, -1.741, 5.399, 0.359, 3.192, 0.569);
            sign(4, 1.747, 5.399, 0.358, 3.075, 0.543);
            addAddressPlate(builder, '1-я Институтская', 'вл1', 2.4, 1.151, 0.196);
        }
    });
};

const takeaway = (builder, b) => {
    const {box, metal} = builder;

    const sign = buildStoreStrips(builder, 'institute-kiosk', [
        ['ШАУРМА   ШАШЛЫК', 'ddc28a', '542813'],
    ]);

    tracedWalls(builder, b, 3.174, 0xc2_af_86, (i, w) => {
        box(metal, steel, 0, 3.173, 0.011, w + 0.147, 0.176, 0.315);
        box(metal, 0x69_3c_2f, 0, 0.391, 0.038, w, 0.743, 0.132);

        if (i === 2) {
            buildShopBay(builder, -4.022, 0.149, 6.233, 0.253, 2.196, {
                door: 1,
                frame: wall,
                id: 1,
                n: 5,
                transom: 1.83,
            });

            sign(0, -4.022, 2.763, 0.239, 6.513, 0.57);
            buildEntryLights(builder, -4.022, 2.494, 0.234, 5.17, 2);
        } else {
            builder.level(161);
            const n = Math.floor(w / 0.177);

            for (let j = 0; j < n; j++) {
                box(
                    metal,
                    0xac_9c_80,
                    ((j + 0.5) / n - 0.5) * w,
                    1.866,
                    0.035,
                    0.038,
                    2.497,
                    0.085,
                );
            }

            builder.level();
        }
    });
};

const cafe = (builder, b) => {
    const {box, matte, metal} = builder;

    const sign = buildStoreStrips(builder, 'institute-dining', [
        ['РАССВЕТ', '702e26', 'fff2e1', 'КАФЕ'],
    ]);

    box(matte, 0xdb_c3_7a, 0, 2.129, 0, b.w, 5.577, b.l);
    box(matte, 0x79_55_41, 0, 0.437, 0, b.w + 0.12, 1.78, b.l + 0.139);
    buildGabledRoof(builder, b.w + 1.112, b.l + 1.247, 4.82, 8.243, red, 0x6a_3e_36);

    builder.pose(0, 0, b.l * 0.5, 0, () => {
        buildShopBay(builder, 0, 0.179, b.w - 1.773, 0.41, 2.734, {
            n: 9,
            door: 4,
            id: 0,
            frame: 0x5b_40_33,
        });

        sign(0, 0, 3.419, 2.344, 5.467, 0.756);
        box(metal, red, -5.474, 3.456, 2.246, 4.924, 0.694, 0.121);
        builder.panel(builder.letters('СТОЛОВАЯ'), 0xf6_ed_e4, -5.474, 3.462, 2.32, 4.49, 0.527);
        box(metal, red, 0, 3.939, 1.035, b.w + 0.142, 0.189, 2.49, 0, 0.361);

        for (const x of [-7.681, -3.288, 3.288, 7.681]) {
            box(metal, 0x49_37_31, x, 1.934, 2.146, 0.126, 3.729, 0.121);
        }

        buildStoop(builder, 0, 0.206, 4.387, 0.397, 2);
    });

    builder.pose(b.w * 0.5, 0, 0, -Math.PI * 0.5, () => {
        for (const x of [-2.121, 2.121]) {
            box(builder.glass, steel, x, 5.28, 0.074, 1.313, 1.433, 0.176);
        }
    });
};

const canteen = (builder, b) => {
    const {box, matte, metal} = builder;
    const cream = 0xdb_cb_a9;

    tracedWalls(builder, b, 8.244, cream, (i, w) => {
        casements(builder, 0, 0.113, w, 2, {
            tint: cream,
            tile: wallFinish.silicate,
            kind: wallStyle.transom,
            width: w < 8 ? 0 : 1.86,
            height: 2.17,
            base: 0.668,
            h: 3.58,
            cap: 0.415,
            pipe: w > 11,
        });

        if (i !== 4) {
            return;
        }

        for (const s of [-1, 1]) {
            box(matte, cream, s * 3.245, 1.989, 0.165, 2.624, 4.648, 0.31);
            box(matte, cream, s * 3.198, 0.859, 1.748, 0.28, 2.081, 3.173);
            box(metal, steel, s * 3.204, 2.769, 3.051, 0.15, 2.651, 0.144);
        }

        buildShopBay(builder, 0, 0.256, 5.995, 1.078, 2.684, {
            n: 6,
            door: 2,
            leaves: 2,
            id: 6,
            frame: wall,
        });

        buildStoop(builder, 0, 0.277, 6.278, 1.079, 7, 0.146, 1.67);
        box(matte, 0x60_4d_41, 0, 4.093, 1.774, 7.144, 0.249, 3.659);

        builder.pose(0, 0, 1.766, Math.PI * 0.5, () =>
            buildGabledRoof(builder, 3.78, 7.148, 4.184, 5.047, 0x40_67_5e, 0x65_45_38),
        );

        box(metal, green, 0, 4.282, 3.753, 6.51, 0.693, 0.098);
        builder.panel(builder.letters('СТОЛОВАЯ МГУЛ'), 0xf2_da_76, 0, 4.289, 3.822, 5.886, 0.482);
        box(metal, green, -11.89, 5.675, 0.256, 0.817, 4.641, 0.108);

        [...'СТОЛОВАЯ'].forEach((letter, j) => {
            builder.panel(
                builder.letters(letter),
                0xf2_da_76,
                -11.89,
                7.65 - 0.541 * j,
                0.325,
                0.477,
                0.433,
            );
        });

        addAddressPlate(builder, '1-я Институтская', '2', -10.928, 2.721, 0.305);
    });

    builder.pose(0, 0, -7.367, Math.PI * 0.5, () =>
        buildGabledRoof(builder, 31.869, 18.403, 8.107, 10.521, 0x8c_76_65),
    );

    builder.pose(0, 0, b.w * 0.5 - 9.283, 0, () =>
        buildGabledRoof(builder, 26.992, 18.469, 8.114, 10.578, 0x8c_76_65),
    );
};

export const registerCampusShops = block => {
    block(11, shoppingCentre, 0, 611);
    block(1462, takeaway, 0, 387);
    block(10, cafe, -Math.PI * 0.5, 512);
    block(1458, canteen, Math.PI * 0.5, 677);
};
