import {
    buildFramedGlazing,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math,
    sides = [-1, 1];

const red = 0xb7_33_3d;
const low = 0x93_29_33;
const white = 0xe5_e3_db;
const grey = 0xbc_be_bc;
const cold = 0xa8_ac_ae;
const smoke = 0x42_46_49;
const cherry = 0xd4_2d_31;
const green = 0x2a_69_2d;
const tint = 0x66_69_6c;
const chrome = 0x93_99_99;
const bay = 0x25_53_97;

// the shopping centre is three separate buildings with narrow drives between them
export const buildElaytShoppingCentre = (builder, building) => {
    const first = building.id === 3868;
    const mid = building.id === 3896;
    const last = building.id === 4026;
    const {w} = building;
    const h = building.height;
    const d = building.l;
    const x = w * 0.5;
    const z = d * 0.5;
    const {box, metal, matte, level, light, lamp, pose} = builder;

    const sign = buildStoreStrips(builder, 'элайт', [
        ['Гастроном №1', '207642', 'f9e6d3', '', 'italic bold 96px Georgia'],
        ['ТОРГОВЫЙ ЦЕНТР', '204585', 'f0f3ff'],
        ['САНТЕХНИКА', '22528a', 'ffe76f', 'двери • отделка • инструмент'],
        ['ОЛЬГИНСКОЕ', '9f261c', 'fff1cd', 'фермерские продукты'],
        ['ОБУВЬ', '79879a', 'ffebe1', 'из Белоруссии'],
        ['ЛОМБАРД', '326341', 'ffdf65'],
        ['ТКАНИ', 'a05990', 'ffdeef'],
        ['АТЕЛЬЕ', 'a76294', 'fdf0eb'],
        ['ЭЛАЙТ', '1e51a6', 'fbf7f3'],
        ['КУХНИ', 'f9d024', '372919'],
        ['ТЕКСТИЛЬ', 'eca425', '1f272c'],
        ['ЕРМОЛИНО', 'b22929', 'fff9ec'],
        ['FIX price', '1a7026', 'f0f6f7'],
        ['НАРОДНАЯ АПТЕКА', '18793b', 'f7ede8'],
        ['ПИВНАЯ   №1', '4b4746', 'faf5dd'],
        ['ПЕКАРНЯ', 'd87235', 'fff4e4'],
        'ozon',
        'cosmetic',
        'cakes',
        ['ПОРТНЫЕ', '963d72', 'f8eaea'],
        ['ТРИКОТАЖ', '8061a3', 'ffe4ed'],
        ['МЕБЕЛЬ', '96391e', 'ffde63'],
        ['СТО МЕЛОЧЕЙ', 'db4537', 'ffe097'],
        ['ОПТИКА', 'e7e5d7', '164795'],
        ['МЕБЕЛЬ ТУТ', 'e8e6e1', '252120'],
        ['ЭЛАЙТ', '1e4c9f', 'eff9ff', 'ТОРГОВЫЙ ЦЕНТР'],
        ['МЕГАФОН', '30724a', 'f6f7ef'],
        ['ГОСАПТЕКА', 'e8e7e2', '1b4697'],
    ]);

    let redWall;

    if (first) {
        redWall = 0xbe_22_2b;
    } else {
        redWall = mid ? red : 0xb3_33_46;
    }

    box(matte, grey, 0, h * 0.5 - 0.563, 0, w, h + 1.062, d);
    box(metal, 0x85_85_88, 0, h - 0.201, 0, w + 0.12, 0.188, d + 0.121);

    const run = (x1, x2, v, lo, hi, tone = white, step = 1.167) => {
        if (x2 - x1 > 0.109) {
            let selectedColor;

            if (tone === white) {
                selectedColor = cold;
            } else if (tone === grey) {
                selectedColor = chrome;
            } else {
                selectedColor = tone === cherry ? low : 0x90_27_32;
            }

            buildCladdingSheets(
                builder,
                tone,
                (x2 + x1) * 0.5,
                v,
                x2 - x1,
                lo,
                hi - lo,
                step,
                1.323,
                selectedColor,
            );
        }
    };

    const windowStrip = (a, t, v, y, H, id, posters = false) => {
        const len = t - a;

        if (len < 0.5) {
            return;
        }

        const n = Math.max(1, Math.round(len / 1.376));

        buildShopBay(builder, (a + t) * 0.5, v, len, y, H, {
            n,
            id,
            frame: white,
            sill: 0.023,
            tint: first ? 0xb7_bd_be : 0xc2_c3_c0,
            depth: 2.687,
        });

        if (posters) {
            level(133);

            for (let j = 0; j < n; j++) {
                const u = a + ((j + 0.5) * len) / n;

                if (j % 6 === 5) {
                    continue;
                }

                buildShowcase(
                    builder,
                    [13, 12, 8, 15, 13, 9, 11, 10, 12, 13][j % 10],
                    u,
                    y + H * 0.5,
                    v + 0.024,
                    len / n - 0.141,
                    H - 0.113,
                );
            }

            level();
        }

        box(metal, white, (a + t) * 0.5, y - 0.018, v + 0.067, len + 0.152, 0.095, 0.189);
    };

    const doorway = (doorwayX, v, key, color, width = 4.539) => {
        const base = -0.072;
        box(matte, smoke, doorwayX, base + 1.528, v + 0.123, width, 3.396, 0.38);

        buildShopBay(builder, doorwayX, v + 0.364, width - 0.283, base + 0.186, 3.051, {
            id: {0: 16, 11: 16, 12: 16, 13: 2}[key] ?? 5,
            n: 4,
            door: 1,
            leaves: 2,
            frame: white,
            doorFrame: white,
        });

        for (const s of sides) {
            box(
                metal,
                color,
                doorwayX + s * (width * 0.5 - 0.147),
                base + 1.741,
                v + 0.548,
                0.322,
                3.581,
                0.933,
            );
        }

        box(metal, color, doorwayX, base + 3.33, v + 0.587, width + 0.282, 0.663, 1.196);
        box(metal, color, doorwayX, base + 3.713, v + 1.202, width + 0.277, 0.092, 0.183);
        sign(key, doorwayX, base + 3.354, v + 1.225, width * 0.861, 0.697);

        box(
            lamp,
            light(0xff_ec_c4, 0.947),
            doorwayX,
            base + 2.982,
            v + 0.88,
            width * 0.479,
            0.043,
            0.083,
        );

        box(
            builder.concrete,
            chrome,
            doorwayX,
            base + 0.077,
            v + 0.942,
            width - 0.066,
            0.208,
            1.363,
        );

        box(builder.granite, grey, doorwayX, base - 0.024, v + 1.709, width + 0.167, 0.183, 0.47);
    };

    for (const s of sides) {
        pose(x * s, 0, 0, -s * PI * 0.5, () => {
            const a = first ? chrome : redWall;
            run(-z, z, 0.081, -0.582, h - 0.046, first ? white : a);

            for (const [color, y] of [
                [grey, 0.516],
                [first ? chrome : white, 2.638],
                [grey, 4.76],
                [first ? chrome : grey, h - 2.418],
            ]) {
                run(-z, z, 0.127, y, y + 1.195, color);
            }

            if (first) {
                run(-z, z, 0.186, h - 1.026, h - 0.077, cherry);

                if (s > 0) {
                    doorway(0.469, 0.204, 0, cherry, 4.489);
                    run(-z, z, 0.237, h - 4.204, h - 0.184, chrome);
                    box(metal, white, 0, 7.166, 0.239, 9.034, 2.489, 0.232);
                    sign(25, 0, 7.236, 0.368, 8.729, 2.324);
                    sign(26, -0.193, 4.019, 0.494, 5.708, 0.793);
                } else {
                    sign(1, 0, 6.628, 0.177, d - 0.561, 0.779);
                }
            } else if (last && s < 0) {
                run(-z, z, 0.229, 0.226, h - 0.111, white);
                run(-z, z, 0.242, 0.118, 1.62, redWall);
                run(-z, z, 0.237, 7.819, 10.223, cherry);
                run(-z, z, 0.239, 4.422, 5.559, cherry);
                doorway(1.528, 0.256, 11, cherry, 5.425);
                run(-z, -z + 2.617, 0.248, 1.633, h - 0.117, redWall);
                windowStrip(-z + 2.912, -1.261, 0.268, 6.143, 1.417, 28);
                sign(24, 2.843, 6.801, 0.34, 6.993, 1.377);
                sign(15, -2.61, 3.699, 0.303, 4.643, 0.721);

                buildChannelLetters(
                    builder,
                    'ЕРМОЛИНО',
                    1.767,
                    4.932,
                    0.371,
                    8.834,
                    0.915,
                    white,
                    low,
                    0.146,
                    1.223,
                );

                for (const innerX of [-2.633, 0.931, 4.484]) {
                    box(metal, cherry, innerX, 3.281, 1.268, 3.531, 0.107, 2.266, 0, 0.377);
                    box(metal, red, innerX, 2.671, 2.279, 3.517, 0.329, 0.082);
                    box(metal, white, innerX, 2.707, 2.351, 3.514, 0.053, 0.063);

                    if (innerX !== 0.931) {
                        box(metal, low, innerX, 1.383, 2.145, 0.066, 2.821, 0.067);
                    }
                }

                box(metal, white, 1.402, h + 0.411, 0.185, 8.721, 1.486, 0.144);
                sign(1, 1.361, h + 0.41, 0.271, 8.26, 1.034);
            } else {
                buildShutter(builder, 0, 0.219, 3.653, -0.134, 3.145, 0x72_6f_72, true);
                buildWallMountedAcUnit(builder, 3.581, 3.197, 0.246);
                sign(8, 0, h - 2.164, 0.266, d - 0.976, 1.434);
            }

            box(metal, chrome, 0, h - 0.002, 0.026, d + 0.193, 0.104, 0.283);
        });
    }

    // the mailboxes, yard doors and trades are on the sheltered southern walk
    pose(0, 0, -z, PI, () => {
        run(-x, x, 0.063, -0.679, h - 0.088, first ? cold : grey);

        for (const y of [0.793, 4.031, 8.52]) {
            run(
                -x,
                x,
                0.111,
                y,
                Math.min(h - 0.088, y + 1.765),
                first ? 0xbd_30_3a : redWall,
                2.778,
            );
        }

        if (first) {
            for (const s of sides) {
                doorway(s * 12.474, 0.167, s < 0 ? 2 : 0, cherry);
            }
        } else {
            windowStrip(-x + 1.004, x - 1.007, 0.132, 6.494, 1.411, 7);
            windowStrip(-x + 1.004, -x + 14.762, 0.131, 2.033, 1.594, 0);
            doorway(-6, 0.183, last ? 13 : 16, cherry);
            doorway(17.869, 0.182, last ? 23 : 19, chrome);

            for (let i = 0; i < 5; i++) {
                buildWallMountedAcUnit(builder, -23.746 + i * 10.381, 4.887, 0.141);
            }
        }

        level(209);

        for (let i = 0; i < 7; i++) {
            box(metal, 0x74_7a_7c, w * (i / 6 - 0.5), h * 0.5, 0.221, 0.106, h, 0.105);
        }

        level();
    });

    pose(0, 0, z, 0, () => {
        run(-x, x, 0.081, -0.724, h - 0.046, first ? white : redWall, 1.911);
        box(builder.concrete, 0x6a_6b_69, 0, -0.077, 0.059, w + 0.045, 0.881, 0.178);

        if (first) {
            for (const [y, color] of [
                [0.564, grey],
                [1.784, chrome],
                [2.929, white],
                [4.113, chrome],
                [5.273, cold],
                [8.572, cherry],
            ]) {
                run(-x, x, 0.132, y, y + 1.199, color);
            }

            run(-10.261, 5.279, 0.148, 0.577, h - 0.115, cherry);
            run(-x, -17.759, 0.149, 0.577, h - 0.098, grey);
            windowStrip(-x + 2.118, -14.016, 0.154, 5.648, 1.604, 5);
            windowStrip(-9.912, 4.717, 0.179, 5.648, 1.604, 3);
            windowStrip(5.632, 17.549, 0.214, 5.648, 1.604, 0);
            doorway(-2.569, 0.195, 0, cherry, 5.82);
            run(12.681, 21.926, 0.196, 3.819, 5.444, white);
            sign(2, 13.114, 4.493, 0.238, 8.257, 1.126);
            sign(1, -16.31, 4.364, 0.247, 8.294, 0.829);
        } else {
            const y = mid ? 2.317 : 2.053;
            const upper = mid ? 6.294 : 5.892;
            const span = x - 6.133;
            // staggered courses of aluminium composite cladding wrap around two continuous window bands
            run(-x, x, 0.124, upper - 0.242, upper + 1.901, white);
            run(-x + 1.216, x - 1.412, 0.124, y - 0.154, y + 1.874, white);
            run(-x + 9.468, -3.472, 0.167, y + 1.839, upper - 0.17, white, 1.961);
            run(10.592, x - 6.397, 0.163, y + 1.769, upper - 0.17, white, 1.885);

            if (mid) {
                run(-x, -x + 1.349, 0.192, 1.396, h - 0.237, grey);
                run(-span - 1.732, -span + 0.533, 0.194, 8.179, h, white);
                run(3.637, span + 0.115, 0.213, 8.184, h, white);
            } else {
                run(-x, -17.347, 0.192, 8.055, h, white);
                run(0.351, x, 0.193, 8.036, h, grey);
            }

            for (const s of sides) {
                const c = s * (span * 0.5 + 3.773);

                windowStrip(
                    c - (span - 7.128) * 0.5,
                    c + (span - 7.128) * 0.5,
                    0.249,
                    y,
                    1.614,
                    3,
                    mid,
                );

                windowStrip(
                    3.466 * s - (s < 0 ? span : 0),
                    3.466 * s + (s > 0 ? span : 0),
                    0.224,
                    upper,
                    1.671,
                    17,
                );
            }

            const core = last ? -0.337 : 1.021;
            buildCladdingSheets(builder, grey, core, 0.731, 6.849, 0.211, h + 0.351, 1.431, 1.129);
            run(core - 3.558, core + 3.589, 0.843, h - 0.267, h + 0.644, white);

            for (const s of sides) {
                box(metal, cold, core + 3.402 * s, h * 0.5, 0.461, 0.096, h + 0.987, 0.831);
            }

            box(metal, smoke, core, h + 0.655, 0.486, 7.306, 0.117, 0.966);
            box(matte, smoke, core, 6.309, 0.819, 5.417, 5.033, 0.125);
            buildFramedGlazing(builder, core, 0.966, 5.274, 3.887, 8.729, 5, 3, white);
            doorway(core, 0.881, last ? 12 : 8, last ? green : low, 5.857);

            for (const [j, key] of (last
                ? [5, 9, 10, 13, 20, 22]
                : [5, 7, 4, 22, 17, 16]
            ).entries()) {
                sign(
                    key,
                    core + (j < 3 ? -5.538 : 5.627),
                    5.511 - (j % 3) * 0.824,
                    0.343,
                    4.097,
                    0.828,
                );
            }

            if (mid) {
                box(metal, bay, -20.221, 8.167, 0.446, 15.276, 0.83, 0.451);
                sign(1, -20.187, 8.166, 0.699, 14.971, 0.818);

                buildChannelLetters(
                    builder,
                    'ЭЛАЙТ',
                    -20.121,
                    9.698,
                    0.541,
                    12.974,
                    1.934,
                    white,
                    bay,
                    0.159,
                    1.618,
                );

                sign(3, 18.336, 4.925, 0.287, 9.737, 1.726);
                sign(6, 23.06, 9.617, 0.281, 7.692, 1.211);
                sign(18, 13.627, 9.801, 0.238, 8.031, 1.361);
            } else {
                sign(9, -10.776, 6.783, 0.442, 5.871, 1.398);
                sign(10, -16.833, 6.813, 0.441, 5.691, 1.424);
                sign(27, -22.46, 6.717, 0.441, 5.143, 1.438);
                sign(24, -27.867, 6.827, 0.433, 5.24, 1.474);
                sign(11, -12.916, 4.569, 0.469, 7.921, 1.386);

                buildChannelLetters(
                    builder,
                    'ПИВНАЯ',
                    -22.516,
                    4.609,
                    0.505,
                    10.372,
                    1.182,
                    white,
                    smoke,
                    0.113,
                    2.567,
                );

                sign(13, 17.829, 6.847, 0.453, 12.033, 1.432);
                sign(14, -18.761, 5.592, 0.352, 4.732, 0.577);
                buildRecessedEntry(builder, -28.887, 0.038, 0.416, 1.849, 2.337, low);
                box(metal, cherry, -28.936, 2.991, 0.831, 3.122, 0.094, 1.623, 0, 0.343);

                for (const innerY of [1.667, 3.592, 5.664, 7.852]) {
                    box(metal, cherry, -28.86, innerY, 0.26, 3.018, 0.194, 0.192);
                }

                buildRecessedEntry(builder, -16.79, 0.179, 0.418, 1.681, 2.691, low);
                box(metal, low, -16.788, 2.918, 0.839, 2.251, 0.163, 1.641, 0, 0.101);
                box(builder.concrete, chrome, -16.788, -0.023, 0.967, 2.233, 0.392, 1.544);
            }
        }

        box(metal, tint, 0, h, 0.096, w + 0.203, 0.136, 0.284);
        level(170);

        for (const u of [-x + 0.112, x - 0.125]) {
            box(metal, chrome, u, h * 0.5, 0.227, 0.117, h, 0.118);
        }

        for (let j = 0; j < 4; j++) {
            box(metal, 0x42_44_46, w * ((j + 0.5) / 4 - 0.5), h - 0.075, 0.443, 0.132, 0.11, 0.828);
        }

        level();
    });
};
