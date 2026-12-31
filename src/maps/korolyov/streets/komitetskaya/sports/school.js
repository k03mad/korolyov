import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildShopRails} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildBicycle} from '../../../../../traffic/cyclists/bicycle.js';

const brick = 0xe1_b9_76;
const plinth = 0x65_50_41;
const trim = 0xe7_e5_d9;
const zinc = 0x83_88_84;
const steel = 0x5d_60_5e;
const clay = 0xbc_63_3a;
const half = Math.PI * 0.5;

const door = (builder, x, y, z, w = 1.177, tint = 0x53_3d_32) => {
    const {box, metal} = builder;
    box(metal, 0x45_3a_31, x, y + 1.123, z, w + 0.132, 2.254, 0.119);
    box(metal, tint, x, y + 1.098, z + 0.073, w, 2.197, 0.06);
    builder.level(125);
    box(metal, zinc, x + w * 0.39, y + 0.982, z + 0.126, 0.034, 0.337, 0.064);
    box(metal, trim, x, y + 2.555, z + 0.041, 0.265, 0.133, 0.123);
    builder.level();
};

const windowWithBars = (builder, x, y, w, h) => {
    buildCountryWindow(builder, x, y, 0.069, w, h, trim);

    if (y > 4) {
        return;
    }

    const {box, metal, level} = builder;
    level(142);

    for (let i = -5; i <= 5; i++) {
        box(metal, steel, x + (i * w) / 10, y, 0.243, 0.021, h + 0.122, 0.024);
    }

    for (const s of [-1, 1]) {
        box(metal, steel, x, y + s * h * 0.416, 0.246, w + 0.12, 0.029, 0.035);
    }

    level();
};

const schoolWall = (builder, w, h) => {
    const {box, matte} = builder;

    buildElevation(builder, {
        w,
        z: 0.022,
        base: 0.727,
        h: h - 0.732,
        width: 0,
        height: 0,
        tile: wallFinish.whiteBrick,
        color: brick,
    });

    box(matte, plinth, 0, -0.223, 0.022, w, 1.909, 0.06);
    box(matte, trim, 0, 0.737, 0.061, w + 0.053, 0.061, 0.092);
};

const fireEscape = (builder, x) => {
    const {level, metal, box} = builder;
    const rail = 0x8e_4d_3a;
    const y = 4.001;
    door(builder, x, y, 0.067, 1.103, 0x8a_45_33);
    box(metal, rail, x, y - 0.067, 0.755, 1.62, 0.128, 1.485);
    buildShopRails(builder, x - 0.773, x + 0.773, y, y, 1.456, rail, 2);
    buildShopRails(builder, x - 6.144, x - 0.81, -0.111, y, 1.456, rail, 6);
    buildShopRails(builder, x - 6.144, x - 0.81, -0.111, y, 0.315, rail, 6);

    for (const v of [0.312, 1.456]) {
        box(metal, rail, x + 0.751, 1.744, v, 0.094, 4.527, 0.094);
        builder.rod(metal, rail, [x - 6.217, -0.273, v], [x - 0.754, y - 0.108, v], 0.132);
    }

    level(201);

    for (let i = 0; i < 20; i++) {
        box(
            metal,
            0xa0_75_61,
            x - 0.955 - 0.267 * i,
            y - 0.203 - i * 0.206,
            0.857,
            0.288,
            0.062,
            1.218,
        );
    }

    level();
};

// the gymnasium roof steps up above the two storeys facing Komitetskaya
export const buildOldSchool = builder => {
    const {box, matte, metal, pose, level} = builder;

    for (const [x, z, w, d, h] of [
        [-14.894, 0.807, 24.357, 16.793, 7.807],
        [12.041, 0, 29.598, 18.596, 9.429],
    ]) {
        const west = x < 0;
        box(matte, brick, x, h / 2 - 0.348, z, w, h + 0.677, d);
        box(metal, zinc, x, h + 0.046, z, w + 0.281, 0.173, d + 0.258);

        for (const s of [-1, 1]) {
            pose(x, 0, z + (s * d) / 2, s === 1 ? 0 : Math.PI, () => {
                schoolWall(builder, w, h);

                if (west) {
                    for (let i = 0; i < 7; i++) {
                        const u = (i - 3) * 3.392;
                        const front = s > 0;

                        if (i !== 1 || front) {
                            windowWithBars(builder, u, 5.683, 1.739, 1.982);
                        }

                        if (i !== 1 || !front) {
                            windowWithBars(builder, u, 2.128, 1.729, 1.874);
                        }
                    }

                    if (s === 1) {
                        door(builder, -6.784, 0.426, 0.103, 1.512);
                        buildStoop(builder, -6.784, 0, 2.873, 0.425, 3, 0.154, 1.324);
                        box(metal, steel, -6.784, 3.126, 0.827, 3.069, 0.126, 1.743, 0, 0.068);
                    } else {
                        fireEscape(builder, -6.784);
                    }
                } else {
                    for (let i = -4; i <= 4; i++) {
                        windowWithBars(builder, i * 3.114, 6.102, 2.081, 3.015);
                    }
                }

                for (const u of [-1, 1]) {
                    buildRainPipe(builder, u * (w / 2 - 0.579), h, 0.18, -0.286);
                }
            });

            if (west === s < 0) {
                pose(x + (s * w) / 2, 0, z, -s * half, () => {
                    schoolWall(builder, d, h);

                    if (west) {
                        const u = -1.649;
                        door(builder, u, 0.233, 0.131);
                        buildStoop(builder, u, 0.023, 1.823, 0.233, 1, 0.166, 1.024);
                        box(metal, steel, u, 3.061, 0.638, 2.822, 0.087, 1.298, 0, 0.064);
                        windowWithBars(builder, u, 5.694, 2.159, 2.111);
                    } else {
                        door(builder, 1.746, -0.312, 0.113, 1.543);
                        buildStoop(builder, 1.746, 0, 2.141, -0.314, 2, 0.128, 0.86);
                    }
                });
            }
        }

        level(370);

        for (let i = -6; i <= 6; i++) {
            box(metal, 0x74_7d_79, x + (i * w) / 13, h + 0.146, z, 0.058, 0.068, d + 0.204);
        }

        for (const i of [-1, 1]) {
            box(matte, 0x8f_91_88, x + i * w * 0.314, h + 0.408, z - 0.714, 0.726, 0.633, 0.898);
            box(metal, steel, x + i * w * 0.314, h + 0.78, z - 0.714, 0.887, 0.111, 1.113);
        }

        level();
    }
};

const battens = (builder, w, h) => {
    const {box, metal, level} = builder;
    level(243);
    const n = Math.ceil(w / 2.336);

    for (let i = 1; i < n; i++) {
        box(metal, 0x82_44_2a, w * (i / n - 0.5), h * 0.5, 0.014, 0.037, h, 0.043);
    }

    for (let i = 1; i < h / 0.183; i++) {
        box(metal, 0xa1_50_30, 0, i * 0.183, 0.018, w, 0.018, 0.032);
    }

    level();
};

export const buildBoxingHall = (builder, b) => {
    const {box, matte, metal, pose, level} = builder;
    const z = b.l / 2;
    box(matte, clay, 0, 1.867, 0, b.w, 4.752, b.l);
    box(matte, 0xb5_ae_9a, 0, -0.206, 0, b.w + 0.099, 0.712, b.l + 0.139);
    box(metal, zinc, 0, 4.251, 0, b.w + 0.226, 0.148, b.l + 0.285);

    for (const s of [-1, 1]) {
        pose(0, 0, s * z, s > 0 ? 0 : Math.PI, () => {
            battens(builder, b.w, 4.244);

            for (const x of [-10.636, -7.391, -5.431, -2.116, -0.118, 2.884, 4.833]) {
                buildCountryWindow(builder, x, 1.882, 0.089, 1.296, 2.232, trim);
                box(metal, trim, x, 3.166, 0.212, 1.656, 0.17, 0.265);
            }

            if (s > 0) {
                buildChannelLetters(
                    builder,
                    'ЗАЛ БОКСА',
                    -1.482,
                    3.738,
                    0.128,
                    5.785,
                    0.704,
                    0x19_32_63,
                    0x19_24_42,
                    0.077,
                    1.423,
                    false,
                );
            } else {
                door(builder, 9.467, 0.135, 0.087);
            }
        });

        pose(s * b.w * 0.5, 0, 0, -s * half, () => battens(builder, b.l, 4.249));
    }

    box(matte, clay, 9.1, 1.385, 7.111, 6.32, 3.43, 3.11);
    box(metal, 0x87_4a_37, 9.1, 3.186, 7.126, 6.683, 0.169, 3.497, 0, 0.105);

    pose(9.1, 0, 8.666, 0, () => {
        battens(builder, 6.32, 3.014);
        box(matte, 0xca_c0_a5, 0, 0.112, 0, 6.377, 0.168, 0.104);
        door(builder, -2.316, 0.127, 0.08, 0.947, 0x73_63_5b);
    });

    box(matte, clay, -13.617, 1.467, 2.106, 2.756, 3.766, 4.717);
    box(metal, 0x8c_42_36, -13.617, 3.42, 2.106, 2.946, 0.22, 4.96);
    level(163);

    pose(
        3.267,
        0.03,
        6.029,
        0.084,
        () => buildBicycle(builder, metal, 0xd4_8a_2d, false, true),
        0.805,
    );

    builder.drum(metal, 0x26_72_70, 5.522, 0.327, 7.224, 0.241, 0.668, 0.303, 8);
    level();
};
