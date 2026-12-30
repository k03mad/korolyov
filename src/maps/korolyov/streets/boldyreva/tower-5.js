import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildPharmacySign,
    buildStoop,
    buildEntryLights,
    buildCladding,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const {PI} = Math;
const orange = 0xc6_6c_41;
const red = 0xb8_32_29;
const peach = 0xe6_b7_7f;
const cream = 0xed_de_c0;
const white = 0xe6_e5_de;
const tin = 0xa7_a6_99;
const iron = 0x42_47_49;
const grey = 0x9b_97_92;
const raspberry = 0xab_24_8b;
const h = 2.989;
const base = 4.096;
const levels = 16;
const roof = base + levels * h + 0.531;

const groundGlass = (builder, x, w, y, n = 2, bars = true) => {
    buildOfficeLights(builder, x, 0.294, n, y + 0.624, w / n, 1.928, white);

    if (bars) {
        for (let i = 0; i < n; i++) {
            lattice(
                builder,
                x + w * ((i + 0.5) / n - 0.5),
                y + 1.6,
                0.544,
                w / n - 0.036,
                1.948,
                grey,
            );
        }
    }
};

const projectingSign = (builder, x, y, z, text, tint) => {
    const {metal, box} = builder;
    box(metal, iron, x, y, z + 0.217, 0.084, 0.093, 0.494);
    box(metal, tint, x, y, z + 0.679, 0.142, 0.849, 0.95);

    for (const s of [-1, 1]) {
        builder.panel(
            builder.letters(text),
            builder.light(white),
            x + s * 0.083,
            y,
            z + 0.679,
            0.781,
            0.27,
            s * PI * 0.5,
        );
    }
};

const counter = (builder, w, sign) => {
    const {metal, box} = builder;
    const y = 0.5;

    const counterBase = (x, span, color, tile = wallFinish.silicate, z = 0.152) => {
        buildElevation(builder, {w: span, x, h: 4.439, base: -0.373, width: 0, color, tile, z});
    };

    buildPlinth(builder, w, 0.062, 0.293, -0.91, 0x73_54_47);
    counterBase(-18.699, 19.696, orange, wallFinish.brick);
    counterBase(-5.178, 7.387, cream);
    counterBase(2.241, 7.509, cream);
    counterBase(11.286, 10.597, orange, wallFinish.brick);
    counterBase(22.608, 12.151, cream);

    for (const [x, span] of [
        [-25.884, 1.809],
        [-20.265, 1.72],
        [-16.869, 1.695],
        [-12.211, 1.813],
    ]) {
        groundGlass(builder, x, span, y, 2, false);
    }

    buildShowcaseBay(builder, -14.543, 0.236, 1.559, y, 2, 2, 0, white, 2.673);
    buildStoop(builder, -14.552, 0.266, 2.256, y, 2, 0.146, 0.792);
    sign(0, -15.473, 3.396, 0.451, 8.336, 0.843);
    buildPharmacySign(builder, -10.585, 3.408, 0.546, 0.744, 0.761);
    buildCladding(builder, -5.196, 0.237, 8.661, 0.216, 3.919, 0xb7_ba_c0, 1.071, 1.224, grey);

    for (const [i, x] of [-7.517, -3.077].entries()) {
        const shade = i ? 0x36_53_8d : raspberry;
        buildShowcaseBay(builder, x, 0.406, 3.643, 0.469, 24, 3, 1, white, 2.577);
        sign(i + 1, x, 3.474, 0.587, 4.383, 0.756);
        box(metal, shade, x - 1.383, 1.933, 0.511, 0.596, 0.399, 0.089);
        buildStoop(builder, x, 0.434, 2.793, 0.448, 2, 0.138, 0.816);

        projectingSign(
            builder,
            x - 1.925,
            2.669,
            0.468,
            i ? 'OZON' : 'WB',
            i ? 0xc2_21_85 : raspberry,
        );

        buildAirConditioner(builder, x + 0.977, 2.802, 0.548);
    }

    groundGlass(builder, 0.937, 2.181, 0.415);
    groundGlass(builder, 4.414, 2.393, 0.383);
    buildChannelLetters(builder, 'Красное', 1.755, 3.38, 0.522, 2.944, 0.519, red, grey, 0.109);
    buildChannelLetters(builder, '&Белое', 4.548, 3.38, 0.522, 2.646, 0.508, white, grey, 0.109);

    buildShopBay(builder, 9.546, 0.243, 3.849, 0.406, 2.624, {
        id: 17,
        n: 4,
        door: 1,
        leaves: 2,
        frame: white,
    });

    buildStoop(builder, 9.527, 0.264, 3.173, 0.413, 3, 0.138, 0.939, true);
    groundGlass(builder, 13.818, 2.802, 0.319, 3);

    for (const x of [7.782, 11.311]) {
        lattice(builder, x, 1.734, 0.461, 0.89, 2.437, grey);
        box(metal, red, x, 1.053, 0.497, 0.496, 0.542, 0.101);
        builder.panel(builder.letters('КБ'), white, x, 1.074, 0.566, 0.401, 0.296);
    }

    for (const x of [17.967, 20.724, 24.836]) {
        groundGlass(builder, x, 1.818, 0.271);
    }

    for (const [x, counterY] of [
        [-19.76, 3.29],
        [1.138, 2.938],
        [4.662, 2.947],
        [20.453, 3.361],
    ]) {
        buildAirConditioner(builder, x, counterY, 0.386);
    }

    box(metal, 0xb6_b8_af, 0, 4.042, 0.319, w, 0.178, 0.573);

    for (const [x, width] of [
        [-14.64, 4.384],
        [-5.697, 6.863],
        [8.982, 4.699],
    ]) {
        buildEntryLights(builder, x, 3.881, 0.517, width, 3);
    }
};

const homeSide = (builder, w, seed, side) => {
    const {metal, box} = builder;

    const specs = [
        [-28.5, -25.016, orange, 1, 1.839],
        [-25.016, -20.539, peach, 1, 4.003],
        [-20.539, -14.347, peach, 1, 5.693],
        [-14.347, -8.796, cream, 2, 1.627],
        [-8.796, -4.612, peach, 1, 3.923],
        [-4.612, 1.026, peach, 1, 5.327],
        [1.026, 6.791, cream, 2, 1.761],
        [6.791, 11.302, peach, 1, 4.159],
        [11.302, 16.517, peach, 1, 4.973],
        [16.517, 22.26, cream, 2, 1.737],
        [22.26, 25.255, peach, 1, 2.663],
        [25.255, 28.5, peach, 1, 1.654],
    ];

    const scale = w / 57;

    for (const [i, [start, end, tint, n, span]] of specs.entries()) {
        const x = (start + end) * 0.5 * scale;
        const dx = (end - start) * scale;
        const stone = tint === cream;
        const deep = span > 2.3;
        let z;

        if (stone) {
            z = 0.568;
        } else {
            z = deep ? 0.121 : 0.308;
        }

        const prop = {
            x,
            w: dx + 0.038,
            z,
            h,
            base,
            width: span * scale,
            height: deep ? 1.744 : 1.591,
            tile: stone ? wallFinish.silicate : wallFinish.brick,
            color: tint,
            n,
            rows: levels,
            seed: seed + i * 0.177,
            kind: deep ? wallStyle.loggia : wallStyle.flat,
        };

        buildElevation(builder, prop);

        if (stone) {
            box(
                builder.matte,
                tint,
                x,
                base + (roof - base) * 0.5,
                z - 0.301,
                dx - 0.056,
                roof - base,
                0.571,
            );

            for (let j = 1; j < levels; j += 3) {
                box(metal, tin, x, base + h * j + 0.061, z + 0.046, dx + 0.095, 0.123, 0.114);
            }
        }

        for (let j = 1; j < 16; j++) {
            if ((j * 7 + i * 13 + side * 2) % 11 < 9 || deep) {
                continue;
            }

            buildAirConditioner(builder, x + dx * 0.351, base + h * j + 0.127, z + 0.03);
        }

        if (deep) {
            builder.level(298);

            for (const row of [0, 1, 4, 8, 11]) {
                const y = base + h * row + 0.465;
                box(metal, tin, x, y, z + 0.037, dx, 0.069, 0.147);

                if ((i + row) % 3 === 1) {
                    buildAirConditioner(builder, x + 0.317, y - 0.376, z + 0.156);
                }
            }

            builder.level();
        }
    }
};

const boxCanopy = (builder, x, y, z) => {
    builder.box(builder.metal, 0x71_48_38, x, y, z + 1.043, 3.791, 0.153, 2.12, 0, 0.127);
    builder.box(builder.metal, grey, x, y - 0.122, z + 2.036, 3.813, 0.155, 0.106);
};

export const buildBoldyreva5 = (builder, building) => {
    const sign = buildStoreStrips(builder, 'boldyreva-five', [
        [
            'Аптека   Столички',
            'efebdf',
            '176c3a',
            'СЕТЬ СОЦИАЛЬНЫХ АПТЕК',
            'italic 900 101px Arial',
        ],
        ['WILDBERRIES', 'e6e2de', 'ac247a'],
        ['OZON', 'e7e5df', '184eb7'],
    ]);

    buildArcadeShell(builder, corners(building, builder.f), roof, peach, (k, w) => {
        const main = k === 9;
        const court = k === 1;
        const corner = k === 0 || k === 2 || k === 5 || k === 6 || k === 11 || k === 12 || k === 13;
        const street = k === 8 || k === 10;
        const seed = building.seed + k * 0.187;

        if (main) {
            counter(builder, w, sign);
            homeSide(builder, w, seed, k);
        } else {
            const n = court ? 10 : Math.max(1, Math.floor(w / 2.98));

            let selectedWidth;

            if (street) {
                selectedWidth = 2.846;
            } else {
                selectedWidth = corner && w < 4.42 ? 0 : 1.619;
            }

            const face = {
                w,
                base,
                h,
                z: 0.111,
                tile: wallFinish.brick,
                color: corner ? 0xd3_9b_69 : peach,
                rows: levels,
                seed,
                height: 1.561,
                width: selectedWidth,
                n,
            };

            buildElevation(builder, face);

            if (court) {
                buildElevation(builder, {
                    ...face,
                    base: 0.4,
                    h: 3.707,
                    rows: 1,
                    width: 1.594,
                    color: orange,
                });

                for (const [i, x] of [-10.174, 8.241].entries()) {
                    buildEntrance(builder, x, 0.187, i ? 0.06 : 0.21, {
                        door: iron,
                        color: 0xb6_71_50,
                        index: i + 1,
                        posts: false,
                    });

                    boxCanopy(builder, x, 3.185, 0.063);
                }
            } else {
                buildElevation(builder, {
                    ...face,
                    base: 0.252,
                    h: 3.857,
                    rows: 1,
                    width: w > 4 ? 1.695 : 0,
                    color: orange,
                });

                if (k === 14 || k === 4) {
                    buildShowcaseBay(builder, 1.921, 0.186, 1.458, 0.236, 17, 1, 0, grey, 2.44);
                    boxCanopy(builder, 1.913, 2.842, 0.134);
                }

                if (k === 11) {
                    addAddressPlate(builder, 'Болдырева', '5', 0.569, 3.579, 0.244);
                }
            }

            if (w > 6) {
                buildRainPipe(builder, -w * 0.5 + 0.246, roof, 0.219);
            }
        }

        buildElevation(builder, {
            w,
            z: 0.157,
            h: 0.539,
            base: roof - 0.534,
            color: cream,
            tile: wallFinish.silicate,
            width: 0,
        });

        builder.box(builder.metal, grey, 0, roof, 0.263, w + 0.284, 0.16, 0.642);
    });

    buildRooftopEquipment(builder, 56.783, 15.872, roof, 4);
};
