import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildCondensers,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildChainLetters,
    buildCladding,
    buildAirConditioner,
    buildCargoDoor,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const iron = 0x32_38_3e;
const asphalt = 0x4a_4b_4c;
const silver = 0x85_85_82;
const orange = 0xe2_69_1a;
const warm = 0xee_ee_ec;
const green = 0x29_b9_95;

const corner = [
    [-13.223, 22.603],
    [-23.645, 22.394],
    [-22.645, -22.598],
    [23.452, -22.556],
    [23.603, 0.397],
];

const labels = [
    ['ЗДЕСЬ АПТЕКА', '45464d', 'f7f7f6'],
    ['НЕ ПРОСТО ВЕЩЬ', '4a4c55', 'f7f6f0'],
    ['МЕСЬЕ ПИВАСЬЕ', '4c4a4a', 'f39024'],
    ['Яндекс Маркет', '454850', 'fbce3a'],
    ['МЯСО', 'e86518', 'ffffff'],
    ['ГОРОДСКАЯ БАЗА ЦВЕТОВ', '444750', 'ec637d'],
];

const shops = (builder, w, tag) => {
    const {box, metal, lamp} = builder;
    const y = builder.ground(-23.19, 0.069) + 0.107;
    box(metal, orange, 0, y + 3.983, 0.207, w - 0.223, 1.128, 0.377);
    buildCladding(builder, 0, 0.379, w + 0.128, 4.569, 6.212, 0x53_54_5b, 2.369, 2, 0x3e_41_48);

    for (const [x, width, id, door] of [
        [-16.009, 11.704, 16, -1],
        [-7.426, 5.174, 7, 1],
        [-0.253, 8.872, 24, 1],
        [7.014, 5.105, 2, 1],
        [15.758, 11.706, 3, 7],
    ]) {
        const n = Math.max(2, Math.round(width / 1.316));
        buildShowcaseBay(builder, x, 0.119, width, y, id, n, door, iron, 3.396, door < 0 ? 1 : 2);

        if (door >= 0) {
            const u = x + ((door + 1 - n * 0.5) * width) / n;
            box(builder.concrete, 0x81_82_83, u, y - 0.044, 0.706, 3.706, 0.142, 1.224);
            box(lamp, builder.light(0xff_e6_c6), u, y + 3.399, 0.239, 2.955, 0.055, 0.077);
        }
    }

    buildChainLetters(builder, 'magnit', -10.983, 5.317, 0.473, 6.151, 0.81, '#fefcfb');
    buildChainLetters(builder, 'ozon', -0.151, 5.317, 0.484, 4.75, 0.829);
    tag(0, 7.828, 5.337, 0.525, 5.295, 0.684);

    for (const angle of [0, Math.PI * 0.5]) {
        box(metal, green, 4.527, 5.332, 0.589, 1.123, 0.338, 0.247, 0, 0, angle + 0.724);
    }

    tag(5, 16.911, 5.341, 0.519, 8.938, 0.729);
    tag(2, -18.641, 3.965, 0.558, 4.361, 0.666);
    tag(3, -14.041, 3.965, 0.559, 4.342, 0.666);
    box(metal, asphalt, 0, 4.574, 0.589, w + 0.114, 0.115, 1.242);
    buildEntryLights(builder, 0, 4.475, 0.873, 41.212, 11);

    for (let i = 0; i < 5; i++) {
        const u = -4.411 + i * 2.479;
        box(metal, iron, u, y + 0.376, 0.924, 0.83, 0.694, 0.174);
        box(metal, green, u, y + 0.376, 1.021, 0.739, 0.547, 0.048);
        box(metal, iron, u, y + 0.069, 0.917, 1.012, 0.11, 0.496);
    }
};

const orangeFace = (builder, w, base, tag) => {
    const {box, metal} = builder;

    const n = 2,
        part = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * part;

        buildCladding(
            builder,
            x,
            0.072,
            part - 2.191,
            base - 0.674,
            5.027,
            orange,
            2.118,
            1.712,
            0xc4_5c_1f,
        );

        const span = part * 0.462;

        buildShowcaseBay(
            builder,
            x + 2.807,
            0.128,
            span,
            base + 0.089,
            i ? 6 : 24,
            Math.round(span / 1.517),
            i ? 0 : -1,
            iron,
            3.981,
        );

        box(metal, iron, x + 2.807, base + 0.348, 0.13, span + 0.073, 0.523, 0.238);

        if (!i) {
            tag(1, x + 1.489, 5.613, 0.182, 5.17, 0.617);
        }
    }

    for (const x of [-18.11, -13.913, 0.307]) {
        box(metal, 0x33_33_33, x, base + 0.991, 0.096, 1.441, 2.397, 0.158);
        box(metal, iron, x, base + 1.058, 0.201, 1.298, 2.182, 0.107);
    }
};

export const buildShosseynayaMarket = builder => {
    const tag = buildStoreStrips(builder, 'four-shosseynaya', labels);

    buildArcadeShell(builder, corner, 6.338, asphalt, (i, w, y) => {
        const {box, metal} = builder;
        buildCladding(builder, 0, 0.023, w, y - 0.434, 6.286, 0x55_57_5c, 2.157, 2.224, iron);
        box(metal, 0x79_7b_7e, 0, 6.302, 0.083, w + 0.179, 0.202, 0.247);

        if (i === 1) {
            shops(builder, w, tag);
        } else if (i === 4) {
            orangeFace(builder, w, y, tag);
        } else if (i === 3) {
            buildCladding(
                builder,
                0,
                0.133,
                w - 0.494,
                y - 0.471,
                4.879,
                orange,
                2.09,
                2.81,
                0xcf_67_2a,
            );

            buildChannelLetters(builder, 'WB', -1.177, 5.703, 0.21, 1.428, 0.521, warm);
            buildShowcaseBay(builder, -0.759, 0.149, 2.621, y + 0.043, 24, 2, 0, iron, 2.849);
            box(metal, iron, 1.816, y + 1.174, 0.143, 1.474, 2.465, 0.284);
            buildChainLetters(builder, 'berries', -3.758, y + 2.215, 0.219, 1.716, 0.39);
            buildCondensers(builder, 8.735, 0.179, 4.551, 2);
        } else if (i === 2) {
            buildCargoDoor(builder, 7.221, 0.084, 4.717, y + 0.111, 3.94);
            buildCargoDoor(builder, 13.269, 0.091, 4.141, y + 0.086, 3.736);
            buildCondensers(builder, -8.948, 0.145, 3.141, 6);
        } else {
            buildShowcaseBay(builder, 0.218, 0.137, 8.668, y + 0.132, 24, 7, 5, iron, 3.986);
            buildAirConditioner(builder, -2.445, 4.937, 0.092);
        }
    });

    buildRooftopEquipment(builder, 43, 35, 6.357, 5);

    for (const [x, z, r] of [
        [-37.771, -19.369, 9.151],
        [-46.071, 18.909, 10.741],
    ]) {
        const base = builder.ground(x, z),
            front = z < 0 ? 1 : -1;

        builder.pose(x, base, z, front > 0 ? 0 : Math.PI, () => {
            const {box, metal} = builder;
            box(metal, silver, 0, 1.289, 0, r, 3.761, 5.14);
            box(metal, orange, 0, 3.156, 0, r + 0.265, 0.769, 5.468);
            box(metal, iron, 0, 3.57, 0, r + 0.34, 0.119, 5.558);

            buildShowcaseBay(
                builder,
                0,
                2.602,
                r - 0.151,
                0.096,
                z < 0 ? 18 : 3,
                8,
                2,
                iron,
                2.658,
            );

            for (const s of [-1, 1]) {
                builder.pose(r * 0.5 * s, 0, 0, -s * Math.PI * 0.5, () => {
                    buildShowcaseBay(
                        builder,
                        0,
                        0.067,
                        4.885,
                        0.084,
                        z < 0 ? 18 : 3,
                        4,
                        0,
                        iron,
                        2.689,
                    );

                    if (z < 0 && s === -1) {
                        tag(4, 0, 3.197, 0.316, 2.125, 0.514);
                    }
                });
            }
        });
    }
};
