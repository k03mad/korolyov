import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {casements, buildOuterLadder} from '../../buildings/facades/civic-facades.js';
import {buildShopEntranceSteps} from '../../buildings/shops/storefronts.js';
import {buildStairwellEntryDoor} from '../kominterna/shops.js';

const {PI} = Math,
    sides = [-1, 1];

const whiteStrip = 0xe9_e9_e9;
const blue = 0x18_70_a3;
const ivory = 0xe6_e1_d7;
const iron = 0x52_55_58;
const grey = 0x91_93_92;
const wheat = 0xe6_cc_98;
const pale = 0xe3_dc_c9;
const wall = 0xc6_bb_aa;

const cornerOffice = (builder, w) => {
    const x = 0.414;
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'tsio6', [
        ['ЕДИНАЯ   РОССИЯ', '0b77ac', 'ffffff', '', '900 87px Arial'],
    ]);

    buildElevation(builder, {
        w,
        z: 0.094,
        width: 0,
        h: 4.877,
        color: pale,
        tile: wallFinish.render,
    });

    box(matte, 0x71_4e_47, 0, -0.191, 0.094, w, 1.441, 0.104);

    for (const u of [-7.812, -5.399, -2.945]) {
        buildShopBay(builder, u, 0.134, 1.416, 0.677, 2.511, {
            n: 2,
            id: 5,
            frame: ivory,
            sill: 0.754,
            transom: 2.144,
        });

        builder.level(132);

        for (let i = 0; i < 8; i++) {
            box(metal, iron, u + (i - 3.5) * 0.167, 2.326, 0.29, 0.018, 1.721, 0.024);
        }

        builder.level();
    }

    buildShopBay(builder, x, 0.166, 2.033, 0.879, 2.31, {
        door: 0,
        n: 2,
        id: 25,
        leaves: 2,
        frame: ivory,
        sill: 0.023,
    });

    for (const s of sides) {
        box(metal, blue, x + s * 0.493, 1.153, 0.379, 0.744, 0.201, 0.039);
        box(metal, blue, x + s * 1.686, 2.64, 0.18, 0.574, 0.413, 0.073);
    }

    buildShopEntranceSteps(builder, x, 0.914, 3.319, 0.916, 5, {guard: true, porch: 1.877});

    builder.pose(x - 1.045, 0.884, 1.992, 0, () => {
        const len = 6.733;
        box(builder.concrete, grey, -0.978, -0.573, len * 0.5, 1.395, 0.247, len + 0.079, 0, 0.131);
        box(builder.concrete, grey, -0.978, -0.349, -0.709, 1.416, 0.615, 1.646);

        for (const s of sides) {
            const u = -0.978 + s * 0.682;

            for (const y of [0.643, 0.926]) {
                builder.line(
                    metal,
                    grey,
                    [
                        [u, y, -1.481],
                        [u, y, 0],
                        [u, y - 0.878, len],
                        [u, y - 0.961, len + 0.226],
                    ],
                    0.05,
                    0.048,
                    6,
                );
            }

            for (let j = 0; j <= 4; j++) {
                box(metal, grey, u, 0.439 - 0.221 * j, len * j * 0.25, 0.052, 1.027, 0.055);
            }
        }
    });

    for (const s of sides) {
        box(metal, iron, x + s * 0.932, 4.421, 0.977, 1.986, 0.092, 2.226, 0, 0, -s * 0.241);
        box(metal, iron, x + s * 1.789, 2.623, 1.913, 0.075, 3.419, 0.071);
    }

    box(metal, blue, x, 4.04, 1.992, 3.644, 0.563, 0.128);

    builder.skin(matte, blue, [
        [
            [x - 1.854, 4.156, 2.076],
            [x + 1.853, 4.156, 2.076],
        ],
        [
            [x, 4.608, 2.076],
            [x + 0.013, 4.608, 2.076],
        ],
    ]);

    signs(0, x, 4.032, 2.115, 3.689, 0.522);

    for (const [j, col] of [0xff_ff_ff, 0x23_62_ad, 0xe0_31_30].entries()) {
        box(matte, col, x, 4.477 - j * 0.058, 2.112, 0.488, 0.052, 0.026, 0, 0, 0.117);
    }

    for (const u of [-7.966, 6.884]) {
        buildRainPipe(builder, u, 4.75, 0.19, 0.202);
    }
};

export const buildTsiolkovskogo6 = builder => {
    const main = [
        [-16.784, 5.291],
        [-1.353, 5.286],
        [-1.41, -15.384],
        [10.632, -15.407],
        [10.663, 4.964],
        [34.149, 4.968],
        [34.136, 15.407],
        [-16.731, 15.407],
    ];

    buildArcadeShell(builder, main, 7.151, wheat, (i, w) => {
        const tint = i === 6 || i === 5 ? wheat : wall;
        const n = i === 6 ? 17 : Math.round(w / 3.139);

        casements(builder, 0, 0.131, w, 2, {
            n,
            tint,
            base: 0.452,
            h: 3.148,
            width: 1.691,
            height: 1.84,
            cap: 0.408,
            tile: i === 6 ? wallFinish.render : wallFinish.flaking,
            kind: wallStyle.transom,
            seed: i * 0.171,
            plinth: 0xa6_9d_91,
        });

        builder.box(builder.matte, pale, 0, 6.963, 0.132, w + 0.08, 0.319, 0.376);
        builder.box(builder.metal, iron, 0, 7.232, 0.189, w + 0.167, 0.156, 0.405);
        builder.box(builder.metal, grey, 0, 7.617, -0.223, w + 0.069, 0.744, 0.122);

        if (i === 2 || i === 0 || i === 4) {
            buildStairwellEntryDoor(builder, i === 4 ? -1.814 : 0, 0.246, 0.406, 0x6a_48_3d);
            buildRainPipe(builder, w * 0.5 - 0.336, 7.264, 0.267, 0.304);
        }

        if (i === 5) {
            buildOuterLadder(builder, -3.845, 0.129, 7.341);
        }

        if (i === 6) {
            addAddressPlate(builder, 'ЦИОЛКОВСКОГО', '6/12', w * 0.5 - 1.918, 3.513, 0.261);
        }
    });

    // the entrance on Kalinina is in a lower, white-plastered wing
    buildArcadeShell(
        builder,
        [
            [-34.146, -3.86],
            [-16.771, -3.835],
            [-16.634, 15.408],
            [-34.111, 15.407],
        ],
        4.921,
        pale,
        (i, w) => {
            if (i === 3) {
                cornerOffice(builder, w);
            } else {
                casements(builder, 0, 0.133, w, 1, {
                    n: 5,
                    tint: pale,
                    base: 0.607,
                    h: 3.657,
                    width: i === 1 ? 0 : 1.679,
                    height: 1.723,
                    tile: wallFinish.render,
                    kind: wallStyle.transom,
                    plinth: 0x73_53_4d,
                    cap: 0.667,
                });
            }

            builder.box(builder.metal, grey, 0, 4.972, 0.122, w + 0.096, 0.128, 0.378);
        },
    );

    for (const x of [-10.667, 3.26, 16.104, 25.684]) {
        builder.box(builder.matte, wall, x, 7.487, 9.342, 1.534, 0.789, 0.891);
        builder.box(builder.metal, iron, x, 7.933, 9.341, 1.707, 0.117, 1.033);
    }

    builder.pose(-30.873, builder.ground(-30.873, -15.886), -15.886, PI, () => {
        builder.drum(builder.metal, grey, 0, 1.441, 0, 0.042, 3.166, 0.036, 7);
        builder.box(builder.metal, whiteStrip, 0, 2.553, 0, 0.711, 0.746, 0.058);
        builder.box(builder.metal, 0x24_71_b9, 0, 2.556, 0.029, 0.663, 0.709, 0.043);
        builder.panel(builder.letters('P'), 0xff_ff_ff, 0, 2.563, 0.06, 0.346, 0.468);
    });
};

const powerHouse = builder => {
    const {metal, box} = builder;
    const powerHousePale = 0xc1_cf_b9;
    box(builder.matte, powerHousePale, 0, 1.871, 0, 6.372, 5.139, 4.196);

    for (const x of [-1.57, 1.557]) {
        box(metal, 0x9a_3e_43, x, 1.94, 2.183, 2.489, 3.918, 0.083);
        box(metal, 0x80_36_38, x, 3.496, 2.26, 2.203, 0.629, 0.081);

        for (let i = 0; i < 7; i++) {
            box(metal, 0x71_30_33, x, 3.232 + i * 0.084, 2.31, 2.068, 0.022, 0.03);
        }

        box(metal, 0xf6_d4_45, x, 1.619, 2.27, 0.218, 0.193, 0.026, 0, 0, 0.75);

        for (const d of sides) {
            box(metal, grey, x + d * 0.206, 1.252, 2.241, 0.034, 0.316, 0.044);
        }
    }

    box(metal, grey, 0, 4.498, 0, 6.58, 0.161, 4.371);
};

export const buildKalinina6gServiceHall = (builder, building) => {
    const {w} = building,
        d = building.l;

    const {box, metal, matte} = builder;

    buildArcadeShell(
        builder,
        [
            [-w * 0.5, -d * 0.5],
            [w * 0.5, -d * 0.5],
            [w * 0.5, d * 0.5],
            [-w * 0.5, d * 0.5],
        ],
        5.654,
        wall,
        (i, width) => {
            buildElevation(builder, {
                z: 0.106,
                w: width,
                base: 1.905,
                h: 3.724,
                tile: wallFinish.silicate,
                width: 0,
                color: 0xdf_d5_c3,
            });

            buildElevation(builder, {
                z: 0.111,
                w: width,
                base: -0.679,
                h: 2.591,
                tile: wallFinish.whitewash,
                width: 0,
                color: whiteStrip,
            });

            const n = i % 2 ? 2 : 4;

            for (let j = 0; j <= n; j++) {
                box(matte, 0xcc_bf_aa, (j / n - 0.5) * width, 2.408, 0.152, 0.338, 6.183, 0.322);
            }

            box(metal, 0x80_79_6c, 0, 5.641, 0.169, width + 0.372, 0.188, 0.488);

            if (i === 2) {
                box(metal, 0xe2_df_d8, -2.131, 1.635, 0.223, 3.242, 3.21, 0.153);
                box(metal, 0xb7_b8_b2, -2.146, 1.577, 0.312, 0.057, 3.166, 0.062);
                box(metal, iron, -2.83, 2.262, 0.316, 0.609, 0.376, 0.036);
                addAddressPlate(builder, 'КАЛИНИНА', '6Г', -5.181, 3.049, 0.359);
            }

            if (i === 3) {
                buildStairwellEntryDoor(builder, 1.278, 0.281, 0.151, grey, false);
            }
        },
    );

    builder.pose(13.104, builder.ground(13.104, 1.391), 1.391, PI * 0.5, () => powerHouse(builder));
};
