import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const BRICK = 0xda_92_67;
const BROWN = 0x54_39_31;
const IVORY = 0xef_ec_e2;
const SCARLET = 0xb9_31_2c;
const SLATE = 0x66_69_6b;

const buildBrickWing = (builder, w, d, n) => {
    const {box, matte, pose} = builder;
    box(matte, BRICK, 0, 2.92, 0, w - 0.081, 7.61, d - 0.081);

    for (const turn of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
        const side = Math.abs(turn) === Math.PI / 2;

        pose(0, 0, 0, turn, () => {
            const z = (side ? w : d) / 2;
            const width = side ? d : w;

            buildElevation(builder, {
                w: width,
                z,
                n: side ? Math.round(d / 3.2) : n,
                base: 0.28,
                h: 3.24,
                rows: 2,
                width: 1.53,
                height: 1.61,
                tile: wallFinish.brick,
                color: BRICK,
            });

            box(matte, BROWN, 0, 0.093, z, width, 0.69, 0.084);
        });
    }
};

const buildFrontGable = (builder, width, depth, peak) => {
    const half = width / 2;

    builder.pose(0, 0, 0, Math.PI / 2, () =>
        buildGabledRoof(builder, depth + 0.64, width + 0.68, 6.78, peak, BROWN, BROWN, false),
    );

    for (const s of [-1, 1]) {
        const z = s * (depth / 2 + 0.061);

        builder.skin(builder.matte, BROWN, [
            [
                [-half, 6.37, z],
                [0, 6.37, z],
                [half, 6.37, z],
            ],
            [
                [-half, 6.79, z],
                [0, peak, z],
                [half, 6.79, z],
            ],
        ]);
    }
};

const buildLobby = builder => {
    const {box, matte, metal, glass, lamp, light, level} = builder;
    box(matte, SLATE, 0, -0.02, 1.08, 6.64, 0.34, 2.21);

    buildShopBay(builder, 0, 2.13, 6.57, 0.145, 2.81, {
        n: 7,
        id: 5,
        door: 4,
        leaves: 2,
        frame: IVORY,
        depth: 1.754,
        sill: 0.078,
    });

    for (const side of [-1, 1]) {
        box(glass, 0x78_82_85, side * 3.24, 1.54, 1.078, 0.092, 2.77, 2.14);
        box(metal, IVORY, side * 3.28, 1.53, 1.12, 0.076, 2.91, 0.083);
        box(metal, IVORY, side * 3.28, 2.41, 1.12, 0.076, 0.085, 2.13);
    }

    box(matte, IVORY, 0, 3.05, 1.12, 6.72, 0.21, 2.44);
    box(metal, BROWN, 0, 3.27, 1.19, 6.99, 0.163, 2.62, 0, 0.089);
    box(lamp, light(0xff_eb_cd), 0, 2.94, 1.38, 1.59, 0.06, 0.258);
    level(167);
    box(matte, SCARLET, 0.06, 2.62, 2.247, 0.681, 0.36, 0.06);
    builder.panel(builder.letters('ВХОД'), IVORY, 0.06, 2.62, 2.291, 0.54, 0.164);
    level();
};

const buildForecourt = builder => {
    const {box, matte, metal, level, pose, drum} = builder;
    const concrete = 0xac_a3_92;
    box(metal, BROWN, -5.89, 0.84, -4.67, 3.26, 2.8, 0.18);
    box(matte, concrete, -16.88, 0.41, -1.48, 4.93, 3.9, 0.26);

    pose(-20.83, 0, 11.82, 0.113, () => {
        box(matte, concrete, 0, 0.41, 0, 0.24, 3.9, 26.95);

        for (let i = -4; i <= 4; i++) {
            box(matte, 0x9a_91_80, 0, 0.43, i * 3.28, 0.32, 4.06, 0.24);
        }

        box(matte, concrete, 0, 2.36, 0, 0.39, 0.091, 27.1);
    });

    level(195);
    box(metal, SLATE, 3.11, 0.86, 2.1, 0.078, 2.44, 0.078);

    pose(
        3.11,
        2.01,
        2.182,
        0,
        () => {
            drum(matte, SCARLET, 0, 0, 0, 0.356, 0.061, 0.356, 24);
            drum(matte, IVORY, 0, 0.035, 0, 0.302, 0.018, 0.302, 24);
        },
        1,
        Math.PI / 2,
    );

    builder.panel(builder.letters('СТОП'), BROWN, 3.11, 2.08, 2.232, 0.444, 0.123);
    box(matte, BROWN, 3.11, 1.984, 2.233, 0.53, 0.038, 0.016);
    level();
};

const buildGate = builder => {
    const {box, matte, metal, level, lamp, light} = builder;
    box(matte, BROWN, -3.88, 3.13, -4.92, 0.79, 7.04, 9.84);
    box(matte, BROWN, 0, 6.21, -4.92, 7.18, 1.16, 9.84);
    box(matte, BROWN, 4.187, 3.21, 0.054, 1.271, 6.72, 0.216);
    box(metal, 0xbd_b7_a9, 0, 5.34, -0.032, 7.12, 1.314, 0.18);
    box(lamp, light(0xff_eb_ce), 0, 5.603, -1.72, 2.34, 0.069, 0.29);
    buildForecourt(builder);
    builder.pose(2.667, 0, -4.92, 0, () => buildFrontGable(builder, 13.89, 9.84, 7.62));

    // поднятая роллета и опущенная стрела перед аркой
    box(metal, 0xe9_60_1e, -3.52, 0.54, 0.42, 0.34, 1.28, 0.48);
    box(metal, IVORY, 0, 0.977, 0.48, 7.08, 0.152, 0.087);

    for (let i = -4; i <= 4; i++) {
        box(matte, SCARLET, i * 0.786, 0.977, 0.48, 0.374, 0.154, 0.094);
    }

    buildChannelLetters(
        builder,
        'КОМПОЗИТ',
        3.02,
        6.858,
        0.142,
        3.94,
        0.434,
        IVORY,
        SCARLET,
        0.073,
    );

    for (let i = -2; i < 3; i++) {
        const y = 6.85 + i * 0.099;

        builder.line(
            matte,
            SCARLET,
            [
                [-0.18, y, 0.178],
                [0.27, y + 0.071, 0.178],
                [0.74, y, 0.178],
            ],
            0.068,
        );
    }

    level(204);

    for (let j = 0; j < 11; j++) {
        box(metal, 0x84_82_7c, 0, 4.76 + j * 0.111, 0.067, 6.98, 0.017, 0.021);
    }

    for (let i = 0; i < 12; i++) {
        box(metal, BROWN, 3.615 + i * 0.103, 3.23, 0.172, 0.034, 6.34, 0.049);
    }

    level();
};

export const buildKompozitEntrance = builder => {
    buildBrickWing(builder, 6.06, 9.84, 1);
    builder.pose(-6.58, 0, 4.92, 0, () => buildGate(builder));
    builder.pose(-0.04, builder.ground(0, 4.92), 4.92, 0, () => buildLobby(builder));
};

export const buildKompozitShop = builder => {
    const {box, matte, metal, panel, letters} = builder;
    buildBrickWing(builder, 6.93, 13.76, 2);
    buildFrontGable(builder, 6.93, 13.76, 7.38);
    const y = builder.ground(1.655, 6.88);
    box(matte, 0x94_66_53, 0, y + 0.026, 7.29, 6.24, 0.38, 0.93);
    box(matte, 0xa2_76_61, 0, y + 0.027, 7.899, 6.37, 0.167, 0.365);
    box(metal, 0x35_31_30, 1.66, y + 1.36, 6.973, 1.87, 2.39, 0.149);
    box(metal, IVORY, 1.12, y + 1.36, 7.072, 0.061, 0.49, 0.063);
    panel(letters('КАФЕ • ПИЦЦЕРИЯ'), IVORY, 0, 3.793, 6.997, 4.43, 0.29);
    panel(letters('ПРОДУКТЫ'), IVORY, 0, 3.35, 6.997, 3.77, 0.455);
};

export const buildKompozitWorkshop = builder => {
    const {box, metal, matte, glass, level} = builder;
    const concrete = 0xab_a9_9e;
    const seam = 0xd5_d1_c6;
    box(matte, concrete, 0, 8.53, 0, 49.94, 20.86, 19.44);
    box(metal, SLATE, 0, 19.013, 0, 50.33, 0.21, 19.83);

    for (const turn of [0, Math.PI, -Math.PI / 2, Math.PI / 2]) {
        builder.pose(0, 0, 0, turn, () => {
            const end = Math.abs(turn) === Math.PI / 2;
            const width = end ? 19.5 : 50;
            const z = end ? 25 : 9.75;
            const count = end ? 4 : 10;
            box(glass, 0x57_62_63, 0, 15.91, z, width, 1.49, 0.094);

            for (const y of [2.83, 6, 9.02, 12.02, 15.1, 16.696]) {
                box(matte, seam, 0, y, z, width, 0.137, 0.213);
            }

            for (let i = 0; i <= count; i++) {
                box(matte, seam, (i / count - 0.5) * width, 9.07, z, 0.167, 19.71, 0.201);
            }

            level(212);

            for (let i = 0; i < count * 5; i++) {
                box(
                    metal,
                    SLATE,
                    (i / (count * 5) - 0.5) * width,
                    15.91,
                    z + 0.05,
                    0.059,
                    1.53,
                    0.064,
                );
            }

            level();
        });
    }
};

export const buildKompozitParking = (builder, building) => {
    const {box, matte, metal, level} = builder;
    const {w, l} = building;
    const step = 3.03;
    const height = step * 7;
    const panel = 0xcd_cf_cc;
    box(matte, 0x39_37_36, 0, height / 2, 0, w - 4.17, height, l - 4.17);
    box(matte, 0xac_54_36, 0, 0.54, 0, w - 0.11, 4.88, l - 0.11);

    for (let i = 1; i <= 7; i++) {
        box(matte, 0x91_8c_85, 0, i * step, 0, w, 0.269, l);
    }

    for (const turn of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
        const end = Math.abs(turn) === Math.PI / 2;
        const width = end ? l : w;
        const z = (end ? w : l) / 2;
        const spans = end ? 3 : 8;

        builder.pose(0, 0, 0, turn, () => {
            for (let i = 1; i < 7; i++) {
                box(matte, panel, 0, i * step + 0.678, z, width, 1.48, 0.19);
            }

            for (let i = 0; i <= spans; i++) {
                const x = (i / spans - 0.5) * (width - 0.48);
                box(matte, 0xae_ac_a3, x, height / 2, z - 0.29, 0.496, height, 0.58);
                level(270);
                box(metal, SLATE, x, height / 2, z + 0.098, 0.055, height, 0.035);
                level();
            }

            box(matte, panel, 0, height + 0.13, z, width + 0.14, 0.67, 0.184);
            box(metal, SLATE, 0, height + 0.46, z, width + 0.26, 0.064, 0.264);
        });
    }
};
