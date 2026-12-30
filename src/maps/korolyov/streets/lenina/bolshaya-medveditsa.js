import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math,
    sides = [-1, 1];

const plaster = 0xe6_de_d0;
const pink = 0xad_58_40;
const iron = 0x59_43_42;
const slate = 0x67_59_55;
const pane = 0x94_b6_c1;
const trim = 0xf2_f2_ef;
const steel = 0x33_2f_2c;

const sheet = (builder, l, r, z, b, h, tint) => {
    buildElevation(builder, {
        w: r - l,
        n: 1,
        x: (l + r) * 0.5,
        z,
        base: b,
        h,
        rows: 1,
        width: 0,
        tile: wallFinish.squares,
        color: tint,
    });
};

const ribbonDoor = (builder, x, z) => {
    const {box, metal} = builder;

    buildShopBay(builder, x, z, 2.529, 0.278, 2.866, {
        frame: trim,
        sill: 0,
        n: 4,
        door: 1,
        leaves: 2,
        transom: 2.345,
        id: 2,
    });

    for (let j = 0; j < 3; j++) {
        box(
            builder.concrete,
            0xa7_a2_9a,
            x,
            0.231 - j * 0.119,
            z + 0.787 + 0.172 * j,
            3.102,
            0.171,
            1.341 + 0.335 * j,
        );
    }

    arch(builder, x, 2.951, z + 2.139, 1.514, 2.126, {
        rise: 0.719,
        width: 0.044,
        fill: 0,
        rim: steel,
        top: 0x9b_87_6d,
        flashing: 0.035,
    });

    for (const s of sides) {
        const a = x + s * 1.517;

        builder.line(
            metal,
            steel,
            [
                [a, 0.221, z + 0.18],
                [a, 2.957, z + 0.18],
                [a, 2.957, z + 2.186],
                [a, 0.084, z + 2.173],
            ],
            0.062,
            0.067,
        );

        builder.rod(metal, steel, [a, 2.268, z + 2.12], [a, 2.921, z + 0.917], 0.04);
        builder.rod(metal, steel, [a, 0.952, z + 0.053], [a, 0.984, z + 2.393], 0.052);
        builder.level(138);

        for (let i = 0; i < 6; i++) {
            box(metal, steel, a, 0.594, z + 0.236 + i * 0.356, 0.021, 0.807, 0.023);
        }

        builder.level();
    }
};

const front = builder => {
    const {box, matte, metal} = builder;
    sheet(builder, -13.935, 13.935, 0.092, 0, 8.981, pink);
    sheet(builder, -13.963, -6.962, 0.083, 1.227, 25.371, plaster);
    sheet(builder, -7.008, -1.201, 0.121, 0.011, 27.447, pink);

    buildElevation(builder, {
        x: 6.362,
        w: 15.129,
        n: 4,
        width: 1.817,
        z: 0.135,
        h: 3.027,
        base: 8.871,
        rows: 5,
        height: 1.684,
        color: plaster,
        tile: wallFinish.squares,
        kind: wallStyle.flat,
    });

    buildElevation(builder, {
        x: -10.094,
        w: 5.991,
        n: 1,
        width: 1.421,
        z: 0.161,
        h: 3.026,
        base: 4.876,
        rows: 7,
        height: 1.634,
        color: plaster,
        tile: wallFinish.squares,
        kind: wallStyle.flat,
    });

    buildShopBay(builder, 6.291, 0.279, 13.712, 0.332, 3.477, {
        sill: 0.269,
        frame: trim,
        n: 11,
        door: -1,
        transom: 2.561,
        id: 2,
    });

    buildGlassRibbon(
        builder,
        [
            [-0.419, 0.243],
            [12.962, 0.243],
        ],
        4.798,
        8.114,
        {n: 10, rows: 1, unit: 2, tint: pane, recess: 0.261, blue: true},
    );

    sheet(builder, -1.214, 13.973, 0.178, 23.993, 3.159, pink);

    buildGlassRibbon(
        builder,
        [
            [-0.544, 0.264],
            [13.124, 0.264],
        ],
        24.279,
        25.971,
        {n: 13, rows: 1, unit: 2, tint: 0x9a_ab_b8, blue: true, recess: 0},
    );

    buildGlassRibbon(
        builder,
        [
            [-4.438, 0.521],
            [-1.606, 0.521],
        ],
        0.313,
        27.561,
        {n: 3, rows: 9, h: 3.046, unit: 3, blue: true, tint: pane, recess: 0.111},
    );

    box(matte, 0x91_3e_32, -2.991, 13.609, 0.167, 3.077, 28.319, 0.389);
    box(metal, slate, -3.008, 27.882, 0.111, 3.244, 0.098, 1.248);
    box(matte, 0xa3_4b_38, -5.736, 14.08, 0.226, 2.411, 26.432, 0.498);

    for (let i = 0; i < 5; i++) {
        const y = 10.382 + 3.031 * i;
        box(matte, 0x97_80_74, -8.261, y - 0.722, 0.21, 2.167, 0.121, 0.176);

        for (let j = 0; j < 4; j++) {
            box(metal, iron, (j - 1.5) * 3.782 + 6.368, y - 0.868, 0.202, 1.948, 0.098, 0.159);
        }
    }

    buildChannelLetters(
        builder,
        'БОЛЬШАЯ  МЕДВЕДИЦА',
        6.311,
        26.752,
        0.323,
        14.412,
        1.036,
        trim,
        iron,
        0.112,
        1.245,
    );

    const letters = 'ОФИСНЫЙ ЦЕНТР';

    for (let i = 0; i < letters.length; i++) {
        if (letters[i] === ' ') {
            continue;
        }

        buildChannelLetters(
            builder,
            letters[i],
            -5.734,
            25.469 - i * 1.401,
            0.531,
            0.948,
            0.954,
            trim,
            iron,
            0.136,
            1.227,
        );
    }

    box(matte, 0xb0_55_49, 0, 4.443, 0.242, 27.864, 0.534, 0.183);

    for (const x of [-13.417, 13.584]) {
        box(metal, 0x8a_88_82, x, 6.48, 0.117, 0.088, 12.964, 0.121);
    }
};

const end = (builder, sign) => {
    sheet(builder, -7.037, 7.037, 0.137, 0, 27.143, pink);
    sheet(builder, -7.036, 0.679, 0.191, 8.47, 15.532, plaster);

    for (let i = 0; i < 5; i++) {
        sheet(builder, 3.202, 7.176, 0.287, 9.188 + i * 3.018, 1.837, plaster);
    }

    buildGlassRibbon(
        builder,
        [
            [1.524, 0.347],
            [2.774, 0.347],
        ],
        8.916,
        24.155,
        {n: 1, rows: 5, h: 3.047, blue: true, tint: pane, recess: 0.614},
    );

    buildGlassRibbon(
        builder,
        [
            [-6.056, 0.228],
            [-0.475, 0.228],
        ],
        24.567,
        25.931,
        {n: 3, rows: 1, unit: 2, tint: pane},
    );

    for (const [x, n, w] of [
        [-3.884, 5, 5.014],
        [1.591, 2, 2.006],
        [4.696, 2, 2.051],
    ]) {
        buildGlassRibbon(
            builder,
            [
                [x - w * 0.5, 0.402],
                [x + w * 0.5, 0.402],
            ],
            4.737,
            8.119,
            {n, rows: 1, unit: 2, tint: 0x91_b6_cb, blue: true, recess: 0.092},
        );
    }

    buildShopBay(builder, -3.587, 0.241, 5.742, 0.339, 3.468, {
        n: 5,
        frame: trim,
        door: -1,
        sill: 0.136,
        id: 2,
        transom: 2.534,
    });

    ribbonDoor(builder, 3.596, 0.252);
    sign(0, -3.653, 4.302, 0.479, 5.953, 0.731);
    sign(1, 3.583, 4.318, 0.473, 3.694, 0.701);
    addAddressPlate(builder, 'Ленина', '2Ж', 6.261, 3.288, 0.237);
    builder.box(builder.metal, 0xc0_ad_9a, 2.375, 13.204, 0.126, 0.14, 26.57, 0.097);
};

export const buildBolshayaMedveditsaOffice = (builder, building) => {
    const {box, matte, metal} = builder;
    const z = building.l * 0.5;
    const x = building.w * 0.5;
    const top = 27.168;
    const sign = buildStoreStrips(builder, 'big-dipper', ['cosmetic', 'redPharmacy']);
    box(matte, pink, 0, top * 0.5 - 0.349, 0, building.w, top + 0.696, building.l);
    builder.pose(0, 0, z, 0, () => front(builder));
    builder.pose(x, 0, 0, -PI * 0.5, () => end(builder, sign));

    for (const s of sides) {
        const a = s === 1 ? PI : PI * 0.5,
            w = s === 1 ? building.w : building.l;

        builder.pose(s === 1 ? 0 : -x, 0, s === 1 ? -z : 0, a, () => {
            buildElevation(builder, {
                w,
                n: s === 1 ? 6 : 3,
                z: 0.159,
                base: 4.145,
                h: 3.281,
                rows: 7,
                width: 1.668,
                height: 1.642,
                color: plaster,
                tile: wallFinish.squares,
            });

            sheet(builder, -w * 0.5, w * 0.5, 0.222, -0.926, 5.133, pink);

            if (s > 0) {
                ribbonDoor(builder, 4.619, 0.287);
            }

            for (let j = 0; j < 5; j++) {
                builder.box(
                    matte,
                    0xb6_65_4d,
                    -w * 0.37,
                    8.227 + j * 3.184,
                    0.216,
                    1.313,
                    3.156,
                    0.376,
                );
            }
        });
    }

    box(metal, 0x71_63_61, 0, top + 0.142, 0, building.w + 0.336, 0.284, building.l + 0.387);
    box(matte, 0x95_51_45, -3.951, top + 0.355, 0.83, 6.658, 1.033, 12.427);
    box(metal, 0x70_5e_59, -3.963, top + 0.923, 0.826, 6.947, 0.171, 12.58);

    for (let k = 0; k < 4; k++) {
        const u = -9.324 + k * 5.339;
        builder.drum(metal, 0x96_85_77, u, top + 0.879, -4.054, 0.321, 1.321, 0.376, 9);
    }
};

export const buildMedveditsaParkingGate = builder => {
    const {box, metal, matte} = builder;
    const y = builder.ground(28.249, -6.612);

    builder.pose(28.249, y, -6.612, 0, () => {
        box(matte, 0xe3_cf_a3, 0, 1.254, 0, 2.959, 2.876, 3.725);
        box(metal, 0x52_36_2a, 0, 2.755, 0, 3.118, 0.211, 3.855);

        for (const s of sides) {
            box(metal, 0x62_34_28, s * 1.484, 1.386, 0, 0.108, 2.796, 3.722);

            builder.pose(s * 1.538, 0, 0, -s * PI * 0.5, () => {
                buildGlassRibbon(
                    builder,
                    [
                        [-1.239, 0.051],
                        [1.231, 0.051],
                    ],
                    0.871,
                    2.431,
                    {n: 3, tint: 0xb8_ab_99, rows: 1, blue: true, unit: 2},
                );
            });
        }

        buildGlassRibbon(
            builder,
            [
                [-1.131, 1.925],
                [1.145, 1.925],
            ],
            0.913,
            2.418,
            {n: 3, rows: 1, tint: pane, blue: true, unit: 2},
        );

        box(metal, 0x54_44_3a, 0, 0.533, 1.882, 3.067, 0.109, 0.137);
    });

    const x = 33.697,
        z = -6.358;

    builder.pose(x, builder.ground(x, z), z, 0, () => {
        for (const s of sides) {
            box(metal, 0xf5_7b_33, s * 2.914, 0.526, 0, 0.389, 1.166, 0.413);
            box(metal, 0x44_30_20, s * 2.914, 1.095, 0, 0.46, 0.201, 0.445);
            box(builder.lamp, builder.light(0xff_69_29), s * 2.914, 1.256, 0, 0.119, 0.155, 0.132);
        }

        box(metal, trim, 0, 0.92, 0, 5.862, 0.093, 0.091);

        for (let k = -4; k <= 4; k++) {
            box(metal, 0xc2_3a_2d, 0.652 * k, 0.921, 0, 0.328, 0.096, 0.096);
        }
    });
};
