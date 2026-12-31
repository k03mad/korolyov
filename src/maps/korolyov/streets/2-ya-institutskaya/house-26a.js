import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCladding,
    buildChainLetters,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerCurtainWall,
    buildFireBalconies,
} from '../../../../city/architecture/tower-cladding.js';

const white = 0xe7_e5_df;
const tin = 0x9c_a6_ad;
const sand = 0xe7_ba_7c;
const brown = 0x80_5b_53;
const dark = 0x4c_3c_39;

const loop = [
    [32.36, -6.48],
    [-5.34, -6.47],
    [-12.87, 5.27],
    [-12.77, 23.67],
    [-32.37, 23.68],
    [-32.36, 7.78],
    [-30.36, 7.77],
    [-30.39, -15.03],
    [-26.01, -18.95],
    [-20.93, -23.68],
    [32.37, -23.68],
];

const flats = [...loop.slice(0, 3), [-12.82, 7.78], ...loop.slice(6)];

const names = [
    'ozon',
    'wine',
    ['ПРОДУКТЫ', 'fbd01a', '22251c'],
    'ymarket',
    ['SUNSET COFFEE WAVE', '463533', 'f6e5bb'],
    ['ДЕВЧАТА', '703744', 'f5dec5'],
    ['ЛИЛИЯ', '674248', 'f5efe5', 'АТЕЛЬЕ'],
    ['ЛАПКИ В ПОРЯДКЕ', '36688c', 'fff0e3'],
    ['СУВЕНИР-ГРАД', '473230', 'ee3832'],
    ['BIG WASH', '283345', 'fbefcc'],
    'berries',
];

const porch = (builder, x, y) => {
    builder.box(builder.matte, 0xca_9a_64, x, y + 1.768, 0.072, 4.217, 3.892, 0.175);
    builder.box(builder.metal, 0x77_59_49, x, y + 1.231, 0.194, 1.671, 2.482, 0.107);
    builder.box(builder.metal, tin, x + 0.438, y + 1.264, 0.309, 0.047, 0.406, 0.122);
    builder.box(builder.metal, 0x8c_64_48, x, y + 2.807, 0.763, 4.382, 0.217, 1.905);
    buildStoop(builder, x, 0.17, 3.182, y, 3, 0.14, 0.922);
    buildEntryLights(builder, x, y + 2.627, 1.336, 3.49, 2);
};

const coffee = (builder, w, sign) => {
    buildShopBay(builder, 1.452, 0.192, w - 3.639, 0.643, 2.931, {
        n: 8,
        door: 5,
        id: 13,
        frame: white,
        sill: 0.146,
    });

    for (let i = 0; i < 34; i++) {
        const u = ((i - 16.5) * (w - 2.773)) / 34 + 1.18;
        const dye = i % 2 ? 0x62_47_3a : 0xeb_d2_a6;

        builder.rod(
            builder.matte,
            dye,
            [u, 3.826, 0.144],
            [u, 3.116, 1.161],
            (w - 2.728) / 34,
            0.079,
        );

        builder.box(builder.matte, dye, u, 3.006, 1.153, (w - 2.761) / 34, 0.249, 0.056);
    }

    sign(4, 1.462, 4.077, 0.177, 6.243, 0.73);
    buildStoop(builder, 3.764, 0.201, 4.021, 0.651, 3);
};

// a small supermarket projects beyond the upper floors, on the outside of the bend
export const buildInstitutskaya26A = (builder, building) => {
    const sign = buildStoreStrips(builder, 'institute', names);
    const {box, metal} = builder;

    buildArcadeShell(builder, loop, 4.659, brown, (i, w, y) => {
        if (w < 2.8) {
            return;
        }

        buildCladding(builder, 0, 0.017, w, y, 4.742, brown, 1.081, 0.918, 0x69_4e_47);
        box(metal, dark, 0, y + 0.016, 0.098, w + 0.077, 0.967, 0.079);
        const base = y + 0.493;

        if (i === 4) {
            buildShopBay(builder, -0.102, 0.165, 2.923, base, 2.937, {
                door: 0,
                n: 2,
                leaves: 2,
                frame: white,
                id: 17,
                sill: 0.067,
            });

            for (const s of [-1, 1]) {
                buildShopBay(builder, s * 5.243, 0.14, 2.625, base + 1.036, 1.929, {
                    n: 2,
                    frame: white,
                    id: 17,
                });

                for (const arcadeShellY of [1.617, 2.339, 2.936]) {
                    for (const x of [-0.79, 0.718]) {
                        builder.pose(
                            s * 5.243 + x,
                            arcadeShellY,
                            0.302,
                            0,
                            () => {
                                builder.drum(
                                    builder.matte,
                                    0xf5_c4_14,
                                    0,
                                    0,
                                    0,
                                    0.109,
                                    0.019,
                                    0.109,
                                    9,
                                );
                            },
                            1,
                            Math.PI * 0.5,
                        );
                    }
                }
            }

            buildChainLetters(builder, 'chizh', -1.963, 4.046, 0.241, 3.951, 0.958, '#ffcb13');
            sign(2, 2.02, 4.052, 0.233, 3.594, 0.725);
            buildStoop(builder, -0.109, 0.199, 4.102, base, 3, 0.143, 0.639);
        } else if (i === 7 || i === 8) {
            buildShopBay(builder, 0, 0.162, w - 0.37, base, 3.016, {
                n: 4,
                id: 6,
                door: 1,
                leaves: 2,
                frame: tin,
            });

            sign(i === 7 ? 3 : 10, 0, 3.925, 0.22, w * 0.849, 0.819);

            buildStoop(builder, 0, 0.196, 3.247, base, 3);
        } else if (i === 6) {
            for (const [x, door] of [
                [-9.508, false],
                [-5.459, true],
            ]) {
                box(metal, 0x93_3e_89, x, base + 1.489, 0.158, 2.184, 2.956, 0.092);

                buildShopBay(builder, x, 0.216, 2.044, base + 0.086, 2.777, {
                    n: 2,
                    door: door ? 0 : -1,
                    leaves: 2,
                    frame: tin,
                    id: 17,
                });
            }

            sign(1, -5.852, 3.966, 0.241, 5.542, 0.883);

            builder.panel(
                builder.letters('СУПЕРМАРКЕТ'),
                0x8c_c6_46,
                -10.141,
                4.099,
                0.237,
                2.439,
                0.247,
            );

            builder.panel(
                builder.letters('НАПИТКОВ'),
                0x8c_c6_46,
                -9.873,
                3.808,
                0.237,
                1.916,
                0.247,
            );

            buildStoop(builder, -5.459, 0.25, 2.866, base + 0.058, 3, 0.136, 0.575);

            for (let j = 0; j < 3; j++) {
                buildAirConditioner(builder, -3.381, 1.011 + 1.031 * j, 0.152);
            }

            for (const x of [-1.241, 2.672, 6.077, 9.544]) {
                buildShopBay(builder, x, 0.155, 1.946, base + 0.761, 2.136, {
                    n: 2,
                    frame: white,
                    id: 17,
                });

                for (const u of [-0.562, -0.226, 0.295, 0.635]) {
                    for (const v of [1.046, 1.695]) {
                        builder.pose(
                            x + u,
                            base + v,
                            0.296,
                            0,
                            () => {
                                builder.drum(
                                    builder.matte,
                                    0xf5_c4_14,
                                    0,
                                    0,
                                    0,
                                    0.085,
                                    0.014,
                                    0.085,
                                    10,
                                );
                            },
                            1,
                            Math.PI * 0.5,
                        );
                    }
                }
            }
        } else if (i === 9) {
            for (const [x, k] of [
                [-17.16, 9],
                [-11.566, 6],
                [-3.845, 7],
                [7.784, 5],
                [14.58, 8],
                [21.784, 0],
            ]) {
                const arcadeShellY = builder.ground(x, 0.25) + 0.397;

                buildShopBay(builder, x, 0.177, 4.61, arcadeShellY, 2.491, {
                    n: 4,
                    door: 0,
                    id: k === 0 ? 24 : 6,
                    sill: 0.332,
                    frame: white,
                });

                sign(k, x, arcadeShellY + 3.035, 0.243, 4.469, 0.639);
                buildStoop(builder, x - 1.667, 0.235, 2.214, arcadeShellY, 2, 0.157);
            }

            addAddressPlate(builder, '2-я Институтская', '26А', -24.729, 3.478, 0.279);
        } else if (i === 10) {
            coffee(builder, w, sign);
        } else {
            const n = Math.floor(w / 4.137);

            for (let j = 0; j < n; j++) {
                const x = ((j + 0.5 - n * 0.5) * w) / n;

                if ((i === 0 && j === 5) || (i === 1 && j === 1)) {
                    porch(builder, x, base);
                } else {
                    buildShopBay(builder, x, 0.156, 1.721, base + 0.965, 1.896, {
                        n: 2,
                        frame: tin,
                        id: 6,
                        sill: 0.113,
                    });
                }
            }
        }
    });

    const lo = 4.716;
    const h = 2.977;
    const top = lo + 16 * h;
    buildGlassRoof(builder, flats, top + 0.443, 0.473, 0xb1_8a_52, tin);

    for (const [i, [x, z]] of flats.entries()) {
        const [u, v] = flats[(i + 1) % flats.length];
        const len = Math.hypot(u - x, v - z);

        builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(z - v, x - u), () => {
            const n = Math.max(Math.round(len / 3.537), 1),
                seed = building.seed + i * 0.412;

            buildElevation(builder, {
                base: lo,
                w: len,
                h,
                rows: 16,
                n,
                width: 1.757,
                height: 1.624,
                color: sand,
                tile: wallFinish.whitewash,
                kind: wallStyle.flat,
                seed,
            });

            if (len > 5.881) {
                const m = len > 20 ? Math.ceil(len / 13.12) : 1;

                for (let j = 0; j < m; j++) {
                    const innerX = (j + 0.5 - m * 0.5) * (len / m);
                    const w = Math.min(5.432, len - 0.891);

                    if ((i === 0 && (j === 0 || j === 2)) || i === 1) {
                        buildFireBalconies(
                            builder,
                            innerX,
                            0,
                            w,
                            1.341,
                            lo,
                            h,
                            16,
                            sand,
                            0xc4_90_5b,
                            seed + j,
                        );
                    } else {
                        buildTowerCurtainWall(builder, innerX, 0.719, w, 0.743, lo, h, 16, {
                            n: 6,
                            unit: 3,
                            cut: 0.772,
                            rail: 0xb7_8d_57,
                            tones: [[16, sand]],
                            seed: seed * 0.912 + j,
                        });
                    }

                    if (len > 12) {
                        buildAirConditioner(builder, innerX + 3.487, lo + h * (2.149 + j), 0.106);
                    }
                }
            }
        });
    }

    for (const [x, z] of [
        [-20.589, -5.446],
        [11.287, -13.439],
    ]) {
        box(metal, 0x96_80_6e, x, top + 1.097, z, 7.448, 1.543, 5.287);
    }
};
