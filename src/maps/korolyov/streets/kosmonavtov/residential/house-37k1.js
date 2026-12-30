import {annular} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
    buildEntrance,
    buildCondenser,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../../city/architecture/bank-facade.js';
import {buildShowcaseBay} from '../../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildEntryLights,
    buildChainLetters,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../../city/shops/showcase.js';

const {PI} = Math,
    both = [-1, 1];

const brick = 0xb4_55_3b;
const cream = 0xe0_b5_7e;
const clay = 0xbf_60_44;
const ivory = 0xe4_de_d3;
const pearl = 0xd7_d8_d6;
const silver = 0x9c_a1_a7;
const zinc = 0x62_68_71;
const stone = 0xb3_a3_8e;

const blue = 0x27_4c_86,
    green = 0x37_7e_42,
    rose = 0xb3_2c_36;

const lo = 4.54;
const h = 2.984;
const top = lo + 6 * h;

const orangeBrick = (builder, x, w, z, seed, side = false) => {
    const tone = side ? brick : cream;

    buildElevation(builder, {
        w,
        x,
        z,
        base: lo,
        h,
        rows: 6,
        n: 1,
        width: side ? 1.927 : 1.55,
        height: 1.649,
        color: tone,
        tile: wallFinish.whiteBrick,
        seed,
    });

    for (const yy of side ? [0, 1, 2, 3, 4, 5] : [1, 2]) {
        buildElevation(builder, {
            w,
            x,
            z: z + 0.029,
            base: lo + h * yy - 0.521,
            h: 1.021,
            n: 1,
            width: 0,
            color: side ? clay : brick,
            tile: wallFinish.whiteBrick,
            seed,
        });
    }

    if (Math.abs(Math.cos(seed)) > 0.41) {
        buildCondenser(
            builder,
            x - w * 0.5 + 0.554,
            lo + h * (2 + Math.floor(Math.abs(Math.cos(seed * 0.56)) * 3)),
            z + 0.042,
        );
    }
};

const face = (builder, s) => {
    const {box, metal, matte} = builder;
    const gap = 100.942 / 3;

    for (let i = 0; i < 3; i++) {
        const section = (i - 1) * gap,
            seed = i * 71 + s * 13.283;

        builder.pose(section, 0, 0, 0, () => {
            for (const side of both) {
                orangeBrick(builder, side * 14.969, 3.713, 0.143, seed + side, true);
                orangeBrick(builder, side * 6.563, 4.489, 0.083, seed + side * 22.14);
                const x = side * 10.957;

                const path = [-2.147, -1.228, 0, 1.228, 2.147].map(u => [
                    x + u,
                    0.417 + 0.894 * (1 - (u * u) / 4.647),
                ]);

                annular(builder, path, lo + 0.048, h, 6, ivory, stone);

                for (let l = 0; l <= 6; l++) {
                    builder.line(
                        metal,
                        0x92_8e_87,
                        path.map(([u, v]) => [u, lo + h * l + 0.547, v]),
                        0.056,
                        0.08,
                    );
                }

                box(matte, brick, side * 13.177, lo + 3 * h, 0.193, 0.227, h * 6, 0.349);
                box(matte, cream, side * 8.799, lo + 3 * h, 0.177, 0.146, h * 6, 0.296);
                builder.level(332);

                for (let j = 0; j < 5; j++) {
                    const [u, v] = path[j];
                    box(metal, silver, u, lo + 3 * h, v + 0.042, 0.043, 6 * h, 0.047);
                }

                builder.level();
            }

            const z = s > 0 ? 0.552 : 0.713;

            buildBalconies(builder, {
                x: 0,
                w: 8.558,
                z: 0.075,
                depth: z,
                base: lo,
                h,
                n: 6,
                rows: 6,
                color: ivory,
                kind: wallStyle.loggia,
                tile: wallFinish.slab,
                seed: seed + 11,
            });

            if (s > 0) {
                box(matte, i === 1 ? brick : cream, 0, top + 0.496, 0.03, gap, 1.07, 0.649);

                for (const x of [-0.991, 0, 0.991]) {
                    box(metal, zinc, x, top + 0.465, 0.373, 0.385, 0.621, 0.062);
                }
            } else {
                const y = 0.244;
                buildEntrance(builder, 0, 0.13, y, {color: clay, index: i + 1, door: 0x40_41_41});

                for (const a of both) {
                    buildElevation(builder, {
                        x: a * 9.221,
                        w: 13.283,
                        z: 0.176,
                        base: 0.486,
                        h: 3.721,
                        n: 4,
                        color: cream,
                        width: 1.496,
                        height: 1.654,
                        tile: wallFinish.whiteBrick,
                        seed: seed + 11 * a,
                    });
                }
            }
        });
    }
};

// бетонные козырьки с пологим сводом вынесены поверх витрин
const visor = (builder, x, w, at, shade) => {
    const {box, metal, matte} = builder;
    const lip = 1.386;
    box(matte, shade, x, at + 0.189, 0.603, w, 0.384, lip);

    const curve = Array.from({length: 15}, (_, j) => {
        const t = j / 7 - 1;
        return [x + t * w * 0.5, at - 0.122 - t * t * 0.302, 1.328];
    });

    builder.skin(matte, shade, [curve, curve.map(([u, , v]) => [u, at + 0.305, v])]);
    builder.line(metal, silver, curve, 0.063, 0.092);
    buildEntryLights(builder, x, at - 0.141, 0.848, w * 0.83, 2);
};

const storefront = builder => {
    const {box, metal, matte, light, lamp} = builder;

    const sign = buildStoreStrips(builder, 'cosmonauts37', [
        'farmLand',
        ['ПРОДУКТЫ', 'c6c7c1', '075c48', '', 'italic 800 94px Arial'],
        ['WILDBERRIES', 'ededee', '992d72'],
        'ozon',
        ['КЛИНИКА ЦИФРОВОЙ СТОМАТОЛОГИИ', '19478e', 'ffffff'],
        ['ИНТЕРДЕНТОС', 'f1f3f5', '175b94', 'стоматология'],
        ['Социальная аптека', 'efeeea', 'b92130'],
        ['О П Т И К А', 'd8d9d6', '273e63'],
        ['ЦВЕТЫ', 'f0f3ee', '489133'],
        ['У ПАЛЫЧА', 'e2e4df', '52242c', '', 'bold 94px Georgia'],
        ['ПЛАНЕТА ЗДОРОВЬЯ', 'f2f3ea', '438334', 'АПТЕКА'],
        ['farmlend.ru', '138e4a', 'ffffff'],
    ]);

    buildElevation(builder, {
        w: 100.948,
        z: 0.031,
        h: 4.522,
        n: 13,
        base: -0.121,
        width: 0,
        color: cream,
        tile: wallFinish.whiteBrick,
    });

    box(builder.granite, stone, 0, -0.041, 0.097, 100.95, 1.178, 0.2);

    for (const [x, w, c, deep] of [
        [-45.28, 10.38, 0xc0_c7_ce, 1.015],
        [-26.679, 26.806, pearl, 0.615],
        [-4.293, 18.016, blue, 1.542],
        [27.58, 45.67, ivory, 0.587],
    ]) {
        box(metal, c, x, 3.984, deep * 0.5, w, 0.909, deep + 0.08);
        box(metal, zinc, x, 4.487, deep * 0.5, w + 0.039, 0.094, deep + 0.131);
        box(metal, silver, x, 3.516, deep * 0.5, w + 0.044, 0.065, deep + 0.141);
    }

    // отметки входов общие по первому этажу, с юга ещё три ступени
    for (const [x, w, id, n, door = -1, start = 0.736, leaves = 1, frame = ivory] of [
        [-48.113, 4.126, 2, 4],
        [-43.134, 3.622, 2, 3, 1, 0.801, 1, 0x93_9c_9e],
        [-38.021, 3.859, 3, 4],
        [-34.398, 2.237, 24, 2, 0],
        [-30.452, 4.568, 24, 4],
        [-25.323, 4.778, 24, 4],
        [-21.098, 2.237, 24, 1, 0],
        [-17.199, 4.974, 24, 4],
        [-9.321, 6.382, 2, 5, 1, 0.614, 2],
        [-3.539, 4.296, 2, 4],
        [0.039, 1.72, 2, 2, 0, 0.596, 2],
        [3.859, 4.373, 2, 4],
        [8.49, 2.327, 2, 2, 0, 0.604, 2],
        [12.867, 4.659, 2, 4],
        [18.008, 5.136, 25, 5, 2, 0.542],
        [23.638, 4.927, 6, 4],
        [27.791, 1.921, 6, 2, 0, 0.536],
        [31.683, 4.484, 15, 4],
        [35.37, 1.982, 15, 2, 0, 0.527],
        [39.502, 4.885, 20, 4],
        [43.717, 2.627, 2, 2, 0, 0.568, 2],
        [47.862, 4.276, 2, 4],
    ]) {
        const y = door < 0 ? start + 0.086 : start;
        buildShowcaseBay(builder, x, 0.174, w, y, id, n, door, frame, 3.512 - y, leaves);

        if (door < 0) {
            box(metal, ivory, x, y + 0.237, 0.289, w + 0.181, 0.092, 0.408);
            continue;
        }

        const wide = x === -9.321;
        const base = door === 0 && n > 1 && leaves === 1 ? x - w * 0.25 : x;
        const ground = -0.027 - x * 0.0089;
        const count = Math.max(2, Math.round((y - ground) / 0.154));
        let breadth;

        if (wide) {
            breadth = 7.475;
        } else {
            breadth = x === -43.134 ? 3.452 : Math.max(w + 0.336, 2.081);
        }

        const deck = x === -43.134 || x === 43.717 ? 1.421 : 0.931;

        let entranceSide;

        if (x === 43.717) {
            entranceSide = 'right';
        } else {
            entranceSide = x === -43.134 ? 'right' : x > 0 && x !== 35.37 && x !== 27.791;
        }

        buildStoop(
            builder,
            base,
            0.081,
            breadth,
            y,
            count,
            (y - ground + 0.012) / count,
            deck,
            entranceSide,
        );

        if (x === -43.134 || x === 43.717) {
            builder.pose(base - breadth * 0.5, ground, deck * 0.5 + 0.096, 0, () =>
                ramp(builder, 0, 0, y - ground, x < 0 ? 5.671 : 6.492, -1),
            );
        }

        if (x === -34.398 || x === -21.098 || x === 8.49 || x === 27.791 || x === 35.37) {
            visor(builder, x, 3.135, 3.922, pearl);
        }
    }

    for (const [j, x, z, w, high, y = 3.992] of [
        [0, -43.743, 1.145, 6.057, 0.875],
        [11, -48.287, 1.156, 2.571, 0.661],
        [1, -38.017, 0.773, 4.059, 0.764],
        [2, -33.132, 1.403, 5.39, 0.848],
        [3, -17.811, 0.826, 4.163, 0.826],
        [4, -7.254, 1.641, 11.772, 0.881],
        [5, 0, 1.714, 3.378, 1.418, 3.871],
        [6, 10.421, 1.428, 6.563, 0.858],
        [7, 23.614, 0.758, 5.228, 0.838],
        [8, 35.18, 1.407, 3.068, 0.891],
        [9, 39.43, 0.816, 5.183, 0.809],
        [10, 47.945, 0.764, 4.824, 0.852],
    ]) {
        sign(j, x, y, z, w, high);
    }

    for (const s of [-12.519, -8.92, -5.529]) {
        builder.drum(matte, ivory, s, 2.043, 1.288, 0.154, 2.876, 0.15, 9);
        builder.drum(metal, silver, s, 0.726, 1.288, 0.236, 0.195, 0.214, 9);
    }

    buildChannelLetters(
        builder,
        'САНТЕХНИКА',
        17.391,
        3.967,
        0.757,
        5.294,
        0.386,
        green,
        0x16_46_37,
        0.09,
    );

    buildChannelLetters(
        builder,
        'АПТЕКА',
        43.797,
        4.047,
        0.767,
        3.307,
        0.574,
        0x92_9e_23,
        0x45_6b_2b,
        0.082,
    );

    for (const x of [-49.974, 6.757]) {
        const z = x < 0 ? 1.176 : 0.883;

        for (const k of both) {
            box(
                lamp,
                light(0x10_ac_61, 1.426),
                x,
                3.98,
                z + k * 0.009,
                k > 0 ? 0.149 : 0.647,
                k > 0 ? 0.643 : 0.158,
                0.128,
            );
        }
    }

    builder.level(206);

    for (const s of both) {
        for (let i = 0; i < 14; i++) {
            const x = 35.397 + s * (1.281 + Math.sin(i * 1.791) * 0.062);
            box(matte, 0x41_66_36, x, 0.61 + 0.214 * i, 0.442, 0.152, 0.39, 0.189);

            builder.drum(
                matte,
                i % 3 === 0 ? 0xff_ef_e3 : 0xf9_d9_c8,
                x,
                0.669 + i * 0.207,
                0.554,
                0.123,
                0.119,
                0.122,
                7,
            );
        }
    }

    buildShowcase(builder, 15, 31.42, 1.987, 0.349, 1.521, 1.922);
    builder.level();
};

export const buildKosmonavtov37K1 = builder => {
    const {pose, box, matte, metal} = builder;
    box(matte, cream, 0, (top - 0.834) * 0.5, 0, 100.947, top + 0.834, 14.23);

    for (const s of both) {
        pose(0, 0, s * 7.123, s > 0 ? 0 : PI, () => {
            face(builder, s);

            if (s > 0) {
                storefront(builder);
            }
        });

        pose(s * 50.476, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: 14.237,
                z: 0.084,
                h,
                base: lo,
                n: 4,
                rows: 6,
                width: 1.518,
                tile: wallFinish.whiteBrick,
                color: brick,
                seed: 1.27 * s,
            });

            for (const i of [1, 2]) {
                buildElevation(builder, {
                    w: 14.23,
                    z: 0.112,
                    h: 1.004,
                    base: lo + h * i - 0.498,
                    n: 1,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: clay,
                });
            }

            box(matte, brick, 0, 1.614, 0.047, 14.26, 3.936, 0.097);
            box(metal, pearl, -4.195 * s, 4.001, 0.342, 5.887, 0.979, 0.836);
            buildShowcaseBay(builder, -4.526 * s, 0.084, 4.561, 0.824, 2, 4, -1, ivory, 2.643);

            if (s < 0) {
                buildChannelLetters(
                    builder,
                    'АПТЕКА',
                    4.23,
                    3.977,
                    0.836,
                    3.878,
                    0.498,
                    rose,
                    0x81_36_40,
                    0.083,
                );
            } else {
                buildChainLetters(
                    builder,
                    'planetHealth',
                    -4.199,
                    3.997,
                    0.841,
                    4.698,
                    0.684,
                    '147637',
                );
            }

            addAddressPlate(builder, 'Космонавтов', '37 к1', 2.382 * s, 3.066, 0.136);
        });
    }

    buildTowerRoof(builder, 100.942, 14.251, top + 0.236, 0.163, false);
    box(matte, cream, 0, top + 0.392, 0, 99.997, 0.817, 13.199);
    box(metal, zinc, 0, top + 0.841, 0, 100.591, 0.147, 13.558);
};
