import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
    buildChainLetters,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {
    buildOuterLadder,
    rampFlight,
    tracedWalls,
} from '../../../buildings/facades/civic-facades.js';

const {PI} = Math;

const ivory = 0xe6_e1_d6,
    oxide = 0x8c_4c_48,
    steel = 0x77_75_72,
    tile = 0xe3_bd_89;

const floor = 2.272,
    orange = 0xf1_5f_1b;

const date = builder => {
    const stamp = builder.graphic(
        'rechnaya-tiled-date',
        1024,
        180,
        (ctx, w, h) => {
            ctx.fillStyle = '#aa4c28';

            const glyphs = [
                '00100011000010000100001000010000100',
                '11111100011000111111000010000111111',
                '11111100011000111111100011000111111',
                '11111000010000111111100001000011111',
            ];

            const line = (x, y, row, step, dy) => {
                for (let i = 0; i < row.length; i++) {
                    if (row[i] === '1') {
                        ctx.fillRect(x + step * i, y, step - 0.8, dy - 0.73);
                    }
                }
            };

            for (const [i, s] of glyphs.entries()) {
                for (let j = 0; j < 7; j++) {
                    line(8 + i * 114, (j * h) / 7, s.slice(j * 5, j * 5 + 5), 17, h / 7);
                }
            }

            for (const [k, s] of [
                '11110100001000010000',
                '11111100011000111111',
                '01110010100101011111',
                '00000000000000000100',
            ].entries()) {
                for (let j = 0; j < 4; j++) {
                    line(633 + k * 102, 66 + j * 24, s.slice(j * 5, j * 5 + 5), 15, 24);
                }
            }

            for (const x of [837, 897]) {
                ctx.fillRect(x, 161, 13, 16);
            }
        },
        true,
    );

    builder.panel(stamp, 0xff_ff_ff, -3.328, 7.708, 0.094, 15.718, 2.066);
};

const band = (builder, w, front) => {
    const {box, metal} = builder;
    box(metal, orange, 0, 5.396, 0.606, w + 1.273, 1.323, 1.399);
    builder.level(287);

    for (let i = 0; i < 9; i++) {
        box(metal, 0xd9_47_13, 0, 4.797 + i * 0.148, 1.306, w + 1.279, 0.028, 0.036);
    }

    if (front) {
        box(metal, ivory, -5.911, 5.392, 1.326, 5.891, 1.307, 0.056);
        buildChainLetters(builder, 'dixy', -5.828, 5.397, 1.418, 5.244, 1.057);
    } else {
        buildChainLetters(builder, 'dixy', -8.624, 5.367, 1.337, 4.664, 0.985, 'ffffff');
    }

    builder.level();
};

const terrace = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x71_4e_47, -7.21, 0.727, 1.515, 10.336, 2.981, 3.075);
    box(metal, steel, -7.194, floor - 0.094, 1.602, 10.671, 0.183, 3.342);

    for (let i = -2; i <= 2; i++) {
        const x = -7.19 + i * 2.087;
        box(metal, oxide, x, floor + 0.55, 3.249, 1.746, 0.891, 0.046);

        for (const s of [-1, 1]) {
            box(metal, steel, x + s * 0.949, floor + 0.57, 3.264, 0.038, 1.153, 0.043);
        }
    }

    box(metal, steel, -7.191, floor + 1.151, 3.264, 10.462, 0.049, 0.052);
};

const south = (builder, w) => {
    const {box, metal, glass} = builder;
    band(builder, w, false);
    terrace(builder);

    for (const x of [-0.86, 1.51, 6.021, 8.35]) {
        box(metal, ivory, x, 3.652, 0.071, 1.79, 1.977, 0.114);
        box(glass, 0xa9_bb_c0, x, 3.486, 0.14, 1.663, 1.503, 0.047);
        box(metal, 0xad_46_32, x, 4.234, 0.151, 1.663, 0.59, 0.057);
    }

    for (const x of [-7.92, -4.691]) {
        buildAirConditioner(builder, x, 4.115, 0.104);
    }

    addAddressPlate(builder, 'Советская', '3А', -10.007, 4.364, 0.127);
    buildShopBay(builder, 4.092, 0.094, 2.892, -0.152, 2.329, {n: 3, door: 1, frame: ivory});
    box(metal, 0x67_46_3b, 4.092, 2.273, 0.762, 3.468, 0.193, 1.684, 0, 0.114);

    builder.pose(0, 0, -0.066, 0, () => {
        buildElevation(builder, {
            x: -3.342,
            z: 0.034,
            w: 16.094,
            h: 3.362,
            base: 5.941,
            tile: wallFinish.tile,
            width: 0,
            height: 0,
            color: tile,
        });

        box(builder.matte, tile, -3.342, 7.546, -7.207, 16.094, 3.523, 14.365);
        box(metal, steel, -3.343, 9.313, -7.207, 16.353, 0.163, 14.703);
        date(builder);
        box(metal, ivory, -2.712, 7.088, 0.119, 1.627, 2.276, 0.154);
        box(glass, 0x91_a7_af, -2.714, 7.13, 0.207, 1.457, 2.142, 0.052);
        box(metal, ivory, -3.073, 7.13, 0.263, 0.062, 2.186, 0.06);
        buildOuterLadder(builder, 1.577, 0.357, 9.379);
    });
};

const access = (builder, w) => {
    const {box, metal, concrete, matte} = builder;
    band(builder, w, true);

    buildShopBay(builder, -6.289, 0.098, 4.962, floor, 2.47, {
        door: 1,
        n: 5,
        frame: ivory,
        leaves: 1,
        sill: 0.087,
    });

    box(metal, orange, -5.214, 3.378, 0.304, 1.751, 2.218, 0.12);

    for (const s of [-1, 1]) {
        box(builder.glass, 0x65_72_7c, -5.215 + s * 0.418, 3.569, 0.373, 0.421, 0.757, 0.059);
        box(metal, steel, -5.214 + s * 0.074, 3.295, 0.403, 0.04, 0.976, 0.059);
    }

    box(metal, ivory, -5.436, 4.556, 0.609, 2.989, 0.111, 1.194);

    for (let i = 0; i < 3; i++) {
        const x = -1.477 + i * 4.141;

        buildShopBay(builder, x, 0.09, 3.991, floor, 2.447, {
            n: 4,
            frame: ivory,
            id: 17,
            sill: 0.45,
            transom: 1.955,
        });

        box(matte, 0xab_44_3a, x, 4.476, 0.134, 3.893, 0.428, 0.053);
    }

    buildStoop(builder, -6.021, 0.054, 5.854, floor, 11, 0.17, 1.743, 'left');
    box(concrete, steel, -6.079, 1.354, 1.212, 6.253, 1.793, 2.311);
    rampFlight(builder, -3.119, floor, 1.073, 9.735, 0.912, 1.381, -PI / 2);
    box(concrete, steel, 7.513, 1.229, 1.952, 1.858, 0.242, 3.165);
    rampFlight(builder, 6.691, floor - 0.921, 2.901, 9.44, 0.875, 1.351, PI / 2);

    for (let i = 0; i <= 6; i++) {
        const x = -2.83 + i * 1.791;
        const h = 1.966 - i * 0.164;
        box(metal, steel, x, h / 2, 1.024, 0.095, h, 0.134);
        box(metal, steel, x, (1.104 - h * 0.407) / 2, 2.859, 0.103, 1.6 - h * 0.427, 0.105);
    }

    for (let i = 0; i < 4; i++) {
        box(metal, steel, 8.37, 1.277 + i * 0.33, 1.956, 0.054, 0.05, 3.233);
    }

    for (const z of [0.388, 1.997, 3.494]) {
        box(metal, steel, 8.378, 1.593, z, 0.049, 1.278, 0.053);
    }
};

export const buildDixy = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, 5.761, tile, (i, w) => {
        buildElevation(builder, {
            z: 0.021,
            w,
            h: 6.143,
            base: -0.392,
            width: 0,
            height: 0,
            color: tile,
            tile: wallFinish.tile,
        });

        if (i === 9) {
            south(builder, w);
        }

        if (i === 0) {
            access(builder, w);
        }

        if (i === 2 || i === 4) {
            const x = i === 4 ? -3.288 : 0;
            const y = i === 4 ? 0.395 : 0.631;
            const length = i === 4 ? 24.739 : w;
            box(builder.matte, tile, x, 7.352, -0.133, length, 3.729, 0.302);

            buildElevation(builder, {
                x,
                w: length,
                z: 0.047,
                base: y,
                h: 2.923,
                n: 7,
                rows: 3,
                width: 1.898,
                height: 1.593,
                color: tile,
                tile: wallFinish.tile,
            });

            for (const h of [3.39, 6.332]) {
                box(metal, 0x84_3d_47, x, h + 0.239, 0.642, length, 0.872, 0.176);
                box(builder.concrete, steel, x, h - 0.248, 0.367, length, 0.133, 0.993);

                for (let j = -3; j <= 3; j++) {
                    box(
                        builder.matte,
                        tile,
                        x + (j * length) / 7 - 1.534,
                        h + 1.323,
                        0.307,
                        0.181,
                        2.949,
                        0.62,
                    );
                }
            }
        }

        if (i === 3) {
            box(builder.matte, tile, 0, 7.303, -0.237, w, 3.817, 0.537);
            box(metal, steel, 0, 9.236, -13.968, w + 0.371, 0.272, 28.17);

            buildElevation(builder, {
                w,
                z: 0.067,
                base: 0.664,
                h: 2.786,
                n: 4,
                rows: 3,
                color: tile,
                tile: wallFinish.tile,
            });
        }
    });
};
