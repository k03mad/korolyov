import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildGable} from './grazhdanskaya.js';

const {PI} = Math;
const iron = 0x59_49_41;
const rust = 0x75_46_3b;
const zinc = 0x93_98_9b;
const cream = 0xe0_da_ce;
const clay = 0xb8_58_35;
const glass = 0x27_47_71;
const blue = 0x2d_58_91;

// бывшая мастерская с открытым торцом и синими боковинами
export const buildBlueWorkshop = (builder, {w, l, height: h}) => {
    const {box, pose, metal, matte, level, rod} = builder;

    const end = w * 0.5,
        side = l * 0.5;

    buildGabledRoof(builder, w + 0.482, l + 0.373, h, h + 1.273, 0x64_64_5b, iron, false);
    box(builder.concrete, 0x87_86_81, 0, 0.011, 0, w, 0.239, l);

    for (const dir of [-1, 1]) {
        const z = dir * (side - 0.074);

        for (let i = 0; i < 5; i++) {
            const x = (end - 0.083) * (i * 0.5 - 1);
            box(metal, iron, x, h * 0.49, z, 0.151, h + 0.157, 0.131);

            if (i === 4) {
                continue;
            }

            const px = x + (w - 0.166) * 0.125;
            box(matte, blue, px, 1.077, z, w * 0.25, 1.97, 0.062);
            box(builder.glass, glass, px, 2.911, z, w * 0.25, 1.713, 0.064);
            box(metal, iron, px, 2.112, z, w * 0.25, 0.095, 0.123);
            box(metal, iron, px, h - 0.051, z, w * 0.25, 0.132, 0.137);
            level(114);
            rod(metal, iron, [x, 0.319, z - 0.067], [x + w * 0.25, 1.964, z - 0.067], 0.038);
            box(metal, iron, px, 2.975, z, 0.062, 1.767, 0.107);
            level();
        }

        pose(end * dir, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, h, h + 1.232, 0x75_64_53, wallFinish.timber);
            box(metal, iron, 0, h - 0.106, 0, l, 0.154, 0.186);

            if (dir > 0) {
                box(metal, blue, -0.205, h + 0.437, 0.119, 2.415, 0.865, 0.049);
                box(metal, 0x33_6d_aa, 0.169, h + 0.437, 0.151, 1.438, 0.864, 0.033);
            } else {
                box(matte, 0x47_53_5d, 0, h * 0.5, 0, l - 0.217, h, 0.072);

                for (let i = -1; i <= 1; i++) {
                    box(metal, iron, i * 1.14, h * 0.5, -0.076, 0.064, h, 0.096);
                }

                box(metal, iron, 0, 2.512, -0.059, l, 0.095, 0.131);
            }
        });
    }

    // тент и трубы видны из-за створок со стороны улицы
    box(matte, 0x3d_48_59, end - 2.513, 0.714, -0.296, 4.613, 1.332, 2.369);
    box(matte, 0x3d_4c_67, end - 3.03, 1.771, -0.296, 3.567, 1.057, 2.11);
    box(matte, 0x65_6e_80, end - 2.918, 2.334, -0.296, 3.834, 0.092, 2.318);
    level(137);

    for (let i = -2; i < 3; i++) {
        rod(
            metal,
            zinc,
            [end - 5.545, 0.559, 1.647 + i * 0.094],
            [end - 0.117, 1.316, 1.647 + i * 0.094],
            0.067,
        );
    }

    level();
};

export const buildGarageByTrees = (builder, {w, l, height: h}) => {
    buildGardenWalls(builder, w, l, h, 0xa7_54_39, wallFinish.brick);
    buildLeanRoof(builder, w, l, h, 0.061, 0xa0_a8_ad, iron);
    const {pose, box, metal} = builder;

    pose(0, 0, -l * 0.5, PI, () => {
        box(metal, iron, 0, 1.158, 0.058, 3.743, 2.417, 0.159);

        for (const dir of [-1, 1]) {
            box(metal, 0x56_5e_58, dir * 0.908, 1.121, 0.163, 1.786, 2.239, 0.091);
        }
    });
};

export const buildBrickWing = (builder, {w, l, height: h}) => {
    const {box, metal, pose, level} = builder;
    buildGardenWalls(builder, w, l, h, 0xc5_78_50, wallFinish.clinker);
    buildGabledRoof(builder, w + 0.551, l + 0.627, h - 0.056, h + 1.318, 0x5d_49_47, cream, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () =>
            buildGable(builder, l, h, h + 1.302, 0xc5_78_50, wallFinish.clinker),
        );

        pose(0, 0, dir * l * 0.5, dir === -1 ? PI : 0, () => {
            buildCountryWindow(builder, dir < 0 ? 2.176 : 0, 1.819, 0.04, 1.163, 1.44);
            box(metal, cream, 0, h - 0.198, 0.286, w + 0.517, 0.141, 0.196);
            level(133);

            for (const x of [-1, 1]) {
                box(metal, cream, x * (w * 0.5 - 0.228), h * 0.465, 0.131, 0.123, h - 0.086, 0.122);
            }

            box(metal, zinc, 0.839, 2.431, 0.074, 0.183, 0.212, 0.086);
            level();
        });
    }
};

// крыша из старого шифера выходит прямо на кирпичную ограду
export const buildWallShed = (builder, {w, l, height: h}) => {
    const {box, metal, brick, pose, level} = builder;
    buildGardenWalls(builder, w, l, h, clay, wallFinish.brick);
    buildLeanRoof(builder, w + 0.135, l + 0.12, h, 0.073, 0x79_70_64, iron);

    for (const k of [-1, 1]) {
        pose(0, 0, k * l * 0.5, k === 1 ? 0 : PI, () => {
            for (const u of [-1, 0, 1]) {
                const x = u * w * 0.496;
                box(brick, clay, x, h * 0.467, 0.041, 0.278, h + 0.171, 0.246);
                box(metal, iron, x, h + 0.014, 0.049, 0.359, 0.064, 0.292);
            }

            if (k === 1) {
                level(107);
                box(metal, 0xeb_bb_32, 0, 1.332, 0.184, 0.284, 0.254, 0.017);
                box(metal, 0x59_49_24, 0, 1.307, 0.197, 0.256, 0.013, 0.018);
                box(metal, 0x59_49_24, -0.037, 1.333, 0.198, 0.011, 0.233, 0.018);
                level();
            }
        });
    }
};

export const buildBrickGarage = (builder, w, l, h) => {
    const {box, metal, matte, pose, level} = builder;
    buildGardenWalls(builder, w, l, h, 0xa6_56_37, wallFinish.brick);
    box(matte, 0x63_43_3a, 0, h - 0.093, 0, w + 0.269, 0.239, l + 0.348);
    box(metal, 0x51_4b_44, 0, h + 0.075, 0, w + 0.216, 0.126, l + 0.377);

    pose(-0.516, 0, l * 0.5, 0, () => {
        box(metal, iron, 0, 1.17, 0.064, 3.429, 2.433, 0.134);

        for (const dir of [-1, 1]) {
            box(metal, 0x67_46_3f, dir * 0.824, 1.14, 0.127, 1.636, 2.296, 0.087);
            level(144);

            for (const y of [0.137, 1.429, 2.167]) {
                box(metal, rust, dir * 1.638, y, 0.181, 0.07, 0.131, 0.059);
            }

            box(metal, iron, dir * 0.111, 1.141, 0.186, 0.035, 0.231, 0.067);
            level();
        }
    });

    pose(-w * 0.5, 0, 0, PI * 0.5, () => {
        buildCountryWindow(builder, 0.168, 1.761, 0.067, 1.323, 0.678, 0x77_64_52, 4);
        box(metal, iron, -2.066, 1.134, 0.135, 1.043, 2.316, 0.088);
    });
};

export const buildBlockGarage = (builder, w, l, h) => {
    const {box, metal, matte, level, pose} = builder;
    buildGardenWalls(builder, w, l, h, 0xdf_dc_cc, wallFinish.slab);
    const roof = 0x8e_35_42;
    buildGabledRoof(builder, w + 0.55, l + 0.723, h - 0.083, h + 1.106, roof, iron, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, h, h + 1.106, 0x98_90_87, wallFinish.chip);

            if (dir > 0) {
                return;
            }

            box(matte, iron, 0, 1.239, 0.052, 3.344, 2.535, 0.139);
            box(metal, 0x60_58_5a, 0, 1.203, 0.141, 3.179, 2.427, 0.081);
            level(144);

            for (let i = 1; i < 12; i++) {
                box(metal, 0x43_3d_3c, 0, i * 0.203, 0.184, 3.119, 0.022, 0.012);
            }

            box(metal, iron, -1.273, 0.839, 0.204, 0.188, 0.113, 0.055);
            level();
        });
    }
};

export const buildSteelContainer = (builder, w, l, h) => {
    const {box, metal, matte, level} = builder;
    box(matte, 0x35_66_96, 0, h * 0.478, 0, w, h + 0.109, l);
    box(metal, 0x6f_6e_68, 0, h + 0.053, 0, w + 0.407, 0.152, l + 0.362);

    for (const dir of [-1, 1]) {
        const z = dir * (l * 0.5 + 0.013);
        box(metal, iron, 0, h, z, w + 0.088, 0.145, 0.12);
        level(153);
        const count = Math.floor(w / 0.21);

        for (let i = 0; i < count; i++) {
            const x = w * ((i + 0.5) / count - 0.5);
            box(metal, i % 4 ? 0x36_68_9e : 0x35_5f_87, x, h * 0.49, z, 0.102, h - 0.154, 0.11);
            box(metal, zinc, x, h + 0.13, 0, 0.065, 0.037, l + 0.311);
        }

        level();
        box(metal, rust, w * 0.494, h - 0.081, z, 0.136, 0.178, 0.134);
    }
};
