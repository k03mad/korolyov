import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {
    buildArcadeShell,
    fanlight,
    buildShopBay,
} from '../../../../city/architecture/shopfronts/arcade.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {
    buildGuletskayaBrickFacade,
    buildGuletskayaEaves,
} from '../../buildings/facades/guletskaya-facades.js';
import {buildUpperBayWindow} from '../kalinina/main-post-office.js';

const {PI} = Math,
    sides = [-1, 1];

const plaster = 0xe6_cf_b0;
const white = 0xf7_f1_e7;
const clay = 0xda_ba_94;
const lead = 0x43_3d_39;

const plan = [
    [-27.196, -5.819],
    [-27.208, -9.342],
    [28.374, -9.342],
    [28.322, -3.797],
    [45.947, -3.758],
    [45.878, 9.339],
    [25.338, 9.342],
    [25.343, 3.4],
    [-25.214, 3.312],
    [-25.196, 7.74],
    [-45.947, 7.667],
    [-45.937, -5.928],
];

const step = 55.582 / 13;
const arched = new Set([2, 7, 11]);

const counter = (builder, j) => {
    const {box, metal, matte} = builder;

    const jacket = [
        0xea_f0_e8, 0xf5_c1_ca, 0x35_41_5c, 0xef_e6_d9, 0x8d_b7_d2, 0x6e_84_9a, 0xd1_8c_98,
    ];

    for (let k = 0; k < 3; k++) {
        const i = (j * 4 + k) % jacket.length;
        const trousers = [0x24_32_41, 0x43_37_45, 0x73_53_4d, 0x42_47_58][(j + k) % 4];

        builder.pose(
            (k - 1) * 0.674,
            0.497,
            0.381 + 0.025 * k,
            Math.sin(j * 1.72 + k) * 0.15,
            () => {
                box(metal, 0xb4_ad_a4, 0, 0.012, 0, 0.358, 0.023, 0.174);
                let top;

                if (k === 1) {
                    top = 1.591;
                } else {
                    top = k === 2 ? 1.377 : 1.252;
                }

                const belt = top * 0.524,
                    hem = top * 0.369;

                for (const s of sides) {
                    const x = s * 0.112;
                    box(matte, lead, x, 0.055, 0.049, 0.107, 0.081, 0.17);

                    if ((i + k) % 3 === 0) {
                        builder.rod(
                            matte,
                            white,
                            [x, 0.054, 0],
                            [x * 0.86, belt, 0],
                            0.078,
                            0.097,
                            6,
                        );
                    } else {
                        builder.rod(
                            matte,
                            trousers,
                            [x, 0.053, 0],
                            [x * 0.79, belt + 0.054, 0],
                            0.127,
                            0.112,
                            6,
                        );
                    }
                }

                if ((i + k) % 3 === 0) {
                    builder.drum(
                        matte,
                        trousers,
                        0,
                        (belt + hem) * 0.5,
                        0,
                        0.261,
                        belt - hem,
                        0.141,
                        8,
                        0,
                        0.454,
                    );
                }

                builder.drum(
                    matte,
                    jacket[i],
                    0,
                    (top - 0.331 + belt) * 0.5,
                    0,
                    0.153,
                    top - 0.331 - belt,
                    0.194,
                    8,
                    0,
                    0.579,
                );

                builder.drum(matte, white, 0, top - 0.312, 0, 0.071, 0.085, 0.057, 7, 0, 0.744);
                builder.orb(matte, 0xe0_dc_d2, 0, top - 0.173, 0, 0.096, 0.129, 0.101, 8);

                for (const s of sides) {
                    builder.rod(
                        matte,
                        jacket[i],
                        [s * 0.159, top - 0.377, 0],
                        [s * 0.218, belt + 0.013, 0],
                        0.082,
                        0.088,
                        7,
                    );

                    builder.rod(
                        matte,
                        white,
                        [s * 0.218, belt + 0.014, 0],
                        [s * 0.196, belt - 0.098, 0.041],
                        0.054,
                        0.058,
                        6,
                    );

                    builder.rod(
                        matte,
                        0xf4_ee_e2,
                        [s * 0.102, top - 0.349, 0.071],
                        [0, top - 0.436, 0.104],
                        0.039,
                        0.028,
                    );
                }

                if (i === 2 || i === 0) {
                    box(matte, 0x64_1f_28, 0, top - 0.451, 0.105, 0.044, 0.168, 0.021);
                }
            },
        );
    }
};

// plaster swags, shallow segmental dormers and school uniform displays on the avenue
const sign = (builder, j) => {
    const {box, metal, matte, light} = builder;

    const label = builder.graphic(
        'class-k-shop',
        768,
        136,
        (ctx, w, h) => {
            ctx.textAlign = 'center';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 7;
            ctx.strokeStyle = '#49372b';

            for (const [x, sz, t, c] of [
                [0.167, 132, 'К', '#df1f27'],
                [0.47, 101, 'ласс и', '#fff6e8'],
                [0.82, 132, 'К', '#df1f27'],
            ]) {
                ctx.font = `italic 900 ${sz}px Georgia`;
                ctx.strokeText(t, w * x, h * 0.84);
                ctx.fillStyle = c;
                ctx.fillText(t, w * x, h * 0.84);
            }
        },
        true,
    );

    builder.panel(label, light(white, 0.95), 0, 4.274, 0.347, 3.985, 0.704);
    box(matte, 0xc6_98_77, 0, 5.079, 0.145, 3.172, 0.921, 0.197);

    for (const s of sides) {
        box(matte, 0xe4_c3_a2, 0, 5.079 + s * 0.456, 0.203, 3.395, 0.094, 0.212);

        for (const k of sides) {
            builder.pose(
                s * 1.562,
                5.079 + k * 0.219,
                0.253,
                0,
                () => {
                    builder.drum(matte, 0xcf_a6_81, 0, 0, 0, 0.222, 0.134, 0.217, 11);
                    builder.drum(matte, 0xad_80_69, 0, 0.096, 0, 0.117, 0.037, 0.122, 10);
                },
                1,
                PI * 0.5,
            );
        }

        for (let i = 0; i < 2; i++) {
            box(metal, 0x65_41_30, s * 1.178, 4.138 + i * 0.212, 0.182, 0.056, 0.055, 0.283);
        }
    }

    if (j === 7) {
        arch(builder, 0, 2.489, 1.455, 1.307, 1.285, {
            rise: 1.109,
            fill: 0,
            rim: lead,
            width: 0.031,
            top: 0x40_34_2e,
            steps: 14,
            flashing: 0.043,
        });

        for (const s of sides) {
            builder.line(
                metal,
                lead,
                [
                    [s * 1.258, 1.71, 0.271],
                    [s * 1.258, 2.475, 1.452],
                    [s * 1.258, 2.475, 0.122],
                ],
                0.051,
                0.045,
                7,
            );
        }

        box(builder.lamp, light(0xff_e6_bc), 0, 2.79, 1.061, 0.692, 0.057, 0.086);
    }
};

const wardrobe = (builder, w) => {
    const {box, matte, metal} = builder;

    const base = 5.263,
        h = 3.294,
        top = base + h * 3;

    buildElevation(builder, {
        w,
        n: 13,
        z: 0.059,
        base,
        h,
        rows: 3,
        width: 1.597,
        height: 1.79,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.classical,
        color: 0xd9_bf_99,
        seed: 0.389,
    });

    buildElevation(builder, {
        w,
        n: 1,
        z: 0.057,
        base: 2.55,
        h: 2.741,
        rows: 1,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: 0xd9_bf_99,
    });

    box(matte, 0xe4_b4_93, 0, 1.461, 0.023, w, 2.262, 0.147);
    box(matte, lead, 0, 0.075, 0.119, w + 0.078, 0.594, 0.258);
    box(matte, white, 0, 2.68, 0.099, w + 0.133, 0.146, 0.175);
    buildGuletskayaEaves(builder, w, top, plaster);
    const categories = ['ОДЕЖДА', 'БЛУЗЫ', 'ФОРМА', 'ПЛАТЬЯ', 'ШКОЛЬНАЯ ФОРМА', 'ОБУВЬ'];

    for (let j = 0; j < 13; j++) {
        const x = (j - 6) * step;

        builder.pose(x, 0, 0, 0, () => {
            const entry = arched.has(j);

            fanlight(builder, 0, 0.129, 2.837, 0.426, 3.341, {
                base: 2.117,
                n: 1,
                edge: white,
                rail: 0.634,
                id: 6,
                tint: 0x94_98_8f,
            });

            arch(builder, 0, 2.54, 0.285, 1.422, 0.144, {
                rise: 1.23,
                rim: white,
                width: 0.171,
                fill: 0,
                top: 0,
            });

            if (entry) {
                buildShopBay(builder, 0, 0.223, 1.624, 0.068, 2.511, {
                    sill: 0,
                    n: 2,
                    door: 0,
                    leaves: 2,
                    frame: lead,
                    transom: 2.217,
                    id: 6,
                });

                box(builder.granite, 0xb5_aa_9a, 0, -0.021, 0.535, 2.092, 0.228, 1.057);
                sign(builder, j);
            } else {
                builder.panel(
                    builder.letters(categories[j % 6]),
                    builder.light(white),
                    0,
                    2.968,
                    0.244,
                    2.137,
                    0.284,
                );

                box(metal, white, 0, 0.441, 0.288, 2.853, 0.122, 0.534);
                builder.level(111);
                counter(builder, j);
                builder.level();
            }

            if (j === 1 || j === 3 || j === 6 || j === 8 || j === 10 || j === 12) {
                buildUpperBayWindow(builder, 0);
            }

            if (!entry) {
                return;
            }

            const y = 12.934;

            builder.line(
                matte,
                plaster,
                [
                    [-1.331, y, 0.176],
                    [-1.12, y - 0.161, 0.155],
                    [-0.642, y - 0.392, 0.185],
                    [0, y - 0.571, 0.214],
                    [0.664, y - 0.397, 0.184],
                    [1.116, y - 0.131, 0.176],
                    [1.34, y, 0.189],
                ],
                0.137,
                0.117,
                7,
            );

            for (const s of sides) {
                const innerX = s * 1.224;
                builder.orb(matte, plaster, innerX, y, 0.177, 0.153, 0.144, 0.132, 7);

                builder.rod(
                    matte,
                    plaster,
                    [innerX, y, 0.158],
                    [innerX + s * 0.184, y - 0.448, 0.209],
                    0.127,
                    0.113,
                );
            }

            arch(builder, 0, top + 0.496, 0.163, 1.387, 1.484, {
                rise: 0.716,
                width: 0.16,
                fill: 0x77_83_83,
                rim: plaster,
                top: 0x65_59_55,
            });
        });
    }

    for (const x of [-27.343, -2.165, 27.408]) {
        buildRainPipe(builder, x, top + 0.221, 0.273);
    }

    addAddressPlate(builder, 'Циолковского', '10', -26.086, 4.248, 0.242);
};

export const buildTsiolkovskogo10 = (builder, building) => {
    const h = 14.981;

    buildArcadeShell(builder, plan, h + 0.344, clay, (i, w) => {
        if (i === 1) {
            return wardrobe(builder, w);
        }

        const court = i === 7,
            side = i === 3 || i === 11;

        let n;

        if (court) {
            n = 14;
        } else {
            n = side ? 5 : Math.max(1, Math.round(w / 3.633));
        }

        let selectedBalconies;

        if (court) {
            selectedBalconies = [1, 3, 4, 7, 10, 11, 13];
        } else {
            selectedBalconies = n >= 4 ? [2] : [];
        }

        buildGuletskayaBrickFacade(builder, w, n, 4, {
            tone: 0xda_be_98,
            washed: false,
            balconies: selectedBalconies,
            entries: court ? [3, 10] : [],
            seed: building.seed + i * 0.413,
            fascia: false,
            arcade: side,
        });

        builder.box(builder.matte, clay, 0, 14.295, 0.016, w, 0.994, 0.131);
        buildGuletskayaEaves(builder, w, h, plaster);
    });

    for (const [x, z, width, depth, flues] of [
        [0.582, -2.965, 55.551, 12.784, 4],
        [-36.559, 0.849, 18.806, 13.61, 1],
        [37.123, 2.783, 17.777, 13.102, 1],
    ]) {
        builder.pose(x, 0, z, 0, () =>
            buildHippedRoof(builder, width, depth, h + 0.533, {
                hip: 4.751,
                lift: 1.286,
                tint: 0x71_69_66,
                flues,
                flue: 0xbe_98_74,
            }),
        );
    }
};
