import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildCladding,
    buildStoop,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildDiscountMarket} from './discount-market.js';
import {cornerStalls, pressKiosk, greengrocer} from './market-plan.js';
import {buildSovetskaya35} from './restaurant.js';

const dark = 0x38_37_36;
const iron = 0x5f_62_65;
const cream = 0xf6_f2_e5;
const rust = 0x83_4f_38;

const row = (builder, b) => {
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'sovetskaya-row', [
        'wine',
        ['ГРУЗИНСКАЯ КУХНЯ', '513d30', 'ffe9cf'],
        ['СЫТНАЯ ШАУРМА', '9c3327', 'fffaf1'],
        ['СНЕГИРИ', '375379', 'faf9fc'],
        ['СИБА', '3a3b43', 'ffe8bb'],
        ['ПИВНАЯ', '4d372c', 'ead89a'],
        ['ПРОДУКТЫ', '8d3431', 'fff7df'],
    ]);

    const shops = {
        [cornerStalls.wine]: [
            3,
            [
                [0, -12.757, 8.885],
                [1, 11.169, 9.218],
            ],
        ],
        [cornerStalls.groceries]: [3, [[6, 0, 8.717]]],
        [cornerStalls.takeaway]: [
            3,
            [
                [2, -3.816, 7.178],
                [3, 3.951, 7.901],
            ],
        ],
        9175: [
            2,
            [
                [5, -3.684, 6.927],
                [4, 3.632, 7.104],
            ],
        ],
    };

    const [front, panels] = shops[b.id];
    const isWine = b.id === cornerStalls.wine;

    tracedWalls(builder, b, b.height, iron, (i, w) => {
        box(metal, dark, 0, b.height - 0.166, 0, w + 0.162, 0.439, 0.511);

        if (i !== front) {
            if (w > 12 && i === 1) {
                buildAirConditioner(builder, -w * 0.22, 2.426, 0.078);
                buildShutter(builder, 1.756, 0.087, 1.291, 0.173, 2.394);
            }

            return;
        }

        box(matte, dark, 0, b.height - 0.673, 0.139, w + 0.116, 1.317, 0.371);

        for (const [k, x, span] of panels) {
            const h = b.height - 1.534;

            buildShopBay(builder, x, 0.125, span - 0.572, 0.204, h, {
                n: 6,
                door: 2,
                frame: dark,
                leaves: 2,
                id: k ? 16 : 17,
            });

            buildStoop(builder, x, 0.216, 2.945, 0.248, 1, 0.141, 0.682);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    rust,
                    x + s * (span * 0.5 - 0.117),
                    h * 0.5,
                    0.249,
                    0.391,
                    h + 0.327,
                    0.235,
                );
            }

            if (k === 0) {
                buildChannelLetters(
                    builder,
                    'ВИНЛАБ',
                    x + 0.317,
                    b.height - 0.704,
                    0.36,
                    3.758,
                    0.486,
                    cream,
                    dark,
                    0.076,
                );

                for (const [j, color] of [0xab_cf_53, 0xa9_39_70, 0xf7_73_47].entries()) {
                    const u = x - 2.482 + j * 0.313;
                    box(metal, color, u, b.height - 0.627, 0.386, 0.287, 0.227, 0.072);
                    box(metal, cream, u, b.height - 0.798, 0.386, 0.048, 0.155, 0.051);
                }
            } else {
                signs(k, x, b.height - 0.652, 0.422, span * 0.691, 0.693);
            }
        }

        if (isWine) {
            for (let j = 0; j < 3; j++) {
                const x = -5.852 + j * 4.063;

                buildShopBay(builder, x, 0.121, 3.886, 0.216, 3.25, {
                    n: 3,
                    frame: dark,
                    door: j === 0 ? 1 : -1,
                    id: 16,
                });

                box(metal, rust, x - 2.039, 1.581, 0.23, 0.286, 3.529, 0.176);
            }

            builder.panel(
                builder.letters('СУПЕРМАРКЕТ НАПИТКОВ'),
                0x98_c5_48,
                -6.719,
                4.067,
                0.346,
                6.071,
                0.358,
            );

            builder.panel(
                builder.letters('ХИНКАЛИ   ЧОХА   ХАЧАПУРИ'),
                cream,
                11.169,
                3.503,
                0.393,
                5.941,
                0.288,
            );

            addAddressPlate(builder, 'Советская', '35А', 15.714, 3.11, 0.322);
        }
    });
};

const mortadel = (builder, b) => {
    const {box, metal, matte, panel, letters, level} = builder;

    tracedWalls(builder, b, 4.269, 0xea_db_af, (i, w) => {
        buildCladding(builder, 0, 0.057, w, -0.088, 3.153, 0xea_db_af, w, 0.153, 0xb7_a2_7e);
        box(metal, 0x71_48_37, 0, 3.548, 0.232, w + 0.276, 1.624, 0.135, 0, 0.327);
        box(metal, cream, 0, 4.321, 0.014, w + 0.231, 0.096, 0.264);
        level(139);

        for (let j = 0; j < 59; j++) {
            box(
                metal,
                0x7f_50_3d,
                ((j - 29) * w) / 59,
                3.569,
                0.313,
                0.033,
                1.619,
                0.057,
                0,
                0.327,
            );
        }

        level();

        if (i !== 0) {
            return;
        }

        panel(letters('ПРОДУКТЫ'), cream, -3.73, 3.516, 0.572, 3.806, 0.702);

        buildShopBay(builder, 0.112, 0.166, 2.078, 0.237, 2.49, {
            n: 2,
            door: 0,
            id: 16,
            frame: cream,
            sill: 0.023,
        });

        buildStoop(builder, 0.107, 0.035, 2.936, 0.218, 1, 0.14, 1.913);

        for (const s of [-1, 1]) {
            box(metal, rust, 0.119 + s * 1.508, 1.502, 1.966, 0.069, 2.83, 0.069);
            box(metal, rust, 0.119 + s * 1.518, 3.432, 1.231, 0.117, 1.687, 2.301, 0, 0, s * 0.532);
        }

        box(metal, 0x6a_3a_3a, 0.119, 3.411, 1.307, 2.914, 1.446, 2.166);
        panel(letters('Мортадель'), cream, 0.119, 3.586, 2.405, 2.834, 0.614);
        panel(letters('УНИВЕРСАМ'), cream, 0.119, 3.112, 2.405, 1.919, 0.297);

        for (let j = 0; j < 8; j++) {
            box(metal, dark, 2.22 + j * 0.262, 0.257, 0.584, 0.031, 0.543, 0.031);
        }

        box(metal, dark, 3.136, 0.518, 0.584, 1.866, 0.045, 0.045);
        box(matte, dark, -1.053, 1.482, 0.24, 0.122, 2.712, 0.171);
    });
};

const mobile = (builder, b) => {
    const {box, matte, level, panel, letters} = builder;

    tracedWalls(builder, b, b.height, iron, (i, w) => {
        if (i !== 1) {
            if (i === 3) {
                for (const u of [-6.6, 2.671, 8.438]) {
                    buildAirConditioner(builder, u, 2.828, 0.133);
                }
            }

            return;
        }

        const pitch = w / 6;

        for (let j = 0; j < 6; j++) {
            const x = (j - 2.5) * pitch;

            if (j % 2) {
                buildShopBay(builder, x, 0.113, pitch - 0.24, 0.195, 2.937, {
                    door: 1,
                    n: 3,
                    frame: iron,
                    id: 10,
                    transom: 2.266,
                });

                buildStoop(builder, x, 0.096, 1.538, 0.173, 1, 0.145, 0.695);
                continue;
            }

            box(matte, 0x8c_5b_42, x, 1.911, 0.077, pitch, 4.294, 0.211);
            level(199);

            for (let k = 0; k < 18; k++) {
                box(
                    matte,
                    0xc0_88_60,
                    x + ((k - 8.5) * pitch) / 18,
                    1.911,
                    0.207,
                    0.097,
                    4.297,
                    0.14,
                );
            }

            level();
        }

        panel(letters('МЕГАФОН'), 0x35_ca_4e, 8.071, 3.564, 0.218, 2.227, 0.444);
        panel(letters('YOTA'), 0x25_b8_f0, 9.696, 3.539, 0.219, 0.973, 0.35);
    });
};

const stand = (builder, press) => {
    const {box, metal, panel, letters} = builder;
    const w = press ? 5.121 : 8.146;
    const l = press ? 2.216 : 5.629;
    const z = l * 0.5;
    const tint = press ? 0xc2_c5_c8 : iron;
    box(metal, tint, 0, 1.279, 0, w, 3.728, l);
    box(metal, iron, 0, 3.116, 0, w + 0.217, 0.186, l + 0.181);

    buildShopBay(builder, 0, z + 0.079, w - 0.355, 0.167, 2.264, {
        n: press ? 5 : 7,
        door: press ? 1 : 6,
        id: press ? 10 : 3,
        frame: press ? tint : dark,
        sill: 0.08,
    });

    if (press) {
        builder.pose(-w * 0.5, 0, 0, Math.PI * 0.5, () => {
            buildShopBay(builder, 0.037, 0.07, l - 0.26, 0.176, 2.518, {n: 2, id: 10, frame: iron});
        });

        box(metal, cream, 0.527, 1.685, z + 0.247, 1.694, 3.044, 0.304, -0.217);
        box(metal, 0x86_87_85, 0.515, 1.441, z + 0.403, 1.386, 2.181, 0.044, -0.217);
        panel(letters('ПРЕССА'), cream, 0.38, 2.942, z + 0.535, 1.515, 0.292);
    } else {
        buildCladding(builder, 0, z + 0.133, w, 2.318, 3.173, 0x5b_3d_30, 0.265, 0.89);
        panel(letters('ОВОЩИ   ФРУКТЫ'), cream, -0.568, 2.739, z + 0.216, 5.957, 0.52);
    }
};

export const registerMarketShops = (block, site) => {
    block(9170, buildSovetskaya35);
    block(9171, buildDiscountMarket);
    block(9174, mortadel);
    block(9219, mobile);

    for (const id of [9175, ...Object.values(cornerStalls)]) {
        block(id, row);
    }

    for (const kiosk of [pressKiosk, greengrocer]) {
        site(
            createSiteFrame(kiosk.x, kiosk.z, kiosk.a),
            b => stand(b, kiosk === pressKiosk),
            353,
            8,
        );
    }
};
