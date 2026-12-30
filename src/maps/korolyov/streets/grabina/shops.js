import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShopShell,
    buildCladdingSheets,
    buildShutter,
    buildBladeSign,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {drawPyaterochkaLogo} from '../../../../city/shops/retail-logos.js';

const white = 0xec_eb_df;
const mist = 0x9c_a5_a6;
const iron = 0x34_36_3a;
const lead = 0x55_59_60;
const cobalt = 0x0c_50_ae;
const grey = 0x88_8d_90;
const red = 0xc3_1b_24;
const pine = 0x1c_94_40;
const leaf = 0x31_9c_20;
const lemon = 0xff_cf_00;
const coffee = 0x51_38_26;

const signs = [
    ['Пятёрочка', 'c21b24', 'fff9e9', '', 'bold 97px Arial', drawPyaterochkaLogo],
    'chizh',
    'ozon',
    ['Я  Маркет', 'db1d1b', 'fff9ed'],
    ['АПТЕКА', '0c50ae', 'fff9ff'],
    ['АПРЕЛЬ', '0d57aa', 'fff9ff', 'АПТЕКА'],
    ['КНИГИ', '125bb1', 'fffde1', 'КАНЦТОВАРЫ'],
    ['ДАЧНИК', 'ebefcf', '42a147', 'ВСЁ ДЛЯ САДА'],
    ['8—23', '198448', 'fffef1'],
    ['08—22', 'ffcf00', '282325'],
    ['ВВ', '1ca360', 'fffef4'],
    ['РЕМОНТ ОБУВИ', '094785', 'ede6bd', 'ИЗГОТОВЛЕНИЕ КЛЮЧЕЙ'],
    ['Avito', '155ca3', 'ffffff'],
    ['С 8:00 ДО 22:00', 'f9f4e9', 'b51b1d', 'ЕЖЕДНЕВНО'],
];

const cornice = (builder, l, r, top, color, z = 0.642, edge = lead, h = 1.137) => {
    const w = r - l,
        x = (l + r) * 0.5;

    builder.box(builder.metal, color, x, top - h * 0.5, z * 0.5 - 0.017, w, h, z + 0.024);
    builder.box(builder.metal, edge, x, top + 0.047, z * 0.5 - 0.011, w + 0.02, 0.087, z + 0.093);

    builder.box(
        builder.metal,
        edge,
        x,
        top - h - 0.035,
        z * 0.5 - 0.011,
        w + 0.017,
        0.078,
        z + 0.076,
    );

    builder.level(217);
    const n = Math.ceil(w / 1.49);

    for (let i = 1; i < n; i++) {
        builder.box(builder.metal, edge, l + (w * i) / n, top - h * 0.5, z, 0.012, h, 0.016);
    }

    builder.level();
};

const largeDoor = (builder, x, z, y, width, w, h, coat, sign, key) => {
    const {box, metal, lamp} = builder;

    for (const s of [-1, 1]) {
        box(metal, coat, x + s * (w - 0.181) * 0.5, y + h * 0.5, z + 0.152, 0.273, h, 0.366);
    }

    box(metal, coat, x, y + h - 0.124, z + 0.186, w, 0.331, 0.432);
    box(metal, coat, x, y + h - 0.436, z + 0.115, w - 0.317, 0.324, 0.255);

    buildShopBay(builder, x, z + 0.139, width, y + 0.077, h - 0.629, {
        id: 16,
        n: 2,
        door: 0,
        leaves: 2,
        frame: coat,
        transom: 2.141,
        sill: 0.027,
    });

    box(
        lamp,
        builder.light(0xff_e6_bc, 0.861),
        x,
        y + h - 0.302,
        z + 0.432,
        w - 0.422,
        0.043,
        0.071,
    );

    box(builder.concrete, lead, x, y + 0.002, z + 0.319, w + 0.115, 0.194, 0.725);
    sign(key, x, y + h - 0.422, z + 0.272, 1.128, 0.237, 0);
};

const pyaterka = (builder, i, w, y, top, sign) => {
    const {box, metal} = builder;
    const side = i === 3;
    const front = i === 2;
    const l = -w * 0.5;
    const r = w * 0.5;
    const h = top - 1.144;

    if (i === 5 || i === 6) {
        return;
    }

    buildCladdingSheets(builder, mist, 0, 0.053, w, y, h - y, 1.344, 1.173);

    if (side || front || i === 1) {
        let corniceDepth;

        if (side) {
            corniceDepth = 0.54;
        } else {
            corniceDepth = front ? 0.525 : 0;
        }

        cornice(builder, l - 0.54, r + corniceDepth, top, red, 0.535, 0x76_24_22);

        if (front) {
            sign(0, -0.485, top - 0.538, 0.617, 5.888, 1.008, 0.086);

            buildShopBay(builder, l + 6.84, 0.086, 6.531, y + 0.542, 2.104, {
                n: 5,
                id: 16,
                sill: 0.343,
                frame: lead,
                transom: 1.591,
            });

            for (let j = 0; j < 3; j++) {
                const d = 0.32 * j + 0.301;

                builder.rod(
                    metal,
                    white,
                    [-3.414 - d, top - 0.224, 0.632],
                    [-3.719 - d, top - 0.546, 0.632],
                    0.093,
                );

                builder.rod(
                    metal,
                    white,
                    [-3.414 - d, top - 0.871, 0.632],
                    [-3.719 - d, top - 0.546, 0.632],
                    0.093,
                );
            }
        }

        if (side) {
            const x = r - 2.782;
            largeDoor(builder, x, 0.076, y, 1.911, 2.373, h - y + 0.038, leaf, sign, 8);
            sign(0, x, top - 0.545, 0.63, 5.724, 1.038);
            buildShutter(builder, l + 3.551, 0.123, 1.261, y + 0.048, 2.257, lead);

            for (let j = 0; j < 3; j++) {
                box(metal, lead, l + 6.013 + j * 0.278, y + 0.275, 0.101, 0.117, 0.17, 0.078);
            }

            builder.pose(l + 0.927, 0, 0.439, 0.895, () => {
                box(builder.matte, 0xdb_da_d0, 0, y + 1.828, 0.018, 1.48, 4.369, 0.166);

                for (const v of [1.894, 3.073]) {
                    buildCondenser(builder, 0, y + v, 0.111, 1, 0.841);
                }
            });
        }

        if (i === 1) {
            sign(0, l + 4.296, top - 0.566, 0.606, 5.617, 1.008);
            buildShutter(builder, r - 3.675, 0.097, 3.127, y + 0.102, 2.681, grey, true);
            buildRainPipe(builder, r - 0.414, top, 0.656);
        }
    } else if (w > 6) {
        buildShutter(builder, 0, 0.074, 2.678, y + 0.211, 2.521, lead, true);
    }
};

const produce = (builder, i, w, y, top, sign) => {
    const {box, metal, matte} = builder;

    if (i === 5 || i === 6) {
        return;
    }

    const l = -w * 0.5;
    const r = w * 0.5;
    const h = top - 0.981;

    buildElevation(builder, {
        w,
        z: 0.051,
        base: y + 0.267,
        h: h - y - 0.266,
        n: 1,
        width: 0,
        color: i === 1 ? 0xc0_71_75 : 0x9e_a5_ae,
        tile: wallFinish.stack,
        kind: wallStyle.flat,
    });

    if (i === 2) {
        cornice(builder, l - 0.693, 1.182, top, mist, 0.723, lead, 0.982);
        cornice(builder, 1.186, r + 0.579, top, lemon, 0.723, lead, 0.982);

        buildChannelLetters(
            builder,
            'ВКУСВИЛЛ',
            l + 6.664,
            top - 0.483,
            0.733,
            4.211,
            0.487,
            pine,
            0x15_56_33,
            0.119,
            1.358,
        );

        sign(1, 8.323, top - 0.476, 0.802, 4.582, 0.841, 0.139);

        for (const [x, produceWidth, id] of [
            [-12.31, 2.672, 3],
            [-7.987, 2.491, 3],
            [-4.519, 1, 16],
            [5.542, 2.537, 17],
            [9.071, 2.639, 17],
            [12.68, 2.616, 17],
        ]) {
            buildShopBay(builder, x, 0.076, produceWidth, y + 0.621, 2.049, {
                n: produceWidth > 1 ? 3 : 1,
                id,
                sill: 0.115,
                transom: 1.708,
                frame: white,
            });

            box(metal, white, x, y + 0.688, 0.167, produceWidth + 0.132, 0.121, 0.297);
            box(metal, white, x, y + 2.768, 0.148, produceWidth + 0.206, 0.216, 0.247);

            if (x < -11) {
                for (let k = -1; k <= 1; k++) {
                    box(
                        matte,
                        k === 0 ? 0x4f_97_60 : 0x31_87_67,
                        x + k * 0.883,
                        y + 1.686,
                        0.093,
                        0.751,
                        1.725,
                        0.026,
                    );
                }
            }
        }

        buildCladdingSheets(builder, coffee, 0.061, 0.16, 6.422, y, h - y, 1.179, 0.855, iron);
        largeDoor(builder, -1.375, 0.178, y, 1.864, 2.495, h - y + 0.026, coffee, sign, 10);
        largeDoor(builder, 1.746, 0.164, y, 1.804, 2.187, h - y + 0.027, lemon, sign, 9);

        buildBladeSign(
            builder,
            -3.143,
            y + 2.472,
            0.231,
            0.566,
            0.566,
            pine,
            (buildBladeSignWidth, buildBladeSignHeight) =>
                sign(10, 0, 0, 0.007, buildBladeSignWidth, buildBladeSignHeight * 0.671, 0),
        );

        builder.level(169);

        for (let loopIndex = 0; loopIndex < 8; loopIndex++) {
            box(metal, iron, (loopIndex - 3.5) * 0.81, y + 0.211, 0.341, 0.036, 0.373, 0.04);
        }

        builder.level();
    } else if (i === 3) {
        cornice(builder, l - 0.37, r, top, mist, 0.688, lead, 0.982);

        for (let j = -1; j <= 1; j++) {
            buildShopBay(builder, j * 4.714, 0.077, 2.424, y + 0.7, 2.079, {
                n: 3,
                id: 3,
                frame: white,
            });
        }

        buildRainPipe(builder, l + 0.377, top, 0.79);
    } else if (i === 1) {
        cornice(builder, l, r + 0.351, top, grey, 0.596, lead, 0.941);

        for (const x of [-4.554, 2.133, 6.615]) {
            buildShopBay(builder, x, 0.078, 2.417, y + 0.67, 2.094, {n: 3, id: 17, frame: white});
        }

        buildShutter(builder, -1.136, 0.119, 1.786, y + 0.078, 2.582, 0xbf_ab_8e);
    } else if (i === 7) {
        buildCladdingSheets(builder, 0xba_af_a6, 0, 0.091, w, y, top - y);
        buildShutter(builder, -1.85, 0.137, 2.676, y + 0.047, 2.331, 0xc0_ad_8e, true);

        buildShopBay(builder, 1.746, 0.141, 3.587, y + 0.203, 2.439, {
            n: 3,
            id: 7,
            door: 0,
            frame: grey,
        });

        box(metal, iron, 1.713, y + 2.991, 0.622, 4.213, 0.162, 1.192);
        sign(7, 1.713, y + 2.795, 1.218, 3.291, 0.602);
    }
};

const master = (builder, i, w, y, top, sign) => {
    const {metal, box} = builder;

    const l = -w * 0.5,
        r = w * 0.5;

    if (i >= 4) {
        return;
    }

    cornice(builder, l - 0.563, r + 0.587, top, 0x12_65_b8, 0.617, 0x2d_41_61, 1.193);

    if (i === 0) {
        buildShutter(builder, 0, 0.087, 1.53, y + 0.281, 2.672, iron);
        return;
    }

    const n = Math.max(2, Math.round(w / 2.219));

    for (let j = 0; j < n; j++) {
        const dx = w / n,
            x = l + (j + 0.5) * dx;

        const corner = (i === 2 && j === 0) || (i === 3 && j === n - 1);

        const door =
            corner ||
            (i === 2 && (j === 0 || j === 3 || j === 8 || j === n - 1)) ||
            (i === 1 && j === n - 3);

        let selectedId;

        if (i === 1 || x > 4.5) {
            selectedId = 7;
        } else {
            selectedId = x > -5.3 ? 2 : 24;
        }

        buildShopBay(builder, x, 0.092, dx - 0.056, y + 0.075, 2.847, {
            n: 2,
            id: selectedId,
            sill: door ? 0.101 : 0.51,
            door: door ? 0 : -1,
            transom: 2.328,
            tint: 0x7d_84_8b,
            frame: corner ? white : cobalt,
        });

        if (corner) {
            sign(13, x, y + 2.592, 0.227, dx - 0.093, 0.361, 0);
        }

        if (door) {
            continue;
        }

        box(metal, cobalt, x, y + 0.35, 0.146, dx - 0.023, 0.54, 0.097);
        builder.level(167);

        for (let k = 0; k < 8; k++) {
            box(metal, iron, x + dx * (k / 8 - 0.5), y + 1.483, 0.219, 0.017, 1.796, 0.018);
        }

        for (let k = 0; k < 3; k++) {
            box(metal, iron, x, y + 0.801 + k * 0.755, 0.234, dx, 0.025, 0.037);
        }

        builder.level();
    }

    if (i === 2) {
        sign(3, l + 2.25, top - 0.654, 0.717, 4.427, 0.895);
        sign(4, -8.179, top - 0.642, 0.706, 3.56, 0.731);

        buildChannelLetters(
            builder,
            'АПРЕЛЬ',
            -3.433,
            top - 0.654,
            0.714,
            3.725,
            0.59,
            white,
            cobalt,
            0.104,
        );

        box(metal, cobalt, 1.526, y + 1.246, 0.367, 2.291, 2.482, 0.418);

        for (let loopIndex = 0; loopIndex < 11; loopIndex++) {
            box(
                metal,
                0x35_6c_b3,
                0.511 + loopIndex * 0.202,
                y + 1.274,
                0.596,
                0.019,
                2.373,
                0.088,
            );
        }

        for (let loopIndex = 0; loopIndex < 6; loopIndex++) {
            builder.rod(
                metal,
                mist,
                [0.537 + loopIndex * 0.387, y + 2.42, 0.524],
                [0.298 + loopIndex * 0.387, y + 2.939, 0.285],
                0.016,
            );
        }

        box(metal, 0x42_6c_af, 1.529, y + 2.433, 0.444, 2.446, 0.066, 0.542);
        builder.orb(builder.lamp, 0xb5_1c_58, -5.796, top - 0.65, 0.71, 0.358, 0.355, 0.053, 14);

        buildChannelLetters(
            builder,
            'А',
            -5.796,
            top - 0.644,
            0.768,
            0.402,
            0.427,
            white,
            cobalt,
            0.019,
        );

        for (const [j, g] of [...'МАСТЕР'].entries()) {
            buildChannelLetters(
                builder,
                g,
                3.787 + j * 0.915,
                top - 0.588,
                0.681,
                0.846,
                0.661,
                j % 2 ? white : 0xe3_2a_28,
                lead,
                0.118,
            );
        }

        sign(6, 10.675, top - 0.585, 0.725, 3.633, 0.818);
    } else if (i === 1) {
        sign(11, 2.578, top - 0.686, 0.733, 5.678, 0.914);
    } else if (i === 3) {
        sign(2, r - 2.441, top - 0.611, 0.738, 4.114, 0.918);
        sign(12, r - 6.546, top - 0.592, 0.704, 3.007, 0.706);
    }

    for (const v of [l + 0.08, r - 0.08]) {
        buildRainPipe(builder, v, top, 0.184);
    }
};

export const buildGrabinaShop = (builder, building) => {
    const sign = buildStoreStrips(builder, 'grabina-food', signs);
    let build;

    if (building.id === 2556) {
        build = pyaterka;
    } else {
        build = building.id === 2558 ? produce : master;
    }

    buildShopShell(
        builder,
        building,
        (i, w, y) => build(builder, i, w, y, building.height, sign),
        grey,
        lead,
    );
};
