import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    birdGlass,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    buildPharmacySign,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    half = PI * 0.5;

const dark = 0x32_35_3b;
const ash = 0x5b_5e_63;
const slate = 0x44_48_4e;
const smoke = 0x9d_9c_99;
const ivory = 0xe7_e6_df;
const gold = 0xff_ce_14;
const orange = 0xe8_5a_1f;
const berry = 0xa4_14_22;

// the projecting white fins wrap the corner and stop over the service road
const fins = (builder, x, z, w, lo, hi) => {
    const n = Math.floor(w / 0.499);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);

        builder.box(
            builder.metal,
            0x44_4a_52,
            u,
            (lo + hi) * 0.5,
            z + 0.091,
            0.125,
            hi - lo,
            0.266,
        );

        builder.box(
            builder.metal,
            0xde_de_de,
            u,
            (lo + hi) * 0.5,
            z + 0.219,
            0.178,
            hi - lo,
            0.052,
        );
    }
};

const loading = (builder, base) => {
    const {box, metal} = builder;
    box(builder.granite, 0x84_7b_71, 4.271, base + 0.337, 0.739, 7.416, 1.176, 1.696);
    box(metal, dark, 4.271, base + 4.363, 1.659, 8.886, 0.259, 3.737);

    for (const x of [0.697, 7.826]) {
        box(metal, ash, x, base + 2.581, 1.569, 0.161, 3.642, 0.161);
        builder.rod(metal, ash, [x, base + 3.478, 1.54], [x, base + 4.312, 2.798], 0.116, 0.122);
    }

    for (const x of [2.774, 5.982]) {
        buildCargoDoor(builder, x, 0.122, 2.611, base + 0.932, 2.994, 0x80_83_89, false);

        for (const s of [-1, 1]) {
            box(metal, dark, x + s * 1.038, base + 0.671, 1.639, 0.231, 0.465, 0.179);
        }
    }

    buildEntryLights(builder, 4.271, base + 4.196, 1.648, 5.926, 2);

    for (const x of [-9.256, -4.615, -3.513, 11.837]) {
        buildAirConditioner(builder, x, base + 3.28, 0.154);
    }

    buildShutter(builder, -6.966, 0.13, 1.264, base + 0.141, 2.287, ash);
};

export const buildBurkovsky52A = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        slate,
        (i, w, y) => {
            buildCladding(
                builder,
                0,
                0.101,
                w,
                y + 0.176,
                building.height - 0.098,
                slate,
                3.017,
                0.087,
                0x30_35_3b,
            );

            box(metal, ash, 0, y + 0.142, 0.064, w, 0.369, 0.172);

            if (i === 2) {
                fins(builder, 0, 0.125, w, 3.785, 6.426);

                for (const x of [-17.712, 15.92]) {
                    fins(builder, x, 0.123, 3.825, 0.064, 3.853);
                }

                buildShopBay(builder, -11.843, 0.145, 6.452, -0.541, 3.994, {
                    n: 6,
                    door: 2,
                    leaves: 2,
                    id: 16,
                    frame: dark,
                    transom: 2.464,
                    sill: 0.116,
                });

                buildShopBay(builder, 0.291, 0.145, 14.771, -0.307, 3.773, {
                    n: 13,
                    door: 6,
                    leaves: 2,
                    id: 2,
                    frame: dark,
                    sill: 0.048,
                    transom: 2.342,
                });

                birdGlass(builder, 11.065, 0.149, 5.657, -0.24, 3.788, {
                    n: 5,
                    door: 2,
                    frame: dark,
                    sill: 0.068,
                });

                buildChainLetters(builder, 'five', -11.811, 5.137, 0.432, 6.688, 1.344, '#f32947');
                buildPharmacySign(builder, 0.878, 5.008, 0.41, 6.378, 0.959);
                buildChizhikSign(builder, 10.116, 5.117, 0.433, 6.451, 1.076);

                const mark = buildStoreStrips(builder, 'burkovsky', [
                    'cityDrug',
                    'berries',
                    ['ОТКРЫТО', '148856', 'fafcff', 'ежедневно'],
                ]);

                mark(2, -1.647, 1.423, 0.301, 1.108, 0.681);
                box(metal, 0x0b_7a_56, -1.641, 1.544, 0.203, 1.201, 3.451, 0.052);
                mark(1, -5.796, 1.322, 0.35, 1.684, 0.408);

                for (const x of [-11.931, 0.749, 11.455]) {
                    buildEntryLights(builder, x, 3.605, 0.288, 5.86, 2);
                }
            } else if (i === 1) {
                loading(builder, y);
                fins(builder, -12.543, 0.121, 7.656, 3.782, 6.422);

                buildShopBay(builder, -11.671, 0.159, 3.274, 0.756, 1.748, {
                    n: 3,
                    id: 17,
                    frame: slate,
                    sill: 0.326,
                });

                addAddressPlate(builder, 'Бурковский проезд', '52А', -14.63, 3.239, 0.261);
            } else if (i === 3) {
                fins(builder, 11.143, 0.121, 10.274, 3.882, 6.416);

                for (const x of [-9.642, -4.173, 0, 9.847]) {
                    buildShopBay(builder, x, 0.14, 2.812, y + 1.317, 1.582, {
                        n: 3,
                        id: 16,
                        sill: 0.178,
                        frame: slate,
                    });
                }

                buildCargoDoor(builder, -12.921, 0.104, 2.734, y + 0.247);
            } else {
                for (const x of [-18.479, -8.768, 8.444, 18.818]) {
                    buildRainPipe(builder, x, building.height, 0.262, y + 0.274);
                }

                buildShutter(builder, 6.336, 0.124, 1.265, 0.392, 2.211, ash);

                for (const x of [-4.247, -2.974, -1.734, 13.417]) {
                    buildAirConditioner(builder, x, 4.821, 0.146);
                }
            }
        },
        dark,
    );

    for (const x of [-9.063, 8.363]) {
        box(matte, smoke, x, 6.511, -3.784, 1.412, 0.324, 10.451);

        for (const z of [-8.092, -2.419, 4.456]) {
            box(metal, ash, x, 6.952, z, 1.566, 0.996, 1.619);
            box(metal, smoke, x, 7.494, z, 1.985, 0.157, 1.99);
        }
    }
};

const planks = (builder, x, z, w, lo, hi, stain) => {
    const n = Math.ceil((hi - lo) / 0.207);

    for (let i = 0; i < n; i++) {
        const h = (hi - lo) / n,
            y = lo + h * (i + 0.5);

        builder.box(builder.matte, i % 4 ? stain : 0x60_43_2f, x, y, z, w, h * 0.947, 0.069);
        builder.box(builder.matte, 0x38_24_18, x, y - h * 0.46, z + 0.047, w, 0.026, 0.037);
    }
};

export const buildRusskayaIzbaMarket = builder => {
    const {box, metal, matte, panel, letters} = builder;
    const brown = 0x49_3a_35;
    const ochre = 0xc6_ad_64;
    const yellow = 0xf2_bc_13;

    const sign = buildStoreStrips(builder, 'izba', [
        ['ТАБАК', '3b3532', 'ed4747'],
        ['БАНЯ', '433b34', 'ee6141'],
    ]);

    // the shop and bath share a roof but the latter opens onto the narrow south side
    buildArcadeShell(
        builder,
        [
            [8.277, 9.881],
            [-11.462, 9.881],
            [-11.462, -9.873],
            [0.647, -9.873],
            [0.647, -8.171],
            [8.938, -8.171],
            [8.938, 7.83],
            [8.277, 7.83],
        ],
        5.566,
        ochre,
        (i, w, y) => {
            if (i === 0) {
                return;
            }

            if (i === 7) {
                planks(builder, 0, 0.071, w, 0.036, 4.52, brown);

                buildShopBay(builder, 0, 0.139, 1.687, 0.232, 2.489, {
                    n: 2,
                    id: 11,
                    door: 0,
                    frame: dark,
                });

                sign(1, 0, 3.257, 0.231, 1.973, 0.583);
            } else if (w > 6) {
                planks(builder, 0, 0.092, w, 3.91, 5.628, brown);
                buildShutter(builder, 0.573, 0.141, 1.673, y + 0.134, 2.428, brown);
                buildAirConditioner(builder, -2.496, 3.298, 0.191);
            }
        },
        brown,
    );

    builder.pose(0, 0, 9.881, 0, () => {
        planks(builder, -1.593, 0.074, 19.746, 3.736, 5.71, brown);

        buildShopBay(builder, -8.113, 0.086, 5.889, 0.109, 2.816, {
            n: 6,
            door: 1,
            id: 0,
            frame: dark,
        });

        buildShowcase(builder, 9, -7.228, 0.826, 0.317, 1.676, 0.829);
        buildShowcase(builder, 11, -5.921, 0.825, 0.317, 0.798, 0.831);
        buildChannelLetters(builder, 'ОБЖОРКА', -8.048, 3.221, 0.224, 3.914, 0.511, 0xf5_ed_df);
        box(matte, yellow, -4.132, 1.576, 0.131, 2.026, 3.117, 0.387);

        buildShopBay(builder, -4.132, 0.344, 1.797, 0.126, 2.664, {
            n: 2,
            id: 2,
            door: 0,
            leaves: 2,
            frame: yellow,
            sill: 0.038,
        });

        buildShopBay(builder, -0.712, 0.117, 4.576, 0.147, 2.69, {
            n: 4,
            door: 1,
            id: 11,
            frame: 0x9b_97_90,
        });

        sign(0, -0.833, 3.135, 0.214, 2.343, 0.498);

        for (const x of [-2.394, 0.968]) {
            box(matte, 0x35_33_30, x, 1.537, 0.363, 1.035, 2.343, 0.099);
            panel(letters('ТАБАК'), 0xed_e8_e1, x, 2.364, 0.451, 0.874, 0.22);
            box(matte, 0x90_39_32, x, 2.144, 0.427, 0.814, 0.081, 0.043);
        }

        buildShopBay(builder, 2.997, 0.133, 2.238, 0.132, 2.634, {
            n: 3,
            id: 11,
            door: 1,
            frame: dark,
        });

        buildShopBay(builder, 6.239, 0.124, 3.154, 0.277, 2.537, {n: 3, id: 11, frame: dark});

        for (const x of [1.731, 4.257]) {
            box(metal, brown, x, 1.624, 0.289, 0.123, 3.247, 0.469);
        }

        box(metal, brown, 3.014, 2.966, 0.491, 2.729, 0.457, 0.971);
        box(metal, 0x82_72_65, -1.585, 3.711, 0.636, 19.973, 0.168, 1.673, 0, 0.199);
        box(metal, brown, -1.59, 3.527, 1.451, 20.121, 0.147, 0.169);
        box(metal, brown, -1.591, 5.761, 0.242, 20.133, 0.157, 0.653);
        buildAirConditioner(builder, -10.492, 4.515, 0.163);
        buildChizhikSign(builder, -5.412, 4.739, 0.156, 8.084, 1.053);

        for (const x of [-8.783, -4.643, 0.288, 4.998]) {
            buildEntryLights(builder, x, 3.409, 1.256, 3.237, 2);
            buildEntryLights(builder, x, 5.637, 0.447, 3.941, 1);
        }
    });

    for (const x of [-8.998, -2.556, 5.11]) {
        builder.drum(metal, ash, x, 6.256, -2.938, 0.154, 1.736);
        builder.drum(metal, smoke, x, 7.116, -2.938, 0.283, 0.221, 0.083, 8);
    }
};

const roundWindow = (builder, x, y, z, r) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.drum(builder.metal, ash, 0, 0, 0, r, 0.182, r, 24);
            builder.drum(builder.glass, 0x63_84_97, 0, 0.111, 0, r - 0.089, 0.068, r - 0.089, 24);
        },
        1,
        half,
    );
};

// both entrances follow a bowed line between the two panelled side walls
const drumWall = (builder, front) => {
    const {box, metal} = builder;
    const radius = front ? 11.996 : 7.321;

    const extent = front ? 0.702 : 0.974,
        n = front ? 11 : 9;

    const step = (2 * extent) / n,
        w = 2 * radius * Math.tan(step * 0.5);

    for (let i = 0; i < n; i++) {
        const theta = -extent + (i + 0.5) * step;

        const x = radius * Math.sin(theta),
            z = radius * (Math.cos(theta) - 1);

        builder.pose(x, 0, z, -theta, () => {
            box(metal, ash, 0, 6.239, -0.986, w + 0.198, 4.841, 2.035);
            box(builder.matte, 0x73_76_76, 0, 8.666, -1.182, w + 0.036, 0.086, 2.495);

            for (const [a, b] of [
                [3.842, 5.318],
                [7.337, 8.699],
            ]) {
                buildCladding(builder, 0, 0.149, w + 0.056, a, b, orange, 1.111, 1.065, 0x94_38_11);
            }

            box(metal, dark, 0, 8.734, 0.052, w + 0.146, 0.103, 0.313);
            box(metal, 0xbb_41_19, 0, 6.221, 0.067, w + 0.053, 2.168, 0.112);

            buildShopBay(builder, 0, 0.142, w - 0.088, 5.306, 2.012, {
                id: 25,
                n: 1,
                frame: ivory,
                sill: 0.038,
                tint: 0xa1_b5_c8,
                depth: 2.889,
            });

            if (!front) {
                return;
            }

            box(metal, ash, 0, 1.624, -0.355, w + 0.196, 4.433, 0.448);

            buildShopBay(builder, 0, 0.013, w - 0.012, 0.116, 3.708, {
                id: 16,
                n: 1,
                door: i === 5 ? 0 : -1,
                leaves: 2,
                frame: ivory,
                transom: 2.531,
                sill: 0.236,
            });

            for (const lo of [0.863, 1.871]) {
                box(metal, ivory, 0, lo, 0.113, w, 0.075, 0.105);
            }

            if (i === 5) {
                box(metal, berry, 0, 2.997, 0.564, w + 0.538, 0.111, 1.217, 0, 0.132);
            }
        });
    }
};

const rearStairs = builder => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.087, 6.127, -0.065, 3.911, smoke);
    box(builder.matte, 0x70_66_61, 0, 0.312, 1.211, 5.297, 1.614, 2.658);
    buildStoop(builder, 0, 1.437, 4.033, 1.128, 6, 0.165, 0.726);

    for (const x of [-1.987, 1.987]) {
        builder.line(
            metal,
            berry,
            [
                [x, 2.083, 0.343],
                [x, 2.083, 2.203],
                [x, 1.251, 3.85],
            ],
            0.07,
        );

        for (const v of [0.244, 1.776, 2.178, 3.746]) {
            box(metal, berry, x, v > 3 ? 0.778 : 1.591, v, 0.086, 0.979, 0.079);
        }
    }

    box(metal, berry, 5.867, 0.575, 0.921, 6.883, 0.131, 1.435, 0, 0, -0.139);

    for (const v of [0.198, 1.633]) {
        builder.line(
            metal,
            berry,
            [
                [2.412, 2.069, v],
                [9.248, 1.115, v],
            ],
            0.055,
        );

        builder.line(
            metal,
            berry,
            [
                [2.412, 1.774, v],
                [9.248, 0.824, v],
            ],
            0.041,
        );

        for (let i = 0; i <= 6; i++) {
            const x = 2.522 + 1.116 * i;
            box(metal, berry, x, 1.025 - 0.079 * i, v, 0.068, 2.021 - 0.159 * i, 0.066);
        }
    }

    buildShopBay(builder, 0, 0.109, 1.951, 1.136, 2.317, {
        n: 2,
        door: 0,
        leaves: 2,
        frame: berry,
        id: 16,
    });

    box(metal, berry, 0, 3.599, 0.733, 2.569, 0.164, 1.864);
    buildEntryLights(builder, 0, 3.489, 1.473, 2.175, 2);

    for (const x of [-2.341, 2.338]) {
        buildShopBay(builder, x, 0.118, 0.938, 1.745, 1.789, {n: 1, frame: ivory, id: 16});
    }
};

const produceStall = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xd3_cd_bf, 0, 1.433, 0, 6.021, 3.294, 3.117);
    box(metal, berry, 0, 2.951, 0.276, 6.427, 0.391, 4.093);
    box(metal, ash, 0, 3.158, 0.236, 6.493, 0.061, 4.238);
    buildShopBay(builder, 0, 1.595, 5.468, 0.16, 2.525, {n: 5, id: 3, frame: ash, door: 4});
    builder.panel(builder.letters('ОВОЩИ  ФРУКТЫ'), 0xff_dd_95, 0, 2.914, 2.35, 3.983, 0.341);

    builder.pose(-0.687, 0, 3.184, 0, () => {
        builder.drum(matte, 0x22_57_b2, 0, 2.457, 0, 1.899, 0.644, 0.241, 8, PI / 8);
        builder.drum(metal, ash, 0, 1.449, 0, 0.041, 2.836);
        box(metal, 0x41_49_51, 0, 0.746, 0, 2.576, 0.13, 1.259);

        for (const x of [-1.079, 1.079]) {
            for (const z of [-0.468, 0.468]) {
                box(metal, slate, x, 0.321, z, 0.073, 0.864, 0.08);
            }
        }

        builder.level(136);

        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * 0.615;
            box(matte, 0x90_64_41, x, 0.853, 0.021, 0.596, 0.231, 1.039, 0, 0.163);

            for (let j = 0; j < 10; j++) {
                builder.orb(
                    matte,
                    [0xca_3d_24, 0xff_98_36, 0xa9_d0_38, 0xff_df_53][i],
                    x + ((j % 3) - 1) * 0.178,
                    0.997 + j * 0.019,
                    0.418 - j * 0.102,
                    0.116,
                    0.102,
                    0.107,
                    5,
                );
            }
        }

        builder.level();
    });
};

export const buildSovetskaya36AMarket = (builder, building) => {
    const {box, metal} = builder;

    const loop = [
        [14.32, 3.84],
        [12.81, 6.08],
        [11.17, 6.53],
        [7.36, 6.53],
        [4.14, 7.92],
        [0.27, 9.04],
        [-3.57, 8.91],
        [-7.29, 6.54],
        [-14.32, 6.54],
        [-14.15, 5.03],
        [-10.38, -0.53],
        [-9.07, -3.01],
        [-5.93, -7.08],
        [-2.5, -9.04],
        [3.34, -7.76],
        [6.09, -5.72],
        [8.17, -2.11],
        [13.77, 1.79],
    ];

    buildArcadeShell(builder, loop, building.height, 0x8a_88_86, (i, w, y) => {
        if ((i > 2 && i < 7) || (i >= 12 && i <= 14)) {
            return;
        }

        buildCladding(builder, 0, 0.091, w, 0.079, 8.573, smoke, 1.082, 1.031);

        if (i === 7) {
            roundWindow(builder, -1.424, 5.783, 0.192, 0.739);
            roundWindow(builder, 1.032, 5.782, 0.192, 0.712);
            buildChainLetters(builder, 'fix', 0, 7.737, 0.21, 5.29, 1.019, '#fefefa');
            buildShopBay(builder, -2.313, 0.164, 1.911, 1.832, 1.669, {n: 2, id: 16});

            for (let k = 0; k < 4; k++) {
                buildAirConditioner(builder, -2.313 + k * 1.156, 0.681, 0.172);
            }

            const offer = builder.graphic('my-price', 336, 331, (ctx, canvasWidth, h) => {
                ctx.fillStyle = '#ffcb10';
                ctx.fillRect(0, 0, canvasWidth, h);
                ctx.fillStyle = '#fbf6ed';
                ctx.beginPath();
                ctx.roundRect(35, 21, 266, 126, 42);
                ctx.fill();
                ctx.font = '900 44px Arial';
                ctx.fillStyle = '#bc142a';
                ctx.textAlign = 'center';
                ctx.fillText('ЦЕНЫ', 168, 69);
                ctx.fillText('РАДУЮТ', 167, 119);
                ctx.save();
                ctx.translate(147, 204);
                ctx.rotate(-0.128);
                ctx.fillText('МОЯ', 4, 0);
                ctx.font = '900 81px Arial';
                ctx.fillText('цена', 21, 57);
                ctx.beginPath();
                ctx.arc(22, 18, 81, 0.648, PI - 0.579);
                ctx.lineWidth = 7;
                ctx.strokeStyle = '#c9222e';
                ctx.stroke();
                ctx.restore();
            });

            box(metal, gold, 0.811, 2.932, 0.162, 3.918, 3.734, 0.133);
            builder.panel(offer, 0xff_ff_ff, 0.811, 2.932, 0.257, 3.908, 3.728);
        } else if (i === 2) {
            buildShutter(builder, 0.013, 0.147, 1.911, 0.267, 2.821, berry, true);
            addAddressPlate(builder, 'Советская', '36А', 0, 4.186, 0.218);
        } else if (i === 16) {
            buildCargoDoor(builder, 0.746, 0.094, 2.931, y + 0.18);

            for (const x of [-1.722, 2.223]) {
                buildAirConditioner(builder, x, 5.279, 0.133);
            }
        } else if (i === 9) {
            buildRainPipe(builder, 1.669, building.height, 0.212);
        }
    });

    builder.pose(0.011, 0, 9.373, 0, () => drumWall(builder, true));
    builder.pose(0.449, 0, -9.583, PI + 0.113, () => drumWall(builder, false));
    builder.pose(0.976, 0, -8.826, PI + 0.166, () => rearStairs(builder));
    builder.pose(9.651, 0.211, -10.397, PI + 0.35, () => produceStall(builder));

    for (const x of [-9.421, 7.423]) {
        builder.drum(metal, ash, x, 9.286, 3.074, 0.167, 1.756);
        builder.drum(metal, smoke, x, 10.167, 3.074, 0.29, 0.184, 0.078);
    }
};

export const buildSovetskayaGrill = (builder, building) => {
    const {box, metal, matte} = builder;
    const brown = 0x77_41_2c;

    const sign = buildStoreStrips(builder, 'grill-stops', [
        ['ТАБАК', '262322', 'dcad6d'],
        ['ОРЕХИ', '5c3c28', 'efc984'],
        ['СУХОФРУКТЫ', '583c2e', 'f7d8a4'],
    ]);

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        dark,
        (i, w, base) => {
            if (i === 0) {
                const step = w / 5;

                for (let k = 0; k < 5; k++) {
                    const x = (k - 2) * step;

                    buildShopBay(builder, x, 0.137, step - 0.226, 0.286, 2.613, {
                        n: 4,
                        id: [10, 19, 24, 4, 0][k],
                        door: 3,
                        frame: dark,
                        sill: 0.162,
                    });

                    for (const y of [2.986, 3.289, 3.587]) {
                        box(matte, brown, x, y, 0.169, step - 0.026, 0.074, 0.212);
                    }

                    for (const s of [-1, 1]) {
                        box(
                            matte,
                            brown,
                            x + s * (step * 0.5 - 0.057),
                            1.832,
                            0.191,
                            0.093,
                            4.025,
                            0.163,
                        );
                    }

                    if (k < 3) {
                        sign(k, x, 3.302, 0.348, step * 0.873, 0.654);
                    } else {
                        buildChannelLetters(
                            builder,
                            k === 3 ? 'ВКУСНЯШКА' : 'МАНГАЛ №1',
                            x,
                            3.364,
                            0.294,
                            step * 0.917,
                            0.396,
                            k === 3 ? 0xff_bd_66 : 0xf0_2a_39,
                            dark,
                            0.061,
                        );

                        if (k === 4) {
                            for (let j = 0; j < 3; j++) {
                                buildShowcase(
                                    builder,
                                    [9, 11, 8][j],
                                    x + (j - 1.5) * (step - 0.226) * 0.25,
                                    0.965,
                                    0.274,
                                    1.074,
                                    1.101,
                                );
                            }
                        }
                    }

                    buildStoop(builder, x + step * 0.327, 0.057, 1.437, 0.274, 1, 0.147, 0.74);
                    buildEntryLights(builder, x, 2.921, 0.446, 3.173, 2);
                }

                return;
            }

            if (i === 1) {
                buildCladding(
                    builder,
                    0,
                    0.091,
                    w,
                    base - 0.218,
                    building.height - 0.069,
                    0x68_6d_76,
                    1.396,
                    4.228,
                    0x47_4b_54,
                );

                buildChannelLetters(
                    builder,
                    'ТАБАК',
                    w * 0.265,
                    building.height - 0.512,
                    0.236,
                    2.447,
                    0.498,
                    ivory,
                    dark,
                    0.058,
                );

                return;
            }

            buildCladding(
                builder,
                0,
                0.121,
                w,
                base + 0.153,
                building.height - 0.133,
                brown,
                0.269,
                3.992,
                0x48_2b_1b,
            );

            if (i === 2) {
                for (const x of [-7.691, 0.353, 8.147]) {
                    buildAirConditioner(builder, x, 2.651, 0.131);
                }

                for (const x of [-5.142, 8.792]) {
                    buildShutter(builder, x, 0.133, 1.129, 0.249, 2.343, slate);
                }
            }
        },
        brown,
    );

    builder.drum(metal, ash, 9.773, 4.076, 1.414, 0.216, 2.916);
    builder.drum(metal, smoke, 9.773, 5.544, 1.414, 0.274, 0.153, 0.191);
};
