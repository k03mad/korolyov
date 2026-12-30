import {
    buildBalconies,
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, casements, buildOuterLadder} from '../../buildings/facades/civic-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe6_d6_b7;
const milk = 0xe7_e6_df;
const wine = 0x93_2b_30;
const brown = 0x59_3a_32;
const grey = 0x95_95_94;
const black = 0x28_27_2a;

export const buildStairwellEntryDoor = (
    builder,
    x,
    z = 0.184,
    lip = 0.331,
    tint = wine,
    canopy = true,
) => {
    const {box, metal} = builder;

    if (canopy) {
        box(metal, tint, x, lip + 2.416, z + 0.637, 2.184, 0.114, 1.788, 0, 0.191);

        for (const s of sides) {
            const u = x + s * 0.884;
            builder.rod(metal, brown, [u, lip + 1.619, z], [u, lip + 2.205, z + 1.267], 0.059);
        }
    }

    box(metal, tint, x, lip + 1.129, z, 1.721, 2.289, 0.174);
    box(metal, 0x52_29_24, x, lip + 1.128, z + 0.093, 0.03, 2.151, 0.034);
    box(metal, grey, x + 0.177, lip + 1.175, z + 0.142, 0.052, 0.319, 0.065);
    box(metal, milk, x - 0.462, lip + 1.54, z + 0.126, 0.386, 0.333, 0.047);
    const steps = Math.max(1, Math.ceil(lip / 0.167));

    for (let j = 0; j < steps; j++) {
        box(
            builder.concrete,
            grey,
            x,
            lip - 0.212 - (j * lip) / steps,
            z + 0.554 + 0.344 * j,
            2.031,
            0.422,
            1.187,
        );
    }
};

const serviceFloor = (builder, w) => {
    const {box, metal, matte} = builder;

    const signs = buildStoreStrips(builder, 'kominterna8', [
        'berries',
        'ozon',
        ['НУГА БЕСТ', 'e0cba9', '144987'],
        ['ОДЕЖДА', 'ffe88c', '15151c'],
        ['КОНТРОЛЬНО-СЧЁТНАЯ ПАЛАТА', 'e4e6ed', '1a243a', 'городского округа Королёв'],
        ['Бристоль', '932235', 'ffefd9', '', '900 101px Arial'],
        ['НУГА БЕСТ', 'ecd875', '604d29', 'магазин выставка'],
        ['ОТКРЫТО', '2e3439', 'f0ede6', 'барбершоп'],
    ]);

    buildElevation(builder, {
        w,
        x: 0,
        z: 0.111,
        base: -0.974,
        h: 5.143,
        width: 0,
        tile: wallFinish.render,
        color: pale,
    });

    box(matte, wine, 0, -0.076, 0.117, w, 2.131, 0.194);
    box(metal, grey, 0, 1.025, 0.168, w, 0.106, 0.166);
    box(matte, 0xce_b3_96, 0, 4.226, 0.196, w, 0.222, 0.233);

    for (const x of [
        -32.526, -26.061, -20.264, -12.583, -6.968, -1.451, 11.377, 16.829, 24.487, 31.491,
    ]) {
        const dark = x < -30;

        let selectedId;

        if (x < -14) {
            selectedId = 19;
        } else {
            selectedId = x < 2 ? 21 : 17;
        }

        buildShopBay(builder, x, 0.218, dark ? 3.319 : 3.474, 0.126, 3.437, {
            n: 3,
            id: selectedId,
            frame: dark ? black : milk,
            sill: dark ? 0.042 : 0.878,
            transom: 2.891,
        });

        if (dark) {
            continue;
        }

        for (const s of sides) {
            box(matte, 0xe9_db_bc, x + s * 1.863, 2.331, 0.241, 0.163, 2.797, 0.131);
        }

        box(matte, 0xe7_d8_b7, x, 3.778, 0.247, 3.943, 0.225, 0.169);

        if (x === -12.583) {
            signs(6, x, 2.164, 0.314, 2.389, 1.299, 0.047);
        }

        if (x === -6.968) {
            signs(3, x, 3.141, 0.327, 2.974, 0.41, 0.048);
        }

        if (x === 24.487) {
            box(metal, wine, x, 3.12, 0.327, 2.717, 0.055, 0.077);
        }
    }

    for (const x of [-29.257, -16.287, -4.187, 5.067, 20.63, 28.131]) {
        const bar = x === -29.257,
            city = x === 5.067;

        if (bar) {
            buildShopBay(builder, x, 0.226, 2.212, 0.076, 3.459, {
                n: 2,
                id: 19,
                door: 0,
                frame: black,
                sill: 0.075,
                transom: 2.613,
            });

            box(metal, black, x, 3.636, 0.722, 2.814, 0.126, 1.127);
            signs(7, x + 1.006, 2.271, 0.404, 0.881, 0.37);
            continue;
        }

        const col = city ? 0x55_58_69 : wine;
        buildStairwellEntryDoor(builder, x, 0.294, 0.206, col, false);

        if (!city) {
            box(matte, 0x36_2b_2d, x, 1.423, 0.417, 0.895, 2.239, 0.088);
            box(metal, col, x - 0.818, 1.413, 0.782, 0.083, 2.307, 0.946);
            box(metal, col, x + 0.843, 1.413, 0.799, 0.082, 2.309, 0.962);
            box(builder.glass, 0x80_97_a4, x, 2.865, 0.346, 1.569, 0.522, 0.139);
        }

        if (x === 20.63 || city || x === 28.131) {
            arch(builder, x, 3.002, 1.972, 1.564, 1.715, {
                fill: null,
                rim: col,
                rise: 0.526,
                top: col,
                width: 0.072,
            });

            for (const s of sides) {
                builder.rod(
                    metal,
                    col,
                    [x + s * 1.38, 2.039, 0.327],
                    [x + s * 1.38, 3.156, 1.81],
                    0.052,
                );
            }
        } else {
            for (const s of sides) {
                const u = x + s * 1.554;
                builder.rod(metal, black, [u, 2.93, 0.222], [u, 3.131, 0.668], 0.053);

                builder.orb(
                    builder.lamp,
                    builder.light(0xff_e6_ca),
                    u,
                    3.136,
                    0.703,
                    0.163,
                    0.173,
                    0.162,
                    8,
                );
            }
        }
    }

    for (const x of [-27.656, -10.193, 1.337, 9.133, 27.038]) {
        buildCondenser(builder, x, 3.288, 0.216, 1, 0.947);
    }

    for (const x of [-33.913, -9.527, 13.821, 33.422]) {
        buildRainPipe(builder, x, 14.334, 0.385, 0.733);
    }

    buildChannelLetters(
        builder,
        'ЧЁРНАЯ КОСТЬ',
        -31.007,
        4.098,
        0.39,
        6.108,
        0.446,
        milk,
        black,
        0.084,
        1.322,
    );

    box(metal, black, -28.237, 3.615, 0.919, 0.138, 1.187, 1.371);

    for (const [j, x, serviceFloorWidth] of [
        [0, -21.051, 5.411],
        [1, -16.147, 3.725],
        [2, -9.583, 4.761],
    ]) {
        signs(j, x, 4.031, 0.439, serviceFloorWidth, j === 2 ? 0.598 : 0.779);
    }

    signs(4, 6.577, 2.084, 0.376, 1.244, 0.552);
    signs(5, 24.941, 3.996, 0.421, 5.132, 0.802);

    for (const s of sides) {
        builder.pose(21.948, 4.137, 1.03, s * PI * 0.5, () => {
            builder.box(metal, wine, 0, 0, 0, 1.265, 0.599, 0.11);
            signs(5, 0, 0, 0.068, 1.161, 0.532);
        });
    }
};

const boxBack = (builder, x, h) => {
    builder.box(builder.matte, pale, x, h * 0.5 + 0.487, 0.196, 3.364, h + 0.927, 0.097);
};

// the shopfronts share one raised storey on the alley, regular stairwells face the service lane
export const buildKominternaAuditOffice = (builder, building) => {
    const n = 20;

    tracedWalls(builder, building, 14.55, pale, (i, w) => {
        if (i === 3) {
            casements(builder, 0, 0.118, w, 3, {
                n,
                base: 4.304,
                h: 3.191,
                tint: pale,
                width: 1.817,
                cap: 0.677,
                units: 0.054,
                kind: wallStyle.transom,
                tile: wallFinish.whitewash,
                plinth: 0,
                seed: 0.148,
            });

            serviceFloor(builder, w);
        } else if (i === 1) {
            casements(builder, 0, 0.117, w, 3, {
                n,
                base: 4.294,
                h: 3.193,
                tint: pale,
                width: 1.822,
                cap: 0.676,
                tile: wallFinish.whitewash,
                seed: 0.163,
                plinth: 0,
            });

            casements(builder, 0, 0.12, w, 1, {
                n: 16,
                base: 0.939,
                h: 3.316,
                tint: pale,
                width: 1.626,
                tile: wallFinish.whitewash,
                cap: 0,
                plinth: wine,
            });

            for (const x of [-25.86, -8.613, 8.613, 25.86]) {
                boxBack(builder, x, 3.23);
                buildStairwellEntryDoor(builder, x, 0.253, 0.227, 0x77_21_24);
                buildRainPipe(builder, x + 2.146, 14.48, 0.318, 0.341);
            }
        } else {
            buildElevation(builder, {
                w,
                z: 0.131,
                base: 0.748,
                width: 0,
                h: 13.766,
                tile: wallFinish.whitewash,
                color: pale,
            });

            builder.box(builder.matte, wine, 0, -0.113, 0.079, w, 1.735, 0.137);

            if (i === 2) {
                addAddressPlate(builder, 'КОМИНТЕРНА', '8/1', w * 0.5 - 1.812, 3.533, 0.202);

                for (const x of [-2.114, 3.285]) {
                    buildCondenser(builder, x, 4.053, 0.168);
                }
            } else {
                buildOuterLadder(builder, 3.247, 0.157, 14.46);
            }
        }

        builder.box(builder.metal, black, 0, 14.592, 0.106, w + 0.186, 0.21, 0.313);
    });
};

export const buildTsiolkovskogoWalkup = (builder, building) => {
    const third = building.id === 2224;
    const side = third ? 1 : 3;
    const back = third ? 3 : 1;
    const tint = third ? 0xe8_db_c4 : 0xd9_c8_ac;
    const front = 2;
    const h = 3.132;
    const y = 0.894;
    const top = y + 4 * h + 0.431;

    tracedWalls(builder, building, top, tint, (i, w) => {
        if (i === side || i === back) {
            casements(builder, 0, 0.137, w, 4, {
                n: 18,
                base: y,
                h,
                tint,
                width: 1.764,
                cap: 0.431,
                plinth: wine,
                kind: wallStyle.transom,
                tile: wallFinish.whitewash,
                seed: building.seed + i * 0.112,
                units: 0.064,
            });

            for (const [j, x] of [-23.64, -8.156, 8.156, 23.64].entries()) {
                if (i === (third ? back : side)) {
                    boxBack(builder, x, 2.941);
                    buildStairwellEntryDoor(builder, x, 0.292, 0.26, wine);
                    buildRainPipe(builder, x - 2.064, top, 0.326, 0.379);

                    if (!third && j === 0) {
                        buildStoreStrips(builder, 'tsio5', [['РБС', 'eee8de', '145295', 'окна']])(
                            0,
                            x + 1.214,
                            2.132,
                            0.337,
                            0.857,
                            0.354,
                        );
                    }
                } else {
                    for (const s of sides) {
                        buildBalconies(builder, {
                            x: x + s * 3.393,
                            w: 4.136,
                            z: 0.207,
                            n: 3,
                            base: y + h,
                            rows: 3,
                            h,
                            depth: 1.213,
                            seed: j * 0.472 + s * 0.226,
                            tile: wallFinish.painted,
                            color: third ? 0xb7_a7_9b : 0x9e_66_54,
                            kind: wallStyle.balcony,
                        });
                    }
                }
            }
        } else if (i === front) {
            casements(builder, 0, 0.116, w, 4, {
                n: 3,
                tint,
                base: y,
                h,
                width: 1.673,
                plinth: wine,
                cap: 0.431,
                tile: wallFinish.whitewash,
            });

            if (third) {
                buildStairwellEntryDoor(builder, 0, 0.266, 0.342, wine, false);

                arch(builder, 0, 2.868, 1.919, 1.51, 1.67, {
                    rise: 0.611,
                    rim: wine,
                    fill: null,
                    width: 0.079,
                    top: wine,
                });
            } else {
                buildBalconies(builder, {
                    x: -3.912,
                    w: 4.806,
                    z: 0.208,
                    n: 4,
                    base: y + h,
                    rows: 3,
                    h,
                    depth: 1.143,
                    tile: wallFinish.whitewash,
                    color: 0xe9_dc_c9,
                    seed: 0.451,
                });
            }

            addAddressPlate(
                builder,
                'ЦИОЛКОВСКОГО',
                third ? '3' : '5',
                w * 0.5 - 1.716,
                3.863,
                0.284,
            );
        } else {
            buildElevation(builder, {
                w,
                z: 0.11,
                base: 0.781,
                h: top - 0.796,
                width: 0,
                color: tint,
                tile: wallFinish.whitewash,
            });

            builder.box(builder.matte, wine, 0, -0.112, 0.083, w, 1.858, 0.136);
        }
    });
};

export const buildKominterna8aMarket = (builder, building) => {
    const yellow = 0xee_c4_7d;
    const dark = 0x37_34_37;
    const green = 0x89_ca_2b;

    const sign = buildStoreStrips(builder, 'yarche-8a', [
        ['Ярче!', '302f31', '93e424', '', 'italic 900 111px Georgia'],
        ['СУПЕРМАРКЕТ', '302f31', 'f7f6f7'],
    ]);

    tracedWalls(
        builder,
        building,
        4.372,
        yellow,
        (i, w) => {
            const {box, metal} = builder;

            buildElevation(builder, {
                w,
                z: 0.07,
                base: 0.387,
                h: 3.511,
                width: 0,
                tile: wallFinish.render,
                color: yellow,
            });

            box(metal, dark, 0, 3.967, 0.17, w + 0.214, 0.873, 0.421);

            for (const y of [3.76, 4.153]) {
                box(metal, green, 0, y, 0.395, w + 0.174, 0.067, 0.041);
            }

            box(metal, dark, 0, 4.462, 0.151, w + 0.312, 0.156, 0.647);
            box(builder.matte, 0x73_58_46, 0, -0.173, 0.073, w, 1.277, 0.112);

            if (i === 3) {
                buildShopBay(builder, -4.993, 0.186, 2.183, 0.329, 2.989, {
                    frame: dark,
                    n: 2,
                    door: 0,
                    leaves: 2,
                    id: 3,
                });

                box(metal, dark, -4.977, 3.472, 1.076, 4.477, 0.17, 2.043);
                sign(0, -4.962, 4.047, 2.094, 4.553, 1.233);
                sign(1, 1.649, 3.982, 0.449, 7.23, 0.778);
                box(builder.concrete, grey, -4.937, 0.013, 1.354, 3.69, 0.559, 2.71);

                for (const s of sides) {
                    const u = -4.936 + s * 1.728;
                    box(metal, dark, u, 1.927, 1.833, 0.149, 3.114, 0.149);

                    builder.line(
                        metal,
                        grey,
                        [
                            [u, 1.164, 0.199],
                            [u, 1.164, 2.644],
                            [u, 0.854, 3.41],
                            [u, 0.139, 3.41],
                        ],
                        0.044,
                        0.045,
                        6,
                    );
                }

                for (const x of [2.785, 3.079, 3.37]) {
                    box(
                        builder.concrete,
                        grey,
                        -4.937,
                        0.287 - (x - 2.781) * 0.412 - 0.127,
                        x,
                        3.478,
                        0.296,
                        0.391,
                    );
                }
            } else if (i === 2) {
                sign(1, -5.918, 3.924, 0.431, 6.927, 0.745);

                for (const x of [-4.668, -2.899, -1.091]) {
                    buildCondenser(builder, x, 2.873, 0.253, 1, 0.994);
                }

                box(metal, 0xb8_a9_89, 5.633, 1.516, 0.134, 1.313, 2.636, 0.133);
            } else if (i === 0) {
                sign(0, 6.872, 4.003, 0.419, 4.12, 0.955);
            } else {
                buildStairwellEntryDoor(builder, 2.824, 0.188, 0.181, dark);
            }
        },
        dark,
    );
};
