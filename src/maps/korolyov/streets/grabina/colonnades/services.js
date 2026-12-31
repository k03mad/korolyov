import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';

import {outerDoor, services} from './arcade-plan.js';
import {belt, buildBalconyRail, slate, snow} from './walls.js';

const iron = 0x2b_2a_2d;
const sides = [-1, 1];

export const serviceSigns = builder =>
    buildStoreStrips(builder, 'grabina-7', [
        ['Стриж', 'bd2024', 'fffdf3', '', 'bold 125px Arial'],
        ['СТОМАТОЛОГИЯ', '172f6d', 'ffffff', '', 'bold 95px Georgia'],
        ['Косметология', 'af161f', 'fff6e8', '', 'bold 92px Arial'],
        ['СЕТЬ ПАРИКМАХЕРСКИХ', '332e32', 'ffffff'],
        ['За Улыбкой', '269ac5', 'fffdf5'],
    ]);

const buildDoor = (builder, x, y, tint) => {
    const {box, metal, matte} = builder;
    box(matte, slate, x, y + 1.23, 0.118, 1.357, 2.481, 0.222);
    box(metal, tint, x, y + 1.191, 0.238, 1.254, 2.382, 0.118);
    box(metal, 0xb5_ae_9f, x - 0.437, y + 1.197, 0.312, 0.034, 0.283, 0.045);

    if (tint === snow) {
        box(metal, 0x4d_67_72, x, y + 1.447, 0.319, 0.895, 1.647, 0.042);
        box(metal, snow, x, y + 1.96, 0.355, 0.978, 0.084, 0.039);
    }
};

export const buildLandings = (builder, y, sign) => {
    const {box, metal, matte} = builder;
    const h = y + 0.644;

    for (const {door, stairs, landing, w, tint} of services) {
        const clinic = door > 0;
        const shade = clinic ? iron : snow;
        box(matte, tint, landing, y + 0.132, 0.788, w, 1.016, 1.577);
        box(matte, 0x91_8c_87, landing, h - 0.034, 0.781, w + 0.029, 0.076, 1.629);
        buildDoor(builder, door, h, shade);
        buildStoop(builder, stairs, 0.019, 2.141, h, 4, 0.161, 1.589);
        buildBalconyRail(builder, door, h, clinic ? 3.641 : 2.988, 1.529, iron);
        box(matte, tint, landing, belt - 0.072, 0.911, w, 0.384, 1.991);
        box(metal, slate, landing, belt + 0.162, 1.123, w + 0.144, 0.079, 1.644, 0, 0.104);
        buildCondenser(builder, stairs + 0.174, 2.991, 0.099);

        if (clinic) {
            box(matte, tint, stairs, belt + 0.341, 1.817, 3.456, 0.742, 0.13);
            sign(1, stairs, belt + 0.369, 1.992, 3.015, 0.533);
            sign(4, door - 1.071, h + 1.437, 0.175, 0.391, 0.377, 0.041);

            for (const s of sides) {
                box(metal, iron, door + s * 1.126, h + 1.531, 0.236, 0.13, 0.139, 0.157);
            }
        } else {
            box(metal, 0xe4_e3_de, landing, 3.432, 1.574, w + 0.308, 0.075, 1.327, 0, 0.241);

            for (const x of [-7.34, -5.192, -3.984, -2.324]) {
                for (const s of sides) {
                    builder.line(
                        metal,
                        iron,
                        Array.from({length: 15}, (_, j) => [
                            x + s * 0.083 + 0.046 * Math.sin(j * 2.637),
                            h + j * 0.193,
                            0.428,
                        ]),
                        0.031,
                        0.03,
                    );
                }
            }
        }
    }
};

export const buildCosmetology = (builder, y, sign) => {
    const {box, metal, matte} = builder;
    const h = y + 0.639;
    buildDoor(builder, outerDoor, h, 0x58_37_29);
    buildStoop(builder, outerDoor, 0.024, 3.153, h, 4, 0.16, 1.786);
    box(metal, 0x74_54_4c, outerDoor, 3.242, 1.424, 3.669, 0.123, 3.037, 0, 0.074);

    for (const s of sides) {
        box(metal, iron, outerDoor + s * 1.601, y + 1.55, 2.543, 0.098, 3.147, 0.098);

        builder.pose(outerDoor + s * 1.558, h, 1.019, Math.PI * 0.5, () =>
            buildBalconyRail(builder, 0, 0, 1.814, 0, iron),
        );
    }

    box(matte, 0xe3_c4_8a, -0.336, y + 0.431, 0.68, 1.817, 1.835, 1.373);
    box(metal, 0x7d_79_74, -0.336, y + 0.637, 1.377, 1.579, 1.332, 0.096);
    box(matte, 0x9d_96_85, -0.336, y + 1.36, 0.703, 1.922, 0.162, 1.532, 0, 0.119);
    sign(2, 1.67, 3.674, 0.426, 3.587, 0.664);
    sign(3, 1.67, 4.087, 0.427, 3.587, 0.176);
    box(metal, 0xae_2e_35, 2.162, 2.357, 0.204, 0.943, 1.891, 0.129);

    for (let i = 0; i < 8; i++) {
        box(metal, snow, 2.154, 1.61 + i * 0.136, 0.279, 0.692 - 0.111 * (i % 3), 0.028, 0.019);
    }

    for (const x of [-12.438, -2.26, 6.42]) {
        buildCondenser(builder, x, 3.068, 0.151);
    }
};
