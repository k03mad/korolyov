import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildWallMountedAcUnit} from '../../../../city/architecture/gabled-facades.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShutter,
    buildShopRails,
    buildCladdingSheets,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {stores} from '../../../../city/shops/catalog.js';
import {drawChainSign} from '../../../../city/shops/chain-signs.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {
    yubileynyArcadeLayout,
    yubileynyGlazedCorner,
    yubileynyArcadePosts,
    yubileynyGreenDoors,
} from '../../districts/yubileyny/first-quarter-plan.js';
import {buildRaisedShopSteps} from '../../districts/yubileyny/shops.js';

const {PI} = Math,
    sides = [-1, 1];

const navy = 0x21_3f_4c;
const cream = 0xe6_e1_d4;
const grey = 0x9e_9e_a1;
const smoke = 0x44_44_47;
const pale = 0xeb_e4_ce;
const pearl = 0xd6_cb_b0;
const marble = 0x83_7f_7b;
const steel = 0x77_7e_81;
const course = 4.574;

const at = (a, k = 0) => [-0.841 + (9.188 + k) * Math.sin(a), 0.592 + (8.393 + k) * Math.cos(a)];

// split each curved lightbox into narrow faces, retaining a continuous sign along the arc
const portico = builder => {
    const {box, metal, lamp, light} = builder;

    const ring = Array.from({length: 35}, (_, i) => at((i / 34 - 0.5) * 2.71));
    buildGlassRoof(builder, ring, course + 0.072, 1.117, navy, grey);

    // underside and the two rings of small recessed spots
    for (let i = 1; i < ring.length; i++) {
        const [x, z] = ring[i - 1],
            [u, v] = ring[i];

        builder.skin(builder.matte, pale, [
            [
                [x, 3.546, z],
                [u, 3.546, v],
            ],
            [
                [x, 3.546, 2.369],
                [u, 3.546, 2.369],
            ],
        ]);

        if (i % 3 === 0) {
            box(lamp, light(0xff_e6_bd, 0.751), x, 3.524, z - 0.65, 0.196, 0.046, 0.2);
        }
    }

    for (const [x, z] of yubileynyArcadePosts) {
        builder.drum(metal, navy, x, 1.692, z, 0.135, 3.722, 0.135, 9);
        builder.drum(metal, smoke, x, 0.126, z, 0.17, 0.459, 0.171, 9);
    }

    const main = builder.graphic(
        'перекрёсток-арка',
        1536,
        270,
        c => {
            c.scale(4.024, 3);
            drawChainSign(c, {...stores.crossMarket, bg: '203e4a'});
        },
        true,
    );

    const tag = builder.graphic(
        'перекрёсток-арка-текст',
        1024,
        180,
        ctx => {
            ctx.fillStyle = '#243e4b';
            ctx.fillRect(0, 0, 1024, 180);
            ctx.font = '900 117px Arial';
            ctx.fillStyle = '#b9ee48';
            ctx.textAlign = 'center';
            ctx.fillText('СУПЕРМАРКЕТ', 510, 137, 989);
        },
        true,
    );

    const wrap = (material, a, b) => {
        const row = (y, v) =>
            Array.from({length: 15}, (_, i) => {
                const [x, z] = at(a + ((b - a) * i) / 14, 0.131);
                return [x, y, z, i / 14, v];
            });

        builder.skin(material, 0xff_ff_ff, [row(3.606, 0), row(4.541, 1)]);
    };

    wrap(main, 0.178, 0.917);
    wrap(tag, 0.935, 1.303);
    wrap(tag, -0.412, 0.146);

    for (const y of [3.567, 4.583]) {
        builder.line(
            metal,
            0x35_43_4a,
            ring.map(([x, z]) => [x, y, z]),
            0.118,
            0.166,
        );
    }

    for (const s of sides) {
        const x = -0.831 + s * 2.529;

        buildShopBay(builder, x, 2.741, 3.932, -0.086, 3.541, {
            n: 4,
            door: 1,
            leaves: 2,
            frame: grey,
            doorFrame: smoke,
            id: 16,
            sill: 0.028,
        });

        box(metal, navy, x, 2.938, 2.851, 3.759, 0.571, 0.116);
        box(builder.concrete, steel, x, -0.145, 3.043, 4.752, 0.341, 1.222);

        if (s < 0) {
            buildShowcase(builder, 13, x, 1.22, 2.813, 0.603, 0.798);
        }
    }
};

const boxStep = (builder, x, z, y, w) => {
    builder.box(builder.concrete, marble, x, y - 0.137, z + 0.282, w + 0.201, 0.243, 0.587);
};

const doorway = (builder, id, key, width, u, v, y, sign, h = course) => {
    let n;

    if (width > 5.47) {
        n = 5;
    } else {
        n = width > 3.74 ? 4 : 3;
    }

    const leaves = n === 4 ? 2 : 1;
    const door = n === 5 ? 2 : 1;
    const bottom = y + 0.073;
    const top = Math.max(2.676, h - y - 1.225);

    buildShopBay(builder, u, v, width - 0.772, bottom, top, {
        id,
        n,
        leaves,
        door,
        frame: cream,
        doorFrame: cream,
        sill: 0.078,
        transom: 2.259,
    });

    boxStep(builder, u, v, bottom, width - 0.733);
    sign(key, u, h - 0.562, v + 0.32, width - 0.056, 1.077, 0.189);
};

const bay = (builder, k, q, number = '35к7') => {
    const [u, v, w] = q;
    const y = builder.ground(u, v);
    builder.box(builder.concrete, cream, u, y + 1.769, v, 4.663, 3.889, 0.721);
    builder.box(builder.metal, smoke, u, 3.851, v + 1.041, 5.522, 0.194, 2.927);

    for (const s of sides) {
        builder.box(builder.matte, pale, u + s * 2.418, 1.473, v + 1.056, 0.376, 4.805, 2.389);
    }

    const base = buildRaisedShopSteps(builder, u, v + 0.389, w, 5);

    buildShopBay(builder, u, v + 0.455, 3.944, base, 2.943, {
        n: 4,
        door: 1,
        leaves: 2,
        frame: cream,
        id: 5,
        sill: 0.076,
        transom: 2.318,
    });

    addAddressPlate(builder, 'М. К. Тихонравова', number, u, 3.396, v + 0.784);
    const r = k % 2 ? -1 : 1;

    for (const s of [-1, 1, 2]) {
        buildWallMountedAcUnit(builder, u + s * r * 3.296, 2.61, v + 0.04);
    }
};

export const buildTikhonravova35Supermarket = builder => {
    const {box, metal, matte, level} = builder;

    const sign = buildStoreStrips(builder, 'центральный-корпус', [
        ['БАЗА ЦВЕТОВ', '203e4a', 'fff6e6'],
        ['ЗООМАРКЕТ', '203e4a', 'ecf2f8'],
        ['АМ  МАРКЕТ', '203e4a', 'ffca53', 'Ароматный мир'],
        ['ЕРМОЛИНО', '203e4a', 'fff5e3'],
        ['ВКУСВИЛЛ', '203e4a', '72d758'],
        ['АПТЕКА', '203e4a', 'eced5e'],
        ['ПИВО  •  РЫБА  •  СНЕКИ', '203e4a', 'eeeeee'],
        ['ХМЕЛЬ   ◈   СОЛОД', '203e4a', 'ebc35c'],
        ['ХИМЧИСТКА', '203e4a', 'eb9b64'],
        ['Coffee Time', '203e4a', 'f6e8cd', '', 'italic 800 106px Georgia'],
        ['ЧИСТКА  •  СТУДИЯ', '203e4a', 'e9e9df'],
        'ozon',
        'planetHealth',
        ['ПРОДУКТЫ', '203e4a', 'c8f087'],
        ['ТУРАГЕНТСТВО', '203e4a', 'dbdffc'],
        ['УЛЫБКА РАДУГИ', '203e4a', 'f1daf4'],
        ['ПЛАНЕТА ЗДОРОВЬЯ', '203e4a', '96d76e'],
    ]);

    buildArcadeShell(
        builder,
        yubileynyArcadeLayout,
        course,
        pearl,
        (k, w, base) => {
            if (k > 12) {
                if ([19, 23, 27, 31].includes(k)) {
                    bay(builder, k, [0, 0.157, 4.187]);
                } else if (w > 3.641) {
                    const door = k % 4 === 0;

                    if (door) {
                        buildShutter(builder, 0, 0.131, 1.466, base + 0.159, 2.617, 0x7d_80_81);
                        buildWallMountedAcUnit(builder, 1.724, 2.581, 0.137);
                    } else {
                        buildShopBay(builder, 0, 0.142, w * 0.577, 1.46, 1.883, {
                            n: Math.ceil(w / 2.39),
                            id: 5,
                            frame: cream,
                            sill: 0.106,
                        });
                    }
                }

                box(builder.metal, steel, 0, 4.409, 0.049, w + 0.173, 0.138, 0.237);
                return;
            }

            const dark = k === 10 || k === 11 || k === 12;

            if (dark) {
                buildCladdingSheets(
                    builder,
                    0xa7_a6_a4,
                    0,
                    0.115,
                    w + 0.047,
                    base - 0.174,
                    course - base + 0.214,
                    1.243,
                    1.343,
                    0x97_92_92,
                );
            }

            box(metal, navy, 0, 4.011, 0.172, w + 0.153, 1.177, 0.414);

            if (k === 8 || k === 9) {
                box(metal, navy, 0, 4.01, 1.148, w + 0.074, 1.15, 2.371);

                for (const s of sides) {
                    box(
                        builder.lamp,
                        builder.light(0xff_e6_aa, 0.623),
                        s * w * 0.358,
                        3.396,
                        1.394,
                        0.32,
                        0.034,
                        0.321,
                    );
                }

                const keys = k === 8 ? [5, 4, 3] : [16];

                for (const [j, key] of keys.entries()) {
                    sign(
                        key,
                        w * ((j + 0.5) / keys.length - 0.5),
                        4.019,
                        2.39,
                        w / keys.length - 0.085,
                        1.04,
                    );
                }
            }

            box(metal, smoke, 0, 4.632, 0.151, w + 0.204, 0.106, 0.535);

            if (dark) {
                box(metal, 0xe5_b4_3c, 0, 3.458, 0.383, w + 0.067, 0.058, 0.103);
            }

            const door = (x, width, key, id = 4) =>
                doorway(builder, id, key, width, x, dark ? 0.216 : 0.142, base, sign);

            if (k === 5) {
                for (const s of sides) {
                    sign(s > 0 ? 14 : 11, s * 9.953, 3.995, 0.462, 3.513, 0.921);
                    buildShutter(builder, s * 9.563, 0.142, 1.381, base + 0.166, 2.426, 0x71_6e_69);
                }
            } else if (k === 7) {
                door(-5.029, 5.826, 2, 16);
                door(0.248, 4.673, 1, 11);
                door(5.226, 5.432, 0, 15);
                level(142);

                for (const x of [3.161, 7.263]) {
                    buildShowcase(builder, 15, x, 1.732, 0.191, 0.871, 1.596);
                }

                const red = 0x9a_36_26;

                for (const [x, y] of [
                    [3.529, 1.866],
                    [5.265, 2.951],
                    [6.903, 1.866],
                ]) {
                    builder.pose(x, y, 0.383, 0, () =>
                        builder.orb(metal, red, 0, 0, 0, 0.38, 0.38, 0.06, 14),
                    );

                    builder.orb(matte, 0xf7_a1_67, x, y, 0.458, 0.271, 0.266, 0.036, 10);
                }

                level();
            } else if (k === 8) {
                door(-4.989, 3.989, 5, 2);
                door(-0.554, 4.857, 4, 3);
                door(4.19, 4.554, 3, 16);
                buildShowcase(builder, 13, 2.89, 1.712, 0.179, 0.942, 1.462);
            } else if (k === 9) {
                door(0, 4.591, 16, 2);

                for (const s of sides) {
                    box(
                        builder.lamp,
                        builder.light(0x49_eb_74, 0.963),
                        -1.451,
                        4.081,
                        2.495,
                        s > 0 ? 0.254 : 0.73,
                        s > 0 ? 0.733 : 0.241,
                        0.145,
                    );
                }
            } else if (k === 10) {
                door(1.663, 5.643, 7, 5);
                door(7.295, 5.612, 5, 2);
                sign(6, -6.384, 4.01, 0.429, 7.328, 0.848);

                buildShopBay(builder, -6.422, 0.183, 2.94, 1.018, 2.203, {
                    n: 2,
                    id: 5,
                    frame: smoke,
                    sill: 0.03,
                });

                buildWallMountedAcUnit(builder, -8.332, 2.812, 0.194);
                level(131);
                buildShowcase(builder, 8, -7.134, 2.039, 0.247, 1.307, 1.889);
                level();
            } else if (k === 11) {
                door(0.167, 5.911, 7, 16);
            } else if (k === 0) {
                sign(13, 0.006, 4.001, 0.416, 7.209, 0.958);

                for (const x of [-7.532, 0, 7.362]) {
                    buildShopBay(builder, x, 0.15, 4.217, base + 0.521, 3.127, {
                        n: 4,
                        id: 16,
                        door: x ? -1 : 1,
                        leaves: 2,
                        frame: cream,
                        sill: 0.127,
                    });
                }
            } else if (k === 2) {
                door(-3.137, 5.315, 14, 4);
                door(2.741, 6.627, 15, 6);
            } else if (k === 3) {
                door(-5.717, 5.991, 8);
                door(0, 5.392, 10);
                door(5.732, 5.816, 9);
            } else if (w > 3.614) {
                buildWallMountedAcUnit(builder, 0, 2.648, 0.09);
            }
        },
        grey,
    );

    portico(builder);

    for (const [x, z] of [
        [-42.033, 16.279],
        [-40.441, 13.288],
        [39.919, 15.677],
    ]) {
        const y = builder.ground(x, z);
        builder.drum(metal, navy, x, (3.567 + y) * 0.5, z, 0.127, 3.677 - y, 0.128, 9);
    }
};

export const buildTikhonravovaOchreShops = builder => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'юби-35а', [
        'ozon',
        ['МАК', '293838', 'f2f5e1', 'beauty space'],
        ['BLACK MILL', '203e4a', 'f3e7d8'],
        ['КОСМОС', '413350', 'fff6dc', 'фитнес-студия'],
        ['ХЛЕБНЫЕ ДЕЛА', '54473a', 'edd49d'],
    ]);

    buildArcadeShell(builder, yubileynyGlazedCorner, course, pearl, (k, w, base) => {
        box(matte, pale, 0, 2.286, 0.059, w + 0.102, 4.553, 0.108);
        box(builder.granite, marble, 0, base - 0.033, 0.069, w + 0.128, 1.763, 0.184);
        box(metal, steel, 0, 4.357, 0.151, w + 0.231, 0.174, 0.391);
        const slot = [0, 2, 6, 9, 13, 16, 18, 22].indexOf(k);

        if (slot !== -1) {
            const team = slot > 3;
            const space = slot === 1 ? 5.074 : 3.743;
            const y = buildRaisedShopSteps(builder, 0, 0.355, space, 5);

            buildShopBay(builder, 0, 0.181, 3.473, y, 2.857, {
                id: 5,
                n: 4,
                door: 1,
                leaves: 2,
                frame: cream,
                sill: 0.092,
            });

            let tint;

            if (team) {
                tint = 0x76_6c_61;
            } else if (slot === 0) {
                tint = 0x20_3e_4a;
            } else {
                tint = slot === 3 ? 0x67_52_55 : 0x22_46_50;
            }

            box(metal, tint, 0, 3.923, 1.285, space + 1.378, 0.406, 2.791);

            if (team) {
                box(matte, cream, 0, 3.914, 1.561, space + 2.229, 0.874, 3.487);
                box(metal, steel, 0, 4.344, 1.602, space + 2.313, 0.127, 3.52);

                for (const s of sides) {
                    box(matte, cream, (space * 0.5 + 0.317) * s, 1.848, 2.469, 0.518, 4.129, 0.519);
                }

                if (k === 13) {
                    box(matte, pale, -3.487, 1.732, 0.313, 3.376, 4.265, 0.61);

                    buildShopBay(builder, -3.342, 0.685, 2.379, y, 2.645, {
                        n: 3,
                        id: 4,
                        door: 1,
                        frame: cream,
                        sill: 0.032,
                    });

                    box(metal, grey, -2.324, 3.991, 1.558, 6.073, 0.821, 3.476);
                }

                addAddressPlate(builder, 'М. К. Тихонравова', '35к1', 1.334, 3.272, 0.521);
            } else {
                sign([4, 0, 1, 3][slot], 0, 3.942, 2.738, space + 0.821, 0.682);
            }

            if (w > 7.419) {
                for (const s of sides) {
                    buildShopBay(builder, (w * 0.251 + 1.037) * s, 0.191, 1.61, 1.246, 2.068, {
                        n: 2,
                        id: 4,
                        frame: cream,
                        sill: 0.07,
                        transom: 1.518,
                    });
                }
            }

            if (k === 2) {
                sign(2, -5.854, 3.983, 0.493, 4.431, 0.646);
            }
        } else if (w > 2.733) {
            buildShopBay(builder, 0, 0.174, Math.min(w * 0.529, 3.48), 1.276, 2.039, {
                n: w > 5.684 ? 3 : 2,
                id: 5,
                frame: cream,
                sill: 0.093,
            });

            if (w > 5.719) {
                buildWallMountedAcUnit(builder, w * 0.393, 3.423, 0.159);
            }
        }
    });
};

export const buildTikhonravovaGreenShops = (builder, building) => {
    const {pose, box, metal, level} = builder;

    const x = building.w * 0.5,
        z = building.l * 0.5;

    const sign = buildStoreStrips(builder, 'юби-35к6', [
        ['СтепДентал', '2b3a5c', 'f1f1f1'],
        ['СЫРНАЯ ЛАВКА', '4a3932', 'ffd27a', 'гастрономический бутик'],
        'ozon',
        ['EMEX', 'f4efe4', '262929'],
        ['BrainDent', 'efe6d9', '0b679a'],
        ['ПРАЗДНИК', '8f4388', 'fff8d8'],
    ]);

    box(builder.matte, grey, 0, 1.521, 0, building.w, 5.358, building.l);

    for (const s of sides) {
        pose(0, 0, z * s, s > 0 ? 0 : PI, () => {
            buildCladdingSheets(
                builder,
                0xb7_b2_ac,
                0,
                0.084,
                building.w,
                -0.657,
                5.181,
                0.964,
                0.618,
                0xa3_9e_92,
            );

            for (let j = 0; j < 20; j++) {
                const u = (j - 9.5) * 3.547;

                if (
                    (s < 0 && Math.abs(Math.abs(u) - 18.677) < 3.516) ||
                    (s > 0 && yubileynyGreenDoors.some(itemX => Math.abs(itemX - u) < 2.241))
                ) {
                    continue;
                }

                buildShopBay(builder, u, 0.118, 1.671, 0.826, 2.507, {
                    n: 2,
                    id: 4,
                    frame: smoke,
                    sill: 0.131,
                });
            }

            if (s > 0) {
                for (const [i, t] of yubileynyGreenDoors.entries()) {
                    const y = builder.ground(t, z) + 0.466;
                    box(builder.granite, marble, t, y - 0.373, 0.766, 3.412, 0.752, 1.52);

                    for (const j of [0, 1]) {
                        box(
                            builder.concrete,
                            grey,
                            t,
                            y - 0.161 - j * 0.167,
                            1.614 + j * 0.324,
                            3.375,
                            0.174,
                            0.361,
                        );
                    }

                    buildShopBay(builder, t, 0.181, 2.856, y, 2.944, {
                        n: 3,
                        id: [4, 3, 24, 7, 5, 4][i],
                        door: 1,
                        frame: smoke,
                        sill: 0.082,
                    });

                    const col = i === 3 ? 0x67_44_35 : steel;
                    box(metal, col, t, 3.72 + y, 0.891, 3.728, 0.196, 1.881);
                    sign([0, 3, 2, 1, 4, 5][i], t, 3.692 + y, 1.891, 3.803, 0.653);

                    if (i === 3) {
                        buildShopRails(
                            builder,
                            t - 1.417,
                            t + 1.433,
                            y + 0.097,
                            y + 0.099,
                            1.299,
                            smoke,
                            5,
                        );

                        level(151);

                        for (let j = 0; j < 41; j++) {
                            const u = t - 1.742 + j * 0.087;
                            const d = 0.057 + 0.177 * (1 - Math.cos(u * 6.867));

                            builder.rod(
                                metal,
                                smoke,
                                [u, 3.632 + y, 1.745],
                                [u, 3.64 + y - d, 1.745],
                                0.018,
                            );

                            builder.orb(
                                builder.lamp,
                                builder.light(j % 3 ? 0xff_db_8a : 0xdf_b8_65),
                                u,
                                3.641 + y - d,
                                1.743,
                                0.037,
                                0.039,
                                0.037,
                                5,
                            );
                        }

                        level();
                    }
                }
            } else {
                for (const u of [-17.921, 19.331]) {
                    bay(builder, 1, [u, 0.141, 4.374], '35к6');
                }
            }
        });

        pose(x * s, 0, 0, -s * PI * 0.5, () => {
            buildCladdingSheets(
                builder,
                0xaa_a7_9f,
                0,
                0.081,
                building.l,
                -0.85,
                5.378,
                0.819,
                0.719,
            );

            addAddressPlate(builder, 'М. К. Тихонравова', '35к6', 0, 3.921, 0.112);
        });
    }
};
